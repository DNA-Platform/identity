# The Book's Code

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Claude](../../../../.claude/library/..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

**keywords:** $TheLibrary · turn · $Define · $Bound · running head · navigated · branch · content tree

---

***The notes that stood as comments in [`6-the-book~code.tsx`](../../../reference/6-the-book~code.tsx), the code beside [The Book](../../../reference/6-the-book.tsx), until 7 December 2026, moved here on Doug's ruling of that day.*** His words: *"Chapters are not allowed to have comments. You have to use .lib."*

Seven comments, in the order they stood in the file, each under the declaration it stood above. They are word for word: only the comment marks and the line breaks are gone, and a dash is set as a comma, a colon or a full stop, never inside a quotation. They record what the comments said, not what the code is. A line in italic beneath a note says what superseded it; a note without one was not checked against the code of 7 December. The rules as they stand are [Developing Inexplicable Phenomena](../developing-inexplicable-phenomena/.cover.md).

## <a id="the-library"></a>`class $TheLibrary`

THE HEADING IS MINIMAL AND THE BYLINE IS NOT DRAWN, Doug, 2026-11-16: first "Why does every chapter need a title and author?!?", then "what happened to a minimal heading, at least with the book title": the running head is the book's title alone, a way to the table and, from the table, to the cover; the author lives on the front and in the table of contents.

*Superseded in part, Doug, 2026-12-07: in a manual the book's name in the running head opens the first part, not the table. His words: "It should go to the wide screen first part!" See [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#where-a-book-opens) 4.2. Any other book was not checked against the code of 7 December.*

## <a id="turn"></a>`$TheLibrary.turn()`

A PAGE OPENS AT ITS TOP, Doug, 2026-11-16: "We need pages to open at the top... not scrolled down": a turn lands on the page's top with the running head in view, never past it.

## <a id="define"></a>`$TheLibrary.$Define()`

EVERY BOOK HAS THE EDITOR AND OPENS ON THE PAGE, Sprint 131, Doug, 2026-11-17: "Reference manuals should default to full but maybe appendix authors can choose?": the editor stands before Paginated so its layer is the book's nearest and the grid reaches the chapters; the page is the default, and a manual's own class says the editor after this, which suppresses it.

*Not checked against the code of 7 December. That day the wide view was made every book's default and then a manual's alone again, on his later word: "Yes referenec manuals are special. They get their own parts. Every other book is normal."*

## <a id="bound"></a>`$TheLibrary.$Bound()`

EVERY CHAPTER BUT THE COVER IS NAVIGATED, said by the book at its bond and before the bond reaches the chapters, so the lines the format holds are bound with them. The cover's page is the front; a chapter that already says Navigation in its own text keeps its own. Doug, 2026-11-16: "You need next and table of contents and previous on the top and bottom of every chapter in the library."

## <a id="bound-branches"></a>`$TheLibrary.$Bound()`, before `for (const section of this.table?.text.find($Section) ?? [])`

EVERY ENTRY OF THE TABLE IS A BRANCH, Sprint 131: the table is the editor's tree, each row's files hung beneath it as leaves; the branch reads the chapter the row means and draws nothing for a row with none.

*Superseded in part, Doug, 2026-12-07: the tree is the ContentTree, drawn as a file tree in a manual's wide view, and a chapter keeping one file shows no file beneath it. His words: "We don't need code links if there is only one option." See [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree), section 3.*

## <a id="bound-table"></a>`$TheLibrary.$Bound()`, `const table`

AND THE TABLE IS A CONTENT TREE, Doug, 2026-12-07: "the table needs to be specified for all reference manuals in the reference manual", and of its name, "How about ContentTree - a cross between a file tree and a tbale of contents." Said of the table here, once, for every book, so no table writes it; and said before the navigation below, so the navigation stays nearest the table's element and the tree's head stands outside it.

*His later word that day: "Yes referenec manuals are special. They get their own parts. Every other book is normal." The tree is now drawn in a manual's wide view. Whether the book still says it of every table was not checked against the code of 7 December.*

## <a id="bound-navigation"></a>`$TheLibrary.$Bound()`, before `if (chapter.is($Cover) || chapter.text.find($Navigation).length > 0) continue;`

THE TABLE IS NAVIGATED LIKE ANY CHAPTER, Doug, 2026-11-19: "Why doesn't the table have a front back navigation or other controls", superseding 2026-11-16's "WHAT IS THIS!!!", which had struck the table's navigation whole. The dead door he raged at stays dead: on the table the trio's square is a Self the theme greys and unpresses; the Navigation's own bond carries that case.
