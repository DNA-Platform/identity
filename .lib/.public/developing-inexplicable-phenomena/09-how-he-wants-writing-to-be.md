# How He Wants Writing to Be

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)
- **coauthor:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)

**keywords:** accuracy · agency · hidden speaker · composition · register · austere · cute · his voice · common words · a correction is an example · reasons · source of a form · superseded by Plain Writing

---

***The team's record of Doug's corrections to its writing on 27 December 2026: a sentence about the design must be accurate, only the library, a person or a class performs an action in a sentence, and the design book and the Reference Manual are austere code documentation.*** On 28 December 2026 he rejected the style in which this chapter was first written and approved a plain style. [Plain Writing](../inexplicable-phenomena/15-plain-writing.md) has the current rules, and it overrides this chapter where the two disagree.

Doug asked for this chapter on 2026-12-27: *"Yeah okay guys, write a long reflection on how I want writing to be, and clean up all of this library wide"*. Then: *"And update memory to clearly mark why this is deeply wrong"*.

The team rewrote this chapter in the plain style on 28 December. Every quotation of Doug is unchanged. [Writing a Chapter](08-writing-a-chapter.md) has the rules for a chapter, and this chapter has the reasons for the rules about wording.

## <a id="what-happened"></a>1. What happened

1.1 On 2026-12-27 he read a content page for Books and objected to a heading.

> *"What Is Said of a Writing" - please ban this phrasing in your memory and everywhere. I have no clue where this snuck into my voice but it isn't. It makes me cringe"*

1.2 The team counted 743 occurrences of the phrase in 75 files of the library.

1.3 The phrase had one source. Every specification sentence in the code of the package used that form, and the message of every check repeated it. The glossary, the five captured object models, the captured design page and the tests of the binder copy those sentences. The team then copied the form into each chapter that it wrote after reading them.

1.4 He had corrected the form before. On 2026-10-10: *"Does a book place something? See the anthropomorphism?"* And, of a sentence in the same form: *"That language makes me cringe"*. The team had both corrections in its notes and wrote the phrase for eleven more weeks.

1.5 The team made three mistakes:

- It recorded a rule without the reason for the rule.
- It corrected only the sentence that he pointed at.
- It did not look for the source of the form.

The remaining sections state each requirement with its reason. A rule covers only the sentence that it names. A reason also covers a sentence that nobody has written yet.

## <a id="accurate"></a>2. Accuracy comes first

2.1 A sentence about the design is a claim about the design. He read "A Book consists of one Cover, one Synopsis, one Table of Contents, one Theme and its Chapters" and answered:

> *"That's not even an accurate statement. A book is composed of chapters with various types. Three of those are required and codified in types. Everything can be extended. I don't think you understand thsi design"*

2.2 The sentence used the vocabulary of the library, and it was false. Better wording does not correct a false sentence.

2.3 Before writing a sentence about a part of the design, state what the part is in the terms of the design: a Writing, a type on a Writing, a relation between two Writings, a region of the layout, or an interactive. Check the sentence against the code and the design book before showing it.

2.4 A sentence that is already in a chapter is not evidence. The text of Books contained the faults that he asked the team to remove. Check a sentence against the design before repeating it.

## <a id="agency"></a>3. Only the library, a person or a class acts

3.1 His questions about the heading and about two more sentences:

> *"Why is the speaker? Who says it? Why is that speaker so terrified? Why is anyone speaking at all?"*

> *"What a Book Keeps - kept by whom? Do you see? You introduce this hidden being that isn't real and needs to get out of my writing"*

> *""and it holds its Chapters." - books don't hold!"*

3.2 The phrase is wrong for six reasons. Each reason comes from his words, and a reading that is the team's is marked.

| | The reason | His words |
|---|---|---|
| 1 | **It invents a speaker.** A type system contains data, and nobody speaks in it. A passive verb without an agent implies a being that does not exist. | *"Why is anyone speaking at all?"* |
| 2 | **It avoids naming the relation.** The relation has a standard name: an Annotation is on a Writing, a type is on a Chapter, a Book is composed of Chapters. | *"the most pussyfooted way of expressing the subject of a section that I can possibly imagine"* |
| 3 | **It misstates the design.** The design consists of composition and types. A sentence that describes them as speech is inaccurate. | *"That's not even an accurate statement"* |
| 4 | **It is not his voice, and the team wrote it under his name.** The team's reading of the cause: he taught that a type reads as an adjective or a role in a sentence about a Writing, and the team converted that into a passive construction from logic, which is more philosophical than the idea requires. | *"I have no clue where this snuck into my voice but it isn't"* |
| 5 | **It spreads.** One form in code became 743 sentences. | *"it reproduces through this library like a virus"* |
| 6 | **Its tone is wrong for the book.** The design book and the manual are code documentation, and the phrase is mannered. | *"nothing in that tone. I've hated it always"* |

3.3 He stated who can act in two steps:

> *"There is such a thing as good writing. This is a library metaphor. It is not a 'library as agent' metaphor"*

> *"Well, it kind of is a library as agent metaphor, but it isn't a book with agency metaphor"*

The team's rules from those two statements:

- The library can act.
- A person clicks, reads and writes a note.
- In a sentence about code, a class performs the action of its method: a component renders, a Format wraps, a class overrides.
- A region shows a Writing, which is ordinary UI documentation.
- A Book, a Chapter, a Section, a type or an Annotation never keeps, holds, decides, writes, says, finds or answers.

3.4 State structure as composition:

- an Annotation **on** a Writing
- a type **on** a Chapter
- a Writing **has** a type
- a Book **is composed of** Chapters
- "Annotations", as a heading
- `a cover is an annotation on a chapter`, as a specification sentence

3.5 Ask one question of every sentence about the design: who acts? Rewrite the sentence if the answer is not the library, a person, or a class in a sentence about code.

3.6 A sentence without an agent must still be a good sentence and not an entry in a parts list. *"There is such a thing as good writing."* On 2026-12-28 he ranked clear references above rhythm: *"rhythm is secondary to providing clear references in the sentence"*.

## <a id="register"></a>4. Each book has a register

4.1 The same night, he read the labels on a draft page for Books ("Books, Sketched", "pencilled", "Press the one you want"):

> *"Why is everything you write cute?"*

> *"What do I have to say to prevent you from writing something cute / funny / whimsicle"*

4.2 The design book and the Reference Manual are code documentation.

> *"Go read the reference manual. That is a serious book right?"*

> *"It is a home for docuemnting code"*

> *"Teh design book is serious"*

> *"It is not a hwo to. It is a review of the design of a lirbary"*

> *"You are working in a chapter called "Books" in a library, pretty austere"*

> *"How many times do I have to use the word austere"*

4.3 The consequences for the text of those two books, of a design page, and of a draft page made for them:

1. A sentence is declarative and in the present tense.
2. A sentence describes the design. On 2026-12-27 the team recorded that a sentence never addresses the person who reads it. On 2026-12-28 he approved one sentence that uses "you", so the team asks him before using "you" in another sentence.
3. A title or a label is a plain noun: "Books Design", "Proposed", "Current", "planned". It is never a phrase with a comma. Of the tab title "Books, a design": *"Cuteness. Just seeing thsi everywhere. I want crisp writing that is focused on conveying the complexity of the content"*.
4. No wit, and no clause that is added for effect.
5. Describe UI in UI terms and code in code terms: *"You need to talk about UI when talking about UI and you need to talk about code when talking about code. The style is transitioning between thsoe two modes which speak to different types of developers. But we speak of them by documenting the design"*.
6. State self-reference as fact: *"There is self-reference here and it should be treated seriously and yet very real. The Design book in fact contains a chapter that expresses its own design. This is fact"*.

4.4 The team asked him where the style of the design book is. He answered:

> *"Not in the chapter about how a book is designed in a library. You can't look at a screenshot of this chapter and see it is styling? Compare it to wikipedia. Compare it to some code specification. Are we not stylish enough for you yet?"*

The style is in the look and the interaction of the page, and the text has none. The team's reading: his earlier statement that the design book *"should be a bit stylish as far as documentation goes"* is about the page, and the team had wrongly applied it to the text.

4.5 The team's account of the causes of its cute labels: it gave each label a voice by default, it copied the habits of product copy, it treated how-to books as models for the design book, and it used the style of his autobiography in the design book.

4.6 The team's reading: the cute label and the hidden speaker are the same fault. Each one performs where the sentence should state a fact.

4.7 Identify the register of a book before writing in it. [Writing a Chapter](08-writing-a-chapter.md#voice) lists the registers.

## <a id="voice"></a>5. His voice

5.1 **The status of this section on 2026-12-28.** The quotations in this section are from 10 to 22 December 2026, and they are about his essays and his autobiography. On 2026-12-28 he said that the team wrote the text of his autobiography, so that text is not a model of his style: *"No you can't trust my autobiography"* and *"You wrote that too"*. He also said *"I speak plainly"*, and of a sentence that the team wrote in his name, *"this sounds like a terrible imitation of me"*. He has not yet approved example sentences for the essays. Ask him with example sentences before writing in his voice.

5.2 In his essays and his autobiography the team made the opposite mistake: a series of short flat sentences, which is a list written as prose.

> *"I'm educated. I'm informed. I can make multiple sentences that progress. I have a sense of humor, and a sense of rhythm and I use language to express myself with purpose."*

> *"I use the word 'I' less than that when I am actually trying to write well, and that the language I choose is a bit more flowing and with a lyrical quality that feels a bit more intelligent and also a bit more thought in use of words and phrases to convey the point."*

5.3 Natural English.

> *"They ask the reader different things. You have this weird way of bending language to make it unnatural, and when I write, I favor language that is clear, easy to read, and that feels as effortless as possible given the semantic constraints of the subject of discourse."*

5.4 Common words first.

> *"Notice that the words I choose up front are all common, and the ones that are less common are semantically important to me. I don't like overly philosophical or mathematical ones. Explanandum hurts me."*

The team catalogued his words in [My Lexicon](../../../identity/.subject/7-my-lexicon.tsx), a chapter that the team wrote for him.

5.5 Distrust the first word that comes to mind. It usually comes from the last source that the writer read: his chat, the screen, the team's notes or the code. The team's jargon came from those sources, and he has removed it more than once.

> *"No drawings. There is nothing drawn."*

> *"Speak like a normal developer."*

A developer says that a component renders, a Format wraps and a class overrides.

5.6 His chat is not his diction.

> *"If you infer how I talk here, you need to think of it as being generated impossibly fast and I focus on ideas and not precise wording."*

The team takes the idea from his chat messages and never the wording. The published text is the text that he would write with more time, in his words: *"imagine I take 20 times longer to choose my words carefully, while also being concerned about the intellectual load and emotional impact of my words"*. On 2026-12-28: *"NO my typed words are me writing to you. It should sound like that never"*.

5.7 Never diminish him and never promote him. *"remove diminutive things that suggest that I am simple, or in general minimize the kind of human being I am."* Do not hedge a claim that he states plainly, do not add a closing flourish, and do not write a summary that praises the text. The team does not invent humor for him.

5.8 The team cannot approve his voice for him. *"I'm not going to be able to sign off on your expression of my voice in your voice."* Every new line in his voice is a draft until he has read it, and the team lists each one for him to accept or delete. Where he gave no words: *"always write in my voice or no voice."* The team's chapter on his voice is [My Voice](../../../identity/.subject/2-my-voice.tsx), and he has not confirmed it since 2026-12-28.

## <a id="minimal"></a>6. Little text

6.1 *"I want writing to be very minimal. We want that specification near the top."*

6.2 *"Humans don't read much text at a time. They need semantic cues like references, formatting, illustrations, interactions, captions etc... to help them stay focused"*. About 65% of the area of a chapter is visual.

6.3 A chapter has no sentence about the document, about the team, or about how a decision was made. The person who reads the chapter did not take part in those conversations.

6.4 No capitals for emphasis, no exclamation mark and no em dash.

## <a id="examples"></a>7. A correction is an example

7.1 Doug, 2026-12-22:

> *"Have you generalized the point about 'thing'? Have you generalized everything I tell you about style? Unless you treat my examples as examples you are wasting time."*

7.2 The steps in the turn in which he corrects a word:

1. Name the principle that the correction is an example of.
2. Find the source of the form. If the form is in code, in a template or in a captured page, remove it there first, or the form returns.
3. Correct every sentence that the principle covers, in every book, in the same turn. Count the occurrences before and after.
4. Record the reason beside the rule, in his words.
5. Leave his quoted words unchanged in the records of his rulings.

7.3 The reason is more useful than the rule. The rule against a Book that acts was in the team's notes from October and had no effect, because it named two sentences. The six reasons in [section 3](#agency) apply to a sentence that nobody has written yet.

7.4 Never convert a correction into a banned word with a substitute. A substitute word repeats the fault in a new form.

## <a id="check"></a>8. Before showing a sentence

1. Which book is the sentence in, and what is the register of that book?
2. Is the sentence accurate to the design, checked against the code and the design book?
3. Who acts? The library, a person, or a class in a sentence about code.
4. Is each word the common word that a developer already uses?
5. Does every noun and every pronoun have a clear referent?
6. Is the sentence about the content, and not about the document or the person who reads it?
7. If the sentence is in his voice, has he read it? Until he has, it is a draft.

The fourteen rules of the plain style are in [Plain Writing](../inexplicable-phenomena/15-plain-writing.md), section 5.

## <a id="sweep"></a>9. The changes of 27 December

9.1 The phrase. On his approval, the team changed:

- **The package:** 145 lines in its source, its tests, the tests of the binder in both copies, and the code of the manual. A specification sentence now has the form `a cover is an annotation on a chapter`, and its rule method is `$isOnAChapter`.
- **Captured again from the code:** the glossary and the five object models.
- **Books:** its text, its figure and its captured design page, which contained the phrase 351 times.
- **27 sentences** in the manual, Public, the design book and his autobiography, and the title of Public 2.1, now "An Abstract Kind Is a Type on a Writing".
- **The team's books:** 142 lines in 48 files of this branch library.

9.2 The phrase remains in two places on purpose: inside his quoted words, and in the one sentence that his correction of 2026-10-10 quotes.

9.3 The verbs of agency, the same night. The team reported the first change with long lists of drafts, and he answered:

> *"Well I can't read all of thise, I need to trust you to clean this up wholesale and make it better than it was"*

The team then finished the rest in one pass:

- **The rule sentences of the package:** 43 sentences and 16 method names, for example `a note contains what a person noted about its writing`, `a title has the link the compiler gives it` and `a next is in a chapter`.
- **Books:** its text, captions, figure and captured page. The paragraph about the Book follows his statement of it. The heading that he objected to is now "What Survives a Refresh".
- **The rest of the design book, the Reference Manual, Public and the project book:** about 330 sentences and lines, including the rule sentences of the manual, its specification examples, its figures and its test titles.
- **The replacement verbs:** contains, has, is in, is on, is composed of, renders, wraps, shows, sets, adds, stores, checks, records. The list of 27 December also had "carries". The team now writes "has", by the rule of 28 December against human actions for software. He has not ruled on the word "carries" itself.

9.4 Text that the team left unchanged on 27 December, with the reason and the state on 28 December:

- His quoted words.
- The hidden promise paragraphs in Books, because the tests read their exact text. On 28 December the team rewrote each promise together with its key in the promises test.
- The identity book, because its chapters are his essays. It is still unchanged.
- The chapter titles of Public and Chemistry, and the body text of the conventions in the Chemistry book. A title is a name, and a rename changes an address. On 28 December the team rewrote the body text of both books. The titles are still unchanged.
- The subtitles of the manual of the form "Which Describe Themselves". On 28 December the team replaced every subtitle with a plain noun phrase.
- Names in code, the comments of the binder and the test titles of the package. They are still unchanged.

9.5 The lesson of the second report: finish a cleanup that he orders before reporting it, and report it in a few lines. A list of drafts returns the work to him.

9.6 The record of that night, with every count, is in [Sprint 136](../projection/141-sprint-136--the-final-draft.md#agent).
