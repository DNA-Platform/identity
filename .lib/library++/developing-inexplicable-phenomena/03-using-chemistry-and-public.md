# Using Chemistry and Public

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** control · word · button · press · annotation · hook · chapter export · package · pitch

---

***A page is built from the words of the package and the mechanisms of $Chemistry, used as they were designed, with nothing written around them.*** Doug, 2026-12-07: *"Please, make something that looks like a normal UI and use $Chemistry and public right. Use hot reload to bne fast"*. The hot reload half is [Working Fast and Proving a Change](05-working-fast-and-proving-a-change.md#look-live).

## <a id="a-control"></a>1. A control

1.1 A control is a word of the package: a class that extends `$Word`.

1.2 Its element is replaced, not wrapped. The class replaces its `span` with the element it is, a `button` for a thing that is pressed.

1.3 Its press is a method of the class. The element is handed that method in `container(props)`.

1.4 Its pressed state is a getter read at each draw. Nothing stores it.

1.5 The worked cases are `$Switch` and `$FileTab`, the controls of the listing bar, in [the switches' code](../../../reference/2.4.6-on-switches~code.tsx) and [the listings' code](../../../reference/2.4.4-on-listings~code.tsx). A new control is written as they are. Of the controls of the content tree, `$Leaf` and `$Turn` are links and replace their `span` with an `a`, and `$Toggle`, in [the parts' code](../../../reference/1.4-on-parts~code.tsx), keeps its `span` and takes the role of a button, since it stands inside the link of its folder, where a `button` may not stand. That reason is my reading of the code.

1.6 An anchor or a handler written by hand into a style function is not a control.

## <a id="state"></a>2. State and a press

2.1 A press adds or removes an annotation of the book, the annotation adds a CSS class, and the rules that read the class were always in the sheet. A press costs one paint and remounts nothing: [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md), section 8, and [The Reference Manual](../../../reference/4-on-reference.tsx) 4.2. A press that concerns one writing and not the book sets a field of that writing instead: a toggle flips the `$shut` of its folder, and the sheet reads the `aria-expanded` the toggle is drawn with.

2.2 No React hook stands in library code. State that lasts is a field of the class. Hover is CSS. Doug, 2026-10-08: *"You shouldn't be playing with chemistry internals like useState..."*

2.3 A value is set on the instance already built. Rendering again to pass a prop repaints the tree. Doug, 2026-09-27: *"We can't have multiple paints like that..."*

2.4 A change that draws is counted. Doug, 2026-09-23: *"It's not green if it triggers extra renders."*

## <a id="files"></a>3. The files of a book

3.1 A chapter file exports its chapter by name: `export const chapter = () => (...)`. It never exports a default. Doug, 2026-12-06: *"I don't like the default. It's too not bookish"*.

3.2 `.book.tsx` keeps its default export. Doug, the same day: *"We can leave book. It's more of a utility"*.

3.3 Markup is written fully expanded, one element to a line: [The Shape of TSX](../the-coding-style/06-the-shape-of-tsx.md).

3.4 The order of a class and the spelling of a type are ruled in [The Coding Style](../the-coding-style/.cover.md).

## <a id="not-ours"></a>4. What is not ours to change

4.1 $Chemistry is not changed from this library, bugs included. A defect met here is written up as a pitch: the symptom, the mechanism read from the framework, the evidence, and where the fix belongs. Doug, 2026-09-22: *"You don't have permission to change chemistry and you are hacking a system that has rules against hacking it."*

4.2 Nothing under `.public/package` changes without his yes to that change, shown as a diff. What the package lacks is built first as a pattern in this library and pitched after. Doug, 2026-10-05: *"I take changes to .public very very seriously. Make this a pattern implemented in the library itself."*

4.3 A missing mechanism is designed or pitched. It is never worked around. Doug, 2026-09-13: *"we write the framework, and there are no hacks allowed"*.

4.4 Before a member is added, the mechanism already there is found and read. Doug, 2026-09-10: *"STOP adding things. Learn how the framework works."*

## <a id="drawn"></a>5. A design drawn before it is built

5.1 A family of classes is drawn as a code design in characters before it is built, a `.txt` beside the chapter that designs it, drawn by the manual's [Code Abstraction](../../../reference/2.3.4-on-code-abstractions.tsx), and read against three questions: is it elegant, the fewest boxes and lines that say it; does it scale, a new subject adding boxes and never a new kind of line; is its lexicon consistent, one word for one thing, from the book arts. Doug, 2026-12-14: *"I hope that by specifying the code designs, it is helping you realize whether or not your designs are good. You yourself can use the ascii to feel out if the designs are elegant, scalable, have a consistent semantic lexicon etc..."*

5.2 What a drawing shows is a finding. A box the model cannot colour is a class outside the model: a part of the design that needs a name, or plumbing that should not be drawn. One idea drawn in two shapes is a departure from [Subclassing and Composition](../../1.1-subclassing-and-composition.tsx), as book types were on the night this was written, two of them under Book and two under Annotation. A label needed to tell two boxes apart is one name doing two jobs.

5.3 The code follows the drawing. A design that cannot be drawn simply is not built until it can be.
