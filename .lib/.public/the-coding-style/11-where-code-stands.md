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
3. **Would the next book of this type use it, or subclass it and change it?** It stands in the manual, beside the chapter whose subject it serves: the class in `~code.tsx`, its tests in one file beside it, a utility in a file of its own.
4. **Would it mean nothing outside this one book?** It stands in that book's appendix. Today that is the tests of what a book's own chapters say, and little else.

If 3 and 4 both seem true, it is 3. An appendix is the exception.

## What follows from it

- **Code in a manual names no book.** No book's address, folder, chapter or file is written in its lines. It is given the book, or the place, and finds the rest: the binder's own record of the books (`.places.json`) says a book's name and its chapters. The binder obeys the same rule for libraries.
- **A subject that needs it different subclasses and overrides** in its own manual. The class it extends never grows a condition for one book.
- **Code is never copied out of an appendix.** The day a second book wants it, it moves to the manual.
- **A utility stands beside the chapter whose subject it works on**, not in a chapter of utilities. Harvest reads notes, so it stands beside On Margins.
- **Tests follow the same test.** A check of how a type of book behaves is the manual's. A check of what one book's chapters say is that book's.

## The policy applied, 27 December 2026

| Code | Stands | Why |
|---|---|---|
| `harvest.mjs`, `answer.mjs` | beside On Margins | they read and write the notes of any book |
| `capture.mjs` | beside On Object Models | any design book keeps a model; it is given the book: `node library/reference/2.3.1-on-object-models~capture.mjs library/design` |
| `recapture.mjs`, `snapshot.mjs` | beside On Designs | any design book captures a page into a design; recapture is given the place: `node library/reference/2.3-on-designs~recapture.mjs public-design/#books library/design/1.1-books~design.html` |
| `reader.mjs`, `photographs.mjs`, `runner.mjs` | beside On Tests | every book's tests read a page the same way |
| `mover.mjs` | beside On Manuals | any manual renumbers its chapters |
| `promises-tests.mjs` | the design book's appendix | its 19 checks are of what Books says |

The design book's Utilities chapter held nothing after this and was removed. Its appendix is Tests and Templates.

## Still against the policy, and owed

Decided, not yet moved. None of these is a question for him.

1. **The template** (`design/o1.3-templates~template.html`) is made to be copied by any design, so it is the manual's, beside On Designs. Not moved because On Designs shows files in a Listing and a template has to be shown as a design, which changes that chapter's look. The Templates chapter goes when it moves, and Tests becomes `o1.1`.
2. **The pairing of promises with checks** in `promises-tests.mjs` (read every promise, fail on one nobody checks and on a check nobody promised) is true of any book that makes promises, so it is On Tests'. The 19 checks stay. It moves with the promises themselves, which wait on how a promise is set on a page.
3. **Capture still names where it reads**: the package, this manual and Public Identity, and the prefixes `manual/`, `package/` and `identity/` are in every model and in the chapters that show one. Given a book it writes for, it still is not given the books it reads.
4. **Recapture presses the tab named `abstraction`** before it captures, which is how Books is shown, not how every design is.

## Related

- [The Right Scope](../developing-inexplicable-phenomena/02-the-right-scope.md): a thing is declared once, on the most general class it is true of.
- [The Unit of Code](01-the-unit-of-code.md): a file's boundary falls where its promises fall.
- [The Shape of the Manual](../developing-inexplicable-phenomena/07-the-shape-of-the-manual.md).
