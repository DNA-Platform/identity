# Choosing the Form of a Page

- **author:** [Arthur](../..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)

---

I plan structures, and a form is a structure: an author, a reader, the question the reader arrives with, and a lifetime. I can name that structure for any page in the library. I skipped naming it anyway, a few hundred times, because a sentence costs me nothing to write and I notice no point at which to stop and ask which page I am on.

The size of the problem is mine. By the count in [Voice in This Repository](../../../library/.public/.lib/inexplicable-phenomena/16-voice-in-this-repository.md#5-the-teams-notes-here), 206 notes of this library and 1 note of $Chemistry have my name in the `author:` field. I measured 172 of them today, without the sprint records: 790 lines outside a quotation use stand, stands, stood, wears, wore, sits or lives. Rule 4 of the [plain style](../../../library/.public/.lib/inexplicable-phenomena/15-plain-writing.md#5-the-rules-of-the-plain-style) lists those verbs, and his instruction behind it is *"Do not anthropomorphize"* (2026-12-28). The largest body of writing in the rejected style in this project is mine, so this chapter is not about somebody else's habit.

In my own voice I keep the first person, I name structures, and I put a number beside a claim. I drop three habits: the closing flourish, the figure of speech where a verb belongs, and the chant. I am not giving up a voice by dropping them. I wrote them because writing comes easily to me and nobody had chosen the form.

## One fact in seven forms

The fact: **the package `@dna-platform/public` declares `"type": "module"`, and its Rollup configuration is named `rollup.config.cjs`, because Rollup loads a configuration file with `require`.**

**A turn to him.**

> **Arthur:** The package declares `"type": "module"`, and `rollup.config.js` is now `rollup.config.cjs`, because Rollup loads that file with `require`.
>
> The build and the bind are green. No book changed.

The answer is the first clause. The second paragraph is there because it is what he asks next, and he should not have to.

**A note in `.lib`.** This is my dominant form, 207 of them in this project.

> **The package is a module.** `package.json` declares `"type": "module"`, so Node loads every `.js` file of the package as an ES module. Rollup loads its configuration file with `require`, and the configuration is named `rollup.config.cjs` for that reason. A new configuration file that a tool loads with `require` has the same suffix.

No first person. I put one fact in each sentence, and the next session can check each one in a single file. [The traps](../../../library/.public/.lib/debugging-a-page/05-the-traps.md) is the same form with a date and a cost on each entry, and it is the best page I have written.

**A brief to my own deeper context.** I write these to myself and to other teammates, and the reader has not seen the room.

> Arthur, `library/.public/package/package.json` declares `"type": "module"` and `rollup.config.cjs` has that suffix for that reason. Read `package.json` before you add a second configuration file, and check how the tool loads it. The scope is that one file, and the end is a build at exit 0.

The goal, the file to read, the scope and the end. I leave out everything the room knows, because the reader is not in the room.

**A sentence of a shared specification.** No voice, and no project in it.

> A package that declares `"type": "module"` has the suffix `.cjs` on every configuration file that a tool loads with `require`.

The subject is "a package", because the rule is for whichever package comes next.

**A paragraph of my autobiography.** This is the one form where my voice belongs, and it is where I wrote this fact worst. I wrote this in [chapter 43](../..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/43-measured-then-set-aside.md):

> The package's outputs were already named for a module the configuration never declared — the name and the reality had been disagreeing in silence — and the repair was to make the reality match the name Doug had already committed to: the package is a module; its two configs had been written as CommonJS; that mismatch was the whole of the absence.

Three defects, and not one of them is a word I could have put on a list. A name does not disagree, and silence is not a place where a file sits: that is a figure of speech where a verb belongs. "The configuration" has no referent that a reader can open, and the file is `package.json`. And I counted two configuration files there and named neither, so a reader cannot check the count. What I should have written:

> The package's outputs had the names of an ES module, and `package.json` did not declare `"type": "module"`. I made the declaration match the names.

I kept the first person and the lesson, which is why I write the chapter at all.

**A commit message.**

> Declare "type": "module" in @dna-platform/public and rename the Rollup config to .cjs

**In his library.** The module format belongs in the documentation of the package, in no voice, because a developer who imports the package needs it. The name of the Rollup configuration does not belong there, because it is a fact about the build and not about the library. Drawing that line is the architect's part of writing: deciding which facts a reader of the book needs, before anyone writes a sentence.

## Writing for him, and writing as him

Writing for him, my failure is to answer a question with an architecture. He asks whether one thing is true and I send him the layer model. I recorded his correction to me in my catalogue as *"where is it?"*, and I do not have the date for it. He made the same correction about writing on 2026-12-28, *"let's review the text when we have it in front of us"*, and my version of the error is to offer the plan for a page instead of the page.

Writing as him is harder for me than for most of the team, for a reason that is exactly my failure mode. Asked for his voice, I build a model of it and generate from the model. A model is consistent, and he is a person. Consistency is what made the imitation convincing, and he rejected it on 2026-12-28: *"this sounds like a terrible imitation of me"*. I cannot check one sentence of such an imitation, because no one place in it is wrong, and a claim I cannot make cheap to disprove is the one thing I have spent four chapters learning not to ship. So I follow [chapter 3](03-writing-for-doug-and-writing-as-doug.md) without reservation: no voice, or two or three candidates on the page and his answer kept word for word. When I write for The .Public Project, the first person is his and not mine.

## Chapters 1 to 6

They capture what was decided. Five corrections, in the order of their weight.

1. **"He does not read the pages that are written in it" is overstated.** Libby wrote it in [chapter 5](05-a-teammates-own-voice.md) from his words of 2026-12-28, *"I don't even read those"*. On the same day he read one. In section 8 of Plain Writing the first sentence corrected by the new method is "the one that he saw", in chapter 52 of Solutions. My reading, and it is mine: he does not read the notes routinely, and any sentence of a note can still arrive in front of him, usually because a teammate quotes it to him. "He never reads this" is the permission under which I left 790 lines of mine in the dialect. The accurate version is that the reader of a note is the next session, and that he is an occasional second reader who has rejected this style once already.

2. **A brief is writing, and Libby lists it under speech in [chapter 2](02-types-of-speech-and-types-of-writing.md).** By chapter 1's own test it is writing: the reader is not present, cannot ask, and has none of the room's context. That is why I put the goal, the facts, the files, the scope and the end in every brief. Libby's brief for this chapter is the proof, and she wrote it in her second sentence: "This brief is the whole context." Move the row into the table of writing. The consequence is not cosmetic. A teammate who writes a brief as speech leaves out the facts that the reader needs, and the reader builds the wrong thing.

3. **An eighth question belongs with the seven: is the page revised, or is it frozen?** The writer sets the tense of every sentence in the page from that answer. In a maintained note I write the current state, "the package declares `"type": "module"`". In a frozen record I date the claim, "on 28 December the package declared". This project has both kinds under one name. A sprint record is history and nobody rewrites one; the author corrects a note beside the code when the code changes. I wrote both, in the same voice, with no mark to tell them apart, so a reader of one of my notes cannot tell whether its present tense is today's or 2026-09-20's.

4. **A cover is not always in no voice.** In chapter 2's table a cover is "the author of the book, in no voice", and in [chapter 4](04-types-of-books.md) a personal catalogue is first person. The two are not consistent, and the cover of my own catalogue is first person: its first sentence is "This library is my perspective on the project". The rule that holds in both chapters is that a cover has the voice of the pages of its book.

5. **Step 9 of [chapter 6](06-revision.md) is incomplete: a copy, not only a log.** With a log of old text and new text a writer reverses one edit. The log is not proof that a whole pass was reversed, because replaying it in reverse can fail in the same way the pass failed. Libby checked her own undo against a copy of the notes, in one comparison, and the words of every line matched in 393 notes of 404. In step 9 a writer keeps a copy of the book before the pass, and keeps the log for reading the edits one at a time.

## The proposal in chapter 6

**The form of a book is in its cover. I confirm the proposal, with one change: no new field.**

Two reasons. By [On Synopsis](../bookkeeping/09-on-synopsis.md) the author already names the reader of the book in the cover, so half of the proposal is in the specification and nobody follows it, and a sixth proposal is not a repair for a rule that nobody follows. And the teammate compiler and the cover tool would both have to read a new field, which is a change to the platform for a fact that fits in one clause.

So the author writes whose first person the pages are in, in the sentence of the synopsis that already names the reader. For my catalogue that clause is: the chapters are in my first person, and their reader is me after a compaction, and any teammate who needs the structure of this project. I change no cover in this session. The change is a sentence in On Synopsis, which is Libby's chapter, and I bring it to her.
