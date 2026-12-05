# Metamers of what was on the screen, and the LDA plot: a figure for a collaborator

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

The request, from a collaborator to Doug, 2026-12-03 (8:24 PM), verbatim:

> *"Doug, could you provide a couple examples each of presented images (top) and matched metamers (bottom), then
> presented blank screen pre-DOI (top) and matched blank metamer (blank-looking bottom), then presented blank screen
> post-DOI and matched metamer (weird blobs; bottom)? And also the 2D scatter plot that we were just looking at with
> LDA? I think this would be very compelling"*

Doug, the same evening: *"Catch up on .lib, recent memories, and the pipeliens, active reports, and try to make sense
of this request. Work broadly, try to find the building blocks of the figures we need, and then start writing the
captions that we might need for the result"*.

**My reading (mine until he says).** One figure in four parts:

1. Two test images (top) over their metamers (bottom).
2. The middle grey screen of the spontaneous recording before DOI (top) over the metamer of the neural activity
   recorded in front of it (bottom), blank.
3. The same screen in the spontaneous recording after DOI (top) over its metamer (bottom), not blank.
4. The 2D LDA plot. Most likely every sample on two LDA axes (`similar-pairs.png`, page 4 of `feature-spaces-lda.pdf`),
   the one David has seen.

"Matched" in the request means made from the activity recorded while that picture was on the screen. Here "matched"
already names cell matching, so the captions do not use it; nor "blank-looking" or "weird blobs", which are not
Doug's words.

## Where it stands

*(edited, never appended; last edited 2026-12-05)*

- **The deck's state is now kept in [Sprint 22](../projection/22-sprint-22--figures-for-erins-grant.md)** (Doug,
  2026-12-05: *"Put the whole figure deck in one sprint. Backfill"*): eight pages, Erin's version of Figure 6 among
  them. The "Built" list below is as it stood on 2026-12-04; this chapter keeps the exploring.

- **The request is Erin's, for her grant, and the figures are found, not made** (entry 2). Each is the picture its own
  analysis made, with the twin that analysis used: *"Use the twin used in each version of the analysis. You can even
  use existing photos!"*; *"Your goal is to find. Erin already saw these things"*.
- **Built: [src/reports/erins-grant](../../../src/reports/erins-grant/.cover.md), `figures.pdf`, four figures in the
  paper's order, each a figure of its own** (entries 3 to 5). The report's cover holds the table and the numbers.
  1. **Figure 4:** the standard images but the moon, over their metamers before and after DOI by the pair's pre-DOI
     twin. 2.4 in, no boxes.
  2. **Figure 5:** the figure Jake asked for, page 7, as it is.
  3. **Figure 6:** every sample on two LDA axes, with pictures on a semicircle round each cluster, touching, each tied
     by a hairline to a ringed sample:
     - nine images round the right of image-evoked;
     - five grey screens above pre-DOI spontaneous;
     - five white dotted blocks with a hollow "?" left of post-DOI spontaneous.

     Under it, the same plot with no pictures.
  4. **Figure 7:** the second plot, with pictures on stems at the values the twin gives them.
- **Read by me, waiting for his yes:**
  - His "6 standard metamers" are the seven images of the CaImAn and Suite2P slide.
  - His two slides are pages 4 and 11.
- **The grant's Figure 5** is to become a subspace picture with reference images. It is not started.
- **What the captions must keep** (from entry 1, the checks, and his rules):
  - The blank needs the training. For the same pre-DOI activity, the pipeline's twin gives a metamer of contrast 0.092
    (not blank); the twin trained with 100 samples gives 0.013 (blank). Its activity for the screen already
    correlates with the held-out mean at r 0.95. Post-DOI is not blank under any twin (0.13 to 0.16).
  - Post-DOI spontaneous is on the scale of the image recording after DOI. On the scale of the image recording before
    DOI, its median across is -59 bits, on the pre-DOI spontaneous side. That sentence is in the details of Figures 3
    and 4, as page 11 has it, and not in the legends.
  - Page 5's *"No image is shown while the animal is under the influence of DOI"* is not true as written: the image
    recording after DOI showed 5,836 image trials under DOI. The legends say no image is shown during the spontaneous
    recordings.

## The building blocks

All paths are under `src/`. A sample is the activity of the 548 neurons in one 0.5 s window.

| part | object | where it is | twin, neurons | made from | numbers |
|---|---|---|---|---|---|
| 1, top | the test images: mountain 8612, lemur's eye 22220 (his order; the other five: moon, striped beetle, white dog, clock, sunglasses) | `pipelines/metamer/artifacts/33977-suite2p/organized/stimuli.npy` (100, 36, 64), in twin pixels (monitor 0 to 255 = x × 63.110 + 114.783); full-resolution frames in Erin's 576 × 1024 zip | none | the 36 × 64 frame the twin is given | |
| 1, bottom (as is) | their metamers before DOI | `organized/metamer_pre.npy` (100, 36, 64); drawn in `pipelines/.analyses/digital-twin/synthesis/metamer/33977-suite2p-demonstrated.png` | the pair's pre-DOI twin, 931 cells | each image's recorded activity, the mean of its 10 repeats | over 100: a metamer correlates better with its own image than with 95.1% of the other 99 (chance 50%); its activity matches the target at median r 0.675; mountain 1st and lemur's eye 14th of 100 by the pipeline's ranking |
| 1, bottom (one twin) | the same, by the adopted twin | **needs a run** (box GPU, minutes): `spontaneity-and-emptiness/emptiness/grey_trained.py:adopted`, `joint.py:photograph` on the 548 rows; targets ready in `paintings.npz` `test_responses` (992, 548) | the adopted twin, 548 neurons | the mean of each image's repeats | to fill from the run |
| 2 and 3, top | the middle grey screen, 127.5 of 255 (Jake via Doug, 2026-11-12) | not stored; a uniform field at 0.50 on the monitor's scale | none | | |
| 2, bottom | the metamer of pre-DOI spontaneous activity | `spontaneity-and-emptiness/artifacts/33977-suite2p/grey-trained.npz` `100\|metamers`[1]; drawn in `figures/grey-trained.png` and deck page 7 (`twin-training.png`) | the adopted twin, 548 neurons | the mean of the second half of the recording, 1,212 samples none of which trained the twin (`100\|states`[1]) | contrast 0.013 (the twin's own grey screen 0.006); its activity matches the target at r 0.95 |
| 3, bottom | the metamer of post-DOI spontaneous activity | the same file, `100\|metamers`[2] | the adopted twin, 548 neurons | the mean of all 2,423 samples, on the normalization of the image recording after DOI | contrast 0.129; mean 0.36 of the monitor's range (the screen 0.50); r 0.49 |
| 2 and 3, control | the same metamers by the pipeline's twin | `grey-trained.npz` `0\|metamers` | the pipeline's three-match twin, 548 neurons | the same two means | contrast 0.092 and 0.159; r 0.38 and 0.49 |
| 2 and 3, examples | metamers of single samples or of means of 10 | **needs a run** (box GPU, seconds for a handful) | the adopted twin | to choose | to fill from the run |
| 4 | every sample on two LDA axes | `reports/imaginary-representation/artifacts/feature-spaces-lda/figures/similar-pairs.png` (page 4, no title); with its title and two lines: `analyses/discriminant-analysis/artifacts/33977-suite2p/similar_pairs.png`; code `similar_pairs.py:two_dimensional` | no twin; 548 neurons | 2,423 pre-DOI spontaneous, 2,423 post-DOI spontaneous and 5,965 pre-DOI image-evoked samples | medians (-103, -174), (+105, +41), (+67, +175) bits; 2,422 of 2,423 post-DOI samples above zero across; 4,926 of 5,965 image-evoked above zero up; axes 55.0 degrees apart |

Other candidates found, and why they are not the request's:

- `every-metamers.npz` has single-sample metamers of every sample, pre-DOI, post-DOI and image, from the pipeline's
  twin. Its pre-DOI ones are not blank (median contrast 0.148; none below 0.063).
- `compositions/artifacts/instantaneous.npz` has per-trial metamers of the seven pictures, from the pair twin. Doug:
  *"Hey the per-trial metamer is pretty good!"*. They are image trials, not the screen.
- The near-and-far cluster metamers were closed by Doug: *"Nothing of the metamers makes it to the report. It was a
  failed result"*.
- The metameric moments have been paused since 2026-11-06.
- Other 2D LDA plots on disk: the plot of 2026-11-30 (`regular-and-additions-with-the-adopted-twin.png`), the
  neurons' weights (`weights.png`, page 13), and the grouped space. None of these except the weights is recorded as
  shown to David.

## Captions

The legends are in the report, written in its script (`src/reports/erins-grant/report/figures.py`, `legends`) so that
every number is read from its record; the rendered page is `src/reports/erins-grant/figures.pdf`. The drafts this
section held on 2026-12-03 were for a version Doug did not choose (one twin for every metamer) and are gone; what the
checks of them found is folded into the report's legends (entry 2).

What the legends must not say (each from his record):

- "matched", "blank-looking", "weird blobs" (Erin's words; here "matched" names cell matching)
- "half-second"
- "guess", of LDA
- that the mouse sees or hallucinates
- that the twin's activity for a picture is the picture
- the LDA as a quantity in bits: the axis is the evidence
- "No image is shown while the animal is under the influence of DOI"
- a blank metamer without the training that makes it blank
- the post-DOI numbers without the scale they are on

## Entries

### 1. The request read, and the building blocks found (2026-12-03)

*Asked:* the request above; *"try to find the building blocks of the figures we need, and then start writing the
captions"*.

*Done.* Read Doing Science, this book's chapters 5 to 7, the covers of the metamer pipeline, spontaneity-and-emptiness,
discriminant-analysis and imaginary-representation, and the memories on metamers, the lexicon and figures. Looked at
`grey-trained.png`, `similar-pairs.png` and `33977-suite2p-demonstrated.png`. Then five readers, read-only, each
checked by an independent reader who reopened every cited file, line and array:

1. the test-image metamers;
2. the blank and post-DOI metamers;
3. the LDA plot;
4. the facts a caption states;
5. the words.

The checkers confirmed 124 claims, corrected 21 and could not check 1. Nothing was run or written in the repo. Transcripts are in the
session's workflow folder, run `wf_00739bed-499`.

*Seen* (beyond the table and *Where it stands*):

- `grey-trained.npz` holds one state per row per twin, (3, 548). The pre-DOI state is the mean of samples 1211 to
  2422 of `screens.npz` `windows_pre`; the post-DOI state is the mean of all of `windows_pst`. Both were checked to
  3e-8.
- **How much of the blank is the training (the checker's computation, 548 neurons):**

  ```
  the twin's grey screen      against  the mean of its 100 training samples   r 0.991
  the training samples' mean  against  the held-out second half's mean        r 0.948
  the twin's grey screen      against  the held-out second half's mean        r 0.946
  the two halves of the recording, in time, against each other                r 0.962
  ```

  So the held-out blank is what the first half's mean already predicts. Chapter 5's "the two halves agree at 0.996"
  is an even-against-odd split.
- **Displays differ.** `demonstrated.png` stretches each picture to its own window's 1st to 99th percentile.
  `grey-trained.png` puts every picture on the monitor's 0 to 1. On the first display a blank metamer would show
  texture. On the monitor's scale, in the same crop, the test images' metamers have contrast 0.19 (median over 100).
- **Doug's standing rule for metamer figures** (2026-09-27): *"For metamers, you need to show full field of view and
  full stimulus, it's okay that we see the square and you need to preserve aspect ratio"*. `grey-trained.png` shows
  only the crop. Outside the box a metamer stays near its start, the images' mean grey (0.45), not the screen's 0.50.
- **Only 315 of the 548 neurons** are among the pair twin's 931, so version B's two rows share 57% of their neurons.
- **The adopted twin's checkpoints are here:** `spontaneity-and-emptiness/artifacts/33977-suite2p/seeds/`, five seeds.
  Running them needs the box's GPU. The box was offline earlier on 2026-12-03 (chapter 7).

*Rules out:* sending the composite as it stands without saying that its metamers come from two twins, two neuron sets
and two displays.

*Does not rule out:* any version. Each needs at most minutes on the box.

*Leads to:* the four questions I put to him (entry 2).

### 2. His answers, the grant's figures, and the report started (2026-12-03 and 2026-12-04)

*Asked:* four questions on 2026-12-03: one twin for every metamer, the blank examples, which LDA plot, legend or
slide text. His answers, verbatim:

- *"No use the pre- post- twin for metamers and the pre- + spontaneous + spontaneous. Use the twin used in each
  version of the analysis. You can even use existing photos! Look at the feature-space-lda.pdf. I want captions for
  the two slides I will share, plus what Erin asks for. Your goal is to find. Erin already saw these things. We have 6
  standard metamers for examples I like that we have been using"*
- *"I have six examples I have been using. You are not up to date if you haven't found them"*
- *"In the feature-spaces-lda.pdf. We are going to caption (if not slightly adapt) two of those plots, and we are going
  to make am erins-grant report (make the folder and just make a figures.pdf to get started"*
- Paper legend.

Then, with three of the grant's figures pasted:

- *"Here is a figure that we are replacing"*: Figure 2, MEIs of six cells before and after DOI, and their power
  spectrum.
- *"Here is a figure that we should do with almost the same words but with our metamers, preferably with before DOI
  and after"*: Figure 4, *"Sample metamer reconstructions vs. the associated presented images (reproduced from Cobos
  et al. 2022)"*.
- *"Here is one that we are likely replacing with a subspace picture that has reference images on it"*: Figure 5,
  reconstructions of spontaneous activity at six time points and the re-evocation correlations.

*What I got wrong.* I read the request as a new composite to make like for like. I recommended running the adopted
twin on the test images and making new examples on David's box. He had asked me to find what exists: each part is a
result of its own analysis, shown with that analysis's twin, and Erin has seen them. Doing Science says so now.

*Done.* `src/reports/erins-grant/`: a cover, `report/figures.py`, `artifacts/figures/metamers-before-and-after-doi.png`,
`artifacts/figures.tex` and `figures.pdf` (Tectonic, four pages). Figure 1 is the grant's Figure 4 with ours:

- the seven standard images, a row each: the presented image, its metamer before DOI, and its metamer after DOI;
- both metamers by the pair's pre-DOI twin, from the pipeline's stored stacks;
- drawn by the functions behind demonstrated.png (`metamers._loaded`, the metamer-recipes `_show`).

Figures 2 to 4 are feature-spaces-lda pages 7, 4 and 11, read where they were written. The legends take the corrections
of a three-reader check of the first drafts:

- what is ranked and how;
- 931 neurons named with their FEV rule;
- the re-evocation correlations;
- the scale of post-DOI activity;
- each held-out placement said exactly;
- the samples beyond the drawn range (40 of 10,811, counted by the figure's own limit rule after its medians were
  checked against the record).

Every page was looked at rendered.

*Seen.* His "six" is the CaImAn and Suite2P slide's seven: he called them *"the six images we used in the caiman and
suite2p report"* on 2026-12-02, and the compositions work took the seven. The six cells of the grant's Figure 2 and the
six time points of its Figure 5 are other sixes. His second slide is my reading (page 11, which carries the MEIs, as the
grant's Figure 2 did).

*Leads to:* his reading of `figures.pdf`; then, at his word, the subspace picture with reference images for the
grant's Figure 5.

### 3. The grant's form, and what was on the screen beside each cluster (2026-12-04)

*Asked:* *"Good start. But I gave you figure sizes from the grant and caption sizes. You need to format these like
that"*; *"You also want to show example images for the subspaces. Put the blank screen by blue, put a few example
images by black and maybe a subtle question mark by red to emphasize"*; *"You want to make the images evocative in the
cluster but you alos don't want it tacky"*.

*Read:*

- **The grant's form**, measured on the three pasted figures at about 105 pixels an inch (from the captions' type):
  - narrow figures 2.75 in, the wide one 4.9 in;
  - figure type 5 to 7 pt;
  - captions as wide as the figure, in a sans-serif of about 10 pt: "Figure N – title." in bold, then panels in italic
    brackets.
- **"The subspaces"** as the LDA scatter's clusters. They are the only clusters coloured blue, black and red. The
  subspace analysis's figures are curves.

*Done.*

- **`similar_pairs.two_dimensional` gained `pictures`** (`_pictures`): tiles in a row in data coordinates, each edged
  by a hairline of its cluster's colour, or one pale character. There are no arrows, frames or shadows. Without it,
  the analysis figure and the deck's page-4 figure come out byte for byte as committed.
- **The report draws Figure 4 and Figure 5 [top] at the grant's widths** and places Figure 5 [bottom] and Figure 2
  as the deck draws them, scaled to the wide width. Their type then falls to the grant's 5 to 6 pt.
- **The pictures:**
  - the middle grey screen above the blue cluster;
  - the mountain, the lemur's eye and the white dog under the black cluster;
  - a question mark at 40 pt and alpha 0.5, left of the red cluster and clear of the zero line.
- **Looked at, and changed:**
  - the first row of images ran into the blue cluster's label;
  - the first question mark sat on the dashed zero line;
  - Figure 5's top was white over the scatter's off-white;
  - a white seam split Figure 5's two panels.

*Leads to:* his reading; Doing Science has the lesson on form.

### 4. Each figure its own, the metamer figure cut down, and pictures that stand for dots (2026-12-04)

*Asked*, in order:

1. *"You want the top figure last please. That is the one erin might not want"*.
2. *"You can have something a little bigger ... it can't be much larger"*.
3. *"These images should be clusered around the top right of tje image evoked cluster. Maybe move the label. You want
   more images there to show what it means. That question mark is so sad. It would go in an image..."*.
4. *"like each image replaced with a grey screen? So that there are like 4-4 image squares near each cluster"*.
5. *"Who do you think this is one figure? Jake asked for the one you found. Use that one"*; *"Don't change that
   figure"*.
6. *"The only figure to make smaller is maybe the metmer figure. CHoose the best ones (deffinitely the lemur), did Jake
   ask for pre- and post- DOI? run them both through the same twin"*.
7. *"This looks like a windows logo. You aren't communicating that tjose images represent the dots. Do you want to
   draw a line? You want the images around"*.
8. Of the gold boxes: *"Those little boxes aren't serving you"*; *"Does she have those in hers?"*; *"Take out the
   moon as a row too"*.

*Answered him:* Jake asked for presented images over their metamers with no before or after. Before and after was
his own direction of 2026-12-03, and both columns are read by one twin, the pair's pre-DOI twin.

*Done.*

- **Figure 5's two panels are two figures.** The grey-screen metamers are now page 7's figure as it is, last. My
  redrawn version of it is deleted.
- **Figure 4** has four rows, chosen by the pipeline's own ranking with the moon out. It has no boxes and is set at
  2.75 in.
- **`similar_pairs._pictures` now places a picture where it is told** (`places`) and can tie it by a hairline to a
  ringed sample (`to`). `two_dimensional` gained `names_at`. Without them, both committed figures are byte for byte.
- **The pictures:**
  - four by each cluster on an arc along its free side;
  - each tied to the sample nearest the cluster's edge in the picture's direction: 1.8 of the cluster's own
    standard deviations out, then the nearest sample of those it stands for;
  - each image tied to one of its own trials. An image's ten trials spread over the whole cluster: SD 17.5 bits
    across within an image, 19.3 with the images shuffled. A tie to its median would only point at the centre.
- **Looked at, render after render:**
  1. the lines' far ends were set in page coordinates and missed after the tight crop, so both ends are now in bits;
  2. the grey squares crowded each other;
  3. the red lines met at one corner of the cluster;
  4. one red square floated at the top right, so the red name moved there and its pictures sit on the left.

*Leads to:* his reading of the four pages.

### 5. The paper's order, the open question drawn open, and pictures for the one-axis plot (2026-12-04)

*Asked*, in order:

1. *"I asked you to remove one row and you removed lots. Can you put back everything but the moon, but with now
   smaller boxes"*.
2. *"Clister the images together to that they are touching, get more of them (five? six?) and your dark grey on the
   question mark is literally biasing the answer!! Seruously? The data is close to the image data but you tell the
   reader is is the grey screen? White screen? Dotted block qiestion mark"*.
3. *"Choose images with white and black patches so that they can easily be seen as images from far away"*; *"the
   mountain is good"*; *"No the lemur is bad, the dog is good"*.
4. *"have those touch or have a timy tiny margin"*; *"So you can fit an extra in each spot"*; *"You can have the
   boxes white for the orange but keep the orange question mark"*.
5. *"2,4,3,1 sould be the order in the paper. And for the last one (what is your one) you need to find a way to put
   images on it. It needs its own solution to that problem"*.

*Done.*

- **Figure 4:** six rows, every standard image but the moon, in smaller squares (2.4 in), no boxes.
- **Figure 6:** seven pictures touching, two, three, two, by each cluster:
  - by image-evoked, test images ranked by how much large black and white area survives a 2-pixel blur, the smaller
    of the shares below 0.2 and above 0.8; the mountain and the white dog kept, four chosen by eye among the first
    sixteen, and a seventh;
  - by pre-DOI spontaneous, the grey screen;
  - by post-DOI spontaneous, white dotted blocks with an orange "?".
- **Figure 7's own solution:** on one axis a picture can stand at its own value, so each stands, on a stem, where the
  twin puts its activity (`twin_pairs._gallery`). The axis is linear in the twin's activity: the offset read from the
  4,873 training images is the same to 1e-9 bits, so a test image's value is exact.
  - The seven chosen test images sit at +98 to +106.
  - The MEIs run from -6 to +94 (5th to 95th percentiles).
  - Pictures kept in one row are nudged apart only as far as they would overlap; stacking had pushed one MEI into the
    row above.
- **The order and numbers:** 4 the metamers, 5 the figure Jake asked for, 6 the scatter, 7 the one-axis plot.

*Then:*

- **What he asked:**
  - *"You lost the circle and the lines pointing. All you had to do was squish the imahes closer and ass another. Can
    you put it back to the semicircle again"*;
  - of the question marks, *"not outlines so that it looks insubstantial"*;
  - drawn in yellow below the fifth image, *"Here in yellow"*;
  - *"give a version of the scatter figure below it that has no images"*.
- **The semicircles and lines are back** (`arc` in `_pictures`): each picture set where it just clears the last, each
  tied to a ringed sample. The images' arc carries on round the right side with nine images, each tied to its own
  trial nearest it (`tie: "nearest"`).
- **The question mark is an outline.** The first try drew it filled black: the opacity I passed replaced the empty
  fill's zero alpha. Fixed.
- **The plain plot sits under it** on its page.
- **My wrong turn**, which Doing Science already covers: asked to make the pictures touch and add one, I replaced the
  arcs and lines with blocks.

*And then* (*"Blank can't go off the edge and question makrs can't hit the top and teh circle for the cluster should
follow the shape of the dots, it can't hit the post-doi text. It's time for you to really spent time looking at this
and making the layout look flawless, the count of the images has to be good, the caption has to be there for the no
images because erin needs to copy any paste! One figure per slide. Please don't get lazy"*; *"Go back to four for
blank"*; of Figure 7, *"Remember to remove these images from thso ne"*):

- **Each arc follows its cluster's shape** (`contour` in `_pictures`). The cluster's spread is drawn on the page as
  an ellipse, and each picture's inner edge sits on it.
- **A check prints what each picture would cover** (`_collisions`): the frame's edges, any words, the other clusters'
  samples, and the other pictures. Set by it and by eye, render after render (`LAYOUT` in the report): seven images,
  four grey screens, five question blocks, all sixteen clear.
- **The images are tied** to their own trial nearest them. The grey and question blocks are tied to the sample at
  the cluster's edge in their direction.
- **One figure a page.** The plain versions of Figures 6 and 7 each have their own page and their own whole caption.

*Leads to:* his reading of the six pages.
