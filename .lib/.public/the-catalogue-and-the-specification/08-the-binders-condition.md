# The Binder's Condition

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md), [Queenie](../../../../.claude/library/..teamsmanship/..team/queenie/queenie-and-the-specification/.cover.md)
- ***The chapter name is a PROXY, on the model of [The Condition Report](../the-condition-report/01-how-to-read-this.md), which does this for `src`. Doug's to rename.***

---

***The register of cleanup for [`library/.public/package/.binding`](../../package/.binding/binding.ts).*** **Doug, 2026-09-19: "Whatever you discover, organize into a way of tracking cleanup, so we can do it again, or do it incrementally as you work."** *So every wart found in the binder is an entry here, with a disposition, and a cleanup, [the skill](../../../../.claude/library/our-skillset/35-cleanup.md), starts from this register and ends by editing it. An entry is added the moment a wart is seen, whether or not it is fixed then; an identifier is never reused.*

**The dispositions are [the condition report's](../the-condition-report/06-the-cleaning.md#dispositions):** *TREAT · MONITOR · LEAVE · REFER · DESIGN OWED.* ***And the register is the binder's, not `src`'s:*** *the register is [plain, longer names; a phase is a file; a rule returns a fault](07-the-binder.md).*

## <a id="b1"></a>B1: Sketch comments at the top of finished files, **TREATED 2026-09-19**

*Nine files carried their own history: why `resolve` runs before `specify`, what the scanner did with `\0`, what Fast Refresh declined.* **Moved to [The Binder, As Built](07-the-binder.md); each file keeps the rule at the point of use.** *The book links to the file, never the reverse.*

## <a id="b2"></a>B2: `catalogue.ts`: a comment with no code under it, and two paragraphs written twice, **TREATED 2026-09-19**

## <a id="b3"></a>B3: `resolution()` took a `Graph` it read two fields of, **TREATED 2026-09-19**

*The catalogue built a fake graph to satisfy it. It takes `{ folder, name }[]`; `resolution/names.ts` retired.*

## <a id="b4"></a>B4: `binding.ts` named `integrity`, deleted with the old notation, **TREATED 2026-09-19**

## <a id="b5"></a>B5: `language.ts` promised membership-first resolution and nothing called `whole()`, **REFER**

*The comment now says so. Whether a resolver tries the whole name before splitting on `/`, refusing a name where both readings resolve, is a design; [the escape](06-the-language.md) is how a slash is kept today.* ***Doug's ruling.***

## <a id="b6"></a>B6: Two suites repeating each other's setup, **TREATED 2026-09-19**

*`bound()` and `read()` in `staging.ts`.*

## <a id="b7"></a>B7: The test library read with the host's `.pubconfig`, **TREATED 2026-09-19**

*Found by running the suite inside `.me`'s copy: the host named a root the test library does not have. It carries its own settings now.*

## <a id="b8"></a>B8: A startup timed by a loop that never matched, **TREATED 2026-09-19**, and it was not the binder's

*Reported as 123, 276, then 408 seconds; was the probe's own limit each time. [Solutions 87](../solutions/87-the-start-that-was-timed-by-a-loop-that-never-matched.md).* **The binder's dev server starts in seconds.**

## <a id="b9"></a>B9: Processes our work leaves running, **TREATED 2026-09-19**, as a tool

*Twenty-seven node processes and nine esbuild services from four days of sessions.* **[The sweep](../../../../.claude/library/..environmentalism/11-on-strays.md) is in the team library because the strays come from more than the binder.**

## <a id="b10"></a>B10: `retaking` and `retakes`, **MONITOR**

*The inventory and the plugin that keeps it, one letter apart. Plain enough for a compiler; a proxy, flagged, and renamed when Doug names it.*

## <a id="b11"></a>B11: `bookMention` should be `book` in `.me`'s tables, **REFER**

*Doug: "Book = $(book)." His prose, on his say.*

## <a id="b12"></a>B12: The `statSync` in the parse cache, **MONITOR**

*287ms of a 449ms warm structure at a thousand books is the cache asking the disk what the watcher already knows. Waits for the reverse index, which decides what a change invalidates.*

## <a id="b13"></a>B13: `specification/reading.ts` and `catalogue/reading.ts`, two readers of one library, **MONITOR**

*The evaluation half still serves the specify phase; it is the design's remaining reader of a RUNNING book. Waits for the `.public` rewrite.*

## <a id="b14"></a>B14: Things registered on the shared class, **DESIGN OWED**, the substrate's

*One process per page in the render because a book registers its theme on the shared class. Doug: "Each book can have its own class with things registered to it." Dispatchable.*

## <a id="b15"></a>B15: An unprinted title leaves no anchor, **TREATED 2026-09-20**, by the chapter

*The chapter's element wears its own name as its id (`$Chapter.id`), printed title or not, so a reference to a synopsis lands on it; the compiler writes the fragment for every chapter and never asks whether a title prints ([B31](#b31)).*

## <a id="b16"></a>B16: Four spellings of "a link", **TREATED 2026-09-20**, and one hand too many

*The encyclopedia theme said `.pd-ref` in eight rules and `a.pd-meaning, a.pd-ref, a.pd-reference` in four; the base theme `.pd-meaning, .pd-ref`; the toolbar format `.pd-ref, .pd-catalogue`; Doug's sheet `.pd-ref`. A mention's anchor wore none of them, and the contents rows and the tabs lost their rules the day a mention stopped being its own anchor ([ac48a33](../projection/83-sprint-77--the-binder-rebuilt.md)).* **Every anchor the framework draws wears `pd-meaning`, and every sheet says that one word.** *Still MONITOR: `Writing.view`, `Catalogue.print` and `Ref.view` each append the class by hand, one class, three hands.*

## <a id="b17"></a>B17: Addresses made at runtime in `.public`, **TREATED 2026-09-20**

*The shelf, `address()`, `standing()`, `itself` and `leads()` across `$Catalogue`, `$$Book`, `$Subject`, `$Author`, `$Canonical` and `$Participant`.* **Doug: "There should not be anymore dynamic link generation", "Then it is not a validated library. Remove the feature from `.public`."** *The transform writes `[words](url)` into every mention, `[words]()` for the page it stands on, and `pd-this` is the framework's reading of that.*

## <a id="b18"></a>B18: `Ref.url()` derives `#key` from a bare key, **REFER**

*The paper's citations: `[Cook 1971](cook)` becomes `#cook` at draw time. A link made at runtime, on the frozen `.latex`; Doug's ruling whether the binder validates folds.*

## <a id="b19"></a>B19: The frozen bindings' `routes.ts` call `$$Book.shelve`, **LEAVE**

*`.wiki` and `.latex` carry a generated `routes.ts` that names a member the package no longer has. Frozen; a rebuild regenerates the file without it.*

## <a id="b20"></a>B20: `specification/reading.ts` answers addresses, **TREATED 2026-09-20**, B13 amended

*It read a mention's `name`, which is now the compiler's. It reads where a mention leads. Still a reader of a running book.*

## <a id="b21"></a>B21: A synopsis chapter shares its id with a section of the same name, **TREATED 2026-09-20**, and it was the design

*Doug's "The books", "The projects", "The tools" and "The conversations" each hold a section per book, headed by the book's name, with its synopsis printed; a chapter titled by the book's name took the same id, and the row's link landed on the first, and the proof passed it, because a `Set` had swallowed the second id. Doug: "It concerns me that navigation worked."* **The synopsis lives in the book, "In the book. It has a `.synopsis` file literally", titled `Synopsis` by declaration ("Don't make that automatic"), and a catalogue's row names it beside the box: `<Chapter>[[ X ]]( X / Synopsis )</Chapter>&nbsp;<Book>[[ ]]( X )**</Book>`.** *The five synopsis chapters the catalogues carried are gone, `asChapter` reads a chapter mention as written when it names a book, `wellformed` asks the row for the listed book's own synopsis, and `proof` counts ids.*

## <a id="b22"></a>B22: The parse eats a non-breaking space, **REFER**, `src`

*`&nbsp;` between the box and the name came out an ordinary space: `parser.text` splits on `\s`, which JavaScript takes to include U+00A0. The gap is the sheet's until the parse keeps it.*

## <a id="b23"></a>B23: Two lists of mention tags, **MONITOR**

*`mentioning` in `structure.ts` says which tags make an edge of the graph; `mentions` in `reading.ts` says which tags read a link. Two questions, one vocabulary; unify when the reader owns both.*

## <a id="b24"></a>B24: The book module's symbols carry the chapter's number, **TREATED 2026-09-20**

*`3-semantic-reference-theory.tsx` and `5-semantic-reference-theory.tsx` both became `SemanticReferenceTheory`. Nobody reads the symbols.*

## <a id="b25"></a>B25: `reflection.knows`, **REFER**

*Doug: "Terrible name… no object knows anything." And: "Leave it for now."*

## <a id="b26"></a>B26: Doug's chapters on the sheet and the masthead may now lie, **TREATED 2026-09-20**, ghostwritten

*`2-the-sheet.tsx` (the plate in its infobox, the mark as two links, the rail's rows as name and square), `3-the-masthead.tsx` (the menu is the table, the tabs are mentions) and `5-the-plate.tsx` (the logo leads to the plate), in his voice: Doug: "You ghostwrite in my voice. You always did right?"*

## <a id="b27"></a>B27: Two synopsis rules say one sentence, **MONITOR**

*`wellformed.ts` asks for the chapter that is a book's synopsis once for a canonical listing and once for a topical one. One rule, once the listing carries its relation.*

## <a id="b28"></a>B28: A class that draws its own element drops the base's link and format, **MONITOR**, `src`

*`$Image` must draw an `img`, and `$Illustration` its `figure`; both override `view()` and neither goes through `$Writing.view`, where a writing's id, its link (`pd-meaning`, `href`) and its worn format are given. The figure carries the id now (2026-09-20, for the plate a mention allocates); a figure given a `Reference` is still not a link, and a format worn by an image is not drawn. The seam wants the base to hand `drawn` to a class rather than each class repeating it.*

## <a id="b29"></a>B29: Two synopsis rules, and the anchor's `named` under the chapter's rule, **MONITOR**

*The rule that refuses two chapters called one thing now refuses an anchor under a chapter's name, once per naming; two faults for one collision. And `anchor` is a proxy for what the language calls a mention.*

## <a id="b30"></a>B30: A theme's `box_padding` renders as `0px`, **REFER**, chemistry or `src`

*`$EncyclopediaTheme` declares `box_padding = '0.2em'` beside `box_margin` under `.pd-infobox.pd-aside`; the page's rule list shows the margin landing and the padding as `0px`, whatever value is written. The infobox format's own `padding` is overridden too. Measured 2026-09-20 with `look rules`. The Turing box has `0.2em`; ours has its rows' padding and none of its own.*

## <a id="b31"></a>B31: The compiler read `print={false}` off a tag, **TREATED 2026-09-20**, by ruling

*`Element.prints`, `Spot.prints` and `prints()` addressed an unprinted chapter as its book's page. Doug: "if you are parsing like that, you have broken polymorphism. What happens when we want a subclass of title? The compiler just cares that things are in the right file for now. Otherwise we'd need serious static analysis to integrate it, and that is not about to happen." All three are gone; every chapter is addressed by its fragment; the transform compiles a mention element printed or not, so the 84 `<Participant print={false}>Doug</Participant>` in the conversations are written `[Doug](My Library Log)`.*

## <a id="b32"></a>B32: Every heading was an address, **TREATED 2026-09-20**, in `src` on Doug's yes

*`$Heading.view` slugged its own words into an id, so the chrome's name doubled on every page, "Cautions" wore one id seven times and a transcript heading nine, and the counting proof found 29 doubled ids on six pages. One seam now: `$Writing.id` is the fold's key, `$Chapter` overrides it with its name, and `$Heading`, `$Illustration`, `$Entry` and `$Date` draw `this.id`, five hands to one ([B16](#b16)'s pattern). A heading a table refers to is allocated `[[[ X ]]]` and spent `$[ ./X ]`: twelve in Doug's library, and sixteen rows that wrote `#fragment` by hand write none.*

## <a id="b33"></a>B33: A name nobody spends, and a resource nobody read, **TREATED 2026-09-20**

*Doug: "it should also refuse when nothing references a mention in the whole library. It is unnecessary in that case and we want a compact library." `UNREFERENCED-MENTION`, over `Structure.referred`. Building it found the structure read chapters alone: the masthead's reference to the plate stood in a resource and was invisible, while the transform compiled it. A resource is read for what it refers to and never for what it names.*

## <a id="b34"></a>B34: The menu prints the table a second time, **MONITOR**

*Doug: "It should be the table. Are we not displaying the table of contents there?" `$Contents extends $Menu` in his chrome re-prints `book.tableOfContents`, so the rail's and the menu's rows are one print drawn twice, and `$Book.table` is `chapters[2]`, positional. `$Contents` is a PROXY NAME in Doug's own code, flagged.*

## <a id="b35"></a>B35: Proxy names of the day, **MONITOR**

*`asChapter` (language), `UNREFERENCED-MENTION` (fault), `referred` (structure), `answering` (proof), `chapters` (the fixture's knob), `$Contents` (Doug's chrome). Flagged, his to rename.*

## <a id="b36"></a>B36: Two names, one address, **TREATED 2026-09-20**, as a specification

*Doug: "You should have a spec of what a library is and you should look for things that would obviously be true. Use principles of urls. Do you ever get the same? Then validate that that scenario is impossible. It should express necessity and sufficiency." [A Library, Necessarily and Sufficiently](09-a-library-necessarily-and-sufficiently.md) is that specification, and writing it found what nothing refused: the slug is not one-to-one, so "Doug's Library" and "Dougs Library", or "The Sheet" and "the sheet", were two names at one address; a name of punctuation slugged to nothing; a book called "Assets" would have been written into the bundle's folder; a chapter titled with its own book's name was skipped in silence, its fragment the cover's; and a resource could title a chapter or allocate a mention and so stand on every page.* **`SAME-ADDRESS`, `NO-ADDRESS`, `RESERVED-ADDRESS`, `RESOURCE-NAMES`, each with a promise built to break its way; the silent skip is gone.** *The four fault names are PROXIES, flagged for Doug.*

## <a id="b37"></a>B37: The scanner read raw source, so a comment could name a chapter, **TREATED 2026-09-28**, [Sprint 90](../projection/95-sprint-90--the-binder-reads-with-the-parser.md)

*`annotating` ran the language's regex over a file's whole source while the transform beside it parsed and read only the tree's text nodes; a form in a comment or an import's path was a title to the catalogue and nothing to the page. Found by a probe, 2026-09-28. Treated with [`catalogue/source.ts`](../../package/.binding/catalogue/source.ts): one parse per file, both passes reading the same runs, the structure's `lines` helper gone, [Reading TSX with the Compiler API](10-reading-tsx-with-the-compiler-api.md).*

## <a id="b38"></a>B38: The plugin dropped a module's query, so a raw module was transformed, **TREATED 2026-09-28**, [Solutions 96](../solutions/96-the-literal-the-transform-modified.md)

*`id.split('?')[0]` decided by the path alone; an Append's `?raw` module, one string holding a file, had its notation compiled, and the manual printed the masthead's `$[ The Library ]` as the address. Treated with `literal(query)`; the regression promises every printed file equals the file on disk.*

## <a id="b39"></a>B39: Every resource was parsed as TSX and read for the notation, **TREATED 2026-10-14**, by ruling, [Sprint 109](../projection/114-sprint-109--dougs-importer.md)

*The structure handed every file beside a chapter to the TypeScript parser whatever its type, since B33 had it read a resource for what it referred to; a knowledge file of Doug's, plain text with a stray quote, opened a string that ran to the line's end and `[[t₁]]` in a logic document read as a title. Doug: "No resource file should be interpreted. Why would it be? All we do is show the code." and "You read chapters for references. That's it." The catalogue reads chapters and the book's own file alone; `RESOURCE-NAMES` and the refusal of a literal in a resource are gone with the reading, their two promises flipped to say a resource raises nothing; the faults number twenty-three; unit 154 of 154, regression 48 of 48.*

## <a id="b40"></a>B40: One child drew every page and kept every book it drew, **TREATED 2026-10-14**, [Sprint 109](../projection/114-sprint-109--dougs-importer.md)

*The render was one child drawing every page, and a child keeps every chemical it makes: measured by a probe in the trial copy's draw, the heap after each page, collected first, climbed from 224 MB to 6.3 GB over 29 pages and never fell, half a gigabyte retained per megabyte of chapter source, so one project of twenty conversations ran a 4 GB heap out. Treated as specify was: stale pages drawn in children bounded by a budget of source, and every page whose book did not change kept, written again from its markup, [The Binder, As Built](07-the-binder.md#kept). Where the retained memory goes in the substrate is not found; the child's exit is what frees it.* **MONITOR, the substrate's:** *a book built with `$()` and drawn is not released when the drawing is done.*

## <a id="b41"></a>B41: The render's default budget sits at the default heap's edge, **OPEN, a pitch to Doug, 2026-10-14**, [Sprint 109](../projection/114-sprint-109--dougs-importer.md)

*B40's treatment bounds a child by the rendering's `budget`, 8 MB of chapter source by default, chosen the same morning from the measure of half a gigabyte retained per megabyte. The same afternoon, on the trial copy with twenty-one conversations, the first batch of 22 pages died at four gigabytes, in the child's own words* JavaScript heap out of memory*: 8 MB times half a gigabyte is the default heap, so the default leaves no room. Treated in the library and not the package, since a library sets its own in `.pubconfig`: Doug's library and the trial copy say 4, and 31 pages drew in 3 children in 96 s.* **The pitch:** *a default of 4, or a child spawned with a heap the budget is sized to; and the budget counts chapter source alone, while a file inserted by a literal is drawn too, which is unmeasured.*

## <a id="b42"></a>B42: A page's styled class names are the batching's, **TREATED IN THE LIBRARY 2027-01-02, the substrate's part on MONITOR**, [Sprint 110](../projection/115-sprint-110--designing-conversations.md)

*Found by the first promise to bind one galley two ways, [`.test/children.regression.ts`](../../package/.binding/.test/children.regression.ts): the test library's reference manual drawn third in a child of seven and drawn alone in a child of its own came out the same page but for its sheet's name and the `sc-` ids on its header and its synopsis, the sheet's rules the same under other names. Styled-components hashes an `sc-` id from a count of the component's display name in the process that made it; chemistry's styled wrapper, `src/abstraction/styled.ts`, fixes a `chem-` id hashed from what a class declares, written against exactly this mismatch, and yet every styled id on a bound page of Doug's library is an `sc-` one, 703 on his manual's page and no `chem-`. So the budget's batching decides a page's class names, a page drawn after others in a child wears names a browser compiling that book alone does not compute, and no page on 4242 warns at hydration for it, measured on five. The promise compares pages with those names masked. Where chemistry's id is lost on the way to the page is the substrate's to find.*

**2 January 2027: it costs a page its styles.** A bind that drew only the changed books, the design book and the Reference Manual, gave their layers other numbers than the browser gives them. React keeps the class of the print, the sheet of the print is removed when the app takes over, and the app has the same rules under other names. So the design book lost eight of its styles and the manual six or more, with no warning. The bind before it had drawn all seven books in one child, and its pages were right.

**Found by** the promise that every printed book keeps its styles when the app takes the page over ([2-on-books~browser-tests.mjs](../../../reference/2-on-books~browser-tests.mjs)), in the first long bind that ran it after a partial one. To see the numbers, make styled components in order in Node and look up the `sc-` id of the page among them: the layer of the editor was 25 in the browser and 26 in the print.

**The repair is in the library:** each of the eight styles that the manual declares has a name of its own, `selection.div.withConfig({ componentId: 'editor-style' })`. A component with a name of its own takes no number, so it also moves no other. A unit test of Books refuses a style without one. **What is left is the substrate's:** the styles that the package declares itself, in `Cover`, `Paginated`, `List`, `Table` and others, still have numbers. They are made when the package is loaded, before any book, so they have been the same in every print and browser compared so far.

## <a id="b43"></a>B43: A copy's sync reads the whole configuration with the code it is about to replace, **MONITOR, 2026-10-16**

*[`manifest/synced.ts`](../../package/.binding/manifest/synced.ts) calls `configure()` for the one field it needs, `manifest.origin`, and `configure()` refuses any field no section reads; so a field the master had just learned, `parallel`, written into Doug's copy's `.pubconfig` before the copy synced, stopped the sync that would have brought the code reading it: "rendering names parallel, and rendering reads no such field". The order is sync first, then say the new field. The sync should read its origin alone.*

## <a id="b44"></a>B44: `specification.mode` is declared, checked and read by nothing, **MONITOR, 2026-10-17**

*The specification's configuration declares `mode`, development or production, and checks it, and no stage reads it: a specifying child runs in development and a drawing child in production by the two stages' own lines, `NODE_ENV` set where each child is opened. Either the specifying child takes its mode from the field, or the field is struck; no library names it, so striking it costs nothing. Found while weighing the pitch to load each stale book once: the two stages open their servers in different modes by design, the specification checking in development and the prerender drawing as a reader's browser will in production, so one loading would be two servers anyway, and the pitch is withdrawn, [The Binder, As Built](07-the-binder.md#children).*

## <a id="b45"></a>B45: The dot does not carry a slash through a title, **MONITOR, 2026-10-17**, treated by ruling in the import

*`language.ts` promises that a dot escapes the character after it, so `TON./Cocoon` is a title holding a slash, and `whole()` has been the open seam since 2026-09-18. The first imported title with a slash, "Allbirds GPU pivot and TON/Cocoon connection", was written with the escape in all four places it stands and the catalogue refused every reference to it, UNKNOWN-REFERENCE naming the unescaped form, so somewhere the title form and the reference are read through different rules, or `reaches` splits what `name()` had kept. Not found; Doug ruled around it for titles: "As long as it doesn't break files on any OS and won't cause me problems in vscode, use the one that looks like the slash. Predict more problems like this and fix similarly." The import writes the division slash, U+2215, which reaches no file name since a folder is the slug; the contract chapter says so. The escape stays the grammar's promise, unkept for a title, which is ours to keep or to strike from `language.ts`.*

## <a id="b46"></a>B46: `watch: null` in a child's `createServer` call is dropped by Vite's merge, **TREAT, found by [Sprint 112](../projection/117-sprint-112--binding-at-scale.md), 2026-10-17**

*The rendering and the specifying child pass `server: { watch: null }` in the call, and Vite 7.3.1 merges the call's options over the config file with `mergeConfig`, whose recursive merge skips a null (`if (value == null) continue`, config.js line 2494; the merge at 35415), so `serverConfig.watch` never sees it, chokidar opens, and the retaking plugin adds the whole library to it. The record of 2026-10-16 said the watcher was off and measured inside the variance; the variance was the watcher. Profiled on Doug's library at 195 books: 12 of a one-book specifying child's 24 s were `fs.watch`, opened file by file; with `watch: { ignored: () => true }` from a scratch copy, a one-book child 21.3 s to 5.2 s, a four-book child 26.8 to 11.3, the cost growing with every file in the library. The treatment, a watch option the merge keeps, is Sprint 112's on Doug's yes, with the two children's comments corrected; `optimizeDeps` in the same calls is an object and merges, so the dependency optimizer is off as recorded.*

## <a id="b47"></a>B47: A file a book imports from another book is not in its digest, **TREATED 2026-10-28, [Sprint 117](../projection/122-sprint-117--binding-by-imports.md#u1): a book's digest is the closure of its files' imports, another book's cover among them, and the one hash of every code file is gone; `.test/imports.test.ts`**

*A book's digest in `manifest/graph.ts` takes in its own files, the resources beside its chapters, every base and every code file in the library, and the packages; not a file one of its chapters imports from another book's folder. A register's entry chapter imports its conversation's cover and synopsis, `import TheCover from './x/.cover.tsx'`, so when that cover's words change the conversation's book is stale and the register's is not: its kept page and now its kept chunk both outlive the change, consistent with each other and both wrong. The catalogue already reads every file's imports through the parser for the unused-file rule; the digest should take in the imported files outside the folder, resolved, and nothing else changes. Until then a register is redrawn by `tsx binding.ts fresh` or by any edit to its own files.*

## <a id="b48"></a>B48: A resource of a fetchable type is not copied to the face, **PLANNED, Sprint 114, U5, on Doug's yes**

*The render copies every picture beside a book's page, `imageTypes` in `inventory/filenames.ts`, and nothing else a chapter's resources hold; a data file a page would fetch at runtime, the words index of [Sprint 114](../projection/119-sprint-114--the-conversations-at-a-thousand.md#u5), stands beside the register's cover and never reaches the face. The treatment is one line, the types a page fetches grown beside the pictures', under the package and so on his yes; until then U5 is deferred as its requirement allows.*
## <a id="b49"></a>B49: The register's specification stands at the heap's edge, **TREAT, found 2026-10-19 by [Sprint 114](../projection/119-sprint-114--the-conversations-at-a-thousand.md#u2)**

*Our Conversations, 983 entries each importing its conversation's cover, is specified in one child: 8,911 writings walked at a peak of 4,065 MB in 232 s under a ten-gigabyte heap, by hand with the code as bound that morning. Node's default old space is four gigabytes, and the child is opened with no heap flag, so the same book died at `exit 134`, heap out of memory, after 58 s alone and after 202 s in its batch of four, where the full bind of the morning had passed it by a margin the day used up. B48 is the words index's, filed by U5. Through today: `NODE_OPTIONS=--max-old-space-size=8192` in the environment, which the binder hands every child unchanged. The treatment is the binder's and so Doug's to say: a field under `specification` and `rendering` naming the children's heap in megabytes, passed as the flag when set; or the register's entries ceasing to import their covers, which is the import's form and Sprint 114's U7 weighs. A unit that changes a manual's code file stales every book, so the register is specified on every such bind, and the edge is met every time.*

## <a id="b50"></a>B50: A heading can wear a title's id and the catalogue does not see it, **TREATED, found 2026-10-29 by [Sprint 117](../projection/122-sprint-117--binding-by-imports.md#u4), closed the same day by [Sprint 118](../projection/123-sprint-118--gates-before-the-render.md#u4)**

*The catalogue holds its spots, the titles and the names declared in brackets, to the rule that an id is worn once; a heading is not a spot, its id is made from its words when the page is drawn, so two chapters of Claude's manual whose first headings carried their titles' words, and whose third sections shared the words *Why a chapter of its own*, passed the catalogue and were refused by the proof, which reads every element of the drawn page: nine faults, three ids worn by two elements, after a render of 3,204 s, and the record never ran, so the night's 1,019 pages stood unrecorded and the next bind drew them again. The symptom's chapter is [The Heading Worn Twice on One Page](../solutions/107-the-heading-worn-twice-on-one-page.md), the third time it was met; its treatment, a heading's id scoped by its chapter, ends the class, and short of that the catalogue could make the id each heading will wear as the draw makes it and hold it with the spots to the rule, so the clash is refused in the catalogue's second and never after an hour's render. Under the package and so on Doug's yes. Until then a heading never repeats its chapter's title, and no two sections of one book share a heading.*

*Treated 2026-10-29: the source reader names the element each prose run stands in, the structure keeps each chapter's headings, and the wellformed pass claims their ids beside the titles' under the same-address rule, so the clash is refused in the catalogue's first second with both places named and nothing drawn; `.test/gates.regression.ts` binds a galley with one and is refused with no render line. The proof keeps the check as the last gate, for a heading that holds a form.* *Narrowed the same evening, after the first full bind refused 32 conversations whose message and version headings never wear an id, the address book's Opaque stripping every heading of its section but the first: the claim holds only where the heading, its section and everything above and beside it are the package's words; a heading in or beside a library's word stays the proof's.*

## <a id="b51"></a>B51: A picture's address carries no base, **TREATED, found 2026-10-30 by [Sprint 119](../projection/124-sprint-119--the-public-library.md#u5) and closed the same night on Doug's "Yes, fix it in the binder"**

*Treated 2026-10-30: the catalogue carries the base it wrote its keys from, `base` on the catalogue, the directory and the places a child is handed; the transform writes an inserted picture's address from it, and the live server's pictures plugin answers that address. Promised in `reference/transform.test.ts` under a base of `/under/`, a picture's address and a page's from the same base, the unit suite 186 of 186; his library at `/` unchanged; the public library bound again, its four pictures drawn at their sizes with every address under `/inexplicable-phenomena/`. The symptom's chapter is [Solutions 125](../solutions/125-the-picture-at-the-root.md).*

*A literal that inserts a picture beside a chapter compiles, in [`reference/transform.ts`](../../package/.binding/reference/transform.ts), to `/<folder>/<file>`, and the live server's pictures plugin in [`vite.config.ts`](../../package/.binding/vite.config.ts) answers that bare address, while a page's links go through `pageOf(base, …)` and carry the base. So a library bound under a base other than `/`, the public library at `/inexplicable-phenomena/`, writes `<img src="/.design/1-the-top-page~001-b-desk.png">`, and the preview and the Pages site answer 404 for every picture, the design page's four among them, while every link resolves. His library at `/` is untouched. The treatment is the base prefixed where the picture's address is written and matched, a change under the package for his yes; until then a picture is seen in the design chapter's files and not on the bound page.*

## <a id="how"></a>How to use this register

- **Cleaning:** *read the entries marked TREAT; treat them; mark them with the date. Add what you found on the way, whether or not you treated it.*
- **Working:** *when a wart appears mid-sprint and the sprint is not the place to treat it, add the entry with MONITOR and what it waits for. That is the incremental half.*
- **Counting:** `grep -c "TREATED" 08-the-binders-condition.md` *says what a cleaning did;* `grep -cE "MONITOR|REFER|DESIGN OWED"` *says what is still owed and to whom.*
