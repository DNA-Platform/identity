# The Right Scope

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** scope · class hierarchy · theme · levels · $Book · $ReferenceManual · face · override

---

***A thing is declared once, on the most general class it is true of, and nowhere below it.*** Doug, 2026-12-07: *"Everything needs to be applied at the most basic abstraction (like header choices etc... need to be specified generally and the table needs to be specified for all reference manuals in the reference manual)"*. And then: *"And generalize these beyond the reference manual, Everything has to be placed at the right scope using the class hierarchy"*.

## <a id="the-scopes"></a>1. The scopes

1.1 A choice about headings lives in the levels of the theme, once: the size, the weight and the colour of a title and a heading. The method is `levels()` in [the theme's code](../../../reference/3.2-on-themes~code.tsx).

1.2 A thing true of every book is declared on the book class of the library, `$Book`, in [the book's code](../../../reference/2-on-books~code.tsx).

1.3 A thing true only of a manual is declared on `$ReferenceManual`, in [the form's code](../../../reference/2.4-on-manuals~code.tsx). The `.book.tsx` of a manual re-exports that class.

1.4 A face styles what is its own: a cover, a synopsis, a table of contents. A face never overrides a general choice.

1.5 A thing true of one book alone stays beside that book and enters no manual: [The Reference Manual](../../../reference/4-on-reference.tsx) 2.3.

1.6 The test, before anything is placed: name the class the sentence is true of, then go up one class for as long as it stays true, and stop at the first class where it is false. One class too high is the same error as one too low: 2.1 and 2.2.

## <a id="worked"></a>2. Worked on 2026-12-07

2.1 The table of contents of a manual is a content tree. He asked for it "for all reference manuals", and that is the class it is true of: `$ReferenceManual` adds the `ContentTree` annotation to its table in its `$Bound`, and no table writes it. I first placed it on `$Book`, one class too high, and he corrected it the same day: *"Yes referenec manuals are special. They get their own parts. Every other book is normal. The rerferebncem manual parts should work for a full screen appendix that we can put in any book to hold its toold"*.

2.2 A manual opens in the editor view, at its first part. `$ReferenceManual` adds `EditorMode` in its `$Define` and overrides `start`. Every other book is normal: `$Book` adds `PageMode`, and its `start` is its table of contents. This too stood on `$Book` for part of the day, and came down on the same words. **Revised in direction on 2026-12-15**, the code standing as it is until he rules on the plan. Doug, in his notes on The Book: *"aren't we basically adding this whole theme, what is here now, to the basic Book abstraction for the IEXP library? We should. A design book is not a type of reference manual, so it is likely the case that a lot of what you have in reference manual should move here."* And: *"everything else about this page is what the default look of IEXP is. So why don't you plan the refactor"*. By 1.6 the test is asked again of each piece of 2.1 and 2.2; the plan is in [Sprint 135](../projection/140-sprint-135--the-illustrated-book.md#notes-15-night). **Ruled on 2026-12-20:** *"all books should open to the first chapter with the navigator as the table of contents. That will make life easier. Let's get that done"*. Opening at the first chapter is true of every book, so `start` stands on `$Book` and the manual has none of its own; `$Book` says `EditorMode` as well.

2.3 Only a manual holds its chapters to the numbered form. `$ReferenceManual` carries the specification that holds them. `$Book` does not.

2.4 No weight shows a depth. The levels of the theme set the weight of a title and a heading, so no face sets it again.

2.5 What stands for one person is kept in the book of that person. His name is drawn by `$Signature`, which stands beside The Signature chapter of his own book, in [the signature's code](../../../identity/.subject/1-my-signature~code.tsx), and `$Front` imports `signatureOf` from there for the author line of every front. Doug, 2026-12-07: *"make this component a resource associated with a chapter in my book, so that people know it represents me. And import it from there where my name goes"*.

I read each of the five in the files at the close of that day. The file is the authority on the name of a method.

## <a id="specializing"></a>3. How a class is specialized

3.1 A subclass overrides. A base class never branches on which subclass it is. Doug, 2026-09-03: *"learn to write OO, and stop trying to put things on Writing, when in fact the right answer is to override something in writing."*

3.2 A subclass is a special type of its base. Doug, 2026-10-06: *"You don't subclass to get plumbing. You subclass semantically"*. A thing shown or placed differently is an annotation beside the class, never a subclass of it.

3.3 A base class is not designed from the subclasses in front of it: [Polymorphic Limiting](../the-type-system/06-polymorphic-limiting.md).

3.4 Where a component lives follows the same rule and is the manual's to state: [Developing the Library](../../../reference/3.3-on-workbenches.tsx), section 3.
