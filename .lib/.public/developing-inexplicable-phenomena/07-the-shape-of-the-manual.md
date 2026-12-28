# The Shape of the Manual

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** part · On Books · On Subjects · On Libraries · On Reference · specification · minimal · voice · base type · $Book · $Chapter · index

---

***One subject, one short chapter, one piece of code. The writing is minimal, in his voice or in no voice, and the specification is near the top.*** Doug, 2026-12-08: *"Look through the code, throw away the dead stuff, rewrite the good stuff to follow great coding practices with $Chemistry and .public ... and yeah, make me a reference manual that makes me proud"*.

## <a id="the-parts"></a>1. The parts

1.1 The manual has four parts: On Books, On Subjects, On Libraries and On Reference. Doug, 2026-12-08: *"And can we refactor the book? No tools. You have: On Books, On Subjects, On Libraries. What else do we have? Books have On Covers, On Contents, On Synopses. We could do a part called: On Reference"*.

1.2 No part has the name The Tools. A piece of code is in the chapter of the component that it renders.

1.3 Each special chapter has a chapter of its own. Doug: *"Special chapters? There are an infinite number. Cover them one by one!"*

1.4 When a part that he names has no chapters, the team adds chapters to it and tells him. Doug: *"IF any of my parts are empty to create them. Let me know though"*. That day the team added On Subject Catalogues and On Autobiographies to On Subjects. He had offered those two names on 2026-12-07 for the destinations of the link of a Subject and the link of an Author. The team added On Themes, On Journeys and On Workbenches to On Libraries. Each of the three is a piece of code that was under The Tools.

1.5 A title is On followed by the plural of a name. The cover of a part is the chapter of the abstraction that gives the part its name.

## <a id="a-chapter"></a>2. A chapter

2.1 A chapter has one piece of code. Doug, 2026-12-07: *"I would say one piece of code per chapter is ideal, and then chapter can have sub-parts with the naming convention"*.

2.2 A chapter is `N-on-things.tsx`. Its code is `N-on-things~code.tsx` and its specification is `N-on-things~specification.md`. The file name of a chapter of a part has the number of the part, a dot and the number of the chapter: `1.2-on-covers.tsx` under `1-on-books.tsx`. The binder sorts by each number in sequence (`before` in `inventory/filenames.ts`), so a file list shows a part with its chapters below it. Doug, 2026-12-07: *"I like organization, consistent naming, file indention to express relationships, the shortest clearest name, consistency, a lexicon that has consistent aesthetics."*

2.3 The specification is an example of the subject of the chapter, with its annotations in a column of comments at the right. `<Specification />` renders it inline below the title, and `<Listing identifier="code" />` renders the code beside the page in the editor. Doug, 2026-12-07: *"I can see the value if having the specification for the formal page inline, and then the React code for the chapter in the editor"*. And 2026-12-08: *"We want that specification near the top."*

2.4 The numbered clauses are removed. Doug, 2026-12-08, on five clauses of the chapter that was The Chapter: *"This is no good ... we don't need it. I want writing to be very minimal."* The manual with its clauses is at commit `24ffdeba`. When a chapter of this book refers to a clause of the manual by its number, the reference is to that commit.

2.5 The binder now validates one rule for a manual: every chapter of a reference manual is in a part. The rules for the numbers of sections and clauses were removed with the clauses.

2.6 This clause overrides [No Comments](01-no-comments.md#where-a-note-goes) 2.1. The clauses of a chapter no longer describe its code. A note that was a clause goes in this branch library.

2.7 A chapter can have no code of its own, and it then has only its specification. A chapter with no specification has one sentence and its code.

## <a id="the-voice"></a>3. The voice

3.1 Doug, 2026-12-08: *"always write in my voice or no voice."* No voice means the specification and the code, with no text around them.

3.2 The notes on how he writes are in his book, as [The Voice](../../../identity/.subject/2-my-voice.tsx). Doug: *"Start taking notes on my writing style in my autobiography (well the teams)"*. My reading is that the autobiography is the book that has his signature, and that the team writes it, as [The Signature](../../../identity/.subject/1-my-signature.tsx) states. He can correct this reading.

3.3 The team maintains the notes. Doug: *"As you get more feedback, we'll evaluate what we learned, compress, and then update the text across the app"*.

3.4 A sentence of the manual that he did not write is one line in his form, "an X is a Type that does Y", and each Type is a link to its chapter. The team lists each such sentence for him when the team writes it, and he can remove it.

3.5 His own words of that day are on two pages. On Books: *a Book is a composition of different types of Chapters*. On Chapters: the library is closed under books, and a Cover, a Synopsis and a Table of Contents are types of Chapter.

## <a id="the-base-types"></a>4. The base types

4.1 The library has its own base types with the base names: `$Book` and `$Chapter`, and the faces `$Cover`, `$Synopsis`, `$TableOfContents` and `$Theme`. Doug, 2026-12-07: *"And each library should have base types with the base names - Chapter, Book - why not. They will only be referenced in one place"*. The base class of the package is imported with the prefix `$Public`, as `$PublicBook`, in the one file that extends it.

4.2 A chapter file imports `Chapter` from [the chapters' code](../../../reference/1-on-chapters~code.tsx), never from the package. The `Chapter` of the library adds its own navigation at its bond (before this, the book added the navigation to every chapter), and has its index.

4.3 The number of a chapter is its `index`, which is its position among the counted chapters of its book. The `index` is passed to the stylesheet as `--index` and set on the counter that the label reads. Before this, every chapter had the label Chapter 1, because a CSS counter does not count a chapter that is not rendered. Measured 2026-12-08: On Chapters shows 1, On Covers 2 and On Contents 4.

4.4 `$ReferenceManual` extends `$Book` in [the reference's code](../../../reference/2.4-on-manuals~code.tsx), and the `.book.tsx` of a manual exports it. Every other book exports `$Book`.

## <a id="where-the-code-went"></a>5. Where the code went

| location before | location after, on 2026-12-08 |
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

## <a id="thrown-away"></a>6. Removed

6.1 No book of the library rendered any of these, according to a count of the uses of each name: `$Byline`, `$Appendix`, `$Plate`, `$Opening`, `$Post`, the face of the table, `$Example`, `$Inset`, and `$Run` with the code of the listing that ran an HTML file. Their rules were removed from the theme with them.

6.2 The removed chapters: The Chapter, The Special Chapters and The Parts in their earlier form, The Tools, The Book, The Theme, The Running Head and the Byline, The Faces, Developing the Library, The Paper, The Reference Manual, The Form and The Books, with every grammar, source and print file beside them.

6.3 All of it is at commit `24ffdeba`. The Paper and The Books are also in the predecessor, `library/.reference`.

6.4 The work also removed two existing type errors: the untyped `style` of the table face, and a branch that read the annotations of a parent without a check that the parent was a writing. The type check reports zero errors.

## <a id="left"></a>7. Unchanged, and why

7.1 The team moved the code for the behaviour of the listing, the switches, the editor and the content tree and did not rewrite it. The team tested it in a browser the day before, and tested it again after the move: 40 of 40 checks.

7.2 The code still breaks these rules of [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md): the stylesheets of the editor and the content tree use `:has(` and child selectors and contain pixel values; `$Tab` finds the bar through the document; `modes` is a constant at the end of a file. Each needs a redesign, not a cleanup, and none is started.

7.3 The links inside a specification are not active. The block is the text of a file. They become active when a chapter renders its own head in this form.
