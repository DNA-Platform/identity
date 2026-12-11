# The algorithm: steps, blur, convergence

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

- *"are you sute the metamer algo isnt erasing detail that would help"*
- *"I am also willing to innovate on the metamer algorithm."*

He had asked before. Of the pale after-DOI fields the maps-together twin drew, as
[preview.py](../../../src/analyses/digital-discriminant-twin/preview.py) records it (2026-12-09): *"You almost got
something here. Maybe you need to explore a different metamer algorithm to cope with the DOI"*. Earlier on 2026-12-10
he asked whether we were erasing the details; that message opens [chapter 6](06-the-shutter-single-trial-metamers.md).

My reading (mine): the recipe can take detail off a single-trial metamer in three places.

- The blur: each step's gradient is blurred 1 px.
- The steps: the run stops at 1,000, whether it has converged or not.
- The twin: nothing finer than its 36 × 64 frame, or than it is sensitive to, can be drawn. No setting of the
  algorithm passes this one.

My offer, 2026-12-10: a run to settle both. The seven images' single trials at 3,000 steps against 1,000, both with no
blur; and no blur for all 100 images, then the same image-out LDA. If its separation rises above 1.09 bits, the blur
was erasing DOI-relevant detail.

What reading the library changed in my offer (mine):

- 3,000 against 1,000 at the 1 px blur too. From a blank start the blur slows fine detail and does not bar it, so the
  steps decide how much of it arrives (The account).
- Each trial's error trace kept and read by the pipeline's convergence gate. instantaneous.py keeps no trace now.
- On the October twins the same no-blur gain was seen on the seeds that made the metamers, and it did not reach a seed
  held out from the making (Results). So the held-out seed goes on the single trials before the gain is read as detail.
- The scrambled check redone at every new setting, and the LDA read with its known ends, image by image.

## Where it stands

**Status:** to do

One variant has run: no blur, on the seven reference images' single trials, at 1,000 steps
([chapter 6](06-the-shutter-single-trial-metamers.md)). Nothing else in this chapter has run. From what is kept, no
single-trial trace exists, and of the fourteen averaged-response metamers at the microscope's settings whose traces
were kept, **none met the pipeline's convergence gate** at 1,000 steps. A `--steps` flag is being added to
instantaneous.py today; it is not in the file as I read it.

## The account

### What the recipe does, part by part

From the code: [synthesis.py](../../../src/pipelines/metamer/synthesis.py) `cobos_batch`, through the lab's
`nnvision.legacy.featurevis.core.gradient_ascent`, as
[instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py) runs it.

- Start: blank, 0, the images' mean grey in the twin's units.
- Objective: each trial's mean squared error over the 1,074 cells, each cell in its own standard deviation over both
  recordings' training trials.
- Step: plain SGD at 100.
- The gradient: blurred every step by the lab's `GaussianBlur`, 1 px (a 9-tap kernel, reflected at the frame's edge).
- Between steps: nothing is done to the image (the trace recorder returns it unchanged); no clip.
- Stop: 1,000 steps.
- Kept: the image, its final error, its reinvoke. `cobos_batch` also returns each image's error every 10 steps;
  instantaneous.py discards it.

Exact, from those lines: with a blank start, plain steps and nothing done between them, every metamer is the blur of
the sum of its steps. So the blur's pass on one update bounds how fast fine structure enters. Computed from the
kernel, for a stripe of each period along one axis, away from the frame's edge:

```
period of the stripe                  share passed per update
8 px                                  0.73
4 px                                  0.29
3 px                                  0.11
2 px, the finest the frame can draw   0.014
```

A 2-px stripe enters at about a seventieth of its unblurred rate: slowed, not barred. **At fine scale the blur and the
steps are one question** (my reading): more steps let more of the slowed detail in.

Cobos's main text says the image is smoothed after each iteration (p. 3); his methods say the gradient is blurred
(p. 8). The pipeline follows the methods. Smoothing the image every step would blur each early step again at every
later one, so it would erase more.

### Where the 1 px and the 1,000 steps come from

Cobos et al. 2022 ([the paper](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)):

- the blur, p. 8: "We gaussian blur the gradient image (standard deviation = 2.5px) each iteration to avoid high
  frequency noise in the reconstruction", at the twin's 36 × 64;
- the steps, by a rule, p. 9: "Number of iterations used is chosen manually to be large enough that the optimization
  converges (1000 in our case)";
- the choice, A.5: two step sizes (100, 500) by nine blurs, picked by the reconstruction's structural similarity to the
  original image, across animals. Picked on the single-presentation validation images instead, it "would have resulted
  in picking sigma=3.5 which produces overly blurry reconstructions" (Fig. S3);
- in their [Fig. S3](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/15-sup-fig-s3-smoothing-sigma.md),
  by my eye, the watch at 0 and 0.5 px carries a fine checker that is mostly gone by 1 px.

Their choice compares the reconstruction with the image, which the second red rule of
[Doing Science](../doing-science/.cover.md) bars here. Ours was chosen another way.

Our 1 px, 2026-10-28 and 29 ([metamer-recipes](../../../src/analyses/metamer-recipes/.cover.md); the ruling in
[synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md)):

- on the pre-DOI twins of 33977 and 34452 on the stored Suite2P data, from each test image's repeats averaged;
- judged by a seed held out from the making: four seeds make each metamer, the fifth predicts its response, and the
  blur whose metamers it re-evokes best is chosen (Doug chose that test, 2026-10-28);
- the two twins chose 0.5 and 1.5 px; pooled, 1 px. Doug, 2026-10-29: *"Good for the fixed blur."*

By that ruling the blur is one constant a processing, so the microscope's twin (floor-subtracted, no map, his DOI
neuron, 1,074 cells) inherits 1 px without a test of its own. It was chosen on averaged responses, never on a single
trial.

The lab since, at our frame (Ding et al. 2026,
[the paper](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md), methods
pp. 15-16; their images "downsampled to 64 × 36"):

- MEIs: a gradient blur of σ = 1.0 every step "To mitigate high-frequency artifacts", SGD at 1.0 for 1,000 iterations;
- VEIs: the same blur, 3,000 iterations, "a learning rate of 1,000 for the first 2,000 iterations and decayed to 100
  for the last 1,000 iterations. This learning rate decay helped to further mitigate the occurrence of high-frequency
  artifacts";
- with that blur they report a V1 subfield that "encodes a shift-tolerant high-frequency texture" (abstract).

Walker et al. 2019 ([the paper](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md),
methods): high frequency noise is "particularly prominent at the beginning of the gradient ascent procedure". So they
blur the image every step, "starting with large value of standard deviation, and gradually decreasing over
iterations", and average four networks, which "helps to reduce high frequency noise".

### Where in a single trial the detail is painted (my reading)

[Doing Science](../doing-science/.cover.md) asks that an objective's result be read beside its do-nothing and trivial
answers. For a single trial the trivial answer is the image that was shown: the twin's response to it fits the trial
only so far.

- A metamer that fits the trial better than the shown image does has passed what the image explains.
- The steps after that point paint the trial's departure from its image, with the twin's own error: the trial's
  noise, and whatever else it carries.
- If hallucinations are independent of the image, as Doug suggested ([chapter 6](06-the-shutter-single-trial-metamers.md)),
  they are painted there, late in the run.

On averaged responses Cobos's recipe passed the shown image's fit by step 20 to 40 (the October 33977 twins,
[metamer-recipes](../../../src/analyses/metamer-recipes/.cover.md)). Where a single trial passes it is not measured.

So the question whether the algorithm erases detail is sharpest for the late steps, at fine scale.

### The variants

Every one is to be built and scored; none is the choice (Doug, 2026-12-10: *"We explore everything!!"*).

Each is scored on one card: his eye; the image-out LDA in bits with its known ends ([chapter 7](07-what-the-distortion-is.md));
the reinvoke on the making seeds and on a held-out seed; the convergence gate; the step at which a trial passes its
shown image. FEV, the lab's oracle, FEVE, reliability, validation and identification belong to the twin and the
activity, which a change of algorithm leaves as they are.

The steps:

1. 1,000 against 3,000, the length of Ding's VEI schedule, on the seven images' single trials, with the 1 px blur and
   without. Each trial's trace kept and read by the gate (`converged` in synthesis.py: plenoptic's stopping rule, a
   change under 1e-4 over the last 50 steps, applied to the relative change, which is ours). Franke et al. 2022's
   5,000 steps, as synthesis-recipe.md records them, are the far end if 3,000 still falls.
2. Cobos's other step, 500, at 1,000 steps: the second of his A.5 pair, which goes further in the same count.
3. Ding's schedule shape: the last third of the run at a tenth of the step, 100 then 10. The ratio's transfer is ours.
4. Until the gate passes: each trial kept where it stood once its trace meets the gate, as `recipes.Discrepancy` keeps
   an image at its level (ours; plenoptic stops on its rule, the `mei` package only on a count).
5. The step at which a trial passes its shown image: the shown image's error to the trial as the level, the trace
   against it. The level is `Discrepancy`'s in [recipes.py](../../../src/analyses/metamer-recipes/comparison/recipes.py),
   Morozov's discrepancy principle as that file names it. A number on the activity. And by eye, the trial at that step
   beside the full run. As a stop it under-drew by his eye on averaged responses and was set aside; here it measures.

The blur:

6. No blur on all 100 images, read by the same image-out LDA beside time alone and the shuffled zero (my offer).
7. Cobos's small blurs on single trials, 0, 0.5, 1 and 1.5 px, judged as the 1 px was: four seeds make, the fifth
   judges ([scores.py](../../../src/analyses/metamer-recipes/comparison/scores.py), `neural`).
8. Coarse to fine: the gradient blur shrinking over the run, by the lab's own `GaussianBlur(sigma, decay_factor)`.
   Walker anneals the image blur; Portilla & Simoncelli 2000's coarse-to-fine synthesis, as plenoptic's `MetamerCTF`
   describes it, "is similar to optimizing with a blurred version of the objective function and gradually adding in
   finer details". The schedule on the gradient is ours.
9. The paper's other sentence: the image smoothed after every step. It erases more; on the card it marks how far a
   blur moves the reading.
10. The lab's up-state recipe on single trials: step 10, 500 steps, blur 0.75 px, jitter 1, contrast fixed at 0.2
    (cajal/microns-vei-2025, as synthesis-recipe.md records it). It is wired in preview.py as `--lab-upstate`, not in
    instantaneous.py.

Beyond the blur and the steps, one line each:

11. A learned prior in place of the blur: EGG (Pierzchlewicz et al. 2023), installed from sinzlab/energy-guided-diffusion.
    Cobos on generative models (p. 8): it "adds a heavy natural bias on the type of reconstructions we are able to
    produce", the risk for a photograph of something not in nature.
12. The objective: Bauer, Margrie & Clopath's Poisson loss, ported in recipes.py (`bauer`). Cobos tried cosine
    similarity and pixel jitter; they "did not have much effect" (A.5, footnote).
13. The page: each metamer is drawn bicubic at about 2.5 screen pixels a twin pixel, through its 2nd to 98th
    percentile. A redraw pixel for pixel, full range, from the kept files, costs no compute.

### Where it runs, and its size

All on David's box. The rate is measured once, on the box (run-20261210-0004): 992 single trials at 1,000 steps in
12.2 minutes, about 0.74 ms an image-step. Every size below is extrapolated from it, not measured.

```
variant                                              trials    steps    about
the seven images, one blur                              139    3,000     5 min
the seven images, both blurs                            278    3,000    10 min
the cells scrambled, the same settings                  139    3,000     5 min
no blur, the 100 images                               1,963    1,000    24 min
no blur, the 100 images                               1,963    3,000    73 min
four seeds make, the seven images, four blurs           556    1,000     6 min
```

Trials: 70 before DOI and 69 after for the seven images; 992 and 971 for the 100. Four seeds are taken at four fifths
of the five seeds' rate.

- instantaneous.py as it stands also makes the after-DOI trials read at DOI+ (its `READINGS`), half as many again.
  That reading is off the pages at his word (*"can you please not use this control"*, 2026-12-10). Whether it is made
  at all waits on his ruling.
- The texture statistics and the LDA as they ran today: features.py a few minutes, investigate.py seconds.
- Glue, ours, in the analysis folder, src/pipelines untouched: keep each trace in instantaneous.py; point features.py
  and investigate.py at a variant's file (they read `instantaneous.npz` only); four seeds for the making.
- Whether the box is up was not checked here.

### Sources read for this chapter

Papers in the library, at least abstract and methods:

- Cobos et al. 2022: the PDF's abstract, the main text on the inversion (p. 3), methods (pp. 8-9), supplementary A.3
  to A.5 and Figs. S2 to S4; the library's chapters on its methods, Fig. S3 and the inversion.
- Ding et al. 2026: the abstract; methods pp. 15-16, the MEI and VEI generation.
- Walker et al. 2019: the abstract; methods, the synthesis of stimuli.

Installed code, read in `.venv`:

- nnvision's featurevis `gradient_ascent` and its ops `GaussianBlur` (with `decay_factor`), `Jitter`, `FourierSmoothing`;
- plenoptic 2.1.0's `_loss_convergence` and the `MetamerCTF` docstring;
- egg's `diffusion.py` (its first lines) and its install record.

Our own: synthesis.py; synthesis-recipe.md; the metamer-recipes cover, recipes.py and scores.py; instantaneous.py,
preview.py, the features.py and investigate.py docstrings and the
[analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md);
[research notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md); Doing Science. The kept files
read are named under Results. The VEI schedule in today's reader file (vei.json) was checked against Ding's PDF.

Named only, none in the library, unread by me: Olah, Mordvintsev & Schubert 2017 (Cobos's reference for the blur);
Portilla & Simoncelli 2000 (through plenoptic's docstring); Morozov 1966 and Engl, Hanke & Neubauer 1996 (through
recipes.py); Pierzchlewicz et al. 2023 (EGG; its code is installed); Franke et al. 2022 and Bauer, Margrie & Clopath
2026 (through synthesis-recipe.md).

### To fetch, at Doug's word

Not in the library, unread:

- Olah, Mordvintsev & Schubert 2017, *Feature visualization*, Distill: Cobos's source for the blur.
- Portilla & Simoncelli 2000, *A parametric texture model based on joint statistics of complex wavelet coefficients*,
  IJCV: the coarse-to-fine synthesis behind variant 8.
- Engl, Hanke & Neubauer 1996, *Regularization of Inverse Problems*: stopping an iteration as a regularizer, behind
  the steps' variants, 1 to 5.
- Pierzchlewicz et al. 2023, *Energy guided diffusion for generating neurally exciting images*: variant 11. Its 2.1 GB
  checkpoint is a download too.

## Potential, and what could break it

### What it could add

- Resolution where the photograph is. A single trial's departure from its image is painted late (my reading). If the
  run stops early, or the blur slows its fine part, the microscope loses resolution exactly where a photograph of
  hallucination would be.
- The 1.09 bits were read through one setting of the recipe. Three of the four statistics [chapter 7](07-what-the-distortion-is.md)
  names image by image are at the finer of its two scales, the band the blur slows more (my reading).
- Following the paper. Cobos set his steps by a rule, that the optimization converges. On our twins the kept traces do
  not meet our gate at 1,000 (Results), so the paper's rule asks for more.
- The lab's newest schedule runs 3,000 steps at the same frame and blur, and found high-frequency texture in V1 with it.

### The skeptic's case

1. A gain on the twin that made the metamer is a fit, not the cells' detail. It is what the optimizer maximizes. On
   the October twins the no-blur gain on the making seeds did not reach a held-out seed (Results).
2. Fine detail can be the twin's artifact. Cobos, Ding and Walker each blur against high-frequency noise; in Cobos's
   Fig. S3 the unblurred watch wears a fine checker (my eye).
3. Fine detail can be the trial's noise. After DOI the responses are less reliable: the lab's oracle per cell, median
   0.460 before DOI and 0.428 after, image-driven variance ×0.64 (on the 931 matched cells as stored, deconvolved
   amplitude, no map, not floor-subtracted; research notes, chapter 10). That is part of how DOI acts, but a rise in
   bits would then say more of the departure comes through, not what kind.
4. DOI and time are confounded by design: one recording each. Time alone is measured only within the recording before
   DOI, so under every variant time alone is read beside DOI.
5. The microscope's light and DOI's gain. Both shrink the targets after DOI: on the stored events the light falls
   ×0.82 across the day, and the mean response ×0.83 (the 931 cells). The reader draws a smaller target at lower
   contrast; the features' crop takes size out ([chapter 7](07-what-the-distortion-is.md)). Correcting the light is
   [chapter 2](02-cleaning-the-lens-the-floor.md)'s subject.
6. Parity of convergence. The after-DOI objective is smaller from the first step (Results), so one step count need not
   leave the two recordings equally converged. The gate reads each recording on its own.
7. More steps can draw more noise. The scrambled targets at the same settings show what the twin draws for activity
   with no image.
8. The frame bounds every variant: 36 × 64, a 2-px stripe the finest. No algorithm draws what the twin cannot see.
9. A rise in bits can be chance. It is read image by image against today's reading, beside the shuffled zero and time
   alone (the paired reading is ours).

### The known ends and controls that guard it

- The cells scrambled: made at 1 px and 1,000 steps only.
- Time alone, the recording before DOI's first half against its second: in investigate.py.
- The labels shuffled within each image: in investigate.py.
- A seed held out from the making: in metamer-recipes, never yet on single trials.
- The shown image's own fit: in recipes.py and scores.py, never yet on single trials.
- His eye, which stands over mine.

## Results

### Without the blur, the seven images' single trials

From [chapter 6](06-the-shutter-single-trial-metamers.md), checked against
[instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)
and its `-no-blur` sibling. Reinvoke: r over the 1,074 cells between the twin's response to a trial's metamer and the
trial's activity, both recordings read at DOI-, the median over trials:

```
              with the 1 px blur    without    trials higher without    trials with a lower error without
before DOI          0.611            0.617      56 of 70  (80%)               57 of 70  (81%)
after DOI           0.614            0.624      62 of 69  (90%)               61 of 69  (88%)
```

The error is the recipe's own: the mean over the 1,074 cells of the squared error, each cell in its standard
deviation.

Measured on the making twin, so it says the recipe fits a trial a little more closely without the blur.

### Convergence, from the traces that were kept

No single-trial trace was kept. The seven reference images' metamers of their averaged responses were kept with
theirs, at the microscope's settings: the no-map DOI neuron twin, 1,074 cells, floor-subtracted data, the 1 px blur,
1,000 steps, both recordings read at DOI-
([metamers.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/metamers.npz)).

```
the 14 metamers, 7 before DOI and 7 after
met the gate                                  0 of 14
the error's fall over the last 50 steps       0.07% to 0.79%, median 0.12%      (the gate: under 0.01%)
the error's fall over the last 500 steps      1.3% to 7.3%
```

Most of the fall comes early: before DOI the error drops from 0.38-1.09 at the first step to 0.12-0.38 by step 100.
After DOI the first step's error is 0.16-0.63, smaller than before DOI's: the parity point in the skeptic's case.

The October twins show the same. On 100 images each, averaged responses, Cobos's recipe at step 100 and 1 px met the gate for
0 of 100 on both Suite2P twins; the change over the last 50 steps had a median of 0.08% (33977) and 0.17% (34452). At
his other step, 500, 1 of 100 met it on 33977.

### The October blur sweep: the making seeds against a held-out seed

The pre-DOI twins of 33977 and 34452 on the stored Suite2P data, 100 test images, each image's repeats averaged; seeds 0
to 3 make the metamers, seed 4 judges
([33977 scores](../../../src/analyses/metamer-recipes/artifacts/33977-suite2p/scores.json),
[34452 scores](../../../src/analyses/metamer-recipes/artifacts/34452-suite2p/scores.json)).

```
images with a higher reinvoke without the blur than with 1 px, of 100
                          on the making seeds    on the held-out seed    held-out change, median
33977, pre-DOI twin              98                      52                   +0.0001
34452, pre-DOI twin              96                      23                   -0.0033
```

On averaged responses the no-blur gain **did not reach a seed held out from the making**.

The held-out seed's reinvoke, median over the 100 images, at each blur (step 100); the shown image's own is beside it:

```
blur, px          0       0.5     1       1.5     2.5     4      the shown image
33977           0.624   0.624   0.622   0.621   0.610   0.564       0.543
34452           0.728   0.730   0.732   0.732   0.725   0.672       0.648
```

The held-out seed separates the large blurs and barely the small ones: on averaged responses, 0 to 1.5 px lie within
0.004 of each other.

### By eye (mine)

The clock without the blur ([page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-93269.png))
beside the recipe's ([page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-93269.png)):
the same layout in every trial; the dial a finer, denser lattice of dots, and fine ripples across the field, before
DOI and after alike. No reading of his is recorded for these pages.

## What it rules out, and what it does not

It rules out:

- That the recipe's metamers had converged by our gate at 1,000 steps, in every case whose trace was kept: the 14 at
  the microscope's settings and 100 on each October Suite2P twin. They had not.
- Fine detail entering at its full rate under the blur. Exact from the code: a 2-px stripe passes 0.014 a step.
- Reading the no-blur reinvoke gain as detail the cells carry. On the making seeds it is a fit; on averaged responses
  the same gain did not reach a held-out seed.

It does not rule out:

- That the blur or the 1,000 steps erase DOI-relevant detail. The LDA without the blur has not run.
- That 3,000 steps change the picture. An objective still falling by 0.1% in 50 steps need not change what the eye
  sees.
- Anything about a single trial's convergence: no single-trial trace was kept.
- That the October results carry over to single trials: they are on other twins and averaged responses.
- Another twin or dataset: this is the no-map DOI neuron twin on 33977's floor-subtracted Suite2P data.

## Next

1. Keep each single-trial metamer's trace in instantaneous.py, with the `--steps` flag being added (glue, ours).
2. My offer, refined, on David's box (about 1 to 2 hours in all, extrapolated, most of it the 100 images):
   - the seven images' single trials at 3,000 steps against 1,000, at 1 px and with no blur, each trace read by the
     gate; the pages by eye first;
   - the cells scrambled at the same settings;
   - no blur on all 100 images, at the step count the seven settle, then features.py and the image-out LDA beside time
     alone and the shuffled zero, read image by image against today's 1.09 bits;
   - the held-out seed on the seven images' single trials at 0, 0.5, 1 and 1.5 px;
   - the step at which each trial passes its shown image, from the kept traces.
3. Then the rest of the variants above, each scored on the same card and kept in this chapter.
4. Papers to fetch, at his word: the list above.

Questions for Doug:

- Should these runs also make the after-DOI trials read at DOI+, kept off the pages?
- What would you add to the algorithm beyond these variants?
