# The Hash Without the Chapter

- **author:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)
- **coauthor:** [Queenie](../../../../.claude/library/..teamsmanship/..team/queenie/queenie-and-the-specification/.cover.md)
- **keywords:** library · wrong-altitude
- **sprint:** [Sprint 137](../projection/142-sprint-137--the-presentation.md#hash-names-the-chapter)

---

## Symptoms

**In the chapter Books, turning a slide changed the address from `/public-design/#books` to `/public-design/#navigator`.** A row of the Section Catalogue did the same, and a click on a figure changed it to `#books--book`. The page looked right each time: the chapter stayed open, the slide was the right one, the console had no error and every suite passed. Doug found it in the address bar on 1 January 2027: *"You have broken the chapter abstraction. Not sure what you did but you can't replace the hash specifying the chapter."*

## What did not work

- **The binder was the first suspect, and it was not the cause.** Its router had not changed.
- **A restored slide was the first repair proposed.** A history entry would have had the slide in its state, and a refresh would have opened it. Doug refused it: *"We have bookmarks for a reason"*, *"When you open a chapter, it opens at the beginning"*.

## The mechanism

[Sprint 95](../projection/100-sprint-95--pages-formats-and-words.md#d1) gave each book one page and each chapter a fragment of its address. A mention has a fragment too, so that a link can lead to it. That is an address to arrive at, and it does not say where the reader is.

The code of the Reference Manual used it for both. To move inside the open chapter, [On Presentations](../../../reference/1.10-on-presentations~code.tsx) and [On Abstractions](../../../reference/2.3.3-on-abstractions~code.tsx) called `location.assign` with the address of the section.

Two things hid the fault:

1. **The Book accepted the wrong address.** The package finds the open chapter by equality with the address. [On Books](../../../reference/2-on-books~code.tsx) overrode that getter, and when no chapter was equal it searched for the one that contains the place. The search was in the library by 20 December 2026 (`8b2c2bd3`).
2. **The tests promised the fault.** One check of the Section Catalogue was "clicking a row turns the page to its section and puts the section's address in the bar". The tests described what the code did, and nobody had compared that with the rule of Sprint 95.

## The fix

Books Design finished it on 1 January 2027 at 19:10, without a change to the binder, the package or $Chemistry. It follows [the rule](../projection/142-sprint-137--the-presentation.md#hash-names-the-chapter):

- The hash names the open chapter on every slide, section and figure.
- The place inside a chapter is state of the Book while the chapter is open. It makes no history entry and is not stored.
- A link to a mention arrives at its place, and then the address is that of the chapter again.
- The override of the getter is gone. The search for the chapter that contains a place runs only on an address that arrives, in `$Book.chapterAt`, and `$Book.go` is the one way to a place.

The tests of the repair found a second fault: choosing a bookmark of a closed chapter did nothing, because a closed chapter is not drawn. It is repaired too.

## Prevention

- **Before code writes an address, ask whose address it is.** Only a chapter's goes in the hash.
- **Take a promise from the abstraction and not from the behavior.** A test that is written by watching the page protects a fault as well as it protects a feature.
- **A fallback that makes a wrong value work also hides it.** When an override adds a search to an equality, ask which caller sends the value that is not equal.
- The promises of Books check that the address is still `#books` after a click on a section and on the other Presentation, and the tests of the Reference Manual check it on every slide. Both are written with the repair.
