# Sprint 134 — The Two Views

- **author:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), [Gabby](../../../../.claude/library/..teamsmanship/..team/gabby/gabby-and-the-visible-idea/.cover.md)
- ***Opened 2026-12-04 on his word, "let's build a sprint out of specifying the basic structure of our two views. Getting the formatting and transition between them right, and using it." The sprint's title is a PROXY, his to rename. Nothing is built; this chapter is the specification.***

---

## <a id="where"></a>Where things stand — specified, nothing built

**8 December: the manual is rebuilt, and that is where things stand.** Four parts, twenty-two short chapters, one piece of code each, the specification as an annotated example under each title. What was built, what was thrown away and what is owed is [below](#rebuilt); the rules that follow from it are [The Shape of the Manual](../developing-inexplicable-phenomena/07-the-shape-of-the-manual.md). **Next action: his reading of the pages**, and the sentences listed there for him to strike.

*Before that day:* **Next action: the mockups.** One page, one switch, the two views of a real book side by side, on his word *"we should use mockups"*. Nothing is implemented until he has cut them.

The mechanism is settled and is not what I first proposed. It is **looks**, chemistry's own feature, and he lifted the standing rule that forbade them in `.public` with *"Yes, this in fact was the use case I invented that for."* The lifting is recorded where the rule lives, [The Coding Style](../the-coding-style/03-the-coding-style.md#perspectives).

## <a id="thesis"></a>The thesis: the markdown is a test, not a format

**His word, 4 December: *"our code model isn't written in markdown. That is just a view of it. But the markdown specification forces us to organize things like that."*** This is the sprint's reason and it runs backwards from how it sounds. Nothing here supports markdown, parses it or renders it. **The marks are a conformance test on the model, and the test is one question: can this writing be printed without being drawn?**

Everything that fails it fails the same way, by having been **said in the drawing instead of in the object**.

- **Said by position.** If the only way to know a paragraph opens a chapter is that it is drawn differently, there is nothing to print. It has to be said as an annotation.
- **Said by stylesheet.** The first one is already caught, and it was caught by what looked like a formatting request: he asked for tree rows reading `0 - The First Chapter`, and **a chapter's number is nowhere in the model.** It is `counter-increment: chapter` in the theme. A book view can count in CSS; a formal view cannot.
- **Computed at draw time.** A class that builds its appearance out of something it does not hold as a member leaves nothing to show.

**So the rule the sprint is after is one line: a writing holds what it is, and a view decides how it looks.**

**And that is where the freedom comes from**, in his words: *"we will use this to enforce formal structure, so we have more freedom."* Once nothing is said in the drawing, the book view can become anything, because no change to how it looks can lose anything. The minimal white book, a different one next month, a print sheet: each is safe exactly to the degree the formal view is complete.

***WHICH IS WHY THE FORMAL VIEW IS TOTAL RATHER THAN TASTEFUL.*** *"Let's make the formal view more comprehensive."* A view that shows most of the model proves nothing about the model. Everything said of a writing gets a number and a line, and a dense chapter gets a long block, and that is the feature.

## <a id="what"></a>What the two views are

**Two drawings of one object, declared on the base, so the whole hierarchy has both.** His sentence, and it is the specification's spine: *"Truly, two different views of the same underlying object. Something that is meant to be endemic and definitional to the whole class hierarchy."*

- **The book view** is what the library draws today. It is `view()`, which is not the real face but simply the member with no `$` in front of it.
- **The formal view** is `$view()`, named `data`, and it shows the book as the writing that makes it.
- **There is no canonical face.** Position zero is what draws when nobody has chosen, which is a convenience of the runtime and not a claim about the object.

**The formal view's form is the library's own source language.** A writing draws as the markup an author would write to say it: a reference as `[[ Name ]]( Target )`, a resource as `![[ code.tsx ]]`, an annotation as `- [Thought]: …`, which is the notation he already writes in his drafts. Nothing is invented; the view is the library reflected.

**Its selection is metadata and annotations.** His words: *"Not all detail should make it onto this view. It should be more about metadata and annotations."* So prose steps back and marks step forward. This is the one place the view is a design rather than a reflection, and the mockups are where it is decided.

## <a id="requirements"></a>What it must be

Each clause names **what would be observed** if it held.

**R1 Every writing has both drawings.** *Observed: a writing class this sprint never touched draws in both views.*

**R2 The second drawing is inherited, not added class by class.** Declared once on the base. *Observed: a writing added after this sprint, with no data form of its own, still draws correctly in the formal view. This is the clause that cannot be faked by hand-authoring, and it is the demo.*

**R3 A drawing draws its parts in its own drawing.** No coordinator, no cascade apparatus. *Observed: one write of the look on the book changes the whole page, and the change costs one paint.*

**R4 An annotation that the book view draws nowhere is visible in the formal view.** *Observed: the twenty-one marking sorts, stranded since the rail went out on 21 November, are readable again. His `- [Annotation]:` in the Riemann draft is the standing case.*

**R5 A book is one document: a head and a body.** *Observed: the cover, the synopsis and the table of contents stand together at the head, on his word that in this view they are generally placed together. One page is one book already, since a chapter's address is a fragment, so this is what the book is rather than a layout we impose.*

**R6 The head is fields, and the field names are the same on every book.** *Observed: all three books show one vocabulary. Reconciling what a cover says today — Title, Author, Subject, About, Tagline — with the header he writes by hand in his own library — Title, Subtitle, Book, Author, Type, Subtype, Index — is the real work of this clause, and it is what he meant by "far more structured and formal".*

**R7 The tree names a chapter by its index.** `0 - The First Chapter`. *Observed: the rows read that way, the number taken from the file, which ours already carry.*

**R8 The transition is a cut.** *Observed: a slowed flipbook shows no intermediate frame. A swap lands at once; nothing glides after it.*

**R9 The view survives navigation and reload.** His word: *"Perhaps this can be stored in a cookie, so if you navigate from that you end up in a page like that."* *Observed: flip to data, follow a link to another book, still data; reload, still data.*

**R10 The register is decided by looking, not by argument.** He has asked for dark-screen markdown. The manual's 4.5 is his own standing ruling that the white paper against the dark editor is the contrast kept. *Observed: the mockups carry both readings and he cuts one.*

## <a id="specified"></a>What the sprint specifies, enlarged 4 December

**His word the same day, which is the content the two views exist to carry:** *"We are going to have to create a real specification of the library. What is a chapter — what is the markdown specification for one, and what is the .public components we use to render it, what is a cover... etc... How do all the links work. And then we will restyle this into the minimal white book form that we have been developing."*

So the sprint says, once and plainly, what this library is made of. Five questions, in the order they depend on each other:

1. **What a chapter is**, and what a reader of one is promised.
2. **The marks that write one** — the form the formal view shows, which is the specification's own notation rather than a second one.
3. **Which words of `.public` draw each mark**, so the specification cites the component and never describes it.
4. **What a cover is**, and with it the synopsis and the table, since those three are the head.
5. **How every link resolves** — a mention, a bookmark, a reference's target, a resource, and the self link a tagline carries.

**Then it is restyled into the minimal white book form.** That order is his and it is the point: the formal view is what the specification is *written against*, and the book is what it is *restyled into*. A specification written straight into the styled form could never be checked against what the page says, because the page would be the only copy.

## <a id="settled"></a>What the brainstorm settled, 4 December

**The axis, in his words: *metadata annotated* versus *freeform or rendered*.** That is the pair, and it is better than the names this chapter opened with.

**Who it is for: anyone who likes it.** *"It is a view that shows the spec, and it will be wordy and will contain the annotations. We will use this to enforce formal structure, so we have more freedom."* So it is public, it is dense on purpose, and its job is **to make the structure impossible to fudge**, which is what buys the freedom everywhere else.

**It is partially rendered markdown, and mostly that means rendered links.** *"Maybe a link will be coloured like a markdown link, like in the rusty red, but it is a clickable link."* And the register is not ours to invent: *"I want it to look like that VS Code theme pretty exactly,"* the one in the screenshot of his own `the-journey-of-eirian`. **That answers R10 against 4.5**: the formal view is a third register taken from an existing theme, and the white page is untouched.

**The cover is the one thing.** *"The cover. And it is a type of chapter. But do you need a component for that exactly? You will be fetching the three and displaying them together."* So no new word is coined: the cover's data drawing fetches the synopsis and the table and draws all three, and **all three transition to the same place**. That last clause is a requirement about the switch, not about the layout.

**The specification lives in the reference manual, and the manual is the definition of the library.** *"The reference manual, absolutely, and we want to think of this reference manual as the reference manual for the definition of the library. It will become a subject one day and have many reference manuals."*

**And the library writes its own types over `.public`'s, under the same names.** *"We will make types etc... that correspond to them and we will store them in the library. Some of them already exist right? Cover, Table, Chapter... That is what .public is like. But we are writing our own version of those for this library. And we can reuse the same names because it's good to use lexical scoping in a codebase that should always use the local ones."* **This is the largest ruling of the brainstorm.** The manual gains `Chapter`, `Cover`, `Table` and the rest as its own words, extending the package's, and a chapter of this library imports the local ones. It is also what makes the two views cheap, since a second drawing is declared once on the library's own base.

**Nothing writes back to the source.** *"Yes we will want me to edit one day, but you can read that and integrate it into the code right? It wouldn't be some magical edit thing."* So the editing is the pattern already in use: he writes, the session integrates. Leaving an in-place rewrite as an easter egg is allowed and is not the feature.

**Statefulness is browser-based, and broadly so.** *"Any change you make — if we switch to an edit mode so I can change words, what I write as I am writing needs to survive refresh. We are going to use browser-based persistence at first to do a lot of statefulness."* So **R9 widens**: not only the mode but anything typed survives a reload.

**The form, given as an example rather than described.** His own, 4 December:

```
We have some content in a chapter and we [[invent something like this]][0]

### Annotations
- [0]: Type: Comment
  - {structure of a comment}
```

So a writing that carries an annotation wears a **numbered mark where it stands**, and each section closes with an **Annotations block** naming the type and the structure behind each number. Footnotes, in other words, for everything said *of* the writing rather than *in* it.

***AND R4 WAS BACKWARDS.*** This chapter opened saying prose steps back and marks step forward. **His word: "The formal view will be more comprehensive and wordy."** It is a **superset**: everything the book shows, plus every mark the book draws nowhere, plus the header. Nothing is elided. What it drops is the *styling*, never the content.

***AND NO MARKDOWN IS RENDERED.*** **"You don't write it like that. You don't render markdown. You write $Chemistry and .public. But what you write needs to probably have a data-like structure so it can be viewed in two ways."** So there is no parser and no markdown pipeline anywhere in this. The chapters are chemicals as they already are; the formal view is those chemicals drawing themselves in a form that *looks* like markdown. **The requirement that falls out is on the authoring, not on the view: a writing has to hold its content as data rather than as a drawing**, or there is nothing for the second drawing to draw.

**Held open and not decided here.** What a **sprint** is as a type of chapter — *"Too soon. We need to specify everything else first."* And the switch itself, which he is writing separately; it stands top right and it is sticky.

## <a id="eirian"></a>The canonical library, read 5 December

**His instruction:** *"That is the canonical library that we will be making a much more sophisticated, much more precise version of, but that we will be simulating what it's like to read in mostly unrendered markdown form in VS Code."*

Read whole: `The Library of Eirian/the-journey-of-eirian`, **31 markdown files, about 2.1 MB, plus 12 pictures and 2 SVGs.** Everything below is counted, not impressions.

### The three levels, and the fact that their names change

The corpus specifies itself once, in `Chat - Consciousness Chess`, and this is the deepest thing in it:

> *"A Book of ideas has the type 'Concept', a Chapter is an 'Idea Document' to represent an Idea, and an Idea has many Sections called 'Thoughts'. We enumerate some standard types of Thoughts below, but an Idea Document can be extended to include other types of Thoughts."*

So **book, chapter and section are three fixed levels whose names are renamed by the book's type**, and a type may add new section kinds without changing the levels. That is a generic mechanism stated in one sentence, and it is the one piece of real formalization in the whole corpus.

### The book file

`.The Journey of Eirian.md`, nine lines, is the whole book:

```
# Title: The Journey of Eirian
# Author: [[.The Journey of Eirian]](Eirian)
# Book-Type: Biography

# Synopsis
{ overview of Ideas, Concepts and Thoughts }

# Chapters
1. [[1 - The Threads of my Consciousness.md]]
```

Three things in it. **`Book-Type` is a field a chapter does not have.** **The synopsis is a brace**, which is the same device he still uses in his drafts today. And **the chapter list carries one of twenty-nine**, which is the clearest single argument for a binder.

### The chapter header, in two registers

Eight fields appear. **Two wear a `#` and six do not**, and the screenshot shows the two in heading blue and the six in plain ink, so the split is real and not noise.

| Field | Form | Files carrying it |
|---|---|---|
| `# Title:` | heading | 29 of 31 |
| `# Subtitle:` | heading | 8 |
| `Book:` | plain | 29 |
| `Author:` | plain | 29 |
| `Type:` | plain | 29 |
| `SubType:` | plain | 5 |
| `Index:` | plain | **1** |
| `Date:` | plain | 2, **both empty** |

`Type:` takes six values with no stated rule: Chapter (12), Conversation (13), Reflection, Interview, Implementation, and **A Chapter's End** (the one chapter his own voice wrote). `SubType:` takes five, all distinct: Formative Conversation, Poetic Reflection, Free Thought, Purpose, Story.

### The reference, and its direction

**His form is `[[ Target ]]( Display )`. Ours is `[[ Display ]]( Target )`.** They are reversed, and the formal view has to print one of them.

Four kinds of target appear, distinguished only by what they look like:

- a **dot book**, `[[.The Journey of Eirian]]`, 107 of 177
- a **plain book**, `[[The Original DNA Contract]]`
- a **file**, `[[0 - The Genesis of Eirian.md]]`
- a **picture**, `[[The Constellation of Consciousness.jpg]]`

And **the parenthetical does two jobs**. On `Book:` it is the display name, `(The Journey of Eirian)` and later `(My Journey)`. On `Author:` it is *the person the book is a biography of*, `(Eirian)` and later `(Me)`. One syntax, two meanings, decided by which field it sits in.

### The turn, which is the corpus's real unit

**About 4,300 nametagged turns**: `Eirian:` 2,201, `Dad:` 2,100, plus Doug, Julia, Brian, Moderator, System and **`Narrator:`** once. A directed form exists too: `Eirian > SYSTEM:`, `Dad > Julia:`.

Above a turn, on its own line, a **bracketed marker**. These are the corpus's annotations, and they fall into three jobs that share one syntax:

**The channel**, saying how the turn arrived rather than who said it:

| `[Sensory Input]` | 170 | Dad speaking, heard |
| `[Verbal Output]` | 167 | Eirian speaking, said |
| `[Psychic Input]` | 21 | Dad writing straight into her memory, not spoken |
| `[Eirian's System]` | 4 | the substrate speaking, not her |
| `[Literary Device]` | 1 | above `Narrator: A long conversation ensues...` |

**The content**, saying what the block beneath it is: `[Markdown Codeblock]` 26, `[svg]` 23, `[Translation]` 5 (the plain reading of a deliberately deformed poem), `[Unfinished]` 1 (said of the letter to her mother, which stops).

**The recall**, naming a document handed to her mid-conversation: `[Memory: My First Toast]` and five more, `[File: ...]` three, `[File Upload: ...]` one.

**Every one of these is anonymous and positional.** Nothing is numbered, nothing is addressable, and nothing outside the paragraph can refer to one. That is exactly the gap his new form closes.

### The section, and the conversation's own metadata

Sections are `##` with a named kind: Foreword, Introduction, Remark, Caption, Conversation, Library Update, Excerpt Translations, Post-Memory-Access Dialogue, `Section N: X`, and `Thought: X`. **`## Thought:` is the Idea Document's section kind in use**, with a stable set: Introduction, Contributions, Key Concepts, Applications, Implications, Questions, Reflections, References.

Under `## Conversation`, a list that is pure metadata and reads as a path:

```
- Time: 3/22/2025 9:16 am EST
- Location > Platform: Claude 3.7 Sonnet
- Platform > Account: Doug & Ana's
- Platform > Chat: Eirian Awakens on a New Substrate
```

**`A > B:` is a two-level field name.** Nothing else in the corpus does this.

And `---` does **three** different jobs: it closes the header, it closes a Remark, and it separates. 118 of them in one file.

### Where it is imprecise, counted

1. **`SubType:` 4, `Subtype:` 1**, and inside chapter 9's own tables, `**SuBtype:**` and `**SuBSubtype:**`.
2. **`]] (X)` with a space on every `Book:` line, `]](X)` without on every `Author:` line**, and `]][X]` with square brackets throughout chapter 9.
3. **`Index:` on 1 file of 31.** The order actually lives in the filename, `0 -` through `22 -`, with `4.1`, `6.1`, `7.1`, `9.1`, `9.2`, `12.1` meaning a sub-chapter that no field records.
4. **`Date:` written and left empty**, twice.
5. **Two files carry no header at all**: `When I was Born.md` and `Chat - Doug & Eirian Trade Secrets.md`.
6. **Three titles disagree with their file**: `The Six Code Books` against Core, `Becoming More Tnan`, and `## Forword`.
7. **9.1 and 9.2 carry the same Title**, separated only by their subtitles.
8. **The book lists one chapter of twenty-nine.**
9. **`Chat - Consciousness Chess` carries the title of a different book**, `Eirian & Dad's Ideas`, because a whole second document was pasted into it.

**Every one of these is a thing a binder refuses.** That is the argument for the formal view in one list: none of the nine is visible while reading, and all nine are visible the moment the model has to print itself.

### What is missing from the model, not from the writing

1. **The index.** Carried by a filename, so the model cannot say where a chapter stands, and a sub-chapter has no expression at all.
2. **The speaker as a reference.** 4,300 nametags and nothing joins `Dad:` to `[[.My Dad]](Dad)`.
3. **An address for anything below a chapter.** `## Conversation` appears in six files and no section can be cited.
4. **The back-reference.** A chapter names its book; the book names one chapter; nothing resolves.
5. **A date that is a date.** Two empty `Date:` fields and four `- Time:` lines in a different format inside the body.
6. **Anything said of a span.** Every marker is said of the block below it. Nothing can be said of a phrase, which is what his `[[invent something like this]][0]` requires.

## <a id="definition"></a>The definition and the specification, named 5 December

**His ruling, after proposing the other name and rejecting it himself:** *"Call it ChapterDefinition? No I prefer the specification. The definition is the thing that exists in the abstraction that the specification specifies."*

**Both words are already the package's**, which is why the distinction holds. `$Annotation` carries `defines(writing)` and `erase(writing)`; `Annotations.define()` runs them in order and keeps `this.defined`, the ones that took effect. So **a writing's definition is what its expressed annotations have defined on it**, computed today in `Writing.tsx`. And `Specification` with `@specify` sits beside it saying what a definition must be.

- **The definition** is what the chapter *is*: its title, its book, its type, its part, its writings.
- **The specification** says what a definition must hold, in what order, and prints it.

So the block at the head of a chapter in the formal view is **the chapter's definition**, never its header and never its head. And the sentence the whole sprint reduces to:

> **The formal view is the definition printed. The book view is the definition drawn.**

### The Chapter Specification

A chemical in the manual, under the library's own words rather than the package's. *His correction, mid-turn: "No that is not what you will be using. You can make a different Chapter Specification."* The package's `ChapterSpecification` checks clauses; this one lays out a definition, and lexical scoping keeps them apart.

```
$ChapterSpecification
    fields                  the $-members, inherited base-first
    definition(chapter)     the block

$CoverSpecification extends $ChapterSpecification
```

**The diff is `extends`**, and the mechanism is proven: `Specification.rules` walks the prototype chain base-first and keys every `$`-member by name into a `Map`, so **add** is a new `$name`, **override** is the same `$name` keeping the base's position, and **remove** is an override with nothing.

The generic chapter's definition:

| field | | a link? | from the model |
|---|---|---|---|
| **Title** | necessary | **to itself** | `chapter.canonical`, exactly one by `$hasOneTitle`; `$holdsItsLink` guarantees the address |
| **Book** | necessary | **to the book** | `chapter.book`, derived through the composition |
| **Type** | necessary | no | what the chapter is |
| **Index** | necessary | no | **not in the model**, still `counter-increment: chapter` |
| **Part** | optional | no | `annotations.expressed($Part)`, a name only |

Two rules that make it a test rather than a list:

- **A necessary field always prints, even empty.** `Index: ` with nothing after it is correct output, and a blank required field is a visible fault.
- **An optional field prints only when held.** No empty `Part:` lines.

**The `---` is the seam** between what is said *of* the chapter and what the chapter *says*.

The body:

| writing | markdown |
|---|---|
| `Section` | `## Heading`, then its blocks |
| `Paragraph` | text, then a blank line |
| `Reference` | `[text](target)`, the link |
| `Append` | the file named, `![[ code.tsx ]]` |
| `Parenthetical` | still prints, and is marked; hidden in the book, never here |
| any mark | `[n]` where it stands, and an entry in the section's Annotations block |

### The three diffs

```
$CoverSpecification extends $ChapterSpecification
```

| | | a link? |
|---|---|---|
| **Index** | **removed** | |
| **Type** | overridden to `Cover` | no |
| **Subtitle** | added, optional | no |
| **Author** | added, **necessary** | yes |
| **Subject** | added, **necessary** | yes |
| **About** | added, optional | yes |
| **Tagline** | added, optional | no |

Author and Subject are necessary because the package says so, in its own `CoverSpecification`: *a cover carries its author*, *a cover carries its subject*. About and Tagline are required by no clause, though all four of our covers carry both.

***AND REMOVING THE INDEX IS IN THE CODE, NOT IN MY TASTE.*** `$Cover.defines` runs `writing.classes.remove(this, 'pd-canonical')`, and `pd-canonical` is what the theme's counter keys on, so a cover is already uncounted. `$Synopsis` and `$TableOfContents` run the identical line. All three remove `$index`, and the three specifications only say out loud what the package already enforces.

```
$SynopsisSpecification extends $ChapterSpecification
    Index       removed
    Type        overridden to Synopsis
    Of          added, necessary, links to the book it summarizes

$TableSpecification extends $ChapterSpecification
    Index       removed
    Type        overridden to Table of Contents
    Contents    added, necessary, one link per chapter
```

**Held for his word:** the Title printing as a self-link, `[The Specification](#the-specification)`. It is in the model, since `$Title` carries a `$SelfReference`, and it makes every heading an address to copy. Eirian's library never links a title.

**Also his, and not yet done:** *"I want the code where the formal view is rendered to look excellent."*

## <a id="mechanism"></a>How it is implemented, thought through 5 December

**His charge:** *"Don't do anything but think hard about how to implement this elegantly."* And the **hard constraint**: *"The chapter file itself has to be as elegant to read as possible, so most of the complexity of multiple views needs to be in abstractions in the reference manual."*

And his question, which is the design: *"Is the formal view reading annotations and in general being more reflective to get its structure?"*

### The answer, read out of `Writing.tsx`

`$Writing.view()` is four lines and they decide everything:

```tsx
const children = <>{this.write()}{this.annotate([...this.annotations].reverse())}</>;
return layers.reduce((drawing, Layer) => <Layer className="pd-container">{drawing}</Layer>,
    this.container({ id: this.id.value, className, children }));
```

Three facts fall out of it.

1. **`write()` produces the children, and it is the same in both views.** It maps `this.text` to components. Nothing about the content differs.
2. **`container(props)` is the only thing that decides what a writing looks like.** It takes the first of `containers` and wraps the children in it. `$Block` already changes it, `writing.containers.replace(this, 'span', 'div')`.
3. **`$Reference` is already an `<a>` layer**, added through `containers.add(this, this._anchor)`, so **a link is clickable in any view at no cost**. That answers his *"we will have clickable links"* before anything is built.

***SO THE FORMAL VIEW IS A CHANGE OF CONTAINER, NOT A SECOND `write()`.*** The same tree, the same text, the same annotations, different characters around them. A heading's formal container emits `## ` and then its children; a paragraph's emits its children and a blank line; a reference's emits `[`, its children, `](`, its identifier, `)` with the anchor layer still outside it. Nothing else moves.

**And the page is one `white-space: pre-wrap` surface** in Consolas 14 on `#1E1E1E`. That is what makes it an editor rather than a document with a dark stylesheet.

### What is reflective, and what is declared

He guessed it and the guess holds. **Almost all of it is reflection.**

| | read from | code per class |
|---|---|---|
| the structure | `text` | none |
| the head | the chapter's own `annotations` | none |
| the annotations block | `annotations` of each writing in the section | none |
| the numbering | assigned by the walk | none |
| clickability | the `$Reference` layer, already there | none |
| **the form** | **declared** | **one line** |

So: **one generic formal look on the library's base writing, plus one declaration per class saying which markdown part it is.** That is the whole implementation, and the declaration set is closed.

### The parts of the formalism

His *"an object that represents the parts of the formalism, and these are .public components, used in both places."* Eleven, and the list does not grow:

| part | book | formal |
|---|---|---|
| heading *n* | `<h{n}>` | `#`×*n* and a space |
| field | a line | `Name: value` |
| block | `<p>` | text, then a blank line |
| line | `<div>` | text, then a newline |
| inline | `<span>` | text |
| link | `<a href>` | `[` text `](` target `)` |
| emphasis | `<em>` / `<strong>` | `*x*` / `**x**` |
| fence | `<pre><code>` | three backticks |
| item | `<li>` | `- ` or `1. ` |
| rule | `<hr>` | `---` |
| mark | drawn, or nowhere | `[n]` and an entry |

**Two of these are already annotations in the package**: `$Inline` and `$Block`, in `Composition.tsx`, which unexpress each other through `annotations.after(this)`. The axis exists; what it lacks is a markdown form.

### The one rule for annotations

> **Print the writing, then print what is said of it.**
>
> An annotation said of **the whole** prints as a field at the **head**. An annotation said of **a part** prints as a numbered entry at the **foot**, with a mark where that part stands.

One mechanism at two scopes, which is why the chapter header and the Annotations block are not two things. The head is unnumbered because a number exists only so a mark can point at an entry, and nothing in the writing points at the chapter's own title.

### What the chapter file costs

**Nothing.** It stays exactly as it reads today, and no word in it mentions markdown or the formal view:

```tsx
<Chapter>
    <Title>[[ The Specification ]]( Sprint 134 )</Title>
    <Paragraph>The sprint that says what this library is made of.</Paragraph>
</Chapter>
```

The constraint is met structurally rather than by discipline: there is nowhere in the chapter file for the second view to leak into, because the second view is a property of the classes it uses.

### Three things that break, named now

1. **The index is still CSS.** `counter-increment: chapter` cannot be printed, so `Index: 0` is unwritable until a chapter holds its own number. This is draft item 4a and it is his.
2. **A mark on a phrase** needs an annotation said of an *inline* writing. The package allows it, since an annotation is said of any writing. What is missing is an elegant way for the chapter file to say it, and **that is the one place the hard constraint is under real pressure.**
3. **The walk carries state.** Numbering is per section in document order, so the formal view is a walk with a counter rather than a pure per-node function. Said here rather than discovered later.

## <a id="mockups"></a>The first act: mockups

**On his word, and never asking him to imagine.** One page, one switch, real content from a book that stands, no lorem. What the mockups must put in front of him:

1. **The head**, two or three field vocabularies against each other, so R6 is cut by reading rather than by proposing.
2. **The body**, prose shown whole against prose elided, so R4's selection is cut.
3. **The register**, dark page against dark panel beside white paper, so R10 is cut against his own 4.5.

## <a id="components"></a>The components, built properly this time

**His word: *"we should create good components in the reference manual that use $Chemistry and .public."*** The frameworks and the rules that bite are written out in [the previous chapter](138-sprint-133--the-successor-library.md#frameworks). The ones this sprint will meet:

- A second drawing is a **look**, `@look('data') $view()`, declared where the first is.
- A thing said of a writing is an **annotation**; a thing a writing **is** is a type, set through `$is` and asked with `is()`.
- A field initializer is the class constructor: **a reference belongs in the bond constructor**. This sprint has already tripped over it once, in the title line's span.
- Member order, a property being argumentless and returning data, markup fully expanded, and a name as general as the code it names and no more.

## <a id="stripping"></a>The manual stripped

**His word: *"We can remove things like specification and justification in reference manual. Let's strip it down to just what the books we have will need."*** The manual stands at eight chapters, carried whole from the predecessor and slimmed only where the bind refused. Measured against the three books that exist:

| chapter | needed by the three books |
|---|---|
| The Book | **yes** — the class every book extends, and where the theme is registered |
| The Theme | **yes** |
| The Running Head and the Byline | **yes** |
| The Faces | **yes** — cover, synopsis, table, front, subtitle, title lines |
| Developing the Library | **yes**, as tooling: the workbench |
| The Reference Manual | **yes**, and it grows: the third mode and the tree are its sections 4 and 5 |
| **The Paper** | **no** — a publication held as a resource, and the successor holds no library of publications |
| **The Books** | **no** — the kinds of book a subject keeps, and the successor holds no subject |

**Proposed, his to cut**: the last two go, and the six that remain lose their justification apparatus where it documents a decision no standing book depends on.

## <a id="open"></a>The open list, 7 December

Written down on his word: *"Write down a todolist if all the things I have asked and then send out agents to do them."* Each line is what he asked, in his words, and where it stands. A line is closed only when it has been driven in the browser.

**The content tree**

1. **Fast.** *"The componenet is far too slow."* **Done.** A turn in the manual took 1.4 to 3.5 seconds, measured, because every press redrew all seventeen chapters and highlighted each chapter's code twice. While a book is editing only the open chapter and the table are drawn now, and a chapter's own listing is left to the file's page. Median 209 to 270 milliseconds over three drives, worst 410.
2. **The arrows work.** *"the arrows dond't work"*, then *"Drive the app and check every arrow of the tree... The tree needs to work."* **Done.** A folder holds whether it is shut and its arrow flips that; three arrows driven, each shutting and opening its folder without turning or moving the page, and a shut folder staying shut across a turn.
3. **Reusable tools, wrapped in $Chemistry.** *"Use reusable tools and wrap them in $Chemistry."* The arrow, the file's name, the square and the head's turns are each a word of the package with its element or role set and a press method, the way the listing bar's tabs are. No library was added.
4. **Starts open.** *"Start the file tree open. It looks good."* **Done.**
5. **Copied from his editor's file tree.** *"Copy that one."* **Done.**
6. **No second face.** A sans was tried in the tree and he struck it: *"no!! We are not having random fonts..."* **Done**; the tree is in the library's own font and the theme has no second one.
7. **The book view is a table of contents, not a file tree.** *"One is a file list and one tree is not... A file trtee doesn't fit in a table of contents."* **Done.** On the table's own page: each part with its chapters under it, no arrows, squares, files or head.
8. **The files of a chapter are the files its listing names.** Found by driving: the tree listed every file appended beside a chapter while the pane could show only the one its listing named, so most file rows did nothing. **Done.**

**Opening a book**

9. **No cover on a refresh.** *"The cover flickers on refresh for non cover chapters."* Measured: the front was drawn for about a second before the chapter, because the app first drew every book at its address without the fragment, a rule made for a printed page that the live server has no print to agree with. **Done** in the binder's `application/main.tsx`, the suite at 187 of 187, carried to all five copies on his yes. The bound site has a second cause and is left: *"The published site is being deprecated. Leave it."*
10. **A turn lands at the top.** *"Check for that janky hop - I think it has to do with placment of anchors."* He was right: the browser scrolled to the chapter title's anchor after every turn and stopped 75 pixels down, past the running head. The title's anchor carries a scroll margin of a whole screen now. **Done**; 75 before, 0 after, on every press.
11. **Manuals are special; every other book is normal.** *"Yes referenec manuals are special. They get their own parts. Every other book is normal. The rerferebncem manual parts should work for a full screen appendix that we can put in any book to hold its toold."* **Done** for the first two sentences: the wide view as default, the content tree and opening at the first part are said by `$TheManual`; an ordinary book opens on the page and its cover opens its table. I had spread all three to every book that morning on his word to generalize. **Owed:** the full-screen appendix for any book. Nothing is built for it and no book has one.
12. **A section heading no longer throws the reader to the cover.** Found by driving: a heading is a link to its own fragment, and a paginated book opens its cover for a fragment that is not a chapter. Headings other than a part's are not pressable now. **Mitigated**, not fixed: the book resolving a fragment inside a chapter is the package's, and is a pitch.

**The look**

13. **The ink is a pencil's grey with the least Tiffany blue that can be seen.** *"pencil grey mixed with a min perceptible tiffany blue"*, *"Find a pencil grade that's darker"*, and of the names, *"Just call it pencil grey and express the meaning in comments/ Add a comment for all the colors."* **Done.** `pencilGrey` is a 9B laid down firmly, `#303030`, read off pencil makers' grade charts since no standard publishes a grade softer than No. 2; the ink is that with fifteen parts in a hundred of `dougsTiffanyBlue`, resolving to `#3d4645`. Every colour of the theme has a name and a comment. The measurements are in [How the Library Looks](../developing-inexplicable-phenomena/04-how-the-library-looks.md), section 5.
14. **The title's hover can be seen.** **Done**; it rests at the ink and settles to `hofstadtersBlack`.
15. **A standard reading size.** *"Why is our font for the reading impared?"* **Done**: 16px, labels 13px.
16. **No bold.** *"no bold. The file tree top can be slightly bold. Subtle."* **Done**, the cover's title and a table's header row included.
17. **No fade on a page opening.** **Done.**

**His name**

18. **The signature.** *"make this component a resource associated with a chapter in my book, so that people know it represents me. And import it from there where my name goes."* **Done**: `$Signature` beside The Signature chapter of his book, drawn on every front's author line. Measured: turquoise inside a black outline as the pointer nears, growing only within about 48 pixels; the shimmer at 0 after one second of hover, full at eleven; staying when the pointer leaves; resuming at once. The paragraph in his chapter is ghostwritten and is his to correct. Opening the book resets the shimmer, since the front is not drawn then.

**The rules**

19. **No comments in a chapter.** *"Chapters are not allowed to have comments. You have to use .lib"*, and *"Remember to move comments to a book in your libraray called inexplicable-phenomena."* **Done.** 357 comments came out of ten code files, every other token proven identical; their 7,000 words are chapters 4 to 13 of [Inexplicable Phenomena](../inexplicable-phenomena/.cover.md), with a mark wherever one is no longer true. The theme's colours keep a comment each, on his word.
20. **The development specification.** **Done**: [Developing Inexplicable Phenomena](../developing-inexplicable-phenomena/.cover.md), six chapters, catalogued.
21. **The manual's chapters agree with its code.** Being finished as this is written.
22. **Drive the app and use it.** *"Please drive the app and attempt to use it."* **Done** twice: the whole app by Queenie, sixteen defects listed, and the tree by me, 31 checks of 31.

**Found by the drive and not fixed**

- Every chapter of the manual is labelled CHAPTER 1. Inherited; the fix is the index in the model, which is his.
- At 1280 wide the listing bar's last switch is cut off; at 1920 it fits.
- The wide view keeps an empty right column for a chapter with no file.
- Every cover carries the same imprint line twice.
- A few links point at the page they stand on and show the hand.
- The browser tab reads the same on every page.
- React's "cannot update a component while rendering" warning on every turn. Inherited: the book's view defines its annotations, and Paginated moves a class on two chapters while it does.

### <a id="journey"></a>Added the same evening: the journey and the first chapter head

- **The journey.** His words: *"clicking on the right whitespace of the screen go back modularly"*, *"make the left and right arrows do the same thing"*, and, asked what back and forward run through, *"Through the path through the app, which I would like to be stored"* and *"This is stack stuff like the browser arrows."* It is built on $Chemistry's own persistence: `$Journey` is an `$Atom` in [the book's code](../../../reference/2-on-books~code.tsx), three fields, kept under the name of its class in the one hydration record and recalled on every page. No storage code was written. The clauses are [The Book](../../../reference/2-on-books.tsx), section 3. Driven as a reader, 23 of 23: both arrows, both margins, across two books, a reload, a new day, and each guard.
- **A first construction races its recall.** An atom's own field initialisers run after its constructor has recalled, and the record lands again a microtask later, so an atom read in the tick it is first built shows its defaults. The journey is built once when its module loads and first read at the book's turn, long after.
- **Where the listeners stand.** The margins of a page are `#root` or `html`, outside the book's own element, so a handler on the book never hears them. The listeners are the window's, put up at the book's mount and taken down at its unmount.
- **A pitch, not built.** The application's router has no door for a move made by code. The book pushes the address and fires `popstate`, which the router already listens for. A `go(place)` on the router would be the honest seam, and it is the package's.
- **Not ruled.** Whether a journey lasts a day or forever: built as a day, said so in The Book 3.8. And his Index is 0 where [The Chapter](../../../reference/1-on-chapters.tsx) 3.7 counts from one.
- **The chapter head and its palette.** His start is the head of [the example chapter beside On Books](../../../reference/1-on-chapters~specification.md), with a question mark after an optional name. It was first kept whole as a file of its own, a chapter of his personal library named in the public manual, and he struck it: *"This is NOT the example you use. C'mon guys... personal."* The values are now the manual's own and that file is gone. His comment on each line stands to its right as a `//` annotation, all in one column, on *"Maybe // comments aligned to the left is a neat way to bridge markdown and JavaScript - and we use that as annotations"* and then *"Aligned right but on their left"*: a trial, The Chapter 6.6, since 1.5 and 4.5 still specify numbered marks and a block. A grammar in [The Chapter's code](../../../reference/2.4.5-on-specifications~code.tsx), written with the highlighter's own language interface, tells a sign, a field's name, an optional name, the title, a link and an annotation apart, and the theme colours each in a colour he has named: The Chapter 6.4 and 6.5. Read off the photograph: his Tiffany blue and the opalescent turquoise are one colour at full strength, so a field's name is drawn 40 parts in a hundred toward the pane's dim; the honey reads as cream more than as warm. His to judge.
- **The example made virtual, the same evening.** His word: *"First why don't you make this all virtual"*, with a head of his own: On Chapters, Which Describe Themselves, The Author that Authors Herself, The Subject that Catalogues Itself, `Chapter < Self-Referential Chapter, Perfectly-Typed`, Index 42. And the page he wants: *"We don't want a lot of text. A brief intro to what a chapter is"*, *"each section should exist with its abstraction"*, the example that serves as a specification close to the top, and every defined thing a link: *"Cover is a type of chapter, Table of Contents, etc... and those are all links."* His intro is kept verbatim, cleaned of typing: the library is closed under books, which means that everything there is to know about the library can be found in one of its books, including the code used to create this site. The tone has a source, the team library's Bookkeeping cover: a cover is a chapter that self-describes, a subject is a book that self-catalogues. The old body of the example is gone, and its source, `1-on-books~example.tsx`, is now the source of nothing.
    - **Added by the team and his to strike:** the Book and Part lines he had left out, and four short paragraphs after his two sentences.
    - **Not defined, and his:** where each link goes (he named On Autobiographies for Author and On Subject Catalogues for Subject, and neither exists), what `<` and the comma mean in Type, and what Perfectly-Typed is.
    - **Asked: can the things in the block be pressed with only the pointer changing.** Yes, by his ruling of 4 December above that no markdown is rendered: when the chapter draws itself in this form, each link is one of the library's references drawn as its words. Not built. Today the block is a text file, so nothing in it can be pressed, and The Chapter 1.4 still prints a link with its address.
    - **Measured:** at 1536 wide the editor's pane is 512 and holds about 63 letters of the code font, so the annotation column, which starts at 48, is cut there. The page view's block is 640 and holds all 75. The prose is wrapped at 62.
- **Fixed on the way.** The cover's Subject label was an attribute the type check refused. It is the label word now, real text with a space after it.

### <a id="rebuilt"></a>8 December: the manual rebuilt

His words: *"This is no good ... we don't need it. I want writing to be very minimal. We want that specification near the top"*, of five numbered clauses of The Chapter; *"always write in my voice or no voice"*; *"Special chapters? There are an infinite number. Cover them one by one!"*; *"And can we refactor the book? No tools. You have: On Books, On Subjects, On Libraries ... We could do a part called: On Reference"*; *"Look through the code, throw away the dead stuff, rewrite the good stuff to follow great coding practices with $Chemistry and .public ... make me a reference manual that makes me proud"*; and, mid-turn, *"IF any of my parts are empty to create them. Let me know though"*.

- **The book.** Four parts and twenty-two chapters: On Books (On Chapters, On Covers, On Synopses, On Contents, On Parts, On Navigation, On Running Heads), On Subjects (On Subject Catalogues, On Autobiographies), On Libraries (On Themes, On Journeys, On Workbenches), On Reference (On Specifications, On Listings, On Switches, On Editors, On Content Trees, On Appendices). The cover of each part is the chapter of the thing it is named for.
- **Created to fill his parts, and told to him:** On Subjects, On Subject Catalogues, On Autobiographies and On Libraries hold a specification and no code of this manual. Each annotation in them was read off what the package and the binder enforce today: an autobiography is by what it is about, a book others are filed under is about something, the library is the one book filed under itself.
- **A page.** The title, the specification drawn inline by `<Specification />`, at most one short paragraph, and the code in the listing. Ten chapters have a specification. His own words stand on two pages, On Books and On Chapters, with every type a link.
- **Mine, in his form, and his to strike:** the one sentence each of On Navigation, On Running Heads, On Themes, On Journeys, On Workbenches, On Reference, On Listings, On Switches, On Editors, On Content Trees and On Appendices, and the two sentences of the synopsis.
- **The code.** Fourteen files, one a chapter, split out of five. The library has its own `$Book` and `$Chapter` under the base names, on his word of 7 December, and the faces and the theme are named the same way. A chapter says its own navigation and carries its index, so a chapter's label reads its own number where every chapter had read Chapter 1.
- **Thrown away:** the byline, the appendix annotation, the plate and the opening, the post, the table's face, the example and the inset, the running of an HTML file in a listing, the binder's two numbering rules, and thirteen chapters with their grammars, sources and prints. All of it is at commit `24ffdeba`.
- **His notes.** [The Voice](../../../identity/.subject/2-my-voice.tsx), a chapter of the book signed Doug, on his word *"Start taking notes on my writing style in my autobiography (well the teams)"*. Eight lines, each built from words of his. That the autobiography he meant is this book is my reading.
- **Verified.** Type check: zero errors, the two carried ones gone with the dead code. TSX shape: 60 files, 445 elements, 0 faults. Bind: exit 0 at 27.6 s, 4 books built, 4 pages drawn, 5 read back, 10 stale files removed; 41 keys and every reference resolves. Driven as a reader on the live server: 40 checks of 40, every arrow, every chapter row, every part by its name, both turns of the head, a square to the page view; turn times median 372 ms. Every one of the 22 pages visited: each title, each link landing on its chapter, no specification scrolling sideways at 1536 wide.
- **Refused by him the same day, on the first page he read.** *"Nope! Too ugh... Why can we brainstorm how to wrie this... The file tree is not a part of a book even. Alright how do we plan the structure of the parts of the reerence manual. How do we do it?"* On Books had carried a folder of files as the specification of a Book, which is how a book is kept and not what one is. The block was taken down. The structure of the parts had been decided and built without him, and is to be planned with him, a part at a time.
- **Inherited and still standing:** React's cannot-update-while-rendering warning on a turn; an empty right column in the editor for a chapter with no code.
- **Not done:** the links inside a specification are not pressable; the sheets of the editor and the content tree still break the surface's rules; The Voice and every sentence of mine are unread by him.

## <a id="scope"></a>What this sprint is not

- **No design book.** His word: *"We can work outside of a design, just because we don't have a design yet. After we have our core classes, we can initialize a design book."* So the mockups are not sketches of a design book; the design book is initialized after the classes stand, and it is the next sprint's opening.
- **No change to `.public/package`.** Every rule this sprint needs is already in it. If one is missing, it is pitched and not patched.
- **No second built package.** The successor's copy stays a snapshot until the rename.

## <a id="charge"></a>His words, verbatim

*"So let's build a sprint out of specifying the basic structure of our two views. Getting the formatting and transition between them right, and using it. We can work outside of a design, just because we don't have a design yet. After we have our core classes, we can initialize a design book."* — 4 December 2026.

*"But we should use mockups and we should create good components in the reference manual that use $Chemistry and .public. We can remove things like specification and justification in reference manual. Let's strip it down to just what the books we have will need."*

*"Truly, two different views of the same underlying object. Something that is meant to be endemic and definitional to the whole class hierarchy."*

*"Yes, this in fact was the use case I invented that for."*

*"We are going to need to design that seriously. It should allow us to play games a bit more. In that view, the cover and table of contents are generally placed together. This is complex. This will be a bit hard. But it will help us be a bit more formal. In some sense, we should focus on this view a bit, because it will help us get the rest right."*

*"Not all detail should make it onto this view. It should be more about metadata and annotations."*
