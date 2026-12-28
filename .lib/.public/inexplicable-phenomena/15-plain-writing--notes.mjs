import { appendFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url)).replace(/\\/gu, '/');
const log = fileURLToPath(new URL('./15-plain-writing--note-log.jsonl', import.meta.url));
const [mode, ...targets] = process.argv.slice(2);
const detailFull = targets.includes('full');
const quoted = targets.includes('quoted');
const within = text => text.replace(/^(?:> ?)+/u, '');
const label = text => quoted && text.startsWith('>') && within(text).startsWith('*');

const dialect = /\bstands?\b|\bstood\b|\bstanding\b|\bwhat (a|the) (reader|person|book|chapter|writing|library) \w+|\b(is|are|was|were) said\b|\bsays\b|\bsaid\b|\b(keeps?|kept|holds?|held|carr(y|ies|ied))\b|\b(lives?|sits?|rests?)\b|\bturns?\b|\bturned\b|\bnothing else\b|\band no others\b|\bthat is all\b|\band nothing more\b|\b(its|the|their) way\b|\bpress(es|ed)?\b|\bdraws?\b|\bdrawn\b|\bdrew\b|\u2014|\bthing\b|\banswers?\b|\basks?\b|\btells?\b|\bknows?\b|\bwants?\b|\bgives?\b|\btakes?\b|\bmeets?\b|\bwears?\b|\bworn\b|\bhands?\b|\bhanded\b/giu;

const narrow = /\bstands?\b|\bstood\b|\bwhat (a|the) (reader|person|book|chapter|writing|library) \w+|\b(is|are|was|were) said\b|\bsaid of\b|\b(holds?|held|carr(y|ies|ied))\b|\b(lives?|sits?|rests?)\b|\bnothing else\b|\band no others\b|\bthat is all\b|\band nothing more\b|\b(its|the|their) way\b|\bpress(es|ed)?\b|\bdraws?\b|\bdrawn\b|\bdrew\b|\u2014|\bthing\b|\bwears?\b|\bworn\b|\bhanded\b/giu;

const usage = () => {
    console.log('usage: node 15-plain-writing--notes.mjs scan <folder> [lines|hits|files|count|grams] [wide|full]');
    console.log('       lines prints each matching line (whole with full); hits prints each match with the words around it');
    console.log('       grams counts each match with the word before it and with the word after it');
    console.log('       node 15-plain-writing--notes.mjs apply <edits.json> [dry]');
    console.log('       node 15-plain-writing--notes.mjs replace <folder or note> <table.json> [dry] [quiet]');
    console.log('the patterns leave out the verbs that a person does (ask, say, tell, know, want, give, take, keep) unless wide is given');
    console.log('a folder or file is an absolute path or a path from the repository root; a scan or a replace of a folder skips a folder named projection');
    console.log('an edit is { "file": "...", "from": 12, "to": 14, "starts": "first words of line 12", "lines": ["...", "..."] }');
    console.log('or, for one line, { "file": "...", "from": 12, "swaps": [["old words", "new words"], ...] }: each old text occurs once in the line');
    console.log('a table is [["regular expression", "replacement"], ...]: each row is applied in order to the text of a line that is outside');
    console.log('a quotation, a code span, a link destination, an italic span and a block quotation; $1 to $9 and $& are the groups of the match');
    console.log('an edit to a file outside the repository is logged beside the edits file and not in the repository');
    process.exit(1);
};

const placed = path => (isAbsolute(path) ? path : join(root, path)).replace(/\\/gu, '/');

const notesUnder = folder => {
    const start = placed(folder);
    if (statSync(start).isFile()) return [start];
    const found = [];
    const walk = at => {
        for (const name of readdirSync(at).sort()) {
            if (name === 'node_modules' || name === '.git' || name === 'projection') continue;
            const path = join(at, name);
            if (statSync(path).isDirectory()) walk(path);
            else if (name.endsWith('.md')) found.push(path.replace(/\\/gu, '/'));
        }
    };
    walk(start);
    return found;
};

const blank = found => found[0] + ' '.repeat(found.length - 2) + found[found.length - 1];

const separator = /^(\s*(?:\d+\.|-) \[[^\]]*\]\([^)]*\)) \u2014 /u;

const masked = text => text.replace(separator, (all, head) => head + '   ').replace(/"[^"]*"/gu, blank).replace(/`[^`]*`/gu, blank).replace(/\]\([^)]*\)/gu, blank);

const guarded = text => masked(text).replace(/\[[^\]]*\] ( *)\)/gu, (all, gap) => `[${' '.repeat(all.length - gap.length - 4)}](${gap})`);

const skipped = text => text === '' || text.startsWith('>') || text.startsWith('#') || text.startsWith('**keywords:**') || /^- \*\*[a-z]+:\*\*/u.test(text);

const matches = (text, wide) => masked(text).match(wide ? dialect : narrow);

const windows = (text, wide, width) => [...masked(text).matchAll(wide ? dialect : narrow)].map(found => {
    const from = Math.max(0, found.index - width);
    const to = Math.min(text.length, found.index + found[0].length + width);
    return `${text.slice(from, found.index)}[[${found[0]}]]${text.slice(found.index + found[0].length, to)}`;
});

const most = (counts, limit) => [...counts.entries()].sort((one, other) => other[1] - one[1]).slice(0, limit).map(([word, count]) => `${word} ${count}`).join(', ');

const scan = (folder, detail, wide) => {
    let lines = 0;
    let matched = 0;
    let files = 0;
    let characters = 0;
    const counts = new Map();
    const before = new Map();
    const after = new Map();
    const all = notesUnder(folder);
    const count = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
    for (const file of all) {
        let fenced = false;
        let own = 0;
        readFileSync(file, 'utf8').split(/\r?\n/u).forEach((line, at) => {
            const text = line.trim();
            if (within(text).startsWith('```')) { fenced = !fenced; return; }
            if (fenced || text === '' || (text.startsWith('>') && !label(text))) return;
            lines += 1;
            const hits = matches(text, wide);
            if (hits === null) return;
            matched += 1;
            own += 1;
            characters += text.length;
            for (const hit of hits) count(counts, hit.toLowerCase());
            if (detail === 'grams') for (const found of masked(text).matchAll(wide ? dialect : narrow)) {
                const left = masked(text).slice(0, found.index).match(/([\p{L}$`'-]+)\W*$/u)?.[1] ?? '^';
                const right = masked(text).slice(found.index + found[0].length).match(/^\W*([\p{L}$`'-]+)/u)?.[1] ?? '$';
                count(before, `${left} ${found[0]}`.toLowerCase());
                count(after, `${found[0]} ${right}`.toLowerCase());
            }
            if (detail === 'lines') console.log(`${file.slice(placed(folder).length + 1)}:${at + 1}: [${hits.join(', ')}] ${detailFull ? text : text.slice(0, 200)}`);
            if (detail === 'hits') for (const one of windows(text, wide, 48)) console.log(`${file.slice(placed(folder).length + 1)}:${at + 1}: ${one}`);
        });
        if (own > 0) files += 1;
        if (detail === 'files') console.log(`${String(own).padStart(4)}  ${file.slice(placed(folder).length + 1)}`);
    }
    console.log(`${folder}: ${all.length} notes, ${lines} lines of text, ${matched} match a pattern outside a quotation, in ${files} notes, ${characters} characters`);
    console.log(most(counts, 30));
    if (detail === 'grams') {
        console.log(`\nwith the word after:\n${most(after, 260)}`);
        console.log(`\nwith the word before:\n${most(before, 260)}`);
    }
};

const apply = (file, dry) => {
    const byFile = new Map();
    for (const one of JSON.parse(readFileSync(file, 'utf8'))) byFile.set(one.file, [...(byFile.get(one.file) ?? []), one]);
    let applied = 0;
    let refused = 0;
    for (const [target, list] of byFile) {
        const path = placed(target);
        const inside = path.startsWith(root);
        const record = inside ? log : `${file}.log.jsonl`;
        const source = readFileSync(path, 'utf8');
        const ending = source.includes('\r\n') ? '\r\n' : '\n';
        const lines = source.split(/\r?\n/u);
        let floor = Infinity;
        for (const one of [...list].sort((first, second) => second.from - first.from)) {
            const to = one.to ?? one.from;
            const old = lines.slice(one.from - 1, to);
            let swapped = old[0] ?? '';
            let missing = null;
            for (const [was, now] of one.swaps ?? []) {
                const count = swapped.split(was).length - 1;
                if (count !== 1) { missing = `"${was}" occurs ${count} times in line ${one.from}`; break; }
                swapped = swapped.replace(was, () => now);
            }
            if (one.swaps) one.lines = [swapped];
            const reason =
                to >= floor ? 'overlaps another edit' :
                old.length === 0 || to > lines.length ? 'no such lines' :
                one.swaps && old.length !== 1 ? 'an edit with swaps changes one line' :
                missing ? missing :
                !one.swaps && !one.starts ? 'the edit has no "starts"' :
                one.starts && !old[0].includes(one.starts) ? `line ${one.from} does not contain "${one.starts}"` :
                !one.swaps && one.lines.some(text => text.includes('\u2014')) ? 'a new line contains an em dash' :
                null;
            if (reason) {
                refused += 1;
                console.log(`REFUSED ${target}:${one.from} ${reason}`);
                continue;
            }
            floor = one.from;
            if (!dry) appendFileSync(record, `${JSON.stringify({ file: inside ? path.slice(root.length) : target, from: one.from, old, new: one.lines })}\n`);
            lines.splice(one.from - 1, old.length, ...one.lines);
            applied += 1;
        }
        if (!dry) writeFileSync(path, lines.join(ending));
    }
    console.log(`${applied} applied, ${refused} refused${dry ? ' (dry run, nothing written)' : ''}`);
    process.exitCode = refused === 0 ? 0 : 1;
};


const literals = () => {
    const found = new Set();
    const walk = at => {
        for (const name of readdirSync(at)) {
            if (name === 'node_modules' || name === '.git' || name === '.archive' || name === 'dist' || name === '.lib') continue;
            const path = join(at, name);
            if (statSync(path).isDirectory()) walk(path);
            else if (/\.(ts|tsx|mjs)$/u.test(name) && statSync(path).size < 2_000_000) for (const one of readFileSync(path, 'utf8').matchAll(/'((?:[^'\\\n]|\\.){24,})'|"((?:[^"\\\n]|\\.){24,})"|`([^`$\\]{24,})`/gu)) {
                const text = (one[1] ?? one[2] ?? one[3]).replace(/\\(['"`])/gu, '$1').trim();
                if (text.includes(' ') && /\p{L}{3}/u.test(text) && !text.includes('\n')) found.add(text);
            }
        }
    };
    walk(join(root, 'library'));
    return [...found];
};

const eachNote = (folder, dry, quiet, table, change, heading) => {
    let changed = 0;
    let notes = 0;
    const strings = literals();
    for (const file of notesUnder(folder)) {
        const inside = file.startsWith(root);
        const name = inside ? file.slice(root.length) : file;
        const source = readFileSync(file, 'utf8');
        const ending = source.includes('\r\n') ? '\r\n' : '\n';
        const lines = source.split(/\r?\n/u);
        let fenced = false;
        let own = 0;
        const cited = strings.filter(one => source.includes(one));
        const shield = text => cited.reduce((all, one) => all.split(one).join(' '.repeat(one.length)), text);
        lines.forEach((line, at) => {
            const trimmed = line.trim();
            if (within(trimmed).startsWith('```')) { fenced = !fenced; return; }
            if (fenced || (trimmed.startsWith('#') && heading ? !heading(trimmed) : skipped(trimmed) && !label(trimmed))) return;
            const shown = [];
            const text = change(line, shown, shield);
            if (text === line) return;
            changed += 1;
            own += 1;
            if (!quiet) for (const one of shown) console.log(`${name.split('/').slice(-2).join('/')}:${at + 1}: ${one}`);
            if (!dry && inside) appendFileSync(log, `${JSON.stringify({ file: name, from: at + 1, old: [line], new: [text], table })}\n`);
            lines[at] = text;
        });
        if (own > 0) notes += 1;
        if (own > 0 && !dry) writeFileSync(file, lines.join(ending));
    }
    return { changed, notes };
};

const view = (text, at, length, next) => `${text.slice(Math.max(0, at - 40), at)}[[${text.slice(at, at + length)} => ${next}]]${text.slice(at + length, at + length + 40)}`;

const replace = (folder, table, dry, quiet) => {
    const rows = JSON.parse(readFileSync(placed(table), 'utf8'));
    const tally = rows.map(() => 0);
    const { changed, notes } = eachNote(folder, dry, quiet, table.split(/[\\/]/u).pop(), (line, shown, shield) => {
        let text = line;
        rows.forEach(([find, change], row) => {
            const hidden = shield(guarded(shield(text)));
            for (const found of [...hidden.matchAll(new RegExp(find, 'gud'))].reverse()) {
                const end = found.index + found[0].length;
                if (text.slice(found.index, end) !== found[0]) continue;
                const next = change.replace(/\$([1-9&])/gu, (all, key) => (key === '&' ? found[0] : found[Number(key)] ?? ''));
                if (next === found[0]) continue;
                shown.push(view(text, found.index, found[0].length, next));
                text = text.slice(0, found.index) + next + text.slice(end);
                tally[row] += 1;
            }
        });
        return text;
    });
    rows.forEach(([find, change], row) => { if (tally[row] > 0) console.log(`${String(tally[row]).padStart(5)}  ${find}  =>  ${change}`); });
    console.log(`${tally.reduce((sum, one) => sum + one, 0)} replacements in ${changed} lines of ${notes} notes${dry ? ' (dry run, nothing written)' : ''}`);
};

const joining = new Set(['and', 'but', 'so', 'or', 'which', 'because', 'not', 'never', 'while', 'since', 'where', 'when', 'as', 'with', 'then', 'though', 'although', 'whose', 'who', 'that', 'if', 'until', 'before', 'after', 'for', 'by', 'in', 'on', 'at', 'to', 'from', 'including', 'rather', 'even', 'yet', 'nor', 'plus', 'without', 'through', 'unless', 'whether', 'except', 'only', 'also', 'instead', 'like', 'unlike', 'via', 'meaning', 'treated', 'measured', 'ruled', 'written', 'built', 'given', 'struck', 'filed', 'kept', 'named', 'found', 'fixed', 'made', 'added', 'removed', 'moved', 'used', 'done']);
const subjects = new Set(['it', 'they', 'we', 'he', 'i', 'there', 'this', 'these', 'those']);
const verbs = new Set(['is', 'are', 'was', 'were', 'has', 'had', 'does', 'did']);
const boundary = /[.?!][*"')\]]*\s+(?=[*[`"(]*[A-Z$])|\s\|\s|;\s/gu;
const leading = /^\s*(?:(?:[-*]|\d+\.)\s+)?(?:\*{2,3}[^*]+\*{2,3}|`[^`]*`|\[[^\]]*\]\([^)]*\)|\*\*\[[^\]]*\]\([^)]*\)\*\*)$/u;

const first = text => text.match(/^[*_`"'([]*([\p{L}$]+)/u)?.[1]?.toLowerCase() ?? '';

const fragments = () => {
    const found = new Set();
    const walk = at => {
        for (const name of readdirSync(at)) {
            if (name === 'node_modules' || name === '.git' || name === '.archive' || name === 'dist') continue;
            const path = join(at, name);
            if (statSync(path).isDirectory()) walk(path);
            else if (/\.(md|tsx|ts|mjs|html|json)$/u.test(name) && statSync(path).size < 4_000_000) for (const one of readFileSync(path, 'utf8').matchAll(/#([\p{L}\p{N}_-]+)/gu)) found.add(one[1].toLowerCase());
        }
    };
    walk(join(root, 'library'));
    walk(join(root, '.claude'));
    return found;
};

const slug = heading => heading.replace(/^#+\s*/u, '').replace(/<a id="[^"]*"><\/a>/gu, '').replace(/\]\([^)]*\)/gu, '').toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/ /gu, '-');

const dashes = (folder, dry, quiet) => {
    const linked = fragments();
    let kept = 0;
    const heading = text => {
        if (!text.includes('\u2014')) return false;
        if (text.includes('<a id=') || !linked.has(slug(text))) return true;
        kept += 1;
        console.log(`heading kept, a link points at it: ${text.slice(0, 110)}`);
        return false;
    };
    const tally = new Map();
    const count = key => tally.set(key, (tally.get(key) ?? 0) + 1);
    const { changed, notes } = eachNote(folder, dry, quiet, 'dashes', (line, shown, shield) => {
        const hidden = shield(guarded(shield(line)));
        if (!hidden.includes('\u2014')) return line;
        const cuts = [0, ...[...hidden.matchAll(boundary)].map(found => found.index + found[0].length)];
        const segment = index => cuts.findLast(cut => cut <= index);
        const found = [...hidden.matchAll(/ \u2014 /gu)].map(one => one.index);
        const edits = [];
        const used = new Set();
        const title = line.trim().startsWith('#');
        for (const one of shield(masked(shield(line))).matchAll(/ \u2014 /gu)) if (!found.includes(one.index)) edits.push({ at: one.index, length: 3, text: ': ', rule: 'in the text of a link' });
        for (const one of hidden.matchAll(/(?<=\|) \u2014 (?=\|)/gu)) {
            edits.push({ at: one.index, length: 3, text: ' - ', rule: 'a cell with only a dash' });
            used.add(one.index);
        }
        found.forEach((at, order) => {
            if (used.has(at)) return;
            const left = hidden.slice(0, at);
            const right = hidden.slice(at + 3);
            const before = left.trimEnd().slice(-1);
            const quoted = before === '"' || before === '*';
            const link = right.match(/^\[[^\]]*\]\([^)]*\)/u);
            if (before === '|') { edits.push({ at, length: 3, text: ' ', rule: 'at the start of a cell' }); return; }
            const next = found[order + 1];
            const paired = !title && next !== undefined && !used.has(next) && segment(at) === segment(next);
            const pair = () => {
                const plain = hidden.slice(at + 3, next).replace(/\[[^\]]*\]\([^)]*\)/gu, '');
                const wrap = (/,| and | or /u.test(plain) || leading.test(left)) && !/[()]/u.test(plain);
                edits.push({ at, length: 3, text: wrap ? ' (' : ', ', rule: wrap ? 'a pair, as parentheses' : 'a pair, as commas' }, { at: next, length: 3, text: wrap ? ') ' : ', ', rule: null });
                used.add(next);
            };
            if (paired && verbs.has(first(hidden.slice(next + 3)))) { pair(); return; }
            if (leading.test(left)) { edits.push({ at, length: 3, text: ': ', rule: 'after a leading term' }); return; }
            if (quoted && /^(?:\*{0,3})(?:Doug\b|\d{4}-\d{2}-\d{2}\b)/u.test(right)) { edits.push({ at, length: 3, text: ', ', rule: 'before the name of the speaker or the date' }); return; }
            if (quoted && link && /^(?:[.,;:]|\s*$|\s\|)/u.test(right.slice(link[0].length))) {
                edits.push({ at, length: 3, text: ' (', rule: 'a source after a quotation' }, { at: at + 3 + link[0].length, length: 0, text: ')', rule: null });
                return;
            }
            if (paired && next - at - 3 <= 160) { pair(); return; }
            const word = first(right);
            const colon = hidden.slice(segment(at), at).includes(':');
            const text = title ? (order === 0 && !colon ? ': ' : ', ') : verbs.has(word) ? ': ' : subjects.has(word) ? '; ' : joining.has(word) || colon ? ', ' : ': ';
            edits.push({ at, length: 3, text, rule: verbs.has(word) ? 'one dash before a verb, as ":"' : `one dash, as "${text.trim()}"` });
        });
        let text = line;
        for (const one of edits.sort((first, second) => second.at - first.at)) {
            if (one.rule) { count(one.rule); shown.push(view(text, one.at, Math.max(one.length, 0), one.text)); }
            text = text.slice(0, one.at) + one.text + text.slice(one.at + one.length);
        }
        return text;
    }, heading);
    if (kept > 0) console.log(`${kept} headings kept because a link points at them`);
    for (const [rule, total] of [...tally.entries()].sort((one, other) => other[1] - one[1])) console.log(`${String(total).padStart(5)}  ${rule}`);
    console.log(`${changed} lines of ${notes} notes changed${dry ? ' (dry run, nothing written)' : ''}`);
};

if (mode === 'scan' && targets.length > 0) scan(targets[0], targets[1], targets[2] === 'wide');
else if (mode === 'apply' && targets.length > 0) apply(targets[0], targets[1] === 'dry');
else if (mode === 'replace' && targets.length > 1) replace(targets[0], targets[1], targets.includes('dry'), targets.includes('quiet'));
else if (mode === 'dashes' && targets.length > 0) dashes(targets[0], targets.includes('dry'), targets.includes('quiet'));
else usage();
