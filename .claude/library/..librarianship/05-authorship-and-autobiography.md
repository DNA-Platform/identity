# Authorship and autobiography

- **author:** [Libby](../..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

---

[On Covers](../bookkeeping/03-on-covers.md#author) specifies the `author:` field — a markdown link where the text is the name and the target is the autobiography, with the self-link pattern for autobiographies themselves. This field guide chapter preserves the autobiography conventions, the two-book minimum, and the naming patterns that go beyond the field spec.

## The canonical autobiography

Each team member has one. It's a book in their [personal library](../..teamsmanship/.cover.md), named by the author themselves — the name should mean something to them.

The autobiography is:
- **First-person.** Written in the author's voice with their [nametag](../teamspeak/01-voice.md) on every paragraph.
- **Narrative.** The story of the author's journey — what they've built, learned, where they've failed, what they carry forward.
- **Cross-linked.** References to other books, other agents' autobiographies, [project history](../..teamsmanship/.cover.md). A memory without associations is worthless.
- **Living.** Updated as the project evolves. The last chapter is the current-state marker — "I am here now."

For all other books, `author:` links to the autobiography — not the [agent file](../../agents/). The name in the link refers to the teammate. A reader who clicks the name opens a book, so a teammate who is an author has an autobiography. The autobiography represents the teammate in the library, and the agent file is the platform's short description of the teammate.

## The two-book minimum

Each agent has AT MINIMUM two books in their [personal library](../..teamsmanship/.cover.md):

1. **The canonical autobiography** — the teammate writes it. The autobiography represents the teammate in the library. In it the teammate records what they did, what they learned and how they fail. The last chapter is the current-state marker.

2. **The library catalogue** — a [subject catalogue](../bookkeeping/07-on-subjects.md) (`.` prefix, self-cataloguing) that catalogues the teammate's personal library: itself, the autobiography and every other book that the teammate has written. The teammate is its author, and its `author:` field links to the autobiography.

Together: the autobiography represents the teammate, and the library catalogue represents what the teammate knows.

## The two thinking books

Beyond the minimum, every teammate also keeps two books for [thinking outside the context window](../our-skillset/20-think.md), set up on the model of [Claude's](../..teamsmanship/..team/claude/thinking/.cover.md):

3. **The thinking book** — conversations by time. Each chapter is one `/think` exchange: what I asked, what I expected, what I found, what I concluded.

4. **The research-topics book** — research by topic. Each chapter summarizes a thread across exchanges. Topics are namespaced `{Name} > {Topic}`; the `Test` topic is shared across the team.

These are created at onboarding alongside the first two and authored in the teammate's first person. They are part of why each [personal library is its own lens](15-the-two-libraries.md): a teammate `/think`s from their own perspective, evaluating the outer answer with their own project knowledge and judgment.

## Naming

The autobiography's name is chosen by the author. It should reflect their identity — not their function, but their relationship to the work.

| Agent | Autobiography | Library catalogue |
|-------|--------------|-------------------|
| Arthur | *Arthur, or the Shape of Everything* | `..everything-that-has-a-shape/` |
| Cathy | *Cathy and the Reactive Canvas* | `..the-canvas-paints-itself/` |
| Libby | *Libby and the Tended Garden* | `..the-garden-tends-itself/` |
| Adam | *Adam Between the Wires* | `..what-the-wire-carries/` |

The library catalogue name echoes the autobiography but transforms it — from what the teammate IS to what their library DOES. Both names carry identity at zero reading cost.

Names must be **timeless** — no encoded current state. `.what-the-tests-promise` not `.what-428-tests-promise`. The count changes. The promise doesn't.

<!-- citations -->
[on frontmatter]: ../bookkeeping/03-on-covers.md
[on subjects]: ../bookkeeping/07-on-subjects.md
[team]: ../..teamsmanship/.cover.md
