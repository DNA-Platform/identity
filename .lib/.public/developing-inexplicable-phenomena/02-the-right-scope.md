# The Right Scope

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** scope · class hierarchy · theme · levels · $Book · $ReferenceManual · face · override

---

***A declaration is made once, on the most general class for which it is true, and on no class below that one.*** Doug, 2026-12-07: *"Everything needs to be applied at the most basic abstraction (like header choices etc... need to be specified generally and the table needs to be specified for all reference manuals in the reference manual)"*. And then: *"And generalize these beyond the reference manual, Everything has to be placed at the right scope using the class hierarchy"*.

## <a id="the-scopes"></a>1. The scopes

1.1 A choice about headings is in the levels of the theme, once: the size, the weight and the colour of a title and of a heading. The method is `levels()` in [the theme's code](../../../reference/3.2-on-themes~code.tsx).

1.2 A declaration that is true of every book is on the book class of the library, `$Book`, in [the book's code](../../../reference/2-on-books~code.tsx).

1.3 A declaration that is true only of a manual is on `$ReferenceManual`, in [the form's code](../../../reference/2.4-on-manuals~code.tsx). The `.book.tsx` of a manual re-exports that class.

1.4 A face styles its own parts: a cover, a synopsis, a table of contents. A face never overrides a general choice.

1.5 A declaration that is true of one book only stays beside that book and is not in a manual: [The Reference Manual](../../../reference/4-on-reference.tsx) 2.3.

1.6 The test before placing a declaration: name the class for which the sentence is true. Then go up one class at a time while the sentence stays true, and stop at the last class for which it is true. A declaration one class too high is the same error as a declaration one class too low: 2.1 and 2.2.

## <a id="worked"></a>2. Worked on 2026-12-07

2.1 The table of contents of a manual is a content tree. He asked for it "for all reference manuals", and that is the class for which it is true: `$ReferenceManual` adds the `ContentTree` annotation to its table in its `$Bound`, and no table adds the annotation itself. I first placed it on `$Book`, one class too high, and he corrected it the same day: *"Yes referenec manuals are special. They get their own parts. Every other book is normal. The rerferebncem manual parts should work for a full screen appendix that we can put in any book to hold its toold"*.

2.2 A manual opens in the editor view, at its first part. `$ReferenceManual` adds `EditorMode` in its `$Define` and overrides `start`. Every other book is normal: `$Book` adds `PageMode`, and its `start` is its table of contents. This was also on `$Book` for part of the day, and I moved it down after the same words. **The direction was revised on 2026-12-15**, and the code stayed unchanged until he ruled on the plan. Doug, in his notes on The Book: *"aren't we basically adding this whole theme, what is here now, to the basic Book abstraction for the IEXP library? We should. A design book is not a type of reference manual, so it is likely the case that a lot of what you have in reference manual should move here."* And: *"everything else about this page is what the default look of IEXP is. So why don't you plan the refactor"*. By 1.6, the test is applied again to each part of 2.1 and 2.2; the plan is in [Sprint 135](../projection/140-sprint-135--the-illustrated-book.md#notes-15-night). **Ruled on 2026-12-20:** *"all books should open to the first chapter with the navigator as the table of contents. That will make life easier. Let's get that done"*. Opening at the first chapter is true of every book, so `start` is on `$Book` and the manual has no `start` of its own. `$Book` also adds `EditorMode`.

2.3 Only a manual requires the numbered form of its chapters. `$ReferenceManual` has the specification that requires the form. `$Book` does not.

2.4 No font weight indicates a depth. The levels of the theme set the weight of a title and of a heading, so no face sets the weight again.

2.5 A component that represents one person is in the book of that person. `$Signature` renders his name. It is beside The Signature chapter of his own book, in [the signature's code](../../../identity/.subject/1-my-signature~code.tsx), and `$Front` imports `signatureOf` from there for the author line of every front. Doug, 2026-12-07: *"make this component a resource associated with a chapter in my book, so that people know it represents me. And import it from there where my name goes"*.

I checked each of the five in the files at the end of that day. The file is the authority for the name of a method.

## <a id="specializing"></a>3. How a class is specialized

3.1 A subclass overrides. A base class never has a condition on its subclass. Doug, 2026-09-03: *"learn to write OO, and stop trying to put things on Writing, when in fact the right answer is to override something in writing."*

3.2 A subclass is a special type of its base. Doug, 2026-10-06: *"You don't subclass to get plumbing. You subclass semantically"*. A different view or a different position is an annotation beside the class, never a subclass of it.

3.3 A base class is not designed from the subclasses that exist today: [Polymorphic Limiting](../the-type-system/06-polymorphic-limiting.md).

3.4 The location of a component follows the same rule, and the manual states it: [Developing the Library](../../../reference/3.3-on-workbenches.tsx), section 3.
