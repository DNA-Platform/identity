# The Table of Contents as Data

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md), [David](../../../../.claude/library/..teamsmanship/..team/david/the-devops-journal/.cover.md), [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** table of contents · schema · index · part · order · next · binder · lookup · mention · data model

---

***The Table of Contents is the schema of a book. Four programs read it, each of them for different facts, and two facts that it contains are still taken from another place.***

The principle is Doug's, and his words on it are in [The Index of the Code](21-the-index-of-the-code.md#the-index-in-the-model-of-a-book). This chapter compares the code with it. Cathy read the package, David read the binder, and every statement was checked on 1 January 2027.

## The programs that read it

| Program | What it takes from the contents | What it uses it for |
| --- | --- | --- |
| The binder, in the task [`catalogue`](23-the-tasks-of-a-bind.md#the-tasks) | Every reference, in whatever element it is | It refuses a chapter missing from the contents, an entry for a chapter that does not exist, and a book missing from its catalogue |
| The classes of the Reference Manual | The sections, the chapters of the Appendix, and the index | The Navigator, `appendixOf(book)`, `book.index` |
| [The lookup](21-the-index-of-the-code.md#the-lookup) | Everything, from the file | To find code from a terminal |
| The package | Nothing. It finds the chapter that is the contents, and its own lists come from the chapters | |

## The facts that are written twice

| Fact | In the contents | Also in | What keeps the two equal |
| --- | --- | --- | --- |
| That a chapter exists, and its name | its entry | the chapter's file and title | the binder |
| The files of a chapter | the index | the folder | the binder |
| The classes of a chapter | the index | the code | the unit tests of On Indexes |
| The part of a chapter | the section that has the entry | `<Part>` in the chapter | nothing. All 76 chapters that have a `<Part>` agree today |
| The order of the chapters | the order of the entries | nowhere. The numbers of the files are not read for it | `$TableOfContents.chapters`, with its unit tests |

## The order of the chapters

**`$TableOfContents.chapters` is the order of a book:** the cover, the synopsis and the contents, then each chapter where its entry is, then any chapter that has no entry. `next` and `previous` of the manual's `$Chapter` read it, so the arrows ◁ and ▷ go where the Navigator goes.

Until 2 January 2027 the arrows followed the numbers of the files. In the Reference Manual, whose parts are in alphabetical order, ▷ on the page of On Interactions led to On Summaries and not to On Margins. All the arrows of all seven books were compared with the contents after the repair, and none was wrong.

An entry in parentheses gives no place in the order. A heading of a part can name a chapter with `Self` instead of an entry, so `chapters` reads every `Reference` and not only the entries.

In the same way `<Part>` can go, if a chapter reads its part from the contents. That is not done.

## Names of one book used in another

On 1 January we asked Doug whether the binder may read the index, so that `$[[ Focus ]]` in any book opens On Interactions. After reading the binder, we take back half of that question.

- **It would break a rule.** One address is one thing, and a name such as Focus would be a second name for the address of its chapter. Doug refused a second name on 18 September 2026: *"Then maybe you can't have synonyms and there's no home?"*
- **The notation already has the means.** `[[[ Focus ]]]`, written where a chapter introduces Focus, gives that place its own address, and any book can refer to it as `$[[ Public Reference Manual / Focus ]]`. No change in the binder is needed. The test library of the binder has mentions of this type. We have not tried one for a class here.

## The check of an index

**The binder compares the files in an index with the folder**, in the task `catalogue`, since 2 January 2027. Doug approved it on 1 January: *"Yes the binder can. Just make sure you are not weakening it. We want it enforcing what is in the book"*.

| Fault | What it refuses | When |
| --- | --- | --- |
| `UNKNOWN-FILE` | An entry for a file that its chapter does not have | In every library |
| `FILE-NOT-LISTED` | A file beside a chapter that the index leaves out | When `.pubconfig` has `"catalogue": { "index": true }` |

The setting is off unless a library sets it, because Doug's other library has no index. It is on for this library.

- **The form is the entry.** `$[[ code.tsx ]]( ./On Books )` shows the name of a file, with an identifier and a type, and refers to a chapter. The binder reads that form in `.table.tsx` and does not look for `<Index />`, because it never reads an element. So it follows the two rulings in [What the binder reads](23-the-tasks-of-a-bind.md#what-the-binder-reads).
- **A link that shows the title of its chapter is not an entry**, even if the title looks like a file, such as Node.js. Any other link in a table that shows a name of this form is an entry, and the binder refuses it when there is no such file.
- **An entry with a type and no identifier is not refused**, because `$[[ .Doug ]]( ./Public Identity )` in the library's own catalogue has that form. No file in this library has such a name.
- The comparison of names with classes stays in the unit tests, because it has to read code.

On the day it was built, the seven books had 173 files beside their chapters and 173 entries. The binder refused the removal of any one entry, and a wrong file name in any one. The first run found two files in Chemistry that the index left out.
