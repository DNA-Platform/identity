# Sprint 133 — The Successor Library

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- ***Opened 2026-12-03 on Doug's word to start the library over. The sprint's title is a PROXY, his to rename. Nothing is built yet; this chapter holds the convention he ruled, written here on his instruction, "For now write it down here with a note to integrate into the right book."***

---

## <a id="where"></a>Where things stand — opened

**Next action: nothing is created until the manifest of what `.public` carries across has his yes. The convention below is ruled and is the only thing settled.**

**Doug is starting `library/` over.** Not evolving it. The successor is a second library beside the first, and the first stays published while the second is built.

**TO BE INTEGRATED.** This convention does not belong in a sprint record. On his ruling of 3 December 2026 it goes into a book of the new library, invented for exactly this: *"Why don't we invent a book and use it to write things like this in the new library. The reference manual is a good place for things like this to start. We will have a book for the .public project and the $Chemistry project, but not whole folders. Maybe this can make its way into the public one."* So its home is the new library's reference manual first, and the `.public` book later. It is written here only because neither exists yet.

## <a id="succession"></a>The convention: succession

A library is **published at an address**, so it keeps its name for as long as it is the published one. A successor is built beside it under the predecessor's name with `++` appended. The mark is a **scaffold**: it says *not published yet*. When the successor is published the mark comes off, it takes the plain name, and the predecessor moves to `.archive/` under a name for what it was.

So the first succession is `library/`, published, and `library++/`, built beside it.

Three things make this hold rather than drift.

**The mark is temporary, so it is not a version number.** [On Evolution](../../../../.claude/library/bookkeeping/10-on-evolution.md) already governs markers: *"Remove markers when the work is done."* `library++` is a scaffold at the root, the same kind of thing as `[SCAFFOLD]` on a table of contents entry. There is never a `library+++`, because the mark comes off before the next succession begins.

**The published name never moves.** This was Doug's correction to the team's first proposal, which had the successor taking the plain name and the predecessor renamed into the archive: *"The successor is published. The new one needs the ++."* He is right, and the reason is the one thing a library has that a folder does not. It is served at an address. Renaming the published thing to make room for an unpublished one moves every path, every link and every tool for the benefit of something nobody can read yet.

**Succession is not evolution.** On Evolution is entirely about mutation in place, and closes on *"The thing does not break. It evolves."* It has no notion of a successor anywhere in it. Starting over is a different move and the library had never named it. That gap is what this convention fills.

## <a id="replacement"></a>The shape of the move: replacement, migrated one by one

This is not a copy with edits. On his ruling of 3 December: *"The end result of this is that we archive the old one, maybe deleting a lot, and rename. This is a replacement pattern. Usually it involves duplicating and changing. But now we are going to migrate things in one by one."*

So the move has four acts and only the first is bulk.

1. **The shell is duplicated.** `library++/.public/` with the binder and the package, source only, nothing compiled.
2. **Everything else is migrated one at a time**, deliberately, each thing adapted as it arrives rather than carried as it was.
3. **The predecessor is archived, and a lot of it is deleted.** An archive here is not a preservation of the whole; it keeps what is worth keeping.
4. **The successor is renamed.** The mark comes off and it takes the plain name.

## <a id="scope"></a>What the successor starts with

On his ruling: *"Nothing but the .public folder without anything compiled."* So `library++/` holds `.public/` and no books.

Measured 3 December 2026. `library/.public/` holds 29 entries and three are source.

**Carried:** `.binding/`, the binder; `package/`, the package as `src` only, since `dist` and `node_modules` are compiled.

**Not carried:** the nineteen bound book folders, `index.html`, `sheets/` of hashed CSS, and `assets/` of KaTeX fonts placed by the bind.

**The package is its own.** On his ruling it is copied rather than shared, which the replacement pattern above is what makes safe: the two copies are not a fork held open indefinitely but the old one on its way to the archive.

**Two empty folders and four loose files**, found in the same pass and not carried without his word: `library/.public/.reference/` and `library/.public/.subject/` are empty, left behind by the rename of 3 November; and `library/.public/.lib/` holds `ve-compiler.ts`, `ve-transform.ts`, `ve-types.ts` and `ve-vite.ts` loose at its top, against the rule that a tool lives inside the book beside its chapter.

**The branch libraries are reorganized, not carried.** On his ruling: *"We will reorganize the .lib. They now are about this library."* There are two, both inside `library/`: `library/.public/.lib` with 21 books and four loose files, and `library/chemistry/.public/.lib` with 8. They record the library being replaced, so they are adapted to the rewrite rather than copied into it.

The books planned for the successor, on the same ruling: a book for the `.public` project and a book for the `$Chemistry` project, **as books and not as whole folders**, beside the reference manual that holds conventions like this one.

## <a id="tooling"></a>What the tooling does and does not survive

Measured 3 December 2026, before anything was created.

**The binder survives it.** It takes the library as a parameter, `state.library`, and resolves its root from where its own `.binding` sits rather than from a hardcoded path, so `library++/.public/.binding` works unchanged. The workbench finds its library the same way, by walking up from its own file and scanning for a folder with a `serving.ts`.

**The commit tool does not.** [06-on-sync--commit.sh](../../../../.claude/library/..environmentalism/06-on-sync--commit.sh) hardcodes `$PROJECT_ROOT/library` in its branch-library namespace mapping, and discovers branch libraries by globbing `.lib` under `library/`. A `library++/*/.lib` would be committed and pushed nowhere. One line is owed there before the new library holds anything worth keeping.

**`+` is safe in a path** for git, Windows, node and vite. It only bites in a URL, and an unpublished library has none. When the mark comes off at publication, the question never arises.

## <a id="charge"></a>His words, verbatim

*"I need us to start from scratch on the library. What can be our convention for labeling a folder as a successor of another. I want to start from scratch on library with something like library++"* — 3 December 2026.

*"The successor is published. The new one needs the ++."*

*"Nothing but the .public folder without anything compiled."*

*"Why don't we invent a book and use it to write things like this in the new library. The reference manual is a good place for things like this to start. We will have a book for the .public project and the $Chemistry project, but not whole folders. Maybe this can make it's way into the public one."*

*"For now write it down here with a note to integrate into the right book."*

*"It gets its own. The end result of this is that we archive the old one, maybe deleting a lot, and rename. This is a replacement pattern. Usually it involves duplicating and changing. But now we are going to migrate things in one by one."*

*"We will reorganize the .lib. They now are about this library."*
