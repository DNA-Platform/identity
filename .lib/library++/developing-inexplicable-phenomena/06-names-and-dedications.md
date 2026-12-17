# Names and Dedications

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** ContentTree · sidebar · the canonical · signifier · name · proxy · dedication · hofstadtersBlack · #060709 · Gödel, Escher, Bach

---

***A thing is called what it is, in a word anyone uses. A small value may be chosen in honour of something, and its note is kept here.***

## <a id="names"></a>1. Names

1.1 The tree at the left of the editor view is the ContentTree. It is never called a sidebar: not in code, not in a chapter, not in conversation. Doug, 2026-12-07: *"Why are you calling it a sidebar? Isn't it a table of contents? How about ContentTree - a cross between a file tree and a tbale of contents"*.

1.2 A name says what the thing is, never where it sits or what it does. The method is [How a Thing Is Named](../the-coding-style/09-how-a-thing-is-named.md), read before a class, a file or a CSS class is named.

1.3 A name is as general as the code it names: one word in the package, a compound in the code of a library. The rule is [Where a Name Is Read](../the-coding-style/10-where-a-name-is-read.md).

1.4 A name he has not given is a PROXY, marked where he will read it: [The Form](../../../reference/4-on-reference.tsx) 3.5.

1.5 In conversation the code is named by its own identifiers, `$Book` and `$ContentTree`, not by a paraphrase.

1.6 The `$Square` is the library's canonical signifier, and where interaction is spoken of, in a chapter, a design or the room, it is called the canonical. Doug, 2026-12-17: *"call the square 'the canonical' as it is our canonical signifier"*. The class of thing it is, is the signifier, a mark that shows where a press will act; component and control are too general, by the same words: *"Component is too general. It can be a button or a toggle or whatever. Control too general"*. It is written in [On Squares](../../../reference/3.4-on-squares.tsx), a paragraph and not a chapter of its own, on his word that it *"probably doesn't require its own chapter"*.

## <a id="dedications"></a>2. Dedications

2.1 A dedication is a small value chosen in honour of something. Doug, 2026-12-07: *"is there a way to find and use and note in the code the grey on the cover of the Godel Escher Bach 20th anniversary edition, which I am almost certain is not pure black? I would like little things like that as a dedication."*

2.2 He asked for the note in the code, and it is there. [No Comments](01-no-comments.md) was ruled the same day, and the colours of a theme are its one exception: the comment beside the value says in a line or two what the colour is and that it is a dedication, the chapter that specifies the value says what it honours in a clause, and the note of how it was found is kept in the register below.

2.3 A dedication is measured from a source that can be named. Its entry says what the measure is and what it is not.

2.4 Each dedication has one entry: the value, where it stands, what it honours, and how it was measured.

## <a id="the-register"></a>3. The register

### <a id="the-black"></a>Hofstadter's black

- value: `#060709`, rgb(6, 7, 9).
- where: the field `hofstadtersBlack` of the theme, in [the theme's code](../../../reference/3.2-on-themes~code.tsx). It is what a line on the front of a book darkens to when it is pointed at, and the outline of his signature. The manual states it at [The Theme](../../../reference/3.2-on-themes.tsx) 1.4.
- honours: the cover of the twentieth anniversary edition of Douglas R. Hofstadter, *Gödel, Escher, Bach: an Eternal Golden Braid*, Basic Books, 1999, ISBN 9780465026562.
- measured: 2026-12-07, off the publisher's own cover file, `hachettebookgroup.com/wp-content/uploads/2017/09/97804650265621.jpg`, 494 by 750. The top left corner reads 6, 7, 9 on every one of its 2,205 pixels, and that one value is a third of the whole cover.
- what it is not: nobody has published the colour, and a file is not printed ink. This is the black of the artwork, not of the paper.

He was right that it is not pure black. The measurement stood as a long comment beside the value. I moved it here, and the comment that stands there now is two lines: what the colour is, and that it is a dedication.
