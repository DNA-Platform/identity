# The test chart: planted patterns

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10, of the test chart below:

> *"Yes this is a wonderful idea. And it can show us how lossy the twin is. If we plant in some patterns, generate
> metamers, and don't get them back, that will help us understand. I am not sure this is part of the scorecard yet,
> but it is something we should do to test. Convince ourselves that we could see patterns if they were encoded in
> there"*

The idea he answered is mine, offered the same day: a test chart for the microscope. Plant a known fake
hallucination, the twin's response to faint stripes added to before-DOI trials at DOI's size, and see whether our
pipeline photographs it.

My reading (mine): this is the one test of the microscope where **we set the cause**. Every other photograph in this
book is of a cause we do not know. Here we know what is in the activity, how large it is and where. So what the
photograph shows, and what it loses, is the camera's.

## Where it stands

**Status:** building

[testchart.py](../../../src/analyses/digital-discriminant-twin/testchart.py) is written and under review. Nothing has
run, so there is no result. It plants two kinds of pattern in the seven reference images' 70 single trials before
DOI, at five strengths, and develops each trial as the microscope develops every trial: 3,570 metamers, about an hour
on David's box. Most of the known ends below are not built yet, nor are the 100 test images.

## The account

### What is built

This section is testchart.py's, read from its docstring and code. Both kinds of plant are ours (novel).

The stance: one reader for every reading, the twin held at DOI 0, the literal before DOI
([chapter 1](01-the-microscope.md)). Only the activity varies: a recorded trial, and the same trial with a pattern
planted in it. So a trial's two metamers differ by the plant alone. The DOI+ reader is used nowhere (*"can you please
not use this control"*, 2026-12-10). The run planned is on chapter 1's microscope in use: the no-map DOI neuron twin
on mouse 33977's floor-subtracted Suite2P data, five seeds.

DOI's size, image by image, is the unit every plant is sized in:

```
D(x)  =  | (mean after − mean before) / σ |

mean after, mean before   image x's test trials averaged cell by cell, after DOI and before
σ                         each cell's standard deviation over both recordings' training trials
| · |                     the length over the twin's 1,074 cells
```

Its picture: how far DOI moves the image's average activity, each cell counted in its own spread. A plant's length is
k × D, with k = 0.1, 0.25, 0.5, 1 and 2.

**Through the twin**, a test of the developer:

```
change  =  f(x + e·P) − f(x),       e found so that  | change / σ |  =  k × D(x)
r′      =  r + change

f    the twin held at DOI 0: the activity it predicts for an image
x    the image shown
P    a pattern, at zero mean and unit root-mean-square (RMS) over the window the cells read
e    the pattern's amount: its RMS contrast in the window, in the twin's pixel units
r    one recorded single trial of x before DOI;   r′  the planted trial
```

Its picture: what the twin says a faint pattern on this image adds to the activity, added to each recorded trial of
the image, the pattern's contrast turned up until the addition is k × D long.

- Four patterns: stripes (a grating), a lattice (two gratings crossed at right angles), a swirl (a spiral about the
  window's centre, its radial period the stripes') and a blur (the image blurred, less the image, by the Gaussian
  that halves the stripes' frequency).
- e is found by bisection (ours). Where no contrast up to 8 reaches the length, the plant goes in at the longest it
  reached, and the record and the pages say so. The record keeps the share of the screen's pixels pushed outside its
  range, and the share of the planted activity below zero.

**In the activity**, a test of whether the twin can show an activity pattern no image was used to make:

```
change_c  =  a · σ_c · ( cos 2π ν·u_c  −  its mean over the cells ),       a set so that  | change / σ |  =  k × D(x)

u_c     cell c's place in image pixels: its readout position, by the twin's own geometry
ν·u_c   the wave's frequency (cycles a pixel) times the cell's distance along the wave's direction
```

Its picture: cells whose places lie on the wave's crests are raised and those in its troughs lowered, each in
proportion to its own spread. The same wave goes on every image's trials. Six waves: the chosen frequency and an
octave either side, each in two directions at right angles.

The frequency comes from what the twin can see. Faint gratings are added to each reference image (nine frequencies
from 1 to 16 cycles a screen width, twelve directions, four phases) and the length of the twin's change is averaged.
The patterns take the grating that changes the twin most, among those with two periods inside the window that the
recipe's blur passes at half amplitude or more. A grating sweep is Michaiel, Parker & Niell 2019's protocol in awake
mouse V1 under DOI, six frequencies and twelve directions
([methods](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/04-methods.md)); here
it is run on the twin, and the choice among the gratings is ours.

The developing is [chapter 6](06-the-shutter-single-trial-metamers.md)'s: Cobos's recipe from the grey screen, the
gradient blurred 1 pixel, step 100, 1,000 steps, one metamer a trial. The script refuses another start, step count,
blur or image set.

The readings, all at DOI-:

1. By eye. A page for each image and pattern: the stimulus, the pattern, and the image's trials unplanted and planted
   at every strength, the same trials in the same columns. His reading stands over mine.
2. By texture, [chapter 7](07-what-the-distortion-is.md)'s instrument: Portilla & Simoncelli's statistics of each
   metamer, each image taken out, read by the imaginary-representation report's LDA, planted against unplanted, held
   out in the report's five blocks, in bits toward the planted.
   - Its zero: each trial's two metamers swapped at random, 100 times, the paired form of chapter 7's shuffle.
   - The chart's resolution (ours): a pattern's smallest strength whose bits pass the swap's 95th percentile.
   - Beside it, DOI itself on the same reading: the seven images' single-trial metamers before DOI (70) against
     after (69).
3. By identity, on the activity ([chapter 8](08-holding-the-image.md)): whether a planted trial still ranks its own
   image first among the 100 test images, by Kay's correlation and by the twin's Poisson likelihood (ours). Beside
   it, the unplanted trials and the same images' trials after DOI.
4. The plant's reinvoke (ours), the recipe's check, below.

```
given back  =  ⟨ (f(m′) − f(m)) / σ ,  c / σ ⟩  /  ⟨ c / σ ,  c / σ ⟩

m′, m   one trial's metamers, with the plant and without
c       the change planted in that trial
1       the metamer's activity carries all of the plant;   0  none of it
```

Its picture: of the change we planted, the share the twin's response to the photograph still carries. It is a number
on the twin's activity. It does not say the form is in the picture.

Not read: a planted metamer's likeness to its pattern or to its unplanted metamer, by the second red rule
([Doing Science](../doing-science/.cover.md)).

Size: 70 trials × (1 unplanted + 4 patterns × 5 strengths + 6 waves × 5 strengths) = 3,570 metamers. At 0.7 seconds a
metamer ([run-20261210-0004's log](../../../runs/run-20261210-0004-hallucination-hunt/log.txt)) that is about 45
minutes on David's card, and about an hour with the statistics and the LDAs. Runs go by
[the run protocol](../../../src/.lib/the-skillset/01-03-als-remote--the-run.md), `status` first. `--pages` redraws the
pages from the kept files. Nothing runs on the lab's computers, and `src/pipelines` is imported, never edited.

### The variants, to build and score

None replaces another. Each says whether it is built, and whose it is.

- **The size.** D as measured (built). The part of D its halves agree on (built, `--halves`, the same run again):
  the product of DOI's change in two alternate halves of the repeats, the cross-validated distance (Walther et al.
  2016, unread), which the trials' noise does not lengthen. As built, a negative product is set to zero, which leans
  the size up; the product as it comes is one more variant.
- **Who makes the plant** (Queenie's). The developing twin (built). Or a twin the developer is not: the floor pair's
  before-DOI twin, trained on the recording before DOI alone and reading the same 1,074 cells row for row
  ([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py), `pair_readers`), its change carried
  into the developing twin's units cell by cell; or one of the five seeds, the other four developing, as the
  recipe's blur was chosen ([synthesis.py](../../../src/pipelines/metamer/synthesis.py)).
- **Which twin develops.** The one the command line names (built: any setting of
  [chapter 5](05-the-lens-settings-the-sweep.md)'s sweep, by `preview.py`'s flags). The floor pair's before-DOI twin
  (Queenie's): DOI in one twin or in two.
- **The frequency.** The grating the twin sees most (built). The octaves either side for the patterns through the
  twin too (Queenie's), so the chart gives a resolution at each frequency, not at the best one only.
- **Which developer** (mine). The recipe as set (built); without its blur; at 3,000 steps; started at the stimulus
  ([chapter 9](09-the-edit-to-the-literal.md)). It is his question, asked on a known pattern: *"Do we need to play
  with the algorithm to not erase hig hfrequency stuffr? Maybe we are erasing the details!"* (2026-12-10).
- **On single trials (built), or noiseless** (mine): the plant laid on the twin's own prediction f(x). It extends the
  test [Doing Science on Altered States](../doing-science-on-altered-states/.cover.md) records from 2026-11-19, an
  image through the twin and back, which natural images pass and white noise does not; the pattern added is mine.
- **The same each trial (built), or fresh each trial** (mine): a new phase and direction each trial. A fresh one is
  what averaging erases, his reading of why the averaged metamers looked the same (*"might be independent of the
  image so they average out"*, 2026-12-10), and The Altered Cortex's third criterion, white across trials and
  structured within one ([chapter 7 there](../the-altered-cortex/07-the-criteria-for-hallucination.md)).
- **On this image (built), or on the blank screen** (mine): f(g + e·P) − f(g), g the middle grey, the same change
  whatever the image.
- **By sum (built), or by union** (mine): each cell the larger of its trial's value and its value under the pattern
  alone on the grey screen. His compositions take the union (2026-12-02: *"the composition should be in terms of this
  concept of union meaning the max of the two images"*,
  [Research Notes, chapter 6](../research-notes/06-compositions-by-mei-techniques.md)); cell by cell is my reading.
- **The contrast found (built), or a faint pattern's change stretched to the length** (the first plan): no image is
  known to make the stretched one.
- **His patterns as P.** His definition of a pattern is made by the neurons, not drawn (2026-11-18,
  [the semantic notes, section 16.5](../../theory/discrimination-semantics/notes.md)): *"If so we can call this a
  pattern and say multiple neurons represent one. Forget sine gratings"*. So the drawn forms are test forms with a
  known answer, not patterns in his sense. His are stored from
  [Sprint 21](../projection/21-sprint-21--literal-hallucination-and-patterns.md)
  ([corresponding.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/corresponding.npz), the
  earlier pre-DOI twin's 548 cells). They are images, so each can be laid on an image as P.
- **More forms in the activity** (mine): a lattice or a swirl over the cells' places
  ([chapter 23](23-deformation-between-metamers.md) waits on the swirl); the raised wave (1 + cos)/2, two thirds of
  whose squared length is a rise shared by every cell, so it goes in only beside a flat rise of the same length.
- **A plant from measured coupling** (Queenie's): the readout Gram's leading eigenmodes at the population's
  preferred wavevector, the static analogue
  [The Altered Cortex, chapter 6](../the-altered-cortex/06-generating-the-hallucination.md) proposes.
- **Where a cell sits**, in the activity. Its readout position (built; a shift common to every cell moves only the
  wave's phase). Where its image is, by the pipeline's model-free receptive field (mine; `whitened_rf`,
  [figures.py](../../../src/pipelines/digital_twin/twin/figures.py)). Its place on the cortex (mine;
  `cell_motor_coordinates`), after the map from cortical place to readout position is checked on 33977: the
  repository's one measurement, on mouse 33328, found a cortex-predicted position tracking the model-free field's
  elevation at r 0.02, against 0.41 for free positions (figures.py's docstring).
- **Which trials** (mine): before DOI (built), and after DOI too, read at DOI-: the recording whose photographs we
  read for hallucination.
- **Which images.** The seven (built), for looking. The 100 test images, where a number is read: 992 trials and
  about 12 minutes a condition.
- **How the bits are held out.** The report's five blocks (built). One image at a time (scikit-learn's
  leave-one-group-out, the group an image): the skeptic's case, 2.
- **How identity is graded.** First or not (built). Chapter 8's graded measures: the true image's rank, Kay's
  correlation margin, the twin's likelihood margin (identify.py, `graded`).
- **The twin's own DOI change as a plant** (mine): f at DOI 1 less f at DOI 0 for each image. It uses the twin at
  DOI+ to make a plant, never to read one, and waits on his ruling.

### The known ends

Built: the unplanted metamer, made again in the same run; the swap, the zero of the bits; DOI itself on the same
reading.

Not built. Each goes in at every strength, since a threshold needs them all: on the seven, 350 metamers and about 4
minutes each. What each could change:

- Scrambled: the plant's values shuffled across the cells, one permutation a trial. If it reads as many bits as the
  pattern, the bits measure a plant's size, not its form.
- Noise: another of the image's trials less the image's mean, at the plant's length. It is not a zero: it makes a
  trial noisier, which the descriptor can read. It says what a change of that size with no form of its own reads as.
- Gain alone: each trial scaled by DOI's measured ratio, one factor for every cell. With each cell's own ratio it is
  DOI's measured gain profile, a form of DOI's own change.
- Reliability alone (Queenie's; the repository's own known answer, the `measured` scenario of
  [audit.py](../../../src/reports/reproducibility/report/audit.py)): noise added to each cell of a trial before DOI
  until its reliability falls to its value after DOI; alone, with the gain, and both. DOI's fall, by the lab's
  oracle: median 0.460 before and 0.428 after, over the pair's 931 matched cells on 33977's stored Suite2P amplitude
  and the 100 test images ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)). The
  chart's 1,074 cells on the floor-subtracted data are measured first.
- DOI's own average change for the image, planted on its trials before DOI.

The last three are read on chapter 7's fitted before-and-after axis, in bits toward after, beside DOI's bits on the
same trials. Each is a route by which DOI acts on the activity. If one reaches DOI's bits, chapter 7's longer, more
regular strokes are how the recipe draws that route: DOI's fall in gain, its fall in reliability, or a change locked
to the image, which The Altered Cortex's third criterion sets apart from a hallucination. His reading makes
reliability a candidate to plant, not a nuisance. Doug, 2026-12-09: *"Less reliable responses sounds like
hallucination."*

Two more, not built: the noiseless arm above, the positive end, the recipe alone; and the range check before any
metamer is read, the share of cells in each planted target outside what the twin predicts for any training image.

### Published grounding

- No paper in the library plants a change in recorded single trials and develops them through a twin. The nearest
  published known answers, read:
  - Garon et al. 2026 validate on simulated data whose latent and fidelity are known
    ([Figure 2](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/11-fig2-validation-simulated.md)).
    The library's note there asks for our own "with a known injected ε at known strength", and names its limit: "it
    will not tell us whether the *twin* is right — only whether the inference is."
  - Ding et al. 2026 read their VEI diversity index at its known ends, 60 simulated simple cells at 0 and 60
    simulated complex cells at 1, beside 10,228 V1 neurons
    ([Figure 2](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/02-fig2-veis-drive-and-select-their-targets.md),
    panel b).
- The repository's own: the reproducibility audit planted receptive-field responses with a known answer
  ([06-receptive-fields.md](../../../src/reports/reproducibility/06-receptive-fields.md)). A field blurred by 1, 2
  and 4 pixels left the noiseless agreement at 1.000, 1.000 and 0.999 in all four datasets: those measures barely
  see a blur. Finding that before reading DOI is what a test chart is for.
- The recipe is Cobos et al. 2022's. Their test of a reconstruction is to show it back to the mice
  ([methods](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/04-methods.md)); we have no
  animal to show it to, so the twin stands in. They reconstruct from single trials
  ([Figure S2](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/14-sup-fig-s2-trial-consistency.md)),
  trade noise against detail by the blur
  ([Figure S3](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/15-sup-fig-s3-smoothing-sigma.md)),
  and note that "most pixels outside the field-of-view of the recorded cells are left unchanged"
  ([Figure S4](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/16-sup-fig-s4-noise-ceiling.md)).
- A chosen activity state as a synthesis target, the logic of the plant in the activity: Bashivan et al. 2019, images
  synthesized through an encoding model to set chosen population states in macaque V4
  ([results](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/05-results.md)).
  In a living cortex: Shin et al. 2025, holographic photoactivation of chosen ensembles in mouse V1 with nothing on
  the screen, read by decoders trained on seen activity
  ([Figure 5](../../papers/adesnik--shin~~recurrent-pattern-completion-drives-sensory-inference-2025/14-fig5-holographic-pattern-completion.md)).
- The cells' places: Lurz et al. 2021's readout reads each cell at one place
  ([methods](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/04-methods.md)). Their network
  maps cortical place to it; our twin learns each position freely (`grid_mean_predictor=None`,
  [train.py](../../../src/pipelines/digital_twin/twin/train.py)).
- What a plant can stand in for, as the library reads the papers:
  - Michaiel et al. 2019
    ([abstract](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/02-abstract.md)):
    the net fall in response amplitude is carried by widefield imaging; single units changed both ways, their mean
    unchanged (n 187, p 0.181); retinotopy, tuning and receptive-field structure are kept by failed rejections, not
    equivalence. That is gain alone.
  - Skyberg et al. 2025's
    [Figure 6](../../papers/niell--skyberg~~doi-and-active-vision-in-freely-moving-mice-2025/10-fig6-sf-tf-preferences-hold.md)
    is titled "DOI doesn’t alter SF or TF preferences of gaze shift responsive neurons". One cluster of four fell
    from 0.21 to 0.13 cycles a degree (Wilcoxon p 0.01); saline's same cluster fell the same way (p 0.07), and the
    two were never compared. So the blur is a test form with a known answer, not a change DOI is published to make.
- The forms. The cortical models of geometric hallucination describe form constants as "combinations of plane
  waves" on the cortex (Bressloff et al. 2001's abstract, through
  [Research Notes, chapter 9](../research-notes/09-pictures-from-activity-by-a-decoder.md)'s notes). Their generator
  needs orientation hypercolumns
  ([The Altered Cortex, chapter 6](../the-altered-cortex/06-generating-the-hallucination.md)). The chart's wave
  claims none of that: it is a test form.
- Tried before, on other twins, and read by likeness then, so no number of likeness is carried:
  - [Sprint 21](../projection/21-sprint-21--literal-hallucination-and-patterns.md) (2026-11-19; the pre-DOI twin of
    33977's stored data, 548 cells): natural images and his patterns through the twin and back. "White noise comes
    back as one faint grid whatever the noise", though its metamer reinvoked its activity at r 1.00.
  - [representable-patterns.ipynb](../../../src/analyses/perceptual-twin/analysis/computation/representable-patterns.ipynb)
    (2026-09; mouse 33328, 749 cells): Klüver's form constants through the twin and back. "even the best entries
    come back as a blob or two inside the covered patch".
- [The Altered Cortex, chapter 7](../the-altered-cortex/07-the-criteria-for-hallucination.md): "The instrument must
  be in the null". The scrambled and noise plants are that.

### The sources

Read, here or earlier today: the linked chapters of Cobos 2022, Bashivan 2019, Shin 2025, Garon 2026, Lurz 2021,
Michaiel 2019 and Skyberg 2025; Ding 2026's synopsis and Figure 2; the library records and the code linked above.

Being fetched (approved 2026-12-10), unread:

- Kay, Naselaris, Prenger & Gallant 2008: identification. Known through Research Notes chapter 9's line on its
  ranking by correlation ([chapter 8](08-holding-the-image.md)).
- Bressloff et al. 2001: known through Research Notes chapter 9's notes on its abstract.
- Portilla & Simoncelli 2000: its figures have arrived, its text has not; the families' words are chapter 7's.
- Pierzchlewicz et al. 2023: a developer with a learned image prior, to score on the same chart
  ([chapter 21](21-a-prior-on-the-developer.md)).

To fetch next, unread, titles as best known:

- Walther, Nili, Ejaz, Alink, Kriegeskorte & Diedrichsen 2016, "Reliability of dissimilarity measures for
  multi-voxel pattern analysis", NeuroImage 137: the cross-validated distance.
- Kaipio & Somersalo 2007, "Statistical inverse problems: discretization, model reduction and inverse crimes",
  J. Comput. Appl. Math. 198; Wirgin 2004, "The inverse crime", arXiv math-ph/0401050.
- Ermentrout & Cowan 1979, "A mathematical theory of visual hallucination patterns", Biological Cybernetics; Klüver
  1966, "Mescal and Mechanisms of Hallucinations".
- Christiansen et al. 2013, "Measuring transit signal recovery in the Kepler pipeline. I. Individual events";
  Rossant et al. 2016, "Spike sorting for large, dense electrode arrays": known signals planted in real recordings,
  in other fields.

## Potential, and what could break it

### What it could add

- A resolution with a known answer: the smallest plant the photographs show, by his eye and in bits on held-out
  metamers, for each form, frequency, lens and developer.
- Where the loss is. A plant that does not come back is lost in one of three places: under the trial's noise, by the
  recipe, or in the twin, which gives one activity to images that differ. The noiseless arm takes out the first.
  Within it the plant's reinvoke tells the other two apart: below 1, the recipe; near 1 with the form not seen, the
  twin. The last is his *"how lossy the twin is"*.
- Weight for what DOI's photographs do not show. If a pattern of DOI's size, form and frequency would have come
  through, its absence after DOI is evidence against it; if it would not have, its absence is no evidence
  ([Doing Science, chapter 2](../doing-science/02-no-bad-science.md)). That weight comes only from a plant the
  developer did not make, on trials after DOI too (the skeptic's case, 1).
- Chapter 7's words checked on a known answer: whether planted stripes land in the families that carry DOI's change,
  and whether gain alone, reliability alone or a blur land there too.
- A scale for DOI's numbers: DOI on the seven images' trials beside a plant of known size on the same trials, on the
  same reading; and what a plant of DOI's size does to identification.
- Toward the photograph of hallucination. The wave in the activity asks whether an activity pattern no image was
  used to make can appear in our photographs at all. If it does not come back at the strengths, frequencies and
  developers tried, this microscope as set cannot show a pattern of that form and size; a larger one, another
  frequency or another developer may.
- The scorecard. Each lens ([chapter 5](05-the-lens-settings-the-sweep.md)), correction
  ([chapter 2](02-cleaning-the-lens-the-floor.md)) and developer scored by the same chart. Whether it joins the
  scorecard is his to say (*"I am not sure this is part of the scorecard yet"*, 2026-12-10);
  [chapter 17](17-quantifying-the-microscope.md) keeps it apart for now.

### The skeptic's case

Queenie read this chapter's first version against the code. Her corrections are applied through the chapter. The
case against the idea is here, each point with the guard that could change the decision.

1. **One network makes the plant and develops it** (Queenie's; the inverse crime, named, unread). The plant lies in
   the developer's own range, so it comes back too well. My reading of what that leaves: a plant through the twin
   that does not come back was lost in the best case, and counts; one that comes back shows the best case only.
   Guard: a plant made by a twin the developer is not, and the wave in the activity, which no twin made.
2. **The held-out blocks split images** (Queenie's; I checked the kept order). The report's five blocks are cut in
   the kept order, which lists an image's trials together. A trial's two metamers stay in one block, but 4 of the
   seven images (29621, 22220, 14089, 34332) straddle two, as 3 of the 100 do in chapter 7. A plant through the twin
   is one change for every trial of its image, so a split image's held-out trials are scored by a fit that saw its
   plant, and the bits read too high; DOI's beside them the same way. Guard: one image held out at a time, both
   readings kept; the gap between them is the leak's size.
3. **Few metamers for many statistics.** On the seven, a reading is 140 metamers for 216 statistics. The seven are
   for looking; the 100 images are where a number is read. Chapter 7's 1.09 bits is on 992 and 971 trials of 100
   images, another reading than DOI on the seven. Every score is held out (Doug, 2026-12-10: *"You can but there's
   tons of overfitting. Check results after you get a match"*), and a plant that separates is checked by each heavy
   statistic alone and by eye.
4. **DOI's size is not only DOI's pattern.** The chart takes one number from DOI's comparison, D, never DOI's
   direction or form. Exact, for independent trials:

   ```
   E[D²]  =  |Δ|²  +  Σ_c ( s²_c,before / n_before  +  s²_c,after / n_after )

   Δ     DOI's change of the image's mean activity with the trials' noise averaged away, each cell in its σ
   s_c   cell c's spread from trial to trial of this image, in its σ, before DOI and after
   n     the image's repeats on each side: 10 before, 9 or 10 after
   ```

   Its picture: the measured size is DOI's change plus a floor that two averages of ten noisy trials show where
   nothing changed. testchart.py's docstring gives D as 14.0 to 22.5 over the seven images, from the stored means,
   beside about 14.7 for that floor if a cell's spread over one image's trials were its whole standard deviation
   (the builder's numbers; I have not re-derived them). D also carries whatever else changed between the two
   recordings, hours apart: the light, the time. So 1 × D may be well above any part of DOI's change that could be a
   pattern. Guard: `--halves`.
5. **The unit belongs to each lens.** Each lens measures D in its own cells' spreads, so k × D is larger for a
   noisier lens. To compare lenses the chart reports, beside k, the halves' part of D and, through the twin, the
   pattern's contrast in the twin's pixel units, which every lens on this scan shares. A lens chosen by the chart is
   still chosen with that one number from DOI's data, so his rule of 2026-11-03 applies: *"when there is a parameter
   that you choose that could really change the result, without justification you are in danger of overfitting"*
   ([Doing Science, chapter 2](../doing-science/02-no-bad-science.md)).
6. **Not faint at DOI's size.** If the contrast found is large, the pattern is no longer the faint one the idea
   names, and the screen leaves its range. The pages print each contrast as a share of the image's own, and the
   sweep keeps whether the twin's change doubles when the contrast does.
7. **A sum, the same for every trial.** A change added to a trial is a construction of ours, not a claim about how
   DOI acts. As built it is locked to the image, the kind that averaging keeps. Guards: the union plant, and the
   plant fresh each trial.
8. **The recipe.** Exact from the code (ours): each step adds the gradient blurred at 1 pixel (9 taps), so
   everything the recipe adds to the grey screen has passed the blur.

   ```
   period, pixels     2      3      4      6      10
   gain a step       0.01   0.11   0.29   0.58   0.82
   ```

   Its picture: detail at a 3-pixel period builds at about a ninth of the rate of smooth structure. The chosen
   frequency stays at or above the blur's half-amplitude period, 5.3 pixels (12 cycles a screen width); the wave an
   octave above it may fall below. The frame's finest period is 2 pixels. And at 1,000 steps the recipe has not
   finished: the seven images' population metamers read at DOI 0, 14 of 14, are marked not converged by plenoptic's
   stopping rule
   ([preview.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/preview.json)).
   Guard: a plant that does not come back is developed again at 3,000 steps and without the blur before it is called
   lost.
9. **One frequency, the twin's best.** The resolution is read at the grating the twin sees most. Guard: the octaves
   either side.
10. **The wave in the activity.** What coming back looks like is not known beforehand. Queenie's reading: a cell is
    raised by its own feature at its place, so the wave asks for more of the picture's structure in bands where it
    is high and less where it is low, not bright and dark stripes. The activity may also be one the twin gives no
    image; the recipe then draws its nearest, and the range check and the plant's reinvoke say how far that is. Her
    check by eye: the same wave at two phases half a period apart, side by side; bands that do not move with the
    phase are the recipe's. Either kind of photograph is a test of the camera, never a representation. Doug,
    2026-11-19: *"We can run white noise through thetwin or bizarre unfathomable mathematical patterns. These aren't
    normal and unless we can justify the activity given ... then it's hard to say we have it."*
11. **Identification is at its ceiling.** Before DOI, 66 of the seven images' 70 trials, and every trial of 48 of
    the 100 images, already rank their own image first by the twin's likelihood
    ([twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz)). First
    or not cannot see a small plant (*"I reject that this is binary"*, 2026-12-10). Guard: chapter 8's graded
    measures. Kay's correlation does not move when every cell of a trial is scaled alike and the likelihood does, so
    gain alone is read on both.
12. **The descriptor** averages over the crop and keeps no layout. A plant no family reads is a limit of the
    descriptor, not a lost plant; the eye is its check.
13. **The eye.** On a labelled page he knows which row is planted. Guard: the pages shown blind, at his word.
14. **The cells** (Queenie's). The 1,074 pass FEV 0.15 in both recordings, computed on the same test repeats the
    chart plants into ([loaders.py](../../../src/pipelines/digital_twin/data/loaders.py)). A trial's two metamers
    share the cells, so this touches only what D means: DOI's size on cells that stayed reliable after DOI.
15. **DOI and time, and the light.** A trial's two metamers share the trial, so time, the light's brief dips
    ([chapter 6](06-the-shutter-single-trial-metamers.md)) and the hours between the recordings sit under both
    alike. The chart is free of them, and for the same reason says nothing about them: DOI and time stay confounded
    by design, one recording each. The chart does not borrow chapter 7's time-alone end, whose two halves are cut in
    the kept order and so are two sets of images, not early and late (Queenie's; I checked
    [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py)).

Where I differ from her, one line each:

- She would hold out one image at a time in place of the blocks. I keep both readings: their gap is a measurement,
  and no variant is dropped.
- She cites the library's annotations of Cobos and Walker for mouse V1 lacking orientation hypercolumns. I did not
  find that note in those books, so the chapter does not say it.
- She gives a second oracle pair, on the floor-subtracted data. Its cell set is not named in the record, so it is
  left out.
- She asks for Kriegeskorte et al. 2009 on circular analysis. The note on the cells stands without it.

## Results

None yet.

What exists is precedent on other twins, not this chapter's result: Sprint 21's files
([through-and-back.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/through-and-back.npz),
[from-activity.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/from-activity.npz)), the
representable-patterns notebook and the reproducibility audit's known answers, linked under Published grounding.

## What it rules out, and what it does not

Nothing yet: it has not run. Run as built and with its known ends, it could rule out:

- that the developer erases a pattern of DOI's size, form by form at the frequency tried, if the plants come back at
  1 × D on single trials (for the developer's own plant, the best case);
- that DOI's fall in gain alone, or in reliability alone, gives chapter 7's after-DOI texture, if that plant at
  DOI's measured size reads near its zero toward after on chapter 7's fitted axis;
- that chapter 7's families mean something else on our metamers, if planted stripes and blurs land where Portilla &
  Simoncelli's words put them and the noise, scrambled and gain plants do not;
- that our photographs cannot show an activity pattern no image was used to make, if the wave comes back and moves
  with its phase.

It could not:

- say what is in the activity after DOI: the chart's patterns are ours;
- say the twin is right about V1, since a twin makes the plant and a twin develops it;
- call a plant lost for good: only at the strengths, frequencies and developers tried;
- tell DOI from time;
- reach outside the window the cells read, or below the frame's two-pixel period.

## Next

1. Review testchart.py against the skeptic's case, then run it as built on David's box: about an hour. It stops at
   the pages, shown to him.
2. `--halves`: the same run again.
3. The known ends not built, on the seven: scrambled, noise, gain alone, reliability alone, DOI's own average
   change, the noiseless arm and the range check.
4. One image held out at a time beside the blocks, and the graded measures of identity: both from the kept files,
   no new metamers.
5. A plant made by a twin the developer is not, and the trials after DOI.
6. The 100 test images, where numbers are read.
7. The planted patterns must also pass through [the corrector](26-the-corrector.md) before anything it shows after
   DOI is read.

Questions for him:

- May the twin at DOI+ make a plant, its own DOI change, without reading one?
- Would you like the planted pages shown to you blind, with the key kept apart?

Whether the chart joins the scorecard is asked again after the first pages.
