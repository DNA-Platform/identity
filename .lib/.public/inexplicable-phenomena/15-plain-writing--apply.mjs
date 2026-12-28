import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const log = fileURLToPath(new URL('./15-plain-writing--log.jsonl', import.meta.url));
const [file, mode] = process.argv.slice(2);

if (file === undefined) {
    console.log('usage: node 15-plain-writing--apply.mjs <edits.json> [dry]');
    console.log('an edit is { "file": "<path from the repository root>", "old": "...", "new": "...", "all": false }');
    process.exit(1);
}

const edits = JSON.parse(readFileSync(file, 'utf8'));
const dry = mode === 'dry';

const byFile = new Map();
for (const one of edits) byFile.set(one.file, [...(byFile.get(one.file) ?? []), one]);

let applied = 0;
let missed = 0;
for (const [name, list] of byFile) {
    const path = join(root, name);
    let source = readFileSync(path, 'utf8');
    for (const one of list) {
        const count = source.split(one.old).length - 1;
        if (count !== 1 && !(one.all && count > 0)) {
            missed += 1;
            console.log(`MISS (${count}) ${name}: ${one.old.slice(0, 90)}`);
            continue;
        }
        source = one.all ? source.split(one.old).join(one.new) : source.replace(one.old, () => one.new);
        applied += 1;
        if (!dry) appendFileSync(log, `${JSON.stringify({ file: name, old: one.old, new: one.new })}\n`);
    }
    if (!dry) writeFileSync(path, source);
}
console.log(`${applied} applied, ${missed} missed${dry ? ' (dry run, nothing written)' : ''}`);
process.exitCode = missed === 0 ? 0 : 1;
