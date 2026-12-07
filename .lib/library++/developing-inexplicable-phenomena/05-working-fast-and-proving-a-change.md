# Working Fast and Proving a Change

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** copy · hot reload · dev server · bind · library++ · binder suite · measure · close

---

***Build a thing once, from the thing he pointed at. Look at it live. Prove it once, at the close.*** On 2026-12-07 he asked why the session was slow. The answer, read from the session: the same thing was rebuilt three times from readings of his words, and every change was photographed before he saw it. Clauses 1.1 to 1.3 and 2.4 are the rule that follows. They are mine until he says them.

## <a id="build-once"></a>1. Build it once

1.1 When he points at a thing that exists, copy that thing. Do not rebuild it from his description of it. The case is the content tree, where he pointed at his own file tree in VS Code: *"Copy that one."* and *"Try to match it almost exactly."*

1.2 Read the thing itself before building: the file, the page, the HTML. Where a design exists in HTML, the HTML is the design: [The Domain of the Designs](../writing-a-book/01-06-the-domain-of-the-designs.md).

1.3 A build that misses what he asked means the reading was wrong. Stop, say his words back, and ask before building again.

1.4 A form that is settled is held by the binder, so a chapter out of form never reaches a page for him to find. Doug, 2026-12-06: *"we need to specify the reference manual more specifically. Guess and check isn't working."* The form is [The Form](../../../reference/13-the-form.tsx). A newly settled form is added to its specification, not written here as advice.

## <a id="look-live"></a>2. Look live

2.1 Develop against the live dev server. A save reaches the open page by hot reload. Doug, 2026-12-07: *"Use hot reload to bne fast"*.

2.2 The loop and its commands are the manual's: [Developing the Library](../../../reference/10-developing-the-library.tsx), section 1. The protocol with its costs is [How a Library Is Developed](../writing-a-book/01-02-how-a-library-is-developed.md).

2.3 Nothing is bound in order to look at it.

2.4 While he is watching the page, a change is shown by saving it. It is not held back to be photographed first.

2.5 A file appended to a chapter does not hot reload. The dev server is restarted after one is edited. Measured 2026-11-22 on the predecessor library, and not measured again on `library++`.

## <a id="prove-once"></a>3. Prove it once

3.1 A piece of work is bound once, at its close.

3.2 Only `library++` is bound. `library/` is never bound. Doug, 2026-12-06: *"Running the library binder is not necessary"*.

3.3 A change to a mechanism of the binder is proved by the binder's own suite, `npm test` in the binding.

3.4 A check is sized to the change. Name what the change could have broken and run the one check that reads that: a rule of the theme gets one measure of the computed style, not a suite. Doug, 2026-11-19: *"Prover? You are taking LONG!! Too long."*

3.5 What is called done has been driven in a real browser, as a reader would drive it, and seen to change. This is for the close, and for work he is not watching. Doug, 2026-09-14: *"You guys have to drive before declaring something working."* On 2026-12-07 the content tree was called done twice before anyone had pressed its arrows, and he had to say it again: *"Drive the app and check every arrow of the tree... The tree needs to work."* Driven after that: 31 checks of 31, every arrow, every row, every file and both turns.

3.6 The port and the addresses are ruled in [Serving the Library](../inexplicable-phenomena/01-serving-the-library.md): 4343 and no other.

3.7 A slow or a janky thing is profiled before a cause is named. Doug, 2026-12-07: *"The componenet is far too slow"*. Measured, a turn in the manual took 1.4 to 3.5 seconds because the book redrew all seventeen chapters and highlighted the code of each twice; drawing only the open chapter and the table of contents while editing brought the median to 270 milliseconds. And of the hop after a turn: *"Check for that janky hop - I think it has to do with placment of anchors."* Measured, the browser scrolled to the anchor of the title and stopped 75 pixels down; a scroll margin on that anchor made it 0.
