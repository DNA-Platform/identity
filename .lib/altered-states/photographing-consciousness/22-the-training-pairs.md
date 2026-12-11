# The 4,741 training pairs

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10, of the single-trial metamers and their texture statistics
([chapter 7](07-what-the-distortion-is.md)):

> *"If there is an effect in theese metamers, it is weak"*

My offer, the same day (mine):

> 4,741 training images were shown in both recordings, each once in each. So the training trials give 4,741
> before/after pairs, which would measure this weak effect precisely and pick cleaner examples. It wouldn't make the
> effect any stronger.

What reading the library and the trial tables changed in it (mine):

- The catch: the twin was trained on every one of these trials. Its metamers of them are in-sample. A held-out
  reading needs twins trained without the pairs they develop: cross-fitted halves, or folds.
- The validation tier has 97 more pairs, which the twin never trained on.
- "Precisely" has two parts. Chapter 7's headline number already sits within about a tenth of a bit over its 100
  images. What the pairs add is reach over 4,741 other images, precision where chapter 7 is thin, DOI's course minute
  by minute, and its route through the level of the activity.
- "Cleaner examples" becomes exemplars. Doing Science bars picks. Thousands of pairs let exemplars be drawn anywhere in
  the population, each one image before and after.
- A pair's two trials share their place in one replayed sequence, 188 minutes apart.
- In every pair the after trial is its image's second showing in these recordings.

## Where it stands

**Status:** idea

Offered on 2026-12-10; nothing has run. The counts check out in the trial tables.

The plan starts on the activity: how far the twin's fit to its own training trials reaches, measured before any pair's
metamer is read.

## The account

### The pairs, in the trial tables

Read here in seconds from the trial tables of the image recording before DOI
([12-1](../../data/33977-suite2p/33977-12-1-1-19-7/meta/trials)) and after
([17-3](../../data/33977-suite2p/33977-17-3-1-19-7/meta/trials)): `tiers`, `frame_image_id`, `trial_idx`,
`frame_trial_ts`.

```
tier          trials before DOI    trials after DOI    images in both
training           4,873                4,768               4,741
validation           100                   97                  97
test                 992                  971                 100
```

- Each training and validation image is one trial in its recording. No image is in two tiers, in either recording.
- The two recordings replay one sequence. At each of the 5,801 trial indices present in both, the image is the
  same. So a pair's two trials share their place in the order shown.
- In time, the after trial of every pair comes 188.1 minutes after its before trial (188.07 to 188.17). It sits at
  the same minute of its own recording to within seconds (−2 to +4 s; the timestamps are whole seconds).
- 132 training images are only in the recording before DOI and 27 only in the one after: their trial is missing from
  the other. They pair with nothing.
- [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md) counted the same 4,741, 97 and
  100 on 2026-12-05.

### What a training trial is to the twin

The microscope's twin ([chapter 1](01-the-microscope.md)): his DOI neuron at 0 and 1, no map, the 1,074 cells at FEV
0.15 of the floor-subtracted 33977 Suite2P data, five seeds as one ensemble.

[discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py) `join` builds what it
trains on:

- both recordings' training trials in one random sampler, every batch mixing the two states;
- both validation tiers to stop training (the lab's early stopping);
- the test trials held out.

The floor-subtracted data keep the delivered tiers:
[floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py) writes new responses and copies
every other file.

So **the twin was trained on every trial of every pair**: the before trial at DOI 0, the after trial at DOI 1.

In the lab's design, the images shown once are what a twin trains on. Read in the library:

- Lurz et al. 2021 ([methods](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/04-methods.md)):
  100 images shown 10 times each are the test set; the rest split into 4,500 training and 500 validation images.
  Performance is measured on the repeated test images.
- Walker et al. 2019
  ([methods](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/04-methods.md)): 5,000
  unique images and 100 repeated 10 times; the 5,000 split 4,477 and 523; the test set is the repeats.
- Cobos et al. 2022
  ([methods](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/04-methods.md)): "5000 natural
  images shown once"; the twin trained on 4,500 of them and validated on 500. The reconstructions are of the repeated
  images the twin did not train on, the single-trial ones of
  [Fig. S2](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/14-sup-fig-s2-trial-consistency.md)
  too.

My reading: in each, a twin is judged on images it never trained on. Our metamers of the test trials are made that
way. A metamer of a training trial is made outside it.

### How being trained on a trial can bend a pair (my reading)

Two ways, in opposite directions.

1. Toward more distortion after DOI. Both trials are read at DOI 0. The before trial was fitted at DOI 0, the state it
   is read in; the after trial was fitted at DOI 1. If the twin learned part of each trial's own noise, a before
   trial's metamer can come out nearer its image for that reason alone.
2. Toward less. DOI enters this twin as one learned offset on each first-layer feature (Research Notes, chapter 10,
   rung A of the ladder). So nearly all the twin learns of an image is shared by the two states. Fitted to both trials
   of a pair, it pulls its picture of the image toward both, and the pair's two metamers toward each other.

Which wins, and by how much, is not known. So it is measured on the activity first (variant 0 below), and the
in-sample reading is only read beside a held-out one.

The LDA's held-out blocks do not cure it. They keep trials out of the discriminant's fit, not out of the twin's.

### What "precisely" can buy (measured here today)

Chapter 7's reading of the test trials, the image taken out: 1.09 bits a trial. Measured on Portilla & Simoncelli's
216 statistics of 992 single-trial metamers before DOI and 971 after, the 100 test images, every trial held out.

For this chapter I resampled its kept held-out scores
([image-out-scores.npz](../../../src/analyses/digital-discriminant-twin/investigate/image-out-scores.npz)), in
seconds: a bootstrap over the images, as scipy's documentation describes the bootstrap, applied here by me. The 100
images were drawn with replacement 10,000 times, each with all its trials in both recordings; the discriminant was not
refitted:

```
bits a trial, the image taken out                          1.09
95% of the resamples over the 100 images                   0.99 to 1.20
images whose trials after DOI score above their
  trials before DOI, each image's mean score               97 of 100
one trial's score, standard deviation                      2.02 before DOI    2.18 after
the two recordings' mean scores, apart                     2.18
```

My reading:

- The headline is already pinned to about a tenth of a bit, over these 100 images.
- One trial's score spreads about as far as the two recordings' means lie apart: the change is weak in a single
  trial, which is where his eye reads it. More pairs narrow the estimate; they do not narrow a trial. What they give
  is **a more certain weak effect, not a stronger one**.
- So the pairs can buy:
  - reach: the same reading on 4,741 images the test set does not contain, 47 times its images;
  - precision where chapter 7 is thin: the smaller families, and the statistic-by-statistic counts over 100 images;
  - DOI's course in time, minute by minute;
  - DOI's route: how much of the change in the pictures travels with its change in the activity's level;
  - exemplars drawn from thousands, each one image before and after.

### The variants

Every one is to be built and scored; none is the choice (Doug, 2026-12-10: *"We explore everything!!"*). Each goes on
the microscope's scorecard ([chapter 17](17-quantifying-the-microscope.md)'s standard figure) and before his eye.

#### The twins

0. The fit, on the activity, first. The microscope's twin's single-trial correlation at DOI 0, each cell over trials,
   averaged over the 1,074 cells: on the training trials before DOI and after, beside the validation trials (never
   trained on, used only to stop training) and the test trials. The gap from training to validation, in each
   recording, is how far the pairs are in-sample. The difference between the two gaps is the first bend above. The
   after trials read at DOI 1 would complete it; that reader waits on his ruling.
1. The 97 validation pairs, through the microscope's twin as it is. They never trained it; they only told it when to
   stop. A small held-out set of pairs today, with no new twin: 194 metamers.
2. In-sample: all 4,741 training pairs through the microscope's twin, 9,482 metamers. Read only beside the held-out
   variants; the difference is the in-sample bend, measured.
3. Cross-fitted halves. The pairs split in two, alternate pairs in the order shown, so each half spans the whole
   recording. Each half's twin trains on the other half's pairs, both trials, the 159 unpaired training trials and
   the validation tiers as now; five seeds as one ensemble. Each twin develops only the pairs it never saw, so a pair's
   two trials always come from one twin. Each twin also develops the test trials.
4. Cross-fitted fifths: the same with five folds of 948 or 949 pairs, each twin on four fifths. Nearer the
   microscope's twin in data.
5. Ten folds, the far end: each twin on nine tenths.
6. The halves again on a second split, drawn at random, for the spread the split itself brings.

What each twin trains on, in trials:

```
the microscope's twin     9,641
a half's twin             about 4,900
a fifth's twin            about 7,740
```

Cross-fitting by that name is not in the library (To fetch). Its grounding here is the published design above: a twin
is read on images it never trained on. Garon, Keeley & Williams 2026, the library's nearest case of a model's quantity
compared across conditions, choose their κ by cross-validated likelihood on held-out data over several random folds
([methods](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/04-methods.md),
§4.4.2, as the library's book gives it).

#### The developer

Cobos's recipe as [chapter 6](06-the-shutter-single-trial-metamers.md) runs it: the grey start, the gradient blurred
1 px, 1,000 steps. Both trials of each pair read at DOI 0, the literal. The recipe's own variants
([chapter 18](18-the-algorithm.md)) apply to the pairs as to the test trials.

#### The readings

On each twin's pair metamers: Portilla & Simoncelli's 216 statistics
([features.py](../../../src/analyses/digital-discriminant-twin/features.py)), then the imaginary-representation
report's LDA ([discriminant.py](../../../src/analyses/discriminant-analysis/discriminant.py) `fitted`, `blocks`), as
chapter 7 reads them.

a. As measured, each metamer on its own. Each image is once on each side, so which images were shown is the same in
   both recordings and only adds spread (my reading). Held out in five contiguous blocks of pairs in the order shown.
   A pair's two trials share their place, so they always fall in one block, and the fit that scores a pair never saw
   its image.
b. The image taken out. With two trials an image, the image's mean is the pair's own: each trial is read against its
   partner, half the pair's difference each way. It is chapter 7's operation on fewer trials. Whether it stands under
   the second red rule of [Doing Science](../doing-science/.cover.md) is his to say (Next).
c. Family by family, in Portilla & Simoncelli's words
   ([families.py](../../../src/analyses/digital-discriminant-twin/families.py)).
d. Statistic by statistic, pair by pair: the share of the 4,741 pairs with more of it after DOI. Wilcoxon signed-rank
   over the pairs (scipy's), Benjamini-Hochberg at 0.05 over the 216, as chapter 7 did over 100 images. Walker et al.
   2019 test their paired comparison in vivo with the same test (methods).
e. Minute by minute: each pair's held-out score against its minute. Both trials share the minute. The after trial's
   minute is also its time since the injection, plus 23 to 57 minutes: the injection fell in the 34 minutes between
   the spontaneous recordings ([chapter 15](15-time-and-doi.md)).
f. Through the level: the pairs grouped by their own change in level, each trial's mean response over the 1,074 cells,
   after over before, and the reading within each group. One named variable (ours). It asks how much of DOI's change
   in the pictures travels with its change in level.
g. The recipe's check, the reinvoke, on the pairs beside the test trials' (median r 0.599 before DOI, 0.590 after,
   over the 1,074 cells; chapter 6). A number on the activity: did the recipe meet the pairs as it met the test
   trials?

#### The exemplars (my refinement of "cleaner examples")

- Doing Science: an example is a result only if it is exemplary, "never an outlier or a pick", with its place in the
  population and the population's number beside it ([Doing Science](../doing-science/.cover.md); Doug, 2026-11-03:
  *"You can show examples but you can't cherry pick from the data"*).
- So every pair laid out by its held-out score, as
  [along.png](../../../src/analyses/digital-discriminant-twin/investigate/along.png) lays out an image's trials.
  Exemplars are drawn at the population's quantiles, the median pair first.
- A pair side by side is one image before and after: a correspondence the experiment fixes. Doing Science's rule on
  alignment names "the same image shown".
- Beside them: a random draw of pairs, and the most reversed pairs (a known end, below).
- The light flagged: 79 of the 4,741 pairs have a trial below its recording's 1st percentile of light (the mean of the
  four fields, from
  [ruler-by-trial.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/light-ruler/ruler-by-trial.npz),
  read here).
- His eye reads them, and his reading stands over mine.

### Where it runs, and its size

On David's box, all but the readings. Nothing here needs the lab's computers. Whether the box is up was not checked.

The rates are measured once on the box; every size below is extrapolated from them:

- the recipe, about 0.74 ms a target a step: 992 single trials at 1,000 steps in 12.2 min
  ([run-20261210-0004](../../../runs/run-20261210-0004-hallucination-hunt/log.txt));
- the microscope's twin, 2 to 3 min a seed ([run-20261209-2107](../../../runs/run-20261209-2107-floor-sweep/log.txt)).

```
part                                                 targets     about
0. the fit on the activity                                 -     a minute
1. the 97 validation pairs                               194     3 min
2. in-sample: the pairs' metamers                      9,482     2 hours
3. halves: two twins, five seeds each                      -     20 to 30 min
   the pairs, each by the twin that never saw it       9,482     2 hours
   the test trials, through both twins                 3,926     50 min
4. fifths: five twins, five seeds each                     -     50 to 75 min
   the pairs                                           9,482     2 hours
   the test trials, through all five                   9,815     2 hours
the cells scrambled, for the pairs, a twin variant     9,482     2 hours
the texture statistics, a variant's pairs              9,482     about 3 times features.py's few minutes
the readings and their pages, here                         -     seconds each, as investigate.py
```

- A twin on fewer trials is taken at the full twin's time a seed.
- Ten folds: about 2 hours of training, and the same 2 hours of pair metamers.
- The scrambled check exists today for the seven reference images only
  ([run-20261210-0059](../../../runs/run-20261210-0059-scrambled-check/log.txt)).
- instantaneous.py as it stands also reads the after-DOI trials at DOI+, half as many again. That reader is off the
  pages at his word (*"can you please not use this control"*, 2026-12-10); whether it is made waits on his ruling.

### The code to reuse

Ours and the lab's, by path; src/pipelines is imported, never edited.

- The twin: [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py) `join`,
  `seeds_of`, `fit`; the lab's trainer through [train.py](../../../src/pipelines/digital_twin/twin/train.py).
- The recipe: [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py), through
  [synthesis.py](../../../src/pipelines/metamer/synthesis.py) `cobos_batch`; its `scrambled` check.
- The readings: [features.py](../../../src/analyses/digital-discriminant-twin/features.py);
  [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py) `held_out`, `two_histograms`;
  [discriminant.py](../../../src/analyses/discriminant-analysis/discriminant.py) `fitted`, `blocks`;
  [families.py](../../../src/analyses/digital-discriminant-twin/families.py);
  [exemplars.py](../../../src/analyses/digital-discriminant-twin/exemplars.py).
- The light: [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)'s ruler by trial, every
  trial of both recordings in the dataset's file order.
- The zeros and tests: scipy 1.17.1's `permutation_test` (`permutation_type` "samples" and "pairings") and `wilcoxon`,
  installed.

Glue, ours, in the analysis folder:

- a fold's pairs held out of `join`'s training tier in both recordings, named in the twin's folder and checkpoint as
  its other variants are (`VARIANT`);
- instantaneous.py's targets taken from the training or validation tier and matched into pairs by image (its
  `trials_of` reads the test tier only);
- features.py, investigate.py and families.py pointed at a variant's file (they read `instantaneous.npz` only);
- the pair readings: blocks of pairs, the two zeros, the minute curve, the level groups, the exemplar page.

### Sources read for this chapter

Papers in the library, through the library's chapters of each, at least abstract and methods:

- Lurz et al. 2021: abstract; methods (the split, training and evaluation); results (performance still rising with the
  number of images at 17.5k); [Fig. 3](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/12-fig3-end-to-end-performance.md).
- Walker et al. 2019: abstract; methods (the stimuli, the split, the oracle, the paired Wilcoxon test).
- Cobos et al. 2022: abstract; methods (stimuli, the encoding model, the inversion); Fig. S2.
- Michaiel, Parker & Niell 2019
  ([the paper's book](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md)):
  the summary and highlights; methods.
- Garon, Keeley & Williams 2026: abstract; methods through §4.4.2.

Installed, read in `.venv`: scipy 1.17.1's documentation of `permutation_test`, `wilcoxon` and `bootstrap`.

Our own: discriminant_twin.py, instantaneous.py (its docstring and `trials_of`), features.py and investigate.py,
discriminant.py's `blocks` and `fitted`, floor_dataset.py's docstring, light_ruler.py, the pipeline's `Scan.trials`;
Research Notes chapter 10 (the counts, the reliability per cell, the ladder); Doing Science; chapters 1, 6, 7, 8, 15,
17 and 18 of this book; the three run logs linked above. Data: the trial tables of both image recordings, the kept
image-out scores, the light by trial.

Only named, not read:

- Stringer et al. 2019: the library has [its cover](../../papers/harris--stringer~~high-dimensional-geometry-of-v1-population-responses-2019/.cover.md),
  not the paper.
- Sahani & Linden 2003, as Research Notes chapter 10 names it; Efron & Tibshirani 1993, Fisher's *The Design of
  Experiments* and Wilcoxon 1945, as scipy's documentation names them.
- Kay et al. 2008: its abstract only, as [chapter 8](08-holding-the-image.md) quotes it.

### To fetch, at Doug's word

Not in the library, unread. Author, year and title as best known:

- Kriegeskorte, Simmons, Bellgowan & Baker 2009, "Circular analysis in systems neuroscience: the dangers of double
  dipping", Nature Neuroscience: data read through a selection or a fit made on the same data. Not in the library,
  unread.
- Chernozhukov et al. 2018, "Double/debiased machine learning for treatment and structural parameters", The
  Econometrics Journal: cross-fitting by that name. Not in the library, unread.
- Stringer, Pachitariu, Steinmetz, Carandini & Harris 2019, "High-dimensional geometry of population responses in
  visual cortex", Nature: the paper itself, for cross-validated PCA on two presentations of each image (its design as
  I remember it; not confirmed in the library). Not in the library, unread.
- Homann, Koay, Chen, Tank & Berry 2022, "Novel stimuli evoke excess activity in the mouse primary visual cortex",
  PNAS: a first showing against later ones in mouse V1. Not in the library, unread.
- Frenkel et al. 2006, "Instructive effect of visual experience in mouse visual cortex", Neuron: repeated viewing and
  V1 responses over days. Not in the library, unread.
- Kay, Naselaris, Prenger & Gallant 2008, "Identifying natural images from human brain activity", Nature:
  identification, for the adjacent line below. Not in the library; its abstract only.

## Potential, and what could break it

### What it could add

Toward a photograph of hallucination, my reading: no single photograph gets sharper. What sharpens is how well we know
the size and kind of DOI's change in the photographs, over thousands of images.

To the microscope's resolution: the pairs do not raise it. The cross-fitted twins measure how it falls with fewer
images (the last item below).

- Reach. Chapter 7's families and their directions rest on the 100 test images. Read on 4,741 others, through twins
  that never saw them, they give DOI's change on those images, family by family.
- The thin readings. As measured, grey levels and phase read about what time alone reads (0.11 against 0.09; 0.11
  against 0.17), and two parts of the magnitude family read 0.18 and 0.20 bits ([chapter 15](15-time-and-doi.md)).
  About five times the trials pin these closer.
- DOI's course in time: 4,741 pairs over the recording, each matched in place. The test trials give about a thousand
  trials a recording, none with a single partner. Doug, 2026-10-07: *"A timeseries of 4 is a terrible timeseries"*.
- DOI's route through the level. DOI lowers V1's response amplitude and surround suppression (Michaiel, Parker & Niell
  2019). Here, after over before: the mean response ×0.83, the image-driven variance ×0.64 (the 931 matched cells as
  stored, deconvolved amplitude, no map, not floor-subtracted, the 100 test images; Research Notes chapter 10). Read
  pair by pair, how much of the change in the pictures comes with a change in level, and how much at the same level.
- Exemplars for his eye, drawn anywhere in the population without running out, each a pair of one image.
- A data axis for the scorecard. The cross-fitted twins develop the test trials too, so what half or four fifths of the
  images cost the microscope is measured on the same trials. Lurz et al. 2021 found performance still rising with
  images at 17.5k.

Adjacent, one line each (mine):

- Identification among a held-out half: about 2,370 candidates against today's 100, a finer test for
  [chapter 8](08-holding-the-image.md), after Kay et al. 2008 (they rank by correlation; ours by the twin's Poisson
  likelihood).
- The pairs with no twin: each cell's before and after responses over the 4,741 images, their covariance, the
  image-locked part the two states share. A number on the activity with no in-sample catch; Stringer et al. 2019 and
  Sahani & Linden 2003 are only named.
- Which images carry it: a descriptor of the shown image beside each pair's score, learned on one half of the pairs and
  checked on the other. Whether that stays inside the second red rule is his to say.

### The skeptic's case

Each item is how much it could blur the reading of DOI's change.

1. In-sample. The twin trained on every pair trial, and a twin develops a trial it was fitted to differently from one
   it never saw. The two bends run in opposite directions (The account).
2. A coarser lens. A cross-fitted twin sees half or four fifths of the images. A smaller reading through it may be its
   resolution, not the in-sample bend.
3. A second showing. In every pair the after trial is its image's second showing in these recordings, the before trial
   its first. Each test image was shown 9 or 10 times before DOI. What one earlier viewing does to a V1 trial 3 hours
   later is not in the library (To fetch). Whether these images were shown on earlier days is not in the tables I
   read.
4. DOI and time, confounded by design: every pair spans the same 188 minutes. Matching each pair in place takes out
   the part of each recording's drift that runs alike in both, minute by minute; it leaves the hours between.
5. The microscope's light. It falls ×0.82 from the image recording before DOI to the one after
   ([chapter 15](15-time-and-doi.md), the light ruler). The floor takes off each recording's slow fall, not the step
   between them. 79 pairs have a trial on a dip below its recording's 1st percentile.
6. The gains. The detector's gain stayed between quantal size 246 and 268 (chapter 15). DOI's own lower level and
   less image-locked activity (×0.64 image-driven against ×0.70 trial to trial, the same 931 cells) are DOI's effect,
   but the reader at DOI 0 renders a weaker, noisier target too. The crop's standardisation takes size out, not form.
7. Two twins in one reading. A pair's trials come from one twin, so a difference between twins cannot become before
   against after. It adds spread.
8. Picking. The clearest of 4,741 pairs are partly noise lined up with the axis.
9. Two trials an image. Taking the image out reads each trial against its partner, so each carries its partner's
   noise.
10. Many readings: four families and three parts, 216 statistics, two forms, many twins.
11. One animal, one family of twin: 33977, his DOI neuron twin on the floor-subtracted data.

### The known ends and controls that guard it

- The labels swapped at random within each pair: the zero (scipy's "samples" permutation; chapter 7's shuffle within
  each image).
- The pairing broken, each before trial set against another image's after trial: what the match of images adds
  (scipy's "pairings").
- Time alone, as measured: each recording's training trials, first half against second, no image shared (2,436
  against 2,437 before DOI, 2,384 and 2,384 after). Chapter 15's known end with five times the trials, and after DOI
  too.
- The reversed pairs: those whose before trial scores most after-like, by eye. They show what the axis draws with DOI's
  direction against it (mine).
- The cells scrambled, for the pairs: what the twin draws for activity that matches no image.
- A first showing against later ones, before DOI: each test image's first trial against its others, on chapter 7's
  kept statistics, seconds. The known end of a second showing, with time inside it (mine).
- Variant 0 and the validation pairs, then the in-sample reading beside the cross-fitted ones: the in-sample bend,
  measured (items 1 and 2).
- The cross-fitted twins on the test trials beside the microscope's twin: the cost of fewer images (item 2).
- For picking: exemplars at the population's quantiles, a random draw beside them, the population's number on the page
  (item 8).
- For two trials an image: the as-measured reading, each metamer on its own (item 9).
- For many readings: every reading reported, Benjamini-Hochberg across statistics as in chapter 7, none chosen after
  the look (item 10).
- His eye, which stands over mine.

## Results

None yet. No metamer of a training or validation trial has been made, and the twin's fit to its training trials has
not been measured.

Measured for this chapter as groundwork, in The account: the pairs' counts, places and times; the spread of chapter
7's reading over its 100 images; the light at the pairs.

## What it rules out, and what it does not

Nothing yet; nothing has run.

Built, it could rule out:

- that chapter 7's change in texture belongs to its 100 test images alone;
- drift that runs alike in both recordings, minute by minute, as a part of it: each pair is matched in place;
- the twin's training on the trials as a part of it: in-sample beside held out.

It could measure, beyond chapter 7:

- DOI's change in the pictures minute by minute;
- how much of it comes with DOI's change in level.

It cannot, built or not:

- tell DOI from the 188 minutes between a pair's trials;
- tell DOI from a second showing, past the known end on the test images;
- make a single trial's change larger;
- reach past 33977 and this family of twin.

## Next

1. Variant 0 on the box, about a minute: the twin's single-trial correlation at DOI 0 on the training, validation and
   test trials of both recordings.
2. The 97 validation pairs through the microscope's twin, a few minutes, with their scrambled check.
3. The glue, in the analysis folder: a fold held out of the trainer; targets from the training and validation tiers,
   as pairs.
4. The halves on the box, about 5 hours extrapolated: two twins, their metamers of the pairs they never saw and of the
   test trials, the cells scrambled for the pairs, the statistics.
5. The in-sample variant beside them, about 2 hours.
6. The readings, known ends first, then the pages: the two histograms, the minute curve, the exemplars at the
   quantiles. His eye first.
7. The fifths, ten folds and a second split, each on the same scorecard.
8. The first-showing known end on chapter 7's kept statistics, seconds.

Questions for Doug:

- Can the image be taken out of a pair, when its mean is just the pair's two metamers?
- Should the after-DOI trials of the pairs also be read at DOI+, kept off the pages?
- May I fetch the papers under To fetch?
- What would you add to these variants?
