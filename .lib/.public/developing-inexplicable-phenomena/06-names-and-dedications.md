# Names and Dedications

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** ContentTree · sidebar · the canonical · signifier · interactive · compound name · look · name · proxy · dedication · hofstadtersBlack · #060709 · Gödel, Escher, Bach

---

***A name states what the named class or part is, in a word in common use. A small value can be chosen in honour of a work or a person, and its record is in this chapter.***

## <a id="names"></a>1. Names

1.1 The tree at the left of the editor view is the ContentTree. Never use the name sidebar for it: not in code, not in a chapter, not in conversation. Doug, 2026-12-07: *"Why are you calling it a sidebar? Isn't it a table of contents? How about ContentTree - a cross between a file tree and a tbale of contents"*.

1.2 A name states what the class or part is, never its position and never its function. The method is [How a Name Is Found](../the-coding-style/09-how-a-name-is-found.md). Read it before naming a class, a file or a CSS class.

1.3 A name is as general as the code that it names: one word in the package, a compound in the code of a library. The rule is [Where a Name Is Read](../the-coding-style/10-where-a-name-is-read.md).

1.4 A name that he has not given is a PROXY, and it is marked in the place where he reads it: [The Form](../../../reference/4-on-reference.tsx) 3.5.

1.5 In conversation, refer to code by its identifiers, `$Book` and `$ContentTree`, not by a paraphrase.

1.6 The `$CanonicalInteractive` is the canonical signifier of the library. In a chapter, a design or the conversation of the team, its name is the canonical. Doug, 2026-12-17: *"call the square 'the canonical' as it is our canonical signifier"*. Its family is `$Interactive`, the family of the elements that a reader clicks. Component and control are too general, in his words the same day: *"Component is too general. It can be a button or a toggle or whatever. Control too general"*. The class name has two words, because the Chapter of the package already has a `canonical` and the class `pd-canonical`. On 2026-12-18 he ruled on the compound: *"You need to move away from single words. You have the Fold Interaction and the Fold Interactive. It's time to know when something is a type"*. So an Interaction is a type that a reader adds to a writing, and an Interactive is the element that adds it. [On Interactives](../../../reference/3.4-on-interactives.tsx) describes the family. He chose that title.

1.7 Never name a class or a part for its appearance. A theme can render it differently, and the name is then false. Doug, 2026-12-17, about a class that was named for the ribbon shape of a bookmark: *"Why can't it just be the ribbon? Or how about the Bookmark? That can be the name for the control. It looks like a ribbon. But wouldn't a different theme change that possibly? Please check your lexicon for literals like that where you name things for how something looks in an abstraction that might not keep it constant. You want to tend the garden of your abstraction"*. The appearance has its name in the theme, which is the place for a name of an appearance. The square is the canonical, and every square of the library has the class `pd-canonical-interactive`.

## <a id="dedications"></a>2. Dedications

2.1 A dedication is a small value that is chosen in honour of a work or a person. Doug, 2026-12-07: *"is there a way to find and use and note in the code the grey on the cover of the Godel Escher Bach 20th anniversary edition, which I am almost certain is not pure black? I would like little things like that as a dedication."*

2.2 He asked for the note in the code, and the note is there. [No Comments](01-no-comments.md) was ruled the same day, and the colours of a theme are its one exception. The comment beside the value states in one or two lines what the colour is and that it is a dedication. The chapter that specifies the value states what the value honours. The record of the measurement is in the register below.

2.3 A dedication is measured from a source that has a name. Its entry states what the measurement is and what it is not.

2.4 Each dedication has one entry: the value, its location, what it honours, and how it was measured.

## <a id="the-register"></a>3. The register

### <a id="the-black"></a>Hofstadter's black

- value: `#060709`, rgb(6, 7, 9).
- where: the field `hofstadtersBlack` of the theme, in [the theme's code](../../../reference/3.2-on-themes~code.tsx). A line on the front of a book darkens to this colour on hover, and the outline of his signature has this colour. The manual states it in [The Theme](../../../reference/3.2-on-themes.tsx) 1.4.
- honours: the cover of the twentieth anniversary edition of Douglas R. Hofstadter, *Gödel, Escher, Bach: an Eternal Golden Braid*, Basic Books, 1999, ISBN 9780465026562.
- measured: 2026-12-07, from the publisher's own cover file, `hachettebookgroup.com/wp-content/uploads/2017/09/97804650265621.jpg`, 494 by 750. The top left corner is 6, 7, 9 on each of its 2,205 pixels, and that one value covers a third of the cover.
- what it is not: nobody has published the colour, and a file is not printed ink. This is the black of the artwork, not of the paper.

He was right that it is not pure black. The measurement was a long comment beside the value. I moved it here, and the comment that is there now has two lines: what the colour is, and that it is a dedication.
