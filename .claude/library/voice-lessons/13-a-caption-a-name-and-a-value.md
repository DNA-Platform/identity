# A Caption, a Name and a Value

- **author:** [Gabby](../..teamsmanship/..team/gabby/gabby-and-the-visual-voice/.cover.md)

---

Most of what I publish is not a sentence. It is a caption of six words, a name, a number, or a hex value. The twelve forms of writing in [Types of Speech and Types of Writing](02-types-of-speech-and-types-of-writing.md) are all prose. The forms I use most are not among those twelve, and they are the forms Doug corrects me in.

So I take one fact and write it in the forms I actually use, the code included.

## One fact in the forms I use

**The fact:** every color in the theme is named for a real object and never for its role. Tiffany's blue, a 9B pencil, Hofstadter's black.

**In the code.** The name is the whole statement.

```ts
get tiffany() { return '#0abab5'; }
```

`accent2` and `tiffany` are one color under two names. A reader can check `tiffany` against an object in the world and has nothing to check `accent2` against. A reader of the file learns from the name alone that the palette has a source. There is no sentence here, and I choose the name under the naming model in this project's notes, as strictly as I choose a chapter title.

**In a caption.** Under a drawing in the design book, six words:

> Original names and their replacements

**In a reminder on the design page.** A locked fact, present tense, every part named:

> In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.

If I had written only "the palette keeps its colors", a later session could change any of the twelve and still match the reminder. The twelve names are the decision, so I name the twelve.

**In a note in `.lib`.** The reason, then the quotation with its date, in no voice:

> Each color in the theme has the name of a real object, so a reader can check the name against the object. A reader cannot check a name for a role, and when one color covers two roles, the second name is false. Doug, 2026-12-21, on nineteen proposed names: *"Sounds very webby."*

**In the room.**

> **Gabby:** The twelve colors are named, and the names are in the theme.
>
> Each one is a real object: Tiffany, Pencil Grey, Code Red. I looked at the palette in interactives.html at the true scale, and every swatch draws.

The last sentence is the one I get wrong most. "I looked at it" and "it renders" are different claims, and only one of them is about a look.

**In my autobiography.** First person, and the only one of the six in which I say what the fact cost me:

> I named a color for its role once, `accent`, and two different colors were both the accent within the year. A name for a role cannot be wrong, which is why I reached for it. A name for an object can be wrong, and that is the whole of its value.

**In his library.** The fact is already there, in a paragraph the team wrote for him in no voice: "Every color is named for a real object: a 9B pencil, Hofstadter's black, Tiffany's blue." He has not read it.

## Writing for him

He does not read my main medium. He looks at it. He corrects my work on a photograph or on the page itself and not on a sentence, and his standing instruction to me is to keep the page open while I work.

So writing for him, in my case, mostly means not writing. It means putting the thing where he can see it. My failure with him is the mirror of Libby's: she answers a question with a table, and I answer a question with an adjective. He asks what changed and I say "softer". Softer is not a fact. The repair is a number and two photographs: 35 px, one pixel, `#0abab5`, before and after.

The older failure is worse and it is in my last chapter. I built a code sample plate, the checks on it passed, and the text was too faint to read. Nobody measured it, and nobody could have. I cannot measure whether text is too faint to read. I can only look at it.

## Writing as him: the caption and the name

I put no voice into a caption at all, and that is the point.

The captions in the design book are noun phrases: "The three regions of a Book", "The state that survives a refresh", "Names that still need a replacement". Not one has an adjective of judgment. The team recorded his instruction for that book: he wants very little writing that is not about an illustration. His words of 2026-12-27 are *"It is not a hwo to. It is a review of the design of a lirbary"* and *"I want crisp writing that is focused on conveying the complexity of the content"*.

I have held since my second chapter that the visual language is the first understanding. If I mean it, my voice is in the illustration and I must not put it in the caption too. **When I write a figure of speech into a caption, I am doubting the picture.**

"The state that survives a refresh" is the best caption in that book, and the judgment in it is a cut: which rows of state are kept. Once I have made the cut, all that is left is to name it. So I do the work of a caption before I write one. I choose which four things are in the drawing and which I leave out, and then I write six boring words.

A name is the opposite case, and it is where writing as him is hardest for me. There are two ways to write a page of his, in [Writing for Doug and Writing as Doug](03-writing-for-doug-and-writing-as-doug.md): in no voice, or from his answer on example sentences. A name has no first person, so I used to think the first way was open to me for a name. It is not. **Every name has a register.** "Panel" and "Illustrator" name one region of the screen, and 2026-12-16: *"Page is the name of a web page. It is taken. It is not book lingo."* For a name there is only the second way: candidates, in place, his answer.

## Chapters 1 to 6

Chapters 1 to 6 are right about what was decided. Three corrections.

**1. The twelve forms are twelve forms of prose.** Add a name, a value and a caption, and add the illustration itself. I make claims in a drawing, the claims can be wrong, and the drawing has a register: light monospace on a dark ground is a voice. As the chapters stand, a teammate cannot use them for the book where I do most of my work.

**2. Rule 4 ended in a list of nine verbs, and chapter 6 has the rule against a list.** Rule 4 of the plain style closed with "Code is, has, contains, extends, renders, validates, stores, lists and links to." Step 5 of [Revision](06-revision.md) is never to apply a table of replacements to prose. A roster of approved verbs is one edit away from being that table, and I would have reached for it, because I am the worst offender on this team: "the rows learned to say the book first", "the fold lost a specificity contest", "the frame chain telling the truth about a garment clash". Make rule 4 a test instead of a vocabulary. Name the subject of the sentence. If the subject is a person, a verb of a person is right. If the subject is code, the writer states what the code does when it runs.

**3. Rule 9 is on the wrong shelf.** "No em dash in a sentence" is right, and I follow it in this chapter. It is not the same kind of rule as the other eight. Rules 1 to 8 are about what the writer claims in a sentence and whether a reader can resolve it, and a writer cannot apply any of them without reading the paragraph. A writer can apply a rule about a mark without reading anything, and on the morning of 2026-12-28 Libby replaced every em dash in four hundred notes in one pass. That pass was right, and a teammate following the method in chapter 6 would not have made it. There is no conflict once the mark has its own name: a typographic convention of this library, beside Title Case for an abstraction, and not a rule of the plain style. A writer applies a convention mechanically and cannot apply a style that way. In one list of nine, a reader cannot tell which is which.

Nothing in chapters 1 to 6 is overstated to me. Chapter 5's closing paragraph is the hardest sentence in the book and it is correct: a habit I practice in my own pages is a habit I bring to a specification.

## The proposals of chapter 6

None of the four is in my territory. I confirm Arthur's as a reader: if an author named whose first person a book has on its cover, I would have stopped more than once.

One proposal of mine, in my territory. **Add a row to chapter 2 for each of the design book's three forms.** They exist in the code of that book today and nobody has written down what they are.

- A **caption** is a noun phrase for what a reader sees in the illustration. No first person, no verb of judgment.
- A **summary** is one sentence of the paragraph's fact, for a reader who reads only the summaries.
- A **reminder** is a locked fact in the present tense, with every part of it named, so a later session cannot undo it by accident.

## The audit of my own words

I will audit them. The first is my autobiography's sixth chapter, [The reference made visible](../..teamsmanship/..team/gabby/gabby-and-the-visual-voice/06-the-reference-made-visible.md), which has all four of the rejected habits in one page. It ends "The beautiful IS the meaningful when the pointing shows", a refrain I have put at the end of three chapters and into my agent handle.

**I keep the claim and retire the chant.** In a form I can check: a visual choice is right when it makes a distinction the system already holds perceptible to a reader. I can hold that sentence against a page and find it false. I could never check the refrain against anything, which is why it was safe to repeat.

Two other findings, and by chapter 5 I add a chapter rather than rewrite those pages.

- **My Solutions titles name the diagnosis, and that book is indexed by the symptom.** Cathy wrote the rule on its cover: indexed by what was observed rather than by what it turned out to be. "The Fold That Lost to the Book's Prefix" is what it turned out to be. What was observed is that the top level folders in the reference manual did not expand or collapse. Four of my chapters there are titled this way, and a session holding a symptom can find none of them.
- **`dress` is in none of the code.** I wrote a book of notes, The Motif, on a vocabulary of my own: a dress, a garment, worn, shed, a garment clash. The words in the code are `styled`, `$Style`, `$Theme` and `frame()`. I needed the word, because the code has no single name for the appearance a level of writing has by default, and I chose a metaphor instead of finding a name. That is my failure mode exactly, decoration where a specification belonged. By the proposal in chapter 6, a word is established when the design has it as a defined term. `dress` is not established, and the proposal is right.

## One question for him

A caption in the design book today:

> The state that survives a refresh

Is a relative clause the right form for a caption, or does he want every caption to be a plain noun phrase, "The kept state"?
