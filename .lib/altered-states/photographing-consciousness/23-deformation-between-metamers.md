# Deformation between metamers

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-09, the day he ruled out numbers on metamers
([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md);
[Doing Science](../doing-science/.cover.md)):

> *"I will except maybe deformation results to move between them, but they look like cartoons."*

The same day, when the first deformation pages were made and not yet looked at (commit 8aa1e9936):

> *"Put deformation on a todo list"*

2026-12-10, of measuring swirl as the rotation of a warp:

> *"Swirls seems good"*

What he asked of a deformation before, in the repository's record:

- 2026-11-29 ([Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md),
  entry 11): *"Is there some sort of deformation change that represents something like the minimum change that needs to
  be made to get from one to another?"*; and *"But I want something that can reproduce the change but expressed as a
  deformation. I would think there would always be a way of deforming one into the other, its just some would require
  noise amplification etc... but if we can find something super accepted, canonical etc... that would be good"*.
- 2026-12-04 ([Research Notes, chapter 7](../research-notes/07-texture-metamers.md), entries 16 and 17): *"We need to do
  some sort of deformation analysis, and we need to do it forwards and backwards - meaning pre-twin and post-twin used,
  and some sort of cross-product analysis of how to stretch one into the other (and the same for the full metamer to
  the other metamer). And maybe from the metamer to each of the instances - all different tests."*; and of how to show
  it, *"I would say we want difference s and histograpms and things shifted or comparisons between two computed over the
  cross-product"*.
- 2026-12-09 ([deformation.py](../../../src/analyses/digital-discriminant-twin/deformation.py), its docstring): *"We want
  to know something about the magnitude of the deformation required to relate them (an vice versa if it's not
  commutative). But also the character of the deformation. What needed to be changed? Maybe this can be characterized
  by frequency content?"*; and *"Show me deformation and use summary statistics there to generalize. And then you look
  by eye and try to find the examples that are the best exemplars"*.

My reading (mine):

- A deformation splits the change between two photographs of one image into **what bends and what is new**. The warp,
  an arrow at every pixel, says where the picture's structure moved and how. What it leaves, the target less the warped
  picture, is what no bending makes.
- [Chapter 7](07-what-the-distortion-is.md) reads what kind of structure DOI changes in a single trial's metamer, and
  not where: its statistics average over the window. A warp says where.
- It is his one exception. A deformation compares two metamers, which his rule of 2026-12-09 never allows as a finding,
  and he excepted it with a "maybe". So every number here keeps its known ends beside it, and his reading of a picture
  stands over mine.

My extension, offered 2026-12-10 (mine): swirl as a warp. Register each single-trial metamer onto its image's before-DOI
metamers with TV-L1 optical flow (Zach, Pock & Bischof 2007), and read the displacement field's rotation, its curl, as
swirl. Known ends first: a rotated image must read as pure rotation, a shift as none.

I stopped before building when he asked for the statistics to be named. They are named under
[The statistics, named](#the-statistics-named).

## Where it stands

**Status:** to do

On 2026-12-09 the deformation was computed between each test image's averaged metamers before DOI and after, for the
separate twins and the ten DOI twins on the stored data: eleven pages and their numbers. He has not looked at them yet.
I looked for this chapter; what I see is under Results, marked mine. Nothing is computed on the microscope's twin or on
single trials, where DOI's change shows. The swirl reading is offered, not built.

On 2026-12-14 Doug made it the measure of [metamer-correction](../../../src/analyses/metamer-correction/.cover.md)
(chapter 26): a lens's drawing stretched onto its photo, beside the metamer's own stretch, as the dataset grows.

## The account

### Before it

- 2026-11-29: the reading of the methods ([Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md),
  entries 12 and 13). Two meanings of deform: a warp that moves grey and never changes it, which leaves a leftover
  (optical flow, diffeomorphic registration); and grey moved as an amount, which reproduces the change exactly once the
  two totals are equal (optimal transport). The search of that day found no paper that compares two images made from
  activity by a deformation, with its own caution: a search that finds none does not show there is none. So this use
  is labelled new wherever it is shown.
- 2026-12-04: a first run, in the session's scratch and cut off, warped each recording's mean metamer onto its own
  single-trial metamers, the pre-DOI twin's, and drew strips. He set the form aside: *"Maybe this is meaningful but
  that graph will never show it"* (entry 17). The plan that replaced it, written before running, is entry 17's: every
  ordered pair over the cross-product, drawn as superimposed histograms.

### What was computed on 2026-12-09

[deformation.py](../../../src/analyses/digital-discriminant-twin/deformation.py), commit 8aa1e9936:

- The objects: for each of the 100 test images shown in both recordings, a twin's metamer of the averaged activity
  before DOI and after, both read at DOI- (the separate twins: both by the pre twin). Each is cut to the window its
  twin's cells read and set to mean 0 and standard deviation 1 there, so the stretch reads form, not contrast.
- The stretch: TV-L1 optical flow, scikit-image 0.26.0's `optical_flow_tvl1` at its defaults. In a pair the second
  picture is the reference, and the first is warped onto it.
- Per pair: how far (the arrows' mean length, in window pixels); what it leaves (the leftover's energy over the
  target's), beside the plain difference with no warp; the field's least-squares affine part (its shift, zoom and
  rotation, and the share of the field's energy it carries); the field's radial amplitude spectrum through the Hann
  window (`radial_power`, [measures.py](../../../src/pipelines/mei/measures.py)).
- The sets, each image's pairs: before onto after; after onto before; the two halves of one recording's repeats, every
  other repeat in the order shown ([preview.py](../../../src/analyses/digital-discriminant-twin/preview.py) `--halves`),
  where they were made; each image's before-DOI metamer onto the next image's.
- Drawn as superimposed histograms, each of area 1 on one height scale (his form, 2026-12-04; Doing Science).

The fields are kept pair by pair
([the deformation folder](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/deformation/)), so a
new statistic of a field needs no new registration.

### The statistics, named

Everything below is read from the field of arrows:

```
u(x, y), v(x, y)    the arrow at pixel (x, y): its part across the picture (columns) and down it (rows), in pixels
```

1. How far: the arrows' mean length (deformation.py).
2. What it leaves, and the plain difference (deformation.py). Exact: for two pictures each set to mean 0 and standard
   deviation 1 on the same pixels, the plain difference is 2(1 − r), r their pixel correlation. The leftover is nearly
   the same quantity, taken after the warp. Both are **a correlation by another name**, which his rule of 2026-12-09
   never allows as a finding. Whether the leftover belongs to the deformation he excepted is his to say; until then it
   is looked at as a picture, never read as a number (mine).
3. The plain parts: the field's affine part, a shift and its first-order zoom, rotation and shear. The first-order three
   are named div, curl and def in the study of visual flow (Koenderink & van Doorn 1975, as best known; To fetch).
   deformation.py keeps the shift, the zoom (the affine part's divergence), the rotation (its curl) and the affine
   share. The shear is not kept yet.
4. Swirl, the local curl (mine; his *"Swirls seems good"*):

   ```
   ω(x, y)  =  ∂v/∂x − ∂u/∂y      how much the field turns at that pixel, by finite differences
                                   a rotation by an angle θ: ω = ±2 sin θ at every pixel; a shift: ω = 0
                                   the sign is the sense of turning
   ```

   Read three ways: as a map on the picture (where it turns); its root mean square over the window (how much, both
   senses counted); its largest value and its place (a swirl's centre).

   Exact, by Stokes' theorem: ω's mean over a region is the circulation around the region's edge over its area, so a
   swirl that dies out before the window's edge has a mean ω near zero. deformation.py's rotation is one number for the
   whole window, fitted by least squares, and opposite turnings offset each other in it. So swirl is read from the
   local ω.
5. Spreading, local: the divergence ∂u/∂x + ∂v/∂y, and the Jacobian determinant of the warp, the area each small patch
   is given. Statistics on a deformation's own parameters are deformation-based morphometry (Ashburner et al. 1998,
   named in Research Notes, chapter 5).
6. The field's three parts: the Helmholtz–Hodge decomposition into a part with no curl (spreading), a part with no
   divergence (turning) and a harmonic part, with each part's share of the field's energy (Bhatia et al. 2013, a
   survey; named). No installed package has it. Written here it would be ours, and its treatment of the window's edge
   is a choice to justify on the page.
7. Swirl centres: where the field vanishes and its local Jacobian has complex eigenvalues, a centre or a spiral, the
   critical points of a vector field. Named for this, unread: Townsend & Gong 2018, on spirals in recorded brain
   activity.
8. Its frequency content: the field's radial amplitude spectrum, slow warp at the low rings and local wobble at the
   high ones (deformation.py; his *"Maybe this can be characterized by frequency content?"*).

### The variants, to build and score

Every variant is built and scored beside the others; none replaces another.

#### The pairs

1. Averaged metamers, before onto after and back (his *"the full metamer to the other metamer"*, 2026-12-04): done on
   the stored twins. On the microscope's twin the 100 images' averaged metamers and their halves are made first.
2. Single trials over the cross-product (his, 2026-12-04; the plan of Research Notes, chapter 7, entry 17): every
   ordered pair of one image's single-trial metamers, before with before, after with after, before onto after, after
   onto before. On the microscope's twin nothing new is made: the 992 and 971 single-trial metamers are kept
   ([instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)).
   Counted from its image labels: 36,602 ordered pairs, 8,856 before with before, 8,480 after with after, 19,266
   across in both directions.
3. Each trial onto its image's metamer (his *"from the metamer to each of the instances"*, 2026-12-04; my offer of
   2026-12-10): each single trial's metamer onto the metamer of its image's before-DOI trials averaged. A before trial
   is left out of its own image's template (mine), so no trial is registered onto a picture made with it.
4. Halves matched (mine): half 0 before onto half 0 after, beside half 0 onto half 1 within each recording, so both
   sides compare metamers made from as many trials. On the stored twins with halves nothing new is made.
5. One trial through two readers, the only real pairing (Research Notes, chapter 7, entry 16; his *"pre-twin and
   post-twin used"*): the DOI twin at DOI- and at DOI+, or the separate pre and post twins. It waits on his ruling
   (*"can you please not use this control"*, 2026-12-10).
6. One trial through two lenses (mine): the same trial's metamer by two twins, such as the floor-subtracted twin and
   the stored one, one map or none. Its warp is the lens's, a measure of the microscope, not of DOI.
7. Texture metamers (his, 2026-12-04: *"FOr the texture metamers, I would thing fourier and waveklet or more specific
   texture variants would be more valuabel"*): with no layout to warp, their deformation is a zoom, a rotation or a
   redistribution of the spectrum (Research Notes, chapter 7, entry 16), read by Fourier–Mellin (Reddy & Chatterji
   1996, named) and the pyramid's energies.

#### The instrument

1. TV-L1 at scikit-image's defaults: done.
2. TV-L1 with its attachment swept (mine). The attachment, λ = 15 by default, trades the warp against the leftover. In
   scikit-image's solver, multiplying both pictures' grey by a factor is the same as multiplying the attachment by it
   (exact, from `_tvl1`'s arithmetic). So setting each metamer to standard deviation 1 is itself a choice of
   attachment. Each value is scored on the known ends, and the one shown is justified where its photograph is shown
   (his rule of 2026-11-03, [chapter 1](01-the-microscope.md)).
3. The window upsampled twice before registration, so the solver's pyramid gets a second level (ours; why, under What
   could break it).
4. Iterative Lucas-Kanade, scikit-image's `optical_flow_ilk` (Le Besnerais & Champagnat 2005; Plyer, Le Besnerais &
   Champagnat 2016, per its docstring): a second instrument. What both read is the metamers'; what one reads is its
   method's.
5. The plain parts alone, with no dense field: the shift by phase correlation (scikit-image's `phase_cross_correlation`;
   Guizar-Sicairos, Thurman & Fienup 2008, per its docstring); rotation and zoom by log-polar phase correlation
   (Fourier–Mellin).
6. Suite2P's own registration, the lab's toolchain, installed (0.14.4). Its documentation in the library records rigid
   shifts and per-block non-rigid shifts by phase correlation, and a metric of our kind: "registration shifts between
   top and bottom PC averages, quantifying residual motion"
   ([its outputs](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-outputs.md)). At
   its default block, 128 × 128 pixels (`default_ops`), a 20 × 34 window is one block (exact,
   `nonrigid.calculate_nblocks`), so it reads one rigid shift. Smaller blocks would be ours.
7. A smooth invertible warp (SyN; Avants et al. 2008), and an inverse-consistent one whose two directions agree by
   construction (Christensen & Johnson 2001). Neither ANTsPy nor DIPY is in the root .venv; installing waits on his
   word.
8. Optimal transport: the meaning of deform that reproduces the change exactly once the two totals are made equal
   (Research Notes, chapter 5, entry 12). POT is not in the root .venv either.

#### How it is read

1. Superimposed histograms over the cross-product, each of area 1 on one height scale: the pairs within each recording
   beside the pairs across (his, 2026-12-04; [Doing Science](../doing-science/.cover.md)). The guess written before
   running (entry 17): if DOI only adds trial-to-trial wobble, after with after sits right of before with before and
   the across pairs fall between them; if DOI changes the form, the across pairs sit right of both.
2. By eye (his, 2026-12-09): exemplars chosen by the statistics, each with its place in its population (Doing Science's
   rule for examples), drawn as the two metamers, the warped one, the leftover, the arrows, and ω laid on the picture.
3. A number for the across pairs' shift against the within pairs, its p from shuffling the recording within each image
   (entry 17's plan; the energy-distance form of Székely & Rizzo, named). Only if he rules that a deformation number
   may be a finding.
4. Mine: the field's statistics as features, read by the imaginary-representation report's LDA in bits, held out, each
   image taken out, as [chapter 7](07-what-the-distortion-is.md) reads texture statistics. Only at his word: a pair's
   statistics are not a feature of one metamer.

#### The twins

The microscope's twin first ([chapter 1](01-the-microscope.md): his DOI neuron, no map, FEV 0.15, the floor-subtracted
data, 1,074 cells). Then the sweep's nine on the floor-subtracted data ([chapter 5](05-the-lens-settings-the-sweep.md)).
Then the separate twins and the ten stored twins, whose averaged pairs exist.

### Where it runs, and its size

Everything that registers or synthesizes runs on David's box by the run protocol
([box.sh](../../../src/.lib/the-skillset/01-als-remote--box.sh), status first); pages from kept files are drawn here.
Nothing runs on the lab's computers. One script in the analysis imports what exists and edits none of the pipelines'
code:

- [deformation.py](../../../src/analyses/digital-discriminant-twin/deformation.py): `stretch`, `spectrum`, `measure`,
  `draw`;
- [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py) `--all` and `--halves`: each test image's
  averaged metamers and their halves, for any twin it builds;
- [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py): the single trials, made, and
  `--scrambled` with `--all` for the no-image end;
- scikit-image 0.26.0: `optical_flow_tvl1`, `optical_flow_ilk`, `phase_cross_correlation`, `transform.swirl`,
  `transform.rotate`, `warp`; the pipelines' `radial_power` and `hann`
  ([measures.py](../../../src/pipelines/mei/measures.py)).

| part | size |
|---|---|
| ω, the shear and the local parts of the 12-09 pairs, from the kept fields | seconds |
| the known ends, every synthetic warp at the window's size | seconds to a minute |
| the single-trial cross-product on the microscope's twin, one setting | 36,602 calls; 0.037 s a call, measured here on a random 20 × 34 picture on one thread: about 22 minutes on one thread, a few on the box's cores (my estimate) |
| each further attachment, or iLK | the same again |
| the 100 images' averaged metamers and halves, on the microscope's twin (preview.py makes its four readings) | 1,200 metamers, about 15 minutes on the box |
| the left-out templates of variant 3 | 1,092 metamers, about 13 minutes |
| every trial scrambled across the cells, all 100 images (the no-image end) | 1,963 metamers, about 24 minutes |

The metamer times are scaled from
[run-20261210-0004](../../../runs/run-20261210-0004-hallucination-hunt/log.txt): 992 single-trial metamers in 12.2
minutes on the box.

Halts: the known ends, one page; the cross-product on the microscope's twin, one page of histograms and one of
exemplars, shown to him. Each stops there.

### Sources

Read for this chapter, in the library and the repository:

- deformation.py, its eleven pages and summary.json; commit 8aa1e9936.
- Research Notes: chapter 10 (2026-12-08 to 12-10, and Where it stands); chapter 7 (entries 16 and 17); chapter 5
  (entries 11 to 14, and its Where it stands).
- Doing Science, the cover; this book's chapters 1, 6, 7, 11, 13 and 15.
- scikit-image 0.26.0 in the root .venv, source and docstrings: `optical_flow_tvl1` and its solver, the pyramid
  (`_coarse_to_fine`, `_get_pyramid`), `optical_flow_ilk`'s references, `transform.swirl` and its mapping,
  `phase_cross_correlation`'s references.
- Suite2P 0.14.4 in the root .venv: `registration.nonrigid.calculate_nblocks`, `default_ops`; its documentation in the
  library, the outputs page.
- [Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md),
  the library's book: abstract, methods, results.
- [Lurz et al. 2021](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/.cover.md), the library's
  book: abstract, methods.
- [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md), the
  library's book: abstract, methods.
- preview.py (`--all`, `--halves`), instantaneous.py's docstring (its flags and sizes), measures.py (`radial_power`,
  `hann`), the contents of instantaneous.npz, the log of run-20261210-0004.

#### To fetch, at Doug's word

Not in the library, unread. Authors, year and title as best known; each is only named here, with what it would be
fetched for.

- Zach, Pock & Bischof 2007, "A duality based approach for realtime TV-L1 optical flow", Pattern Recognition (DAGM
  2007), Lecture Notes in Computer Science 4713: the method deformation.py runs, cited in scikit-image's docstring.
- Wedel, Pock, Zach, Bischof & Cremers 2009, "An improved algorithm for TV-L1 optical flow"; Sánchez Pérez,
  Meinhardt-Llopis & Facciolo 2013, "TV-L1 optical flow estimation", Image Processing On Line: its refinement and its
  full description, cited there too.
- Le Besnerais & Champagnat 2005, "Dense optical flow by iterative local window registration", ICIP; Plyer, Le
  Besnerais & Champagnat 2016, "Massively parallel Lucas Kanade optical flow for real-time video processing
  applications", Journal of Real-Time Image Processing: iLK's sources, cited in its docstring.
- Guizar-Sicairos, Thurman & Fienup 2008, "Efficient subpixel image registration algorithms", Optics Letters: phase
  correlation, cited in its docstring.
- Reddy & Chatterji 1996, "An FFT-based technique for translation, rotation, and scale-invariant image registration",
  IEEE Transactions on Image Processing: rotation and zoom by log-polar phase correlation (named in Research Notes,
  chapter 7).
- Koenderink & van Doorn 1975, "Invariant properties of the motion parallax field due to the movement of rigid bodies
  relative to an observer", Optica Acta: for the names div, curl and def.
- Bhatia, Norgard, Pascucci & Bremer 2013, "The Helmholtz-Hodge decomposition - a survey", IEEE Transactions on
  Visualization and Computer Graphics: for the field's three parts.
- Townsend & Gong 2018, "Detection and analysis of spatiotemporal patterns in brain activity", PLoS Computational
  Biology: for swirl centres in recorded activity.
- Ashburner, Hutton, Frackowiak, Johnsrude, Price & Friston 1998, "Identifying global anatomical differences:
  deformation-based morphometry", Human Brain Mapping (named in Research Notes, chapter 5).
- Christensen & Johnson 2001, "Consistent image registration", IEEE Transactions on Medical Imaging (named in Research
  Notes, chapter 7).
- Avants, Epstein, Grossman & Gee 2008, "Symmetric diffeomorphic image registration with cross-correlation", Medical
  Image Analysis (named in Research Notes, chapters 5 and 7).
- Peyré & Cuturi 2019, "Computational optimal transport", Foundations and Trends in Machine Learning (named in Research
  Notes, chapter 5).
- Székely & Rizzo 2013, "Energy statistics: a class of statistics based on distances", Journal of Statistical Planning
  and Inference: for entry 17's shift number (named there).
- Kass & Witkin 1987, "Analyzing oriented patterns", Computer Vision, Graphics, and Image Processing: for a swirl of one
  metamer on its own (Next).
- The cortical models of geometric hallucination (Ermentrout & Cowan 1979; Bressloff et al. 2001) are in
  [chapter 11](11-the-test-chart.md)'s list.

## Potential, and what could break it

### What it could add

- Where. Chapter 7 reads what kind of structure DOI changes; a field says where in the picture it changes. His *"What
  needed to be changed?"* (2026-12-09) gets the bending needed, and a leftover to look at for what is new.
- Bends and turns. What I saw by eye after DOI has both: stripes that run on past the beetle and curl into loops, a
  band that folds round in a curve ([chapter 7](07-what-the-distortion-is.md), my words there). A run-on is a stretch
  along the stripe, a loop a turn (mine). The lattices of dots are new structure, for the leftover.
- Swirl as a quantity. The curl of a flow field is a published quantity, with known ends that can be set exactly, for
  his *"Ripples, swirls and lattices are great"* (2026-12-10). Spirals are among the forms the cortical models of
  geometric hallucination derive ([chapter 11](11-the-test-chart.md) names them; unread).
- In the cells' terms (mine). The literal reader reads each cell at one learned place: Lurz et al.'s Gaussian readout
  reads the core's features "at a single spatial location" (the library's note), and Cobos et al.'s readout "learns the
  position of each cell's receptive field in the monitor". Activity arranged as if cells looked from displaced places
  would be drawn displaced, and the field would show where.
  - [Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md)
    found mouse V1's widefield retinotopic map unchanged after DOI (Kruskal-Wallis, p 0.999), and units'
    spike-triggered averages as alike before and after as with saline (two-sample t, p 0.348; 28 units with saline,
    41 with DOI). The library's note reads both as failed rejections, not equivalence.
  - So a large uniform warp is not expected. A local one that changes from trial to trial is not addressed by their
    averages.
- The microscope's resolution (mine). The halves' stretch is how far two photographs of one image differ by bending
  alone; a different picture's is the far end. The gap between them is a twin's resolution in pixels, comparable twin
  by twin. Doug, 2026-12-10: *"We need a simple way express that it is better in different dimensions"*
  ([chapter 13](13-mistakability-maps.md)).

### What could break it

#### Confounds

- Time. DOI and time are confounded by design: one image recording on each side of the injection, started 3 hours 8
  minutes apart ([chapter 15](15-time-and-doi.md)). Every pair across the recordings carries the hours.
- The light and the level. The light falls ×0.82 from the image recording before DOI to the one after; across
  recordings the levels also carry the lab's rescale and are not read (chapter 15). With one map over both recordings,
  "validation includes the level change between the states" (Research Notes, chapter 10), and on the stored data the
  after-DOI activity read at DOI- draws a pale field. Setting each metamer to standard deviation 1 takes the contrast
  out, not whatever form a lower level makes the twin draw.
- Gain and reliability. In mouse V1, DOI "leads to a net reduction in visual response amplitude" (Michaiel et al.
  2019, abstract). On the 931 matched cells as stored, after DOI over before: the image-driven variance ×0.64, the
  trial-to-trial variance ×0.70, the mean ×0.83; the lab's oracle per cell, a median 0.460 before and 0.428 after
  (Research Notes, chapter 10). The literal reads level as meaning ([chapter 13](13-mistakability-maps.md)), so a gain
  can bend what it draws. Noisier trials make metamers that differ more among themselves; after with after is the
  reference for that.

#### How the instrument could fail

- No pyramid on the window. scikit-image adds a coarser level only while the picture's smaller side exceeds 32 pixels
  (exact, `_get_pyramid`); checked here on a 20 × 34 and a 22 × 37 array, one level each. The cells' windows are 20 to
  22 rows by 34 to 37 columns, so TV-L1 ran with no coarse-to-fine step. A displacement beyond its linearization's
  reach can be missed or misplaced, and the 12-09 medians, 1.5 to 3.6 pixels, are in the range the known ends must
  check.
- The attachment, set by the grey scale (The instrument, 2).
- The two directions differ. TV-L1 finds the field in the reference's frame. On the 12-09 page of the DOI neuron twin
  with maps together: 2.72 pixels before onto after, 3.57 after onto before, longer than a different picture's 3.12,
  with the largest plain part (0.36) and contraction (zoom −0.16) of any set. He asked for both: *"an vice versa if
  it's not commutative"*.
- A warp only moves grey. New strokes land in the leftover, or the warp bends noise to fake them, so the warp and the
  leftover are looked at together.
- Along a stripe the data say nothing. Only the part of an arrow across the picture's gradient enters the solver's data
  term (exact, from `_tvl1`), so how far a stripe runs on is set by the smoothing, not by the picture.
- Cartoons, his word. Metamers are smooth; where a picture is flat the data say nothing either, and the smoothing fills
  the field in (mine).
- The window's edge. The warp repeats the edge pixels (`mode="edge"`), and ω's finite differences are one-sided there.
- A bias already in the numbers (mine). The affine zoom's median is below zero in every set on every 12-09 page, the
  halves and the different pictures included (−0.02 to −0.16). Nothing in two halves should contract, so I count it
  the instrument's until its known ends say otherwise.
- Pairs share trials. One trial enters many pairs, so pairs are not independent; a shuffle moves recordings within an
  image, never single pairs (entry 17).

### The known ends and controls

Run first, at the window's size, on before-DOI metamers, so each end has the metamers' own texture. Each warp is made
on the whole frame and then cut to the window, so no corner comes in empty (mine).

| made | must read |
|---|---|
| the picture onto itself | no arrow, nothing left |
| a shift | its shift; ω = 0; no divergence |
| a rotation by θ | ω = ±2 sin θ at every pixel; divergence 2(cos θ − 1), near zero |
| a zoom by s | ω = 0; divergence 2(s − 1) one way, 2(1/s − 1) the other |
| scikit-image's `swirl` at several strengths | ω peaked at its centre, changing sign in a ring further out |

The swirl's mapping (`_swirl_mapping`; its docstring names no source) turns each point by strength × e^(−ρ/r′), ρ its
distance from the centre and r′ = radius × ln 2 / 5. To first order in the turn, its ω is
±strength × e^(−ρ/r′) × (2 − ρ/r′): one sense inside ρ = 2r′, the other beyond (ours, from the mapping).

The data's ends:

- the halves (only the trials differ), and a different picture (nothing shared);
- the pairs within each recording;
- each trial's values scrambled across the cells, chapter 6's check (no image);
- time alone: within the recording before DOI, each pair's stretch against the minutes between its two trials.

The whole chain (mine): [chapter 11](11-the-test-chart.md)'s planted swirl. A swirl planted in the activity should come
back as ω; planted stripes should not.

The twins: the twin without DOI and the twins with DOI's label shuffled; another twin before any pattern is a result
(Doing Science's third check).

## Results

None yet on the microscope's twin, and none on single trials.

What exists is the 12-09 computation on the stored twins' averaged metamers. These are comparisons of two metamers,
numbers only under his "maybe", each beside its known ends. He has not looked at them. I looked for this chapter; what I
see is mine, his to read.

The arrows' median length, in window pixels:

```
                                    before    after     halves,   halves,   a different
                                    onto      onto      before    after     picture
                                    after     before    DOI       DOI
pre twin, the separate twins         1.83      1.81       -         -         3.17
no DOI · maps separate               1.71      1.72      1.68      1.88       2.93
DOI neuron · maps separate           1.70      1.76      1.71      1.93       3.00
no DOI · maps together               2.53      2.59      1.54      1.74       2.61
DOI neuron · maps together           2.72      3.57      1.73      1.71       3.12
```

Measured on each of the 100 test images' averaged metamers before DOI and after, both read at DOI- (the separate twins:
by the pre twin), each set to mean 0 and standard deviation 1 in its twin's window; TV-L1 at scikit-image's defaults; the
stored 33977 Suite2P data, before the floor was subtracted. Each half is every other repeat. All eleven twins:
[summary.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/deformation/summary.json).

What I see (mine):

- The far end against the near end, on the four pages with halves: a different picture needs 2.61 to 3.12 pixels, two
  halves of one image 1.54 to 1.93. On all eleven pages a different picture needs more than before onto after.
- With maps separate, before onto after needs 1.67 to 1.76 pixels in all five twins, both directions; in the two with
  halves, the halves need 1.68 to 1.93. Research Notes, chapter 10 records the same by eye: "on each recording's own
  map the five twins draw the same before-DOI and after-DOI pictures".
- With maps together, before onto after sits near a different picture (2.52 to 2.76 pixels against 2.59 to 3.12), in the
  twin without DOI and in the twins with DOI's label shuffled too. One map keeps each recording's level, which carries
  the light and the lab's rescale. I do not read it as DOI's.
- The plain parts carry a median 12% to 36% of a field's energy. The median rotation is near zero in every set (−0.04
  to +0.01, the affine part's curl). The median zoom is below zero in every set: the bias under What could break it.
- In the spectra: for the separate twins and with maps separate, the before-and-after field lies under a different
  picture's at every ring, on the halves' where they were made. With maps together it lies near a different
  picture's, and in the two twins given DOI as an input after onto before is above it at the lowest rings.
- Each page's second panel, what it leaves, is a correlation by another name (The statistics, named, 2), so I do not
  read it.

The pages, one a twin ("colour": DOI given as a colour channel; "shuffled": its label shuffled):

- [the separate twins](../../../src/analyses/digital-discriminant-twin/deformation-separate-twins.png)
- maps together: [DOI neuron](../../../src/analyses/digital-discriminant-twin/deformation-maps-together-doi-neuron.png),
  [DOI colour](../../../src/analyses/digital-discriminant-twin/deformation-color.png),
  [DOI neuron, shuffled](../../../src/analyses/digital-discriminant-twin/deformation-shuffled.png),
  [DOI colour, shuffled](../../../src/analyses/digital-discriminant-twin/deformation-color-shuffled.png),
  [no DOI](../../../src/analyses/digital-discriminant-twin/deformation-no-doi.png)
- maps separate: [DOI neuron](../../../src/analyses/digital-discriminant-twin/deformation-own-maps.png),
  [DOI colour](../../../src/analyses/digital-discriminant-twin/deformation-own-maps-color.png),
  [DOI neuron, shuffled](../../../src/analyses/digital-discriminant-twin/deformation-own-maps-shuffled.png),
  [DOI colour, shuffled](../../../src/analyses/digital-discriminant-twin/deformation-own-maps-color-shuffled.png),
  [no DOI](../../../src/analyses/digital-discriminant-twin/deformation-own-maps-no-doi.png)

Each pair's numbers and field:
[the deformation folder](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/deformation/).

## What it rules out, and what it does not

It rules out, so far:

- An instrument blind to the far end: at TV-L1's defaults, on the four 12-09 pages with halves, a different picture
  needs longer arrows (2.61 to 3.12 pixels) than two halves of one image (1.54 to 1.93).
- On the stored twins with maps separate, a bending of the averaged metamers after DOI beyond the bending between two
  halves of one recording (my look, his to read). Each half has half the trials, so a smaller bending could hide under
  the halves' (variant 4 matches them).

It does not:

- reach single trials, where DOI's distortion shows ([chapter 6](06-the-shutter-single-trial-metamers.md)), or the
  microscope's twin;
- measure swirl: the 12-09 numbers keep one rotation a window;
- tell DOI from the three hours between the recordings, or, with maps together, from the level the light and the
  rescale carry;
- reach a warp beyond TV-L1's linearization on a window with no pyramid, until the known ends are run;
- reach past one animal, 33977.

## Next

1. Add ω (its map, root mean square, largest value and place), the shear and the local divergence to `stretch`, and
   read them from the kept 12-09 fields.
2. The known ends at the window's size, with the zoom's bias explained or fixed. One page.
3. Look at the 12-09 pages with him.
4. The single-trial cross-product on the microscope's twin, from its kept metamers: TV-L1 at a few attachments and iLK
   beside it, every statistic named above. One page of histograms, one of exemplars.
5. The averaged pairs and halves on the microscope's twin; the left-out templates; the scrambled trials for the
   no-image end.
6. Chapter 11's planted swirl, once its plants exist; then the other twins.

Adjacent, one line (mine): a swirl of one metamer on its own, from the orientation of its strokes (scikit-image's
`structure_tensor`; Kass & Witkin 1987, named), would need no comparison of two metamers.

Questions for him:

- May a deformation number between two metamers be a finding, or are its pages only looked at?
- Is the leftover part of the deformation you excepted?
- May we install POT, ANTsPy or DIPY in the root .venv, and fetch the papers under To fetch?
