# Where Code Stands

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md), [Queenie](../../../../.claude/library/..teamsmanship/..team/queenie/queenie-and-the-specification/.cover.md)
- ***Written 2026-12-27 on Doug's word, after he was asked two questions in one evening about where a utility should live: "I need you guys to have a policy for organizing code. This might be the reference manual's entry for reference manuals. This is policy. I can't be deciding code which I didn't write and don't know how it is used."***

---

## What he said

> *"I need you guys to have a policy for organizing code. This might be the reference manual's entry for reference manuals. This is policy. I can't be deciding code which I didn't write and don't know how it is used. Most of these books will exist again across scales in different subjects so a lot is shared, or at least, will be subclassed there and edited"*

> *"Putting it in an appendix is like encapsulation. it signals that that code should not be subclassed"*

And earlier the same day, of an appendix:

> *"it truly needs to be code you wouldn't share. Truly, specific to the book otherwise it would go in a more general reference manual."*

## The policy, and where it is stated

**The one statement of it is in the library**, in the Reference Manual's [On Manuals](../../../reference/2.4-on-manuals.tsx) under Where Code Is Placed, with [On Appendices](../../../reference/2.4.1-on-appendices.tsx) saying the appendix's half. This chapter does not repeat it. It holds how the team applies it.

In brief:

- **A manual is open.** Its code is used by every book of its subject, and subclassed and changed by another subject's manual.
- **An appendix is closed**, as a private member is. One book's own, used by nothing outside it, subclassed by nothing.
- **Books come again.** Another subject has its own design book and its own manual, so "only one book uses it today" is never the test.

## Who decides

**We do.** He does not decide where code goes, how a utility is told its book, or whether a file moves. He did not write the code and cannot know how it is used.

1. Apply the test below.
2. Make the move, tested, in the same turn it is decided.
3. Tell him what moved in one short list. Never bring it to him as a question.

What stays his: any change under `.public/package` and any change to Chemistry, each on his yes; a control a reader presses; a look.

## The test, asked in order

The first yes decides.

1. **Is it for this moment only?** A probe, a one-off migration, a scratch copy. It stands in the scratchpad and never in the library.
2. **Would any library written in .public need it, whatever its books?** It is the package's, and that is his yes.
3. **Is it a program that a person runs from a terminal to develop or run the library?** It is a script when no chapter imports it and no bind runs it. It stands in the folder `scripts` of the library's own binder, and it has no chapter. This step is of 30 December 2026, and [its section](#scripts) is below.
4. **Would the next book of this type use it, or subclass it and change it?** It stands in the manual, beside the chapter whose subject it serves: the class in `~code.tsx`, its tests in one file beside it, a module that the tests import in a file of its own.
5. **Would it mean nothing outside this one book?** It stands in that book's appendix. Today that is the tests of what a book's own chapters say, and little else.

If 4 and 5 both seem true, it is 4. An appendix is the exception.

## What follows from it

- **Code in a manual names no book.** No book's address, folder, chapter or file is written in its lines. It is given the book, or the place, and finds the rest: the binder's own record of the books (`.places.json`) says a book's name and its chapters. The binder obeys the same rule for libraries.
- **A subject that needs it different subclasses and overrides** in its own manual. The class it extends never grows a condition for one book.
- **Code is never copied out of an appendix.** The day a second book wants it, it moves to the manual.
- **A script has no chapter.** The comment at the top of its file is its documentation. A module that the code of a chapter imports is not a script: the reader of the tests stands beside On Tests, because every file of tests imports it.
- **Tests follow the same test.** A check of how a type of book behaves is the manual's. A check of what one book's chapters say is that book's.

## The policy applied, 27 December 2026

| Code | Stands | Why |
|---|---|---|
| `harvest.mjs`, `answer.mjs` | beside On Margins | they read and write the notes of any book |
| `capture.mjs` | beside On Object Models | any design book keeps a model; it is given the book: `node library/reference/2.3.1-on-object-models~capture.mjs library/design` |
| `recapture.mjs`, `snapshot.mjs` | beside On Designs | any design book captures a page into a design; recapture is given the place: `node library/reference/2.3-on-designs~recapture.mjs public-design/#books library/design/o1.1-files~books-design.html` |
| `reader.mjs`, `photographs.mjs`, `runner.mjs` | beside On Tests | every book's tests read a page the same way |
| `mover.mjs` | beside On Manuals | any manual renumbers its chapters |
| `promises-tests.mjs` | the design book's appendix | its 19 checks are of what Books says |

The design book's Utilities chapter held nothing after this and was removed. Its appendix is Tests and Templates.

The rows of this table for harvest, answer, capture, recapture, snapshot, the runner and the mover are the record of 27 December. Those tools are scripts since 30 December.

## <a id="scripts"></a>The scripts of a binder, 30 December 2026

He was told that the workbench was the chapter On Workbenches of the Reference Manual, and he said:

> *"Shouldn't this be associated with the binder? This doesn't sound like a part of the library, nor is it named as such"*

> *"I think you can have scripts associated with the binder which are not in the library. The binder is not in the library yet. Is there a folder you can make called scripts or another folder in the binder thats in the base, but that anyone with a binder can use to build utilities like this?"*

> *"move tools like this out of the reference manual and into a dedicated folder associated with the binder but that contains code associated with running the library"*

> *"The workbench is a break example of a semantic failure, and that's how I know it need sto be elsewhere."*

A chapter of a manual documents a part of a library. A workbench is not a part of a library, so a chapter named On Workbenches was the error, and the file beside it followed the error.

When the old files left the manual, he was asked whether the sentences about them should name the scripts of the binder, and he said:

> *"If it's not in the library, it's not in the reference manual. That was the point of moving it. You don't document the binder there"*

So a chapter of the manual has no sentence about a script or about the binder. When a tool leaves the manual, the sentences about it leave with it, by deletion.

**The definition.** A script is a program that a person runs from a terminal to develop or run one library. Three statements are true of it:

1. A person starts it from the command line. No other program starts it.
2. No book needs it. No chapter imports it, and no page is drawn or tested with it.
3. The binder does not need it. A bind runs without it, and no file of the binder imports it.

**The convention.** Its one statement is [the README of the folder](../../package/.binding/scripts/README.md), in the binder that the package distributes. That binder has the README and no script, and the sync writes the README into each copy. A library puts its own scripts in the folder of its own binder, where a script can name the books of that library. A script is one file, named for what it does. A person runs it by its path.

| Script | Was beside | Command, from the root of the repository |
|---|---|---|
| `workbench.mjs` | On Workbenches | `node library/.public/.binding/scripts/workbench.mjs` |
| `runner.mjs` | On Tests | `node library/.public/.binding/scripts/runner.mjs [name fragments]` |
| `capture.mjs` | On Object Models | `node library/.public/.binding/scripts/capture.mjs library/design` |
| `recapture.mjs` | On Designs | `node library/.public/.binding/scripts/recapture.mjs public-design/#books library/design/o1.1-files~books-design.html` |
| `snapshot.mjs` | On Designs | `node library/.public/.binding/scripts/snapshot.mjs <address> <html file>` |
| `harvest.mjs`, `answer.mjs` | On Margins | `node library/.public/.binding/scripts/harvest.mjs`, `node library/.public/.binding/scripts/answer.mjs <answers.json>` |
| `mover.mjs` | On Manuals | `node library/.public/.binding/scripts/mover.mjs library/reference <from>=<to> [--dry]` |

`reader.mjs`, `photographs.mjs` and `view-tests.mjs` stay beside On Tests. Every file of tests imports the reader, and the other two are tests.

**How a script moves when another session uses it.** His word: *"Have them duplicate it, get it working, and then migrate you to the new workbench"*. The script is copied to the folder and proved there. The other session gets one line with the new command. The old file is removed after that session confirms.

The state of each move is in [the sprint chapter](../projection/142-sprint-137--the-presentation.md#scripts).

## Still against the policy, and owed

Decided, not yet moved. None of these is a question for him.

1. **The template** (`design/o1.3-templates~template.html`) is made to be copied by any design, so it is the manual's, beside On Designs. Not moved because On Designs shows files in a Listing and a template has to be shown as a design, which changes that chapter's look. The Templates chapter goes when it moves, and Tests becomes `o1.1`.
2. **The pairing of promises with checks** in `promises-tests.mjs` (read every promise, fail on one nobody checks and on a check nobody promised) is true of any book that makes promises, so it is On Tests'. The 19 checks stay. It moves with the promises themselves, which wait on how a promise is set on a page.
3. **Capture still names where it reads**: the package, this manual and Public Identity, and the prefixes `manual/`, `package/` and `identity/` are in every model and in the chapters that show one. Given a book it writes for, it still is not given the books it reads.
4. **Recapture presses the tab named `abstraction`** before it captures, which is how Books is shown, not how every design is.

Items 3 and 4 are closed since 30 December. Capture and recapture are scripts of this library's own binder, and a script of a library can name the books of that library. Another library writes its own.

## Related

- [The Right Scope](../developing-inexplicable-phenomena/02-the-right-scope.md): a thing is declared once, on the most general class it is true of.
- [The Unit of Code](01-the-unit-of-code.md): a file's boundary falls where its promises fall.
- [The Shape of the Manual](../developing-inexplicable-phenomena/07-the-shape-of-the-manual.md).
