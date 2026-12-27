# How a Name Is Found

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)
- ***First written 2026-10-06, after a library's classes were named three wrong ways in one night. Rewritten whole on 2026-12-21, when nineteen proposed renames came back "very webby", Frontispiece came back "not a general term", and Doug asked for the lessons to be found everywhere they had been given and written as one model: "You need to figure out the context of each work in the abstraction, and figure out what semantic status it should have in the library metaphor and finds words to fit." The same model is told in his voice in [My Semantics](../../../identity/.subject/4-my-semantics.tsx), with his words on names kept beside it.***

**keywords:** name · naming · word · lexicon · semantic status · noun · adjective · modifier · head noun · compound · general name · inheritance · common usage · colloquial · webby · page · editor · tab · frontispiece · masthead · proxy

---

***An abstraction is named for what it is in the library, in a word everyone who reads already uses, with the grammar its place in the metaphor gives it. The name is found before the code is written, and the code is designed to be what the name says.***

## <a id="first"></a>1. Why the name comes first

1.1 **Naming is the essence of code design.** An abstraction is a set of names that have to fit together, and the pieces are chosen as much for the pieces they meet as for the picture on their faces. Doug: *"I want you to view object hierarchies and the names of the elements as a puzzle."*

1.2 **A name is a commitment, and the library inherits it.** Call a writing a chapter and it inherits a title, a number, a part above it, a place in the contents, a synopsis to have. None of that is decided; all of it arrives with the word. And because this library has inheritance among classes and among types, the word also arrives in everything beneath it. Doug, 2026-12-21: *"This library has inheritance. One bad name propagates forever."*

1.3 **So the word designs the code.** The right word says what its class holds, what it can be asked, what it is made of and what is still missing from it: *"The right abstraction affords the discovery of its own missing pieces."* A member, a relation or a subclass that the word does not imply is a sign the word or the code is wrong. The name is found first, at the top: *"The TOPMOST layer of your objects needs to be incredibly coherent before you start playing games adapting the members to that domain."*

1.4 **A wrong name is a false model, and it costs a redesign.** `$PageMode` made a reader's choice into a mode with its own exclusion logic, when what a reader chooses is an annotation on the book: *"That never should have been a mode. It should have been more like an annotation."* `$TopBar extends $Cover` made a dependence into a subtype. Every such name was paid for in a day of redesign.

## <a id="source"></a>2. Where the words come from

2.1 **One domain: writing, from letters to libraries.** The canonical forms are a letter, a word, a sentence, a paragraph, a section, a chapter, a book, a library, with subject, catalogue, cover, synopsis, contents, part, appendix, note, margin, bookmark and journey among them. Doug, 2026-12-17: *"I choose canonical forms of words in the semantics of letters to libraries with writing and books in the middle that are extremely relatable. The library is the space that people exist in and it should be easy to navigate."*

2.2 **Found, never invented.** Look first where the library already speaks: the package's specification clauses (`grep @specify` under `.public/package/src`), the manual's chapters, his autobiography. A word already in use there is the word: the manual said a journey is *kept*, so what survives a refresh is Kept. Then look in the field that studies what is being named: of the simpler sentence inside a sentence, *"Aren't these things from grammar? A clause?"*

2.3 **Common usage, or not a name.** The test is whether anyone who reads would know the word, not whether it is exact. *"Meaning is only meaning if someone knows the meaning of the words."* *"Please internalize the difference between something recognizable and technical."* A trade's word fails however exact it is, the librarian's, the printer's, the newspaper's, the designer's alike:

| struck | his words | the word |
|---|---|---|
| Shelfmark, Classmark | *"SHELFMARK IS A WORD NO ONE USES!!!"* | the subject line |
| Masthead | *"Isn't a masthead a part of a boat? I've been reading my whole life and I've never heard the words."* | the logo |
| Recto | *"I don't know recto, and so get rid of that word as unclear"* | |
| Ornithopter, plate | *"Ornithopter is not a word in the lexicon of the flying devices of most people. Please try harder"* | devices |
| Frontispiece | *"That is not in library semantics because no one knows what it is. It is not a general term."* | |
| Catchword, Imposition, Dateline, Lockup, Colophon | the same test | |

2.4 **The book's word, not the screen's.** The library is read on a screen, and the screen arrived with its own nouns, which are always nearest to hand: page, tab, panel, pane, editor, viewer, sidebar, file, folder, popup, mode, home, snapshot. They name the medium, not what is read on it. Doug, 2026-12-16: *"Page is the name of a web page. It is taken. It is not book lingo."* And of a design beside a chapter named `page.html`: *"Why do you go to web naming... if I don't hand hold you, it will destroy the library metaphor in the codebase."* And on 2026-12-21, of nineteen proposals: *"Sounds very webby."*

2.5 **A control's inspiration is not its semantics.** The Navigator is shown like a code editor's file tree because a reader already knows how to read one, and the library still has no files: *"We are in a library. Do we have files and folders? No. That is the inspiration for the control not the semantics of it."* The look is borrowed; the name is the library's.

## <a id="not"></a>3. What a name must never be

3.1 **A word of another metaphor.** Ladder, rung, mint, law, furniture, door, garden, provenance, pipeline, scaffold, ground, refusal: each was struck, and most grew back from the team's own notes. *"There is no such thing as a ladder... use colloquial canonical words from the lexicon of the domain: Library, book, chapter, subject, catalogue."* A metaphor a teammate loves belongs in that teammate's own first-person pages.

3.2 **What it does, how it was made, where it sits.** `BookItself` says where a link goes, `Listed` what was done, `Pick` what a reader does, `page.html` the tool that made it: *"we don't name things by function."* Left, right, sidebar and sticky are the layout's to say, in the theme.

3.3 **How it looks.** *"Why can't it just be the ribbon? Or how about the Bookmark?... wouldn't a different theme change that possibly?"* A theme may show it otherwise, and the name would then be false.

3.4 **What inspired it.** *"It should never have been called Mondrian theme. Inspired and theme are not even almost synonyms."*

3.5 **His explaining words.** A word he uses to explain a design (gene, trait, inactivate) is not a term of the domain: *"I didn't invent inactivates."*

3.6 **A word that is spent, or will be needed.** A page is the web's. A drawing is made by a hand holding a pencil, and the day the library needs a real drawing the word would be gone, so a figure set in characters is an Abstraction. Nothing in the library is drawn: a writing is written, shown or set, and an illustration illustrates, *"as in illustrating a point"*.

3.7 **A medium in the framework.** *"We shouldn't have the word markdown in the framework. It will just be the canonical language for writing compositions."*

3.8 **Our own jargon.** Kind, leaf, door, said, held, a cute short name or an `Of` suffix. *"Either refer to the semantics of the code or use computer science terms. Don't create your own jibberish."* If a name feels cute, lengthen it: *"start using multiple concatenated words because you don't know how to sensibly find short ones."*

## <a id="status"></a>4. The semantic status, decided before the word

Before any word is sought, say what the abstraction is in the library and where it stands. Its status gives its grammar, and the grammar narrows the words that can fit.

| status | the question | grammar | examples |
|---|---|---|---|
| **a writing** | does it write what no existing writing writes, at some rank from Letter to Book? | a noun, a class at that rank | Paragraph, Figure, Byline, Turn |
| **a type on a writing** | [The Test](../../1.2-the-test.tsx) in the .public book: any, many, late, of | read in `is()`: an adjective for a state or a manner, a noun for a role | Paginated, Closed, Parenthetical; Cover, Author, Part |
| **a relation** | is it the writing's tie to something else? | a type said where the relation is written | Subject, Author, said on a cover |
| **a look of a type** | does an existing type need a look in this book? | a face: the type's noun with the book's word before it | the manual's Cover, Design Theme |
| **the layout** | is it a region of the reading, not a writing read in it? | named for what it shows or does in the book, never for its place or shape | Navigator, Illustrator |
| **what a reader leaves** | is it something a person did to the book? | what is left, never the person | bookmark, note, highlight, journey; Kept |
| **a control** | is it what a reader presses? | an Interactive, and the type it says an Interaction | the canonical, the Fold Interactive |

4.1 **A writing is a noun; an annotation on a writing reads as a sentence.** *"A highlight is a type of annotation. A highlighted sentence is a sentence that has been annotated with a highlight. I see you don't know when to use a noun or an adjectival naming form."* The annotation is the noun it is; the writing it is on takes the participle.

4.2 **The view is not the representation.** A region of the layout shows a writing and never is one. *"You can't get the view mixed up with the representation. We aren't doing a page flip, so a chapter is viewed on a page. But it doesn't mean a chapter is a page."* In an illustration a view is set plain and the writing it shows is set as its class.

4.3 **A subclass is a sentence that has to be true.** *A manual's cover is a cover* holds. *A top bar is a cover* does not: *"do I have LanguageTranslator as a type of Claude? A dependence on you is a type of you?"* And: *"You don't subclass to get plumbing. You subclass semantically."*

4.4 **A choice a reader makes, or a state a book is in, is an annotation on the book.** Never a mode or a flag.

4.5 **A person is not in the library.** *"Are you really formalizing a person in the library? Tell me what the thing is."* What is in it is what the person leaves behind, and the language of books has names for all of it.

## <a id="grammar"></a>5. The grammar of a compound

5.1 **The head noun is the type, and it comes last.** *"Light Blue is a color. Blue Light is like a type of laser."* A Code Abstraction is an abstraction, a Part Cover is a cover, a Design Theme is a theme. Word order is meaning, and a compound whose last word is not what the class is names something else.

5.2 **A modifier, or a new noun.** *"Why do we have a Shetland Pony, as opposed to a wolf versus a dog? There are reasons to do these things."* A modifier goes in front when the class is what its head noun says, differing in one respect the modifier names: a Shetland pony is a pony, a code abstraction an abstraction. A new noun is earned when people already treat it as something different, as they do a wolf and a dog: an Autobiography is a Biography, and has its own word because everyone already uses it.

5.3 **Layout and function get their own names.** *"Illustrator versus Illustration Pane (pane feels better than panel...) - I chose one for layout and the other for function."*

5.4 **An adjective spreads across a family.** *"Basically every type of thing gets design as a sort of adjectival modifier":* design.html is the design resource, design.ts the design code, a chapter of the design book a design chapter.

5.5 **One noun for every instance, when every instance is alike.** Every chapter is a Chapter, and Cover is the same word in every book that says it, because a cover means the same in each. When the instances differ in kind, they do not share the noun, and a library may reuse the package's noun for its own subclass of it: *"we can reuse the same names because it's good to use lexical scoping in a codebase that should always use the local ones."*

5.6 **A plural for what is meant to be extended.** The design book's chapters that each stand for a family are Books, Designs, Manuals, Libraries, Biographies, and every part and chapter of a manual is On and a plural.

5.7 **A colour is named as a colour.** *"Doug's Annotation Blue Light - good try but that isn't a valid grammatical name for a color."*

5.8 **A theme is named for its tone, never for the book it dresses.** Of a `LibraryTheme` on the catalogue: *"But we will likely have many themes. What is the type of design that you are using to decorate the library page? Is that really what a library looks like? Maybe think about what these designs are, and name them accordingly."* A theme takes the name its design's own file gives it, and the file is read before the name is chosen: *"Look at the html of the designs that were decided on... we literally designed in HTML."*

5.9 **How `.public` names itself, the evidence.** A file is one noun and exports it three ways, `$Noun`, `Noun` and `NounSpecification`, with nothing else in the name: no Base, no Impl, no Component, no role word. Related classes live in the file of the class they belong to: `Cover.tsx` exports Cover, Author, Subject, About; `Biography.tsx` exports Biography and Autobiography. A chapter's file is named for what it documents and a file beside it for what it holds, one concern each: `code`, `theme`, `design`, `said`.

## <a id="general"></a>6. How general a name may be

6.1 **A one-word name is earned by being fundamental.** Book, Chapter, Paragraph, Annotation, Format, Note: the package's core grammar, each defined once, with one meaning. *"Unless you are truly defining the meaning of Arrangement in this library, you are doing no one a favor with that name."*

6.2 **What deserves the general word is a decision of the first importance.** Doug, 2026-12-21: *"if a really general name is chosen (like Book - what deserves to be the Book in the library is very important)."* A general word given to something specific is stolen from the abstraction that deserves it, and everything beneath inherits the theft.

6.3 **A name is as general as the code it names.** One word in the package; a compound in a library's code, saying exactly which one it is; plain and longer in the binder, where a path reads as a sentence. The registers are [Where a Name Is Read](10-where-a-name-is-read.md).

6.4 **Leave room.** Do not spend a word that a later abstraction will need (3.6).

## <a id="sentences"></a>7. The sentences that check a name

7.1 **Say it in `is()`:** *this chapter is Closed, this book is Paginated, this paragraph is highlighted.* If it is not English, the name is wrong. The specification sentence is English as well, and it names the relation: *a cover is an annotation on a chapter*, *closed is an annotation on a chapter*.

7.2 **Say the subclass:** *a wireframe is a figure.*

7.3 **Say the path:** every word of `binding/design/plate` must be true of what is there.

7.4 **No anthropomorphism.** A book lays out its chapters; it does not place, decide or know.

7.5 **Say the analogies before building a lexicon.** *"Ask yourselves what SAT questions you need to ask yourself (X is to Y as A is to B) before you can build a lexicon with consistent semantics."* Highlight is to a highlighted sentence as note is to a noted paragraph; Interaction is to Interactive as a fold is to what is pressed to fold.

7.6 **Read the folder as one glossary.** List the classes as `ls` lists `src/writing` and read them as a set: *"An implementer should be able to look at your code and understand what it is doing based on the words."*

## <a id="procedure"></a>8. The procedure, before any class, member, file or CSS class

1. **Say what it is**, in the library's words, without naming it yet: its rank, or what it is on, or what it shows.
2. **Give it its semantic status** (4), and with it its grammar.
3. **List its neighbours** as one glossary: the classes beside it, the package's names on the same chain, the clauses that speak of it.
4. **Find the word**: where the library already speaks, then the field that studies it; only words in common usage.
5. **Strike it** if it is of the screen, a trade, another metaphor, a look, a place, a mechanism, an inspiration, spent, or ours (2.3 to 3.8).
6. **Decide the compound**: head noun last; a modifier or a new noun; how general (5, 6).
7. **Say the sentences** (7), and the analogies against the pairs the library already has.
8. **Ask what the word will make everything beneath it inherit**, and what it makes visible as missing.
9. **Design the code from the word**: the members, the holdings and the relations the word implies, and nothing it does not.
10. **Bring it to him as a proxy**, in the design book where he reads, with what it is and why the word fits. *"Ask questions when new things need names."* Class names and members in `.public` are his; a name in a library needs his yes.

## <a id="failures"></a>9. The failures, kept as counterexamples

9.1 **6 October 2026, one night, three wrong ways.** By function: `BookItself`, `Listed`, `Shelved`, `Pick`, `Choice`, `FiledUnder`. By a dictionary: `Shelfmark`, `Classmark`, `Imposition`, `Catchword`, `Dateline`. By subclassing for plumbing: `$TopBar extends $Cover`. His words that night: *"Do an ls of the writing directory in .public… Look at how coherent the list of types is. Do you see? Am I not beautifully capturing a domain? When I use descriptive words WITHIN that domain, I have already captured the essence of one."* *"You aren't looking at how beautiful the file and class names are in .public. You aren't coming close to matching what I do."* *"NO! I can't approve all classnames in this library. You have to learn."* The version of this chapter written that night still passed TopBar, SideBar and Tab, words of the screen, as good names, and the screen's words kept arriving through it.

9.2 **12 December, page and mode and viewer.** `$PageMode`, `$FilePage` and a Viewer. *"pagemode is not a bad name. These are books. Those are chapters. There are not pages."* *"aren't even trying to use book terminology. It is a chapter of the reference manual."* *"What is a viewer? How about we call it the Illustrator. It contains the illustration, i.e. the thing that is being illustrated on the page."*

9.3 **16 December, Spread, Plate, Drawing, Page, Editor.** All struck, and `page.html` with them (2.3, 2.4, 3.6).

9.4 **21 December, nineteen proxies.** Editor to Layout, Viewer to Sketch, File Tab to Illustration Tab, Words Away to Immersive, Design Alone to Alone, Branch to Entry, Leaf to Append Link, Page Leaf to Chapter Link, Part Navigation to Navigator Head, and the rest: *"Sounds very webby."* Each replaced a word of the screen with a word of the screen, or of design software, without first asking what each one is in the library. A Picture and a Frontispiece were planned under the Illustration on the strength of sounding bookish. And the illustration called the middle region the Page, which is what keeps the web page in mind: *"I'm worried we need to rename Page in the layout to chapter to stop you from naming a web page."* The renames stand unmade until each is found again by the procedure above.

9.5 **22 December, the drawing again.** A report to him called the Books illustrations drawings, six days after the word was struck, and the chapter still had *drawn* in it fifty times: *"No drawings. There is nothing drawn. We are repeating history with that one. Illustrations illustrate as in illustrating a point."* The word went from the design book, the manual's prose and his autobiography the same day. The class `$Drawing` keeps its name until the design book finds one: asked whether to rename it, he answered that it should be left *"unless it really is the base of all figures"*, and `$Figure` is that base.

## <a id="said"></a>10. His words on names, by subject

The whole collection, grouped by subject and set down as he would publish it, is [beside My Semantics](../../../identity/.subject/4-my-semantics~said.md) in his autobiography; the words as he said them are in the sprint records. The rulings this chapter rests on are quoted where they apply.
