# Mistakability maps: what the twin could mistake, around each photograph

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

> *"Also, we developed a metric somewhere (find it) that is like the degree to which the twin could mistake one image
> for another. Maybe the DOI+ and DOI- has more to do with setting what can be mistaken and less to do with a metamer
> that looks different. Maybe the representational space that is what can be mistaken (and we can drive the gradient
> to find a two dimensional space that is optimal in some sense so we can show easily mistakable variations (we'll come
> up with a better name). Every instantaneous metamer or combination I think would have its own representational map?
> Each spot represents another metamer. WE can make an interactive visualization as an HTML file, and do some
> quantitative analyses and see if we can find it"*

Later the same day:

> *"Build it for sure. We do probably want to stick with the VEI literature unless you agree that it is fundamentally
> different. But we will have to publish so let's make sure you are right. I think that visualization will be very very
> very cool. Maybe every location is a pair. In the center it's the DOI- and the DO+ metamers. And then as you move -
> and the space assigns the same misinterpretation measure to a location, maybe we can see how DOI- and DOI+ vary?
> You'll need to do lots of tests, tune your instrument and make sure it can discriminate in this way. We need to
> explore different twins (they are our microscope). I am not convinced we have our architecture yet"*

The metric he remembers is found. It is T, the mistake exponent of his note
[Interpretation as the chance of mistaking](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.pdf)
(2026-11-13, Definition 1.3), set out under The account. It began with his words of 2026-11-12: *"Two images might look
similar but the system has trouble seeing one as the meaning of the other"*; *"Chance of mistaking one for the other is
a good measure"* ([the painting's notes](../../theory/the-painting/notes.md), sections 34 and 35). He came back to it
twice:

- 2026-11-28: *"we used the native machinery there to determine how easy it would be to mistake one image for another
  in terms of the twin. This could be helpful for embedding."*
  ([Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md))
- 2026-12-07: *"We have a measure of misinterpretation right? the middle is perhaps the network having the same
  probability of misinterpretating the uncertain MEI for pre-DOI MEI and post-DOI MEI. That's clean"*
  ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md))

My reading (mine):

- A map is the neighbourhood of one photograph. Pictures are laid out on two dimensions, each spot coloured by what it
  costs the twin to read the centre's activity as that spot. Where the cost is near zero, the spot is another metamer.
- His hunch, in his note's terms: a member comes "with every picture that has its prediction" (the remark after
  Proposition 2.4). A metamer is one picture drawn from that set. DOI could change the set while the one picture drawn
  from it looks much the same. He said as much on 2026-11-12: *"The metamer isn't unique."*
- On the VEI literature, which he asked me to be sure of: I agree it is the lineage. In my reading the map is not
  fundamentally different. It is **the same construction, for the whole population**.
  - A VEI set is twenty pictures that each keep one cell's predicted response at 85% of its MEI's, pushed as far apart
    as possible ([Ding et al. 2026](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md),
    Methods, equation 4).
  - Baroni et al.'s model lays such pictures on a learned one- or two-dimensional space, each point a picture (as Ding
    et al.'s Methods describe it, p.17). For one cell, that is his map.
  - A mistakability map keeps the population's whole activity, a trial's, within a mistake cost.
    [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)'s metamer
    is its one-picture case.
  - Two things differ, and they are ours: the target is a population's activity, not one cell's peak; the equivalence
    is the twin's own mistake cost in nats, not a ratio of one cell's response.
  - Eigendistortions (Berardino et al. 2017, in plenoptic) are the local, second-order form of the same set. They come
    from another lab's line of work, which the VEI paper does not cite.
  - Where this reading could be wrong is under Potential.
- His pair, as I read it: the two metamers at the centre; at every location, one picture moved from each, both at the
  same mistake cost from their own centre; the eye compares how the two vary.

## Where it stands

**Status:** building

Part 1 is being built (2026-12-10): the mistake table on the 100 test images, T between them through the twin at DOI 0,
and where the after-DOI trials' identification mistakes land; activity and real images only. Nothing has run on the
microscope's twin, and no table of T between images is kept for any twin. The maps wait on three answers from him:
**which pair sits at the centre**, what "combination" means, and whether numbers read at a metamer may be findings.

## The account

### The metric

His note, Definition 1.3, for two pictures x and y:

```
T(x → y)  =  Σ_c [ f_c(x) log( f_c(x) / f_c(y) )  −  f_c(x)  +  f_c(y) ]
```

- f_c(x): the twin's predicted activity of cell c for picture x, in the units it was trained in. The sum runs over the
  twin's cells, 1,074 in the microscope's twin.
- T(x → y): the cost of reading x's activity as y, in nats per half-second. It is zero only when the two predictions
  are the same.
- Its picture: the twin has x's activity and is offered y as its cause. T is the loss the twin adds, its own Poisson
  loss (Lemma 1.4).
- Over many half-seconds, reading x's activity as y costs what it costs y to produce x's activity (Proposition 3.4).
- It is directed, and pixels never enter it. It is never made symmetric: *"If the notion of interpretation isn't
  symmetric then it's not a distance"* (Doug, 2026-11-12, the painting's notes, section 32).

Where it is computed now:

- [check.py](../../theory/interpretation-as-mistakes/check.py) has it as `poisson_exponent` and checks the note's
  propositions with it.
- [reinterpretation.py](../../../src/analyses/spontaneity-and-emptiness/emptiness/reinterpretation.py) computes the
  note's reinterpretation R over the 4,873 training images, not T. Its stored use is spontaneous activity read as the
  127.5 screen, on the old pre-DOI twin (548 cells).
- [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py) computes every test trial's Poisson log
  likelihood LL_j under every test image j, at DOI 0 and at DOI 1. By Lemma 1.4 that is the same exponent, its sign
  turned and a term of the trial alone added:

```
d(r ‖ f(x_j))  =  −LL_j  +  Σ_c ( r_c log r_c  −  r_c )        r: one trial's recorded activity
```

So the least cost picks the image identify.py picks. It keeps each trial's rank and bits
([twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz)), not which
image a missed trial is taken for.

### The stance

One line for each comparison the plan makes (Doug, 2026-12-08: *"A subjective thing can only appear relatively"*):

- Before DOI against after: the reader is the twin at DOI 0, the literal; only the activity varies. A difference is how
  the literal reads the activity after DOI.
- The recordings' noise at the test images: the reader is the twin at DOI 0; each recording's variability varies. A
  difference is what that variability lets the literal reading tell apart.
- The DOI- reader against the DOI+ reader: the activity is held and the reader varies. A difference shows only what
  the twin does not undo. It waits on his ruling (*"can you please not use this control"*, 2026-12-10).
- Twin against twin: the same centres, the twin varies. A difference is the microscope's.

### Part 1: the mistake table (being built)

On David's box, the microscope's twin ([chapter 1](01-the-microscope.md): his DOI neuron at 0 and 1, no map, FEV 0.15,
the floor-subtracted 33977 data, 1,074 cells, five seeds as one ensemble). It reuses `preview.twin`,
`preview.every_test_image`, `identify.candidates` and `preview.AtDoi` as identify.py does.

1. T₀ between the 100 test images, the twin at DOI 0: 100 × 100, rows "this image's activity", columns "read as".
2. Every test trial's cost against every image's prediction: 992 trials before DOI and 971 after, both read at DOI-.
3. Checks: the diagonal is zero; the least cost identifies as identify.py does, 92.5% and 74.3% exactly.

Readings:

- (a) The known end: do the before-DOI trials the twin misses land on their image's most mistakable images by T₀?
- (b) The after-DOI trials it misses: the same neighbours, or elsewhere? His "setting what can be mistaken", on the
  activity alone. Read at matched margins (mine), so that more trial-to-trial variability alone is matched before a
  change of structure is read.
- (c) Each trial's margin in nats: the best other image's cost less its own. A graded candidate for
  [chapter 8](08-holding-the-image.md), beside its others.
- (d) The level (mine): the predicted total activity of the image a trial is taken for, against its own image's. The
  twin reads a pattern's level as part of its meaning (the painting's notes, section 35).

### The map, part by part

Every part is a set of variants, built and scored side by side.

#### The centre

- The 100 test images themselves: **real images only**, so every number may be read now.
- One single-trial metamer ([chapter 6](06-the-shutter-single-trial-metamers.md)) before DOI and one after, of the same
  image, both developed by the twin at DOI-: the literal. They are kept for every test trial, 992 before DOI and 971
  after
  ([instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)).
  Which trial beside which: chapter 7's held-out axis chooses them, as exemplars.py does; or each repeat beside the
  same repeat after DOI; or every trial's map, unpaired.
- One trial developed at DOI- and at DOI+: waits on his ruling.
- "Combination": his word, not yet defined; asked under Next.

#### The two dimensions, "optimal in some sense"

1. The two least noticeable directions: the eigendistortions of smallest eigenvalue (Berardino et al. 2017, through
   plenoptic 2.1.0's `Eigendistortion`, its `exact` method). Local, second order.
2. The two most noticeable: the largest eigenvalues. The twin's sharpest reading, the contrast the eye needs.
3. A VEI-style set at one mistake cost (Ding et al. 2026, equation 4), the hinge on the cost in place of one cell's
   response ratio (ours). Twenty pictures start at the centre with noise, each held within the cost, pushed apart by
   their smallest pairwise distance in the window. The strength is Ding et al.'s choice: the largest that keeps every
   member within the cost.
   - Variants: the centre's mean and contrast in the window reset after each step, as Ding et al. reset theirs (their
     0.25 is in their pixel units and does not carry over); or nothing reset, as in Cobos's recipe.
   - Installed: nnvision's featurevis `Similarity` (`neg_euclidean`, `torch.max`) is the diversity term, and
     `gradient_ascent`, the driver `cobos_batch` runs on, takes it.
4. Baroni et al.'s map, as Ding et al. ran it (Methods, p.17): a small network maps a periodic two-dimensional latent
   and the pixel coordinates to a picture. It is trained so that every latent point stays within the cost (the cost in
   place of their activation: ours), near points alike and far points unlike. Each latent point is a spot. Not
   installed; Ding et al.'s code is not in the repository.
5. MAD (Wang & Simoncelli 2008, plenoptic's `MADCompetition`): the cost held, pixel MSE or 1 − SSIM pushed to its
   largest and smallest. The most and least different-looking pictures the twin takes equally for the centre.
6. The recordings' noise in place of the twin's Poisson law (its own section below).

In 3 to 5, the distances between pictures only drive the synthesis and are never read (the second red rule of
[Doing Science](../doing-science/.cover.md)).

#### The local form

Derived here from Definition 1.3 by Taylor's theorem; exact to second order, the same term in both directions:

```
T(x → x + δ)  =  ½ δᵀ F δ  +  O(|δ|³)          F  =  Jᵀ diag(1 / f(x)) J
```

- δ: a small change of the picture, pixel by pixel.
- J: how each cell's prediction changes with each pixel moved, one row a cell.
- F: the twin's Fisher information about the picture, under its own Poisson law. Its eigenvectors are the directions
  of picture change, from the least noticed to the most; its eigenvalues say how much.
- plenoptic's `Eigendistortion` assumes white Gaussian noise and computes F = JᵀJ of a model's output (its docstring).
  Given 2√f, its J becomes diag(1/√f) J, so it computes the twin's F exactly. The wrapper is ours.

The seam exists. [validate_twin.py](../../../src/analyses/most-exciting-image-replication/analysis/.resources/twin/validate_twin.py)
wraps an older twin, the stimulus-only pre-DOI twin on 749 cells, for plenoptic, and it passed `validate_model`
([its analysis](../../../src/analyses/most-exciting-image-replication/.cover.md)); nothing was synthesized with it.
[eigendistortion_check.py](../../../src/analyses/perceptual-twin/analysis/.resources/reverse/eigendistortion_check.py)
checks a faster basis against plenoptic's exact method, on the perceptual twin run backwards. Neither has touched the
microscope's twin.

#### The window

- The cells' window: rows 8 to 27, columns 18 to 51, 680 pixels
  ([preview.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/preview.json)),
  the rest of the picture held. Cobos et al.'s recipe leaves most pixels outside the recorded cells' field of view
  unchanged ([their Fig. S4](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/16-sup-fig-s4-noise-ceiling.md)).
- The whole 36 × 64 frame. Exact: J has 1,074 rows and 2,304 columns there, so at least 1,230 directions are
  invisible to the twin, to first order. In the window J is 1,074 × 680, so whether any direction there is invisible
  is measured, not known.

#### The colour

- T from the centre to the spot, on predicted activity; and from the spot to the centre, since T is directed.
- For a trial's map, the cost of reading the trial's own recorded activity as the spot, d(a ‖ f(spot)) (mine). Over
  the plane's pictures this is the note's interpretation of the trial (Proposition 2.2), read as an exponent: the
  twin's law of mistakes about what the trial was looking at.

#### The contour

From the twin, never a level I set:

- the cost of the centre's most mistakable other test image;
- for a trial (mine): the cost of reading the trial as the image actually shown. Every picture inside explains the
  trial at least as well as its stimulus;
- none, the colour alone.

#### The pair at each location, his

- Each centre's own plane. At a location (a direction, a cost), each centre is moved along its own direction until it
  reaches that cost. Directions are matched by order (ours).
- One shared plane, the before-DOI centre's. Both centres are moved along the same picture change until each reaches
  the cost: the same change, read around each.
- The sets of 3 and 4 at one cost, side by side.

A plane through the two metamers themselves would blend them, which his rule forbids (Doug, 2026-12-02: *"No linear
anything, no mean"*). The pair needs no blend.

### The recordings' noise

The twin's Poisson law is independent across cells.
[van Bergen & Jehee 2018](../../papers/jehee--van-bergen~~correlated-noise-is-necessary-to-decode-uncertainty-2018/.cover.md)
decode stimuli through an encoding model with correlated Gaussian noise. Their introduction: given incorrect
assumptions of independence, decoding algorithms "may fail to fully characterize the probability distribution encoded
in cortical activity, despite producing reasonable estimates of the most likely presented stimulus". What can be
mistaken is that distribution's width.

So a variant, ours in this use: only the moments Doug admits, E[r | p] = f(p) + m and Cov[r | p] = C, with the
Gaussian as the law of most entropy that has them.

```
F_rec  =  Jᵀ C_rec⁻¹ J          C_rec: one recording's trial-to-trial covariance from the test repeats, Ledoit-Wolf
```

- J from the twin at DOI 0. C before DOI and C after, each from its own recording's repeats.
- The theory notes' linear Fisher information ([discrimination semantics](../../theory/discrimination-semantics/notes.md),
  which names Averbeck, Latham & Pouget 2006 and Moreno-Bote et al. 2014).
- Its mistake cost is ½ Δᵀ C⁻¹ Δ, Δ the difference of the two pictures' predictions. It is symmetric by its Gaussian
  law, not by a choice of mine.
- Exact in plenoptic by giving it C^(−1/2) f.
- At the 100 test images it gives his pair with no metamer and no DOI+ reader (mine): one real image, and what can be
  mistaken for it under the before-DOI variability and under the after-DOI variability, both through the literal.

### What is read, and when

Allowed now, numbers on activity and on the twin at real images:

- the table, and where the trials' mistakes land (Part 1);
- the twin's resolution at the 100 test images: the Fisher spectrum, and the count of its numerically zero
  eigenvalues, in each window;
- F under the before-DOI and the after-DOI noise, at the same images.

Allowed as features (mine): each spot is a picture. Portilla & Simoncelli's statistics of each, read by the
imaginary-representation report's LDA in bits, held out, each image taken out, as
[chapter 7](07-what-the-distortion-is.md) reads metamers. Do the easily mistakable variations differ in kind after DOI?

At his word: the cost and the spectrum read at a metamer. Until then a map around a metamer is looked at, and his
reading of it stands over mine.

### Different twins

Doug, 2026-12-10: *"We need to explore different twins (they are our microscope)"*. The table and the maps at the 100
test images are made for every twin we hold: the sweep's nine on the floor data first, then the ten on the stored
data. Each gives its resolution at the same real images.

Ding et al. changed the twin's architecture among their synthesis conditions, to Willeke et al.'s Sensorium
architecture, our twin's family. They report that the VEIs stayed specific to their neurons, with comparable diversity
(p.5). The library's [note on the paper](../the-literature/06-bipartite-invariance-tolias-2026.md) records that a
neuron's diversity correlated across architectures at only r 0.18 and 0.08 (Extended Data Fig. 4c). So across twins,
shapes are compared by eye; sizes only within a twin.

### The HTML

Self-contained, made here from the stored files in seconds, nothing computed:

- the directed table: a row click shows the image, its most mistakable images with their cost, and what its own trials
  were taken for before DOI and after;
- the map: a centre and a plane chosen; on hover, each spot's picture in the window on one grey axis, with its cost
  both ways; the contour;
- the pair view;
- the spectra.

The page draws a plane's pictures from the centre and its two directions, so the file stays small; each spot's exact
cost is computed on the box. It opens on the literal reader only; a DOI+ toggle waits on his ruling.

### Where it runs, and its size

Everything heavy runs on David's box by the run protocol
([box.sh](../../../src/.lib/the-skillset/01-als-remote--box.sh), status first); nothing on the lab's computers. One
script in the analysis, its name his to choose, imports the pipelines' code and edits none of it. Its pages and the
HTML go in their own folder there, beside `identify/`.

| part | size (my estimate unless marked) |
|---|---|
| 1. the table | under a minute once the twin is built; identify.py's same arithmetic printed 0.0 min (measured, [its log](../../../runs/run-20261210-0203-identify/log.txt)) |
| 2. the 100 test images, both windows, a 21 × 21 grid of exact cost each | 10 to 20 minutes, from 0.003 s a forward and backward step (preview.json) |
| 3. the seven reference images' 139 single-trial metamers developed at DOI- | about 10 minutes; all 1,963 about 2 hours, at his word |
| 4. VEI-style sets: 14 centres, 20 pictures, 3,000 steps, about 8 strengths | about 1.5 hours, from 0.74 ms an image-step ([run-20261210-0004](../../../runs/run-20261210-0004-hallucination-hunt/log.txt)) |
| 4. Baroni's map | unknown; one centre is timed first |
| 4. MAD, four pictures a centre | minutes a centre |
| 5. the recordings' noise at the 100 test images | minutes |
| 6. the HTML | seconds, here |
| 7. the other twins | Part 2's minutes, a twin |

Halts: Part 1 on the table, its checks and one page; Part 2 on the spectra with the checks passing and one page of
maps looked at; Parts 3 and 4 on his look; Part 6 on the page opening with every panel filled.

### Sources

Read for this chapter, in the library and the repository:

- His note, [the source](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.tex), whole, and its
  [check.py](../../theory/interpretation-as-mistakes/check.py).
- [The painting's notes](../../theory/the-painting/notes.md), sections 32 to 37.
- Research Notes [chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md)
  (its opening, Where it stands, my reading of the technique, the lines of entries 13 and 23 that name
  eigendistortions) and [chapter 10](../research-notes/10-the-digital-discriminant-twin.md) (2026-12-07 to 12-09, Where
  it stands).
- Ding et al. 2026, the library's PDF: the abstract, Fig. 2h, the paragraph on synthesis conditions (p.5), the
  Methods for MEIs, VEIs, their controls, neuronal-space VEIs and Baroni's model (pp.15-17), code availability (p.22);
  and the library's note on it.
- Cobos et al. 2022, the library's book: abstract, methods, Fig. S4.
- van Bergen & Jehee 2018, the library's PDF: abstract, introduction, section 3.1.
- The discrimination-semantics notes on the information.
- plenoptic 2.1.0's source and docstrings in the root .venv: `Eigendistortion` and its Jacobian, `MADCompetition`,
  `validate_model`, `validate_metric`, `remove_grad`, `penalize_range`.
- nnvision's featurevis (`Similarity`, `gradient_ascent`); identify.py, preview.py, discriminant_twin.py's `held`, the
  metamer pipeline's `cobos_batch`, reinterpretation.py.
- The earlier plenoptic work: validate_twin.py and its analysis's cover (the feasibility section);
  eigendistortion_check.py and the perceptual twin's
  [representable-patterns cover](../../../src/analyses/perceptual-twin/examples/analysis/computation/representable-patterns/.cover.md).
- [Doing Science](../doing-science/.cover.md); [Sprint 13](../projection/13-sprint-13--reading-the-machine-we-built.md)
  on plenoptic; this book's chapters 1, 6, 7, 8 and 15.

#### To fetch, at Doug's word

Not in the library, unread. Each is only named here.

- Berardino, Laparra, Ballé & Simoncelli 2017, "Eigen-distortions of hierarchical representations", NeurIPS. Known
  here by plenoptic's docstring and a line in Research Notes, chapter 5.
- Wang & Simoncelli 2008, "Maximum differentiation (MAD) competition: a methodology for comparing computational models
  of perceptual discriminability" (the title as plenoptic's docstring gives it), Journal of Vision 8(12).
- Baroni, Bashiri, Willeke, Antolík & Sinz 2023, "Learning invariance manifolds of visual sensory neurons", NeurIPS
  Workshop on Symmetry and Geometry in Neural Representations. Known here through Ding et al.'s Methods.
- Cadena, Weis, Gatys, Bethge & Ecker 2018, "Diverse feature visualizations reveal invariances in early layers of deep
  neural networks", ECCV: the VEI procedure's base, per Ding et al.
- Willeke et al. 2022, "The Sensorium competition on predicting large-scale mouse primary visual cortex activity",
  arXiv 2206.08666.
- Averbeck, Latham & Pouget 2006, "Neural correlations, population coding and computation"; Moreno-Bote et al. 2014,
  "Information-limiting correlations": named in the theory notes for the linear Fisher information.
- Ding et al.'s code, `cajal/microns-vei-2025`, tag 1.0.0 (the paper, p.22).

## Potential, and what could break it

### What it could add

- Toward a photograph of hallucination. A photograph is one picture from the set the twin cannot tell from it. If DOI
  acts on that set, as he suspects, one photograph can look the same while the set around it changes; the map
  photographs the set. Read against the literal (his words of 2026-12-08), the pair is one image's trials before DOI
  and after, both developed at DOI-, at the same mistake cost; which pair he means is his to say.
- Toward the microscope's resolution. At the 100 test images the Fisher spectrum says how many directions of picture
  change the twin tells apart around real images, and how finely. It is a number on the twin at real images, so it can
  be read now, twin by twin. Doug, 2026-12-10: *"We want to quantify the quanity of our microscope"*; *"We need a
  simple way express that it is better in different dimensions"*. It meets *"I am not convinced we have our
  architecture yet"* with a quantity measured on every twin.
- Toward chapter 8. Part 1 says which images the after-DOI trials are taken for, so the fall in the single trials
  identified at DOI-, 93% to 74%, gets a structure, and the margin is a graded candidate.
- Toward his hunch with no metamer: the recordings' noise at real images, through the literal, says whether DOI's
  change of variability changes what the literal reading can tell apart.

### What could break it

Forms of DOI's change the map has to tell apart, each DOI's own:

- A gain, which can enter in two places.
  - In the reader's predictions, the DOI+ reader, at his word. Exact, from Definition 1.3: if DOI multiplies cell c's
    prediction by g_c, then T₁(x → y) = Σ_c g_c × (cell c's term of T₀(x → y)) and F₁ = J₀ᵀ diag(g / f₀) J₀. A
    uniform g scales every cost and every eigenvalue by g and moves no direction.
  - In the activity, read by the literal: the twin reads level as meaning, and reading (d) measures it.
  - Either way, only structure beyond a gain (which images, which directions, which features) says more. The gain
    stays in and is reported. In the twins on the stored data with his single map, the DOI input carried the fall of
    every cell's response after DOI (Research Notes, chapter 10); on the floor-subtracted twin in use that is not
    measured.
- More trial-to-trial variability. On the 931 matched cells as stored, the lab's oracle per cell had a median of 0.460
  before DOI and 0.428 after, and the image-driven variance fell more (×0.64) than the trial-to-trial variance (×0.70)
  (Research Notes, chapter 10). Noisier trials are missed more often with no change in what can be mistaken. Reading
  (b) is taken at matched margins for that reason.
- A change in the structure: mistakes landing on other images, directions turning. This is his hunch.

What blurs the reading:

- Time. DOI and time are confounded by design: one image recording on each side of the injection, 3 hours 8 minutes
  apart. Time alone is read only inside the recording before DOI ([chapter 15](15-time-and-doi.md)).
- The light and the lab's rescale. The light (each field's mean intensity above the detector's zero) falls ×0.82 from
  the image recording before DOI to the one after. Across recordings the activity's level also carries the lab's
  rescale of each recording before Suite2P, so it is not read (chapter 15). T reads level as meaning. Reading (d)
  measures how much of a change in mistakes is level; that part is given neither to DOI nor to the instrument alone.

How the instrument could fail:

- Saturation. e^(−T) is not a chance at one half-second: the recorded activity is not counts (the note, section 1),
  and over 1,074 cells the Poisson posterior saturates ([chapter 8](08-holding-the-image.md)). T is read as an exponent
  in nats per half-second. Its size follows the twin's normalization, so sizes compare within one twin.
- Second order. The plane is local; the exact cost on the grid shows where it stops.
- Blindness. On the full frame the least noticeable direction is not unique and lies where the cells do not look. The
  least noticeable directions may also be fine, high-frequency patterns the core cannot see, which the recipe's 1 px
  blur takes out of metamers. The map would then show the twin's blindness, not a variation in the picture. In the
  window the numerically zero eigenvalues are counted before the least directions are trusted; sets 3 to 5 are the
  non-local check.
- The centre's fit (exact). The trial's own cost has a second term at its metamer:
  ∇² d(a ‖ f(y)) = Jᵀ diag(a / f²) J + Σ_c (1 − a_c / f_c) ∇²f_c. It reduces to F only where the prediction equals
  the activity, and a single-trial metamer re-evokes its trial at about r 0.6 ([chapter 1](01-the-microscope.md)). So
  for a trial's own colour the plane is approximate, and the grid's exact cost is what is read.
- Pictures that exploit the twin. Ding et al.'s VEIs, predicted at 85% of the MEI's response, gave 75 ± 3% in vivo
  (Fig. 2h). Our recordings hold no closed loop; a seed held out of the ensemble is our only stand-in.
- plenoptic with the microscope's twin. plenoptic synthesizes through a model with no learnable parameters
  (`validate_model`; the MEI pipeline's `frozen` or `plenoptic.remove_grad` gives that). An older twin passed
  `validate_model` (above); the microscope's twin, held at a DOI value by `AtDoi`, has not been tried. As far as the
  repository shows, plenoptic has synthesized nothing with a twin of ours as its model; its texture metamers here use
  Portilla & Simoncelli's model. `MADCompetition` penalizes pixels outside 0 to 1
  by default; the twin's pixels are the lab's standardized units, so the range becomes the monitor's black and white
  in those units, as Ding et al. clip Baroni's pictures (p.17).
- The ensemble. F belongs to the five seeds' mean prediction, not to any one seed (the painting's notes, section 33).

Where my reading of the VEI literature could be wrong:

- Rank. One cell's 85% bar leaves a wide ridge of pictures. 1,074 cells on 680 window pixels may leave none: if F is
  of full rank there, every direction is noticed to first order, and "each spot another metamer" is true only inside a
  contour the trial's noise sets. That would make the population map differ from a VEI set in kind, not only in scale.
  The spectrum in the window decides it.
- The bar. Ding et al.'s bar is relative to one cell's own MEI, so a pure gain leaves it where it was (exact, from
  equation 4); T is absolute and moves with any gain. The construction carries over; what its result means carries over
  only with the gain identity beside it.

### The known ends and controls

- Arithmetic: the diagonal is zero; the least cost identifies as identify.py does (92.5%, 74.3%); plenoptic's
  eigenvalues against F built directly; ½ λ s² against the exact cost near the centre, the ratio going to 1, as
  check.py checks Proposition 3.2(3); a known gain applied to f scales every eigenvalue and every cost by that gain.
- The full frame: its least noticeable directions should lie outside the cells' window.
- No image: each trial's values shuffled across the cells, chapter 6's check. Its identification should fall to about
  1%, and its mistakes should spread over all the images.
- Time alone: readings (a) and (b) on the two halves of the recording before DOI.
- Before DOI as the reference for after: the after-DOI landing read at the before-DOI trials' margins.
- The recipe's own check: each spot inside the contour re-evokes the centre's activity, also on a held-out seed.
- Real images before metamers: the maps at the 100 test images come first.
- Another twin before a pattern is a result, Doing Science's third check.

## Results

None yet on the microscope's twin.

For scale only, a light read today of the old twin's stored predictions by Definition 1.3. The old twin is the pre-DOI
five-seed ensemble on 548 cells of the stored Suite2P data, before the floor
([paintings.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/paintings.npz): `test_images`,
its predictions for the 100 test images; `test_responses`, the 992 test trials before DOI). Its nats are its own and
compare with no other twin's. No script in the repository writes these yet.

```
T between the 100 test images                       median 9.8 nats    10% to 90%: 6.1 to 15.9
each image's most mistakable other image            median 4.3         least 1.9, greatest 6.8
T one way against the other, |difference| / sum     median 0.03
a test trial read as its own image                  median 78.6
a trial's best other image less its own             median 1.7         10%: -4.1, 90%: 5.2
identified by the least cost                        68%                the stored check: 68%
```

One trial sits about eight times further from its own image's prediction than two images' predictions sit from each
other; identification rests on small differences between large costs. The stored check is
[reinterpretation.json](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/reinterpretation.json)'s
identification by the Poisson loss of the shown image's prediction.

The known end (a), previewed on that twin: of the 320 test trials it does not identify, 19% are taken for one of their
image's 5 most mistakable images, where chance is 5%; the image taken has a median rank of 30 of 99. The twin's mistake
structure foretells some of its mistakes, not most.

## What it rules out, and what it does not

It rules out, by construction:

- pixel nearness standing for mistakability: T never uses pixels;
- a gain standing for a change in what can be mistaken: a uniform gain scales every cost and eigenvalue and moves no
  direction (exact);
- the twin's sense made symmetric: T is directed and is kept so;
- a blend of the two centres: the pair needs none.

It does not:

- say anything yet about DOI on the microscope's twin: nothing has run;
- say the cells would take the spots alike. The map is the twin's sense; Ding et al.'s closed loop is the published
  test, and our recordings cannot run it;
- tell DOI from the three hours between the recordings;
- tell a change in the activity from a reader that cannot see through it: one literal reader, as chapter 8 says of
  identification;
- give a level change across the recordings to DOI or to the instrument alone;
- reach past one twin and one dataset, 33977.

## Next

1. Finish Part 1 and show its page: the table, its checks, where the after-DOI mistakes land at matched margins, the
   level reading.
2. Part 2 at the 100 test images, in the window and on the full frame, with the arithmetic checks and the full frame's
   known end; the spectra and one page of maps for him to look at.
3. The recordings' noise at the same images, and its pair.
4. The maps around the reference images' single-trial metamers, after his answers below.
5. Sets 3 to 5 at the same centres, Baroni's map timed on one centre first.
6. The HTML.
7. The other twins, the sweep's nine first, each with its resolution at the 100 test images.

Questions for him:

- Should the centre's pair also include one trial developed at DOI- and at DOI+?
- What does "combination" mean in "every instantaneous metamer or combination"?
- May numbers read at a metamer, its cost and its spectrum, be findings?
- May we fetch the papers and the code listed under To fetch?
