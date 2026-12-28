import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const git = (...words) => execFileSync('git', ['-C', root, '-c', 'core.safecrlf=false', ...words], { encoding: 'utf8' });
const width = line => [...line.replace(/\s+$/u, '')].length;

const blocks = source => {
    const found = new Map();
    let name = '(top)';
    source.split('\n').forEach((line, at) => {
        const head = /^\[ (.+) \]$/u.exec(line.trim());
        if (head !== null) {
            name = head[1];
            return;
        }
        found.set(name, [...(found.get(name) ?? []), { at: at + 1, line }]);
    });
    return found;
};

const changed = git('diff', '--name-only', 'HEAD', '--', '*~abstraction.txt').split('\n').filter(Boolean);
let wider = 0;
for (const file of changed) {
    const now = blocks(readFileSync(join(root, file), 'utf8'));
    const before = blocks(git('show', `HEAD:${file}`));
    for (const [name, lines] of now) {
        const was = before.get(name);
        if (was === undefined) continue;
        const limit = Math.max(...was.map(one => width(one.line)));
        for (const one of lines) {
            if (width(one.line) <= limit) continue;
            wider += 1;
            console.log(`${file}:${one.at} [${name}] was at most ${limit} characters, now ${width(one.line)}`);
            console.log(`|${one.line}|`);
        }
    }
}
console.log(`${changed.length} changed figures, ${wider} lines wider than the widest line of their block at the last commit`);
process.exitCode = wider === 0 ? 0 : 1;
