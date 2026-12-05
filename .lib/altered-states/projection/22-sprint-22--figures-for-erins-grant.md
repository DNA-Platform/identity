# Sprint 22 — Figures for Erin's grant

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `active`. The work began 2026-12-03. It became a chapter on 2026-12-05 and was backfilled at Doug's
  word: *"Put the whole figure deck in one sprint. Backfill"*. See [Where things stand](#where-things-stand).

---

This sprint makes the figure deck for Erin's grant application:

- each figure is one the analyses already made, found rather than made again;
- each is shown with its own analysis's twin;
- each is set in the grant's form, a figure a page, with a caption whole for pasting.

The data are mouse 33977, Suite2P. The deck is [figures.pdf](../../../src/reports/erins-grant/figures.pdf), built by
`src/reports/erins-grant/report/figures.py`. Doug's words for every change sit at the code that changed. The
report's [cover](../../../src/reports/erins-grant/.cover.md) holds the table of figures and the numbers behind each
caption.

The exploring behind the deck is [research notes, chapter 8](../research-notes/08-metamers-of-what-was-on-the-screen.md):
how the request was read, and the building blocks checked. This chapter is what was built, at whose word, and where
it stands.

## What to read first

1. [Doing Science](../doing-science/.cover.md). This sprint added four lessons:
   - find what exists before making anything;
   - the form comes from the target document's own pages;
   - remove only what he names;
   - beside data, a picture claims nothing where the question is open.
2. [Where things stand](#where-things-stand), then the report's cover.
3. Before changing a figure, read its specification here and Doug's words at its code in `report/figures.py`.

## The request, the form, and the twins

**The request**, sent to Doug on 2026-12-03 (Jake's, for Erin's grant): *"could you provide a couple examples each of
presented images (top) and matched metamers (bottom), then presented blank screen pre-DOI (top) and matched blank
metamer (blank-looking bottom), then presented blank screen post-DOI and matched metamer (weird blobs; bottom)? And
also the 2D scatter plot that we were just looking at with LDA? I think this would be very compelling"*.

**The grant's form** was measured on three of its figures that Doug pasted (research notes, chapter 8, entry 3):

- figures are 2.75 in in the narrow column and 4.9 in at the wide width;
- type inside a figure is 5 to 7 pt;
- captions are as wide as the figure, in a sans-serif of about 10 pt (the deck uses 9.5): "Figure N – title." in
  bold, then the panels in italic brackets.

**Each figure keeps its own analysis's twin.** Doug, 2026-12-03: *"Use the twin used in each version of the analysis.
You can even use existing photos! ... Your goal is to find. Erin already saw these things."*

- **Figure 4:** the pair's pre-DOI twin, 931 cells with FEV ≥ 0.15 in both image recordings.
- **Figure 5:** the three-match twin, and the same twin trained again with 10, 100 or 1,000 pre-DOI spontaneous
  samples.
- **Figure 6:** no twin. It is LDA on the recorded activity of 548 neurons.
- **Figure 7:** the twin trained with 100 pre-DOI spontaneous samples as its response to the grey screen.

## Where things stand

*(edited, never appended; last edited 2026-12-05)*

**figures.pdf has eight pages, one figure each**, in the paper's order (Doug, 2026-12-04: *"2,4,3,1 sould be the order
in the paper"*):

1. Figure 4 as Jake worded the request: presented images over their metamers, no DOI.
2. Figure 4 before and after DOI: six standard images, without the moon.
3. Figure 5, as found: page 7 of feature-spaces-lda.
4. Figure 6 with pictures.
5. Figure 6 without pictures: page 4 of feature-spaces-lda.
6. **Figure 6 for the application**, Erin's three changes (2026-12-05). [Specification](#specification-figure-6-for-the-application).
7. Figure 7 with pictures.
8. Figure 7 without pictures: page 11 of feature-spaces-lda.

**Doug's word on pages 1 to 7:** *"Good work!"* (2026-12-04).

**Erin chose page 5.** On 2026-12-05 she wrote that she and Jake will use Figure 6 without pictures, and she asked
for three changes. Page 6 is her version.

**Open, and his to say:**

- Is numbering from 4 right? It is my reading of "the order in the paper".
- Post-DOI spontaneous on the scale of the image recording before DOI is at -59 bits across. No caption says so.
- On page 6, the unit "bits" is in the caption, not on the axes. See P2.

**Not committed:** the report folder, the two plot modules' new options, and the library notes.

## Entries

The first six are backfilled from research notes chapter 8 and the conversation. Each gives his rulings verbatim,
what was built, and where chapter 8 has the details.

### 1. Find, do not make (2026-12-03)

I first read the request as a new composite to be made like for like, with new runs on the box. He ruled: *"Your goal
is to find"*; *"In the feature-spaces-lda.pdf. We are going to caption (if not slightly adapt) two of those plots, and
we are going to make am erins-grant report (make the folder and just make a figures.pdf to get started"*.

His "six standard metamers" turned out to be the seven of the CaImAn and Suite2P slide.

Built: `src/reports/erins-grant/` with four pages:

- the metamers before and after DOI, from the metamer pipeline's stored stacks;
- pages 7, 4 and 11 of feature-spaces-lda, captioned.

Chapter 8, entries 1 and 2.

### 2. The grant's form, and pictures by the clusters (2026-12-04)

He asked:

- *"I gave you figure sizes from the grant and caption sizes. You need to format these like that"*;
- *"Put the blank screen by blue, put a few example images by black and maybe a subtle question mark by red"*;
- *"evocative ... but you alos don't want it tacky"*.

Built:

- the widths and caption form above;
- `similar_pairs.two_dimensional(pictures=...)`, which draws tiles by each cluster.

Chapter 8, entry 3.

### 3. Each figure its own, and pictures that stand for dots (2026-12-04)

He asked:

- *"Jake asked for the one you found. Use that one"* and *"Don't change that figure"*: Figure 5 is page 7, as it is;
- *"You aren't communicating that tjose images represent the dots. Do you want to draw a line?"*;
- *"Those little boxes aren't serving you"*;
- *"Take out the moon as a row too"*.

Built: pictures on an arc, each tied by a hairline to a ringed sample; `names_at`. Chapter 8, entry 4.

### 4. The paper's order, the open question drawn open, and Figure 7's own pictures (2026-12-04)

He asked:

- *"put back everything but the moon"*;
- *"your dark grey on the question mark is literally biasing the answer!! ... Dotted block qiestion mark"*;
- *"Choose images with white and black patches"*; *"No the lemur is bad, the dog is good"*;
- *"2,4,3,1 sould be the order in the paper"*;
- *"for the last one ... It needs its own solution to that problem"*.

Built:

- Figure 4 with six rows;
- white dotted blocks with a hollow orange "?";
- Figure 7's pictures, each on a stem at its own value (`twin_pairs._gallery`).

Chapter 8, entry 5.

### 5. A layout without collisions, a figure a page (2026-12-04)

He asked: *"Blank can't go off the edge and question makrs can't hit the top and teh circle for the cluster should
follow the shape of the dots ... the caption has to be there for the no images because erin needs to copy any paste!
One figure per slide. Please don't get lazy"*. Then *"Go back to four for blank"*, and of Figure 7, *"Remember to
remove these images from thso ne"*.

Built:

- each arc on its cluster's spread ellipse (`contour`);
- `_collisions`, a printed check of every picture, with all sixteen clear;
- the plain versions of Figures 6 and 7 on their own pages, each with its caption whole.

Chapter 8, end of entry 5.

### 6. Figure 4 in Jake's words (2026-12-04)

He asked: *"Can you do al alternatue of the first figure (in the slide above it so its first) that matches jakes
wording: "could you provide a couple examples each of presented images (top) and matched metamers (bottom)," Doesn't
look like he wants the DOI ones in there"*.

Built: page 1. It shows the same six images in a row, each over its pre-DOI metamer, at 5.6 in.

I gave it row labels. He said: *"This doesn't look ghood. Please remove that"*. They are gone.

Then: *"Good work!"*.

### 7. Figure 6 for the application (2026-12-05)

The specification is [below](#specification-figure-6-for-the-application). There were five rounds, the most Doug
allowed. Each was measured on the render and looked at.

**Built:**

- `similar_pairs.two_dimensional(words=...)`: the axis names, their size, bare group names, and a factor on the other
  words' sizes.
- In the report: `APPLICATION` (her words, broken into lines), and `figure_6_for_the_application`, which settles that
  factor and asserts R3.
- Page 6 of figures.pdf, with page 5's caption word for word.
- Erin's file: `artifacts/figures/lda-for-the-application.png`.

**The rounds.** Sizes are printed sizes at the grant's 4.9 in. On page 5 the axis names print at 5.2 pt, the coloured
names at 6.1 pt and the tick labels at 5.2 pt.

1. **Axis names at 15 pt, three lines each.**
   - R1 and R2 met.
   - R3 missed: the axis names printed at 6.8 pt.
   - The y name's three lines widened the cut canvas from 10.44 to 10.87 in.
2. **Axis names at 16 pt.**
   - R3 met: 7.2 pt.
   - P4 broken: the tick labels fell to 4.9 pt, under the grant's floor, and the coloured names to 5.8 pt. The page
     scales the whole figure by its width, so a wider canvas prints every word smaller.
3. **The other words scaled by the canvas's growth**, settled by drawing and measuring against page 5 until within
   0.5% (×1.067; the canvas cut 11.13 in).
   - P4 met: 6.1 and 5.2 pt, as on page 5.
   - R3 met: 7.0 pt at 4.9 in, 5.0 pt at 3.5 in.
4. **Page 6 beside page 5 and the rest of the deck.** The post-DOI name had fallen a line into its cloud's edge. It
   hangs from its bottom line, which had been the bits.
5. **The bits' line left blank, not taken away.** All three names stand where page 5 has them.

**Checked after round 5:**

- `figures.pdf` builds, eight pages;
- deck page 4 redrawn is the same bytes;
- the analysis's `similar_pairs.png` redrawn shows no git diff.

**Then Doug, the same day:**

- Of the up axis's tick names "post-DOI spontaneous" and "pre-DOI spontaneous": *"Remove these from teh figure (the one
  Erin wants) clearly you can save space"*. Now the up axis's ends are numbers alone (`"numbers up"`). The cut canvas
  went from 11.13 in to 9.04 in.
  - P4 became "never smaller in print than page 5". The other words keep their size and print larger.
  - At 4.9 in: axis names 8.7 pt, coloured names 7.0 pt, tick labels 6.0 pt.
  - At 3.5 in: 6.2, 5.0 and 4.3 pt.
  - The plot itself is now 16% larger than page 5's at any width (5.87 in of 9.04).
- *"consider making the caption more like the captions she sent. Shorter, and easier to read for someone reviewing a
  grant - because they are not all or mostky experts in the fielkd"*. Page 6's caption is now its own (P5 replaced):
  - a descriptive title;
  - the dots, the axes and the unit;
  - the grey screen;
  - the count;
  - the scale each recording is read on.

- Of the image-evoked name standing past the right edge: *"You are wasting tons of space. Get this in and tight. Erin
  needs these things thin with short captions like the examples she gave me from the current draft"*.
  - The name now sits inside the frame, under its cloud, ending at the cloud's right (`INSIDE`). The cut canvas is
    7.22 in.
  - Page 6 is set at `THIN` = 3.3 in, the narrowest width at which every word prints at the grant's 5 pt floor (the
    tick labels set it), asserted in the code.
  - The caption is two sentences: the dots and the unit, then the grey screen and the count.
  - The scale sentence ("activity after DOI is scaled to...") is not in it. It is in the notes for Erin's Claude.

**What she will lose, named for her** (the plot-size and 3.5 in items are as of round 5, before the changes above):

- The unit is off the figure. It is in the caption (P2).
- The medians +41 and +67 are on no tick and in no caption (P5).
- At any width the plot itself is 6% smaller than page 5's (5.87 in of 11.13, against 5.87 of 10.44). That is the
  room her larger names take.
- At 3.5 in the tick labels print at 3.7 pt and the coloured names at 4.4 pt, as on page 5. Only the axis names pass
  there.

### 8. A package Erin's Claude can work from (2026-12-05)

Doug: *"In the same folder create an archive file with both the data and the code that Erin can use, and she should be
able to point her Claude at the file and ask for changes"*. What it must carry:

- everything to understand the result, so it can be explained to Erin in non-technical language;
- what reproduces every figure exactly, with the data to play;
- how we make aesthetic decisions;
- the whole deck, so it can be updated;
- a CLAUDE.md that points to the notes and says how to suggest things to Erin.

On how her Claude speaks with her: *"Is there anything you would like Doug to explain about any of the figures"*, so
she knows he built it for her. And, of feedback on her changes: *"That change works really well to improve ..."* /
*"That change might change Doug's intended meaning of the figure"*, *"kindly just so she doesn't feel like she has to
come back to me"*.

On Erin: *"Erin designed this project, gets the grant, and runs the experimental end, and is otherwise in charge. She
does not appear to work on the computational side"*.

On the file: *"your CLAUDE has to have constructuve examples ... just specify the tone and type of feedback and reread
what you wrote to make sure Erin would be happy"*; *"if her Claude doesn't make suggestions about what she can ask, she
won't know, because she won't read the file at first. It is just for Claude"*.

Built:

- **The package** is `src/reports/erins-grant/package/grant-figures/`, a small repo of its own: `CLAUDE.md` at its
  root, and a `.gitignore`. It names no one but Doug.
- **The archive** is `src/reports/erins-grant/grant-figures.zip`, written by `report/package.py --zip`.
- **The notes:** `notes/` holds figures, methods, aesthetics, glossary and references.
- **The code:** purpose-written and standalone, with plain comments and none of the chat quotes our code keeps. It is
  checked by redrawing every figure from the extracted zip and comparing pixel for pixel.

Then Doug:

- *"You might have to provide code and descriptions of how to build the pdf. Remember that we don't know Erin's system
  so write this for her in a way that will work anywhere"*. The deck builds in pure Python by default (fpdf2,
  Helvetica). `--latex` typesets it with Tectonic, which reproduces his PDF to 0.0000% of pixels. Setup commands are
  given for Windows, macOS and Linux. Python 3.11 or newer is required.
- *"Do we generate our PDF in a way that is easily cross platform?"*: no. Our build needs Tectonic installed and online
  once, and its finder has a Windows-only fallback.
- *"'Hi Erin. ' - too prescriptiive - her Claude talks as it talks"*; *"Assume her Claude has lots of context for her,
  but not for this data analysis"*. The instructions now say what to convey, never the words. They state the gap in a
  line (her data, his analysis and code), and drop what her Claude already knows about her. The rule is in memory,
  `writing-for-anothers-claude`.

Checked: extracted, a new venv from the zip's requirements, `build.py`, then `check.py`. On the zip with the names'
final places it reports *"8 of 8 figures redraw exactly as in Doug's deck"*, each byte-identical, and the deck builds
(2026-12-05). One trap found: Windows' 260-character path limit breaks pip inside a deeply nested folder (WinError 206). The
setup notes say what to do.

**A trial run.** A fresh agent, given only the extracted zip of the earlier version, played the user's Claude. Its
findings on wording concerned text that has since been rewritten. The rest were fixed:

- **Neuron counts:** the twins train on 622 neurons, and the figures read 548.
- **Page 6's axes:** a code comment claimed shared distances.
- **Leaks in the data:** a chat quote and internal file names in `data/scatter.json`, now removed by the exporter.
- **The deck:** its subtitle omitted page 6's width.
- **The notes:**
  - Silverman 1986 was missing from the references;
  - the r 0.79 between weight and evoked response needed its caveat;
  - "the pipeline's twin" was undefined;
  - the source deck's page 5 sentence needed flagging.
- **For the user:** what to do when a narrower width pushes words under 5 pt; how to bring a PNG into a document; how
  to look at the PDF.
- **Setup:** no `Activate.ps1` (PowerShell's policy can block it), the WinError 206 workaround, and ragged-right
  captions under 4 in in the pure-Python deck, which cannot hyphenate.

It checked the numbers against the data and found them right. Its acceptance run matched: 8 of 8 byte for byte.

## Specification: Figure 6 for the application

**Erin, to Doug, 2026-12-05:** *"Hi Doug, after talking with Jake, we want to use this fig in the application. Would
you be able to send another version with a couple changes? remove the parts of the colored labels that have the bits
(e.g. "(+67, +175) bits"); make the axes labels a larger font (I am running up against a page limit so will have to
present this in a smaller version); change the x and y axes labels from "the LDA of the two...evidence for..." to "Axis
that maximally separates pre-DOI spontaneous activity from pre-DOI image-evoked activity", etc. Thank you!"*

The figure she sent is page 5, Figure 6 without pictures (`similar_pairs.two_dimensional`).

**Doug, the same day:** *"Add it as an additional figure below in the slides"*, with this specification written first.

### What changes: her three requests

- **R1, the coloured names.** Each says its group's name and nothing else: "pre-DOI spontaneous", "pre-DOI
  image-evoked", "post-DOI spontaneous".
- **R2, the axis names.** These are her words, with only line breaks added.
  - Across: "Axis that maximally separates pre-DOI spontaneous activity from pre-DOI image-evoked activity".
  - Up, by her "etc": "Axis that maximally separates pre-DOI spontaneous activity from post-DOI spontaneous
    activity".
- **R3, the axis names larger,** so they read when she shows the figure smaller. She has not said what width she
  will use. "Smaller" than the deck's 5.6 in points to the grant's own wide width, 4.9 in. The acceptance test
  (type sizes from the grant's own figures):
  - at 4.9 in, the axis names print at no less than 7 pt, the top of the grant's figure type (today 5.2 pt);
  - at 3.5 in, they print at no less than 5 pt, the grant's floor (today 3.7 pt).

### What is kept: nothing she did not name changes

- **P1, the data and its marks.** The samples, dots, colours, medians, dashed zero lines, axis ranges, aspect and
  canvas stay as they are. Only words change.
- **P2, the unit.** The unit leaves the axes, and the caption carries it.
  - Her sentences name the axis, and an axis is not measured in bits. Doug, 2026-11-28, of "the LDA of the two with no
    DOI (bits)": *"Look at the object of that sentence. The LDA? That is not an object measured in bits. You can use
    that label there, but it is not the axis label in bits"*.
  - So no "(bits)" is appended to her words.
  - The caption already says each sample is *"placed at its weight of evidence (bits)"*.
  - If the unit must be on the figure, the faithful form is a second line under her sentence that names the evidence.
    That is his call.
- **P3, which end is which.** The ticks still name each axis's two groups at their medians: -103 and +105 across,
  -174 and +175 up. Her sentence says what an axis separates; the ticks say which end is which.
- **P4, the other words keep their size.** The tick labels and coloured names are not changed, because she did not ask.
  - They are measured at each width and the sizes reported.
  - At 4.9 in they print at 5.2 and 6.1 pt, inside the grant's 5 to 7 pt.
  - At 3.5 in they would fall below 5 pt. That is said to her, not fixed silently.
- **P5, the caption is page 5's caption, word for word.** It already names both axes in the same words ("pre-DOI
  spontaneous vs. image-evoked activity", "pre- vs. post-DOI spontaneous activity") and carries the unit.
  - The medians' numbers she took off are not moved into it. She removed them while at a page limit.
  - The two medians on no tick, +41 and +67, are then shown nowhere. That is her choice, and it is named.
- **P6, the other pages are untouched.** Page 5 stays as it is, and the new figure is one more page after it. The
  analysis's committed figures and the deck's come out byte for byte.

### Delivered

- **D1:** a page after page 5, with the caption whole for pasting.
- **D2:** the figure as its own file for Erin, `src/reports/erins-grant/artifacts/figures/lda-for-the-application.png`.

### Checked by

- each word's printed size at 4.9, 3.5 and 2.75 in, measured on the render;
- the page looked at beside the deck's other pages;
- the committed figures redrawn and compared byte for byte.

## Wrong turns, so they are not taken again

- **Making instead of finding.** I proposed new runs for parity. *"Your goal is to find."*
- **Ignoring the grant's sizes.** *"I gave you figure sizes from the grant and caption sizes."*
- **Two figures as one, and the found figure redrawn.** *"Who do you think this is one figure? Jake asked for the one
  you found. Use that one."*
- **Removing more than was named.** *"I asked you to remove one row and you removed lots."*
- **A picture that answers an open question.** A grey tile behind the "?" told the reader post-DOI activity is the
  grey screen. *"your dark grey on the question mark is literally biasing the answer!!"*
- **Replacing a layout when asked to adjust it.** Asked to squish the images and add one, I swapped the arcs for
  blocks. *"You lost the circle and the lines pointing. All you had to do was squish the imahes closer and ass
  another."*
- **Decoration the reference does not have.** Gold boxes (*"Those little boxes aren't serving you"*; *"Does she have
  those in hers?"*), and row labels on page 1 (*"This doesn't look ghood. Please remove that"*).
- **A unit appended to a name.** My first draft of this specification appended "(bits)" to Erin's axis names. That is
  the 2026-11-28 ruling's error again, caught in the reading before anything was drawn.
- **Labels set on a grid.** After a scored search for the three names' places, I aligned them with each other (a shared
  baseline, a shared edge). *"You put grid semantics on a thing that has different shape to the clusters"*; *"Your
  sense of organized is organized as labels! You don't add new geometry"*. Each name is now level with its own median
  dot, beside its own cloud (`label_places.level`).
- **Writing about the collaborator in her Claude's instructions.** The package's first CLAUDE.md described Erin and how
  to explain things to her. *"Condescending and hurtful. Do not talk about Erin. Don't even name her."* The package now
  names no one but Doug, and the exporter checks this. It says only what is here, what can be made, what to suggest,
  and how a change can alter meaning. A greeting script before that was also wrong: *"her Claude talks as it talks.
  Don't suggest things verbatim"*.
