import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url)).replace(/\\/gu, '/');
const ts = createRequire(join(root, 'library/.public/.binding/package.json'))('typescript');
const [folder, twin] = process.argv.slice(2);

if (folder === undefined) {
    console.log('usage: node 15-plain-writing--code.mjs <folder> [twin folder]');
    console.log('a folder is written from the repository root');
    console.log('compares the code of every changed source file with the last commit, with the comments removed');
    console.log('with a twin folder, also requires each changed file to be identical to the file at the same path in the twin');
    process.exit(1);
}

const git = (...words) => execFileSync('git', ['-C', root, ...words], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const unix = text => text.replace(/\r\n/gu, '\n');
const kind = file => file.endsWith('.tsx') ? ts.ScriptKind.TSX : file.endsWith('.ts') ? ts.ScriptKind.TS : ts.ScriptKind.JS;
const printer = ts.createPrinter({ removeComments: true });
const code = (file, text) => createHash('sha256').update(printer.printFile(ts.createSourceFile(file, unix(text), ts.ScriptTarget.Latest, true, kind(file)))).digest('hex');

const changed = git('diff', '--name-only', 'HEAD', '--', folder).split('\n').filter(file => /\.(ts|tsx|mjs|js)$/u.test(file));
let same = 0;
const differing = [];
for (const file of changed) {
    const path = join(root, file);
    if (!existsSync(path)) { differing.push(`REMOVED ${file}`); continue; }
    const now = readFileSync(path, 'utf8');
    const before = git('show', `HEAD:${file}`);
    if (code(file, now) !== code(file, before)) { differing.push(`CODE DIFFERS ${file}`); continue; }
    if (twin !== undefined) {
        const other = join(root, twin, file.slice(folder.replace(/\/$/u, '').length + 1));
        if (!existsSync(other) || unix(readFileSync(other, 'utf8')) !== unix(now)) { differing.push(`TWIN DIFFERS ${file}`); continue; }
    }
    same += 1;
}
console.log(`${folder}: ${changed.length} changed source files, ${same} with the code of the last commit${twin === undefined ? '' : ` and identical in ${twin}`}, ${differing.length} not`);
for (const line of differing) console.log(`  ${line}`);
process.exitCode = differing.length === 0 ? 0 : 1;
