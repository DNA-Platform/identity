# Working Fast and Proving a Change

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** copy · hot reload · dev server · bind · binder suite · measure · close

---

***Build a feature once, from the example that he gave. Look at it on the running page. Prove it once, at the end of the work.*** On 2026-12-07 he asked why the session was slow. The answer, from the record of the session: the team rebuilt the same feature three times from interpretations of his words, and photographed every change before he saw it. Clauses 1.1 to 1.3 and 2.4 are the rule that follows from that. They are mine until he states them.

## <a id="build-once"></a>1. Build it once

1.1 When he gives an existing example, copy that example. Do not rebuild it from his description of it. The case is the content tree, for which his example was his own file tree in VS Code: *"Copy that one."* and *"Try to match it almost exactly."*

1.2 Read the source before building: the file, the page, the HTML. When a design exists in HTML, the HTML is the design: [The Domain of the Designs](../writing-a-book/01-06-the-domain-of-the-designs.md).

1.3 If a build does not do what he asked, the team misread the request. Stop, repeat his words to him, and ask before building again.

1.4 The binder validates a form that is final, so a chapter that does not follow the form never reaches a page that he sees. Doug, 2026-12-06: *"we need to specify the reference manual more specifically. Guess and check isn't working."* The form is [The Form](../../../reference/4-on-reference.tsx). Add a form that becomes final to its specification. Do not write it here as advice.

1.5 A request names the parts to build. A region, a file or a part that he did not name stays exactly as it is, and the team does not interpret a sentence of his as a request to change it. On 2026-12-27 he asked for a Presentation in the Page and a navigation of the chapter in the Navigator. The team also rebuilt the Illustrator, with a card for every slide, because of *"For the Design and Abstraction tabs, they show completely different figures"*, which was about the figures in the Page. Doug: *"No I didn't say to change what's in the illustrator"*, *"I asked you to implement the Presentation as a part of the page"* and *"That is a TON of wasted time"*.

1.6 An initial design is the smallest version that shows the idea. Do not make it comprehensive, and do not make a scratch page pixel perfect. Doug, 2026-12-27, about a quick reference in the Illustrator to which the team added a card for every slide: *"I liked it. It's a quick reference for the design page. It didn't need to be comprehensive. We are literally making a content navigator. And this page doesn't need to be pixel perfect..."* He then asked for three items: *"put the three device views in the illustrator. No need for interactives."* And about the page that was cloned: *"The design page should basically look exactly as it does. This shouldn't be very hard there."*

1.7 Propose an addition to his request in one line, and build it after his yes. Never build it first and show it afterwards.

1.8 Show him the first version that works in the hour that it works, before extending it. On 2026-12-27 the team extended it for hours first, and he had to ask: *"What is your status update to account for the amoubt of time?"* And then: *"Clearly we need to document that. This was a lot of wasted time"*.

## <a id="look-live"></a>2. Look at the running page

2.1 Develop against the running dev server. A saved file updates the open page by hot reload. Doug, 2026-12-07: *"Use hot reload to bne fast"*.

2.2 The manual has the procedure and its commands: [Developing the Library](../../../reference/3.3-on-workbenches.tsx), section 1. The protocol and its costs are in [How a Library Is Developed](../writing-a-book/01-02-how-a-library-is-developed.md).

2.3 Do not bind in order to look at a page.

2.4 While he is watching the page, show a change by saving it. Do not delay it in order to photograph it first.

2.5 A file beside a chapter does hot reload, since 30 December 2026, when the binder began to watch the files that a chapter inserts. Measured on 1 January 2027: a sentence is on the open page after 1.0 s, code of the Reference Manual after 1.3 s, and a rule of a theme after 2.1 to 2.8 s. A change of `.pubconfig` still needs a restart. [The Tasks of a Bind](../inexplicable-phenomena/23-the-tasks-of-a-bind.md) has what a save checks and what only a bind does.

## <a id="prove-once"></a>3. Prove it once

3.1 Bind a piece of work once, at its end.

3.2 Bind only `library/`. The first library, which has been in `.archive/our-library` since 2026-12-20, is never bound.

3.3 Prove a change to a mechanism of the binder with the test suite of the binder: `npm test` in the binding.

3.4 Match the size of a check to the size of the change. Name what the change could break, and run the one check that tests that: a rule of the theme needs one measurement of the computed style, not a suite. Doug, 2026-11-19: *"Prover? You are taking LONG!! Too long."*

3.5 Before the team reports that a feature is done, the team has used the feature in a real browser, as a reader uses it, and has seen the page change. This applies at the end of the work, and to work that he is not watching. Doug, 2026-09-14: *"You guys have to drive before declaring something working."* On 2026-12-07 the team reported the content tree as done twice before anyone had clicked its arrows, and he had to repeat it: *"Drive the app and check every arrow of the tree... The tree needs to work."* The result of the check after that: 31 of 31, for every arrow, every row, every file and both arrows of the top row.

3.6 [Serving the Library](../inexplicable-phenomena/01-serving-the-library.md) has the rule for the port and the addresses: 4343 and no other.

3.7 Profile a slow or janky page before naming a cause. Doug, 2026-12-07: *"The componenet is far too slow"*. Measured: opening another chapter in the manual took 1.4 to 3.5 seconds, because the book rendered all seventeen chapters again and highlighted the code of each chapter twice. Rendering only the open chapter and the table of contents in the editor mode reduced the median to 270 milliseconds. That repair treated the effect, and it made every return to a chapter as slow as its first opening. The cause was found on 2 January 2027: a figure that looks for its file in its chapter while it draws is drawn again whenever the chapter changes, and [a lookup that is kept](../inexplicable-phenomena/22-the-classes-of-the-package.md) ends that. And about the scroll jump after opening a chapter: *"Check for that janky hop - I think it has to do with placment of anchors."* Measured: the browser scrolled to the anchor of the title and stopped 75 pixels down. A scroll margin on that anchor reduced it to 0.
