# The Faces' Code

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Claude](../../../../.claude/library/..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)

**keywords:** $Tagline · $Subtitle · $TitleLine · $Front · $Navigation · $Navigated · $LibraryTableOfContents

---

***The notes that stood as comments in [`9-the-faces~code.tsx`](../../../reference/1.2-on-covers~code.tsx), the code beside [The Faces](../../../reference/1.2-on-covers.tsx), until 7 December 2026, moved here on Doug's ruling of that day.*** His words: *"Chapters are not allowed to have comments. You have to use .lib."*

Fourteen comments, in the order they stood in the file, each under the declaration it stood above. They are word for word: only the comment marks and the line breaks are gone, and a dash is set as a comma, a colon or a full stop, never inside a quotation. They record what the comments said, not what the code is. A line in italic beneath a note says what superseded it; a note without one was not checked against the code of 7 December. The rules as they stand are [Developing Inexplicable Phenomena](../developing-inexplicable-phenomena/.cover.md).

## <a id="tagline"></a>`class $Tagline`

A TAGLINE IS ONE LINE OF WHAT THE BOOK IS, said of a cover as its author and its subject are, written in the cover file and drawn on the front; the synopsis is the block, and has its own page. Doug, 2026-11-12, Sprint 127: "You can add a one line note about what the book is. That would be a tagline, but an extensive block is a synopsis". PROXY name.

## <a id="subtitle"></a>`class $Subtitle`

A SUBTITLE IS THE SECOND LINE OF A TITLE, said of the title as a tagline is said of a cover, and drawn where it is written. Doug, 2026-11-21, opening the mathematics blog: "Figure out how to write a subtitle that looks good." Nothing in the library could say one: `$Title.write()` returns its name alone and discards everything else inside it, a Parenthetical inside a title HIDES the title, and `$Tagline`'s specification refuses anything but a cover. So this is the tagline's shape one level down: an annotation carrying its own line, as a cover's Author, Subject and About carry theirs in the package's own Cover.tsx. It draws through note(), which is the annotation's drawing path: write() is not, which is why `$Tagline`'s own write() is never called and `$Front` reads its line by hand. PROXY name, and the FLAG: a subtitle is as universal as a title, so this likely belongs in the package beside `$Title` rather than here; it stands in this manual because a change to the package is Doug's to approve.

## <a id="title-line"></a>`class $TitleLine`

A TITLE LINE IS ONE LINE OF A TITLE AS THE TITLE PAGE SETS IT, said of the title, one annotation per line, in the order they are written. Doug, 2026-12-04, looking at a front that had broken "The .Public" and "Library" at the board's width: "Can we try this as: The / .Public / Library?" and, of this manual's own title, "might need a special title that can be formatted a little more carefully that can be used across the library". A title is one string, `$Title.write()` returns this.name, so until now where it broke was the board's width and never the author's choice, and a title whose word carries a mark wants the mark to begin a line.

THE SETTING IS THE TITLE PAGE'S AND NOWHERE ELSE. The running head, the table of contents and the chapter's own title keep the name on one line, because a running head that breaks is not a running head; only the front reads these, as it already reads the tagline by hand.

THE SPECIFICATION HOLDS THE TWO IN AGREEMENT: the lines joined by a space are the title's own name, so a title renamed without its lines being reset refuses the bind rather than drawing a name the book does not have, and the same clause proves their order, since lines out of order join to a different sentence. PROXY name.

## <a id="lines"></a>`const lines`

THE LINE IS DRAWN BY THE FRONT'S OWN WORD, `$FrontLine` below, and not by a span this class carries. A subtitle carries its span because it draws itself; a title line is read from outside by the front, and a chemical's styled field read from outside comes back wrapped: "Element type is invalid, got: object", measured twice on 2026-12-04, as an instance field and then at module scope. The front already builds every piece of the board out of a `$Word`, so a line of the title is one too.

THE COLLECTION KEEPS AN ANNOTATION'S LAST FIRST, so a title's lines come back reversed and the first bind said so: "these say Library .Public The where the title is The .Public Library". The package reverses in the two places it needs source order, Writing.tsx line 63 where it draws a writing's annotations and line 158 where it defines them, so this reverses with it rather than inventing a second rule.

## <a id="front-name"></a>`class $FrontName`

THE FRONT IS THE BOOK'S COVER DRAWN AS A BOOK: the title, the author, the tagline and the imprint on a board of a book's shape, standing alone on the page while the cover is open; its words are its links, the title to the table of contents, the author and the subject to their books, the library's name to the library. Drawn from what the cover already says, as the byline is. The synopsis's first paragraph stood on the board until 2026-11-12, Sprint 127, Doug: "get rid of the big wad of text on the cover... those notes are the synopsis, and they aren't bad, but then use the synopsis page"; the synopsis is its own chapter, reached from the table, and the tagline took its place on the board the same day. Sprint 125, Doug, 2026-11-10: "Give the cover the feel of a book... it should have the author and subject on the cover and not have the header", and on the first build, "various things should be clickable on the cover - author, subject and getting to the table", and "I don't like this 'Filed under' because that isn't about a subject", so the imprint names the subject plainly. Sketch 004 of the design book, form a. PROXY names: Front and its four words.

*Superseded as to the title's link, Doug, 2026-12-07: on a manual's cover a press anywhere, the title included, opens the first part and not the table of contents. See [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#where-a-book-opens) 4.2.*

## <a id="front-write-set"></a>`$Front.write()`, `const set`

THE NAME IS SET OVER THE LINES THE TITLE GIVES, and over none when it gives none, which is the whole of the difference between a title page and a running head.

## <a id="front-write-address"></a>`$Front.write()`, `const address`

THE TABLE'S ADDRESS IS ITS TITLE'S, as the running head reads it: a chapter's means is the means its title carries, and the table chapter itself carries none.

*Not checked against the code of 7 December: with a manual's cover opening its first part, the front may no longer read the table's address.*

## <a id="navigation"></a>`class $Navigation`

THE NAVIGATION, Doug, 2026-11-16: "You need next and table of contents and previous on the top and bottom of every chapter in the library. We need to be able to move easily." One line of apparatus in the running head's register: the previous chapter's title on the left, Contents in the middle on the table's address, the next chapter's title on the right; an edge with no neighbour keeps its place empty so the line holds. Written into a chapter for now; the seam that puts it on every chapter of the library awaits his word on the layer. PROXY name. Styled by the theme as pd-navigation.

*Superseded on 2026-11-16 by two notes below: the three words became [three characters](#navigation-bound-glyphs), and the seam this awaits is [`$Navigated`](#navigated).*

## <a id="navigation-bound"></a>`$Navigation.$Bound()`

THE WORDS ARE MADE AT THE BOND, not in write(): Previous and Next take their references in their own bond, and the bond reaches only the authored tree, so a word made at render stood on the page as plain text, seen on the bound textbook page on 2026-11-16, Contents the only link of the three. At an edge the package answers the chapter itself, never nothing, and Next means it as a Self; the theme keeps that edge's place and hides it.

*The notes disagree on an edge: this one and the note on the navigation in [The Theme's Code](07-the-theme-code.md#navigation) keep it unseen, and the note on the three characters below says no edge is ever hidden. Not checked against the code of 7 December.*

## <a id="navigation-bound-table"></a>`$Navigation.$Bound()`, before `if (chapter.is($TableOfContents)) {`

THE TABLE IS NAVIGATED TOO, Doug, 2026-11-19: "Why doesn't the table have a front back navigation or other controls", superseding 2026-11-16's "WHAT IS THIS!!!", which had struck the table's navigation whole. Both words hold: the table moves, back to the cover, on to the first chapter, and its own door is a Self the theme keeps in place, grey and unpressable. The back arrow names the cover itself, never chapter.previous, because the hidden synopsis stands between them.

## <a id="navigation-bound-glyphs"></a>`$Navigation.$Bound()`, before `this.text.add(this,`

THREE CHARACTERS IN A ROW, Doug, 2026-11-16, after the buttons were refused: "Not a button!! I wanted in three characters a left triangle (not arrow) and then a square in the middle that goes to table, then the right arrow as a triangle. Three characters in a row like the arrow we use in catalogues to go straight to a book", and on sight: "ALL WHITE OUTLINE characters!! Just three characters. left triangle square (not filled in!!!) right arrow. Grey it but don't hide it. Don't make it take up the whole line": ◁ □ ▷, outline glyphs, solid grey, a cluster of their own width.

LSR, Doug, 2026-11-16: "Three characters. Up against each other. Spaced like in text. Same height. White with outline. Two triangles and a square. The ones we use in cataloguing pages and we used to use in my library for a canonical reference." And, on the plain square inking 8px against the triangles' 13, "Not the same size!!", and on the rounded ▢, "It has rounded edges. Pretty sure there is a character. But all three have to match": measured in Chrome, ☐ inks 12×13 at ascent 12 with sharp corners, the triangles' own metrics, so the trio is ◁ ☐ ▷, typed tight at text size; no edge is ever hidden.

## <a id="navigated"></a>`class $Navigated`

NAVIGATED, said of a chapter by its book, the seam of 2026-11-16: a format whose layer wraps the chapter's element with the navigation above it and below it. The two lines are the format's own text, so the chapter's bond reaches them and their words take their links; the layer draws those two instances and makes nothing at render. A format's layer stands outside the chapter's element, which Paginated hides by a class on the element itself, so the layer hides itself whenever its page is not the open one. The book says it of every chapter but the cover, whose page is the front, and leaves alone a chapter that already says Navigation in its own text. PROXY name; reads "this chapter is Navigated".

## <a id="table-of-contents-style"></a>`$LibraryTableOfContents.style`

ONE VOICE FOR THE TABLE, Doug, 2026-11-19: "Your headings are smaller and different font than the links and the links are blue which maybe isn't right?... I like subtlety in design and thoughtful choices about saliency, accent, comfort on the eyes". The headings in the text's own voice at its size, bold in the theme's slate, and every row in ink: a list that is all links says nothing by colouring each one. Chosen from the sketch's form d, "one row, headed", the same day.

*Superseded as to the bold by the third paragraph below, of 2026-12-07.*

THE VOICE IS SAID ON THE ANCHOR, Doug, 2026-11-19: "Why do the links on the table look so bad?": the row's anchor stands OUTSIDE its paragraph, so the paragraph-first rules inked the words while the anchor kept the links' blue underline under them. The title draws its own words now, so the ::before label is struck.

THE TABLE IS A TREE, Doug, 2026-12-07: "The table has no indent. It should list the part as the root node", and "We shouldn't use bold ANYWHERE to specify header depth." A section's heading is the root and the rows of the section stand indented under it, in every book: the heading at the text's own size, in the slate and at the weight the theme gives every heading, so the depth is said by the indent and by nothing else. This supersedes the bold of 2026-11-19 above, and the folding face of 2026-12-05, which stood a manual's parts as bold names over hidden rows. A manual's parts are the same roots. That only one of them shows in the editor's tree is the tree's, The Parts' section 4; on the page every part stands with its rows under it.

*Superseded in part later the same day: in the wide view the tree starts open and a folder opens and shuts on its arrow, [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md#the-content-tree) 3.7, and on the table's own page each part stands with its chapters under it, 3.8. Whether one part still shows alone was not checked against the code of 7 December.*
