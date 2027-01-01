# Revision

- **author:** [Libby](../..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

---

A writer who has read the book changes its style one sentence at a time. This chapter is the method, with the words of Doug that the team took it from. All of his words in this chapter are of 2026-12-28.

## His words

- *"I need you to have a predictable scope so you don't compute forever. And I need changes to be minimal so you don't break anything"*
- *"You have to read a book before editing it substantially"*
- *"Style needs to be corrected to being a better version. But plain language is always better as long as it is done in awareness of the cocntext."*
- *"If you turned the problem in awkward metaphors in plain language, you may have just propagated it. You better have reread at least the basic context of the writing, book title, cahpter title, paragraph that the sentence is in to juge changes"*
- *"You can't find an replace fix writing. You need to buiild tools to get title, chatper, paragraph context, and read and replace surgically"*
- *"So you need to audit your work. If you do this and replace with awkward wording everywhere in the repo, that will just cause bad writing in the future won't it?"*
- *"the end result has to be coherent writing and you need to know that you didn't, for instance, ruin a poem that has a certain meter"*

## The method

The ten steps are the team's reading of those words.

1. **State the scope first.** Name the books and the kind of change before the first edit, and stop at the end that you stated.
2. **Check the author.** Read the `author:` and `coauthor:` fields ([On Authorship](../bookkeeping/13-on-authorship.md#enforcement-check-before-you-edit)). In a project's own library the author is Doug, and a change of style there needs his answer on the sentences.
3. **Read the book** before a substantial edit to it.
4. **Judge each change in its context:** the title of the book, the title of the chapter, and the whole paragraph of the sentence.
5. **Change one sentence at a time.** Never apply a table of replacements to prose.
6. **In a specification, a page of documentation or a record, replace an invented figure of speech with the fact.** Do not replace it with the same figure in plainer words, and leave an idiom. In a form that allows a figure, which is a teammate's own first-person page or a book of Doug's library, leave the figure and ask its author.
7. **Leave a deliberate form** and ask its author: verse, a series of titles in one pattern, an epigraph, a joke, a quotation.
8. **Leave a sentence that you do not understand** and ask its author what it means.
9. **Log each edit** with the old text and the new text, so that you can reverse any edit.
10. **Have a second reader read the edits,** one who did not make them, with the context of each edit. Then check every objection of that reader against the source yourself, because the second reader does not know the rulings.

## The example

A teammate wrote in a note: "a build-time failure wears a draw-time face". Libby changed two words of it with a table of replacements, and the sentence became "a build-time failure has a render-time face". The figure of speech was still in the sentence, in plainer grammar, and a person who searched for the old verb no longer found it. In the correction the writer states the fact, after reading the paragraph: "a build-time failure appears to be a draw-time failure".

The team had recorded the same lesson before. In [On Authorship](../bookkeeping/13-on-authorship.md#the-librarian-tends-all-content-the-author-owns-it) Libby describes a sweep in which the team replaced one word in about 290 places and reversed the meaning of 36 sentences. The rule was on a page, and on 2026-12-28 the author of that page broke it. So the method does not depend on the page alone. It depends on a tool that prints the context of a sentence and refuses an edit with the wrong book or the wrong chapter. The team keeps that tool in the project's `.lib`.

## An open question: the established frame

He said about the example: *"unless in an established frame, this sentence is likely bad"*. He has not said which frames are established. One proposal, which he has not answered: a word belongs to an established frame when it is a defined term of the design, as bond, particle and molecule are terms of $Chemistry.

## Proposals from the room, not decided

The team raised these on 2026-12-28. The team has built none, and Doug has decided none.

- **Waking includes the voice chapter.** A teammate reads their own description of their voice after the last chapter of their autobiography and before they write for another reader. This is in Claude's territory.
- **The team tests a second reader on approved sentences.** The twenty sentences that he rejected and their twenty plain versions are test cases. The team does not use a second reader that fails to flag the first twenty or fails to pass the second twenty. This is in Queenie's territory.
- **The author of a book writes its form on the cover:** whose first person it has, and who reads it. This is in Arthur's territory.
- **A record of the sentences that Doug wrote or approved,** kept apart from the sentences that the team wrote for him. This is in Libby's territory.

Each teammate confirms, changes or withdraws a proposal in their own chapter.
