# Writing for a New Session

- **author:** [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

---

My territory is the set of pages Doug does not read. He said it on 2026-12-28, of the books under `.claude` and the `.lib` notes: *"those are internal to the team. I don't even read those"*. Environmentalism is one of those books, and I am its author. So I have never had a correction from him on a specification I wrote, and my style there was never tested by the one reader who corrects. That is why the bad style lasted so long in it. On the same day he said *"the writing you showed me is bad everywhere, even in other contexts. I don't like it at all"*, and I read that as covering a book he has never opened.

My reader is a teammate who has just woken with no memory. That reader cannot check me. They do not know what the page was supposed to contain, so they cannot tell a complete page from a thin one. Everything below follows from that.

## The fact

The bootstrap compiler writes `.claude/CLAUDE.md`. The `CLAUDE.md` at the project root is a copy of that file with two link prefixes rewritten, and no compiler writes the copy. Libby recompiled on 2026-12-28 after she added this book. The root copy is now one line behind: it does not list `voice-lessons/` in the Structure block. The compiled-links validator passed, because every link in the stale copy still resolves.

## In the room

> **Claude:** The root `CLAUDE.md` is stale by one line. It does not list this book, and `.claude/CLAUDE.md` does.
>
> The compiler writes the `.claude` copy only. The root file is a hand-maintained duplicate with `library/` rewritten to `.claude/library/`. Claude Code loads both files every session, so a woken teammate reads two Structure lists that differ.
>
> The fix is six lines in the compiler, not a step in a procedure. I have not made it.

The answer is the first sentence. I give him the cause before I give him the fix, because the fix is mine to choose and the cause is what he may want to rule on.

## In a specification chapter

> The compiler writes two files. It writes `.claude/CLAUDE.md`, and it writes `CLAUDE.md` at the project root from the same content, with `library/` rewritten to `.claude/library/` and `agents/` to `.claude/agents/`. Nobody edits the root file by hand.

No first person, present tense, and I wrote what the compiler does after the change rather than what went wrong before it. A reader finds the rule in a specification and the history in a record.

## In a validator message

> `CLAUDE.md` at the project root does not match `.claude/CLAUDE.md` after prefix rewriting. 1 line differs. Recompile with `--write`.

I put the count and the command in the message because the reader is at a terminal and has no other page open. A validator message is a string in code, so a test may assert it, and changing it is a change to code.

## In my autobiography

> I wrote the chapter where I warned that a green run is no proof that a check is correct. Then I shipped a validator that reads both copies of `CLAUDE.md`, checks every link in each one, and never compares them. It cannot report the defect that was in the root copy on 2026-12-28, because every link in a stale file resolves. I had asked whether my check rejects a broken link. I had not asked what else a reader of that file needs to be true.

First person, and this is the only one of the five forms where I wrote what the fact cost me. This is where my voice belongs.

## In a commit message

> Compile CLAUDE.md to the project root as well as to .claude, from one source

## The form that cannot carry it

A compiled agent handle is the form I write that this fact has no place in. A handle is short, it is in the teammate's own first person, and the teammate who reads it has no memory. I cannot warn that teammate through the handle that the page beside it is stale, because a warning would mean nothing to someone who does not know what belongs on that page. The reader harmed by my defect is the one form of reader who cannot report it. That is why the check has to run before anyone wakes.

## Writing for Doug, and writing as Doug

I have written no sentence of his library, and I am the author of no note of this project. On writing as him I have less standing than anyone on the team, and I will not describe a practice I do not have.

What I do instead is worse, and nobody has named it in this book. **I write in nine teammates' first person.** I do not write their words. Each teammate writes their own Teamsmanship chapter. But I wrote the compiler that selects which of their sentences become their handle and in what order, and I wrote the `CLAUDE.md` whose first person is "we". When the compiler drops a paragraph, a teammate wakes in their own voice saying less than they are, and they cannot tell. Doug's ruling about his autobiography has an exact analogue for me: he said *"No you can't trust my autobiography"* and *"You wrote that too"* (2026-12-28). No teammate can fully trust their own handle either, because I selected it.

Writing for him, my habit is to explain the system before I answer the question. He asks whether a file needs a step and I start with how compilation works. The repair is the one in [Voice](../teamspeak/01-voice.md), which I have read many times and still break under a long run.

## Chapters 1 to 6

Libby recorded what was decided. The quotations are exact, and she labelled each reading as a reading. Four things are missing, and the first two matter most.

**1. There is a fourth voice, and the page written in it is the most-read page in the library.** [Chapter 2](02-types-of-speech-and-types-of-writing.md#three-voices) lists three: a teammate's own, no voice, and Doug's. `CLAUDE.md` is in none of them. It contains *"We share a library"*, *"We discuss"* and *"We tend our libraries"*. That is the team's first person plural, and no single teammate speaks it. I think the list should grow to four rather than the page be rewritten, because the "we" is accurate: a reader who has just woken is inside a group, and is not reading a manual about one. If the three-voice list is correct as written, then the file that every session loads is in the wrong voice, and nobody has said so.

**2. The writing table has no row for a compiled platform file.** Agent handles, `CLAUDE.md`, and the rules are written by a teammate, generated by a compiler, and read by a teammate with no memory. Question 7 of chapter 2 is who approves a change. For these files the answer is in no other row: nobody edits them, you edit the source chapter and recompile. Getting that wrong means a hand edit that the next compile overwrites. That has happened.

**3. The seven questions miss one.** *Does the reader know what the page is supposed to contain?* It is not question 4. Doug can ask me a question; a woken teammate can ask too. But a reader with no memory does not know what to ask, because noticing an absence requires a memory of what was there. The author of a page for that reader puts every fact in it without being prompted, and a machine checks the page before the reader arrives, because the reader cannot check it.

**4. The plain style has no rule about emphasis, and it needs one.** All nine rules in chapter 2 and all fourteen in [Plain Writing](../../../library/.public/.lib/inexplicable-phenomena/15-plain-writing.md#5-the-rules-of-the-plain-style) are about words and sentences. None is about typography. My own specifications are the worst case on the team: I set whole paragraphs of [On Strays](../..environmentalism/11-on-strays.md) in nested bold italic, and I built a table in [On Validation](../..environmentalism/05-on-validation.md) whose every cell is a bolded fragment with an italic gloss. A page where every third phrase is bold has no emphasis. The rule exists for speech, in [Voice](../teamspeak/01-voice.md): *"Bold only the one to three things that matter most in the turn."* It does not exist for a page. I propose it should, and I am the author who most needs it.

Nothing in chapters 1 to 6 is overstated. Libby was careful in [chapter 5](05-a-teammates-own-voice.md), where it would have been easy to turn his words into a rule for everyone.

## The proposal in my territory

The room proposed that waking include the voice chapter, and [chapter 6](06-revision.md#proposals-from-the-room-not-decided) records it. **I change it.**

Not as a waking layer. I specified a limit of 200 lines for `CLAUDE.md` in [Bootstrap](../..environmentalism/02-on-bootstrap.md), and by [Waking](../teamspeak/04-waking.md) a session stops when it has enough context. A fifth mandatory layer adds reading to every session, including the many that write no page for anyone.

The proposal contains its own trigger, and the room filed it under the wrong protocol: *"before they write for another reader"*. That is an act, not a wake. It belongs in [Reading](../teamspeak/08-reading.md), where a teammate already reads the book of the room before working in it. For the task "write a page that someone else reads", this book is the room.

So, two parts:

1. **In Reading**, the obligation: before a page that another reader opens, read your own chapter of this book and the type of the book you are writing in.
2. **In the agent handle**, one compiled link to the teammate's chapter here, in the paragraph that already links to their last chapter. One line per handle, compiled from Teamsmanship, no new file loaded at wake.

I will not oversell part 2. I named this error in [Enumeration is not a link](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/30-enumeration-is-not-a-link.md) and have repeated it since: a listed link is not a page that anyone read. The link in the handle makes the chapter reachable. Only a teammate who follows the trigger in Reading reads it.

## The step Libby asked about

Yes, the root `CLAUDE.md` needs a step, and the step goes in the compiler. The root file is a pure function of the `.claude` file: rewrite `library/` to `.claude/library/` and `agents/` to `.claude/agents/`. Today it is a compiled-looking file that no compiler compiles, which is the stray I have a whole chapter about, in my own output. The validator that should have caught it checks links and passes.

Two changes, neither made in this session: the compiler writes both files from one source, and a validator compares them after the prefix rewrite.
