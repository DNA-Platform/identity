# The Project

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)
- **coauthor:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)

**keywords:** identity · purpose · inexplicable phenomena · library semantics · closed under books · Book abstraction · type hierarchy · his words · my reading · open questions

---

***A description of Inexplicable Phenomena for a teammate who is new to the project: its purpose, the contents of the repository, and the rules for describing it, with Doug's words separated from the team's reading of them.*** Opened 2026-12-28 on his word: *"Do you have a .lib book called Inexplicable Phenomena where you keep track of these things? Do you understand what Inexplicable Phenomena is? Let's start that book and you can write notes there to give identity to this project for your team"*.

This chapter has two kinds of statement. A statement under **His words** is a quotation, copied exactly, with its date. A statement under **My reading** is the team's interpretation, and he has not confirmed it. A teammate who needs a fact that is in neither section asks him.

## His words

On the purpose, and on where the team may describe it (2026-12-18):

- *"hopefully that provides some meaning and it can go in vision. Do NOT sprinkle that around the library. We don't run around saying what we formalize until wr do. We build the library metaphor. The canoncail semantics of SRT is library semantics so that will help use"*
- *"People take the meaning of consciousness very seriously. We must treat it with great care and great formality. But it can be expressed right now in my autobiography because I am painting a self-portait. It is the way I comprehend who I am from my first-person perspective"*

On the definition of a Book (2026-12-28):

- *"The composition, but the cover, table of content, and synopsis is not part of its definition. Those are just types and they are required types. But they are not its definition. A library is composed of books in the way that a book is composed of chapters. That's a start"*

On the design book and its chapter Books (2026-12-28):

- *"That this chapter represents inexplicable phenomena isn't right! You don't even understand. If each chapter is the design of a book, where does the abstract book that is common to all of them get designed? This is a basic point about type hierarchies. It is a lot like a theme but generalized. So this is a chapter that is associated not with a type of book, but with the book abstraction in general."*

On the three regions of a book (2026-12-28):

- *"you read the page, look at the illustrator and navigate with the navigator. Only one of the three represents the page of a book and the chapter is written on pages. You need to be far far more precise"*

On the Reference Manual and the design book (2026-12-28):

- *"UI talk is mostly for the design book right?"*
- *"I suppose all the code lives in the reference manual. You want to document its semantics, it's purpose."*
- *"Isn't the reference manuals table of contents the catalogue? Keep track of classes in the file. No one approved auto-generated."*
- *"What does the type hierarchy say? This is exactly what we should be deciding in the design books. We need to capture the semantics"*

On the Theme (2026-12-28, written quickly, and he asked that it not be copied word for word into the library):

- *"We have one theme that unifies what would normally be considered the light and dark modes of a theme, bridging the aesthetics of a blank page with those of a code editor."*

## My reading

He has not confirmed this section.

Inexplicable Phenomena is Doug's project to give a formal account of conscious experience and of related phenomena in other fields. The library at `library/` publishes that account as it is written. The README of the repository describes the library as "a library of subjectivity".

The formal account uses the vocabulary of a library: Letter, Word, Sentence, Paragraph, Section, Chapter, Book, Subject and Library. For that reason the current work of the team is the library itself: the classes for Books and Chapters, the Annotations that give them types, the layout, and the documentation. The team does not write about consciousness in the library. That account is in one chapter of his autobiography, Vision, and the team's record of it is [Semantic Homeostasis](../the-semantics-of-books/20-semantic-homeostasis.md).

The library is closed under books. Every part of the library, including the code that builds the site, is in a Book. The Reference Manual contains the code that more than one Book uses. The Appendix of a Book contains the code that only that Book uses.

The class hierarchy has two axes, and the documentation follows them:

- **Classes.** `$Book`, `$Chapter`, `$Section` and `$Paragraph` extend `$Composition`, and `$Composition` extends `$Writing`. `$Design` and `$ReferenceManual` extend `$Book`.
- **Types.** A type is an Annotation on a Writing. Cover, Synopsis and Table of Contents are types on a Chapter, and every Book requires them. They are not part of the definition of a Book.

The design book has one chapter for each type of book: Designs, Manuals, Libraries and Biographies. The chapter Books is different. It designs the Book abstraction that every type of book extends, so its design applies to every book in the library.

## The contents of the repository

| Book | Folder | Address |
|---|---|---|
| The .Public Library, the catalogue | `library/.subject` | `/public-library` |
| The .Public Reference Manual | `library/reference` | `/public-reference-manual` |
| .Public Design | `library/design` | `/public-design` |
| The .Public Project | `library/project` | `/public-project` |
| .Doug, the author's book | `library/identity` | `/public-identity` |
| Inexplicable .Publication | `library/.public` | `/public` |
| Inexplicably $Reactive | `library/chemistry` | `/chemistry` |

Two packages are beside their books: `@dna-platform/public` in `library/.public/package`, and `@dna-platform/chemistry` in `library/chemistry/.public/package`. The binder in `library/.public/.binding` compiles the books into the site, which is published at `https://dna-platform.github.io/inexplicable-phenomena/`. The first version of the library is in `.archive/our-library` and is deprecated. [Serving the Library](01-serving-the-library.md) has the ports and the commands.

## Rules for describing the project

1. The account of consciousness is in Vision only. No other chapter of the library states it.
2. The library names no person in its chapters. A chapter does not cite him, a ruling or a sprint.
3. An abstraction of the library has a Title Case name: Book, Chapter, Writing, Annotation, Theme.
4. A relation between abstractions is stated with the standard terms: extends, is composed of, is a type on. The phrase "is a writing" is not used.
5. A Book does not act in a sentence about design. The library can act, and code can act: a class renders, validates, stores and links.
6. Every sentence that a person other than the team reads follows [Plain Writing](15-plain-writing.md).

## Open questions for him

- Is the statement at the start of **My reading** correct? He has seen it once and has not answered it.
- He said that the Book abstraction is "a lot like a theme but generalized". The team does not yet know how far the comparison extends.
- He said that a Library is composed of Books in the way that a Book is composed of Chapters. The chapter Libraries of the design book states that a Subject refers to its Books and does not contain them. One of the two statements needs to change.
