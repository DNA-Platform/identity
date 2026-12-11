# Quantifying the microscope

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

> *"We want to quantify the quanity of our microscope. Write that down. We need a simple way express that it is
> better in different dimensions. I am sure, FEV, oracles, FEVE, reliability, etc... but we also want to be able to
> havet he power to discriminate between DOI- and DOI+. You started coming up with tools to do that! We need to refine
> that significantly"*

> *"You keep trying to limit everything. How do we quantify the ability to photograph a hallucination? Do we have
> that? No we don't! But we do know some basic things. We should come up with one standard visualization that at
> least quantifies what we know. And we could add others. Can we quantify MEI detail? Can we quantify DOI- metamer
> naturalness? We haven't figured that out yet. And then we are really early days at DOI+ discrimination"*

My reading (mine): his dimensions fall in two groups.

- Measured today: FEV, the lab's oracle, FEVE, reliability, the twin's validation, and the first tools that tell a
  photograph before DOI from one after.
- Named, not yet worked out: MEI detail, how natural a DOI- metamer is, and DOI+ discrimination refined.

Also mine: DOI- and DOI+ here name the two recordings, before the injection and after. Every photograph is developed
with the twin held at DOI-, the literal ([chapter 1](01-the-microscope.md)).

[Chapter 1](01-the-microscope.md) ended on a question for him: whether a number beside his eye should judge a change of
lens. I read these words as his reply: numbers, in every dimension, beside his eye.

## Where it stands

**Status:** building

The one standard figure of what we know is being built: one row a variant of the microscope, one column a dimension.
The numbers for three variants exist in the kept records (Results); the page does not exist yet.

We have **no measure of the ability to photograph a hallucination**. His words: *"Do we have that? No we don't!"* Of
identification, the nearest measure today: *"It is nowhere near good enough to be a photograph of a hallucination, but
it certainly contains the DNA of the fact that it is possible"* (Doug, 2026-12-10).

The three dimensions he named as not figured out have published candidates below, each judged against
[Doing Science](../doing-science/.cover.md)'s rules. None is built. One check of the DOI reading ran in the session:
its held-out bits stay under Royall's bound on misleading evidence (Results).

## The account

Every dimension below is a set of variants to build and score, never one choice (Doug, 2026-12-10: *"We explore
everything!!"*).

### The standard figure

The rows, the variants of the microscope:

1. As stored, the pair: the pipeline's twin of each recording, each on its own sine map; the pair's 931 cells.
2. Floor subtracted, the pair: the same twins retrained on `33977-suite2p-floor`
   ([chapter 2](02-cleaning-the-lens-the-floor.md)); 1,074 cells.
3. Floor subtracted, the DOI-neuron twin with no map at FEV 0.15: chapter 1's microscope, on the same 1,074 cells.
4. More as they come: the sweep's other eight twins ([chapter 5](05-the-lens-settings-the-sweep.md)), the twin without
   DOI on one map, the ten twins on the stored data, and each new lens a chapter builds.

By his ruling today, the test chart of chapter 11 is a test of the microscope, not yet a row of this figure.

The columns, grouped by the part of the microscope each reads (chapter 1's parts).

The photograph, the recording itself, no twin:

- FEV: the share of a cell's response variance set by which image was shown, from the test repeats alone, (total
  variance − noise variance) / total variance. The lab's `fev` (neuralpredictors 0.3.0), run by
  [noise_ceiling.py](../../../src/pipelines/digital_twin/data/noise_ceiling.py); the median over every unit, and the
  units at 0.15 or above.
- The pair's cells: matched before and after DOI, FEV 0.15 or above in both.
- The lab's oracle: each test trial against the mean of its image's other trials, r over all such trials
  (neuralpredictors `oracle_corr_jackknife`; the pipeline's `Scan.reliability` has the same formula). Two cell sets
  are in our notes, so the figure names the set on every number:
  - every unit of each recording, all its repeats (noise_ceiling.py);
  - the pair's 931 cells, each image cut to the same repeats before and after
    ([reliability.py](../../../src/analyses/digital-discriminant-twin/reliability.py)).
- Reliability: split halves per cell (r over the 100 images between the means of alternate repeats), and each
  cell's image-driven and trial-to-trial variance after DOI over before, after Sahani & Linden 2003 (reliability.py).

The developer, the twin:

- Validation: the lab trainer's score, each cell's single-trial r on the validation trials, averaged over cells;
  the median of five seeds. Each twin is scored on its own normalization, so there is no one scale across
  normalizations ([chapter 5](05-the-lens-settings-the-sweep.md)).
- FEVE: 1 − (mean squared prediction error − noise variance) / (total − noise variance) on the test repeats
  (neuralpredictors `fev`). It is scored on the cells whose FEV, on the responses the twin is served, is 0.15 or above
  (sensorium's `get_fev`, in [validate.py](../../../src/pipelines/digital_twin/twin/validate.py)). The pipeline's
  reference is 0.61, `PUBLISHED_FEVE`, which validate.py cites to Lurz 2021 and Sensorium 2022. The library's book of
  [Lurz et al. 2021](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/.cover.md) reports
  fraction oracle (0.886 for its Gaussian readout), not FEVE, so the 0.61 is not confirmed here.

The photographs of DOI:

- The texture reading: Portilla & Simoncelli's 216 statistics of each single-trial metamer, each image taken out,
  read by the imaginary-representation report's LDA, every trial held out, in bits a trial
  ([chapter 7](07-what-the-distortion-is.md)).
- Identification: the share of single trials whose own image the twin ranks first among the 100
  ([chapter 8](08-holding-the-image.md)).
- The reinvoke, the recipe's check: r over the cells between the twin's response to a trial's metamer and the
  trial's own activity ([chapter 6](06-the-shutter-single-trial-metamers.md)).

The columns to add: MEI detail, DOI- metamer naturalness, DOI+ discrimination refined (below).

The forms of the page, each to draw and show him; his eye chooses (my offer):

- one row a variant, every number beside its cell set and its reference: chance, the shuffled zero, time alone, the
  published FEVE;
- one panel a dimension, the variants side by side on its axis, its reference drawn;
- each dimension's members themselves: every cell's FEV and oracle, every trial's score, each variant's distribution
  superimposed at equal area, as Doing Science asks of any two sets compared.

### The empty cells

What the figure cannot show yet:

- FEVE of the DOI twin. Before DOI it is the twin at DOI 0. After DOI it needs the twin at DOI 1, its fit to that
  recording: the DOI+ state, so it waits on his ruling. At DOI 0 it would measure the literal against the after-DOI
  responses, another quantity.
- The 1,074 cells' oracle with equal repeats, split halves and variances, on the floor data. The floor rows in
  [numbers.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/floor/numbers.json) are
  floor.py's divided floors, not the subtracted dataset the twins use.
- The photographs of DOI for the two pairs. Single-trial metamers of all 100 images exist only for the no-map DOI
  twin; the one-map DOI twin has the seven reference images'. For a pair, the literal reader is its twin before DOI;
  how the after-DOI activity enters it, on its own map or that twin's, is to settle (my reading).
- What DOI adds on no map. No twin without DOI exists there. On one map, floor subtracted, the DOI-neuron twin's
  validation is 0.295 and the twin without DOI's 0.277, the median of five seeds each: the DOI input adds 0.018.

### MEI detail

His question: *"Can we quantify MEI detail?"*

The rule first: an MEI is a test of the twin, judged by eye before any number, the same neurons beside the reference.
[Sprint 19](../projection/19-sprint-19--the-sinusoidal-twins.md) records the day this was learned. Our reference is
the [sinusoidal-normalization paper's MEIs](../../theory/sinusoidal-normalization/figures/meis.png), where its neurons
are among a twin's cells.

The first reading on this dimension is his eye's, between the first two rows: the floor pair's MEIs beside the stored
pair's, *"MEI preview is great. I didn't think it would be different but I do see a bit of resolution improvement and
that is cool"* (Doug, 2026-12-09; [chapter 2](02-cleaning-the-lens-the-floor.md)).

The prerequisite: the microscope's twin has no MEIs. The sweep ran without them (`--no-meis`, run-20261209-2107).
MEIs exist for the pairs (the MEI pipeline) and for the one-map DOI twin's twenty comparison cells.
[preview.py](../../../src/analyses/digital-discriminant-twin/preview.py) makes them by Walker's recipe, at DOI 0 and
at DOI 1. Here at DOI 0 only, the literal; at DOI 1 they wait on his ruling, as every DOI+ reading does.

The published grounding, read: Walker et al. 2019
([the library's book](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md))
found their MEIs more complex than each cell's linear RF, with higher spatial frequencies. They quantified it as the
MEI's spatial-frequency amplitude against the RF's, higher at high frequencies (their Fig. S2, as the book reports
it), after matching mean and contrast.

The variants, each on the same cells and the same recipe in every row of the figure:

1. His filter technique on MEIs, as the MEI pipeline draws it: each MEI's radial amplitude spectrum in standard
   units (Hann window, unit variance), the median over cells, and the filter from one variant to another, the ratio of
   the medians ring by ring. Its half-amplitude cutoff is the one the pipeline names MTF50
   ([figures.py](../../../src/pipelines/mei/figures.py) `standard_spectra`, `draw_spectrum_and_filter`;
   [measures.py](../../../src/pipelines/mei/measures.py) `half_power_cutoff`). The pipeline draws it from MEIs before
   DOI to after; its use from one variant to another is ours.
2. The fine-detail band of the caiman-and-suite2p report ([its cover](../../../src/reports/caiman-and-suite2p/.cover.md);
   `spectra` in [its figures.py](../../../src/reports/caiman-and-suite2p/report/figures.py)): the median amplitude in
   standard units in the band where the spectra part, 0.155 to 0.21 cycles per degree, one variant over another. It
   has read a sharp and a blurred end already: CaImAn's MEIs over Suite2P's on the same 37 neurons of 33977 before
   DOI, 31 to 41 times with no filter, 2.2 to 5.6 at FEV 0.15, 1.1 to 1.8 sinusoidally normalized.
3. Walker's own comparison: each MEI's spectrum against its cell's linear receptive field's, on the same cells. The
   pipeline's model-free receptive field, `whitened_rf`
   ([twin/figures.py](../../../src/pipelines/digital_twin/twin/figures.py)), would stand for Walker's linear model's
   optimum (ours).

### DOI- metamer naturalness

His question: *"Can we quantify DOI- metamer naturalness?"*

My reading (mine): the single-trial metamers of the activity before DOI, read at DOI-, set against natural images.
They are the photograph of a known specimen, whose image was natural.

The rule: Cobos et al. 2022 scored their metamers by pixel correlation and SSIM against the shown image
([the library's book](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)). Both
compare a metamer with its image, which Doing Science bars as a finding, as it bars plenoptic's `ssim`, `ms_ssim` and
`nlpd`, each of which compares two images. Allowed: a feature of each metamer on its own, from a published
descriptor, read by a discriminant in bits, held out, its known ends first.

The published grounding, read: Wainwright & Simoncelli 1999
([the library's book](../../papers/simoncelli--wainwright~~scale-mixtures-of-gaussians-and-natural-image-statistics-1999/.cover.md),
the PDF read whole). In a multiscale oriented basis (theirs is the steerable pyramid, as is plenoptic's), natural
images have:

- heavy-tailed marginals, generalized Laplacian exponents "typically less than one";
- variance dependencies: a coefficient's spread scales with its neighbours' magnitudes. Dividing each coefficient by
  the hidden multiplier, estimated by maximum likelihood over a neighbourhood of 11 coefficients, makes them nearly
  Gaussian (their Fig. 2: 0.00035 to 0.00043 of the histogram's entropy from a matched Gaussian, four natural images);
- a 1/f^γ power spectrum, γ "typically close to two" (their introduction, citing Ruderman & Bialek 1994).

Their own limit: one shared multiplier fits a neighbourhood and is "inadequate for global modeling".

The variants:

1. The texture statistics, read for naturalness. Portilla & Simoncelli's statistics by
   [features.py](../../../src/analyses/digital-discriminant-twin/features.py), the same crop and standardisation, on
   natural images at the twin's frame. The report's LDA, natural images against DOI- metamers, held out; a metamer's
   held-out bits toward natural is its naturalness in bits (the reading is ours). Two natural classes:
   - a. the 4,873 training images of the recording before DOI, each shown once, never a test image, so no metamer's
     own image is in the class;
   - b. the 100 test images, each held out with its own metamers.

   Whether natural images may be one class is his to rule: it sets metamers against images as two populations, never
   a metamer against its own image.
2. Wainwright & Simoncelli's features of each metamer on its own: each band's kurtosis (the heavy tail), and its
   kurtosis after dividing by the estimated multiplier (the variance dependency). Plenoptic's steerable pyramid, 2
   scales and 4 orientations on the crop: 16 numbers a metamer. The estimator is theirs; the code would be ours. Read
   by variant 1's discriminant, alone or with it.
3. The spectral slope of each metamer: γ from the pipeline's `radial_power` (Hann window), one number a metamer,
   read the same way. The fit is ours; Research Notes, chapter 7 names published fits that disagree.
4. Spectrum apart from higher-order structure: the statistics' families read apart, as
   [families.py](../../../src/analyses/digital-discriminant-twin/families.py) reads them. Spectral statistics are the
   band energies, higher-order the rest (Freeman et al. 2013 and Movshon & Simoncelli 2015, as
   [Research Notes, chapter 7](../research-notes/07-texture-metamers.md) reports them). It tells a metamer smoother
   than nature (the blur, the frame) from one whose structure is not natural.
5. His filter technique on DOI- metamers against the shown images: the median spectra, ring by ring, the
   microscope's transfer of each spatial frequency. It sets metamers against images, as populations. He named the
   technique himself: *"You can't compute things about metamers quantitatively unless using fancy methods of
   comparison, though my filter technique might be a decent step"* (Doug, 2026-12-09). It waits on his ruling.
6. NIQE (Mittal, Soundararajan & Bovik 2013), a published naturalness score without a reference image. Not in
   the library, unread; whether it fits a 36 × 64 frame is for when it is read.
7. His eye, which stands over every number.

Bolaños et al. 2024's distance between two sets of statistics (Research Notes, chapter 7) is not a discriminant in
bits, so by the rule it stays a picture to look at.

### DOI+ discrimination, refined

His words: *"we also want to be able to havet he power to discriminate between DOI- and DOI+ ... We need to refine
that significantly"*; *"we are really early days at DOI+ discrimination"*.

Where it is: the texture reading gives 1.09 bits a trial ([chapter 7](07-what-the-distortion-is.md)); identification
falls from 93% to 74% ([chapter 8](08-holding-the-image.md)). Weak per trial, consistent across images.

The variants, each read beside today's 1.09 bits, its shuffled zero and time alone:

1. The bits, checked as evidence. The share of held-out trials misled by c bits or more, against 2^-c: the check
   [three_qdas.py](../../../src/analyses/discriminant-analysis/three_qdas.py) runs, after Royall 1997. Read in the
   session for today's reading (Results); into [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py)
   next, so the code writes it.
2. A covariance for each recording. The report's LDA gives both recordings one covariance, so it reads a shift of
   the mean only. QDA gives each its own and reads a change of spread too; his formalism is written as that quadratic
   form (three_qdas.py). For 216 statistics and about a thousand trials a recording, the library has two regularized
   forms, both read:
   - Srivastava, Gupta & Frigyik 2007's Bayesian QDA, BDA7, its prior chosen by cross-validation among seven
     data-dependent seeds ([the paper](../../papers/frigyik--srivastava~~bayesian-quadratic-discriminant-analysis-2007/.cover.md));
   - Bouveyron, Girard & Schmid 2007's HDDA, each class in its own low-dimensional subspace
     ([the paper](../../papers/schmid--bouveyron~~high-dimensional-discriminant-analysis-2007/.cover.md)).

   Why spread: on the activity, the after-DOI trial variance at a matched response level is ×1.19 the before-DOI
   one, above every label shuffle (one map, stored data, the 931 cells;
   [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)).
3. The descriptor at its published settings: 4 scales and width 7 on the frame resampled ×4, as the texture work
   ran it (Research Notes, chapter 7): 710 statistics, the added scales nearly empty there.
4. The identified trials alone (918 before DOI, 721 after): the after-like texture when every trial's image is
   identified, chapter 7's next step.
5. Another twin, Doing Science's third check: the twin without DOI on one map, one reader never told DOI; the
   pair's twin before DOI. Each needs single-trial metamers of all 100 images.
6. The activity's own bits as a ceiling (ours). A metamer is made from its trial's activity and nothing else of
   the trial, so it cannot carry more information about which recording the trial came from than the activity does:
   the data processing inequality. The same discriminant on the activity says how much of the activity's evidence the
   developer keeps. The bound is exact for information; two estimates from finite trials can cross it. On the
   activity the gain is part of DOI's evidence: read as recorded, and with each trial's pattern over the cells, its
   scale removed, beside it. Which stands is his.
7. A graded identification: Kay's correlation score, its margin read continuously, on the activity (chapter 8's
   next step). A gain common to every cell of a trial cannot move a correlation. DOI's change differs by cell, so it
   can: each cell's image-driven variance after DOI over before has quartiles 0.40 and 0.98 (the 931 cells as
   stored).
8. Families, scales, image by image, as chapter 7 reads them, carried to every variant above.

Time alone, as chapter 7 measures it (the recording before DOI, first half against second), is read as measured
only. Each image's repeats are back to back, so the two halves contain different images; taking each image out would
need another split (my reading). Time is [chapter 15](15-time-and-doi.md)'s subject.

### Adjacent measures, one line each

- The twin's resolving power between two images: T(x → y) = d(f(x) ‖ f(y)), the mistake exponent of our note
  [Interpretation as the chance of mistaking](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.pdf),
  on predicted activity. Never computed between the test images; a gain common to all cells scales every T.
- Representational fidelity, κ (Garon, Keeley & Williams 2026,
  [the library's book](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/.cover.md),
  read): how tightly the variable the neurons encode is coupled to the one measured, chosen by cross-validated
  marginal likelihood. Theirs fell when the lights went out, tuning largely intact. Its design for images is open in
  [error-in-variables](../../../src/analyses/error-in-variables/purpose.md), where his rejection of the twin as its
  tuning function is recorded.
- The activity's reliable dimensions, Stringer et al. 2019's cross-validated PCA: the library has its cover only.
- The published geometry of hallucinated patterns, Bressloff et al. 2001's form constants: the library's notes
  have its abstract only ([Research Notes, chapter 9](../research-notes/09-pictures-from-activity-by-a-decoder.md)).
- Cobos's own test, metamers shown back to the mouse: not possible with this dataset.

### Where it runs, and its size

- The figure: here, from the kept records, no compute.
- The empty cells: David's box, minutes each (validate.py's FEVE; reliability.py on the 1,074 floor cells).
- MEIs of the microscope's twin at DOI 0: preview.py on the box. Five seeds' pictures with twenty MEIs took about a
  minute there (run-20261208-2118).
- Naturalness: the statistics of the 4,873 natural images by features.py on the box, minutes (it took a few minutes
  for 1,963 metamers, [chapter 18](18-the-algorithm.md)); each discriminant, seconds.
- DOI+ discrimination: the discriminants on the kept statistics, seconds to minutes. Another twin's metamers of all
  1,963 trials, about 25 minutes, at chapter 18's measured rate. The bits' check: seconds, here.
- Glue, ours, in the analysis folder; src/pipelines untouched. Nothing on the lab's computers.
- Whether the box is up was not checked here.

### Sources read for this chapter

Papers in the library, at least abstract and methods:

- Wainwright & Simoncelli 1999: the whole PDF, 7 pages; the library's three chapters on it.
- Garon, Keeley & Williams 2026: the library's chapters on its abstract and methods, which quote the paper;
  [The Literature, chapter 4](../the-literature/04-garon-error-in-variables-2026.md).
- Bouveyron, Girard & Schmid 2007: the PDF's abstract and sections 1 to 3.
- Srivastava, Gupta & Frigyik 2007: the PDF's abstract, introduction and section 6.
- Lurz et al. 2021: the library's chapters on its abstract and methods, and its results' evaluation (the jackknife
  oracle, fraction oracle).
- Cobos et al. 2022: the library's chapters on its abstract and methods (the inversion, the comparison methods, the
  closed loop), and its results' metrics (pixel correlation, SSIM, neural response correlation).
- Walker et al. 2019: the library's chapters on its abstract and methods (the synthesis of stimuli), and its results
  on the MEIs' complexity.

Installed code, read in `.venv`: neuralpredictors 0.3.0's `fev`, `oracle_corr_jackknife`, `explainable_var` and
`snr`; sensorium's `get_fev`; plenoptic 2.1.0's `PortillaSimoncelli` docstring and its `metric` module.

Our own: noise_ceiling.py; validate.py; reliability.py; the MEI pipeline's figures.py and measures.py; the
caiman-and-suite2p report's figures.py and suite2p-normalization-deck.py; three_qdas.py's header; investigate.py's
header; the interpretation-as-mistakes note; Research Notes, chapters 7, 9 and 10; Doing Science; this book's chapters
1, 2, 5, 6, 7, 8, 15 and 18; the [analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md); the kept
records named under Results; today's reader notes (critic, graded), each fact used checked against its source.

Named only, unread by me: Portilla & Simoncelli 2000 (through plenoptic's docstring); Kay et al. 2008 (the library
quotes its abstract); Cadena et al. 2019 (named in noise_ceiling.py); Sensorium 2022 (named in validate.py); Sahani &
Linden 2003 (named in reliability.py); Royall 1997 (named in three_qdas.py); Ledoit & Wolf 2004 (the LDA's
shrinkage); Field 1987 and Ruderman & Bialek 1994 (named in measures.py and by Wainwright & Simoncelli); Freeman et
al. 2013, Movshon & Simoncelli 2015 and Bolaños et al. 2024 (through Research Notes, chapter 7); Bressloff et al. 2001
(its abstract, through Research Notes, chapter 9); Stringer et al. 2019 (the library has its cover); Mittal,
Soundararajan & Bovik 2013; the data processing inequality's textbook.

### To fetch, at Doug's word

Not in the library, unread; titles as best known:

- Mittal, Soundararajan & Bovik 2013, *Making a "completely blind" image quality analyzer*, IEEE Signal Processing
  Letters: NIQE, naturalness variant 6.
- Portilla & Simoncelli 2000, *A parametric texture model based on joint statistics of complex wavelet coefficients*,
  IJCV: the descriptor of every texture reading.
- Kay, Naselaris, Prenger & Gallant 2008, *Identifying natural images from human brain activity*, Nature:
  identification and its correlation score.
- Cadena et al. 2019, *Deep convolutional models improve predictions of macaque V1 responses to natural images*, PLoS
  Computational Biology: FEV and FEVE as the pipeline cites them.
- Willeke et al. 2022, *The Sensorium competition on predicting large-scale mouse primary visual cortex activity*: the
  published FEVE validate.py cites.
- Royall 1997, *Statistical Evidence: A Likelihood Paradigm*: the bound on misleading evidence.
- Cover & Thomas 2006, *Elements of Information Theory*: the data processing inequality, DOI+ variant 6.
- Stringer, Pachitariu, Steinmetz, Carandini & Harris 2019, *High-dimensional geometry of population responses in
  visual cortex*, Nature: the library has its cover only.
- Bressloff, Cowan, Golubitsky, Thomas & Wiener 2001, *Geometric visual hallucinations, Euclidean symmetry and the
  functional architecture of striate cortex*, Philosophical Transactions of the Royal Society B.
- Field 1987, *Relations between the statistics of natural images and the response properties of cortical cells*,
  JOSA A: the natural images' spectrum.

## Potential, and what could break it

### What it could add

- One page where every change of lens is scored beside his eye, in every dimension. Today each change's numbers sit
  in its own place: the floor's in a deck, the sweep's in a chapter, DOI's in the analysis cover.
- A calibration on a known specimen (my reading). Before DOI the shown image is known and the brain is in its usual
  state, so each dimension there reads the microscope. After DOI the same dimension reads the microscope and DOI
  together.
- Numbers where his eye already looks. MEI detail and naturalness measure what he judges in the pictures: *"We finally
  have instantaneous metamers that look like what they are supposed to look like! That is us having a good
  microscope."* (Doug, 2026-12-10).
- DOI+ discrimination is the column nearest the objective. Checked bits, a covariance for each recording and the
  activity's ceiling would say how much of the activity's difference the developer keeps, and where it loses it.

### The skeptic's case

1. DOI and time are confounded by design: one recording each, started 3 hours 8 minutes apart
   ([chapter 15](15-time-and-doi.md)). Every after-DOI column reads both. Time alone is measured only within the
   recording before DOI.
2. The microscope's light: on the stored events it falls ×0.82 from the image recording before DOI to the one after,
   and each cell's floor slides with it ([chapter 2](02-cleaning-the-lens-the-floor.md)). Part of any before-after
   difference in a column can be the light. A correction that takes it out moves FEV and the oracle, as a change of
   lens.
3. Gain. After DOI the mean response is ×0.83 and the image-driven variance ×0.64 (the 931 cells as stored,
   deconvolved amplitude, no map). The validator's post-over-pre ratio of each matched cell's response standard
   deviation has median 0.816 as stored, 0.858 floor subtracted. FEV and the oracle are scale-free within a recording,
   but DOI's change differs by cell, so it moves them. That is DOI read by the instrument, not a worse instrument.
4. Cell sets. FEVE is scored on the cells that clear FEV 0.15 on the responses each twin is served: as stored, 427 of
   931 before DOI and 318 after. The validator itself warns of survivorship across conditions; its own comparison uses
   the cells scored in both.
5. One scale. Validation has none across normalizations. A DOI twin's validation pools both recordings: on the stored
   data's one map its DOI input added 0.19, the fall of every response after DOI (Research Notes, chapter 10); on the
   floor data's one map, 0.018.
6. The identification's score is the twin's Poisson likelihood, ours; Kay ranks by correlation. Its bits fail
   Royall's bound, and it meets a ceiling: 48 of the 100 images have every before-DOI trial identified (Results).
7. The texture reading's crop: 24 × 40 pixels, 2 scales, width 5, not the published 4 scales and width 7. The
   statistics keep no layout ([chapter 7](07-what-the-distortion-is.md)).
8. Naturalness can be the recipe's. A recipe with a natural prior draws natural images from any activity; Cobos
   writes that a generative model "adds a heavy natural bias".
9. MEI detail can be the recipe's or the start's. Walker's blur anneal and Fourier preconditioning shape the high
   frequencies (α = 0.1, set "by visual inspection"), and Walker averaged four network instances against
   high-frequency noise that varies with the start.
10. The frame bounds every column: 36 × 64, the twin's published frame. Nothing finer than its pixel appears.
11. The DOI+ reader is off the pages at his word (*"can you please not use this control"*, 2026-12-10). Its 82% is in
    the identification file and is not read; every column that would want it waits on his ruling.

### The known ends and controls that guard it

- FEV and the oracle: the label shuffle, each cell's before and after swapped 10,000 times (reliability.py).
- FEVE: the published 0.61; the cells scored in both.
- The texture reading: the labels shuffled within each image; time alone; Royall's bound.
- Identification: chance, 1%; the activity scrambled across the cells (chapter 8's plan).
- Naturalness: natural images held out at the top; the scrambled metamers, the twin's drawing for activity with no
  image, and the grey start at the bottom; phase-randomized natural images between. If the scrambled metamers score
  natural, the naturalness is the recipe's.
- MEI detail: the same cells beside the paper's MEIs, by eye; the report's sharp and blurred MEIs as read ends;
  several starts, since detail one start draws and the others do not is the start's (Walker's MEIs converged from
  different random starts).
- His eye, which stands over every number.

## Results

### The figure's numbers, today

The recording, before DOI / after DOI:

```
                                          as stored          floor subtracted
FEV, median over every unit               0.096 / 0.093      0.118 / 0.101
units at FEV 0.15 or above                2,050 / 1,605      2,456 / 1,771
the pair's cells                          931                1,074
the lab's oracle, every unit              0.215 / 0.209      0.251 / 0.222
the lab's oracle, the 931 cells           0.460 / 0.428      not computed
split halves, the 931 cells               0.740 / 0.644      not computed
```

- Every unit: 6,084 units before DOI and 4,903 after, all their test repeats (noise_ceiling.py's caches).
- The 931 cells: deconvolved amplitude, no map, each image cut to the same repeats
  ([reliability.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/reliability/reliability.json)).
  Per cell, after DOI over before: image-driven variance ×0.64, trial-to-trial ×0.70, mean response ×0.83.
- The floor-subtracted recording is the same for the floor pair and the DOI twin.

The twin. For a pair, the twin of the recording before DOI / the twin of the one after:

```
                                     as stored, pair    floor, pair       floor, DOI twin
validation, median of five seeds     0.265 / 0.252      0.279 / 0.259     0.375
FEVE, median over scored cells       0.547 / 0.643      0.583 / 0.633     not computed
  cells scored                       427 / 318          645 / 449
FEVE, cells scored in both           0.583 / 0.651      0.603 / 0.639
  cells                              233                371
single-trial r, median               0.271 / 0.269      0.298 / 0.282
r to the repeats' average, median    0.566 / 0.588      0.607 / 0.601
```

- The pairs: each recording on its own sine map; 931 and 1,074 cells
  ([as stored](../../../src/pipelines/digital_twin/artifacts/33977-suite2p/validation/),
  [floor subtracted](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/digital_twin/33977-suite2p-floor/validation/):
  `validate_*.json`, `compare_*.json`, and the `ensemble_*.json` beside them).
- The DOI twin: no map, the lab's NeuroNormalizer, one standard deviation per cell over both recordings; one twin
  scored on both recordings' validation trials; seeds 0.373 to 0.378
  ([ensemble.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/twin-cuda-no-map-floor/ensemble.json)).

The photographs of DOI, the DOI twin only: every single test trial of the 100 images, 992 before DOI and 971 after,
both read at DOI-.

```
texture reading, each image taken out      1.09 bits a trial    72% / 69% on their own side
  labels shuffled within each image       -0.03 bits
  as measured                              0.80 bits            time alone, as measured: 0.22 bits
identification, own image first            93% / 74%            chance 1%
reinvoke, median r over the 1,074 cells    0.599 / 0.590
```

- [lda-metamers-image-out.png](../../../src/analyses/digital-discriminant-twin/investigate/lda-metamers-image-out.png)
  and [families.json](../../../src/analyses/digital-discriminant-twin/families/families.json) (chapter 7);
  [twin-no-map-floor-identified.png](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-identified.png)
  and [twin-no-map-floor.json](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.json)
  (chapter 8); the reinvoke from `all_re_evoke_*` in
  [instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz).
- Not measured for the two pairs.

### The bits, checked as evidence (read in the session)

The texture reading's held-out scores, each image taken out, the share of trials misled toward the other recording by
c bits or more:

```
c bits                       1        2       3        4       5       6
before DOI, toward after    13.8%    6.4%    2.3%     1.2%    0.6%    0.1%
after DOI, toward before    16.1%    7.2%    3.1%     0.8%    0.2%    0.0%
bound, 2^-c                 50%      25%     12.5%    6.3%    3.1%    1.6%
```

Every share is **under its bound**. Read from
[image-out-scores.npz](../../../src/analyses/digital-discriminant-twin/investigate/image-out-scores.npz) (992 and 971
trials); no script writes it yet.

The identification's Poisson bits, by the same check, read from
[twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz): 5.65% of the
992 before-DOI trials are misled by 8 bits or more, where the bound is 0.39%; 3.73% by 32 bits or more, where it is
2^-32. Every before-DOI trial is ranked first in 48 of the 100 images, after DOI in 10.

## What it rules out, and what it does not

It rules out:

- One number standing for the microscope. Across today's variants the dimensions do not move together: in the sweep,
  validation rose with the FEV cut while the DOI- metamers blurred by my eye (chapters 1 and 5); in both pairs FEVE
  reads higher after DOI while FEV and the oracle read lower.
- Reading FEVE on one scale across recordings or twins: it is a share of each recording's own explainable variance,
  scored on each twin's own cells.
- Pixel correlation and SSIM as a metamer's quality or naturalness: Cobos's own scores compare a metamer with its
  image.
- The aligned correlation of two MEIs as their detail: the caiman-and-suite2p report found it reads the layout, not
  the fine detail.
- The texture reading's bits misleading as the identification's Poisson bits do: no share exceeds its bound. That
  does not show the bits are calibrated.

It does not:

- Quantify the ability to photograph a hallucination. His words: *"Do we have that? No we don't!"*
- Give MEI detail, naturalness or a refined DOI+ discrimination a number yet.
- Separate DOI from time, or, after DOI, the microscope from DOI.
- Reach past one animal, 33977, in Suite2P, through these twins.

## Next

1. The standard figure from the kept records, the three variants as rows, drawn in its forms and shown to him; his eye
   chooses.
2. The empty cells on the box: the 1,074 floor cells' oracle with equal repeats, split halves and variances; FEVE of
   the DOI twin before DOI, at DOI 0.
3. MEIs of the microscope's twin at DOI 0 on the box, looked at beside the paper's MEIs of the same cells; then his
   filter technique and the report's band across the variants, same cells, same recipe.
4. Naturalness: the statistics of the 4,873 natural images on the box, then variants 1 to 4 with their known ends,
   at his ruling.
5. DOI+ discrimination: the bits' check into investigate.py; BDA7, HDDA and QDA on the kept statistics; the
   identified trials alone; another twin; the activity's own bits.
6. Questions for him:
   - May natural images be the other class in a discriminant that scores how natural a DOI- metamer is?
   - May your filter technique set the DOI- metamers' spectrum against the shown images'?
   - May the after-DOI FEVE and the MEIs use the twin at DOI+?
   - Shall I fetch the papers listed under To fetch?
