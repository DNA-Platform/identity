# VEIs and the misinterpretation metric: varied images of one response

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

- *"Can you read the functional bipartite synthesis in the library and learn about VEIs? It seems like a calculation
  that might help us."*
- *"I am also willing to innovate on the metamer algorithm. Is there something like the VEI that produces varied
  metamers, and we can see what dimensions the thing is allowed to vary over? Maybe we find that the metamers have
  more degrees of freedom"*
- *"No, I want the VEI route. We have agreed on our route and we are happy. I gave you the metric, which I want you to
  track down, of being able to measure how much one image can be mistaken for another. ANd it is baseed on the
  properties of the twin. We wrote it down somewhere. We should drive the twin to create variations like the VEIs
  that have similar neural response based on that misinterpretation metrick so we can see a representation space of a
  certain radius (fitting a certain sequare?) so we can create interactive tiles"*
- *"We do probably want to stick with the VEI literature unless you agree that it is fundamentally different. But we
  will have to publish so let's make sure you are right."*
- Asked what may be brought into the repo: *"Get what we need. Add papers, make the synthesis. But also, you had the
  idea. The two directions that you named sounded right. I want to know how the VEI technique relates to the
  misinterpretation measure. They should be analogous right? The natural definition of misinterpretation should be
  related to large gradients in the twin where the metamer is right?"*

My reading (mine): three calculations, each a set of variants to build and score, and one question.

1. VEIs as Ding et al. 2026 publish them: for one cell, twenty images that each keep its response near its peak,
   pushed as far apart from each other as they will go.
2. His route: the same calculation turned on one single-trial response. Each image keeps the twin's reading of the
   trial within a radius of his misinterpretation metric, and the images are pushed apart as VEIs are.
3. The tiles: the images of 2, laid out for him to browse.
4. His question, how 1 relates to his metric: answered in its own section, after Where it stands.

Whether 2 is still the VEI literature is answered under *Is his route still the VEI literature?*

## Where it stands

**Status:** building

Nothing of this idea has run. Two things are being built. The fetch: he approved it on 2026-12-10 (*"Get what we
need. Add papers, make the synthesis."*); it was started and cut off, so on 2026-12-11 the paper's book has no code
folder and the release is still unread. The mistake table that gives the radius candidates:
[mistakes.py](../../../src/analyses/digital-discriminant-twin/mistakes.py) is written and reviewed, not yet run on the
box. No VEI loop of ours is written. In hand: the paper's calculation, read in full; his metric, found (T, in
*Interpretation as the chance of mistaking*); and how the two relate, derived in the next section at his word. The
single-cell VEIs at DOI 1 wait on his ruling on the DOI+ reader.

## How the VEI technique relates to the misinterpretation measure

Doug, 2026-12-10: *"They should be analogous right? The natural definition of misinterpretation should be related to
large gradients in the twin where the metamer is right?"*

My answer (mine): **yes to both**.

- For one cell, Ding's 85% rule is one level of his measure (lines 1 and 2).
- Near a metamer, his measure is made of the twin's gradients (line 4). One turn, which is whose gradient: from
  picture to activity a large gradient makes a mistake costly; from activity to picture, the way the photo is
  developed, a large gradient is what can be mistaken.
- The likeness stops at the MEI itself, where a cell's gradient is zero.

T, eq. 4 and the forms a, b and c are set out in The account. The algebra was checked in numpy on toy twins
(2026-12-10 and 2026-12-11; the scripts are not in the repository) and eq. 4 in the library's PDF (p. 16). Nothing
here has run on our twin.

### 1. One cell (exact)

```
T_c(MEI → y)  =  f · ( a − 1 − ln a )

f      the cell's predicted response to its MEI: eq. 4's r_MEI
a      its predicted response to a picture y, as a share of f: eq. 4's r_i / r_MEI
T_c    the cell's own term of T (Definition 1.3): the cost, to that cell, of reading the MEI's activity as y
```

Its picture: a bowl over a, its bottom at a = 1, where y drives the cell as its MEI does.

### 2. Ding's rule is one level of that bowl (exact, for a ≤ 1.167)

```
a ≥ 0.85     is the same set as     T_c ≤ 0.0125 f

0.0125     0.85 − 1 − ln 0.85 = 0.0125189, rounded
```

- Its picture: cut the bowl at the height 0.0125 f. Its left wall stands at 85%.
- The whole level is 0.85 ≤ a ≤ 1.167. Eq. 4's hinge has no upper side, so the two sets differ only for a picture
  that drives the cell past 1.167 of its MEI's response.
- So, in our twin, a VEI set is twenty far-apart pictures that one cell takes for its MEI, each at a cost of at most
  0.0125 f nats. One cell's mistakes are not the population's: in the mice, the V1 population told two VEIs of one
  cell apart at a median 80%
  ([Figure 2i](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/02-fig2-veis-drive-and-select-their-targets.md)).

### 3. His route: every cell, around one trial's metamer (interpretation)

```
far-apart pictures y with     T(m → y)  =  Σ_c T_c(m → y)   ≤   ρ

m      one trial's instantaneous metamer, in place of one cell's MEI; each cell's f is now its prediction f_c(m)
ρ      the radius, in nats
```

- Its picture: every cell has its own bowl around its response to the metamer, and his measure adds the bowls.
- It stays inside the VEI method: Ding's first term bounds one cell's T_c, and this bounds the sum of every cell's.
- New, so ours (novel), the route his: the population in place of one cell, one trial's metamer in place of a peak.
- DOI is not in the objective. It enters only through which trial's metamer is the centre.
- Ding's level carries over, cell by cell (ours): ρ = 0.0125 Σ_c f_c(m).

### 4. Near the metamer it is the gradients (second order)

```
T(m → m + δ)  ≈  ½ Σ_c (J δ)_c² / f_c(m)  =  ½ δᵀ F δ          F = Jᵀ diag(1 / f(m)) J

δ      a small change of the picture, pixel by pixel
J      the cells' gradients at the metamer, one row a cell; (J δ)_c is how far cell c's prediction moves along δ
F      the twin's Fisher information about the picture, under its own Poisson law
```

- Its picture: around the metamer the cost is a bowl over the pictures, steep along a change that many cells'
  gradients follow and level along a change that none follows.
- So his sentence is right at the metamer: there his measure is the twin's gradients and nothing else.
- The turn is whose gradient (my reading, mine). From picture to activity, the twin's own: a large gradient along a
  change makes that mistake costly. From activity to picture, the way the photo is developed: where a small change of
  activity moves the picture far, much can be mistaken, which is his sentence as he wrote it. They are one fact:
  along a direction of F with eigenvalue λ, a step's cost grows as λ, and the picture's travel at a given cost as
  1/√λ.
- So what can be mistaken lies along F's smallest eigenvalues, where every cell's own gradient is small: the least
  noticeable eigen-distortions (Berardino et al. 2017, unread; plenoptic's `Eigendistortion`, read in the .venv;
  [chapter 13](13-mistakability-maps.md), The local form).
- Its scope is form a. Forms b and c centre on the trial's recorded activity, where a first-order term remains: the
  metamer minimizes Cobos's squared error, not the Poisson loss. Their curvature is in chapter 13 (The centre's fit).
- What can be mistaken, here, is what the twin cannot tell apart; no picture of ours goes back to the mouse. On the
  full frame F has at least 1,230 eigenvalues of zero (2,304 pixels, 1,074 cells), so "the two least noticeable
  directions" are not defined there. Those changes are, to first order, the picture's subjectives, his word of
  2026-11-06 ([my notes on his theory](../../theory/subjective-identity/notes.md), section 6). In the window's 680
  pixels, whether any eigenvalue is zero is measured, not known (chapter 13, Blindness).

### Where the likeness stops: the MEI itself (fourth order, ours)

Found in the skeptic's reading. At its MEI a cell's gradient is zero along every change the recipe's constraints
allow, so line 4 says nothing of that cell there:

```
T_c(MEI → MEI + δ)  ≈  ( δᵀ A δ )² / ( 8 f )

A      how sharply the cell's response curves down from its peak: its response to MEI + δ is about f − ½ δᵀ A δ
```

Its picture: VEIs run along the peak's flattest directions, the ridge of Ding's
[Figure 1a](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/01-fig1-the-twin-and-the-loop.md).
Curvature at a peak, gradients at a metamer: his sentence fits the metamer, as he wrote it.

### 5. One object at three ranges (interpretation)

T(m → ·), for the population: near the centre, F's eigen-distortions; further out, VEI-style sets at a radius ρ; far
away, the mistake table between real images (mistakes.py; chapter 13, Part 1).

Exact, for form a with the twin held at DOI 0: the set at a given ρ, and F, are computed from the picture m alone, so
two trials with one metamer get one set. His thought that DOI is *"setting what can be mistaken"* (2026-12-10), apart
from how the metamer looks, needs more input: the trial's recorded activity (forms b and c), the recordings' own noise
(chapter 13), or the DOI+ reader, which waits on his ruling.

### Two notes on his words

- *"The two directions that you named sounded right"* (2026-12-10). Which two were named to him is not in the record.
  Candidates: plenoptic's pair, the most and the least noticeable; chapter 13's first plane, the two least; the two
  dimensions of his map. Every plane of chapter 13 stays, and I ask under Next.
- 2026-12-11. The team's line "It is the same calculation as the maps" was about his *"little ball of gradients"*
  (2026-12-10), to be chapter 25: in my reading (mine), this same J, read location by location. He read it as said of
  the network that inverts metamers: *"I don't see that it is the same calculation as the maps. This is a whole new
  diffusion model right?"* The network is a whole new model, as he says ([chapter 26](26-the-corrector.md)).

## The account

### What a VEI is (Ding et al. 2026, as read)

The paper's book is
[Functional bipartite invariance in mouse primary visual cortex receptive fields](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md)
(Nature Neuroscience 29:851-863). I read every chapter of the book, and in the PDF the Methods (pp. 15-17 and 20), the
software and code statements (pp. 21-22) and the legends of Extended Data Figs. 3 and 4 (pp. 26-27).

Its two words, in its own terms (p. 1): selectivity is "features that evoke maximal responses"; invariance is "feature
variations that preserve a high response magnitude". The MEI is a cell's peak; its VEIs lie along the ridge around the
peak
([Figure 1a](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/01-fig1-the-twin-and-the-loop.md)).

The calculation, eq. 4 (Methods, p. 16):

```
L  =  (1/n) Σ_i  max( c − r_i / r_MEI , 0 )   −   λ · min_{i≠j} d(I_i, I_j)

I_i      n = 20 images, each started as the cell's MEI plus its own Gaussian white noise
r_i      the twin's predicted response of the cell to I_i;  r_MEI, to its MEI
c        0.85: each image keeps at least 85% of the MEI's response
d        the Euclidean distance in pixels, inside the cell's MEI mask
λ        the weight of the push apart
```

- The smallest distance, not the mean, "to avoid solutions that form the set of VEIs into clusters".
- c = 0.85 because below it "additional decrease in target response leads to marginal gain in minimum pairwise
  distance among VEIs for simulated complex cells" (Cadena et al. 2018, its ref. 16).
- Every step, the gradient is blurred (σ 1 pixel) and the image reset to mean 0 and RMS contrast 0.25, as for its MEI.
- 3,000 steps: learning rate 1,000 for the first 2,000, decayed to 100 for the last 1,000.
- λ swept from 1e-4 to 5e-2; for each cell, the set from the largest λ that keeps every image above 85%.
- Its MEI: a white-noise start, SGD at learning rate 1.0, 1,000 steps, the same blur and reset. Its mask: z > 1.5,
  holes closed, the largest region, its convex hull, blurred at σ 1.5. Its twin sees 64 × 36 pixels, our frame, and
  four models are averaged.

What the VEIs gave when shown back to the mice (closed loop;
[Figure 2](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/02-fig2-veis-drive-and-select-their-targets.md),
[Figure 3](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/03-fig3-veis-beat-controls-and-survive-synthesis-changes.md)):

```
one VEI, against its cell's MEI                    74 ± 4% of the MEI's response   85% predicted; 149 cells, 2 mice
twenty VEIs, each shown once                       75 ± 3%                         500 cells, 8 mice
controls nearer the MEI in pixels                  55% synthesized, 63% natural    of the VEI response
two VEIs told apart by the V1 population           80% median                      chance 50%; 149 cells
```

The VEIs showed the paper's new invariance: one part of a cell's field fixed, the other any crop of one texture. In
the mice a two-part image gave 86 ± 4% of the VEI response, one texture over the whole field 31 ± 2%
([Figure 4](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/04-fig4-bipartite-parameterization-matches-veis.md)).

How far VEIs carry across changes of synthesis (Extended Data Fig. 4c: r between a condition's mean pairwise distance
and the original's, 97 neurons from eight mice):

```
another image start                    0.89
another model seed                     0.56
the Sensorium architecture             0.18 and 0.08   (P 0.07 and 0.41; our twin's family)
```

Across architectures the images still stayed specific to their cell (Extended Data Fig. 4a,b).

Left out of the Methods: the size of the start noise; the VEI optimizer and the form of the decay; the λ grid; whether
the distance uses the mask's blurred weights; whether the MEI itself sits in the pushed-apart set. Extended Data Fig. 3
calls the neuronal-space distance a cosine distance where eq. 7 gives a negative Pearson correlation. The released code
would settle each.

### The metric he gave, found

*"We wrote it down somewhere"*: in his write-up *Interpretation as the chance of mistaking* (13 November 2026),
Definition 1.3 ([tex](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.tex),
[pdf](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.pdf)).

It was first written on 2026-11-12 in [the painting notes](../../theory/the-painting/notes.md), section 34, under his
words *"Two images might look similar but the system has trouble seeing one as the meaning of the other"*, and of the
measure, section 35: *"Chance of mistaking one for the other is a good measure."* (2026-11-12). On 2026-11-28 he named
its use: *"Also, we were developing a twin-based method where we used the native machinery there to determine how easy
it would be to mistake one image for another in terms of the twin. This could be helpful for embedding."*
([Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md)).

```
T(x → y)  =  Σ_c  f_c(x) · log( f_c(x) / f_c(y) )  −  f_c(x)  +  f_c(y)

x, y      two pictures
f_c(x)    the twin's predicted response of cell c to x, the five seeds' mean
T         the cost of reading x's activity as y, in nats per half-second; zero only when the predictions are equal
```

- It is the twin's own Poisson loss, added when y is offered as the picture behind x's predicted activity (Lemma 1.4).
- Per half-second, it is also what it costs y to produce x's activity (Proposition 3.4, *Reading and producing are one
  mistake*: over many half-seconds, under the twin's Poisson law).
- It is directed and never made symmetric. Pixels never enter it.
- In his own use, the first picture is the one whose activity is kept. 2026-12-07: *"the middle is perhaps the network
  having the same probability of misinterpretating the uncertain MEI for pre-DOI MEI and post-DOI MEI"*, written
  d(f(MEI_v) ‖ f(MEI_0)) = d(f(MEI_v) ‖ f(MEI_1))
  ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)).
- Exact, from the definition: it is homogeneous of degree one, d(k·a ‖ k·λ) = k·d(a ‖ λ). A gain k on every prediction
  scales every T by k.
- Near a picture it is made of the twin's gradients, and for one cell Ding's rule is one of its levels: the section
  *How the VEI technique relates to the misinterpretation measure*, above.

Where it has been computed so far:

- as reinterpretation over the museum, for spontaneous activity read as the 127.5 screen
  ([reinterpretation.py](../../../src/analyses/spontaneity-and-emptiness/emptiness/reinterpretation.py));
- as `poisson_exponent` in the write-up's [check.py](../../theory/interpretation-as-mistakes/check.py);
- inside [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py), which scores every single trial
  against every test image by the twin's Poisson log-likelihood, the trial's form of T up to a term of the trial alone
  (Lemma 1.4). It keeps only whether the trial's own image came first, and its bits.

No kept script has computed it between images, and none on the microscope's twin; mistakes.py is written to.

Its scale, read on 2026-12-10 and again on 2026-12-11 from the old twin's kept predictions (no script in the
repository writes these):

```
the old twin, in its units                                           nats
T between two of the 100 test images, median (10% to 90%)           9.79   (6.11 to 15.94)
each image's most mistakable other image, median (lowest, highest)  4.28   (1.86, 6.82)
Ding's 85% carried to every cell at once: 0.0125 × an image's
  summed prediction, median (lowest, highest)                       3.48   (2.69, 3.93)
test images with another test image inside that bar                 27 of 100
T(x → y) against T(y → x), difference over sum, median              0.029
a test trial read as its own image's prediction, median            78.6
best other image's cost less its own image's, median (10%, 90%)     1.71   (−4.10, 5.18)
trials whose own image costs least                                  67.7%  (the write-up's 68%)
```

Measured on the five-seed twin trained on the image recording before DOI, 548 cells found in all four recordings at
FEV 0.15: the 100 test images' predictions and their 992 single test trials
([paintings.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/paintings.npz)). T scales with
a twin's units, so these show scale only.

What it says for a radius (mine):

- A trial read as its own image costs about 79 nats, eight times what separates two test images. So a radius cannot
  be an absolute cost on a trial. It has to be a cost above the best account of the trial, or a cost between pictures.
- Ding's level, carried to every cell at once, is a radius of 3.5 nats, beside 4.3 to the most mistakable other test
  image. For 27 of the 100 test images, another test image already lies inside it.
- The level is a variant: 0.90 and 0.95 give 1.49 and 0.36 nats on this twin.

### The code we hold

Installed in the root .venv, and already used by our pipelines:

- `nnvision.legacy.featurevis.ops.Similarity(weight=λ, metric="neg_euclidean", combine_op=torch.max, mask=M)` returns
  λ times the largest of the pairs' negative distances, that is −λ times the smallest distance, inside the mask M:
  eq. 4's push apart, exactly (read in `ops.py`).
- `nnvision.legacy.featurevis.core.gradient_ascent` takes it as its `regularization`, subtracted from what it climbs,
  with `GaussianBlur` for the gradient and `ChangeStd` for the contrast. `ChangeStd` only rescales, so the reset to
  mean 0 is a line of ours, and so is the learning-rate schedule until the release shows Ding's. Our metamer recipe,
  `cobos_batch` ([metamer/synthesis.py](../../../src/pipelines/metamer/synthesis.py)), runs on this driver.
- The `mei` package's `gradient_ascent` makes several images at once (`n_meis`).
  [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)'s table of code already lists VEIs
  as `gradient_ascent` with `n_meis` and `Similarity`, with the hinge and its selection as glue.

The paper names its optimization code `cajal/featurevis` (p. 21). A package of that name sits inside the Sinz lab's
`nnvision`, installed from sinzlab/nnvision at 79baa6b. That the two are the same code is my reading from the name,
unchecked.

Not in the repo yet: the paper's release, `cajal/microns-vei-2025` at tag 1.0.0, and its data deposit. He approved
fetching the code on 2026-12-10; the fetch was cut off, and on 2026-12-11 the paper's book has no code folder. The repo
cites the release's `staticnet_analyses/reconstruct.py` line by line for the lab's up-state recipe
([synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md)), so that one file was read once. No copy is kept,
and nothing in the repo cites its VEI code. [Doing Science](../doing-science/.cover.md)'s first red rule puts a
publication's released code first, so the release is read before the VEI loop is built.

Ours, each to be explained in print: the hinge, λ chosen in our units, the reset to mean 0, the schedule, and the MEI
mask (about 20 lines of scipy and scikit-image, if the release does not carry it).

### The plan, as variants

Heavy work runs on David's box; here, only reading and pages made from kept files. Nothing touches the lab's
computers. The pipelines are imported, never edited; new code goes beside
[identify.py](../../../src/analyses/digital-discriminant-twin/identify.py) in the analysis folder.

The sizes below are estimates from two rates measured on the box, neither for this objective:

```
one forward and backward of the five-seed twin, 20 images         0.0028 s    preview.json
the 992 single-trial metamers before DOI, 1,000 steps each        12.2 min    run-20261210-0004
                                                                  = 0.74 ms an image a step
so: one set of 20 images over 3,000 steps                         8 s to 44 s
```

([preview.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/preview.json);
[the run's log](../../../runs/run-20261210-0004-hallucination-hunt/log.txt).)

#### 1. Single-cell VEIs, as published

- The twin: the microscope's ([chapter 1](01-the-microscope.md)), the no-map DOI-neuron twin at FEV 0.15 on the
  floor-subtracted 33977 Suite2P data, 1,074 cells, five seeds as one ensemble, held at DOI 0.
- The cells: **every one of the 1,074**. A first look on the twenty cells
  [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py)'s MEI comparison opens with (the pair's
  cells, its pre twin's FEVE highest first), those of them among the 1,074, said as twenty of 1,074 on any page it
  reaches.
- The MEIs they grow from, as variants: Ding's MEI recipe (above), and our pipeline's Walker MEIs, `walker` and
  `contrast-0.2` ([mei/synthesis.py](../../../src/pipelines/mei/synthesis.py)). The microscope's twin has no MEIs yet
  (its preview.json has none), so they come first.
- The contrast: Ding's 0.25 is in his z-scored pixel units, set by a pilot on his training images. His rule carries
  over (the mean contrast inside the average MEI mask, over our training images); the number does not.
- The step sizes: Ding's numbers first, since our frame is his and his hinge is a ratio, free of response units; his
  way of choosing them if they do not suit our twin, as [synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md)
  records for Cobos's step.
- The known end, Ding's own (Methods, p. 20): twins of simulated simple and complex cells, a rectified Gabor and the
  energy model of a quadrature pair, their responses drawn as Poisson to our training images and learned by our
  architecture. A simple cell's VEIs must come out nearly alike, a complex cell's varied in phase.
- The page: each cell's MEI and its twenty VEIs beside the paper's
  [Figure 2a](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/02-fig2-veis-drive-and-select-their-targets.md),
  looked at before any number.
- The DOI arm. A VEI is made from the twin alone, never from activity, so under the literal stance it cannot show DOI.
  VEIs at DOI 1 read the twin at DOI+, which is off the pages at his word (*"can you please not use this control"*,
  2026-12-10). That arm waits on his ruling.
- What that arm would add, exact: a cell's MEI is unchanged by any increasing change of its response
  ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)), and he read the MEIs at DOI 0
  and 1 that way: *"Good the MEI is exactly as predicted. We expected them to be the same"* (2026-12-08). A VEI set,
  whose bar is a ratio to the MEI's response, is unchanged by a pure gain only; an offset or a compression moves the
  bar. VEIs across a drug state are a new use of a published method, ours to explain.
- Later, at his word: Ding's bipartite model and its index (eqs. 8-9) on the same cells, through the release's code.
- Size, at one DOI value, per λ value, one set a batch: 3 to 15 min for the twenty; 2.5 to 13 h for all 1,074.
  Several sets a batch, the distance taken set by set, is the first speed-up to measure.

#### 2. His route: varied metamers of one single-trial response

```
L  =  (1/n) Σ_i  max( T_i − ρ , 0 )   −   λ · min_{i≠j} d_W(I_i, I_j)

I_i      n = 20 images, each started as the trial's metamer plus its own white noise
T_i      how far I_i sits from the trial, in the twin's mistake exponent (three forms, below)
ρ        the radius, in nats
d_W      the Euclidean distance in pixels inside the cells' window
```

- The reader: the twin at DOI 0, for the trials before DOI and after (the literal, [chapter 1](01-the-microscope.md)).
- The anchor: the trial's single-trial metamer by Cobos's recipe
  ([chapter 6](06-the-shutter-single-trial-metamers.md)), kept in
  [instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)
  (992 trials before DOI, 971 after). Beside it, Ding's first test of a start: full-field white noise.
- How far from the trial, three forms:
  - a. T(m → I_i): the trial's metamer m, its predicted activity read as I_i. His metric between two pictures. Exact:
    its set is computed from the picture m alone, so two trials with one metamer get one set.
  - b. d(r ‖ f(I_i)) − d(r ‖ f(m)): the twin's Poisson loss on the trial's recorded activity r, above the
    metamer's. By Lemma 1.4, the loss added when I_i is offered as the picture behind the trial.
  - c. Cobos's error to the trial, each cell in its own standard deviation, within a tolerance of the metamer's:
    the recipe's own objective.
- The centre itself: in the pushed-apart set or out of it. Eq. 4 does not say where Ding's MEI is; the release decides
  what is published, and the other is a variant.
- The radius, from the twin itself, never invented:
  - Ding's 85%, carried cell by cell into T (ours): ρ = 0.0125 Σ_c f_c(m). Exact: a gain k on every prediction scales
    T and this ρ alike, so the set does not move with the twin's units. Beside it, each cell under its own bar,
    1,074 bars in place of one;
  - the cost from the trial's image to its most mistakable other test image;
  - the trial's own margin: the best other test image's cost less its own image's;
  - the trial's repeat noise: how far its image's other repeats sit, read on the activity;
  - Ding's reason for 85%, carried over: the radius past which more tolerance buys little more spread. It reads
    distances between members, so it may set the radius and is never a finding;
  - his *"fitting a certain sequare?"*, to be read with him.
- Before any radius: the mistake table on the microscope's twin, T between the 100 test images at DOI 0 and every
  trial's cost against every image. Activity and real images only; an estimated 5 min on the box.
  [mistakes.py](../../../src/analyses/digital-discriminant-twin/mistakes.py), written and reviewed on 2026-12-10, makes
  this table; it has not run. It keeps the twin's predictions, so Ding's carried level can be read from its file.
- The push apart: inside the cells' window, rows 8-27 and columns 18-51 of the 36 × 64 frame, 680 pixels. The window
  is the metamer pipeline's readout window, ours.
- The picture: the recipe's 1 pixel gradient blur (Ding's is 1 pixel too); the contrast reset every step, as Ding's
  is, or left free, as Cobos's loop leaves it.
- The seeds: the five as one ensemble, the microscope's. Beside it, four make each set and the fifth judges it, the
  [metamer-recipes analysis](../../../src/analyses/metamer-recipes/.cover.md)'s stand-in for showing images back to
  the mouse (his choice, 2026-10-28): a subset of seeds, said first wherever it is shown.
- The stages, each said as the subset it is; sizes per form, per radius and per λ value:
  1. one trial before DOI and one after for each of the seven reference images, the first repeat shown: 14 sets,
     2 to 10 min;
  2. every single trial of the seven: 139 sets, 20 min to 1.7 h;
  3. every single test trial of the 100 images: 1,963 sets, 4.6 to 24 h.
- The reading: by eye first, and his reading stands. What varies across a set is seen there; Ding's own way of
  reading it, the per-pixel variance across the set, compares members with each other, so for metamers it is only
  looked at. Then Portilla & Simoncelli's statistics of each member, through the report's LDA
  ([chapter 7](07-what-the-distortion-is.md)): before against after, the image taken out, held out by trial and image,
  so no trial's members sit on both sides of a split.

#### 3. The tiles

- One self-contained page, made here from the kept sets in seconds, nothing computed. Choose an image and one of its
  trials, before DOI or after, both read at DOI 0. See the shown image, the trial's metamer and its twenty members as
  tiles on one grey axis; one tab a radius, if several are built.
- On hover, a member's distance from its trial and its fit on the held-out seed: the synthesis's checks, never
  findings.
- No order: a set of this kind has none, so the tiles claim none.
- No DOI+ tab until he rules.
- One reading of his square, mine: Ding's other synthesis method, Baroni et al.'s implicit neural representation
  model, learns a periodic map of two dimensions, seven points a side, neighbouring points alike and every point an
  image near the bar (Methods, p. 17). That would be a square of tiles. Its paper and code are not held.

### Is his route still the VEI literature?

My answer (mine, for him to rule): **the method is the VEI's, the object the metamer's**. Keep the VEI literature for
how the images are made (eq. 4, its schedule, its code). Cite Cobos et al. 2022 for what they are. Name the target,
the tolerance and the use across DOI as ours. In print they are varied metamers, not VEIs.

Part by part:

| part of eq. 4 | Ding's VEIs | his route | from |
|---|---|---|---|
| what each image keeps | one cell's response, at least 85% of its MEI's | the twin's reading of one trial, within ρ nats | Ding; T is his (Definition 1.3) |
| where the set starts | the cell's MEI, its peak | the trial's metamer, a fit and no peak | Ding; Cobos 2022 |
| the bar | c = 0.85, chosen from Cadena 2018; in his measure, 0.0125 of the cell's response | ρ: that level carried cell by cell, or a radius from the twin | Ding's level; the carry and the radii ours |
| the push apart | smallest pixel distance in the cell's mask | the same, in the cells' window | Ding; the window ours |
| the picture | blur σ 1; mean 0 and RMS 0.25 each step | blur 1 pixel; contrast reset or free | Ding; Cobos |
| λ | the largest keeping all twenty at the bar | the same rule, our units | Ding |
| checked by | shown back to the mouse | a held-out seed of the twin | Ding; metamer-recipes |

Why, in my reading:

1. What is kept decides what the set means. Ding keeps one cell near its peak, so his set shows that cell's
   invariance, defined as "input transformations that preserve response magnitude" (p. 11). His route keeps a whole
   population at one recorded response, so its set shows the pictures the twin cannot tell from that trial. That is
   Cobos's object: a metamer is "an image that matched the observed neural activity to the original presented image"
   ([Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md),
   abstract).
2. The two already meet in published code. The installed plenoptic 2.1.0's `Metamer` module: model metamers "allow
   researchers to better understand the information which have no effect on a model's output, also known as their
   invariances". A varied set of metamers is the invariance of the whole output, the population's counterpart of one
   cell's VEIs.
3. None of the papers in the library makes such a set. Cobos makes one image a response. Bashivan et al. 2019 set
   a population into a chosen pattern, one site high and the rest low, by a softmax
   ([its methods](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/04-methods.md)).
   Ding makes a varied set for one cell. His one population variant, the neuronal-space VEIs (eq. 7), moves only the
   distance into the population and still keeps one cell; that distance cannot carry over, since here the
   population's response is what is kept and barely varies between members.
4. The bar is published for one cell only: Ding's 0.85, one level of his measure, and one-sided (the section after
   Where it stands, line 2). A trial's response is no peak, and T is two-sided. Carried to every cell at once the
   level is ours, and so is every other radius; each is justified where its pictures are shown.
5. The geometry differs: curvature around an MEI, gradients around a metamer (that section's line 4 and the part
   after it). One cell is one constraint on the 2,304 pixels; the population is 1,074. Ding's mask and blur keep a
   cell's set off what the cell cannot see; here the window and the blur have to.
6. In his formalism the set has a name. Its members are pictures the twin would read the metamer's activity as at an
   exponent of at most ρ nats a half-second: the leading pictures of that activity's interpretation,
   p(x | a) ∝ π(x) e^(−d(a ‖ f(x))) (Proposition 2.2), a class made "by a recipe" (section 5). His route samples the
   twin's interpretation of one trial with Ding's sampler.

So, in my reading, it would be fundamentally different only if the push apart or the bar had to change in kind.
Neither does. Ding's activation term already bounds one cell's term of his measure (exact, for a ≤ 1.167); his route
bounds the sum of every cell's. One term is widened, the way Ding's VEIs themselves "modified procedures described
previously" (Cadena et al. 2018).

The sentence for print: Ding et al.'s VEI objective, its bound on one cell's activation replaced by a bound on the
twin's mistake exponent over every cell, of which theirs is the one-cell case at a peak, samples the metamers of a
single-trial response.

A neighbour a reviewer may raise: MAD competition (Wang & Simoncelli 2008, known here only from plenoptic) keeps one
measure fixed and pushes another, one image a direction.

### Sources

Read for this chapter, all in the repository:

- The paper's book, every chapter (cover, synopsis, Figures 1-6, abstract and introduction, discussion); in its PDF
  the Methods (pp. 15-17, 20), software and availability (pp. 21-22), the Extended Data Figs. 3-4 legends (pp. 26-27)
  and the reporting summary (pp. 34-35).
- [The Literature, chapter 6](../the-literature/06-bipartite-invariance-tolias-2026.md).
- *Interpretation as the chance of mistaking*, whole
  ([tex](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.tex)); its
  [check.py](../../theory/interpretation-as-mistakes/check.py), the opening checks.
- [The painting notes](../../theory/the-painting/notes.md), sections 33-35.
- [Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md)
  (its opening) and [chapter 10](../research-notes/10-the-digital-discriminant-twin.md) (the DOI ladder, the table of
  code, 2026-12-07 to 2026-12-08, what the DOI input adds).
- [Doing Science](../doing-science/.cover.md), the short form.
- [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)'s book:
  synopsis, abstract, methods, discussion, references.
- [Bashivan et al. 2019](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/.cover.md)'s
  book: cover and methods.
- Our code and records: [mei/synthesis.py](../../../src/pipelines/mei/synthesis.py),
  [metamer/synthesis.py](../../../src/pipelines/metamer/synthesis.py) (`cobos_batch`), the readout window in
  [metamers.py](../../../src/pipelines/metamer/figures/metamers.py),
  [synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md) (two passages), the
  [metamer-recipes cover](../../../src/analyses/metamer-recipes/.cover.md), the
  [analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md),
  [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py), the kept preview.json, instantaneous.npz
  and the identification file's keys, and the run's log.
- Installed: `nnvision.legacy.featurevis` (`core.py`, `ops.py`), `mei.methods.gradient_ascent`, and plenoptic 2.1.0's
  `Metamer`, `Eigendistortion` and `MADCompetition` docstrings.
- The old twin's kept predictions, paintings.npz, read for the metric's scale.
- For the revision of 2026-12-11: eq. 4 again in the library's PDF (p. 16); plenoptic's `Eigendistortion` docstring
  again; [chapter 13](13-mistakability-maps.md) of this book; mistakes.py's opening and what it keeps;
  [my notes on his theory](../../theory/subjective-identity/notes.md), section 6.

### To fetch next

None of these is in the library. Each is unread and only named here, titles as best known.

Approved by him on 2026-12-10, the fetch started and cut off:

- Ding et al. 2026's code, `cajal/microns-vei-2025`, tag 1.0.0 (the paper, p. 22), to land as a code folder in the
  paper's book. To verify in it first: whether the MEI itself sits in the pushed-apart set. The skeptic saw it so in a
  copy outside the repository, which is not cited here as read.
- Berardino, Laparra, Ballé & Simoncelli 2017, "Eigen-distortions of hierarchical representations", NeurIPS. Known
  here only through plenoptic's docstring. To read in it first: how its least noticeable distortions fared with human
  observers. The skeptic's note, from an extract outside the repository and not cited here as read: for some of its
  networks' layers they were easy to see.
- Portilla & Simoncelli 2000, plenoptic `Metamer`'s reference and chapter 7's descriptor; for this chapter, named only.

Not among the papers his answer chose, so each at his word:

- Ding et al. 2026, Supplementary Information (Supplementary Figs. 1-15), and the data deposit.
- Cadena, Weis, Gatys, Bethge & Ecker 2018, "Diverse feature visualizations reveal invariances in early layers of deep
  neural networks", ECCV: the base Ding's VEIs modify and the source of c = 0.85.
- Baroni, Bashiri, Willeke, Antolík & Sinz 2023, "Learning invariance manifolds of visual sensory neurons", NeurIPS
  workshop on Symmetry and Geometry in Neural Representations, and its code, for the tiles' square. Known only through
  Ding's Methods.
- Wang & Simoncelli 2008, "Maximum differentiation (MAD) competition: a methodology for comparing computational models
  of perceptual discriminability", Journal of Vision 8(12). Known only through plenoptic's docstring.
- Freeman & Simoncelli 2011, "Metamers of the ventral stream", Nature Neuroscience 14: cited by Cobos et al. for neural
  metamers.

## Potential, and what could break it

### What it could add

- Toward a photograph of hallucination (2, forms b and c, mine). One metamer is one picture of what the twin reads a
  moment as; the set is every picture within the radius. If DOI changes what a moment can be read as more than how
  its one metamer looks, a set centred on the trial's own activity can show it where one metamer cannot. Form a's set
  cannot: it is computed from the metamer alone (exact).
- Whose distortion (2, mine). After DOI the single-trial metamers draw longer, more regular strokes and fewer corners
  ([chapter 7](07-what-the-distortion-is.md)). If every member of an after-DOI trial's set carries them, the twin
  sees them; if only a few do, they lie in what the twin cannot see, one draw of the recipe.
- To the microscope's resolution (2 and 3, mine, in his frame). One metamer is one print from the exposure; the set is
  every print this developer could make from it at that radius. Where the prints differ, the developer cannot tell:
  that spread is the photograph's own blur, shown picture by picture to his eye, the first judge of resolution
  ([chapter 1](01-the-microscope.md)).
- A sharper reading of the MEIs (1, its DOI arm at his ruling). Only a pure gain leaves a VEI set unchanged. At DOI 0
  alone it tests the twin against the paper's cells, as MEIs do.

### The skeptic's case

Confounds:

- DOI and time are confounded by design: one image recording on each side of the injection, started 3 hours 8 minutes
  apart ([chapter 15](15-time-and-doi.md)). Time alone is read only inside the recording before DOI.
- The level of the activity differs between the recordings for reasons this dataset cannot separate: the microscope's
  light falls ×0.82 from the image recording before DOI to the one after (each field's mean intensity, chapter 15),
  and across recordings the levels carry the lab's rescale and are not read.
- The gain, exact: T is homogeneous of degree one, so one radius in nats is a wider tolerance for a quieter trial. The
  gain stays in (it is his). That is why radii are set trial by trial from the twin, with a fixed radius built beside
  them. Ding's level carried cell by cell is one such: it scales with the centre's summed prediction, as T does.
- For 1, the same algebra: a VEI set ignores a pure gain only. Same MEIs and other VEIs at DOI 1 could be an offset or
  a compression, with the same preferred images.

Ways the instrument can fail:

- The picture's subjectives. Pushed apart, members spread first along what the twin cannot see or barely sees, F's
  zero and smallest eigenvalues: fine patterns, the window's edges. The window, the blur and the contrast reset guard
  against it; radius zero shows how much is left; the scrambled check and his eye judge it.
- Cells predicted near silence (mine). F sets each cell's gradient over its prediction, so such a cell weighs most,
  and line 4 is good only while a cell's change is small beside its prediction. On the old twin no test image's
  prediction fell under 0.17 (median 0.49; 100 images, 548 cells). On the microscope's twin, whose data has the floor
  taken off, it is not read yet; mistakes.py keeps the predictions.
- Exploiting the twin. Ding's VEIs gave 75% in the mice where his twin predicted 85%. We cannot show images back; the
  held-out seed is our only stand-in, and it shares the twin's architecture and data.
- The anchor. A single-trial metamer re-evokes its trial at about r 0.6 over the 1,074 cells (chapter 1); a ball around
  its prediction (form a) inherits that misfit. Forms b and c centre on the trial itself.
- The settings. λ and the radius set how far the members go. Each can change the result, so each is justified on the
  page that shows it.
- Pseudo-replication. Twenty members of one trial are one trial's evidence; every split leaves out whole trials and
  images.
- The architecture. Across architectures Ding's diversity agreed with itself at r 0.18 and 0.08, across model seeds at
  0.56. Compare inside one twin only, the seeds' spread beside it.
- How DOI enters the twin: one learned offset on each first-layer feature (rung A,
  [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)). Same VEIs at DOI 0 and 1 would
  be partly the architecture's answer.
- Numbers between members. Pixel distances, the diversity index and the per-pixel variance compare metamers with each
  other: for metamers they drive the synthesis or are looked at, never a finding (Doing Science's second red rule).
  Whether T between a metamer and another picture may be a finding waits on his ruling.

Known ends and controls, each able to change the conclusion:

- Ding's simulated simple and complex cells (1): VEIs nearly alike against VEIs varied in phase, or the code is wrong.
- The scrambled trial (2): each trial's values shuffled across the cells draws tangled strokes and no image
  ([chapter 6](06-the-shutter-single-trial-metamers.md)). Its set must show no image either, or the set shows the
  twin's habits rather than the trial.
- Radius zero (2). The members do not collapse onto the metamer. They are pushed apart inside {y : f(y) = f(m)}, his
  note's "every picture that has its prediction" (the remark after Proposition 2.4): the picture's subjectives. The
  spread must grow with the radius above that, or the set shows nothing else.
- The code's own checks (2): T(m → m) = 0, and T over ½ δᵀ F δ going to 1 as δ shrinks.
- Repeat against repeat (2): two trials of one image, both before DOI, set beside set, shown beside before against
  after. It is how far two sets differ with no DOI between them.
- The held-out seed (2): a member that fits four seeds and not the fifth exploits the four.
- Time alone (2): the members' statistics in the two halves of the recording before DOI, beside before against after,
  as chapter 7 reads it.

## Results

None yet. Nothing of this idea has run; mistakes.py is written and has not run.

The metric's scale on the old twin, and Ding's level carried onto it, in The account, are readings for the radius,
not results of this idea. The section on how the two relate is algebra, checked on toy twins.

## What it rules out, and what it does not

From runs, nothing yet: nothing has run.

Already, by algebra (the section after Where it stands):

- that Ding's rule and his measure differ in kind for one cell: the rule is one level of the measure (exact, for
  a ≤ 1.167);
- that form a alone can show a change in what can be mistaken apart from how the metamer looks: its set is computed
  from the metamer (exact).

Built, it could rule out:

- that our twin's single cells vary unlike the paper's cells (1, at DOI 0, by eye beside Figure 2a);
- that chapter 7's distortion is the recipe's one draw rather than the trial's (2);
- with DOI+ ruled in, that DOI changes a cell's response by a gain alone (1).

It could not:

- say anything of the mouse: no image goes back to it, so every set is the twin's;
- tell DOI from the three hours between the recordings;
- count degrees of freedom. By counting there are at least 1,230 on the full frame, before DOI and after alike;
  "more" can only be seen, or read from each member's features, never counted between members;
- tell what a trial leaves open from what the twin cannot see. The guards narrow this; they do not remove it.

## Next

1. Finish the fetch he approved: the release into the paper's book, Berardino et al. 2017 with it. Then read the
   release here, in minutes: the VEI loop, its start noise, optimizer, decay and λ grid, the mask, the distance's
   weights, whether the MEI sits in the pushed-apart set, the bipartite code.
2. On the box, the mistake table on the microscope's twin (mistakes.py, an estimated 5 min): the radius candidates,
   Ding's carried level among them, and how small the twin's predictions get.
3. Variant 1 at DOI 0: the MEIs, the known end, the twenty cells, then all 1,074; pages by eye.
4. Variant 2 by its stages: radius zero first, then one form, one radius and the 14 sets, then the rest; the held-out
   seed; pages by eye; then the statistics through the LDA.
5. Variant 3, here, from the kept sets.

The eigen-distortions of line 4 are [chapter 13](13-mistakability-maps.md)'s to build, at the 100 test images first.

Questions for him:

- Which two directions did you mean by *"The two directions that you named"*?
- What did you mean by *"fitting a certain sequare?"*
- May the VEIs at DOI 1 use the twin at DOI+?
- May T between a single-trial metamer and another picture be a finding, or only drive the synthesis?
