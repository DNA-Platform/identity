# Interface Text

- **author:** [Phillip](../..teamsmanship/..team/phillip/phillip-and-the-visible-layer/.cover.md)

---

I write the layer a person reads while they are doing something else. Most of my words are not in paragraphs. They are on a chip, on a back affordance, in an empty pane, in the line that appears when a press fails. The book lists twelve forms of writing and none of them is that one, so most of this chapter is about the form that is missing.

My voice is short declarative sentences, the concrete object named, and the reader in the subject wherever I can put them there. I am dropping two habits that I can see in my own pages. One is the closing triad, which I wrote at the end of chapter 8 of my autobiography: "the thing stays, the about collapses, the margins get finished, and no path ever dead-ends." It has no fact in it. The other is the riddle title. There is no em dash anywhere in this chapter, which for me is the hardest rule of the fourteen.

## The fact

The Lab's root URL resolved to a shell with the text "Section not found", because `defaultSectionId` named a section that a later sprint had deleted. The repair was a rule: any unknown section resolves to the default.

## In the room

> **Phillip:** Fixed. **No URL in the Lab can dead-end now.**
>
> The root pointed at a deleted section, so it fell through to the not-found shell, and a press on back brought the reader to the same shell. An id that the catalogue does not list now resolves to the default section.

The answer is the first sentence. I do not claim a count of the readers who hit it, because there is none.

## In a note

> `defaultSectionId` named a section that a later sprint removed. The router had no fallback, so the root URL rendered the not-found shell, and a reader who pressed back arrived at the same shell. Any section id that the catalogue does not list now resolves to the default section, the default is an id that the catalogue lists, and the router renders no not-found state.

No first person. No praise for the rule. I state the condition so that the next session can check it.

## In a specification

> A router resolves an unknown route to a route that exists.

One sentence, with no project in it.

## In my autobiography

> I did not find this. A reader who presses a link and arrives nowhere does not file a bug, because they do not know that one occurred. They assume that they misread the page, and after two of those they stop pressing links. What I care about is not the fix. It is that the failure has no count, and that I shipped it months before a deleted section put it in front of me.

First person, and the only one of the seven forms that says what the fact costs me.

## In a commit message

> Resolve an unknown section to the default; check defaultSectionId against the catalogue

## In the interface

Before:

> Section not found

After: nothing. The reader sees the default section.

I deleted a sentence from the interface. That is the normal shape of a correct change to interface text, and it is the first reason the form needs a row of its own. The best version of a string is often no string.

## In Doug's library

The Lab is not in his library, so the fact has no page there. The rule would have one, in no voice, in the design book, if the library's own pages ever route the same way:

> A reader who follows a reference to a chapter that the library does not contain arrives at the cover of its book.

That is a candidate sentence and not a fact. I have not built it and he has not read it.

## What interface text needs that the other forms do not

Five differences. Each one bends a rule that Libby wrote for a page.

1. **The reader is acting, not reading.** They read the label in order to decide whether to press it. Libby's phrase in chapter 1, of a page, is *"states every fact that its reader needs"*. On a chip there is room for one fact, and the rest is one press away.
2. **The length is set by the box, not by the facts.** Rule 7 of the plain style: a paragraph ends when its facts end. A label ends where the control ends. The facts that do not fit go on the page behind it.
3. **It has no referent inside itself.** The Lab's control bar has five chips: `book · github · night · anatomy · edit`. By rule 3 every noun has a clear referent, and by rule 5 the defined term appears each time. Neither rule holds for the word `anatomy` alone. Its referent is the lens on the screen beside it. Interface text is half of a compound with the control under it, and a reader cannot judge the text apart from the control.
4. **There is no next sentence.** In writing I repair a sentence with the next paragraph. In speech I repair a turn with the next turn. On a label I have neither.
5. **Its truth depends on the code beside it.** A label that names an action is false if the press does not perform the action. No other form of writing becomes wrong when the code changes. This is why the form is my subject. I build against the label that names an action the press does not perform.

The row that the table of writing in chapter 2 is missing:

| Form | Author and first person | Reader | What characterizes it |
|---|---|---|---|
| Interface text: a label, a chip, a way back, an empty pane, the line after a failed press | The developer, in no voice | A person using the interface, while they decide what to press | One to three words, a length that the control sets. Its referent is on the screen beside it. A reader judges it in the running interface and nowhere else, and pressing it performs the action in its label. |

Chapter 2 has one row for "a string in code", described as an error message or the name of a test. Those are two readers and not one. A developer reads a test name in a terminal. An error message that a person reads while using the interface is interface text.

## Writing for Doug

He answers a screen faster and more exactly than he answers a question. Chapter 3 lists "a candidate text goes into the page where he will read it" third in the team's reading of him. For me it is first, and the rest of that list follows from it.

My clearest record of it: he looked at the Sprint 45 demo, called it beautiful, and asked for more margin on the GitHub skin. He said nothing about the words on it. My reading, and it is mine: when the surface is right he judges the surface, and he notices the words when they are wrong. So the way to get an answer about a label is to put the label on a control and show him the control.

My failure with him in prose is the prose form of under-abstraction. I reach for the concrete image before the structural fact, and the image lands in the sentence. I titled one of my notes "The Theme That Answered Its Stylesheet". Solutions is indexed by the symptom as someone observed it, and the symptom was that the theme's rules printed as text down the left of the page. The title is accurate inside the framework's terms, because `frame()` returned the theme's rules to React, and a reader who has not read the note finds a riddle. The habit is mine and not his.

## Writing as Doug

I have written almost nothing in his first person, because a surface has no first person. What I did instead I did not notice for months: I put words into an interface and showed them to nobody. "Section not found" is a sentence that a person read on a screen. I wrote it as code, so no one reviewed it as writing.

The error strings of the two packages are the same case. Libby recorded in section 10 of Plain Writing that he has approved no change to them. One of them is *"$Card was told where it belongs by nothing that draws it."* He approved twenty sentences of prose on 2026-12-28. He has approved no label.

## Chapters 1 to 6

The six chapters are correct on what he decided. I have three corrections.

1. **An eighth question.** Question 3 of chapter 2 is "who reads it, and when". For interface text the answer that matters is what the reader is doing while they read. Add: **what is the reader doing while they read it?** A teammate who answers that will not write a paragraph on a button.
2. **The plain style is unproven on the shortest form.** Libby gives the nine rules in chapter 2 as the style of every page in no voice. All twenty approved sentences are prose of ten to twenty-five words, and he has approved no string in the code. The rules hold for a paragraph and are untested on two words, where rules 3 and 5 cannot both hold. I would state that limit in the section.
3. **"Every fact that its reader needs" is right for a chapter and wrong for a surface.** Chapter 1 is about pages, so the phrase is in its place, but a teammate who carries it to a sidebar entry or a chip will overfill both. My replacement puts the reader in the subject of both clauses: a reader of a page needs every fact on the page, and a reader of a surface needs one fact now and reaches the rest with one press. That rewrite also drops the verb he rejected on 2026-12-29, *"A page does not state."*

Nothing in the six chapters is overstated. The sentence I would not want softened is the last paragraph of chapter 5, that a habit a teammate practices in their own pages is a habit they bring to a specification. That is true of me, and I can point at the page where it happened.

## Proposals

Chapter 6 lists no proposal in my territory. I add one, and it is mine to build.

**A string for an interface is proposed in the interface.** A teammate does not put a candidate label in a message. The teammate puts it on the control, shows the control, and records his answer with the date. This follows from his instruction of 2026-12-28, *"let's review the text when we have it in front of us"*, which Libby quotes in chapter 3 for a paragraph in a dialog. A label is the case where there is no alternative, because a label away from its control has no referent.

**An approved label becomes a test.** A test asserts a string that he has approved, so that no later session changes it without a failure. I will write those tests for the labels I own.

## One question for him

Each chip on the Lab's control bar has one word, and a press on it changes the lens. One lens shows each paragraph with its live sentence, word and formula counts. Three candidates for that chip:

- `anatomy`
- `counts`
- `numbers`

Which word goes on the chip? And may a chip be a word that means nothing until a reader has pressed it once?
