# How to Be a Librarian

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)
- ***Written 2026-09-28 with [Sprint 90](../projection/95-sprint-90--the-binder-reads-with-the-parser.md), on Doug's correction of how the team spoke of its own library, "Speaking from above shows that you don't understand what a library is and that will affect your ability to code", and his instruction: "put these insights into the implementation notes for .public, perhaps in library design, how to conceptualize a library, and how to use the tools provided to build and tend to one — how to be a librarian." [What a Library Is](01-what-a-library-is.md) says the metaphor plainly; this chapter says what follows from it for whoever builds one. The chapter's name is Doug's phrase.***

---

## A library is an identity with closure

**A library is closed under books.** Everything at its level is a book: a catalogue of books is a book, a subject is a book that says with its About what it is about, an author is a book (the autobiography, the one book by its own subject) and the library is the top book, filed under what it is about, which is itself. Nothing points outside. [Levels of Closure](../the-semantics-of-books/01-levels-of-closure.md) is Doug's principle: *"there is value for there being levels where you have a certain type of representation and everything is closed under it. You need something like that to express that which is fundamental."* [On Libraries](../../../../.claude/library/bookkeeping/08-on-libraries.md) is the same fact in the team's own library: an autobiography is the teammate, a subject catalogue is the subject, a library catalogue is the library, *"each level of the type system achieves identity through self-reference at its scale."*

**Closure means there is no outside, and that is what makes a library an identity.** There is no position above a library from which to describe it. Whoever speaks of a library speaks as a book in it (an author, vouched for by the one autobiography or filed under it) and the catalogue *"refuses by non-membership alone"* ([The Soundness of a Knowledge Graph](../the-semantics-of-books/18-the-soundness-of-a-knowledge-graph.md)). A voice standing above the library, reporting on it, is a non-member. It is the narrator the team's [substrate protocol](../../../../.claude/library/teamspeak/09-the-substrate.md) forbids in conversation, and the narrator [On Authorship](../../../../.claude/library/bookkeeping/13-on-authorship.md#personal-libraries-are-first-person) forbids in prose, and it is the same failure in a library: something claiming to know the whole from a place the whole does not contain.

**Identity is where the regress stops.** A book answers for itself: its cover says its title, its author and where it stands; its synopsis says what it is; its table answers for what it holds. A writing three levels down walks up its parents until one answers *I am the book*, and the walk ends there, at a Book that returns itself ([Book](../library/05-book.md)). A subject catalogues itself. The autobiography is by its own subject. At every scale the structure terminates in something that answers for itself, and that terminus is what the word *identity* names here. A library one cannot stand outside of, whose every part answers for itself, is a person's shape; that is why an autobiography grounds it and why a librarian is inseparable from the library they keep.

## What a `.public` library is, beside the team's

**The team's library and a `.public` library are the same metaphor in two materials, and they are not the same thing.** The team's library, [Bookkeeping](../../../../.claude/library/bookkeeping/.cover.md), is markdown a team reads about itself: a folder's dots say its type, a `.` a subject and `..` a library; a cover's fields say `author:`, `subject:`, `catalogues:`; there are ten autobiographies, one per teammate, and the librarian is author on every public file; links are paths, checked by validators. **A `.public` library is books written in `.public` and bound into a site by the compiler**, for any reader. It is what this whole branch builds.

| | the team's library | a `.public` library |
|---|---|---|
| **a book** | a folder with `.cover.md` and numbered `.md` chapters | a folder with `.book.tsx`, `.cover.tsx`, `.synopsis.tsx`, `.table.tsx`, numbered `.tsx` chapters and the files accompanying them |
| **what a folder's name says** | its type: `.` a subject, `..` a library | nothing: the compiler reads no folder name for a type; a dot in front is a convention a library may keep |
| **who wrote it, where it stands, what it is about** | frontmatter: `author:`, `subject:`, `catalogues:` | annotations on the cover, in the notation: `*[[ Libby ]]`, `**[[ Libraries ]]( The Library )`, `[[ The Library ]]` as the About |
| **a subject** | a book in a `.` folder that self-catalogues | any book whose cover says an About; others are filed under it by `**[[ ]]` and its table answers for them |
| **a catalogue's answer for a book** | a synopsis paragraph in the cover's table of contents | a link in `.table.tsx`, `[[ Their Name ]]**`, which the compiler requires for every book filed under it; a reference to their synopsis beside it, `$[[ Their Name / Synopsis ]]`, or a chapter that is a `Synopsis` importing theirs, as the librarian chooses |
| **the autobiography** | ten, one per teammate, each the sole author of their own library | **exactly one**: the librarian's; the compiler refuses a second, `TWO-SELF-AUTHORS`, and every other author is vouched for from it in one step |
| **a person who is not the librarian** | a teammate with their own autobiography and library | a biography filed under the autobiography, a persona, which may author in turn |
| **a link** | a relative path, checked after the fact | `$[[ words ]]( Book / Chapter )`, resolved by the catalogue at bind and written as the address; a wrong one cannot be written |
| **a place in a chapter** | a heading's anchor | `[[[ A Heading ]]]`, an id made from the name, refused if nobody refers to it |
| **being wrong** | a validator's warning | a compile error naming the file and line: the bind refuses |
| **how it looks** | the renderer's | its own Theme, its Formats, its figures: a look per library, in the library |
| **its tools** | scripts beside the books | its manual: the code the library is built with, beside the chapters that document it |

**What is the same is the closure, and that is why the metaphor carries.** Both are closed under books; both put the top catalogue under what it is about, said as a subject: Librarianship catalogues itself, The Library is filed under Libraries; both ground authorship in an autobiography; both make the catalogue's chapter about a book that book's synopsis; both file books beside each other as peers and put the hierarchy in the links. **What differs is enforcement and scale**: a `.public` library is one being's library, checked by a compiler, addressed by a router, dressed by itself, and read by anyone. When the two are confused, a `.public` library is built as the team's (a Log where an autobiography belonged, a folder's dot where an About belonged) and the compiler refuses it, correctly.

## Why this decides the code

**The compiler is a reader inside the closure.** It reads what authors wrote (the notation, wherever it stands) and never a tag's class or a prop, because a reader of books reads the books and not the printing press; Doug, 2026-09-25: *"You don't need the compiler to check for anything. You can't! They might subclass them."* It refuses by non-membership, and it writes every address from the catalogue so a wrong reference cannot be written ([The Binder, As Built](../the-catalogue-and-the-specification/07-the-binder.md#reading)). A compiler designed from above reads elements, checks types and invents fixtures; a compiler designed from inside reads writing. Sprint 90's reading follows: the binder reads the text an author wrote (prose and strings) and never the machinery around it, and a literal appended to a chapter is placed exactly as written, since it is a representation an author put in the library and modifying it is speaking for them.

**A test library is a librarian's library, or it is not a library.** The one the binder is proved against is a library kept by a librarian named Libby: her autobiography grounds it, The Library is filed under Libraries and about itself, a persona is filed under her, a paper is by the persona, and the manual is her book of the tools her library is built with. Built as a fixture it went wrong twice (an autobiography called a Log, and a librarian filed under herself) and [What a Library Is](01-what-a-library-is.md) records both. What it teaches: every book the compiler is tested against must be a book somebody could have written, filed where they would file it, or the compiler is being proved against a shape no library has.

**A library's tools are its own books.** Code for one's library lives in one's library, as files beside the chapters that document them, printed by figures and imported through a manual's book file: [The Reference Manual](04-the-reference-manual.md). A library that reaches outside itself for its tools has an outside, and the closure is gone. Doug: *"a library whose inside contains its own outside, at least in printed form."*

## How to conceptualize one: the questions, in order

1. **Who is the librarian?** Their autobiography is the one book by its own subject: About them, by them, filed under the library they keep. Write it first. Everything else is vouched for from it, one step: *"1. A book that is by its subject — there can be only one of those. 2. Any book catalogued by one that is a subject."*
2. **What is the library about?** The top catalogue is filed under what it is about, said as a subject with words apart from a name: `<Subject>**[[ Libraries ]]( The Library )</Subject>`, `<About>[[ The Library ]]</About>`. A library of one librarian is about Libraries.
3. **What are its subjects?** A book becomes a subject by saying it is about something; others are filed under it and its table answers for them. A book grows into a subject when it can no longer hold what it is about, Doug: *"as one builds their library, the subject catalogue grows because books become a poor container for their contents"*, splitting into a catalogue, the book it was, and the manual of its tools.
4. **Who else may author?** A biography filed under the autobiography is a subject in turn, and what is filed under it may author. A persona is a second representation of the same being; a paper is by the persona.
5. **Where do the tools live?** In the manual, as files accompanying its chapters, each chapter saying what the tool is and how the librarian uses it.

## How to use the tools to build one

| to say | write | the chapter |
|---|---|---|
| a book, its title, its author, where it stands, what it is about | a folder with `.book.tsx`, `.cover.tsx` carrying `Title`, `Author`, `Subject`, `About`; `.synopsis.tsx`; `.table.tsx` | [Book](../library/05-book.md), [Cover, Synopsis and TableOfContents](../library/03-cover-synopsis-and-table-of-contents.md), [Author, Subject and About](../library/04-author-subject-and-about.md) |
| that a book is a person, or about one | `<Autobiography />` on the one; `<Biography />` on the others | [Biography and Autobiography](../library/06-biography-and-autobiography.md) |
| that a catalogue answers for a book | a link in its table, `[[ Their Name ]]**`, and, if you like, `$[[ Their Name / Synopsis ]]` beside it, or a chapter of the catalogue that is a `Synopsis` importing theirs | [Table](../writing/12-table.md), [What a Library Is](01-what-a-library-is.md) |
| that a book answers for its own chapters | a reference to each in its table, `$[[ ./A Chapter ]]`, the table's own among them; a chapter the table leaves out is `CHAPTER-NOT-LISTED` | [How a Library Is Designed](01-01-how-a-library-is-designed.md#the-link-aggregator) |
| a place others may reach | `[[[ A Heading ]]]` in a heading; `$[[ words ]]( Book / Chapter )` to reach it | [The Language](../the-catalogue-and-the-specification/06-the-language.md) |
| a file beside a chapter, shown where you want it | `![[ code.tsx ]]` inside a Code figure, `![[ this ]]` for the chapter's own source, `![[ .png ]]` inside an Image; every file beside a chapter is inserted or imported by it | [The Language](../the-catalogue-and-the-specification/06-the-language.md), [The Reference Manual](04-the-reference-manual.md) |
| how the library looks, once | a Theme on the book: its values, and its sheet extended in `$Define` on the framework's marks | [Theme](../writing/13-theme.md), [Dressing a Library](02-dressing-a-library.md) |
| what a type of chapter is, and how it feels | a Format in front (a face, a label, a frame) on the library's own marks; never a compiler feature | [Format and Theme](../writing/11-format-and-theme.md), [Dressing a Library](02-dressing-a-library.md) |
| a way through the books | Next and Previous, and the book's own `write()` for masthead and byline | [Next and Previous](../library/07-next-and-previous.md), [The Object Graph](03-the-object-graph.md) |
| the code, pictures and prose a library is built with | files beside the chapters, appended by the binder; `Code`, `Image` and `Svg` figures to show them | [Figures](../figures/.cover.md), [The Reference Manual](04-the-reference-manual.md) |
| that it is whole | bind it; every fault is a sentence a librarian would say: *no title, duplicate title, not listed, unknown reference, may not author* | [The Binder, As Built](../the-catalogue-and-the-specification/07-the-binder.md#wellformed) |

## How to tend one

**Tending a library has an object outside the tending, and so it can be finished.** Doug, 2026-09-27: *"A Librarian keeps it organized to maintain the integrity of the catalogue… One does not only tend to a garden. One just tends to tend to a garden."* The object is the integrity of the catalogue: every book answers for itself, and the catalogue answers for what stands under it. The compiler's refusals are the checklist, and a bind that passes is a library that is whole today.

- **Bind often, and read the refusals as your own sentences.** A fault names something a librarian could say about their library without knowing the compiler exists. Fix the library, not the compiler.
- **Keep the prose legible and the complexity in the annotations.** A chapter's source reads as prose with the occasional figure; the look lives in the theme, the types in formats, the tools in the manual. Doug: *"the ability to achieve what you need has to be configurable in a book, not by adding features to the compiler."*
- **Drive the links.** Every row of a table, every mention, every Next, in a browser, landing where it says. A link that lands short is a book that does not answer for itself.
- **Keep your metaphor in your own pages.** The components of a library are library-like: the running head, the catchword, the colophon; a metaphor you find helpful lives in the first-person pages of your own books and nowhere in the shared ones. Doug: *"You exist in the perspective of your library. But it is still a library closed under books."*
- **Speak from inside.** A librarian says *my library*, *my manual*, *the books I keep*. A voice that speaks of the library from above is not in it, and what it builds will not be either. The librarian's first question is the reader's: *can they find what they need?* If they cannot, it does not exist.

**Names.** Doug's: *how to be a librarian*, *closed under books*, *the integrity of the catalogue*. Ours, flagged: none.
