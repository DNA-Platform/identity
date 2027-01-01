# The Index of the Code

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md), [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** index · lookup · table of contents · find a class · find a file · where code is · reference manual · appendix · path · Index · book.index · data model

---

***To find anything in the library, run the lookup with its name. Do this before any text search.***

```
node library/reference/2.4.10-on-indexes~lookup.mjs Focus
```

Any book can contain code and files, and the Table of Contents of each book is the index of its own. The lookup parses those tables directly, with no browser and no bind, and answers in about a quarter of a second. The team keeps no other list.

## The lookup

The argument is a path, as in a file system: a book, a part, a chapter, a file, a class, a member, with ` / ` between them. The last name is enough when it occurs once. Several paths can be given in one command.

| To see | Run the lookup with |
| --- | --- |
| The books | nothing |
| The parts, chapters and classes of a book | `reference` |
| The files of a chapter, and what each declares | `"On Interactions"` |
| A class: its members with their lines, and every class it extends | `Focus` |
| The code of one member | `Focus.point` |
| A function, or a member whose class is not known | `appendixOf`, `focusAt` |
| A class of the package or of $Chemistry | `Composition` |
| One of two things with the same name | `"On Manuals / On Indexes / Index"` |

A word at the end selects another view:

- `source` prints the whole code.
- `files` prints only the paths of the files.
- `documentation` prints the promises of the class and the text of its chapter and specification.
- `uses` prints the lines where the name occurs. It is a text search, so a common word gives lines that are not uses.

Read a file only after the lookup, and only the lines that it gives. `$Book` is 774 lines, and most of its members are under ten.

## Where code is

| Place | What is there |
| --- | --- |
| [The Reference Manual](../../../reference/.table.tsx), `library/reference` | Most abstractions: everything that more than one book uses, or that the next book of a type would use or subclass. |
| The Appendix of a book, `o1.*` in its folder | What only that book uses, mostly the tests of its own chapters. |
| The chapters of a book | A class that belongs to the subject of that chapter. Public Identity has one, `Signature`. |
| The package, `library/.public/package/src` | What any library needs. A change there needs Doug's yes. |
| The scripts of the binder, `library/.public/.binding/scripts` | Programs that a person runs from a terminal to serve, bind or test the library. |

[Where Code Stands](../the-coding-style/11-where-code-stands.md) has the test that decides the place of new code.

## How the index is written

After the entry of a chapter, a paragraph with the type `Index` has one word for each file beside the chapter and one for each class that the chapter defines. Each word is a link to the chapter:

```tsx
<Paragraph>
    <Index />
    <Word>
        <Content>$[[ code.tsx ]]( ./On Interactions )</Content>
    </Word>
    <Word>
        <Content>$[[ Focus ]]( ./On Interactions )</Content>
    </Word>
</Paragraph>
```

- `Index` is a type of `Parenthetical`, so no page draws the paragraph.
- A name with a dot is a file. The chapter and the name give its path: On Interactions and `code.tsx` give `1.8-on-interactions~code.tsx`.
- A class is in the index when a `~code.tsx` or `~theme.tsx` file declares it. Its specification and the classes of an example are not.
- Add a file or a class to the index in the same step in which you write it. The unit tests of On Indexes compare the contents of every book with its folder: every link gives a file that exists, every file beside a chapter is there, every class is there, and a name is defined in one chapter of its book.

## The index in the model of a book

The Table of Contents is the schema of a book, and its annotations add to the data model. `Index` is one of them. `$Book` has `index`, which gives each name the chapter that defines it, read from the links in the contents. A chapter reaches it through its book, with a cast, because `chapter.book` has the type of the package. So a chapter, a figure or the Navigator can use it and keeps no list of its own, and the lookup reads the same table from its file. `Index`, the lookup and the two modules that read the tables and the code are in [On Indexes](../../../reference/2.4.10-on-indexes.tsx).

Doug gave the principle on 5 October 2026, when the binder began to require a link to every chapter: the table *"can present them, but it could also expose them to be consumed by the rest of the system"*. On 1 January 2027 he applied it to code: *"ideally, the index is written in the book and becomes part of the data model of the book that all other chapters use. That was the point of having the binder enforce structure in the table of contents"*, and *"Whatever is in the table, the tool should be able to convert into real file paths, and resources should be in there too"*.

## Published practice

- [Aider's repository map](https://aider.chat/docs/repomap.html) gives a model the most important classes and functions of a whole repository with their signatures, in about 1,000 tokens by default, and the model uses the map to choose which files to read. The lookup does the same from a map that the library already has.
- [Sweep](https://blog.sweep.dev/posts/read-file) reports that an agent does not choose an outline tool by itself. That is why the rule is the first line of this chapter and a note in the team's memory.
- [Code intelligence plugins for Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence.md) connect it to a language server. For TypeScript that gives the exact uses of a symbol, and the type errors of an edit right after the edit. It needs a program and a plugin on Doug's computer, so it waits for his yes.

## What is not done

- **The binder does not take the names of an index as names of the library.** [The Table of Contents as Data](24-the-table-of-contents-as-data.md#names-of-one-book-used-in-another) has the reason. It does compare the files of an index with the folder: [the check of an index](24-the-table-of-contents-as-data.md#the-check-of-an-index).
- **One copy is left.** `reference/2.3.4-on-code-abstractions~glossary.tsx`, 43,024 bytes, has the chapter of every class and is written by the capture script. `book.index` does not replace it yet, because the list also has the classes of the package and a sentence about each class, and figures in other books use it.
- **The Navigator reads its files from the chapters and not from the index.** What a reader sees would be the same.
