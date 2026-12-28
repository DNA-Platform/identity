# On Rules

- **specification:** Rule
- **author:** [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

---

A rule is a platform-enforced convention. It lives at `.claude/rules/*.md`. Claude Code loads it automatically — globally or when a file matching its path scope enters context. Rules are the wiring between the codebase and the library: they ensure the right knowledge is present when the right code is touched.

## The embedding-and-linking pattern

Every rule follows the [embedding-and-linking pattern](00-the-environmentalist.md#the-embedding-and-linking-pattern): embed the minimum for the platform to act, then link to the library for depth. A rule says WHAT the convention is in a few sentences — enough to enforce it. The library book it links to says WHY the convention exists, WHEN it applies, and WHAT the full specification is.

This means rules are intentionally thin. Every word in a rule costs context budget — the platform loads them, so their content occupies the window. The library is read on demand. The rule is the enforcement. The library is the understanding.

## Path-scoped rules

Rules with `paths:` frontmatter load only when Claude opens a file matching the pattern. This is how [territory](../..teamsmanship/05-territory.md) wires knowledge to code. When Claude opens a file in `library/chemistry/src/`, a path-scoped rule can load that says: this is Cathy's territory, here's the the [Reference Desk](../reference-desk/05-coding-philosophy.md), here's the reactive model. The agent is immediately connected to the right knowledge for the code they're touching.

Path-scoped rules should exist for every significant territory in the [territory registry](../..teamsmanship/05-territory.md). The territory defines WHO owns a path. The rule enacts that ownership by loading the right context when files in that path enter the window.

The compiler writes one path-scoped rule, `library.md`, which is scoped to `.claude/library/**`. It contains how to find a page, the fields of a cover, the four layers of synopsis, and a paragraph that sends a reader to [On Names](../bookkeeping/04-on-names.md) before naming or renaming a page.

## Global rules

Rules without `paths:` frontmatter load every session. They apply universally. The compiler writes two of them.

`team.md` contains links to the [library](../..librarianship/.cover.md) and [team](../..teamsmanship/.cover.md) catalogues, so that every session has a path into the library, and the instruction to read the last autobiography chapter after compaction.

`voice.md` contains the nametag convention from [Voice](../teamspeak/01-voice.md), with Arthur as the default speaker, and the six points that make a turn easy to scan. It then separates speech from writing with a list of three items about a page: the subject of a verb of doing can do it, a title is a name and not a summary, and a teammate reads [Voice Lessons](../voice-lessons/.cover.md) before writing a page that another reader opens. This rule contains enough for a teammate to follow the convention without opening a link, because the convention applies from the first paragraph of every session.

## Thickness calibration

Thick enough to work without following links. Thin enough to preserve context budget. The rule carries the enforcement — the minimum an agent needs to comply. The library carries the rationale — the full explanation an agent reads when they need to understand WHY.

When a rule's content drifts from the library book it links to, a reader following the link discovers the drift. The link IS the consistency check. The library is always the source of truth. When the library changes, the rule is recompiled to match.

## The compiler

[03-on-rules--compiler.ts](03-on-rules--compiler.ts) reads the [territory](../..teamsmanship/05-territory.md) assignments and the relevant library books, then generates `.claude/rules/*.md` files. Run with `npx tsx 03-on-rules--compiler.ts <library-path> [--write]`. Without `--write`, previews. With `--write`, writes the files.

Path-scoped rules are generated from territory assignments. Global rules are generated from team-wide conventions. The specification defines what each rule must look like. The compiler assembles the content. It writes three files, `team.md`, `voice.md` and `library.md`, all in plain standard English with no em dash.

## Provenance

Every compiled rule file is a generated artifact. It should not be hand-edited — when the library changes, the compiler regenerates it. The compilation chain: `03-on-rules.md` specifies, `03-on-rules--compiler.ts` compiles, `.claude/rules/*.md` is the output. A reader who finds a compiled rule follows this chain backward to reach the specification that governs it.

<!-- citations -->
[embedding-pattern]: 00-the-environmentalist.md#the-embedding-and-linking-pattern
[territory]: ../..teamsmanship/05-territory.md
[voice-convention]: ../teamspeak/01-voice.md
[librarianship]: ../..librarianship/.cover.md
[teamsmanship]: ../..teamsmanship/.cover.md
