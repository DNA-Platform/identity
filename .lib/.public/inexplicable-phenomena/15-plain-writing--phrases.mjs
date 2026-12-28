import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const most = Number(process.argv[2] ?? 0);
const skipped = new Set(['node_modules', '.binding', 'package', '.git', 'dist']);
const patterns = {
    'find the way': /\b(find|finds|finding|found) (the|their|its|a|his|her) way\b/iu,
    'the way back/on': /\bthe way (back|on|in|out|through|there|up|down)\b/iu,
    'what a reader …': /\bwhat (a|the) (reader|person|book|chapter|writing|library) \w+/iu,
    'where a …': /\bwhere (a|the) (reader|book|person|chapter|writing) \w+/iu,
    'leaves behind': /\b(leaves?|left|leaving) (behind|on the page)\b/iu,
    'stands': /\bstands?\b|\bstood\b|\bstanding\b/iu,
    'one to …, one to …': /\bone to \w+[^.]{0,40}\bone to\b/iu,
    'anyone who / would': /\banyone (who|would|already|can)\b/iu,
    'comes back / found again': /\bcomes? back\b|\bfound again\b|\bnever remembered\b|\bheard of\b/iu,
    'turn': /\bturns?\b|\bturned\b|\bturning\b/iu,
    'said': /\b(is|are|was|were) said\b|\bsaid (one|once|in|by|at)\b|\bsays\b/iu,
    'figurative': /\bin the mirror of\b|\bspent in\b|\bby hand\b|\ba hand\b|\bheld a book\b|\btake their time\b|\bnever has to learn\b/iu,
    'keeps / holds / carries': /\b(keeps?|kept|holds?|held|carr(y|ies|ied))\b/iu,
    'lives / sits / rests / belongs': /\b(lives?|sits?|rests?|belongs?)\b/iu,
    'and nothing else': /\bnothing else\b|\band no others\b|\bthat is all\b|\band nothing more\b|\bnothing new\b/iu,
    'whatever / however': /\b(whatever|however far|whichever|wherever)\b/iu,
    'its own': /\b(of|on|in) (its|their) own\b/iu,
    'the one …': /\bthe one (it|its|that|a|the|in)\b/iu,
    'never / always absolutes': /\bnever (is|are|was|were|a|the|in|made|moves|render|replace)\b/iu,
    'gives / takes': /\b(gives?|given|takes?|took|taken) (a|the|its|their|back|on)\b/iu,
};

const files = [];
const walk = folder => {
    for (const name of readdirSync(folder)) {
        if (skipped.has(name)) continue;
        const path = join(folder, name);
        if (statSync(path).isDirectory()) { walk(path); continue; }
        if (/~(code|glossary|book|design|unit-tests|browser-tests)\.tsx?$/u.test(name)) continue;
        if (name.endsWith('.tsx') || name.endsWith('~abstraction.txt') || (name.endsWith('.md') && folder.includes('.lib'))) files.push(path);
    }
};
walk(root);

const sentence = (line, at) => {
    const before = Math.max(line.lastIndexOf('. ', at) + 2, 0);
    const after = line.indexOf('. ', at);
    return line.slice(before, after === -1 ? line.length : after + 1).trim();
};

const found = Object.fromEntries(Object.keys(patterns).map(one => [one, []]));
for (const path of files) {
    const name = relative(root, path).replace(/\\/gu, '/');
    readFileSync(path, 'utf8').split('\n').forEach((line, at) => {
        const text = line.trim();
        if (text.startsWith('import ') || (text.startsWith('<') && !/[a-z] [a-z]/u.test(text.replace(/<[^>]*>/gu, '')))) return;
        for (const [label, pattern] of Object.entries(patterns)) {
            const hit = pattern.exec(text);
            if (hit !== null) found[label].push({ name, line: at + 1, text: sentence(text, hit.index).replace(/<[^>]*>/gu, '').replace(/\s+/gu, ' ').slice(0, 260) });
        }
    });
}

const group = name => name.includes('.lib/') ? '.lib' : name.split('/')[0] === '.public' ? 'public' : name.split('/')[0];
console.log(`${files.length} files read`);
for (const [label, hits] of Object.entries(found)) {
    const by = {};
    for (const one of hits) by[group(one.name)] = (by[group(one.name)] ?? 0) + 1;
    console.log(`\n== ${label}: ${hits.length}  ${Object.entries(by).map(([book, count]) => `${book} ${count}`).join(', ')}`);
    const seen = new Set();
    const spread = hits.filter(one => !one.name.includes('.lib/') && !seen.has(one.name) && seen.add(one.name));
    for (const one of spread.slice(0, most)) console.log(`  ${one.name}:${one.line}  ${one.text}`);
}
