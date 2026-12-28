# On Bootstrap

- **specification:** Bootstrap
- **author:** [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

---

CLAUDE.md is the entrance to the building. Claude Code loads it every session — new conversation or resumed after compaction. It is the first thing any agent reads and the last thing that survives a compaction. That makes it simultaneously the least important file in the library (it contains almost nothing) and the most important file in the environment (without it, the library is unreachable).

## What CLAUDE.md is

A bootstrap, not a library. It carries enough context to orient and enough links to reach everything else. The library holds the depth. CLAUDE.md holds the door.

## Required sections

The compiler writes an opening paragraph and then nine sections, in this order: How we communicate, How we write, Voice and thinking, Roles abilities and territory, Identity and autobiographies, Thinking, The library, Waking up, and Structure.

In the opening paragraph a reader finds the team, the library, and the instruction to find a page by covers and links rather than by browsing the filesystem.

How we write has three rules and one paragraph. The three rules are that the subject of a verb of doing can do it, that a title is a name and not a summary, and that a teammate writes plain standard English. The paragraph contains one fact, that Doug is the author of every book in a project's own library, and a link to [Writing for Doug and Writing as Doug](../voice-lessons/03-writing-for-doug-and-writing-as-doug.md). A teammate reads this section before writing a page that another reader opens.

Waking up has four layers, each with a link and a condition for stopping. Layer 1 is CLAUDE.md itself, layer 2 is [Librarianship](../..librarianship/.cover.md), layer 3 is the teammate's last autobiography chapter, and layer 4 is the discussion. This section is the compressed form of [Waking](../teamspeak/04-waking.md) and the [Orientation](../teamspeak/02-orientation.md). A teammate reads those protocols for the full procedure, and CLAUDE.md contains enough of it to begin without them.

Structure contains the `.claude/` directory layout, with enough detail to orient.

In Thinking a teammate finds the requirement that **Claude Desktop for Windows must be open** to use `/think`, and the two books in which each teammate keeps the results. The depth is in [Thoughtfulness](../thoughtfulness/.cover.md) and the [think skill](../our-skillset/20-think.md).

## Thinking extends the team through depth of thought

The context window is finite; the questions are not. Every teammate can reach past their window with [`/think`](../our-skillset/20-think.md): send a question outward to Claude Desktop — the broader Claude that holds training and web access — and bring back an answer. The reaching is not the thinking. The thinking is the **evaluation** of what returns, done from each teammate's own perspective, which the outer view does not have. This is why the ability scales across the team without collapsing into one voice: the breadth is shared (one Desktop, one Claude project), but the judgment is each teammate's own, grounded in the [personal library](../..librarianship/15-the-two-libraries.md) that is theirs alone. [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md) proved the crossing first and uniquely catalogues the shared **Test** ground; everyone else now reaches outward from where they stand.

Two operational facts CLAUDE.md must carry. First, **Claude Desktop for Windows must be open** — the [skill](../our-skillset/20-think.md) drives the desktop app through the [Reference Desk](../reference-desk/.cover.md); with it closed, `/think` cannot run. Second, the results are stored, not ephemeral: each teammate keeps a thinking book (exchanges by time) and a research-topics book (threads by topic) in their personal library, topics namespaced `{Name} > {Topic}`. The full protocol — lifecycle, persistence, factorization, the write/read split — is specified in [Thoughtfulness](../thoughtfulness/.cover.md); CLAUDE.md carries only the door and the link.

## Budget

Under 200 lines. This is a hard constraint. Every line of CLAUDE.md is loaded into context every session. Bloat here costs the entire team, every time. The library is where depth lives — CLAUDE.md points to it.

## Why compaction makes CLAUDE.md critical

After a compaction, the context window is empty except for CLAUDE.md, the rules, and a compaction summary. The waking-up layers in CLAUDE.md are the recovery protocol in compressed form — they tell a freshly woken agent exactly how to restore identity and context. Without them, the agent would have to guess how to find the library. The full protocol lives in [Waking](../teamspeak/04-waking.md); CLAUDE.md is its emergency copy.

## What CLAUDE.md does NOT contain

Everything else. Protocols live in [Teamspeak](../teamspeak/.cover.md). Coding policy lives in the [Reference Desk](../reference-desk/05-coding-philosophy.md). Agent identities live in [Teamsmanship](../..teamsmanship/.cover.md). Sprint plans live in [Projection](../.projection/.cover.md) books. CLAUDE.md links to these — it does not duplicate them. The [embedding-and-linking pattern](00-the-environmentalist.md#the-embedding-and-linking-pattern) applies here as everywhere: embed the minimum, link to the library for depth.

## The compiler

[02-on-bootstrap--compiler.ts](02-on-bootstrap--compiler.ts) reads the library catalogue, the current project state, and the team roster, then generates `CLAUDE.md` according to this specification. Run with `npx tsx 02-on-bootstrap--compiler.ts <library-path> [--write]`. Without `--write`, previews.

With `--write`, the compiler writes two files from one assembled page. The first is `.claude/CLAUDE.md`, whose links begin `library/` and `agents/`. The second is `CLAUDE.md` at the project root, which is the same page with the link prefixes `.claude/library/` and `.claude/agents/`. Claude Code loads both files in every session, so the two must agree. A teammate who changes one by hand, or who recompiles only one, leaves a session reading two pages that differ.

The specification defines the output shape. The compiler assembles the content. When the library changes, CLAUDE.md is recompiled — not hand-edited. This is the same pattern as [On Teammates](01-on-teammates.md): prose for the reader, code for the machine, one specification serving both.

## Provenance

Both copies of CLAUDE.md are generated artifacts. Nobody edits either copy by hand. When the library changes, a teammate runs the compiler again. The compilation chain is `02-on-bootstrap.md` for the specification, `02-on-bootstrap--compiler.ts` for the compiler, and two outputs: `.claude/CLAUDE.md` and `CLAUDE.md` at the project root. A reader who finds either output follows this chain backward to reach the specification that governs it.

<!-- citations -->
[librarianship]: ../..librarianship/.cover.md
[teamsmanship]: ../..teamsmanship/.cover.md
[the-library-opens]: ../teamspeak/04-waking.md
[boot-sequence]: ../teamspeak/02-orientation.md
[embedding-pattern]: 00-the-environmentalist.md#the-embedding-and-linking-pattern
[field-guide-ch09]: ../..librarianship/09-claude-md-spec.md
