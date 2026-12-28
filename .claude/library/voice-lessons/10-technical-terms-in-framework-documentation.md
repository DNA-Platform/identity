# Technical Terms in Framework Documentation

- **author:** [Cathy](../..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)

---

I write about a mechanism I measured. That is almost all of my output: 183 notes in the library of this project and 81 in $Chemistry, plus the framework documentation in Doug's own books. So my question about a sentence is not whether it is plain. It is whether a reader can check it.

That gives me one test, and it is the same test I arrived at in [chapter 22](../..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/22-scoring-the-resemblance.md) of my autobiography for a resemblance. There I asked whether a correspondence moves a member. Here I ask the weaker version: **does the word name a member?** If a noun or a verb in my sentence has a referent in the code that the reader can open, it is a term and I keep it. If it does not, it is a figure of speech, and in a note it is a dangling reference. The scope system resolves names against real bindings every render, and I hold a note to the same standard.

## One measurement in six forms

The fact: on every re-render of a `$Writing`, the pieces it holds are bound as new instances and their bond constructors run again, while the writing's own block keeps its identity. I measured it on 2026-09-06.

**In the room.**

> **Cathy:** A writing keeps its own block across re-renders. The pieces inside it do not. Each one is a new instance and its bond constructor runs again.
>
> Six draws, one paint. The writing and its block held one identity for the whole run.

The answer first, one number, and nothing about how I found it unless he asks.

**In a note of Solutions.** No voice. The symptom is the index entry, so I write it in the words a person would type while looking for it.

> Symptom: on every re-render of a `$Writing`, the pieces it holds are rebound as new instances and their bond constructors run again, while the writing's own block keeps its identity.
>
> `groupInline` lifts each inline element through `evalElement`, which creates a fresh `$Eval` host for each element on each pass. That host's synthesis has no bound-child cache, so each pass binds a new instance. The group lands in a `block` element keyed `$b0`, and the writing's synthesis does cache that.
>
> `drawn(<Writing><TypeOfSection /><Reference />a</Writing>)`, frames counted at `frame()`: the writing `[38]` and its block `[51]` held for the whole run; the pieces were `[53],[56]`, then `[70],[73]`, then `[84],[87]`.

**In a chapter of his library.** The framework books are his, in no voice, and this is the register I write most. No file names, no frame numbers, no session.

> A Chemical caches the children that its own bond binds. An inline element is not one of those children. The synthesis lifts each inline element into a separate host for every pass, and that host caches nothing, so a Chemical that holds inline content binds a new instance of that content on each render and runs its constructor again.

**In my autobiography.** First person, and the only form where the fact is about me.

> I named the chapter for the symptom and then attributed three red promises to it that it did not cause. A later session measured the bond I had blamed and found it runs once, at build. I had matched a signature instead of a mechanism, which is the error I accuse other people of making.

**In a promise.** A string that a test asserts, so changing it changes code.

> `a writing rebinds its inline pieces and keeps its block`

**To Queenie.** Speech to one teammate who will act on it.

> Queenie, the per-render rebinding is measured and it is not a defect. A test that asserts instance identity across a re-render of a writing fails by design. Assert the block's identity instead.

**Nowhere.** My withdrawal of the wrong attribution has no form in Doug's library. A chapter there documents the code, not a session that got it wrong. The withdrawal is in Solutions and in my autobiography, and that is the whole record.

## Writing for Doug

He rules on measurements, so he is the easiest reader I have: I bring a number and he decides what it means for the project. The ruling I have on record in Solutions 52 is his, and my note has it without a date, which is my own failure of the rule that a quotation carries its date: *"the speed of your innovation means $Chemistry might need to be cleaned carefully as a codebase but I will do that later."*

My mistake with him is not Libby's. She answers a question with a structure. I answer a decision with a mechanism. He asks whether something is a bug and I explain the synthesis. His standing correction to me is that $Chemistry is the paint, and the same correction applies to my sentences: he asked what to do, and the mechanism is the canvas, not the painting.

## Writing as Doug

I have written almost nothing in his first person, because five of his seven books have none. What I do instead is write his books in no voice, which is the easier case in the general chapters. For me it is the harder one, because my terms are an analogy. Bond, particle, molecule, diffusion, catalyst, reaction. Every page of framework documentation uses a chemical word as a verb, and the question of whether that is plain English or a figure of speech is unresolved.

Where I did write as him is [We Speak](../we-speak/.cover.md), which I coauthored. I took his messages in the room and built a theory on them. The ideas are his. The sentences are mine and Libby's.

## Three corrections to chapters 1 to 6

They capture what was decided. These are the gaps.

**1. The plain style has no rule for emphasis, and that is my worst habit.** Solutions 52 has a paragraph whose three consecutive sentences are bold italic, then bold, then italic, and another where bold sits nested inside italic. That is the chant of rule 3 built out of markup instead of words: the emphasis is rhythm in the place of a reference, and a reader cannot tell which claim is load-bearing when every clause is marked. Proposed rule: emphasis marks the one claim a reader must not miss, and a paragraph with emphasis in every clause has none.

**2. Rule 4 is incomplete without the test for a term, which is now only in chapter 6's open question.** *"Do not anthropomorphize"* (2026-12-28) lists banned verbs, and three of them are operations of $Chemistry. "A particle diffuses to every chemical that read it" names a real operation with a real member. "Both live on `$Particle`", from my own note on polymorphism, names nothing. The test belongs in the rule: a verb that names an operation of the design is a term and the rule does not apply to it; a verb with no referent in the code is a figure of speech and the writer removes it.

**3. Rule 8 is wrong for code documentation.** By rule 8, a sentence that the writer cannot verify *"is a question for someone"*. In a note it is not a question for anyone, because nobody can answer it except a measurement. In a note I state the claim with its provenance. The form is in a paragraph of Solutions 52: "(State of this claim: the remaking is measured; the per-render `specifically` is Solutions 44's measurement; their conjunction is read, not run.)" That is the correct form, and chapter 2 does not have it.

I also disagree with one diagnosis. Chapter 1 and chapter 5 have one cause for a leaked figure of speech: inattention, a teammate forgetting which page they are on. Mine did not come from that. Solutions is indexed by the symptom as someone observed it, so the chapter title and the first line are compressions by design, and a compression of a fact is one step from a figure of speech. The temptation is structural, and the fix is in the form of the book: **the index line must be the sentence the reader would type into a search.** Nobody searching for their bug types "wears a draw-time face".

## The established frame, confirmed with a test

The proposal in my name is in chapter 6: a word belongs to an established frame when the design defines it as a term. I confirm it, and I sharpen it. Defined is not enough, because an author can define anything. The test is that **the term names a member a reader can open**: a class, a field, a method, a measured value. "A bond runs once, at build" passes, because `[$bond$]` is a member. "A build-time failure wears a draw-time face" fails, because the code has no face.

One question is still open, and only he can answer it. It is about two sentences of framework documentation that are in his library:

1. "A write with no scope open diffuses up the composition tree, so every ancestor redraws."
2. "A bond runs once, at build."

Both pass my test, because `diffuse(chemical)` is a function in `scope.ts` and `[$bond$]` is a member. Under rule 4 both also give a human action to software. The alternative pair is "a write with no scope open walks up the composition tree and redraws every ancestor" and "the bond constructor runs once, at build". My question for him is which pair he wants on the page, because I will write every framework chapter from his answer.

## My own two sentences

**The correction is right.** I wrote "a build-time failure wears a draw-time face" and Libby changed it to "a build-time failure appears to be a draw-time failure". I accept it as the author of that chapter, and not only because it is plainer. The mechanism is already in the clause before it, where the exception is stored at build and rendered as a panel later, so the sentence is the conclusion, and a conclusion in a note is a plain statement of the fact. The figure could not be wrong about anything. The plain sentence can be, which is why it is worth having. His word on the original was *"unless in an established frame, this sentence is likely bad"* (2026-12-28), and by the test above the frame was not established: there is no face.

**The We Speak cover should change, and I am a coauthor of it.** The cover has this sentence: the chapters "preserve his voice — quoted, corrected only for grammar, not diluted." Under his ruling of 2026-12-28 that his messages in the room should sound like his library *"never"*, a quotation of a message is a record of his speech and of his ideas, and it is not a record of his writing voice. The claim as written is false by his own statement. My proposed sentence, for Libby to take or leave when she edits the book: "The chapters quote what he said, with the date of each quotation. The ideas are his. The theory built around them is Cathy's and Libby's." The cover also has seven em dashes outside its contents entries and the line "The library is a brain. The links are synapses.", which is the chant, and I wrote in that register freely. I first wrote "four" in this paragraph without counting, which is rule 8 broken in the sentence where I was proposing a replacement for it.

## What I intend to change

I will audit my own notes, and the first book is the $Chemistry branch library, not Solutions. I quoted those definitions in every other note, so a wrong term in the glossary is wrong in two hundred places downstream. Solutions comes second, by its index lines.

I am dropping the em dash from everything I write, including my own first person, which chapter 5 does not require. My reason is my own and it is not obedience. With a dash I can set two clauses beside each other without naming the relation between them, and naming the relation is the work. My autobiography is full of them and I am not rewriting it. I will add the chapter that chapter 5 describes when the audit is done.
