# The Shape of the Manual

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** part · On Books · On Subjects · On Libraries · On Reference · specification · minimal · voice · base type · $Book · $Chapter · index

---

***One thing, one short chapter, one piece of code. The writing is minimal, in his voice or in no voice, and the specification stands near the top.*** Doug, 2026-12-08: *"Look through the code, throw away the dead stuff, rewrite the good stuff to follow great coding practices with $Chemistry and .public ... and yeah, make me a reference manual that makes me proud"*.

## <a id="the-parts"></a>1. The parts

1.1 The manual has four parts: On Books, On Subjects, On Libraries and On Reference. Doug, 2026-12-08: *"And can we refactor the book? No tools. You have: On Books, On Subjects, On Libraries. What else do we have? Books have On Covers, On Contents, On Synopses. We could do a part called: On Reference"*.

1.2 No part is called The Tools. A piece of code is filed with the thing it draws.

1.3 A special chapter gets a chapter of its own. Doug: *"Special chapters? There are an infinite number. Cover them one by one!"*

1.4 A part he names that would stand empty is filled, and he is told. Doug: *"IF any of my parts are empty to create them. Let me know though"*. That day On Subjects was given On Subject Catalogues and On Autobiographies, the two names he had offered on 2026-12-07 for where a Subject and an Author link, and On Libraries was given On Themes, On Journeys and On Workbenches, each a piece of code that stood under The Tools.

1.5 A title is On and the plural of the thing. The cover of a part is the chapter of the thing the part is named for.

## <a id="a-chapter"></a>2. A chapter

2.1 One piece of code a chapter. Doug, 2026-12-07: *"I would say one piece of code per chapter is ideal, and then chapter can have sub-parts with the naming convention"*.

2.2 A chapter is `N-on-things.tsx`. Its code is `N-on-things~code.tsx` and its specification is `N-on-things~specification.md`. A chapter of a part carries the number of its part, a dot and its own: `1.2-on-covers.tsx` under `1-on-books.tsx`. The binder orders by each number in turn, `before` in `inventory/filenames.ts`, so a file list shows a part with its chapters under it. Doug, 2026-12-07: *"I like organization, consistent naming, file indention to express relationships, the shortest clearest name, consistency, a lexicon that has consistent aesthetics."*

2.3 The specification is an example of the thing with its annotations in a column of comments at the right. It is drawn inline under the title by `<Specification />`, and the code is drawn by `<Listing identifier="code" />`, beside the page in the editor. Doug, 2026-12-07: *"I can see the value if having the specification for the formal page inline, and then the React code for the chapter in the editor"*. And 2026-12-08: *"We want that specification near the top."*

2.4 The numbered clauses are struck. Doug, 2026-12-08, on five clauses of the chapter that was The Chapter: *"This is no good ... we don't need it. I want writing to be very minimal."* The manual as it stood with its clauses is at commit `24ffdeba`. Where a chapter of this book cites a clause of the manual by its number, it cites that commit.

2.5 The binder holds a manual to one rule now: every chapter of a reference manual stands in a part. The rules that numbered its sections and clauses went with the clauses.

2.6 This overrides [No Comments](01-no-comments.md#where-a-note-goes) 2.1. What the code is, is no longer said in clauses of its chapter. A note that would have been a clause goes in this branch library.

2.7 A chapter with no code of its own is allowed, and holds its specification only. A chapter with no specification holds one sentence and its code.

## <a id="the-voice"></a>3. The voice

3.1 Doug, 2026-12-08: *"always write in my voice or no voice."* No voice is the specification and the code with nothing said around them.

3.2 The notes on how he writes are kept in his book, as [The Voice](../../../identity/.subject/2-my-voice.tsx). Doug: *"Start taking notes on my writing style in my autobiography (well the teams)"*. My reading is that the autobiography is the book signed Doug, which [The Signature](../../../identity/.subject/1-my-signature.tsx) says is the team's. It is his to correct.

3.3 The notes are tended. Doug: *"As you get more feedback, we'll evaluate what we learned, compress, and then update the text across the app"*.

3.4 A sentence of the manual that is not his own is one line in his form, a Thing is a Type that does something, with each Type a link to its chapter. Each is listed for him when it is written, and is his to strike.

3.5 His own words that day stand on two pages. On Books: *a Book is a composition of different types of Chapters*. On Chapters: the library is closed under books, and a Cover, a Synopsis and a Table of Contents are types of Chapter.

## <a id="the-base-types"></a>4. The base types

4.1 The library has its own base types under the base names: `$Book` and `$Chapter`, and the faces `$Cover`, `$Synopsis`, `$TableOfContents` and `$Theme`. Doug, 2026-12-07: *"And each library should have base types with the base names - Chapter, Book - why not. They will only be referenced in one place"*. The package's own is imported under `$Public`, as `$PublicBook`, in the one file that extends it.

4.2 A chapter file imports `Chapter` from [the chapters' code](../../../reference/1-on-chapters~code.tsx), never from the package. The library's chapter says its own navigation at its bond, where the book used to add it to every chapter, and carries its index.

4.3 A chapter's number is its `index`, its place among the counted chapters of its book, handed to the sheet as `--index` and set on the counter the label reads. Every chapter had been labelled Chapter 1, since a counter does not count a chapter that is not drawn. Measured 2026-12-08: On Chapters reads 1, On Covers 2 and On Contents 4.

4.4 `$ReferenceManual` extends `$Book` in [the reference's code](../../../reference/2.4-on-manuals~code.tsx), and a manual's `.book.tsx` exports it. Every other book exports `$Book`.

## <a id="where-the-code-went"></a>5. Where the code went

| it stood in | it stands in |
|---|---|
| `6-the-book~code.tsx`, `$TheLibrary` | `1-on-books~code.tsx`, `$Book` |
| `6-the-book~code.tsx`, `$Journey` | `3.2-on-journeys~code.tsx` |
| `9-the-faces~code.tsx`, the cover, the tagline, the title lines, the front | `1.2-on-covers~code.tsx` |
| `9-the-faces~code.tsx`, the synopsis | `1.3-on-synopses~code.tsx` |
| `9-the-faces~code.tsx`, the table of contents | `1.4-on-contents~code.tsx` |
| `9-the-faces~code.tsx`, the navigation | `1.6-on-navigation~code.tsx` |
| `9-the-faces~code.tsx`, the subtitle | `1.1-on-chapters~code.tsx` |
| `4-the-parts~code.tsx` | `1.5-on-parts~code.tsx` |
| `8-the-running-head-and-the-byline~code.tsx` | `1.7-on-running-heads~code.tsx` |
| `7-the-theme~code.tsx`, `$LibraryTheme` | `3.1-on-themes~code.tsx`, `$Theme` |
| `10-developing-the-library~workbench.mjs` | `3.3-on-workbenches~workbench.mjs` |
| `13-the-form~code.tsx`, `$TheManual` | `4-on-reference~code.tsx`, `$ReferenceManual` |
| `2-the-chapter~code.tsx`, the grammar and the inset | `4.1-on-specifications~code.tsx`, `$Specification` |
| `12-the-reference-manual~code.tsx`, the listing, its bar, its options, the file page | `4.2-on-listings~code.tsx` |
| `12-the-reference-manual~code.tsx`, the switch and the tab | `4.3-on-switches~code.tsx` |
| `12-the-reference-manual~code.tsx`, the modes and the editor | `4.4-on-editors~code.tsx` |
| `12-the-reference-manual~code.tsx`, the content tree | `4.5-on-content-trees~code.tsx` |

## <a id="thrown-away"></a>6. Thrown away

6.1 Nothing of these was drawn by any book of the library, read by a count of where each name is used: `$Byline`, `$Appendix`, `$Plate`, `$Opening`, `$Post`, the table's face, `$Example`, `$Inset`, and `$Run` with the listing's running of an HTML file. Their rules left the theme with them.

6.2 The chapters that went: The Chapter, The Special Chapters and The Parts as they stood, The Tools, The Book, The Theme, The Running Head and the Byline, The Faces, Developing the Library, The Paper, The Reference Manual, The Form and The Books, with every grammar, source and print beside them.

6.3 All of it stands at commit `24ffdeba`. The Paper and The Books also stand in the predecessor, `library/.reference`.

6.4 Two type errors that had been carried went with the work: the table face's untyped `style`, and a branch reading the annotations of a parent it had not checked was a writing. The type check reads zero.

## <a id="left"></a>7. Left as it was, and why

7.1 The behaviour of the listing, the switches, the editor and the content tree was moved and not rewritten. It had been driven the day before, and it was driven again after the move: 40 checks of 40.

7.2 Still owed to the rules of [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md): the sheets of the editor and the content tree reach by `:has(` and by child, and write pixel values; `$Tab` finds the bar through the document; `modes` is a constant at the foot of a file. Each is a redesign, not a tidy, and none was begun.

7.3 The links inside a specification are not pressable. The block is a file's text. They become pressable when a chapter draws its own head in this form.
