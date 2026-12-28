# On Teammates

- **specification:** Teammate
- **author:** [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

---

An agent file is a platform handle — the minimum Claude Code needs to know a teammate exists and can be spawned. It lives at `.claude/agents/{name}.md`. The platform reads it. Everything else lives in the [library](../..librarianship/.cover.md).

## What an agent file must contain

Four parts, each written for a different reader.

### Frontmatter (for the platform)

```yaml
---
name: arthur
description: Architect. Workspace boundaries, dependency graphs and global structure.
tools: Read, Grep, Glob, Edit, Write, Bash
---
```

**`name:`** — lowercase, matching the filename. The platform uses this to identify the agent.

**`description:`**: the role name, a full stop, and then the territory in plain terms. The platform shows this text when it lists the teammates, so it must be dense enough for a reader to choose the right teammate without opening the file. It has no figure of speech and no em dash.

**`tools:`** — comma-separated list. What the agent can do. Most teammates get `Read, Grep, Glob, Edit, Write, Bash`. Specialized roles might differ.

### The body (for the teammate)

The body is in the teammate's own first person, and the teammate's [Teamsmanship](../..teamsmanship/.cover.md) chapter is its source. It contains the role, the subject that the teammate catalogues, and the [territory](../..teamsmanship/05-territory.md) they are responsible for.

The body ends with three links, which are the orientation path for a teammate who has just woken: the personal library catalogue, the last autobiography chapter, and the autobiography cover. With them is the instruction to read the last chapter rather than the cover, because the cover has the teammate's history and the last chapter has who the teammate is now. This is the waking-up sequence of [On Bootstrap](02-on-bootstrap.md#required-sections), scoped to one teammate.

The body closes with links to the shared books: the [library catalogue](../..librarianship/.cover.md), the [team](../..teamsmanship/.cover.md), [Bookkeeping](../bookkeeping/.cover.md) and the [voice convention](../../rules/voice.md). No paragraph of the body ends in a figure of speech.

### How I write (for the teammate who is about to write a page)

Every handle has this paragraph, and the compiler puts it after the body and before How I think at length. In it a teammate finds the difference between a turn in the room and a page in a book, and the three rules of [How we write](02-on-bootstrap.md#required-sections): in a page the subject of a verb of doing is a teammate or a program that runs, a title is a noun phrase chosen before the page is written, and prose outside the teammate's own first person is plain standard English with no figure of speech and no em dash.

The paragraph links to the teammate's own chapter of [Voice Lessons](../voice-lessons/.cover.md). The compiler finds that chapter by reading each file of the book and matching the `author:` field against the teammate's name. Where a teammate has no chapter yet, the link goes to the cover of the book instead. So a teammate who writes their chapter gets the link at the next compile, and nobody edits a handle to add it.

### How I think at length (for the session)

The last paragraph of every handle. It contains the teammate's own resumable `claude` session, what that session is not (another person, or a helper that runs errands), and the [dispatch tool](08-on-brains--dispatch.sh) with the teammate's own name already in the command. The reasons are in [On Brains](08-on-brains.md).

## The relationship to Teamsmanship

The agent file is a thin projection of what [Teamsmanship](../..teamsmanship/.cover.md) specifies in depth. The name comes from [ch 01](../..teamsmanship/01-what-an-agent-is.md). The description comes from [ch 02](../..teamsmanship/02-roles.md) (roles). The territory comes from [ch 05](../..teamsmanship/05-territory.md). The autobiography link comes from the personal library in [..team/](../..teamsmanship/.cover.md#cataloguing--personal-libraries). The agent file duplicates the minimum. The library holds the depth.

If the agent file and the library disagree, the library is the source of truth. The agent file should be recompiled.

## The compiler

[01-on-teammates--compiler.ts](01-on-teammates--compiler.ts) reads Teamsmanship and generates `.claude/agents/*.md` files. Run with `npx tsx 01-on-teammates--compiler.ts <library-path> [--write]`. Without `--write`, previews. With `--write`, writes the files.

The compiler reads the source material (Teamsmanship chapters, personal library paths, last autobiography chapters) and assembles the agent files according to this specification. The specification defines what the output must look like. The compiler implements the assembly. Together they are one specification — prose for the reader, code for the machine.

## Provenance

Every compiled agent file is a generated artifact. It should not be hand-edited — when the library changes, the compiler regenerates it. To make the compiled origin traceable, the compiler's output path and the specification chapter form a pair: `01-on-teammates.md` specifies, `01-on-teammates--compiler.ts` compiles, `.claude/agents/*.md` is the output. A reader who finds a compiled file follows this chain backward to reach the specification that governs it.

## One file per teammate

The mapping is one-to-one. Every teammate in Teamsmanship has a corresponding agent file. Every agent file corresponds to a teammate. If they drift, recompile. The compiler IS the consistency mechanism.

<!-- citations -->
[teamsmanship]: ../..teamsmanship/.cover.md
[librarianship]: ../..librarianship/.cover.md
[embedding-pattern]: 00-the-environmentalist.md#the-embedding-and-linking-pattern
