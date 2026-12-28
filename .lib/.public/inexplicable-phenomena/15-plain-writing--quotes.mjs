import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url)).replace(/\\/gu, '/');
const [before, after, detail] = process.argv.slice(2);

if (!before || !after) {
    console.log('usage: node 15-plain-writing--quotes.mjs <before> <after> [all]');
    console.log('compares a note, or every note of a folder, with the copy that was made before the edits');
    console.log('a path is absolute or from the repository root; two folders are compared note by note, by file name');
    console.log('reports each quotation of 24 characters or more, each anchor and each link destination of the old note that the new note lacks, and each em dash outside a quotation');
    console.log('all: prints a line for every note, including a note with nothing to check');
    process.exit(1);
}

const placed = path => (isAbsolute(path) ? path : join(root, path)).replace(/\\/gu, '/');
const flat = text => text.replace(/[*_>]/gu, '').replace(/\s+/gu, ' ');
const quotations = text => [...flat(text).matchAll(/"([^"]*)"/gu)].map(found => found[1].trim()).filter(one => one.length >= 24);
const anchors = text => [...text.matchAll(/<a id="([^"]+)">/gu)].map(found => found[1]);
const destinations = text => [...text.matchAll(/\]\(([^)\s]+)\)/gu)].map(found => found[1]);
const outside = text => text.replace(/^(\s*(?:\d+\.|-) \[[^\]]*\]\([^)]*\)) \u2014 /u, '$1 ').replace(/"[^"]*"/gu, '""').replace(/`[^`]*`/gu, '``');

const compare = (name, oldPath, newPath) => {
    const old = readFileSync(oldPath, 'utf8');
    const now = readFileSync(newPath, 'utf8');
    if (old === now) return { name, changed: false, count: 0 };
    const text = flat(now);
    const missing = {
        quotation: [...new Set(quotations(old))].filter(one => !text.includes(one)),
        anchor: [...new Set(anchors(old))].filter(one => !anchors(now).includes(one)),
        link: [...new Set(destinations(old))].filter(one => !destinations(now).includes(one)),
    };
    const dashes = now.split(/\r?\n/u).map((line, at) => [at + 1, line]).filter(([, line]) => outside(line).includes('\u2014'));
    for (const [type, list] of Object.entries(missing)) for (const one of list) console.log(`${name}: ${type} not kept: ${one}`);
    for (const [at, line] of dashes) console.log(`${name}: em dash at line ${at}: ${line.slice(0, 120)}`);
    const count = missing.quotation.length + missing.anchor.length + missing.link.length + dashes.length;
    if (detail === 'all') console.log(`${name}: ${quotations(old).length} quotations, ${anchors(old).length} anchors, ${new Set(destinations(old)).size} link destinations; ${count} to check`);
    return { name, changed: true, count };
};

const oldPlace = placed(before);
const newPlace = placed(after);
const results = [];
if (statSync(oldPlace).isDirectory()) {
    for (const name of readdirSync(oldPlace).filter(one => one.endsWith('.md')).sort()) {
        if (!existsSync(join(newPlace, name))) { console.log(`${name}: not in the new folder`); continue; }
        results.push(compare(name, join(oldPlace, name), join(newPlace, name)));
    }
} else results.push(compare(after.split(/[\\/]/u).pop(), oldPlace, newPlace));

const changed = results.filter(one => one.changed);
const count = results.reduce((sum, one) => sum + one.count, 0);
console.log(`${results.length} notes compared, ${changed.length} changed, ${count} to check`);
process.exitCode = count === 0 ? 0 : 1;
