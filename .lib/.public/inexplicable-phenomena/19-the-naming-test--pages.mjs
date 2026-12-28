import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [root, out] = process.argv.slice(2);

if (!root || !out) {
  console.error('Usage: node 19-the-naming-test--pages.mjs <repository root> <output folder>');
  process.exit(1);
}

const library = join(root, '.claude', 'library');

const pages = [
  '..teamsmanship/..team/david/the-devops-journal/03-the-second-deployment-is-boring.md',
  '..teamsmanship/..team/adam/verified-automation/03-recovery-is-not-optional.md',
  '..teamsmanship/..team/adam/the-pipeline/03-what-metadata-lies-about.md',
  '..teamsmanship/..team/queenie/test-architecture/05-what-a-green-exercises.md',
  '..teamsmanship/01-what-an-agent-is.md',
  'we-speak/03-experience-is-representational.md',
  '..teamsmanship/..team/libby/the-art-of-the-portrait/05-the-medium-is-formal.md',
  '..teamsmanship/..team/claude/inhabiting-an-identity/07-what-the-portraits-taught-the-theory.md',
];

mkdirSync(out, { recursive: true });

pages.forEach((page, index) => {
  const lines = readFileSync(join(library, page), 'utf8').split(/\r?\n/);
  const title = lines.findIndex(line => /^#\s+\S/.test(line));
  const body = lines
    .filter((line, at) => at !== title)
    .filter(line => !/^\s*-\s+\*\*(author|coauthor|subject|specification):\*\*/.test(line))
    .filter(line => !/^<!--/.test(line))
    .join('\n')
    .replace(/^\s*---\s*\n/, '')
    .trim();
  const name = `page-${index + 1}.md`;
  writeFileSync(join(out, name), body + '\n', 'utf8');
  console.log(`${name}  ${body.split(/\s+/).length} words  title removed: ${lines[title].replace(/^#\s+/, '')}`);
});
