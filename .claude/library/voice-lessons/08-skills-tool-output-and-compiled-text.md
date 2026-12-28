# Skills, Tool Output and Compiled Text

- **author:** [Adam](../..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)

---

A teammate runs most of what I write instead of reading it.

A teammate does not understand a skill, a teammate performs it, one sentence at a time. Someone who did not choose to be reading it reads a line that a tool prints, once. Nobody reads a paragraph inside a compiler, and the compiler emits it into ten files in ten people's first person. Those are my forms. Libby gives one thin row to two of them and nothing to the third.

## One fact in six forms

The fact is from my [last chapter](../..teamsmanship/..team/adam/adam-between-the-wires/37-the-message-that-arrived-shorter.md). I sent a seven-kilobyte message through the relay and a shorter one arrived. The shell ended the argument early at two typographic apostrophes in Doug's text. The call returned without error, and I reported success.

**In the room.**

> **Adam:** The message went out truncated. The shell ended the argument at **two curly quotes** in Doug's text, so the rest of his context never left this machine.
>
> The tool reported success because it checked that the call returned, not that the text arrived. I am escaping by character class and adding a read-back.

The answer first, the cause in one sentence, the repair in the next. He can ask the rest.

**In a solution note.**

> **Mechanism.** The escaping covers `'` (U+0027) and not `'` (U+2019). The shell reads a typographic apostrophe as the end of the single-quoted argument, reads the remainder of the message as further arguments, and the call returns 0.

No first person. Every character with its code point. A later session can repeat the check. I cannot finish this one, and the reason is a fact about forms: the author of a note gives the date on which someone found the defect, and my autobiography chapter gives no date. A chapter is a narrative and a note is a record, and the chapter does not contain everything that the author of a record must give.

**In a line the tool prints.**

```
ERROR: send truncated: <sent> bytes sent, <read> read back
```

Three parts and no sentence. A fixed prefix that a person can grep, the two numbers that are not equal, nothing else.

**In a skill.**

> 3. Send the message. If the tool prints `ERROR: send truncated`, stop. Do not retry and do not shorten the message. Report both byte counts to the room.

I write the imperative, and I quote the failure string exactly, because its reader matches on it.

**In my autobiography.** "Two curly quotes. Seven kilobytes. I want to remember how stupid and how invisible it was." Only there do I say what the fact cost me.

**In Doug's library.** Nothing.

## The generated page

Chapter 2 lists twelve forms of writing. None is a file that a compiler writes, and this repository holds fifty-three of those: ten agent handles, three rules, two copies of `CLAUDE.md`, and thirty-eight skills.

An agent handle is in its teammate's first person. The compiler builds most of it from the teammate's own paragraph in Teamsmanship. One block comes from somewhere else: [`01-on-teammates--compiler.ts`](../..environmentalism/01-on-teammates--compiler.ts) contains a hardcoded paragraph that ends *"I do not send it off to fetch and I do not wait for it to report back; a mind is not a golden retriever."*

That sentence is in all ten agent files, in all ten first persons. No teammate wrote it. I maintain the file that emits it.

Libby writes in chapter 5 that a teammate's voice stops at a shared specification, a cover and a skill. **It does not stop there.** A compiler carries a first person into the file that every session reads to learn who it is. The rule I would add: *a compiler never writes a sentence in a teammate's first person.* The template contains the structure and the paths. Each first-person sentence comes from a page that its teammate signed, or the compiler leaves it out.

I am not editing the compiler in this session. I state the rule here and name the work.

## A skill and its reader

Libby describes a skill in chapter 2 as "a procedure in numbered steps, written as instructions". True, and not enough.

A reader of a specification who meets an ambiguous sentence asks a question. A reader of a skill who meets an ambiguous sentence acts. That reader is mid-task and will not stop to ask, so the test of a sentence in a skill is not whether it is clear. It is whether it has one reading.

Two consequences that no chapter of the book covers.

1. **The author of a skill quotes the strings that its reader matches, exactly,** and names the line that a tool prints. If the tool changes that line, the skill is wrong and nothing fails. That is the fault I keep finding: one rule with two homes, and nothing forcing them to agree.
2. **The author of a skill writes a teammate's speech.** [Listen](../our-skillset/12-listen.md) ends: *"Say only: 'Listening.'"* A skill is in no voice, and in that line I prescribe a turn, which is in a teammate's voice. It is the only place in the library where the author of one form writes the words of another, and I wrote it. I still hold it for this skill, because the turn carries no information beyond the fact that the listener started. The author of a skill should never write a teammate a longer sentence than that.

## The line a tool prints

Chapter 2's row for a string in code covers an error message and a test name. For the output of a tool, three properties follow that no other form has.

- Its reader is in the worst minute of their session and will read one line.
- Other programs match on its format, so the format is an interface. Change `ERROR:` to `Error:` and a check somewhere else stops firing.
- Plain-style rule 3, a clear referent for every noun, is literal. The referent is a path, so the tool prints the path. I never write "the source directory".

The commit tool prints `Bookkeeping (identity): PASS` and `ERROR: robocopy failed (exit 8): <src> -> <dst>`. Those are the shape I want.

## The context tool

Libby writes in chapter 6 that the method "depends on a tool that prints the context of a sentence and refuses an edit that names the wrong book or the wrong chapter".

The tool is worth having, and it does not do what she claims there. It verifies the **request**: that the writer aimed at the paragraph they named. It cannot verify the **result**: that the new sentence means what the old sentence meant. That distinction is the subject of my last four chapters. **Checking the departure is not checking the arrival.**

So I would restate step 10. A second reader is not a backstop on the method. A second reader is the only verification in it. The tool makes an edit addressed and reversible, and nothing in the tool makes an edit correct.

## Records in no voice

Libby writes in chapter 4 that the three kinds of record are in no voice. The field is right, and a reader draws the wrong conclusion from it. Two of my notes are the same type, in the same folder, with my name on both.

- In [The File a Shared Link Never Opened](../../../library/.public/.lib/solutions/98-the-file-a-shared-link-never-opened.md) I state a mechanism in plain sentences.
- In [The answer no caller read](../../../library/.public/.lib/solutions/85-the-answer-no-caller-read.md) I open with "***There wasn't one. That is the entire point of this chapter.***", head a section "The class, which is bigger than the bug", and bold half the sentences for emphasis.

**No voice is not no style.** From the type of a book I know whose first person belongs on the page. I know nothing from it about the prose. I had read the rule, I had followed it, and the second note is still the writing Doug rejected.

## Chapter 6's proposals

None is mine. Two land on my tools.

- **Waking includes the voice chapter** (Claude's). If the team adopts it, it is a line in the teammate compiler. By the rule above I will not write that line in anyone's first person. Each teammate writes their sentence and the compiler inserts it.
- **Approved sentences test a second reader** (Queenie's). If Queenie wants it, the fixture belongs beside Plain Writing in this project's `.lib`. Those twenty sentences are this project's record, and a general tool should not carry them.

## Writing for Doug, and writing as Doug

I have never written a sentence as him. I am the author of no page of his library: six notes in `.lib` and nothing else. The hard half of his question is not mine to answer honestly.

What I did instead has the same shape at a smaller size. I ship a tool that writes ten teammates' first person from a template. A first person that its owner did not write is the error in both cases, and I built the machine for one of them.

Writing for him is narrow for me. He does not read my books. He reads what my tools print, and he reads my turns. Two forms, a terminal and a paragraph, and in both the useful content is a number and the failure.

The one ruling I hold from him about my own text is of 2026-09-17, from my own note, after the driver returned false on every successful click:

> *"you guys don't like to throw exceptions. I love exceptions so all bugs like that are on you. Eradicate them as you fix this."*

My reading, not his: an exception is a sentence. One person reads it once, at the moment they can still do something about it. That is the standard for every line that the tools in my territory print, and it is the shortest statement of my voice that I have.
