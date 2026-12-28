# Plain Writing

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)
- **coauthor:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)

**keywords:** plain English · purge · dialect · chant · riddle · figure of speech · anthropomorphism · flourish · passive voice · referent · ground truth · example sentences · ask, never infer · comprehension · before and after · purge log

---

***The record of 28 December 2026, when Doug rejected the team's writing style and ordered every part of the repository rewritten in plain English: his words, the four habits of the rejected style, the twenty examples he approved, the rules of the plain style, the method for learning his preferences, the work done so far and the work that remains.*** The complete before-and-after record of every edit is in [the purge log](15-plain-writing--log.jsonl), one JSON object for each edit.

Read this chapter before you write a sentence that anyone other than the team reads. It replaces the style rules in [Writing a Chapter](../developing-inexplicable-phenomena/08-writing-a-chapter.md) and [How He Wants Writing to Be](../developing-inexplicable-phenomena/09-how-he-wants-writing-to-be.md) wherever they disagree with it. The team rewrote both of those chapters in the plain style on 28 December, with every quotation of Doug unchanged.

## 1. The order

All quotations in this chapter are Doug's, from 2026-12-28, copied exactly.

The rejection:

- *"Your writing is very very bad to the point where you can't complete this assignment until the memory and notes and other books are updated enough to that you write normally. We should distinguish what I have weighed in on versus what you invented so you can see up from down"*
- *"Your writing ability is rotten"*
- *"You can't write the definition of a book. Things have gone very very wrong"*

The order to purge:

- *""One to find the way" - I want you to PURGE this kind of phrasing from this entire project. Characterize what it is that I don't like about it. Find 20 more examples from the library of similar phrasing, run them by me, and then clean them up in the library, in memory, in .lib books, in $Chemistry and .public documentation. We have rot"*
- *""One ring to rule them all" are you writing the Hobbit?"* and *"Becasue we aren't. Not in the design book and the reference manual at least"*

The approval, after he read the twenty examples in section 4:

- *"I sign off on your plain version everywhere. Thank you. Please do a serious update at every level - in the books, in the .lib, in code comments... everywhere I need this to become plain. In all parts of the repo. In your memory. I need this fixed. Writing is rotten. And in Inexplicable Phenomena, your .lib book, I need you to document this thoroughly"*

## 2. The rejected style and its origin

The team wrote the library, its notes and its memory in a private dialect. A sentence in the dialect describes a design in the manner of a story. Software components perform human actions, a loose clause replaces a defined term, and a paragraph ends with a phrase that adds no fact.

He gave the dialect its clearest description when he rejected a definition in a design: *"What a reader opens is terrible phrasing for a definition. A house: where a liver sleeps - is the equivalent of that defintion"*.

The dialect did not come from him. He asked: *"Do I write about code and user interfaces that vacuously? Or is this just a dialect that has emerged epiphenomenally?"* The second is correct. The team's account of the cause follows. It is the team's account and not his.

1. The team turned each correction from him into a banned word and a substitute word. The substitutes accumulated into a vocabulary that nobody outside the team uses: turns, heads, marks, stands beneath, the way on.
2. The team ghostwrote his autobiography and then treated that text as evidence of his style. He corrected this directly: *"No you can't trust my autobiography"* and *"You wrote that too"*.
3. The team treated his typed chat messages as a model of diction. He corrected this as well: *"NO my typed words are me writing to you. It should sound like that never"* and *"How I write to AI is not what is sounds like to write in my library"*.

## 3. The four habits

The team characterized the dialect as four habits, and he refined each one.

| Habit | Description | His refinement |
|---|---|---|
| A chant | Parallel clauses with words omitted, written for rhythm. | *"yeah rhythm is secondary to providing clear references in the sentence"* |
| A riddle in place of a term | A loose clause describes something that has a name. | *"A house: where a liver sleeps"* |
| A figure of speech in place of a plain verb | Components stand, turn, find their way, come back, say and remember. | *"stop saying things. I say things to you. Do not anthropomorphize"* |
| A closing flourish | "and nothing else", "and that is all it adds", "anyone who has held a book". | *"this sounds like a terrible imitation of me"* |

## 4. The twenty examples

He read each original with the plain version below and approved the plain versions. His comments on three of them follow the table.

| # | Source | Original | Plain version that he read |
|---|---|---|---|
| 1 | design, Books | It has four powers and no others. It weighs in when the binder checks its writing, it acts on that writing each time it is written, it takes back whatever it did before acting again, and it shows itself through a layer or its note, never in place of its writing. | An Annotation can do four things. It validates its writing when the binder checks the book. It modifies the writing each time the writing renders. It undoes its previous modification before it applies a new one. It renders through a layer or a note, and it cannot replace what its writing renders. |
| 2 | design, Books | The Book was never the hard part. The chapter is, because a chapter has many types. | The Chapter is harder to design than the Book, because a Chapter has many types. |
| 3 | design, Books | Light is for reading and dark is for looking, so the page and the illustration stand against each other. | The Page is light and every illustration is dark, so the two are easy to tell apart. |
| 4 | design, Books | A bookmark, a journey, an option and a note. A person is not in the library; these are what the person leaves behind. | A book stores four things between visits: a bookmark, a journey, the options that are on, and notes. |
| 5 | design, Books | A theme is one paper, one ink and one type, and a book changes only its accents. | A Theme sets one background color, one text color and one typeface. A Book can change only the accent colors. |
| 6 | design, Books | Everything else is what a reader leaves behind. | Everything else on the screen is an annotation that a person adds while reading. |
| 7 | design, Books | Only the part being read is open, so the tree shows where a reader is and nothing else. | The tree expands only the part that contains the current chapter. |
| 8 | manual, subtitle | Everything a Reader Left | A List of the Annotations on a Chapter |
| 9 | manual, subtitle | What a Paragraph Comes To | One-Sentence Summaries of Paragraphs |
| 10 | .public, 1.1 | A class is what a writing is made as, and a type is an annotation on it. | A writing has one class, which is set when the writing is created. A type is an annotation that is added to a writing. |
| 11 | design, Books | The Navigator is how a reader finds their way. | You navigate a book with the Navigator. |
| 12 | design, Books | The fold stands alone in the corner of its figure, level with the bookmark | The fold is the only icon in the corner of its figure, and it lines up with the bookmark. |
| 13 | manual, On Designs | A chapter of it is one design, and beside the chapter stand its versions. | Each chapter of a design book is one design. The versions of that design are files beside the chapter. |
| 14 | manual, On Designs | …writes what is shown there, with its rules, into one file that the Viewer can show and a hand can change. | …saves the rendered page and its styles to one HTML file. The Viewer displays that file, and a developer can edit it. |
| 15 | design, Books | The squares beside a writing come within a fifth of a second, even from its margin, and take their time leaving. | The squares beside a writing appear within 200 ms of the pointer entering the writing or its margin, and they stay briefly after the pointer leaves. |
| 16 | design, Books | A Reference Manual is a Book with parts, and that is all it adds. | A Reference Manual is a Book whose Chapters are grouped into Parts. |
| 17 | design, Books | Three are required, a Cover, a Synopsis and a table of Contents: the parts anyone would name if asked what a book is. | Every Book requires three types of Chapter: a Cover, a Synopsis and a Table of Contents. |
| 18 | manual, On Content Catalogues | An arrow opens and closes its own level and nothing else, so a reader can move around freely. | An arrow expands or collapses only its own level. |
| 19 | design, Books | Each will be found again by what it is in the library, and none will be invented. | Each of these names will be replaced by a term the library already uses. |
| 20 | manual, subtitle | Which Remember the Way Back | Navigation History |

His comments:

- On 1: *"Your fix is great and the original version was never a representation of how I write. I speak plainly"*
- On 2: *"Plain is better though I also reject the characterization of difficulty"*
- On 3: *"plain better but light and dark are bad too. They are part of the theme right? We have one theme that unifies what would normally be considered the light and dark modes of a theme, bridging the aesthetics of a blank page with those of a code editor. And don't copy anything I say here verbatim I am writing fast"*

Three lessons follow from his comments. A plain rewrite keeps a claim only if the claim is true and is his (2). A plain rewrite corrects a fact that the original stated wrongly (3). His chat messages give the meaning, and the library states that meaning in its own sentences (3).

The text now in the library differs from the version that he read in seven cases:

- **1** has "four capabilities" in place of "four things", because of his comment on the word "things".
- **2** is removed, because he rejected the claim.
- **3** states that the library has one Theme, which combines the white background of a blank page with the dark background of a code editor.
- **4** has the library as its subject and names four kinds of state.
- **8** is "A List of the Annotations in a Book", because the catalogue lists the annotations of the whole book.
- **10** is "A Writing is an instance of one class, and a type is an Annotation on a Writing."
- **15** has the measured value, 400 milliseconds, in place of "briefly".

## 5. The rules of the plain style

His words are quoted. A rule without a quotation is the team's reading of his approval of the twenty examples.

1. **Write standard English, the way a developer writes documentation.** *"why can't you speak like a normal speck. Why is this hard. Just write sentences in the most natural way"*
2. **Use the active voice.** *"No passive language. No "A button is pressed""*
3. **Give every noun and pronoun a clear referent.** *"rhythm is secondary to providing clear references in the sentence"*
4. **Do not give human actions to software.** *"Do not anthropomorphize"*. A component does not stand, sit, live, find its way, say, remember, weigh in, take back or show itself. A component is, has, contains, extends, renders, validates, modifies, stores, lists, links to, scrolls, expands and collapses.
5. **Use the defined term.** If the library has a name for something, a sentence uses the name and does not describe it with a clause such as "what a reader leaves".
6. **Do not write "thing" or "things".** *"stop saying things"*. Name the category: capabilities, types, classes, kinds of state.
7. **End a paragraph when its facts end.** A sentence does not finish with "and nothing else", "and that is all", or a similar phrase.
8. **State a claim only if it is true and it is his.** A sentence that he has not weighed in on, and that the team cannot verify in the code, is a question for him.
9. **Use Title Case for an abstraction of the library**: Book, Chapter, Writing, Annotation, Theme, Page, Navigator, Illustrator. The word "writing" in lower case is not used for the abstraction.
10. **State relations with the standard terms**: extends, is composed of, is a type on, is an instance of.
11. **Use the library's terms for the interface.** The three areas of the Navigator are panes: *"Pane"*. A button drawn as a shape is an interactive, and the word "control" is not approved: *"Do we use control? Don't we have interactions and interactives?"*
12. **Describe the interface in the design book.** *"UI talk is mostly for the design book right?"* The Reference Manual documents the semantics and the purpose of the code.
13. **Name no person in the library.** "Doug's Tiffany Blue" is "Tiffany Blue".
14. **Never use an em dash.**

The research on published style guides and specifications is a baseline for drafting examples and never outranks his answers. It is in the team's memory as `reference_professional_technical_writing`.

## 6. The method

He set the method for learning his preferences, and it governs every future change of style.

- *"There is no ground truth. You will need to give me example sentences, I will give feedback, we will have to be aware of context because writing is different in different places, and you will have to adjust my autobiography and everywhere else as you learn"*
- *"You need to ask a LOT of questions. You can't infer this. Your sense of it is rotten"*
- *"YOU HAVE TO ASK QUESTIONS!! You need my active consent to fix this rot"*
- *"You have to build a ground truth from me and you have lost one"*

In practice:

1. The only authority on writing is his answer to an example sentence. The team records each answer word for word, with its context, in the memory `feedback_writing_ground_truth`.
2. The team asks him about a context that he has not answered for. The approval of 28 December covers code documentation and design documentation. It does not yet cover the essays of his autobiography.
3. A correction from him is an example of a principle. The team never converts it into a banned word with a substitute.
4. His chat messages and his autobiography are not models of style.
5. He judges text in place. A rewrite goes into the chapter, where he reads it in the workbench.

## 7. Corrections of meaning

He ordered a second purge with the first: *"While purging other things, also purge a lack of comprehension from the library. Ask questions if you don't understand the meaning of something"*. Each sentence in the library has one of three outcomes. A sentence that is already plain is unchanged. A sentence in the dialect with a clear fact is rewritten. A sentence whose meaning the team does not understand is unchanged until he answers a question about it.

The corrections of fact that he made on 28 December:

| Subject | The library stated | The correction |
|---|---|---|
| The chapter Books | Books is the design of Inexplicable Phenomena. | Every other chapter of the design book designs one type of book. Books designs the Book abstraction that all the types share. |
| The definition of a Book | A Book is a Cover, a Synopsis and a Table of Contents. | A Book is a composition of Chapters. The three are required types and are not the definition. |
| The three regions | One region to read, one to look, one to find the way. | You navigate with the Navigator, read the chapter on the Page and look at illustrations in the Illustrator. Only the Page represents the page of a book. |
| The Theme | Light is for reading and dark is for looking. | The library has one Theme, which combines the light and dark modes of an ordinary theme. |
| The Section Catalogue | A table of contents for one chapter. | *"It certainly isn't a table of contents. What does the type hierarchy say?"* Its semantics are not decided yet. |

The team found the meaning of three more sentences by reading the code and the design book, and rewrote them:

| Sentence | The meaning, and the evidence |
|---|---|
| "A Part is a type, and its Chapters are the types of it" (On Parts, On Manuals) | The Reference Manual is organized like the type system of a component library. Each part documents one type, and each chapter of the part documents a specific type of it. The design chapter Manuals contained his statement of this organization. |
| "The Cover of a Part is not counted among the Chapters" (On Parts) | The cover of a part has no chapter number. On Interactives is the 35th chapter file of the manual, five part covers come before it, and its running head shows Chapter 30. |
| "The name links to where the Book starts" (On Running Heads) | The name links to the chapter in the `$start` field of the running head. |

Read the code and the design book before asking him about a sentence. Ask him when they do not settle the meaning.

## 8. The work done on 28 December

The team rewrote the text of six books and two README files with the tool [apply](15-plain-writing--apply.mjs), which records each edit in the log. The team then rewrote the comments of the binder and of the source of $Chemistry, which later parts of this section describe.

| Book | Edits | Files |
|---|---|---|
| .Public Design (`library/design`) | 246 | 14 |
| The .Public Reference Manual (`library/reference`) | 183 | 54 |
| Inexplicable .Publication (`library/.public`) | 94 | 30 |
| Inexplicably $Reactive (`library/chemistry`) | 88 | 29 |
| The .Public Project (`library/project`) | 23 | 4 |
| The .Public Library (`library/.subject`) | 1 | 1 |
| `README.md` | 10 | 1 |
| The README of the $Chemistry package (`library/chemistry/.public/package/README.md`) | 6 | 1 |
| Total | 651 | 134 |

The edits cover paragraphs, subtitles, captions, summaries, the text inside the abstraction figures, the captions of the two wireframe figures, the notes in the example chapter heads of the manual, and the 21 promise sentences of Books together with their keys in the promises test. The log records every edit, so a sentence that the team edited twice has two entries.

The team made the edits in three passes:

1. The first pass, 529 edits, rewrote the chapters and the abstraction figures of the six books.
2. The second pass corrected the README and repaired the tests that the first pass broke. The repairs are described below.
3. The third pass ran a scan of the six books for the patterns of the dialect and for passive verbs, and corrected the text that the first pass missed. The scan and its results are described below.

The log gives a measure of the change. This table counts the edits whose old text matched a pattern of the dialect, and the edits whose new text still matches it.

| Pattern | Old text | New text |
|---|---|---|
| stand, stands, stood | 38 | 6, all of them the noun "stand-in" |
| what a reader, what a book, what the library… | 41 | 4: two are "what the library needs", and a later edit replaced the other two |
| reader, readers | 49 | 3: a class name, a utility name and "screen readers" |
| and nothing else, that is all | 9 | 0 |
| turn, turns | 17 | 3: a class name and "turns an option on" twice |

After the edits, the scanner [phrases](15-plain-writing--phrases.mjs) finds the verb "stand" in two sentences of the six books, and both are in section 10.

The counts that the team reported to him before the purge were too high. The first version of the scanner grouped the .lib notes of $Chemistry with the Chemistry book, so it reported about 190 uses of "stand" in the books. The scanner beside this chapter groups those notes with the other .lib notes.

### What the first pass broke

The full test run after the first pass kept 251 of 260 tests. Two test files failed, and the rewrite caused every failure.

- **Wider figures.** An abstraction figure is monospace text. On a laptop a figure must fit in the text column of 656 pixels, which is about 84 characters. On a phone a figure reduces its font size until it fits. The rewrite made 34 figure lines longer than the widest line of their block, and one block of the Books figure reached 86 characters and overflowed its column. The team shortened or wrapped each of the 34 lines.
- **A test that searched for old text.** Four views of the view test found a paragraph by the words "Books is a special chapter", which the rewrite removed. The test now searches for the first words of the new paragraph.
- **Five views with a different look.** After those two repairs, five views still differed from their approved look. The team compared each photograph with the approved photograph. In every case the cause was the length of the new text: a longer or shorter caption changes the width of its figure, and a shorter paragraph moves the next figure up the page. The team approved the five views by name.

The rule for a figure: **a reworded line of a figure is never longer than the widest line of its block at the last commit.** The tool [widths](15-plain-writing--widths.mjs) checks every changed figure against that rule. Run it after any edit to a file whose name ends in `~abstraction.txt`.

### The scan after the first pass

The prose tool reads chapters and abstraction figures. It does not read the other files beside a chapter, so the first pass missed the text in them. The third pass corrected:

- the captions of the two wireframe figures, which are in JSON files (`1.1-books~regions.json` and `2.3.2-on-wireframes~manual.json`);
- the notes in eleven example chapter heads of the manual (`~specification.md`) and in one example of the link notation (`4.2-on-public~notation.md`);
- one example figure (`2.3.3-on-abstractions~example.txt`), which addressed the reader as "you";
- the section of the design chapter Manuals that quoted his chat messages, which is now plain statements without quotations;
- the verb "carries" for a Writing and its type, which is now "has" in eleven sentences;
- eight passive sentences about an action of a person, such as "while the pointer is held down", which is now "while a person holds the pointer down".

A scan of the six books for the strongest patterns now finds only the sentences in section 10, the noun "stand-in", the phrase "what the library needs", two anchor phrases, and chapter titles of the Chemistry book.

### Checks after all edits

- The typecheck in `library/.public/.binding` reports no errors.
- The bind of all seven books through `specify` succeeds: 137 keys, and every reference resolves.
- The tool [widths](15-plain-writing--widths.mjs) reports 28 changed figures and no line wider than its block was.
- The full test run after the second pass kept 260 of 260 tests in 13 files.
- The full test run after the third pass, with every edit applied, kept 260 of 260 tests in 13 files.

The team changed two anchor phrases in the Reference Manual together with every reference to them. "what stands for a thing in a place" is now "a stand-in for a component within a class", and "Lamp is what a page writes" is now "Lamp is the component that a page uses".

### The comments of the binder

The binder is the code in `library/.public/package/.binding`. The folder `library/.public/.binding` is the running copy of the binder, and its `.pubconfig` names the master as its origin. The two folders were identical at the last commit. A sync of the copy overwrites the files of the copy with the files of the master, so a change that is only in the copy is lost at the next sync.

The team rewrote the comments of the binder with the tool [comments](15-plain-writing--comments.mjs). An edit names a file, a range of lines and the first words of the first line. The tool refuses an edit when a replaced line or a new line is not a comment, so the tool cannot change code. It records each edit in [the comment log](15-plain-writing--comment-log.jsonl).

| Measure | Before | After |
|---|---|---|
| Edits | | 526 in 78 files |
| Comment lines that match a pattern of the dialect, quotations included | 1,040 of 2,200 | 171 of 2,366 |
| Comment lines that match a pattern outside a quotation | not measured | 66 |

The 66 lines that still match use an ordinary verb in its ordinary sense ("takes three seconds", "by hand", "the file keeps its name"), a term of the notation ("an answering form"), or a verb whose subject is a person ("the author knows which correction to make").

The team chose these rules for a comment. Doug has not confirmed them, and question 15 of section 10 asks him.

1. Only comments change. Code, strings, test titles and error messages are unchanged.
2. A comment is in sentence case. It has no opening phrase in capital letters.
3. Every dated quotation of Doug is unchanged, word for word, including an em dash inside the quotation.
4. Measured numbers, dates, sprint numbers and decision numbers remain.
5. The history of a defect remains, as plain statements in the past tense.
6. An identifier is written as it is in the code, for example `kept`, `handed` and `answers`.
7. Software has no human action. "Draws" is "renders", "holds" is "has" or "contains", and "says" is "states", "reports" or "prints".
8. A proxy name is marked with the sentences "`x` is a proxy name. Doug has not approved it."

The tool [code](15-plain-writing--code.mjs) proves that only comments changed. It parses each changed file with the TypeScript compiler, prints the file without comments, and compares the result with the same print of the file at the last commit. The team ran the proof after every batch of edits.

- 78 of 78 changed files of the master have the code of the last commit and are identical to the same files of the running copy.
- The typecheck in `library/.public/.binding` reports no errors.
- The unit tests of the binder keep 214 of 214 tests in 17 files.

The team first made the edits in the running copy and then copied the 78 files to the master. That order is wrong. **Change the master, `library/.public/package/.binding`, and copy the change to the running copy.**

Four comments stated a fact that the code contradicts, and the rewrite corrects them:

| File | The comment stated | The code |
|---|---|---|
| `.test/galleys.ts` | The test library has five books. | It has seven. |
| `.test/binding.regression.ts` | The promise about the routes of the table and of Of Libby is an expected failure. | It is an ordinary test. |
| `.test/binding.regression.ts` | The Synopsis links the title of the chapter to Libby. | The test asserts that the title links to the chapter itself, since 2026-09-27. |
| `assembly/book.ts` | (The first rewrite stated that a book starts with its hidden chapters.) | The apparatus of a book is `.book.tsx` and the three dot-chapters. |

One defect is in code, so the rewrite did not correct it: `.test/render.performance.ts` computes the expected number of books as 6 plus the copies, and the test library has seven books. A person runs the performance tests by hand, so no regular run reports the difference.

Two texts are unchanged on purpose. The comment in `.test/projects/1-the-work.tsx` is the input of a test: it contains a form that the compiler must not read. The phrase "Subject collapsed the author syntax" is in two comments, and the team does not know its exact meaning, so it is question 17 of section 10.

### The comments of $Chemistry

The team rewrote the comments of the source of $Chemistry (`library/chemistry/.public/package/src`) with the same tools. A comment describes the code beside it, so the team read each file whole before it rewrote the comments of that file.

| Measure | Before | After |
|---|---|---|
| Edits | | 311 in 26 files |
| Comment lines | 1,327 | 1,403 |
| Comment lines that match a pattern outside a quotation | 516, of which 262 contain an em dash | 30 |

The 30 lines that still match use an ordinary word: the adjective "live" (11 lines), "keeps its props", "by hand", "takes precedence" and "gives a key".

- 26 of 26 changed files have the code of the last commit.
- The typecheck of the package reports no errors, and its tests keep 966 of 966 tests in 79 files.

The comments use these terms. Each term on the right is the term of the Chemistry book after the first pass.

| The dialect | The plain term |
|---|---|
| draws, a draw, drawn | renders, a render, rendered. The identifier `$draw$` is unchanged. |
| is handed, hands on | receives, passes |
| holds, held, keeps | has, stores, contains, "an own property" |
| asks, answers | resolves, returns, calls |
| stands for, stands in | represents, replaces |
| wears a facade | has a facade |
| news, not news | a change, not a change |
| says, is told | declares, sets |
| a dress | a styled class with no view of its own. He rejected the word "dress" on 2026-09-04, so no comment uses it. The function `dress` in the code is unchanged. |

Three words of the framework remain as they are: a look (`@look`, `$look`), the asker (`withAsker`) and "wakes a reader" (`wakeReaders`).

Five comments stated a fact that the code contradicts, and the rewrite corrects them:

| File | The comment stated | The code |
|---|---|---|
| `abstraction/chemical.ts` | The optional second argument of the eval form `$(<Toc/>, book)` sets the parent of the instance. | The arguments after the element are written arguments for the bond constructor, and the parent is the asker. |
| `abstraction/particle.ts` | A user registers a render filter with `$Particle.filter(fn)`. | The function is `registerFilter(fn)`, exported from the `symbolic` entry point. |
| `implementation/types.ts` | The content tags are a text run, a number and a block, and `<string value>` is an intrinsic element. | `block` is the only content tag. |
| `implementation/css.ts` | The list of CSS names is read only when the platform does not list a property. | `styled.ts` always decides with the list and never consults the platform. |
| `implementation/hydration.ts` | A chemical enrolls in the cache "by being atomic". | A chemical with a pid enrolls at its first recall, or at a change while `[persist]` is true. An atom sets `[persist]` to true. |

The team does not understand two phrases, and question 19 of section 10 asks about them. The clause "so persisted things can be the first referents" (`implementation/hydration.ts`) is kept, with "chemicals" in place of "things". The clause "mean the same thing at the seat that matters" (`abstraction/chemical.ts`, on `concat`) is replaced by a statement of the behavior of the code: a block argument contributes its elements and is not added as one element.

Two source files, `abstraction/styled.ts` and `implementation/augment.ts`, contain a NUL character inside a string, as a separator of a key. The tools keep it. `grep` reads these two files as binary, so search them with `grep -a`.

The tool cannot edit a comment that follows code on the same line, so those comments are unchanged. The tests, the benchmarks and the example application of the package are not started, and the error messages of the package are strings of the code. Section 9 has the counts.

### The memory of the team

The memory is 248 notes and one index file in a folder outside the repository. The memory is private, so this chapter gives counts and names of notes and no text from a note.

The index of the memory (`MEMORY.md`) and the four hub notes are rewritten in the plain style. The index has one line for each entry and must stay under 17.1 KB, which a hook checks after every write. It has 128 entries in 16,592 bytes, and every link of the index and of the hubs resolves.

The team rewrote 45 notes whole. They are the notes that a session reads first, and the notes on naming, on writing and on his voice. Each rewritten note has four parts in this order:

1. His words, verbatim, each with its date.
2. The team's reading of his words, labelled as a reading.
3. How to apply the rule.
4. The related notes.

A check compares each rewritten note with a copy of the old note. Every quotation of 24 characters or more in the old note must be in the new note unchanged. The name of the note must be unchanged. The new text must have no em dash outside a quotation. All 45 notes pass.

The team withdrew two analyses. The note `his-writing-voice` had fifteen patterns of his style, and the note `ghostwriting-for-doug` had a description of his cadence. The team had derived both from his chat messages. He rejected that source on 28 December: a chat message is not his writing, and he approved no description of his voice in the team's words. Each note keeps his quoted words, and the withdrawn analysis is under a heading with the date.

The team then edited 575 lines in 182 notes. Four of those notes are also among the 45. Each edit replaces phrases inside one line, and each phrase must occur exactly once in that line: 910 phrases in all. The [notes](15-plain-writing--notes.mjs) tool applies the edits and logs the old line and the new line. The log of these edits is outside the repository, beside the files of edits. The first 243 lines are in 81 notes that the index links to, and the other 332 lines are in 101 notes that the index does not link to.

| Measure | Before | After the 45 rewrites | After the line edits |
|---|---|---|---|
| Lines that match a pattern outside a quotation, in the 249 files | 814 | 664 | 142 |
| Files with such a line | 231 | 202 | 88 |
| Em dashes outside a quotation | 672 | 535 | 3 |
| Notes changed | 0 | 45 | 223 |

The team saw each of the 142 lines that still match and left it unchanged. Most are the name of a note, a rejected word that the note mentions, his words in italics, or an ordinary use such as "the live page", "the rest of the page", "draw a diagram" and "touch and hold". The 3 em dashes are in his requirements for the `/think` skill, which a note records verbatim. A few phrases describe the internals of the framework in words that the team could not replace without reading the code, for example "stand their Referent" and "held parts". They are unchanged, and the note needs a reader who knows that code.

A click on an interactive or a button is written "click" in the edited notes. He has not yet decided the verb for each interactive, so "click" is the team's choice of a standard word and not his ruling.

### The .lib notes

The .lib notes are in two folders. `library/.public/.lib` has 329 notes, and `library/chemistry/.public/.lib` has 75 notes. The counts leave out the folder `projection` of each. A sprint record is history, the team does not edit it, and the notes tool skips a folder with that name.

The last commit of `main` does not contain the .lib notes, so a note cannot be compared with the last commit. Before the first edit, the team copied both folders to a folder outside the repository, beside the team's memory. Every check compares a note with its copy.

**Eleven notes are rewritten, each after the author read it whole.** They are the cover and chapters 1 to 7 of [Developing Inexplicable Phenomena](../developing-inexplicable-phenomena/.cover.md), the cover of the catalogue [Publicity](../..publicity/.cover.md), this chapter, and its entry on the cover of this book. Chapters 8 and 9 of the rule book were rewritten earlier on the same day. The seven new chapters keep all 106 quotations of 24 characters or more, every anchor and every link destination of the old chapters. The new catalogue cover keeps its two quotations, its headings, its metadata and every link destination.

**The em dashes of the other notes are replaced.** The `dashes` command of the [notes](15-plain-writing--notes.mjs) tool replaced each em dash with a colon, a comma, a semicolon or a pair of parentheses, by the rules in section 11: 4,354 lines in 280 notes of the library (6,394 em dashes) and 856 lines in 67 notes of $Chemistry (1,155 em dashes). The pass changes punctuation and no word. It does not change a quotation in double quotation marks, a code span, a link destination, the text of a link, a metadata line, fenced code, a heading that a link points at, or a string of the code that the note cites. It changes a line of a block quotation only when the line opens with bold or italic text, which is the form of the team's own correction notes. The pass broke one citation of an error message and two lines of a quotation of Doug that has three paragraphs and one opening quotation mark. The [cited](15-plain-writing--cited.mjs) tool and the [quotes](15-plain-writing--quotes.mjs) tool reported them, and the team restored each one.

**Two passes with tables of replacements were applied and then undone.** The `replace` command applied [the first table](15-plain-writing--table.json) and [the second table](15-plain-writing--table-2.json) to 2,305 lines. A table replaces a verb of the dialect wherever it occurs: "stands in" with "is in", "draws" with "renders", "wears" with "has", "carries" with "has", "stands a Format" with "adds a Format". The passes broke 24 sentences and 19 citations of a string of the code, and the team repaired them. Then Doug saw one result. The sentence "a build-time failure wears a draw-time face" had become "a build-time failure has a render-time face". He wrote:

- "pretty dangerous when face is the anthropomorphism. Oy did you actually do the assignment?"
- "If you turned the problem in awkward metaphors in plain language, you may have just propagated it. You better have reread at least the basic context of the writing, book title, cahpter title, paragraph that the sentence is in to juge changes"
- "You can't find an replace fix writing. You need to buiild tools to get title, chatper, paragraph context, and read and replace surgically"
- "You have to read a book before editing it substantially"
- "I need you to have a predictable scope so you don't compute forever. And I need changes to be minimal so you don't break anything"
- "We do have humor in that library (though I suggest that the writing you showed me is bad everywhere, even in other contexts. I don't like it at all)"

The team had read each change of a table with about 70 characters on each side, and not with its paragraph, its chapter or its book. A table has two defects that this reading did not find. It replaces the verb and keeps the figure of speech, so the sentence is still a figure and the scan does not find it again. It also changes a word in one sentence and leaves the same word in a quotation beside it: in that paragraph the quoted symptom says "drawn refused", and the explanation said "render-time". He left the decision to the team, and the team undid both passes: 1,850 lines in 293 notes of the library and 268 lines in 51 notes of $Chemistry have the text that they had before the tables. The note log has each undone line. The two tables stay beside this chapter as the record of what was tried. **A table of replacements is not a method for prose, and the team does not use one again.**

| Check after the undo | Result |
|---|---|
| Every line of a note has the words of the same line of its copy, without regard to punctuation | True for 318 of the 329 notes of the library and for all 75 notes of $Chemistry. The other 11 notes are the rewritten notes listed above. |
| The quotes tool: each quotation of 24 characters or more, each anchor and each link destination of the copy is in the note | All are kept. The tool also reports 2 quotations of `the-type-system/03-shells-over-types.md` that are not quotations. That note has an unpaired quotation mark, and the changed text is punctuation of the team's own sentence. |
| The cited tool: a note cites each string of the code as many times as its copy does | The code has 3,794 strings. The notes of the library cite 134 of them, the notes of $Chemistry cite 21, and no citation is lost. |
| The cover tool with `--check`, on the 21 covers of the library and the 9 covers of $Chemistry | Each cover has the same result as before the passes. |

| Measure | Library, before | Library, now | $Chemistry, before | $Chemistry, now |
|---|---|---|---|---|
| Lines that match a pattern outside a quotation | 5,923 | 3,234 | 1,002 | 428 |
| Em dashes outside a quotation | 6,446 | 56 | 1,158 | 3 |

**The notes are in the rejected style.** Apart from the eleven rewritten notes, the sentences of the notes are the sentences that their authors wrote, without the em dashes. The method for each of them is the method that he stated. The author reads the book and the chapter. The [context](15-plain-writing--context.mjs) tool prints a sentence with the title of its book, the title of its chapter, its section and its whole paragraph. The author writes a new sentence that states the fact, and the tool replaces one sentence at a time. The first sentence corrected in this way is the one that he saw: in chapter 52 of Solutions, "wears a draw-time face" is now "appears to be a draw-time failure", which removes the figure and keeps the word "draw" that the paragraph and the title of the chapter use.

**The audit of the earlier edits has started.** The command `audit` of the context tool prints each logged edit with the same context. It classified the 651 edits to the books by the type of text that each is in. No edit is in an element for verse, a dedication, an epigraph or a quotation, because the six books have no such element. 35 edits are in the `Title` elements of the Reference Manual. They replaced the subtitle of each chapter. The old subtitles were a series with one form, for example "Which Describe Themselves", "Which List Themselves", "Which Name Their Books" and "In Which This Library Is Written", and the new subtitles are plain descriptions. A series with one form is a deliberate pattern, so he has to judge it. He had judged it the day before, and the team found the record only after it asked him again: on 2026-12-27 he wrote of those subtitles "No we need to get rid of that eventually" ([Sprint 136](../projection/141-sprint-136--the-final-draft.md)). So the removal has his approval, and question 20 of section 10 now asks only about the new subtitles. The purge log has each old subtitle. A blind second reader then read the 150 logged edits to the chapter Books and flagged 46. Libby checked 7 of the flags and restored three sentences of his in Books and its figure. Libby then read the other 39 flags, each with its paragraph, against his rulings, the tests and the figures. 36 need no change: the edit is a ruling of his, or the sentence is a promise whose test measures exactly what the new sentence states, or the caption matches its figure, or the repeated sentence is the summary of its paragraph. Three edits were wrong in four places, and the context tool corrected them on the same day:

- The text of a link into his autobiography is again the sentence that the link quotes, "The Illustrator is the immersive place for an illustration". The edit had changed it to "a more immersive space".
- "so you can return to it" is "so that a person can return to it". He approved one sentence of Books in the second person, and the team asks before it writes another.
- "An illustration is anything that illustrates a point of the text, in the sense in which a speaker illustrates a point" was a circular sentence that the edit had added. The paragraph again begins "The Illustrator shows the illustrations of a chapter, in the sense in which a speaker illustrates a point."
- "Because a type is composed onto a Chapter" is "Because a type is an Annotation on a Chapter", which is the term of the paragraph above it.

Not read yet: the 104 edits to Books that the second reader did not flag, the 96 edits to the other chapters of the design book, and the edits to the other books (the Reference Manual 183, Public 94, Chemistry 94, the project book 23, the README files 10, the catalogue 1). The view test and the tests of the design book have not run since these corrections.

**His library and the team's books are two types of writing.** He wrote on the same day: "in the lirbary, I am the author of every book. There is only me. My voice is the first person perspectve in that library, and it will remain that way. Writing in a book there is different entirely from writing in a .claude or .lib book, because those are internal to the team. I don't even read those". An edit to a book under `library/` is writing in his voice, and it needs his answers. A book under `.claude` and a .lib note are internal to the team, in the voice of the teammate who wrote them. He also wrote that each teammate documents, in a personal library, their voice, their speaking and writing style, the forms of publication, the audience, their sense of humor, and when to get feedback from him. The first of those chapters is Libby's, The self-portrait, in her personal library. Later the same day he wrote: "The teammates set their own voice. So each can audit their own words, but I don't think we change our autobiographywithout writing more." A teammate who changes their words for the sake of the standard adds a chapter to their autobiography. The team's book [Voice Lessons](../../../../.claude/library/voice-lessons/.cover.md) is the general account of which voice a teammate uses for which reader, and [Voice in This Repository](16-voice-in-this-repository.md) specializes it for this project.

The team found the following and did not change it:

- Nine links of the rule book go to `library/reference/4-on-reference.tsx`, which no longer exists. The chapter is now `library/reference/2.4-on-manuals.tsx`. The clause numbers beside those links refer to the manual at commit `24ffdeba`, so each link needs a decision and not only a new path.
- Clause 3.6 of chapter 5 of the rule book names port 4343. The workbench uses port 5173, and the team has not verified which server the clause means.
- Ten headings keep an em dash, because a link points at each of them by the text of the heading.
- The format of a cover entry has an em dash between the link and the synopsis. The cover tool writes and checks that format, so the dash stays until the tool changes.
- The titles and the file names of the notes keep words of the dialect, for example `52-the-pieces-a-writing-remade-each-time-it-drew.md`, because links use them.
- A row of `particle/11-styled-particles.md` in the notes of $Chemistry states that "`frame()` stands the written element as the compiled component". In the code, `frame` returns its argument, and `[$draw$]` applies the style. The row is unchanged, and the note needs a reader who knows that code.

## 9. The work that remains

| Body of text | Size | State |
|---|---|---|
| Chapter titles of the Public and Chemistry books | 30 titles | Unchanged. A title is also a file name and a link destination, and a rename needs his approval of the new names. |
| Section headings of Books and Manuals | 6 headings | Unchanged. He asked what "The Book and Its Types" means, and the question is open. |
| His autobiography (`library/identity`) | about 7,200 words | Unchanged. The essays are a different context, and he has not yet seen example sentences for it. |
| The captured design pages (`1.1-books~design.html`, `~content.html`, `~interactives.html`) | 3 files | They contain copies of the old text of Books, and the team has to capture them again with the tool `library/reference/2.3-on-designs~recapture.mjs`. The library has had a Sections part in its Navigator since 28 December, so a new capture changes more than the text. Compare photographs of each design page before and after the capture. |
| The .lib notes of the library | 329 notes outside the sprint records | The rule book and the cover of the catalogue are rewritten after a whole reading. In the other notes only the em dashes are replaced, and 3,234 lines match a pattern. An author corrects a note after reading it whole, one sentence at a time with the context tool (section 8). Sprint records are history and are unchanged. |
| The generated glossary and object models (`~glossary.tsx`, `~model.json`) | 7 files | Unchanged. They copy the sentences passed to `@specify`, so they change when those sentences change. |
| Test names in the test files of the manual and the design book | 179 names, 74 match a pattern of the dialect | Unchanged, for example "at 1536 every drawing stands whole in its band". |
| The .lib notes of $Chemistry (`library/chemistry/.public/.lib`) | 75 notes outside the sprint records | Only the em dashes are replaced, and 428 lines match a pattern. No note is rewritten. |
| Comments in the tests and the other files of the $Chemistry package | Tests: 1,278 comment lines, 312 match a pattern outside a quotation. The example application (`app`): 606 lines, 239 match. The benchmarks: 66 lines, 13 match. | Unchanged. Use the method of the source: read the file, then use the tools [comments](15-plain-writing--comments.mjs) and [code](15-plain-writing--code.mjs). |
| Executable text in the two packages and the binder | Sentences in strings, without tests: $Chemistry 67, of which 25 match a pattern. The binder 191, of which 89 match. The .public package 146, of which 19 match. | Unchanged. The sentences passed to `@specify`, the error messages and the test titles are strings of the code, and tests assert many of them. A change to them needs his explicit approval, and question 18 of section 10 asks for it. |
| The `description` fields of three `package.json` files | 3 sentences | Unchanged. Two are in the dialect, and they are published with the packages. Question 16 of section 10 proposes plain versions. |
| The team library under `.claude/library` | not counted | Unchanged. The author of each book edits it. |
| The team's memory | 248 notes and the index | The index and the four hub notes are plain. 45 notes are rewritten whole, and 575 lines are edited in 182 notes (section 8). 25 notes had no matching line and are unchanged. The line edits used the default patterns of the notes tool, so a verb such as "says" or "keeps" with software as its subject can remain in a note that was edited by line. A whole rewrite of those 178 notes, with his words apart from the team's reading, is not started. |

## 10. Sentences left unchanged, with the question for him

The team does not understand these sentences well enough to rewrite them.

1. Books: "Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media." What is a fixed point of the library, and is "metaphorical media" his phrase? It does not appear in his messages.
2. The figure of Books: "a Cover, the Table of Contents and the Book's Synopsis stand alone" and "a Navigation stores how the Navigator is shared".
3. Designs: "An arrangement of words set as an abstraction is writing, and it stands in the words."
4. Designs: the paragraph that states that a content page was tried for Books and abandoned. A content page exists again.
5. Libraries: "past the Book nothing is contained, only referred to". He said that a Library is composed of Books in the way that a Book is composed of Chapters.
6. Manuals: "The manual contains only what the library has".
7. On Languages: "A Chemical represents what renders itself, and a Writing represents what is written."
8. On Interactives: the chapter defined a "control". The rewrite describes two types of button, an Interactive and a Switch, and he has not approved that description.
9. Three Subjects, Worked: a Post "is not counted". The team reads this as "has no chapter number".
10. The example titles in the specification figures of the manual: "The Book that Specifies Itself", "The Author that Authors Herself", "The Subject that Catalogues Itself", "The Library that References Itself", "The Life Another Writes", and the tagline "This library is closed under books." Are these examples his, and do they stay?
11. The note "an author is a book" in the example head of an autobiography. The team does not know whether it means that an Author link goes to a Book or something more.
12. Manuals, in the design book: the chapter describes an organization that differs from the manual as built. It puts On Autobiographies inside On Biographies and On Libraries inside On Subjects, and it names On Cards and On Organization, which do not exist. Is the chapter a plan, or is it out of date?
13. The verb "carries" for a Writing and its type. The team replaced it with "has" by the rule against human actions for software. He has not ruled on the word.
14. The promise sentences of Books that use a passive verb for a state, such as "When a bookmark is set, its fill and its outline are Tiffany Blue." The team left them, because a state has no agent. Does his rule against the passive voice cover them?
15. The comments of the binder follow eight rules that the team chose, which section 8 lists. A comment keeps his dated quotations, the sprint numbers and the history of a defect beside the description of the code. Does he want the quotations and the history in a code comment, or only the present behavior of the code?
16. The `description` field of two `package.json` files is in the dialect. The package `@dna-platform/public` has "The canonical code library for creating libraries — the base classes a library instantiates against, built on @dna-platform/chemistry". The binder has "The apparatus a library publishes itself with. Copied out of @dna-platform/public into a library, kept current from the package it came from; the library it stands in is its parent folder." The team proposes "The base classes of a .public library, built on @dna-platform/chemistry." and "The binder of a .public library. A library has a copy of the binder in its `.binding` folder and updates the copy from the package." The description of $Chemistry, "Objects that React!", is unchanged. Does he approve the two new descriptions?
17. Two comments of the binder's tests contain "Subject collapsed the author syntax", after his message of 2026-09-25. The team reads it as "the author syntax has no answering form, and the By form alone states an author edge". Is that reading correct?
18. The error messages of the two packages and the binder are in the dialect. An example from $Chemistry is "Nothing stands at look 2 — $Card draws 2.", for which the team proposes "$Card has no look 2. It has 2 looks." Another is "$Card was told where it belongs by nothing that draws it.", for which the team proposes "The `on` prop of $Card was not written in the view of a chemical." An error message is a string of the code, and tests assert many of them. Does he approve a rewrite of the error messages, with their tests?
19. Two phrases in the comments of $Chemistry. What does "so persisted things can be the first referents" mean for the hydration cache? What did "`held.concat(made)` and `held.concat(other)` mean the same thing at the seat that matters" state about `$Block.concat`?
20. The subtitles of the Reference Manual. Each of its 35 chapters had a subtitle in one form, for example "Which Describe Themselves" for On Chapters, "Which List Themselves" for On Contents, "Which Name Their Books" for On Covers and "In Which This Library Is Written" for On Languages. On 28 December the team replaced each one with a plain description, for example "The Parts and Chapters of a Book, in Order". The series was a deliberate pattern, and the team did not ask him before it replaced the series. Does he want the old series, the plain descriptions, or subtitles that he writes? The purge log has each old subtitle. **Answered in part.** On 2026-12-27 he had written of the old subtitles: "No we need to get rid of that eventually." The removal stands. The question that remains is whether he reads the 35 plain descriptions or writes the subtitles himself.

## 11. The tools beside this chapter

- [prose](15-plain-writing--prose.mjs) prints or counts the text of the chapters in a folder: `node 15-plain-writing--prose.mjs show library/design`.
- [apply](15-plain-writing--apply.mjs) applies a JSON list of edits. Each edit has a file, the old text and the new text, and the old text must occur exactly once in the file. The tool appends each applied edit to the log. The word `dry` after the file name rehearses the edits without writing.
- [phrases](15-plain-writing--phrases.mjs) counts twenty patterns of the dialect by book, in the chapters and in the .lib notes.
- [widths](15-plain-writing--widths.mjs) compares every changed abstraction figure with the last commit and lists each line that is wider than the widest line of its block was.
- [the purge log](15-plain-writing--log.jsonl) contains the old and the new text of every edit of 28 December to a book or a README: 651 edits in 134 files.
- [comments](15-plain-writing--comments.mjs) has four modes for the comments of code. `show <files>` prints every comment line of a file with its line number and the two lines of code after it. `scan <folder> [lines]` counts the comment lines that match a pattern of the dialect outside a quotation. `apply <edits.json> [dry]` replaces ranges of comment lines and refuses any range that contains code. `strings <folder> [lines]` counts the sentences in the string literals of the code, without tests, that match a pattern.
- [code](15-plain-writing--code.mjs) compares every changed source file of a folder with the last commit, with the comments removed: `node 15-plain-writing--code.mjs library/.public/package/.binding library/.public/.binding`. The second folder is optional. With it, the tool also requires each changed file to be identical to the file at the same path of the second folder.
- [the comment log](15-plain-writing--comment-log.jsonl) contains the old and the new lines of every comment edit: 837 edits in 104 files, of which 526 are in 78 files of the binder and 311 are in 26 files of $Chemistry. The binder entries name the files of the running copy, and the same files are in the master.
- [notes](15-plain-writing--notes.mjs) has four commands for Markdown notes.
  - `scan <folder> [lines|hits|files|count|grams] [wide|full]` counts the lines that match a pattern of the dialect outside a quotation, a code span and a link destination. `hits` prints each match with the words around it, `grams` counts each match with the word before it and the word after it, and `lines full` prints each matching line whole. The default patterns leave out the verbs for the actions of a person (ask, say, tell, know, want, give, take, keep), and `wide` includes them.
  - `apply <edits.json> [dry]` applies two forms of edit. The first form replaces a range of lines with new lines, and the tool refuses a new line that contains an em dash. The second form replaces phrases inside one line, and the tool refuses a phrase that does not occur exactly once in that line.
  - `replace <folder or note> <table.json> [dry] [quiet]` applies a table of replacements. The team applied two tables to the .lib notes and undid both (section 8). Do not use this command on prose. A row of the table is a regular expression and its replacement, and the rows are applied in order. The command prints each change and the number of changes of each row.
  - `dashes <folder or note> [dry] [quiet]` replaces each em dash by a rule. A dash after a leading term in bold or in code becomes a colon. A dash between a quotation and the name of the speaker or a date becomes a comma. A pair of dashes in one sentence becomes a pair of parentheses when the text between them has a comma, "and" or "or", and a pair of commas otherwise. One dash becomes a semicolon before a pronoun that starts a clause, a comma before a conjunction, and a colon otherwise. A dash alone in a table cell becomes a hyphen. The command changes a heading only when no link under `library` or `.claude` points at the heading.
  - `replace` and `dashes` do not change a quotation in double quotation marks, a code span, a link destination, the text of a link, a metadata line, fenced code, a block quotation, or a string of the code that the note cites word for word. With the word `quoted`, `scan`, `replace` and `dashes` include each line of a block quotation that opens with bold or italic text. All three skip a folder named `projection`.
  - The tool appends each edit of a file in the repository to [the note log](15-plain-writing--note-log.jsonl), with the old line and the new line. The log has an entry for every changed line of 316 notes of the library and 68 notes of $Chemistry. It includes each line of the two table passes and each line of their undo. The tool appends each edit of a file outside the repository to a log beside the file of edits, so the text of a private note is never copied into the repository.
- [quotes](15-plain-writing--quotes.mjs) compares a note, or a folder of notes, with a copy from before the edits: `node 15-plain-writing--quotes.mjs <copy> <notes>`. It lists each quotation of 24 characters or more, each anchor and each link destination of the copy that the note does not have, and each em dash outside a quotation.
- [cited](15-plain-writing--cited.mjs) reads every string literal of 24 characters or more from the code under `library`, and lists each note that cites a string fewer times than its copy does: `node 15-plain-writing--cited.mjs <copy> <notes>`.
- [the first table](15-plain-writing--table.json) and [the second table](15-plain-writing--table-2.json) are the two tables of replacements that were applied to the .lib notes and undone. They stay as the record of a method that does not work for prose.
- [context](15-plain-writing--context.mjs) has three commands, for a Markdown note and for a chapter in TSX. `show <file or folder> <regular expression>` prints each match with the title of its book, the title of its chapter, its section, the type of the text (a paragraph, a list item, a block quotation, or the element in TSX) and the whole paragraph. `audit <log.jsonl> <part of a path> [kinds] [first edit] [number of edits]` prints each logged edit with the same context, the old text and the paragraph as it is now. With `kinds` it only counts the edits by the type of text. `edit <edits.json> [dry]` replaces one piece of text. Each edit states the title of the book and the title of the chapter, and the tool refuses the edit when a title is wrong, when the old text does not occur exactly once, or when the new text adds an em dash. The command appends the edit to the purge log or to the note log.

A path given to a tool is written from the root of the repository. The notes tool also accepts an absolute path.

The workbench does not reload a file beside a chapter when that file changes. Save the chapter again after an edit to a figure, a JSON file or an example beside it, and the workbench then serves the new text.

A hidden chapter (`.cover.tsx`, `.synopsis.tsx`, `.table.tsx`) needs one more step after an edit while `library/design/1.1-books~content.html` is beside Books. The workbench checks the whole library when it compiles a hidden chapter and refuses a file that no chapter inserts. Move the page out of the library, request every hidden chapter from the workbench, and move the page back.
