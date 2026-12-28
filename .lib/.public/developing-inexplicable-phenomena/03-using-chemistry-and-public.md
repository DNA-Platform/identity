# Using Chemistry and Public

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** button · word · click · annotation · hook · chapter export · package · pitch

---

***A page is built from the classes of the package and the mechanisms of $Chemistry, used as designed, with no code that works around them.*** Doug, 2026-12-07: *"Please, make something that looks like a normal UI and use $Chemistry and public right. Use hot reload to bne fast"*. The part about hot reload is [Working Fast and Proving a Change](05-working-fast-and-proving-a-change.md#look-live).

## <a id="a-control"></a>1. A button

1.1 A button is a word of the package: a class that extends `$Word`.

1.2 The class replaces its element and does not wrap it. The class replaces its `span` with the correct element, which is a `button` for an element that a reader clicks.

1.3 The click handler is a method of the class. The class passes that method to the element in `container(props)`.

1.4 The pressed state of the button (on or off) is a getter that is read at each render. No field stores it.

1.5 The examples are `$Switch` and `$FileTab`, the buttons of the listing bar, in [the switches' code](../../../reference/2.4.6-on-switches~code.tsx) and [the listings' code](../../../reference/2.4.4-on-listings~code.tsx). Write a new button in the same way. In the content tree, `$Leaf` and `$Turn` are links and replace their `span` with an `a`. `$Toggle`, in [the parts' code](../../../reference/1.4-on-parts~code.tsx), keeps its `span` and has the role of a button, because it is inside the link of its folder, and HTML does not allow a `button` inside a link. That reason is my reading of the code.

1.6 An anchor or a handler that is written by hand in a style function is not a button.

## <a id="state"></a>2. State and a click

2.1 A click adds or removes an annotation of the book. The annotation adds a CSS class, and the rules that use the class are always in the stylesheet. A click costs one paint and remounts no component: [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md), section 8, and [The Reference Manual](../../../reference/4-on-reference.tsx) 4.2. A click that changes one writing and not the book sets a field of that writing: a toggle inverts the `$shut` of its folder, and the stylesheet reads the `aria-expanded` attribute that the toggle renders.

2.2 Library code has no React hooks. Persistent state is a field of the class. Hover is CSS. Doug, 2026-10-08: *"You shouldn't be playing with chemistry internals like useState..."*

2.3 Set a value on the existing instance. A second render that passes a prop repaints the tree. Doug, 2026-09-27: *"We can't have multiple paints like that..."*

2.4 Count the renders that a change causes. Doug, 2026-09-23: *"It's not green if it triggers extra renders."*

## <a id="files"></a>3. The files of a book

3.1 A chapter file exports its chapter by name: `export const chapter = () => (...)`. It never has a default export. Doug, 2026-12-06: *"I don't like the default. It's too not bookish"*.

3.2 `.book.tsx` keeps its default export. Doug, the same day: *"We can leave book. It's more of a utility"*.

3.3 Markup is fully expanded, with one element on each line: [The Shape of TSX](../the-coding-style/06-the-shape-of-tsx.md).

3.4 [The Coding Style](../the-coding-style/.cover.md) has the rules for the order of the members of a class and for the form of a type.

## <a id="not-ours"></a>4. What the team does not change

4.1 The team does not change $Chemistry from this library, and that includes bugs. Write a defect that is found here as a pitch: the symptom, the mechanism as read in the framework, the evidence, and the place for the fix. Doug, 2026-09-22: *"You don't have permission to change chemistry and you are hacking a system that has rules against hacking it."*

4.2 No file under `.public/package` changes without his yes to that change, which he sees as a diff. When the package lacks a feature, build the feature first as a pattern in this library and pitch it afterwards. Doug, 2026-10-05: *"I take changes to .public very very seriously. Make this a pattern implemented in the library itself."*

4.3 Design or pitch a missing mechanism. Never work around it. Doug, 2026-09-13: *"we write the framework, and there are no hacks allowed"*.

4.4 Before adding a member, find and read the existing mechanism. Doug, 2026-09-10: *"STOP adding things. Learn how the framework works."*

## <a id="drawn"></a>5. A diagram of a design before the code

5.1 Draw a diagram of a family of classes before building it. The diagram is a code design in text characters, a `.txt` file beside the chapter that designs the classes. The manual's [Code Abstraction](../../../reference/2.3.4-on-code-abstractions.tsx) renders it. Check the diagram against three questions. Is it elegant: does it use the fewest boxes and lines? Does it scale: does a new subject add boxes and never a new type of line? Is its vocabulary consistent: one word for one concept, from the book arts? Doug, 2026-12-14: *"I hope that by specifying the code designs, it is helping you realize whether or not your designs are good. You yourself can use the ascii to feel out if the designs are elegant, scalable, have a consistent semantic lexicon etc..."*

5.2 A problem in the diagram is a finding about the design. A box that the model cannot colour is a class outside the model: either a part of the design that needs a name, or plumbing that does not belong in the diagram. One idea that has two different shapes in the diagram is a departure from [Subclassing and Composition](../../1.1-subclassing-and-composition.tsx). That was true of book types on the night of this note: two of them were under Book and two were under Annotation. If two boxes need a label to distinguish them, one name has two meanings.

5.3 The code follows the diagram. Do not build a design until its diagram is simple.
