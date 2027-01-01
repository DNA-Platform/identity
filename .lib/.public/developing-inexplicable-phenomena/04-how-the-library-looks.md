# How the Library Looks

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** clean · minimal · space · bold · weight · slate · indent · content tree · editor view · first part

---

***Clean, crisp, minimal and space efficient. Size, the slate colour and indent indicate depth. Font weight never indicates depth.*** Doug, 2026-12-07: *"Please go for clean, crisp, minimal. This is a very simple and beautiful theme"*. And: *"Everything needs to be more space efficient."*

## <a id="depth"></a>1. Depth

1.1 No font weight indicates a depth. Doug, 2026-12-07: *"We shouldn't use bold ANYWHERE to specify header depth."* And again: *"No bold!!!"*

1.2 A title, a heading and the text differ by size and by the slate, which has been the colour of the headings since 2026-11-19. A row of a tree differs from other rows by its indent.

1.3 The choice is made once, in the levels of the theme: [The Right Scope](02-the-right-scope.md#the-scopes) 1.1.

1.4 No text is bold: not the title of a cover, not the title on a front, not the header row of a table. The one exception is the label at the top of the content tree (3.4), and that label is only slightly bold. Doug, 2026-12-07, when asked whether the title of the cover keeps its weight: *"no bold. The file tree top can be slightly bold. Subtle"*.

1.5 The library uses one font. The team tried a second typeface in the content tree, and he rejected it the same day: *"no!! We are not having random fonts..."* The library uses the `font` of the theme, including in the content tree, and code uses the font of the listing. The theme has no `sans`. Only he adds a typeface. The team never tries one.

## <a id="space"></a>2. Space and paper

2.1 No element takes space that it does not use.

2.2 A section has no rule and no padding of its own. Only margins separate sections. Doug, 2026-11-16: *"No line break"*, and then *"Still breaks EVERYWHERE!!!"* And on 2026-11-19: *"Do we need dividers? So much space."*

2.3 The paper is white and unfinished, with no shading: [The Reference Manual](../../../reference/4-on-reference.tsx) 4.5 and [The Theme](../../../reference/3.2-on-themes.tsx) 1.2.

2.4 A new value is a field of the theme with one name, and every rule reads the value from the theme: [How a Book Is Built](../writing-a-book/00-02-how-a-book-is-built.md), sections 5 and 7.

## <a id="the-content-tree"></a>3. The content tree

3.1 The tree at the left of the editor view of a manual is the table of contents of the manual, shown as a file tree. [Names and Dedications](06-names-and-dedications.md#names) 1.1 has the ruling on its name.

3.2 The tree is a copy of an existing file tree, the one in his VS Code. It is not a design made from his description of a file tree. Doug, 2026-12-07: *"Design it like a file tre!! ... different identifiers for file and folder ... You don't need special styling for code."*

3.3 A folder has an arrow and a file has a square. The square is at the left, next to the text, in the position of the file icon in his tree. Doug: *"Squares on the left! nex tto the text like we always to ... Copy that one. Caps and slightly bold but still grey up top. Clean font and font sizes. Arrows. Try to match it almost exactly. Squares go where the blue icons go"*.

3.4 The label at the top is in capitals, slightly bold and grey, as those words state.

3.5 Code has no special styling in the tree.

3.6 A chapter with fewer than two files has no file row under it. The chapter is a file row, with the square at its left. Doug: *"We don't need code links if there is only one option."* The files of a chapter are the files that its listing names, not every file beside the chapter.

3.7 The tree behaves as a file tree. It starts open. A folder is a part, or a chapter with several files. A click on the arrow of a folder opens or closes the folder. The arrow never opens another chapter, and a closed folder stays closed when the reader opens another chapter. A click on the square of a file opens the page view. A click on the name of a file opens the chapter of the file in the editor, at that file. The top row has the label and two arrows, which open the previous part and the next part. Doug: *"Start the file tree open. It looks good"*, about the first build, *"The componenet is far too slow, and the arrows dond't work."*, and then: *"Drive the app and check every arrow of the tree... The tree needs to work."*

3.8 The file tree is for the wide view only. On the page of the table of contents, in the book view, the same contents are rendered as a table of contents: each part with its chapters indented under it, with no arrows, no squares, no files and no top row. Doug: *"One is a file list and one tree is not. You can probably make a component, but it might need different styles. A file trtee doesn't fit in a table of contents."*

3.9 The classes are `$ContentTree`, `$Branch`, `$Leaf`, `$PageLeaf`, `$Turn` and `$PartNavigation` in [the reference manual's code](../../../reference/2.4.2-on-content-catalogues~code.tsx), and `$Fold` and `$Toggle` in [the parts' code](../../../reference/1.4-on-parts~code.tsx). The manual specifies them: [The Reference Manual](../../../reference/4-on-reference.tsx), section 5, and [The Parts](../../../reference/1.4-on-parts.tsx), section 4. The tree belongs to a manual, and `$ReferenceManual` declares it: [The Right Scope](02-the-right-scope.md#worked) 2.1.

3.10 While a book is in the editor mode, a chapter is rendered when it first opens, and it stays in the page after that, hidden. The same is true of an illustration in the Illustrator, once its frames have loaded. The measurement is in [Working Fast and Proving a Change](05-working-fast-and-proving-a-change.md#prove-once) 3.7.

## <a id="where-a-book-opens"></a>4. Where a book opens

4.1 The editor view is the default of every book. The code has had it since 2026-12-16, and his ruling of 2026-12-20 is in 4.2. Before that, it was the default of a reference manual and of no other book. Doug, 2026-12-07: *"The wide screen is the default"*, and then, after the team built that for every book: *"Yes referenec manuals are special. They get their own parts. Every other book is normal."* His complete words are in [The Right Scope](02-the-right-scope.md#worked) 2.1.

4.2 **Every book opens at its first chapter, with the Navigator as its table of contents.** Doug, 2026-12-20: *"all books should open to the first chapter with the navigator as the table of contents. That will make life easier. Let's get that done"*. The `start` of `$Book` is the first chapter that is not the cover, the synopsis of the book or the table of contents. The address of a book still shows its cover. On a phone, where the Navigator is hidden, the square between the two arrows opens the table of contents. This is a promise in the design book, and `promises.mjs` clicks the cover of every book that the library lists. The rest of this clause describes the earlier behaviour. A manual opened at its first part. Doug: *"It should go to the wide screen first part!"* In the code, that was the first chapter that is not a cover, a synopsis or a table of contents, the `start` of `$ReferenceManual`. Every other book opened at its table of contents, the `start` of `$Book`. A click on a cover, on its title, or on the name of the book in the running head opens the `start` of the book.

4.3 While the editor mode is on, only a cover, the synopsis of the book and a table of contents are shown as a plain page. The chapters of the library book are synopses of other books, so since 2026-12-20 they are shown beside the Navigator as every other chapter is. Every other chapter is wide, whether it has a file or not.

4.4 Each of these is declared on the class for which it is true. The default and the first part are true of a manual, so they are on `$ReferenceManual`: [The Right Scope](02-the-right-scope.md#worked) 2.2. The rule for the chapters that are shown as a plain page is true of the editor in every book, so it is on `$Editor`. The direction was revised on 2026-12-15, together with 3.1 and 4.2: the editor view, the content tree and the first chapter are to apply to every book, [The Right Scope](02-the-right-scope.md#worked) 2.2.

4.5 The manual defines the two modes: [The Reference Manual](../../../reference/4-on-reference.tsx), section 4.

4.6 No page has an opening animation. Doug, 2026-12-07: *"The cover flickers on refresh for non cover chapters.. Remove the cover animation we don't need it"*. The flicker was a defect of the binder and is fixed there, in `application/main.tsx`: a page with no printed HTML, which is the page of the dev server, is first rendered at its fragment. A bound page is still first rendered as printed, and the team left that unchanged. Doug: *"The published site is being deprecated. Leave it."*

4.7 After a reader opens another chapter, the page is at the top. The browser scrolled to the anchor of the chapter title each time and stopped 75 pixels down, so that anchor has a scroll margin of one screen height: `.pd-title.pa-referent` in the links of the theme. Doug, 2026-12-07: *"Check for that janky hop - I think it has to do with placment of anchors."* Measured: 75 before, 0 after, on every click.

4.8 Not built yet: the full screen appendix. Doug, 2026-12-07: *"The rerferebncem manual parts should work for a full screen appendix that we can put in any book to hold its toold"*. Since 2026-12-11 any book can have an appendix. An appendix is a part of the table of contents that is marked with `<Appendix />`, as in his own library, and a chapter of an appendix is shown in the editor beside its files: [On Appendices](../../../reference/2.4.1-on-appendices.tsx). The full screen view is still not built.

## <a id="the-ink-and-the-size"></a>5. The ink and the size

5.1 The ink is the grey of a pencil with the smallest visible amount of Tiffany blue. Doug, 2026-12-07: *"what color is a number 2 pencil? I want to try a font color with that mixed with the slightest bit of turquoise... I want it to nbe barely perceptible. Literally only the whisper of the idea that the font is blue"*, and about the tint, *"pencil grey mixed with a min perceptible tiffany blue"*.

5.2 A colour has a name, and the names are in the theme. Doug, 2026-12-07: *"Find a place to keep track of colors and name that one something like: no2-pencil-gray hofstadters-black dougs-tiffany-blue dougs-opalescent-{color} And have them accessible in the place that is like a theme - we have themes read about themes in .public and make sure you use them"*. A named colour is a field of the theme, in camel case as every field is: `pencilGrey`, `hofstadtersBlack`, `dougsTiffanyBlue`, and the colours of the teaser as `dougsOpalescentTurquoise`, `Ice`, `Seafoam`, `Mint`, `Mist`, `Sky`, `Lilac`, `Rose` and `Honey`. The `ink` is defined from named colours. A rule reads a name and never a literal value. The exceptions are the palettes of the listing and of the insets, which are written in those parts as measured from his manual ([The Theme](../../../reference/3.2-on-themes.tsx) 2.1), and the black of a shadow.

5.3 Every colour of the theme has a comment that states what the colour is. This is the only place in the code of a book that has a comment: [No Comments](01-no-comments.md#the-rule) 1.7. When the team offered a name for each pencil grade, he said: *"Just call it pencil grey and express the meaning in comments/ Add a comment for all the colors."* The comment is one or two lines: what the colour is and where it came from. The measurements for it stay here, in 5.5.

5.4 The ink is a pencil grade and not a value chosen by eye. A No. 2 is too light to read. When the team asked how dark the ink should be, he said: *"Find a pencil grade that's darker"*. `pencilGrey` is a 9B with firm pressure, and the ink is that grey mixed in `oklch` with 15% of `dougsTiffanyBlue`, which resolves to `#3d4645`. An 8B is the next lighter grade, and the choice is his.

5.5 The measurements, and how reliable they are. A No. 2 line on white paper is about `#A1A1A1`: the Japanese standard for pencil leads, JIS S 6006:2020, gives an HB line a writing density of 0.25 to 0.45, which is `#C6C6C6` to `#A1A1A1`. No standard publishes a softer grade, so the softer grades were measured from the pixels of the grade charts of makers and reviewers, with each swatch compared with the paper of its own chart: an 8B with firm pressure is `#484848` (four charts, `#383838` to `#5B5B5B`), and a 9B or 10B is `#303030` (three readings on two charts). The sources are photographs and scans, not a densitometer, and graphite is reflective, so the order of the grades is reliable and the last digit is not. Tiffany blue is `#81D8D0`, the value that most sources give and the value that sources attribute to Tiffany's own press material. Pantone 1837 is a private colour with no published value.

5.6 A line of a cover darkens to `hofstadtersBlack` on hover, with no underline. The change is visible against the ink. It was not visible against the near-black that the ink was before.

5.7 The text is one rem, which is the size that the reader has set. Doug, 2026-12-07: *"Why is our font for the reading impared? Can you choose a slightly booking but more standard font size."*

5.8 A label has one size, a value of the theme, and every label reads it. His words the same day: *"Look how ridiculously small that THE PUBLIC LIBRARY looks compared to the rest"*.

## <a id="designing-a-look"></a>6. Designing a look

6.1 A design starts from the existing page. The design book was a Reference Manual until 2026-12-16, when he asked where its parts came from. Since then `$Design extends $Book`, and its theme is the theme of the library with only the rules of the Viewer added, so the design book looks almost identical to the manual. Doug, 2026-12-11: *"Please go back to a design book that literally looks almost identical to the reference manual... And then let's make a minimal change... Then let's design as we want to. Then update. That's the whole point of design"*. Version 1 of a design is the existing page. Each later version changes one element. The real theme or code is updated only from the version that he chooses.

6.2 Look before showing. Photograph every version in a browser at his sizes, compare it with the photograph of the manual, and judge it by eye before he sees it. A probe that passes is not a look. Doug, the same day: *"There is no way to do UI design without you engaging your visual system"*. The errors of 2026-12-10 and 11: the team built, photographed and showed two looks for the design book although each was plainly unusable at a glance. The first was rectangles in the colours of a painter that had no function. The second was a black pane of dark device screens with crops of the page in the text. Both discarded the look of the manual, and he rejected both.

6.3 An inspiration supplies elements, never the theme and never the name. A theme that was designed after Mondrian was named `$MondrianTheme`, and Doug: *"It should never have been called Mondrian theme. Inspired and theme are not even almost synonyms"*. The theme of the design book is `$DesignTheme` in [On Designs](../../../reference/2.3-on-designs~theme.tsx).

6.4 Do not build a page that shows itself. The chapter The Design that Designs Itself, its recursive viewer and its crops were removed on 2026-12-11. The designs in the design book are designs of other books, and the first is the manual.

6.5 Every button or interactive needs his yes, and its appearance must indicate its use. The code bar keeps its switches with words until a version in the design book replaces them: his answer to the wordless shapes that the team tried on 2026-12-11 was *"Bad"*.

6.6 Text that is published in his voice is professionally polished and is his own English: sentences that progress, with rhythm, purpose and some wit, and never a reference to himself in the third person. Doug, 2026-12-11: *"I'm educated. I'm informed. I can make multiple sentences that progress. I have a sense of humor, and a sense of rhythm and I use language to express myself with purpose."* The team writes what it learns about itself in the library of the team, not in his book: *"Write what you want in your library"*.

6.7 The rules for a designer in this library. They have been here since 2026-12-11, when they were removed from his chapter because they were instructions to a team there. Copy the example that he gives; do not rebuild it from his description. Show him; never ask him to imagine. Follow a pattern that he states in every place where it applies, not only in the place that he named. Leave a part that works in its place, and do not move a good page down for a new idea. Put information in the space of its own chapter or part, often in parentheses, not under a new heading. Leave out a feature that the library does not have yet.

6.8 No text in his voice diminishes him. Doug, 2026-12-11, about "That's most of what I mean by beautiful": *"I have a deep sense for what I think is beautiful, and it cannot be reduced to organization. But without organization, whatever your audience is looking at, they won't know how to tell whether it is even subject to being beautiful. Necessary. Not nearly sufficient."* And: *"Scan all writing for rude statements like this, and try to remove diminutive things that suggest that I am simple, or in general minimize the kind of human being I am."* The examples found that day: a sentence that reduced his sense of beauty to tidiness; a sentence that made design sound easy ("the page practically lays itself out"); a sentence that talked down to a reader ("It sounds obvious. It is obvious."); a phrase that made taste petty ("not changing them on a whim"); an invitation to attack ("the easiest place to catch me out"); a title that made his choices small ("Small Dedications"); and a description of his writing as only "short sentences". A chapter of his book has a title in his first person: My Signature and not The Signature.

## <a id="the-interactives"></a>7. The interactives and the fold

7.1 Every icon that a reader clicks is made of a square, a triangle and a line, at one size, with lines of one pixel. Doug, 2026-12-18: *"I want everything to be made of simle geometric parts"*. The outline of an icon indicates its type and the inside indicates its state. An arrow is never filled: *"Hollow. ALways hollow"*.

7.2 When an icon is on, the whole icon changes: one part has the full colour, and the other part has a transparent version of the same colour (60% on the page, 45% on a dark page). Doug, 2026-12-20: *"use a transparent version of the interactie color in the other section, so that the whole thing changes... Make it clearly signify a change"*. The team tried a neutral colour for the other part, named Nothing, and he rejected it: *"Nothing is a no go"*.

7.3 The bookmark is Doug's Tiffany Blue to its edge. It is the only shape with an outline that does not darken.

7.4 The fold of a figure is inside the figure, in its corner, level with the bookmark. A folded figure stays in its position as a band, with the fold still under the pointer, and shows no text that the figure did not show. Doug, the same day: *"collapse seems to sometimes reveal soemthing that was hidden. It neesd to be more natural"*. A new type of figure declares in the theme the line that stays visible when it is folded. A figure with no such line folds to an empty band, never to an invented word.

7.5 He approved the icons and the Tiffany bookmark. Doug, 2026-12-20: *"I approve the icon design. Yes I approve Tiffany Blue too"*. They are promises in Books, and the whole view is also a promise: the names and the structure of the code can change, and the page that a reader sees cannot. [The Tests of This Book](../../../reference/2.4.8-on-tests.tsx) has the tests.
