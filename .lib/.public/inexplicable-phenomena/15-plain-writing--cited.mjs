import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url)).replace(/\\/gu, '/');
const [before, after] = process.argv.slice(2);

if (!before || !after) {
    console.log('usage: node 15-plain-writing--cited.mjs <before> <after>');
    console.log('finds each string of the code that a note cites word for word, and reports a note that cites it fewer times after the edits');
    console.log('the strings are the literals of 24 characters or more in the .ts, .tsx and .mjs files under library/, outside node_modules, dist and .lib');
    console.log('before and after are two folders of notes with the same layout; a path is absolute or from the repository root');
    process.exit(1);
}

const placed = path => (isAbsolute(path) ? path : join(root, path)).replace(/\\/gu, '/');

const walk = (folder, wanted, skipped, found = []) => {
    for (const name of readdirSync(folder)) {
        if (skipped.has(name)) continue;
        const path = join(folder, name).replace(/\\/gu, '/');
        if (statSync(path).isDirectory()) walk(path, wanted, skipped, found);
        else if (wanted.test(name)) found.push(path);
    }
    return found;
};

const literals = new Set();
for (const file of walk(join(root, 'library'), /\.(ts|tsx|mjs)$/u, new Set(['node_modules', 'dist', '.lib', '.git', '.archive']))) {
    if (statSync(file).size > 2_000_000) continue;
    const text = readFileSync(file, 'utf8');
    for (const found of text.matchAll(/'((?:[^'\\\n]|\\.){24,})'|"((?:[^"\\\n]|\\.){24,})"|`([^`$\\]{24,})`/gu)) {
        const one = (found[1] ?? found[2] ?? found[3]).replace(/\\(['"`])/gu, '$1').trim();
        if (one.includes(' ') && /\p{L}{3}/u.test(one) && !one.includes('\n')) literals.add(one);
    }
}

const notes = walk(placed(before), /\.md$/u, new Set(['projection'])).map(path => path.slice(placed(before).length + 1));
const texts = notes.map(name => ({ name, old: readFileSync(join(placed(before), name), 'utf8'), now: existsSync(join(placed(after), name)) ? readFileSync(join(placed(after), name), 'utf8') : null }));
const corpus = texts.map(one => one.old).join('\n');
const cited = [...literals].filter(one => corpus.includes(one));
const count = (text, one) => text.split(one).length - 1;

let lost = 0;
for (const { name, old, now } of texts) {
    if (now === null || old === now) continue;
    for (const one of cited) {
        const was = count(old, one);
        if (was === 0) continue;
        const is = count(now, one);
        if (is >= was) continue;
        lost += was - is;
        console.log(`${name}: cited ${was} times before and ${is} after: ${one}`);
    }
}
console.log(`${literals.size} strings in the code, ${cited.length} cited word for word in the ${notes.length} notes, ${lost} citations lost`);
process.exitCode = lost === 0 ? 0 : 1;
