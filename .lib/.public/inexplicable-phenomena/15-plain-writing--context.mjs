import { appendFileSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const beside = fileURLToPath(new URL('./', import.meta.url));
const ts = createRequire(join(root, 'package.json'))('typescript');
const [mode, ...targets] = process.argv.slice(2);

const squeeze = text => text.replace(/\s+/gu, ' ').trim();
const untagged = text => squeeze(text.replace(/<\/?[A-Za-z$][^<>]*>/gu, ' '));
const located = path => isAbsolute(path) ? path : join(root, path);
const named = path => relative(root, resolve(path)).replace(/\\/gu, '/');

const titleOfMarkdown = source => source.match(/^# (.+)$/mu)?.[1].trim() ?? '';

const parsed = (file, source) => {
    const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const tag = node => ts.isJsxElement(node) ? node.openingElement.tagName.getText(tree) : ts.isJsxSelfClosingElement(node) ? node.tagName.getText(tree) : '';
    const inner = node => ts.isJsxElement(node) ? untagged(source.slice(node.openingElement.end, node.closingElement.pos)) : '';
    const first = (from, wanted) => {
        let found;
        const walk = node => {
            if (found) return;
            if (tag(node) === wanted) { found = node; return; }
            ts.forEachChild(node, walk);
        };
        walk(from);
        return found;
    };
    return { tree, tag, inner, first };
};

const titleOfMarkup = (file, source) => {
    const { tree, inner, first } = parsed(file, source);
    const title = first(tree, 'Title');
    const text = title ? inner(title) : '';
    return text.match(/\[\[\s*(.+?)\s*\]\]/u)?.[1] ?? text;
};

const titleOf = file => {
    if (!existsSync(file)) return '';
    const source = readFileSync(file, 'utf8');
    return file.endsWith('.tsx') ? titleOfMarkup(file, source) : titleOfMarkdown(source);
};

const bookOf = file => {
    const folder = dirname(file);
    for (const cover of ['.cover.md', '.cover.tsx', '.subject.tsx']) {
        const title = titleOf(join(folder, cover));
        if (title) return title;
    }
    return basename(folder);
};

const chapterOf = file => {
    const name = basename(file);
    const owner = name.includes('~') ? join(dirname(file), `${name.slice(0, name.indexOf('~'))}.tsx`) : name.includes('--') ? join(dirname(file), `${name.slice(0, name.indexOf('--'))}.md`) : file;
    return titleOf(owner) || name;
};

const reader = file => {
    const source = readFileSync(file, 'utf8');
    const lineOf = offset => source.slice(0, offset).split('\n').length;
    if (file.endsWith('.tsx')) {
        const { tree, tag, inner, first } = parsed(file, source);
        return {
            source,
            at(offset) {
                const chain = [];
                const walk = node => {
                    if (offset < node.getStart(tree) || offset >= node.end) return;
                    if (tag(node)) chain.push(node);
                    ts.forEachChild(node, walk);
                };
                walk(tree);
                const names = chain.map(tag);
                const holder = Math.max(names.lastIndexOf('Section'), names.lastIndexOf('Chapter'));
                const block = chain[holder + 1] ?? chain[chain.length - 1];
                const section = names.lastIndexOf('Section') < 0 ? '' : inner(first(chain[names.lastIndexOf('Section')], 'Heading') ?? chain[0]);
                if (!block) return { line: lineOf(offset), section: '', type: 'code', start: source.lastIndexOf('\n', offset - 1) + 1, end: Math.max(offset, source.indexOf('\n', offset)) };
                return { line: lineOf(offset), section, type: tag(block), start: block.getStart(tree), end: block.end };
            },
            shown: text => untagged(text),
        };
    }
    const lines = source.split('\n');
    return {
        source,
        at(offset) {
            const line = lineOf(offset);
            const text = lines[line - 1].trim();
            let section = '';
            for (let above = line - 1; above >= 0; above -= 1) {
                if (!/^#{2,} /u.test(lines[above])) continue;
                section = lines[above].replace(/^#+ /u, '').replace(/<a id="[^"]*"><\/a>/gu, '').trim();
                break;
            }
            const type = !file.endsWith('.md') ? `line of a ${file.slice(file.lastIndexOf('.') + 1)} file`
                : text.startsWith('>') ? 'block quotation'
                : text.startsWith('#') ? 'heading'
                : text.startsWith('|') ? 'table row'
                : /^(?:[-*]|\d+\.) /u.test(text) ? 'list item'
                : 'paragraph';
            const start = source.lastIndexOf('\n', offset - 1) + 1;
            const end = source.indexOf('\n', offset);
            return { line, section, type, start, end: end < 0 ? source.length : end };
        },
        shown: text => squeeze(text),
    };
};

const marked = (source, place, ranges, shown) => {
    let text = source.slice(place.start, place.end);
    for (const [from, to] of [...ranges].sort((one, other) => other[0] - one[0])) {
        const start = Math.max(from, place.start) - place.start;
        const end = Math.min(to, place.end) - place.start;
        text = `${text.slice(0, start)} >>>${text.slice(start, end)}<<< ${text.slice(end)}`;
    }
    return shown(text).replace(/>>> ?/gu, '>>>').replace(/ ?<<</gu, '<<<');
};

const under = folder => readdirSync(folder).flatMap(name => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return ['projection', 'node_modules', '.lib', 'dist'].includes(name) ? [] : under(path);
    return name.endsWith('.md') || name.endsWith('.tsx') ? [path] : [];
});

const print = (file, place, lead, paragraph) => {
    console.log(`=== ${named(file)}:${place.line}`);
    console.log(`Book: ${bookOf(file)} | Chapter: ${chapterOf(file)}${place.section ? ` | Section: ${place.section}` : ''} | Type: ${place.type}`);
    for (const line of lead) console.log(line);
    console.log(`Text: ${paragraph}`);
    console.log('');
};

const show = (target, pattern) => {
    const path = located(target);
    const files = statSync(path).isDirectory() ? under(path) : [path];
    let total = 0;
    for (const file of files) {
        const { source, at, shown } = reader(file);
        const blocks = new Map();
        for (const match of source.matchAll(new RegExp(pattern, 'gu'))) {
            const place = at(match.index);
            const block = blocks.get(place.start) ?? { place, ranges: [] };
            block.ranges.push([match.index, match.index + match[0].length]);
            blocks.set(place.start, block);
        }
        for (const { place, ranges } of blocks.values()) {
            total += 1;
            print(file, place, [], marked(source, place, ranges, shown));
        }
    }
    console.log(`${total} places`);
};

const audit = (log, fragment, ...options) => {
    const kinds = options.includes('kinds');
    const numbers = options.filter(one => /^\d+$/u.test(one)).map(Number);
    const [skip = 0, count = Infinity] = numbers;
    const entries = readFileSync(located(log), 'utf8').split(/\r?\n/u).filter(Boolean).map(line => JSON.parse(line)).filter(one => one.file.includes(fragment));
    const readers = new Map();
    const tally = new Map();
    let printed = 0;
    entries.forEach((one, index) => {
        const file = located(one.file);
        if (!existsSync(file)) { tally.set('the file does not exist now', (tally.get('the file does not exist now') ?? 0) + 1); return; }
        if (!readers.has(file)) readers.set(file, reader(file));
        const { source, at, shown } = readers.get(file);
        const now = Array.isArray(one.new) ? one.new.join('\n') : one.new;
        const was = Array.isArray(one.old) ? one.old.join('\n') : one.old;
        const offset = now === '' ? -1 : source.indexOf(now);
        if (offset < 0) {
            tally.set('the new text is not in the file now', (tally.get('the new text is not in the file now') ?? 0) + 1);
            if (!kinds && index >= skip && printed < count) { printed += 1; console.log(`=== ${one.file}, edit ${index + 1}: the new text is not in the file now\nWas: ${squeeze(was)}\nNew: ${squeeze(now)}\n`); }
            return;
        }
        const place = at(offset);
        const key = `${one.file.split('/').slice(0, 2).join('/')} | ${place.type}`;
        tally.set(key, (tally.get(key) ?? 0) + 1);
        if (kinds || index < skip || printed >= count) return;
        printed += 1;
        print(file, place, [`Edit ${index + 1} of ${entries.length}`, `Was: ${shown(was)}`], marked(source, place, [[offset, offset + now.length]], shown));
    });
    for (const [key, total] of [...tally.entries()].sort()) console.log(`${String(total).padStart(5)}  ${key}`);
    console.log(`${entries.length} edits in the log for "${fragment}"`);
};

const edit = (list, dry) => {
    const edits = JSON.parse(readFileSync(located(list), 'utf8'));
    const dashes = text => (text.match(/\u2014/gu) ?? []).length;
    let applied = 0;
    for (const one of edits) {
        const file = located(one.file);
        const refuse = reason => console.log(`refused, ${reason}: ${one.file}: ${String(one.old).slice(0, 70)}`);
        const source = readFileSync(file, 'utf8');
        if (squeeze(one.book ?? '') !== bookOf(file)) { refuse(`the book is "${bookOf(file)}"`); continue; }
        if (squeeze(one.chapter ?? '') !== chapterOf(file)) { refuse(`the chapter is "${chapterOf(file)}"`); continue; }
        const found = source.split(one.old).length - 1;
        if (found !== 1) { refuse(`the old text occurs ${found} times`); continue; }
        if (dashes(one.new) > dashes(one.old)) { refuse('the new text adds an em dash'); continue; }
        applied += 1;
        if (dry) continue;
        const offset = source.indexOf(one.old);
        const line = source.slice(0, offset).split('\n').length;
        const text = source.replace(one.old, () => one.new);
        writeFileSync(file, text);
        const inside = !relative(root, file).startsWith('..');
        const note = named(file).includes('/.lib/');
        const record = note
            ? { file: named(file), from: line, old: [source.split(/\r?\n/u)[line - 1]], new: [text.split(/\r?\n/u)[line - 1]], table: 'context', book: one.book, chapter: one.chapter }
            : { file: inside ? named(file) : file, old: one.old, new: one.new, book: one.book, chapter: one.chapter };
        const log = !inside ? `${located(list)}.log.jsonl` : join(beside, note ? '15-plain-writing--note-log.jsonl' : '15-plain-writing--log.jsonl');
        appendFileSync(log, `${JSON.stringify(record)}\n`);
    }
    console.log(`${applied} ${dry ? 'would be applied' : 'applied'}, ${edits.length - applied} refused`);
};

if (mode === 'show' && targets.length === 2) show(targets[0], targets[1]);
else if (mode === 'audit' && targets.length >= 2) audit(...targets);
else if (mode === 'edit' && targets.length >= 1) edit(targets[0], targets[1] === 'dry');
else {
    console.log('node 15-plain-writing--context.mjs show <file or folder> <regular expression>');
    console.log('node 15-plain-writing--context.mjs audit <log.jsonl> <part of a path> [kinds] [first edit to skip to] [number of edits]');
    console.log('node 15-plain-writing--context.mjs edit <edits.json> [dry]');
}
