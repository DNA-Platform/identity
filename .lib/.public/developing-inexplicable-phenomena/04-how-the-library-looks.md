# How the Library Looks

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** clean · minimal · space · bold · weight · slate · indent · content tree · editor view · first part

---

***Clean, crisp, minimal and space efficient. Depth is shown by size, by the slate and by indent, never by weight.*** Doug, 2026-12-07: *"Please go for clean, crisp, minimal. This is a very simple and beautiful theme"*. And: *"Everything needs to be more space efficient."*

## <a id="depth"></a>1. Depth

1.1 No weight shows a depth. Doug, 2026-12-07: *"We shouldn't use bold ANYWHERE to specify header depth."* And again: *"No bold!!!"*

1.2 A title, a heading and the text are told apart by size and by the slate, the colour the headings have had since 2026-11-19. A row of a tree is told apart by its indent.

1.3 The choice is made once, in the levels of the theme: [The Right Scope](02-the-right-scope.md#the-scopes) 1.1.

1.4 Nothing is bold: not the title of a cover, not the title on a front, not the header row of a table. The one exception is the label at the head of the content tree, 3.4, and that one quietly. Doug, 2026-12-07, asked whether the cover's title should keep its weight: *"no bold. The file tree top can be slightly bold. Subtle"*.

1.5 One font. A second face was tried in the content tree and he struck it the same day: *"no!! We are not having random fonts..."* The library is set in the theme's `font`, the content tree included, and code in the listing's own. The theme has no `sans`. A new face is his to bring, never ours to try.

## <a id="space"></a>2. Space and paper

2.1 Nothing takes space it does not use.

2.2 A section carries no rule and no padding of its own. Margins alone separate. Doug, 2026-11-16: *"No line break"*, and then *"Still breaks EVERYWHERE!!!"* And on 2026-11-19: *"Do we need dividers? So much space."*

2.3 The paper is white and unfinished, with no shading: [The Reference Manual](../../../reference/4-on-reference.tsx) 4.5 and [The Theme](../../../reference/3.2-on-themes.tsx) 1.2.

2.4 A new value is a field of the theme, named once, and every rule reads it from the theme: [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md), sections 5 and 7.

## <a id="the-content-tree"></a>3. The content tree

3.1 The tree at the left of the editor view of a manual is its table of contents shown as a file tree. Its name is ruled in [Names and Dedications](06-names-and-dedications.md#names) 1.1.

3.2 It is a copy of a file tree that exists, his own in VS Code, and not a design made from his description of one. Doug, 2026-12-07: *"Design it like a file tre!! ... different identifiers for file and folder ... You don't need special styling for code."*

3.3 A folder has an arrow and a file has a square. The square stands at the left, next to the text, where the file icon stands in his tree. Doug: *"Squares on the left! nex tto the text like we always to ... Copy that one. Caps and slightly bold but still grey up top. Clean font and font sizes. Arrows. Try to match it almost exactly. Squares go where the blue icons go"*.

3.4 The label at the head is in caps, slightly bold and grey, on those words.

3.5 Code has no styling of its own in the tree.

3.6 A chapter with fewer than two files shows no file under it. It is itself a file, with the square at its left. Doug: *"We don't need code links if there is only one option."* The files of a chapter are the files its listing names, not every file appended beside it.

3.7 It behaves as a file tree behaves. It starts open. A folder is a part, or a chapter keeping several files, and it opens and shuts on its arrow; the arrow never turns the page, and a folder shut stays shut across a turn. The square of a file opens the page view, and the name of a file opens its chapter in the editor at that file. The head carries the label and two turns, to the part before and the part after. Doug: *"Start the file tree open. It looks good"*, of the first build, *"The componenet is far too slow, and the arrows dond't work."*, and then: *"Drive the app and check every arrow of the tree... The tree needs to work."*

3.8 The file tree is the wide view's. On the table of contents' own page, the book view, the same contents are drawn as a table of contents: each part with its chapters indented under it, no arrows, no squares, no files, no head. Doug: *"One is a file list and one tree is not. You can probably make a component, but it might need different styles. A file trtee doesn't fit in a table of contents."*

3.9 The classes are `$ContentTree`, `$Branch`, `$Leaf`, `$PageLeaf`, `$Turn` and `$PartNavigation` in [the reference manual's code](../../../reference/2.4.2-on-content-catalogues~code.tsx), and `$Fold` and `$Toggle` in [the parts' code](../../../reference/1.4-on-parts~code.tsx). The manual specifies them: [The Reference Manual](../../../reference/4-on-reference.tsx), section 5, and [The Parts](../../../reference/1.4-on-parts.tsx), section 4. The tree is a manual's and is said by `$ReferenceManual`: [The Right Scope](02-the-right-scope.md#worked) 2.1.

3.10 While a book is editing, only the open chapter and the table of contents are drawn: [The Book](../../../reference/2-on-books.tsx) 2.6. The measurement is in [Working Fast and Proving a Change](05-working-fast-and-proving-a-change.md#prove-once) 3.7.

## <a id="where-a-book-opens"></a>4. Where a book opens

4.1 The editor view is the default of every book, since 2026-12-16 in the code and on his ruling of 2026-12-20 in 4.2. Until then it was the default of a reference manual and of no other book. Doug, 2026-12-07: *"The wide screen is the default"*, and then, when that had been built for every book: *"Yes referenec manuals are special. They get their own parts. Every other book is normal."* His words in full are in [The Right Scope](02-the-right-scope.md#worked) 2.1.

4.2 **Every book opens at its first chapter, with the Navigator as its table of contents.** Doug, 2026-12-20: *"all books should open to the first chapter with the navigator as the table of contents. That will make life easier. Let's get that done"*. The `start` of `$Book` is the first chapter that is not the cover, the book's own synopsis or the table; a book's own address still shows its cover. On a phone, where the Navigator is put away, the square between the turns goes to the table. It is a promise in the design book, and `promises.mjs` presses the cover of every book the library lists. What follows is how it stood before. A manual opens at its first part. Doug: *"It should go to the wide screen first part!"* In the code that is the first chapter that is not a cover, a synopsis or a table of contents, the `start` of `$ReferenceManual`. Every other book opens at its table of contents, the `start` of `$Book`. A press anywhere on a cover, on its title, and on the name of the book in the running head all go to the `start` of the book.

4.3 While the editor mode is on, only a cover, the book's own synopsis and a table of contents read as a plain page. The library's chapters are synopses of other books, so since 2026-12-20 they read beside the Navigator like any chapter. Every other chapter is wide, whether or not it keeps a file.

4.4 Each is declared where it is true. The default and the first part are true of a manual, so they are on `$ReferenceManual`: [The Right Scope](02-the-right-scope.md#worked) 2.2. Which chapters read as a plain page is true of the editor in any book, so it is on `$Editor`. Revised in direction on 2026-12-15, with 3.1 and 4.2: the editor view, the content tree and the opening are to be every book's, [The Right Scope](02-the-right-scope.md#worked) 2.2.

4.5 What the two modes are is the manual's to state: [The Reference Manual](../../../reference/4-on-reference.tsx), section 4.

4.6 No page opening is animated. Doug, 2026-12-07: *"The cover flickers on refresh for non cover chapters.. Remove the cover animation we don't need it"*. The flicker itself was the binder's and is fixed there, in `application/main.tsx`: a page with no print, the dev server's, is first drawn at its fragment. A bound page is still first drawn as it was printed, and is left so. Doug: *"The published site is being deprecated. Leave it."*

4.7 A turn lands at the top. The browser scrolled to the anchor of the chapter title after every turn and stopped 75 pixels down, so that anchor carries a scroll margin of a whole screen: `.pd-title.pa-referent` in the links of the theme. Doug, 2026-12-07: *"Check for that janky hop - I think it has to do with placment of anchors."* Measured: 75 before, 0 after, on every press.

4.8 Owed and not built: the full screen appendix. Doug, 2026-12-07: *"The rerferebncem manual parts should work for a full screen appendix that we can put in any book to hold its toold"*. Since 2026-12-11 any book may carry an appendix, a part of its table said to be one with `<Appendix />` as his own library does it, and a chapter of it is read in the editor beside its files: [On Appendices](../../../reference/2.4.1-on-appendices.tsx). Full screen is still not built.

## <a id="the-ink-and-the-size"></a>5. The ink and the size

5.1 The ink is a pencil's grey with the least Tiffany blue that can be seen. Doug, 2026-12-07: *"what color is a number 2 pencil? I want to try a font color with that mixed with the slightest bit of turquoise... I want it to nbe barely perceptible. Literally only the whisper of the idea that the font is blue"*, and of the tint, *"pencil grey mixed with a min perceptible tiffany blue"*.

5.2 A colour has a name, and the names are kept in the theme. Doug, 2026-12-07: *"Find a place to keep track of colors and name that one something like: no2-pencil-gray hofstadters-black dougs-tiffany-blue dougs-opalescent-{color} And have them accessible in the place that is like a theme - we have themes read about themes in .public and make sure you use them"*. A named colour is a field of the theme, in camel case as every field is: `pencilGrey`, `hofstadtersBlack`, `dougsTiffanyBlue`, and the teaser's colours as `dougsOpalescentTurquoise`, `Ice`, `Seafoam`, `Mint`, `Mist`, `Sky`, `Lilac`, `Rose` and `Honey`. The `ink` is written from named colours. A rule reads a name and never a bare value. The standing exceptions are the palettes of the listing and the insets, written in those parts as measured off his manual, [The Theme](../../../reference/3.2-on-themes.tsx) 2.1, and the black of a shadow.

5.3 Every colour of the theme carries a comment saying what it is, and this is the one place a comment stands in a book's code: [No Comments](01-no-comments.md#the-rule) 1.7. Offered a name per pencil grade, he said: *"Just call it pencil grey and express the meaning in comments/ Add a comment for all the colors."* The comment is one or two lines: what the colour is and where it came from. The measurements behind it stay here, in 5.5.

5.4 The ink is a pencil grade and not a point chosen by eye. A No. 2 is too light to read, and asked how dark the ink should be he said: *"Find a pencil grade that's darker"*. `pencilGrey` is a 9B laid down firmly, and the ink is that mixed in `oklch` with fifteen parts in a hundred of `dougsTiffanyBlue`, which resolves to `#3d4645`. An 8B is the next lighter grade, his to choose.

5.5 What was measured, and how far to trust it. A No. 2 line on white paper is about `#A1A1A1`: the Japanese standard for pencil leads, JIS S 6006:2020, gives an HB line a writing density of 0.25 to 0.45, which is `#C6C6C6` to `#A1A1A1`. No standard publishes a softer grade, so the softer grades were read off the pixels of makers' and reviewers' grade charts, each swatch set against the paper of its own chart: an 8B laid down firmly is `#484848` (four charts, `#383838` to `#5B5B5B`), and a 9B or 10B is `#303030` (three readings on two charts). These are photographs and scans, not a densitometer, and graphite shines, so the order is to be trusted and the last digit is not. Tiffany blue is `#81D8D0`, the value most widely given and the one Tiffany's own press material is cited for; Pantone's 1837 is a private colour with no published value.

5.6 A line of a cover darkens to `hofstadtersBlack` when it is pointed at, with no underline. Against the ink that can be seen; against the near-black the ink had been, it could not.

5.7 The text is one rem, the reader's own size. Doug, 2026-12-07: *"Why is our font for the reading impared? Can you choose a slightly booking but more standard font size."*

5.8 A label has one size of its own, a theme value, and every label reads it. His words the same day: *"Look how ridiculously small that THE PUBLIC LIBRARY looks compared to the rest"*.

## <a id="designing-a-look"></a>6. Designing a look

6.1 A design starts from what is. The design book was a Reference Manual until 2026-12-16, when he asked where its parts were coming from; since then `$Design extends $Book`, and its theme is the library's with only the Viewer's rules added, so it looks almost identical to the manual. Doug, 2026-12-11: *"Please go back to a design book that literally looks almost identical to the reference manual... And then let's make a minimal change... Then let's design as we want to. Then update. That's the whole point of design"*. Version 1 of any design is the thing as it stands, each version after it changes one thing, and the real theme or code is updated only from the version he chooses.

6.2 Look before showing. Every version is photographed in a browser at his sizes, set beside the manual's photograph and judged by eye before he sees it. A probe that passes is not a look. Doug, the same day: *"There is no way to do UI design without you engaging your visual system"*. What went wrong on 2026-12-10 and 11: two looks for the design book were built, photographed and shown although each was plainly unusable at a glance, first rectangles in a painter's colours that did nothing, then a black pane of dark device screens with crops of the page in the words. Both threw away the manual's look, and both were struck.

6.3 Inspiration lends elements, never the theme and never the name. A theme drawn after Mondrian was named `$MondrianTheme`, and Doug: *"It should never have been called Mondrian theme. Inspired and theme are not even almost synonyms"*. The design book's theme is `$DesignTheme` in [On Designs](../../../reference/2.3-on-designs~theme.tsx).

6.4 A page that shows itself is not built. The chapter The Design that Designs Itself, its recursive viewer and its crops were removed on 2026-12-11, and the design book's designs are of other books, the manual's first.

6.5 Every control needs his yes, and a control has to afford its use. The code bar keeps its worded switches until a version in the design book replaces them: the wordless marks tried on 2026-12-11 were answered *"Bad"*.

6.6 What is published in his voice is professionally polished and reads as his own English: sentences that progress, with rhythm, purpose and some wit, and never a reference to himself in the third person. Doug, 2026-12-11: *"I'm educated. I'm informed. I can make multiple sentences that progress. I have a sense of humor, and a sense of rhythm and I use language to express myself with purpose."* What the team learns about itself is written in the team's library, not in his book: *"Write what you want in your library"*.

6.7 What a designer here is held to, kept here since 2026-12-11 when it left his chapter, where it read as instructions to a team: copy what he points at rather than rebuilding it from his description; show him, never ask him to imagine; a pattern he states is followed everywhere it applies, not only where he pointed; what works stays where it is, and a good page is not pushed down for a new idea; information goes in the space of its own chapter or part, often in parentheses, not under a new heading; and what the library does not have yet is left out.

6.8 Nothing in his voice diminishes him. Doug, 2026-12-11, of "That's most of what I mean by beautiful": *"I have a deep sense for what I think is beautiful, and it cannot be reduced to organization. But without organization, whatever your audience is looking at, they won't know how to tell whether it is even subject to being beautiful. Necessary. Not nearly sufficient."* And: *"Scan all writing for rude statements like this, and try to remove diminutive things that suggest that I am simple, or in general minimize the kind of human being I am."* The negs found that day: a sentence reducing his sense of beauty to tidiness, design made to sound easy ("the page practically lays itself out"), a reader talked down to ("It sounds obvious. It is obvious."), taste made petty ("not changing them on a whim"), an invitation to attack ("the easiest place to catch me out"), his own choices shrunk ("Small Dedications"), and his manner of writing reduced to "short sentences". A chapter of his book is titled in his first person, My Signature and not The Signature.

## <a id="the-interactives"></a>7. The interactives and the fold

7.1 Every icon a reader presses is made of a square, a triangle and a line, one size, one pixel. Doug, 2026-12-18: *"I want everything to be made of simle geometric parts"*. Its outline says what it is and its inside how it is. An arrow is never filled: *"Hollow. ALways hollow"*.

7.2 An icon that is on changes whole: part to its color, the rest to the same color seen through, 60 parts in 100 on the page and 45 in the dark. Doug, 2026-12-20: *"use a transparent version of the interactie color in the other section, so that the whole thing changes... Make it clearly signify a change"*. A neutral color for the rest was tried, called Nothing, and struck: *"Nothing is a no go"*.

7.3 The bookmark is Doug's Tiffany Blue to its edge, the one shape whose outline does not deepen.

7.4 The fold of a figure stands alone inside the figure, in its corner, level with the bookmark. A folded figure stays where it was as a band, with the fold still under the pointer, and says nothing the figure did not say. Doug, the same day: *"collapse seems to sometimes reveal soemthing that was hidden. It neesd to be more natural"*. A new kind of figure says in the theme which line of it is kept; with none it folds to an empty band, never to a word made up for it.

7.5 The icons and the Tiffany bookmark are approved. Doug, 2026-12-20: *"I approve the icon design. Yes I approve Tiffany Blue too"*. They are promises in Books, and so is the whole view: the names and the structure of the code may change, and what a reader sees may not. [The Tests of This Book](../../../reference/2.4.8-on-tests.tsx) holds it.
