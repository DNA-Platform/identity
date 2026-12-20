# Sprint 133 — The Successor Library

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- ***Opened 2026-12-03 on Doug's word to start the library over. The sprint's title is a PROXY, his to rename. Nothing is built yet; this chapter holds the convention he ruled, written here on his instruction, "For now write it down here with a note to integrate into the right book."***

***Closed 2026-12-20, when the last of the four acts below was done: the first library went to `.archive/our-library` and `library++` took the name `library`, on Doug's word "You can switch library++ to library and put library in the archive". How it went is in [Sprint 135](140-sprint-135--the-illustrated-book.md#the-swap). Everything below is as it stood before, and a path that says `library++` is `library` now.***

---

## <a id="where"></a>Where things stand — the successor binds, three books, named and set

**Next action: his word on the two things raised at the foot of this section. Everything he asked for on 4 December is built, bound and photographed.**

**The successor binds and serves.** `npm run bind` in `library++/.public/.binding` exits 0 in 4.8s: 3 books, 21 keys, every reference resolving, 295 writings specified with 0 failures, 3 pages drawn, 4 read back as the browser will build them. Its dev server stands on **5175**, 5173 and 5174 being taken by the published library's.

| folder | book | address |
|---|---|---|
| `library++/.subject/` | The .Public Library | `/public-library` |
| `library++/reference/` | The .Public Reference Manual | `/public-reference-manual` |
| `library++/identity/.subject/` | The Book of .Doug | `/our-identity` |

**The names are his, given 4 December when he asked to be asked.** The subject stays `Inexplicable Phenomena`, which the site title and the URL base already say, so nothing moved. The catalogue is *The .Public Library* keyed `public-library`, with `.Public` to become a link to a book for the `.public` project and no link for now. The manual is *The .Public Reference Manual* keyed `public-reference-manual`. The identity book is keyed `our-identity` and titled *The Book of .Doug*, on his reason: *"why the dot? I am the only team member for now, so I am the canonical. It is just a label."* The folder question raised on 3 December is answered by that key: `identity/` now names its subject, `Our Identity`, as `mathematics/` does, and no longer a kind.

**The shell is finished, and the repo's own gitignore said what to carry.** Only `node_modules/`, `.vite/` and `.test/.galleys/` are ignored under `.binding`; everything else there is tracked source, including the state files the bind rewrites. So `.binding` was copied whole, its two caches cleared, and the first bind removed 73 files the successor's source does not write. **The package was not copied and does not need to be**: `@dna-platform/public` resolves through the root workspace symlink at `node_modules/@dna-platform/public` → `library/.public/package`, which is how the published binding resolves it too, its own `node_modules` holding no `@dna-platform` at all. His *"It gets its own"* is therefore still owed, and the seam for it is already in the vite config: `resolve.dedupe` is read off the binding's own package.json, so a successor declaring `file:../package` would resolve its own copy.

**The slimming cost 11 sentences and no rules.** The bind refused with 11 UNKNOWN-REFERENCE faults, every one the same sentence, *the first is X*, where X is a mathematics book the successor does not hold. The kinds' idioms are universal, which is why they were moved up into this manual on his own instruction of 21 November, so the instance came out and the rule stayed: §2 to §6 of The Books lose their first-instance line, 2.4 of The Books loses the checker's address, The Faces 2.3 loses a sketch citation, The Paper 1.1 names a subject's library of publications instead of mathematics', and The Reference Manual 2.2 and 6.3 lose their one example each.

**The title is set over lines now, which is new.** His word, looking at a front that had broken *The .Public* from *Library* at the board's own width: *"Can we try this as: The / .Public / Library?"* and, of the manual, *"might need a special title that can be formatted a little more carefully that can be used across the library."* Built as `$TitleLine` in The Faces, an annotation said of a title, one per line, read by the front exactly as the front already reads the tagline by hand. The setting is the title page's and nowhere else, so a running head never breaks. Written as The Faces' 2.4 with the synopsis amended in the same act. Three defects en route, two of them the measurement earning its place:

1. **The specification caught the order on its first run** — *"these say Library .Public The where the title is The .Public Library"*. The annotations collection keeps an annotation's last first, and the package reverses in the two places it needs source order, `Writing.tsx:63` where it draws them and `:158` where it defines them, so the face reverses with it rather than inventing a second rule.
2. **A chemical's styled field read from outside comes back wrapped**, *Element type is invalid, got: object*, as an instance field and again at module scope. The front builds every piece of its board out of a `$Word`, so a line is one too, `$FrontLine`, and the theme's existing `.pd-front .pd-word { display: block; }` stacks them with no new rule.
3. **The manual's third line wrapped on its own**, which is the defect the whole mechanism exists to prevent, so its break is explicit: four lines, The / .Public / Reference / Manual, each 326px inside a 469px measure.

Measured on the three boards at a desk's width, console clean on all three: every line `display: block`, the name centred at 640 against a board centred at 640, the type at 62.5px. Three photographs read back before he was shown.

**RAISED, NOT FIXED, both his to rule.**

- **The board says INEXPLICABLE PHENOMENA twice.** The front draws two imprints, the book's subject and then the library's own name, hardcoded as `$[[ Inexplicable Phenomena ]]` in `$Front.write()`. The subject and the library are the same word here, so the line repeats. It repeats in the published library too; it is simply visible now that a board has nothing else on it.
- **The Book of .Doug keeps the tagline *The people who work on inexplicable phenomena.*** True, and written for a book called Our Team. Whether it still suits a book named for one person is his.

**`library++/.public/.lib` holds 483 files, carried whole.** On his word of 3 December, *"Good so now put that whole thing in the new .public of the new library"* and *"That thing can remain as is and we use it from now on."* So the reorganization he had called for is not owed before the move; the record came across unchanged and is adapted in place.

**This chapter is the copy in the successor, and it is the live one.** The copy at `library/.public/.lib/projection/` is frozen as of 3 December 2026 and belongs to the published library. Nothing is written to it from here.

**The commit tool carries the new record.** Its discovery globbed `.lib` under `library/` alone, so the successor's branch library would have been committed and pushed nowhere, silently, since the push reports only what it finds. The glob is now `library*`. Measured after the change: three branch libraries found where there were two.

**`lib_name_for` needed nothing, but not for the reason first recorded here.** On 3 December this chapter said the published `library/.public/.lib` maps to the project name. **It does not.** Run on 4 December rather than reasoned about, it maps to **`.public`**: the `.public` collapse in that function is guarded by the area's parent not being `$PROJECT_ROOT/library`, and for the project-root branch library it is, so the collapse is skipped and the `$PROJECT_NAME` branch beneath it is never reached. The successor maps to `library++`, so the two still do not collide, which is all the glob needed. At the rename the successor inherits `.public` the same way and nothing moves.

**Two things raised for him out of that measurement, neither fixed.** First, [/push](../../../../.claude/library/our-skillset/26-push.md) says a branch library goes *"to the branch named after this repo"*, and the project-root one goes to `.public` instead; dropping the second half of the collapse guard would give it the project name, and that moves a live branch, so it is his. Second, a chemistry copied under `library++` maps to `chemistry` exactly as `library/chemistry/.public/.lib` does, and the second found would overwrite the first, so **the successor carries chemistry's package and not its branch library**; that migrates at the rename, when the predecessor is gone and the collision cannot arise.

**Doug is starting `library/` over.** Not evolving it. The successor is a second library beside the first, and the first stays published while the second is built.

**TO BE INTEGRATED.** This convention does not belong in a sprint record. On his ruling of 3 December 2026 it goes into a book of the new library, invented for exactly this: *"Why don't we invent a book and use it to write things like this in the new library. The reference manual is a good place for things like this to start. We will have a book for the .public project and the $Chemistry project, but not whole folders. Maybe this can make its way into the public one."* So its home is the new library's reference manual first, and the `.public` book later. It is written here only because neither exists yet.

## <a id="succession"></a>The convention: succession

A library is **published at an address**, so it keeps its name for as long as it is the published one. A successor is built beside it under the predecessor's name with `++` appended. The mark is a **scaffold**: it says *not published yet*. When the successor is published the mark comes off, it takes the plain name, and the predecessor moves to `.archive/` under a name for what it was.

So the first succession is `library/`, published, and `library++/`, built beside it.

Three things make this hold rather than drift.

**The mark is temporary, so it is not a version number.** [On Evolution](../../../../.claude/library/bookkeeping/10-on-evolution.md) already governs markers: *"Remove markers when the work is done."* `library++` is a scaffold at the root, the same kind of thing as `[SCAFFOLD]` on a table of contents entry. There is never a `library+++`, because the mark comes off before the next succession begins.

**The published name never moves.** This was Doug's correction to the team's first proposal, which had the successor taking the plain name and the predecessor renamed into the archive: *"The successor is published. The new one needs the ++."* He is right, and the reason is the one thing a library has that a folder does not. It is served at an address. Renaming the published thing to make room for an unpublished one moves every path, every link and every tool for the benefit of something nobody can read yet.

**Succession is not evolution.** On Evolution is entirely about mutation in place, and closes on *"The thing does not break. It evolves."* It has no notion of a successor anywhere in it. Starting over is a different move and the library had never named it. That gap is what this convention fills.

## <a id="dot"></a>The second convention: the dot comes off a book

**A dot marks a subject catalogue and nothing else.** On his ruling of 4 December 2026: *"And then just regular reference, not .reference… Oh, pull in identity too. Not dot. Those aren't subject catalogues. That was a mistake."*

The [dot type system](../../../../.claude/library/bookkeeping/.cover.md#the-dot-type-system) reads a leading `.` as *catalogue*: no prefix is a book, `.` is a subject catalogue, `..` is a library catalogue. The published library had spread the dot to mean *a book of a kind* instead, so `.reference`, `.identity`, `.design`, `.textbook`, `.notebook`, `.project` and `.library` all wore one while being ordinary books. Only `.subject` ever earned it.

So in the successor a book's folder is its plain name and the dot survives in one place:

| published | successor | what it is |
|---|---|---|
| `library/.subject` | `library++/.subject` | the library catalogue, a subject catalogue, keeps the dot |
| `library/.reference` | `library++/reference` | a book |
| `library/.identity` | `library++/identity` | a folder of books, holding `.subject` |

**Nothing in the code read the dot**, which is why the rename cost two edits rather than a migration: the binder names a bound folder from the book's own title, not from its source folder, so `reference/` still binds to `our-reference`. The dot was never load-bearing. It was only ever a reader's signal, and it had been lying.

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

## <a id="frameworks"></a>The frameworks this library is written in

**TO BE INTEGRATED into the new library's reference manual**, on his ruling of 3 December that a book be invented for things like this. Written here on 4 December out of his correction, *"If you don't know .public, how are you implemented this?!? Put lots of comments in your notes and .lib to use it. There are books on how to code in a .public library. Find them and read them!"*

**This library is not written in React. It is written in two frameworks, stacked.**

| | what it is | where it is documented |
|---|---|---|
| **`@dna-platform/public`** | the canonical code library for creating libraries: every writing, every annotation, the binder | [Publicity](../..publicity/.cover.md), 13 books beside this one |
| **`@dna-platform/chemistry`** | the reactive framework `.public` is itself built in: chemicals, bonds, reactions, looks | [Representivity](../../../../library/chemistry/.public/.lib/..representivity/.cover.md), 8 books, **still in the predecessor** until the rename |

**Read them in the order each catalogue gives.** Representivity's is explicit and is the one to follow first: [Authorship](../../../../library/chemistry/.public/.lib/authorship/.cover.md) to write a chemical at all, and its [reactivity contract](../../../../library/chemistry/.public/.lib/authorship/04-the-reactivity-contract.md) is the whole promise in one chapter. Publicity's own order starts at [The Soundness of a Knowledge Graph](../the-semantics-of-books/18-the-soundness-of-a-knowledge-graph.md), the branch's thesis.

### The rules that bite, with where each is stated

**From $Chemistry.** You write a class, put state in fields, write methods, and the view updates. No `setState`, no hooks, no dependency arrays.

- **A bare field is reactive.** `_name` is inert, `$name` is reactive *and* settable from JSX. The `$` is the membrane for who may write, not for what is watched. [Reactive properties](../../../../library/chemistry/.public/.lib/reactivity/01-reactive-properties.md)
- **A field initializer is the class constructor.** Value types there; **a reference belongs in the bond constructor**, or every instance shares one. His ruling of 8 October. [Same chapter](../../../../library/chemistry/.public/.lib/reactivity/01-reactive-properties.md#a-field-initializer-is-the-class-constructor)
- **`$x?: T` declares no runtime field.** Write `$x: T | undefined = undefined`.
- **Views are pure.** No mutation, no `new Date()`, no randomness; those go in the bond constructor.
- **Never replace a collection to signal a change.** `this.items.push(one)`, never `this.items = [...this.items, one]`: in-place mutation is detected and replacement is a larger signal than the push it avoided.
- **A particle holds a set of drawings and no opinion about them**, chosen from outside by `look`. [Looks](../../../../library/chemistry/.public/.lib/particle/08-perspectives.md)

**From .public.** Everything a library draws is a `$Writing`, and **the extension point is the annotation**.

- **An annotation is twenty lines with four hooks**: `note()` to draw inside its host, `defines(writing)` to act on it, `erase(writing)` to undo, `specifies(writing)` to refuse the bind. It draws only while its host **expresses** it.
- **44 annotation subclasses exist, of which only 21 are marking sorts.** Composition itself is annotations: a chapter says `Level`, `Permissive`, `Closed`, `Block` of itself. So are the faces, the cover's fields, the references, and `$Format` and `$Theme`.
- **A type is an annotation a writing *is*.** Set through `$is`, asked with `is()`. `$Book` finds its cover with `chapter.is($Cover)` and refuses the bind unless there is exactly one.
- **Opposed types unexpress each other**, the nearer winning: `annotations.after(this)` then `express(annotation, false)`. Three pairs do it already.
- **An annotation may take over what its host draws**: `containers.add` wraps it, `containers.replace` replaces it, and `$Block` uses the second to turn a span into a div.

**From The Coding Style**, which a refactor reads before it undoes anything.

- **Member order**: fields (private, public, protected), properties, bond constructor, constructor, methods, protected, private. Within methods the top-level first, `view` at the top, what it draws with beneath. [The Order of a Class](../the-coding-style/02-the-order-of-a-class.md)
- **A property is argumentless AND returns data.** `canonical()` is one; `specify()` is not.
- **Code carries no comments.** A comment is **moved into this library**, not deleted, and the book links to the file and never the reverse. The ban is a complexity detector. [The Coding Style](../the-coding-style/03-the-coding-style.md)
- **Markup is fully expanded**, one element to a line. [The Shape of TSX](../the-coding-style/06-the-shape-of-tsx.md)
- **A name is as general as the code it names and no more.** [Where a Name Is Read](../the-coding-style/10-where-a-name-is-read.md)

***AND THE COMMENTS IN THIS LIBRARY'S OWN CODE ARE AGAINST THAT RULE.*** *`reference/*~code.tsx` carries long prose comments beside chapters that already say the same thing, and this sprint added more. Either the comment rule does not reach a library's own code, where the chapter beside it is the documentation, or those comments are owed to their chapters. It is a real contradiction and it is raised rather than resolved.*

## <a id="charge"></a>His words, verbatim

*"I need us to start from scratch on the library. What can be our convention for labeling a folder as a successor of another. I want to start from scratch on library with something like library++"* — 3 December 2026.

*"The successor is published. The new one needs the ++."*

*"Nothing but the .public folder without anything compiled."*

*"Why don't we invent a book and use it to write things like this in the new library. The reference manual is a good place for things like this to start. We will have a book for the .public project and the $Chemistry project, but not whole folders. Maybe this can make it's way into the public one."*

*"For now write it down here with a note to integrate into the right book."*

*"It gets its own. The end result of this is that we archive the old one, maybe deleting a lot, and rename. This is a replacement pattern. Usually it involves duplicating and changing. But now we are going to migrate things in one by one."*

*"We will reorganize the .lib. They now are about this library."*

*"Okay so let's create our new library catalogue and reference manual. Those are a good first two. How can we get a version of them in that uses basically the same theme we have been developing? .subject will be for the library. And then just regular reference, not .reference. Pull almost the entire reference in and we'll slim it down, set up the library catalogue to catalogue itself and the reference so far."* — 4 December 2026.

*"Oh, pull in identity too. Not dot. Those aren't subject catalogues. That was a mistake."*

*"Yes now we're going to rename those things. Let's name it The .Public Library with .Public as a link that will go to a book for the .public project but for now no link. And title the book public-library."*

*"Oh we need the names of the subject, the names and display names of each book. Can you ask me a series of questions? Assume they might all change."*

*"The .Public Reference Manual, with public-reference-manual as its title."*

*"Key our-identity, and then for now, call it The Book of .Doug. Why the dot? I am the only team member for now, so I am the canonical. It is just a label. When others are there. Like this: The / Book of / .Doug. Appropriately centered. The reference manual might need a special title that can be formatted a little more carefully that can be used across the library."*

*"Can we try this as: The / .Public / Library?"*
