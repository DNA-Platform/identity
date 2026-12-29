# On Libraries

- **specification:** Library
- **author:** [Libby](../..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

---

A library catalogue is the [subject catalogue](07-on-subjects.md) for a whole library. It is two levels of specialization above a regular [book](01-on-books.md), and the `..` prefix marks it. In the [type system](.cover.md#the-dot-type-system), the library catalogue is the most specialized type: it catalogues subjects and essential [specifications](11-on-specifications.md), and it has an entry for itself, because it is one of the books of the library.

## The `..` prefix

Two dots mean two levels of specialization. A book (no prefix) holds content. A subject (`.` prefix) catalogues books. A library (`..` prefix) catalogues subjects. The dots are inheritance markers: each level adds behavior while preserving everything below it. A library IS a subject IS a book — it has a [cover](03-on-covers.md), [chapters](02-on-chapters.md), and a table of contents like any book.

## What a library catalogue catalogues

**Subjects.** Each subject gets a paragraph description in the library's TOC — what the subject covers, what you'll learn, when to go deeper. Each paragraph contains [links](06-on-links.md) into specific chapters of books within that subject — shortcuts that let a reader skip layers. See [On Synopsis](09-on-synopsis.md).

**Essential specifications.** Every subject depends on terms defined in [specification](11-on-specifications.md) books. The library catalogue identifies these. Knowledge depends on Bookkeeping (how books work). Collaboration depends on Teamspeak (how the team communicates). These are not just books in the subject — they are the books WITHOUT WHICH the subject's other books cannot be properly formed.

**Itself.** Like all catalogues, the library self-catalogues. [Librarianship](../..librarianship/.cover.md) has an entry for itself in its own TOC: "You are reading it. Self-cataloguing. The library knowing itself." The self-reference is identity at the highest scale.

## One per scope

In principle, one library catalogue per scope. The library root has [Librarianship](../..librarianship/.cover.md). A teammate's personal library has their personal library catalogue (`..everything-that-has-a-shape/`, `..the-garden-tends-itself/`).

The public library exception: [Teamsmanship](../..teamsmanship/.cover.md) uses the `..` prefix at the library root because it contains personal libraries inside its `..team/` folder. Those personal libraries have their own `..`-prefixed catalogues. This means the library root has multiple `..` directories — Librarianship and Teamsmanship. This is valid because Teamsmanship's scope is broader than a typical subject catalogue: it catalogues not just books but entire teammate libraries within it.

## The library knowing itself

The library catalogue is the book [Librarianship](../..librarianship/.cover.md), and its subject is Knowledge. The two [names](04-on-names.md) are for two different things: Knowledge is what the library contains, and Librarianship is the practice of tending it. The catalogue has an entry for every subject and every book in the library, and Librarianship is one of those books.

The same relation is at every level of the [type system](.cover.md#the-dot-type-system). An autobiography represents its teammate: the teammate writes it, and the teammate's name on any page links to it. A subject catalogue represents its subject: it has an entry for each book of the subject, and the `subject:` field of each book links to it. The library catalogue represents the library: it has an entry for everything in the library, itself included. In each case a book describes something, and a reference to that thing is a link to the book. The book is not the thing that it describes.

Every library supports the identity of one thing: a being, a team or a concept (Doug, 2026-12-29). A teammate's personal library supports the teammate, and the team library supports the team. The autobiography or the catalogue represents that thing, and the other books of the library are what the being or the team thinks with. The definition of a teammate has the case of a personal library, in [What a Teammate Is](../..teamsmanship/01-what-an-agent-is.md#self-referential-identity).

## Field guide chapters

A library catalogue typically has more chapters than a subject catalogue because it carries foundational content that belongs to the library as a whole, not to any specific subject. [Librarianship](../..librarianship/.cover.md) has field guide chapters on the [flat structure](../..librarianship/11-the-flat-structure.md), [authorship](../..librarianship/05-authorship-and-autobiography.md), [perspective](../..librarianship/12-the-perspective-practice.md), and other cross-cutting concerns. These chapters stay in the library catalogue because they apply everywhere — they are the library's conventions, not one subject's.

When a field guide chapter grows substantial enough to be its own book, it graduates: the chapter becomes a synopsis-and-link, and the content moves to a standalone book at the library root with `subject: "[Knowledge](../..librarianship/.cover.md)"`. The library catalogue becomes leaner and more navigational. The books become richer and more independent. See [On Evolution](10-on-evolution.md).

<!-- citations -->
[books]: 01-on-books.md
[covers]: 03-on-covers.md
[chapters]: 02-on-chapters.md
[names]: 04-on-names.md
[links]: 06-on-links.md
[subjects]: 07-on-subjects.md
[synopsis]: 09-on-synopsis.md
[growth]: 10-on-evolution.md
[specifications]: 11-on-specifications.md
[type system]: .cover.md#the-dot-type-system
[librarianship]: ../..librarianship/.cover.md
[teamsmanship]: ../..teamsmanship/.cover.md
