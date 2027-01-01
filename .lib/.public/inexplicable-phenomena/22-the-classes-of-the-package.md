# The Classes of the Package

- **author:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** package · Writing · annotation · level · define · bound · draw · expressed · format · theme · reference · figure · append

---

***Every class of the package is a Writing. A Writing has contents and annotations, and the annotations decide what it is and how it is drawn.***

The package is `library/.public/package/src`, 2,804 lines in four folders. I read it whole on 1 January 2027, except for 26 small files such as `Bold` and `Note`. This chapter has what a person needs in order to change the code of the library. Each class has its own chapter in an older book, linked at the end.

## The levels

| Level | Class | Some classes that extend it |
| --- | --- | --- |
| 1 | `Letter` | `Figure`, and through it `Code`, `Image`, `Document`, `Svg` |
| 2 | `Word` | `Means`, `Mention`, `Date`, `Math` |
| 3 | `Sentence` | `Heading`, `Title` |
| 4 | `Paragraph` | `Equation` |
| 5 | `Section` | |
| 6 | `Chapter` | |
| 7 | `Book` | |

Each class adds its own annotations in `$Define`: a `Level`, and where they apply `Permissive` or `Strict` for the levels of its parts, `Open` or `Closed` for contents that are not writing, and `Block`. Only a book is strict.

## The life of a writing

1. **Construction.** `$Writing(...)` adds the contents, then calls `$Define()`, then adds the annotations that the author wrote, then defines them all. `$Define` cannot see what the author wrote.
2. **Binding.** `$Bound()` starts in the constructor of the book and goes down through every writing. It is the first moment at which a writing can see its chapter and its book.
3. **Drawing.** `view()` defines the annotations again, and then draws the contents inside the containers that the annotations added.
4. **Specification.** `specify()` runs every rule that has `@specify`. It runs only in the task `specify` of a [bind](23-the-tasks-of-a-bind.md) and in unit tests. The page that is open while you work does not run it.

## The annotations

- **The last one written wins.** An author's annotation is put in front of those of the class, and in front of the author's earlier ones. `Strict` and `Permissive` switch each other off, as do `Open` and `Closed`, `Inline` and `Block`, and two themes.
- **Ask with `is` or `expressed`.** `writing.is($X)` and `writing.annotations.expressed($X)` give the one that is in force. `annotations.find($X)` also gives those that are switched off, so it is right only for an annotation that occurs many times, such as `Margin`.
- **A subclass counts.** All of these use the class, so `is($Format)` is true of a writing with a theme.
- **Everything that `defines` adds, `erase` takes away.** Classes, containers and ids are collections in which each change has an author, and `revert(this)` takes back the changes of one author.
- **A `Format` adds a layer.** The first container is the element of the writing, and each format puts a styled component around it. The last format written is the innermost layer.
- **A `Parenthetical` leaves one empty, hidden element** with its id and its classes. Its contents are never drawn, so a writing of this type costs the page almost nothing.

## The cost of a definition

Every draw erases and defines all the annotations of a writing again. I measured it on the chapter Books on 1 January 2027, on the workbench:

| Click | Until the page shows it | Writings defined again | Time in all the definitions |
| --- | --- | --- | --- |
| The next slide, four times | 18 to 27 ms | 387 to 476 | 14 to 26 ms, part of it after the slide shows |
| The chapter Designs | 605 ms | 1,147 | 22 ms |
| Back to Books | 1,191 ms | 3,241 | 54 ms |

So the definitions are not the reason that a chapter opens slowly. They are 4 to 5 percent of it. Keep `defines` short all the same: no search through the book and no measurement of the page.

## What a writing reads while it draws

**A writing that reads any field of another writing during its draw becomes a reader of that whole writing.** A later write to any field of the other writing draws the reader again. `this.chapter`, `this.book` and every lookup that goes through them are such reads, and the marks of a chapter change at every opening.

This was the cause of the slow opening of a chapter, found on 2 January 2027. `$Figure.append` searched the chapter for its file at every draw, so each figure of a chapter was drawn again when the chapter opened and when it closed.

- **Resolve a lookup once and keep it in a field that begins with `_`.** Chemistry does not watch such a field. `$Figure.append`, `$Listing.appends`, `$Diagram.abstraction` and `$Abstraction.chapterDiagrams` do this.
- **A kept lookup is not stale after a save**, because a save makes the book again. It was tried with the file of a figure: the page showed the edit without a reload.
- **The test of it counts draws:** a paginated book turns its page, and the figure on the closed page is drawn zero times. Turn the page with `$bookmark`. A change of `classes` from outside chemistry wakes nobody, so a test that makes one passes without the repair.

**A writing does not change another writing during its own draw.** React reports it: "Cannot update a component while rendering a different component". `$Paginated.defines` marks the open page, and `defines` runs in every draw, so the book marked its chapters while it was drawn. Now `$bookmark` of `$Book` defines the annotations when it is set, and the draw that follows finds nothing to change.

## The book

- The cover, the synopsis and the table of contents are chapters. The book finds each one by its annotation and not by its place.
- `bookmark` is the chapter whose title has the address in `$bookmark`. The comparison is of two whole addresses.
- `Paginated` shows the chapter of the bookmark, or the cover.
- A figure finds its file among the `Append` annotations of its own chapter and nowhere else. A figure whose file is in the Appendix needs a class of the Reference Manual that also looks there.
- `author`, `subject` and `about` are read from the cover.

## Two faults in our own code

- **`chapter.book` has the type of the package's `$Book`.** At run time it is the `$Book` of the Reference Manual, so `index`, `go` and `margins` are there, and the compiler refuses them without a cast. Seven places have a cast, and `Margin` overrides `book` to do it once. The `$Chapter` of the manual can do the same for every chapter.
- **`index` has two meanings.** On the manual's `$Chapter` it is the number of the chapter. On its `$Book` it is the map from a name to the chapter that defines it. The number needs another name.

## The older chapters

| For | Read |
| --- | --- |
| Writing, annotations, formats, themes, and every composition | [Writing](../writing/.cover.md), first [The Writing Class](../writing/05-the-writing-class.md) and [Developing an Annotation](../writing/10-developing-an-annotation.md) |
| Chapter, Title, Cover, Book, Paginated | [Library](../library/.cover.md) |
| Figure and its four subclasses | [Figures](../figures/.cover.md) |
| Collection, Specification, Identifier | [Utilities](../utilities/.cover.md) |
| The classes that a theme styles | [The Styling Surface](../the-styling-surface/.cover.md) |
