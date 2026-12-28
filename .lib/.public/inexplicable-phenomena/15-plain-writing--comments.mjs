import { appendFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url)).replace(/\\/gu, '/');
const log = fileURLToPath(new URL('./15-plain-writing--comment-log.jsonl', import.meta.url));
const [mode, ...targets] = process.argv.slice(2);

const skipped = new Set(['node_modules', 'dist', '.pages', 'application', '.lib', '.galleys']);
const dialect = /\bstands?\b|\bstood\b|\bstanding\b|\bwhat (a|the) (reader|person|book|chapter|writing|library) \w+|\b(is|are|was|were) said\b|\bsays\b|\bsaid\b|\b(keeps?|kept|holds?|held|carr(y|ies|ied))\b|\b(lives?|sits?|rests?)\b|\bturns?\b|\bturned\b|\bnothing else\b|\band no others\b|\bthat is all\b|\band nothing more\b|\b(its|the|their) way\b|\bpress(es|ed)?\b|\bdraws?\b|\bdrawn\b|\bdrew\b|\u2014|\bthing\b|\banswers?\b|\basks?\b|\btells?\b|\bknows?\b|\bwants?\b|\bgives?\b|\btakes?\b|\bmeets?\b|\bwears?\b|\bworn\b|\bhands?\b|\bhanded\b/giu;
const isComment = text => /^(\/\/|\/\*|\*)/u.test(text.trim());
const isCommentLine = text => isComment(text) || /\*\/\s*$/u.test(text);

const usage = () => {
    console.log('usage: node 15-plain-writing--comments.mjs show <files>');
    console.log('       node 15-plain-writing--comments.mjs scan <folder> [lines]');
    console.log('       node 15-plain-writing--comments.mjs apply <edits.json> [dry]');
    console.log('       node 15-plain-writing--comments.mjs strings <folder> [lines]');
    console.log('a path is written from the repository root');
    console.log('an edit is { "file": "...", "from": 12, "to": 14, "starts": "first words of line 12", "lines": ["// ...", "// ..."] }');
    process.exit(1);
};

const filesUnder = folder => {
    const found = [];
    const walk = at => {
        for (const name of readdirSync(at)) {
            if (skipped.has(name)) continue;
            const path = join(at, name);
            if (statSync(path).isDirectory()) walk(path);
            else if (/\.(ts|tsx|mjs|js)$/u.test(name)) found.push(path.replace(/\\/gu, '/'));
        }
    };
    walk(join(root, folder));
    return found;
};

const show = files => {
    for (const target of files) {
        const lines = readFileSync(join(root, target), 'utf8').split(/\r?\n/u);
        console.log(`=== ${target} (${lines.length} lines)`);
        let after = 0;
        let gap = false;
        lines.forEach((line, at) => {
            const trailing = !isComment(line) && /\s\/\/\s/u.test(line);
            if (isComment(line) || trailing) {
                if (gap) console.log('   ...');
                gap = false;
                console.log(`${at + 1}${trailing ? 't' : ''}: ${line.trimEnd().slice(0, 260)}`);
                after = 2;
            } else if (after > 0 && line.trim()) {
                console.log(`${at + 1}| ${line.trimEnd().slice(0, 150)}`);
                after -= 1;
            } else gap = true;
        });
    }
};

const scan = (folder, listed) => {
    const withoutQuotations = text => text.replace(/"[^"]*"/gu, '""').replace(/`[^`]*`/gu, '``');
    let comments = 0;
    let matched = 0;
    const counts = new Map();
    for (const file of filesUnder(folder)) {
        let open = false;
        readFileSync(file, 'utf8').split(/\r?\n/u).forEach((line, at) => {
            const text = line.trim();
            if (!isComment(text)) { open = false; return; }
            comments += 1;
            let rest = text;
            if (open) {
                const close = rest.indexOf('"');
                if (close === -1) return;
                rest = rest.slice(close + 1);
                open = false;
            }
            let checked = withoutQuotations(rest);
            if ((rest.match(/"/gu) ?? []).length % 2 === 1) {
                checked = checked.slice(0, checked.lastIndexOf('"'));
                open = true;
            }
            const hits = checked.match(dialect);
            if (hits === null) return;
            matched += 1;
            for (const hit of hits) counts.set(hit.toLowerCase(), (counts.get(hit.toLowerCase()) ?? 0) + 1);
            if (listed) console.log(`${file.slice(root.length)}:${at + 1}: [${hits.join(', ')}] ${text.slice(0, 170)}`);
        });
    }
    console.log(`${folder}: ${comments} comment lines, ${matched} match a pattern outside a quotation`);
    console.log([...counts.entries()].sort((one, other) => other[1] - one[1]).map(([word, count]) => `${word} ${count}`).join(', '));
};

const apply = (file, dry) => {
    const byFile = new Map();
    for (const one of JSON.parse(readFileSync(file, 'utf8'))) byFile.set(one.file, [...(byFile.get(one.file) ?? []), one]);
    let applied = 0;
    let refused = 0;
    for (const [target, list] of byFile) {
        const path = join(root, target);
        const source = readFileSync(path, 'utf8');
        const ending = source.includes('\r\n') ? '\r\n' : '\n';
        const lines = source.split(/\r?\n/u);
        let floor = Infinity;
        for (const one of [...list].sort((first, second) => second.from - first.from)) {
            const to = one.to ?? one.from;
            const old = lines.slice(one.from - 1, to);
            const reason =
                to >= floor ? 'overlaps another edit' :
                old.length === 0 ? 'no such lines' :
                !old.every(isCommentLine) ? `line is not a comment: ${old.find(text => !isCommentLine(text))?.trim().slice(0, 60)}` :
                !one.lines.every(isCommentLine) ? `new line is not a comment: ${one.lines.find(text => !isCommentLine(text))?.slice(0, 60)}` :
                one.starts && !old[0].includes(one.starts) ? `line ${one.from} does not contain "${one.starts}"` :
                null;
            if (reason) {
                refused += 1;
                console.log(`REFUSED ${target}:${one.from} ${reason}`);
                continue;
            }
            floor = one.from;
            const indent = /^\s*/u.exec(old[0])[0];
            if (!dry) appendFileSync(log, `${JSON.stringify({ file: target, from: one.from, old: old.map(text => text.trim()), new: one.lines })}\n`);
            lines.splice(one.from - 1, old.length, ...one.lines.map(text => `${indent}${text}`));
            applied += 1;
        }
        if (!dry) writeFileSync(path, lines.join(ending));
    }
    console.log(`${applied} applied, ${refused} refused${dry ? ' (dry run, nothing written)' : ''}`);
    process.exitCode = refused === 0 ? 0 : 1;
};

const strings = (folder, listed) => {
    const ts = createRequire(join(root, 'library/.public/.binding/package.json'))('typescript');
    const tests = /\.(test|regression|performance)\.|\/(\.test|tests|bench|app)\//u;
    const files = filesUnder(folder).filter(file => !tests.test(file));
    let total = 0;
    let matched = 0;
    for (const file of files) {
        const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
        const visit = node => {
            const isText = ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateExpression(node);
            if (isText && !ts.isImportDeclaration(node.parent) && !ts.isExportDeclaration(node.parent)) {
                const text = node.getText(source);
                if (/\s/u.test(text) && text.length > 24) {
                    total += 1;
                    dialect.lastIndex = 0;
                    if (dialect.test(text)) {
                        matched += 1;
                        if (listed) console.log(`${file.slice(root.length)}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}: ${text.replace(/\s+/gu, ' ').slice(0, 150)}`);
                    }
                }
                if (ts.isTemplateExpression(node)) return;
            }
            ts.forEachChild(node, visit);
        };
        visit(source);
    }
    console.log(`${folder}: ${files.length} files without tests, ${total} sentences in strings, ${matched} match a pattern`);
};

if (mode === 'show' && targets.length > 0) show(targets);
else if (mode === 'strings' && targets.length > 0) strings(targets[0], targets[1] === 'lines');
else if (mode === 'scan' && targets.length > 0) scan(targets[0], targets[1] === 'lines');
else if (mode === 'apply' && targets.length > 0) apply(targets[0], targets[1] === 'dry');
else usage();
