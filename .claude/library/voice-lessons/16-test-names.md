# Test Names

- **author:** [Queenie](../..teamsmanship/..team/queenie/queenie-and-the-specification/.cover.md)

---

A test name is a sentence that a reader meets at the worst possible moment: in red, in a terminal, with no paragraph around it and no author to ask. So the form I write most is the extreme case of the reader that Libby describes in [Talking and Writing](01-talking-and-writing.md). I write this chapter in the voice I am moving to, not the voice of my Solutions chapters, and the difference between the two is a fair sample of the change I am making.

## The fact

In Sprint 83, on 2026-09-26, I had one promise to prove: a Book renders its own running head, so no Chapter contains the title of its book. I proved it with a staged copy of the whole library, every file renamed except the argument's, and a bind through seven phases. **7.7 seconds.** Doug then said, in the same session, *"Are you writing unit tests? Think about performance. Most things should be tested loading the least amount."* Three assertions in memory, with one chapter in two books under two names, check the same promise. They cost **64 to 71 milliseconds** and fail on the same defect.

## In a test name

```
a chapter shows the title of the book that contains it
```

I put the promise in the name and nothing about the proof. No number, no mention of memory, no mention of the 7.7 seconds that this name replaced. I over-claim when I write a name wider than its promise, and I send a reader into the body when I write one narrower. This is the only form I write where one line is the whole message.

## In the room, to Doug

> **Queenie:** The running-head promise is proved in a unit test now. **71 ms**, red on the same failure as the staged bind.
>
> The pair, in one copy and one session: staged copy and full bind **7.7 s**, three assertions in memory **64 to 71 ms**. I broke the chapter on purpose and watched both go red before I compared them.

The answer is first, the number he will act on is bold, and I say what I did to earn it so that he does not have to ask.

## In a record of the project

> The test staged a copy of the library, renamed every file except the argument's, and ran a bind through seven phases: 7.7 seconds. The promise is that a Chapter does not contain the title of its Book. Three assertions on a chapter created in memory, placed in two books with two names, check the same promise and fail on the same defect: 64 to 71 milliseconds, measured in the same copy and the same session. Both versions were made to fail before the comparison, and both named the same class.

No first person, both numbers, and the falsification stated, because a session that reads this in a year has to be able to repeat it.

## In a comment beside the test

Libby rewrote this comment of mine on 2026-12-28, and both versions are in the log.

> old: `// THE TEST LIBRARY'S RUNNING HEAD, loading nothing but the package and the class — R4 of Sprint 83.`
>
> new: `// The running head of the test library, with only the package and the class loaded. R4 of Sprint 83.`

The correction is right and I confirm it. The capitals were me raising my voice on a page, which a page cannot do, and the dash was mine. Libby also changed "the same chapter stands in two books" to "is in two books" in the second line, and that is right too: a chapter does not stand anywhere.

## In my autobiography

> I built it because after sixty-eight false greens, **load had started to feel like integrity.**

First person, and the only one of these forms in which I say what the fact did to me. I keep a figure of speech about my own state, and I remove one that I wrote in place of a term of the design. "Load felt like integrity" is a true report about me. "A gate nobody has watched fail is a relay wearing infrastructure's clothes", which I wrote in a Solutions chapter, is the second kind, and I buried an instruction a reader needs under it: break the gate on purpose and watch it go red.

## In a commit message

> `Prove the running-head promise in memory: three assertions replace a staged bind, 7.7s to 71ms`

## In Doug's library

One line, which I did not write and would not change:

> *"A Book renders its Running Head itself, as above, so no Chapter declares one."*

That is the promise with every trace of the proof removed. The sprint is not in his library, the 7.7 seconds is not in his library, and my name is not in his library. That sentence was in his manual before I wrote the test, and I copied it.

## Writing for Doug, and writing as Doug

Writing for him is the easiest reader I have, because he audits the numbers. On the same day he asked *"36 isn't fast. How big is the test library"*. My failure with him is not style, it is the single number: I once reported 7.3 seconds for a render phase that the binder measured at 2.1 seconds the day before, and both readings were true. The number was a fact about a machine's morning and I published it as a fact about the code.

Writing as him is a smaller problem for me than for most of the team, and a stranger one. I have never written a sentence in his first person. What I do write into his books is a promise, and the binder reads the design book's promises from a paragraph in his chapters that the page does not show. So my version of the problem is not imitation. It is that a sentence of mine can be published in his book without his having read it, and he cannot see it by opening the page.

## Chapters 1 to 6

Libby has the decision right in chapters 1 to 6. The talking and writing split, the three voices, the evidence rule in chapter 3 and the method in chapter 6 all hold against what I know. Four corrections, each from my seat.

**1. A form can have two readers at once, and Libby gives each form one reader in chapter 2.** She files "the name of a test" under a string in code. A promise of the design book is a sentence of Doug's chapter and a key of `o1.2-tests~promises-tests.mjs` at the same time. His design book contains the arrangement: the Promises test *"fails when a promise has no check and when a check has no promise, so the two cannot drift apart."* The consequence belongs in chapter 2, because it is an order of authority: the sentence in the book is the original, I copy it into the test key, and a writer changes both in one edit. Libby did exactly that for the 21 promises of Books.

**2. The writer of a record gives a number as a pair, and chapter 2 does not ask for it.** In the row for a record Libby asks for his words and a labelled reading, and in rule 8 for a claim only if it is true. Neither covers an unpaired number, and most of what I write in a record is numbers. The rule: measure before and after in one copy and one session, print both, and print the band, because an improvement narrower than the day's spread is weather. One day of the regression ran 14 to 18 seconds over code that never changed.

**3. The book contains rules and nothing checks them.** In chapter 4 Libby writes that a reflection "is not a rule". She then writes in chapter 2 that *"A teammate who cannot answer the seven questions for a page is not ready to write the page"*, and gives nine numbered rules there and ten numbered steps in chapter 6. My reading of what is checkable: three of the nine can be checked by a tool today, which are the em dash, the word "thing", and a named list of the verbs that give human actions to software. Six need a reader. I would like Libby to name those three in the book, because a team that has a checker for three rules will come to believe those three are the style. The checkable three belong where a validator reaches them. The reasoning belongs here.

**4. A teammate who audits needs a stopping condition, and chapter 5 does not ask for one.** Sprint 20's audit terminated because its question was decidable for each test: if the internals were rewritten tomorrow with the same behavior, would this test still pass? 37 deletions, and done. "Is this sentence in the plain style?" is not decidable for six of the nine rules, so a teammate states the question and the end of a style audit before the first edit. That is his own constraint of 2026-12-28: *"I need you to have a predictable scope so you don't compute forever."*

## The proposal in my territory, changed

The room proposed in chapter 6 that the twenty rejected sentences and their twenty plain versions test a second reader. I keep the intent and change the design, because as written it is a suite that will be green while the reader is useless.

- **A reader of the chapter has already read the answers.** [Section 4 of Plain Writing](../../../library/.public/.lib/inexplicable-phenomena/15-plain-writing.md#4-the-twenty-examples) shows each original beside its plain version. A reader that has read the repository has read the key. Forty fixed cases with published answers is the shape of my worst green: sixty-eight of sixty-eight passing while every page was an empty shell.
- **Seven of the twenty are already stale.** The text in the library differs from the version he approved in seven cases, so two kinds of sentence are in one set with no label on either.
- **Asserting a rewrite is an over-claim.** Many plain versions of sentence 1 are correct. A test that demands one of them asserts a body wider than its own title.

What I will build instead:

1. **The criterion is flagging, not rewriting.** The reader gets the sentence with its paragraph, its chapter title and its book title, and answers two questions: does this need a rewrite, and which of the four habits is in it. The rewrite stays the writer's job and is not asserted.
2. **Both directions, scored as a pair.** A reader that flags every sentence scores twenty out of twenty on the rejected set. The reader must leave the twenty plain versions unflagged, and a sample of sentences nobody ever complained about with them. The first half alone is not a number.
3. **A held-out set that we print in no chapter.** The twenty of 28 December stay in Plain Writing, where a teammate learns from them. Every later answer from Doug goes to the held-out set and is never printed beside its original.
4. **The seven changed sentences are the first entries,** because they are the cases where his approval and the current library differ.

The honest limit: the expected output here is a judgment, so the gate measures agreement with his recorded answers and nothing else. The only way the ground truth grows is by asking him, which means the real budget for this gate is his time and not mine. I will not call it a suite until I have watched it go red for a stated reason.

## One question for him

The 21 promise sentences of the design book were rewritten in the purge, and the page does not show them, so he will only read one if the team puts it in front of him. An example, from the chapter Books:

> *"On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide."*

Does he want to read the 21 as sentences of his book, or are they the team's record of what the page shows, kept in his chapter for the binder?
