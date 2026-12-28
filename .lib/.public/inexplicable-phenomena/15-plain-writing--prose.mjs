import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const [mode, ...targets] = process.argv.slice(2);
const skipped = new Set(['node_modules', '.binding', 'package', '.git', 'dist', '.lib']);

if (mode !== 'count' && mode !== 'show') {
    console.log('usage: node 15-plain-writing--prose.mjs <count|show> <folder or file from the repository root>...');
    process.exit(1);
}

const chapters = folder => {
    const found = [];
    const walk = one => {
        for (const name of readdirSync(one).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
            if (skipped.has(name)) continue;
            const path = join(one, name);
            if (statSync(path).isDirectory()) { walk(path); continue; }
            if (name.includes('~') && !name.endsWith('~abstraction.txt')) continue;
            if (name.endsWith('.tsx') || name.endsWith('~abstraction.txt')) found.push(path);
        }
    };
    const start = join(root, folder);
    if (statSync(start).isDirectory()) walk(start); else found.push(start);
    return found;
};

const text = line => {
    const trimmed = line.trim();
    if (trimmed === '' || trimmed.startsWith('import ') || trimmed.startsWith('export ') || trimmed.startsWith('//')) return false;
    const bare = trimmed.replace(/<[^>]*>/gu, '').replace(/\{[^}]*\}/gu, '').trim();
    if (!/[A-Za-z]{3,} [A-Za-z]{2,}/u.test(bare) && !/^[A-Z][A-Za-z' ]{2,}$/u.test(bare)) return false;
    if (/^(identifier|type|name|className|title)=/u.test(trimmed)) return false;
    if (/^[)}\]]/u.test(trimmed) || /^<\/?[A-Z][A-Za-z]*\s*\/?>$/u.test(trimmed)) return false;
    return true;
};

let words = 0;
let lines = 0;
for (const target of targets) {
    for (const path of chapters(target)) {
        const name = relative(root, path).replace(/\\/gu, '/');
        const kept = readFileSync(path, 'utf8').split('\n').map((line, at) => ({ at: at + 1, line })).filter(one => name.endsWith('.txt') || text(one.line));
        if (kept.length === 0) continue;
        const count = kept.reduce((sum, one) => sum + one.line.trim().split(/\s+/u).length, 0);
        words += count;
        lines += kept.length;
        if (mode === 'count') { console.log(`${String(count).padStart(6)}  ${name}`); continue; }
        console.log(`\n#### ${name}`);
        for (const one of kept) console.log(`${one.at}: ${one.line.trim()}`);
    }
}
console.log(`\n${lines} lines of text, ${words} words`);
