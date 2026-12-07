# The Reference Manual's Code

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Claude](../../../../.claude/library/..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

**keywords:** $Mode · $Switch · $Tab · $Listing · $Editor · $Leaf · $Branch · $ContentTree · $Appendix

---

***The notes that stood as comments in [`12-the-reference-manual~code.tsx`](../../../reference/12-the-reference-manual~code.tsx), the code beside [The Reference Manual](../../../reference/12-the-reference-manual.tsx), until 7 December 2026, moved here on Doug's ruling of that day.*** His words: *"Chapters are not allowed to have comments. You have to use .lib."*

Nineteen comments, in the order they stood in the file, each under the declaration it stood above. They are word for word: only the comment marks and the line breaks are gone, and a dash is set as a comma, a colon or a full stop, never inside a quotation. They record what the comments said, not what the code is. A line in italic beneath a note says what superseded it; a note without one was not checked against the code of 7 December. The rules as they stand are [Developing Inexplicable Phenomena](../developing-inexplicable-phenomena/.cover.md).

## <a id="of-a-book-specification"></a>`class OfABookSpecification`

THE LISTING IS HIS, Doug, 2026-11-17, Sprint 131: "the code should probably look identical to what's in mine, but the container for the specification might not", measured off his manual the same day and carried into the theme's listing part: JetBrains Mono at 12 on 20.4, the ink on the night, the four colours, the numbers in their column, his light palette behind the bar's switch. The modes and the options are annotations said of the book, as his panel's states are: a word on the bar sets the book's edit, the book wears the mode's class, and the sheet decides what shows, so a flip costs one paint and draws nothing twice.

## <a id="mode"></a>`class $Mode`

ONE MODE AT A TIME, Doug, 2026-11-17: "a full screen versus page mode for the reference manual like you do for the code", "So it can be book like and editor like". The page is the book-like mode, the chapter at the measure with the listing as its plate; the editor is the full screen, the table as the tree, the words beside it, the file's page at the right. A mode said later suppresses the one said earlier, so the book's own default yields to a press.

## <a id="words-away"></a>`class $WordsAway`

THE WORDS PUT AWAY, as his words tab does: the tree and the file stand alone.

## <a id="switch"></a>`class $Switch`

A SWITCH TOGGLES ONE ANNOTATION OF THE BOOK; pressed when the book carries it, or, inverted, when it does not, so that words reads pressed while the words show and lines while the numbers do.

## <a id="tab"></a>`class $Tab`

A TAB CHOOSES ONE OF A FAMILY; pressed when the book's edit holds it, or, while the edit holds none of the family, when the book says it at its define, which is how a manual reads the editor pressed before any press.

## <a id="files-of"></a>`const filesOf`

An annotation added is prepended, so a chapter's appends are found newest first; the written order is the reverse.

## <a id="face"></a>`const face`

THE FACE, Doug, 2026-11-17: JetBrains Mono from Google Fonts, as his page takes it.

*The one-font ruling of 7 December did not strike this face: the library is set in the theme's font and code in the listing's own. See [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#depth) 1.5.*

## <a id="listing"></a>`class $Listing`

THE LISTING, the package's Code figure dressed: one tab per file the chapter appends, or the one file it names, the open file numbered by the figure in the pane beneath the bar. CODE ANYWHERE IT IS NEEDED, Doug, 2026-11-17: "It is important to be able to write code anywhere it is needed": a listing stands in any chapter of any book, and its dress follows the file, never the book's kind. AN APPENDED HTML HAS TWO FACES, his ruling lifted by Sprint 130's room the same day, "the reference manual should have this code": the listing of its source, and the page itself run in a frame, which in the editor mode is the full screen. The open file is the book's editor's, one for the book, so the chapter's plate, the file's page and the tree agree on it.

## <a id="listing-bar"></a>`class $ListingBar`

THE BAR AS DRAWN, Doug, 2026-11-17: "I like the bar": the file tabs, run for a page, then light, wrap and lines, then words, the page and the editor.

## <a id="editor"></a>`class $Editor`

THE EDITOR, said of every book by the library's book class, before Paginated so its layer is the book's nearest: the format whose layer is the grid of the editor view, the table of contents as the tree at the left, the open chapter's words beside it, the file's page at the right the window's height, three pages of one sheet. Doug, 2026-11-17: "the editor view does use the table as the file tree", "Not bookish with shading. Paperish as in unfinished", "The white paper and the vscode with UI options is absolutely breathtaking in contrast": no shadow, no rule but the running heads' hairlines. The book wears editing while the editor mode is on and the open chapter holds a listing; a chapter without a file reads as the page whatever the mode, so a book is never gridded around an empty right-hand page. The editor holds the book's open file, which the tree's leaves and the file tabs set.

*Not checked against the code of 7 December. The rules of that day say otherwise of a chapter without a file: every chapter but a cover, a synopsis and a table of contents is wide, [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#where-a-book-opens) 4.3. And of which books, his later word: "Yes referenec manuals are special. They get their own parts. Every other book is normal."*

## <a id="editor-note"></a>`$Editor.note()`

THE FACE COMES ONCE WITH THE EDITOR: one link to Google Fonts per book, in the editor's note, where a link per listing had stood a dozen stylesheet links on a page and held its turn to the bookmark past a second.

## <a id="file-page"></a>`class $FilePage`

THE FILE'S PAGE, drawn by the book after its chapters and shown by the editor's layer at the right: a head naming the file in the running head's voice, and the open chapter's listing beneath it the height of the page.

## <a id="leaf"></a>`class $Leaf`

A LEAF IS A FILE OF THE CONTENT TREE: a word whose element is an anchor on its chapter's address, made the way the bar's file tab is made. A press opens the chapter in the editor turned to that file; it is current while its chapter is open at it.

## <a id="page-leaf"></a>`class $PageLeaf`

THE SQUARE OPENS THE PAGE, Doug, 2026-11-19: "have the square take them to the book view and the main link to the fullscreen view", and where it stands, 2026-12-07: "a plain square on the right". It is a leaf whose press opens the page where a leaf's opens the editor, drawn as the square and never current.

*Superseded as to where it stands, Doug, later on 2026-12-07: "Squares on the left! nex tto the text like we always to". The square stands at the left of a file, where the file icon stands in his tree: [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree) 3.3.*

## <a id="branch"></a>`class $Branch`

A BRANCH, said of each entry of the table of contents by the book at its bond, as the binder's explorer did: it finds the chapter the entry means, marks the entry while that chapter is open, and hangs the chapter's files beneath it as leaves. The written table catalogues chapters and nothing else; the leaves are the view's.

A CHAPTER KEEPING SEVERAL FILES IS A FOLDER AND ANY OTHER IS A FILE, Doug, 2026-12-07: "Design it like a file tre!! ... different identifiers for file and folder", and "We don't need code links if there is only one option." A folder holds its files as leaves, each with its square; a file is its own row with the one square, since a chapter keeping one file is opened by its row, which shows that file.

## <a id="turn"></a>`class $Turn`

A TURN GOES TO A PART'S COVER. It is a word whose element is an anchor on the cover's own address, so pressing it is an ordinary turn and it holds nothing. Given no cover it is an anchor with no address, which is not a link and cannot be pressed, so an edge keeps its place.

*Not checked against the code of 7 December. The part navigation these turns stood in is gone from the table: see the next note.*

## <a id="part-navigation"></a>`class $PartNavigation`

THE HEAD OF THE CONTENT TREE, Doug, 2026-12-06: "There should probably be a next / previous control nearby that navigates the parts", and of the head itself, 2026-12-07: "I like it but too small." A label naming what the folders beneath it are, and the two turns beside it, to the part before the open one and the part after. A book with no parts writes nothing here, and the tree shows no head. PROXY name.

*Superseded, 2026-12-07: the part navigation written into a table is gone. The head of the tree is a label in caps, slightly bold and grey: [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree) 3.4. Whether the two turns still stand beside it was not checked against the code of 7 December.*

## <a id="content-tree"></a>`class $ContentTree`

THE CONTENT TREE, Doug, 2026-12-07: "Why are you calling it a sidebar? Isn't it a table of contents? How about ContentTree - a cross between a file tree and a tbale of contents." It is said of a book's table of contents by the book, The Book's bond, so no table writes it, and it is the one place the tree is dressed: "Design it like a file tre!! ... You have the root part, different identifiers for file and folder. Just make that. You don't need special styling for code. We can find little icons on the left that can be as simple as arrows and a plain square on the right."

*His later word that day: "Yes referenec manuals are special. They get their own parts. Every other book is normal." The tree is now drawn in a manual's wide view. Whether the book still says it of every table was not checked against the code of 7 December.*

A FOLDER HAS AN ARROW AND A FILE HAS A SQUARE. A section's heading is a folder, and so is a chapter keeping several files; the arrow stands at its left, pointing on while it is shut and down while it is open. A chapter and a file of a chapter are files; the square stands at the right of the row and opens the page. Every row is the same row, the text at its own size on one line, and a row's depth is its indent and nothing else, on his word the same day: "We shouldn't use bold ANYWHERE to specify header depth", "Everything needs to be more space efficient", "clean, crisp, minimal". Where the reader stands is in ink, and the open chapter alone carries the rule at the tree's edge.

*Superseded as to the square, later the same day: "Squares on the left!" It stands at the left of a file, next to the text, and a chapter keeping one file shows no file link: [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree) 3.3 and 3.6.*

A PART IS A FOLDER THAT FOLDS, Doug, 2026-12-06: "I want them to be like folders in the sidebar, in order. But when you are in a part, only those are showing." Where the table's sections are headed by folds, the section of the part the reader stands in is marked, the way a paginated book marks its pages, by moving one class rather than by building anything, and the tree shows what that folder holds and only the names of the rest. One part is always open: a reader standing outside every part, on the cover or the table itself, is shown the first, since a tree listing no chapters is not a tree.

*Superseded in part later the same day: the tree starts open and a folder opens and shuts on its arrow. His words: "Start the file tree open. It looks good". See [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree) 3.7. Whether one part still shows alone was not checked against the code of 7 December.*

THE TREE IS THE EDITOR'S AND THE PAGE IS A PAGE, his "All of this is the fullscreen view. Adapt it to the book view, but that book probably doesn't need the part arrow but ti needs to be a good view too." While the book is editing the table is dressed as the tree. On the page it is a table of contents as a book prints one, every part with its chapters under it, and neither the head nor the arrows nor the squares are drawn.

## <a id="appendix"></a>`class $Appendix`

THE APPENDIX, Doug, 2026-11-17: "it uses reference manual components, and is like a special part of a book that can refer to code that is specific to the book", "By default yeah it can be another part of the table, since it's kind of different", said of a section of the table of contents whose heading is the part's name and whose rows are the part's chapters; the theme sets it at the table's foot in the smaller voice, and the branch hangs each row's files beneath it, so an appendix reads as its own reference manual inside the book it is in.

*Superseded as to the smaller voice on 2026-11-19, by the note on the editor's rule in [The Theme's Code](07-the-theme-code.md#listing-editing): the appendix is a section of the table like any other.*
