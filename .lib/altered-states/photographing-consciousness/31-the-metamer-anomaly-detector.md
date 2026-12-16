# The metamer anomaly detector

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug's, 2026-12-16, out of [chapter 26](26-the-corrector.md)'s lens: *"Yes, we are making an anomaly detector that can
restore the unanomalous thing almost perfectly"*. Its research and its tests of the metric are
[chapter 30](30-halfway.md); its engineering, [chapter 29](29-fine-tuning-the-lens.md). The analysis is
[metamer-anomaly-detection](../../../src/analyses/metamer-anomaly-detection/.cover.md), its reports
[reports/metamer-anomaly-detection](../../../src/reports/metamer-anomaly-detection/.cover.md).

## Where it stands

**If Doug is away (his standing instruction, 2026-12-16, about 04:00):** *"IF I disappear, when the prep report is done
and you have a report, transition to the 10K training metamers and get to work on this. I need you to keep working and
efficiency is of the utmost importance because you habe about 10 hours"*. So, in order, without waiting: the prep
report finished and graded against its rubric; then the 10K (dataset.py: 9,000 / 1,000 / DOI+), the detectors
(padim.py; guth.py with the two-halves test and the after-DOI knob variant), the DOI+ maps, report 2 graded against
the 10K rubric; the card never shared with twin training; every launch coordinated with the twin pipeline's session.

- **The correction of 2026-12-16, about 04:20, before anything else.** My space runs started each seed's metamers
  from white noise at 1 image SD over the whole frame, and drew them in a contrast of my own. Doug: *"We have a five
  seed twin right? Right now, we don't even have instantaneous metamers that look good. You aren't replciating those
  from the reports"*; *"Noise should just be the metamer algorithm right?"*; *"You don't even know how to generate a
  single trial metamer. You don't know how to display them. Your contrast is off for some reason"*. He was right on
  every count. The recipe has started from the GREY BLANK since 2026-10-29 (Cobos's, as published; commit 2bade5d91).
  The report's single trials (digital-discriminant-twin/instantaneous.py, floor-no-map-three-knobs, five seeds
  together, own knobs; instantaneous-own-knobs.npz) are the standard, and the report's tile/grey functions are the
  display. The white noise never leaves the parts the twin does not read, which made every noise-start metamer of
  run-20261216-0402 noisy. So `replicate.py` makes the report's metamers again, pixel for pixel, then each seed alone
  from the blank (run-20261216-0429-replicate-instantaneous). The space is rebuilt on it, with no pixel noise: the
  noise end is the recipe's own metamer; the photo end is the recipe from the photo; between them, bleeds of the two.
- **Replicated (run-20261216-0429).** The five together made again through the pinned seeds reproduce the report's
  kept single trials: the same trials, knobs and scale; the pixels within 0.018 before DOI and 0.032 after, a
  picture's range being 9-14 (a batch of 20 here against 70 there, the likely cause). Each seed alone from the blank
  draws a clean metamer of its own (pages/replicate-<image>-before.png).
- **The space, graded (run-20261216-0438, the lemur and the sunglasses, 1,100 metamers each in 3 minutes).** The
  rubric was rewritten for the bleed walks before their pages were seen. By the ruler, the up walk sits at a median
  place of 0.28 from s 0.1 to 0.5, then climbs to 0.63 at s 0.9; the down walk sits at 0.75, then falls to 0.59. The
  sunglasses replicate it (0.25 to 0.61; 0.74 to 0.58). Every walk re-evokes its trial as the ends do (0.645-0.648 for
  the lemur). **By eye the walks collapse.** For one trial and one seed, the recipe draws nearly one picture from the
  blank, from the photo, or from any bleed. The photo does not survive 1,000 steps inside the window; a faint trace of
  its curve stays outside it. The ruler's spread is a spread of tiny distances: the median "how far" is 0.43 px.
  Grades: A partial (the numbers rise, the eye barely sees it), B partial (0.28 to 0.75 filled, nothing nearer either
  end), C two ways (the walks meet only near 0.6), E pass. **The variety of a photo's metamers is its trials x its
  seeds, 50 pictures.** So the walks and restarts were dropped from the 10K before it ran: they would have made 50
  pictures 200 times each. The sources of real variety are the knobs and more seeds; the knobs are tested first
  (knobs.py, run-20261216-0447).
- **The knobs make real variety (run-20261216-0447).** One trial read at 20 other trials' gain, floor and entropy
  (10 before DOI, 10 after, evenly spaced) draws a different metamer at each state, in each seed's family: different
  strokes and contrast, the same face. So the lemur's 10K is trials x seeds x knob states, every metamer the
  recipe's own from the grey blank. Each trial before DOI, each seed, 200 states (its own, 99 trials' before DOI and
  100 after): 9,000 train, the last trial's 1,000 the test. The DOI+ set: each trial after DOI, each seed, 20 of the
  same states (1,000), the same composition as the test, so every comparison is like for like and a change of knobs
  alone cannot read as the anomaly. **Launched 2026-12-16 about 04:51 with both detectors**
  (run-20261216-0451-lemur-10k: dataset, then the patch Gaussian, then Guth's fine-tune; about 30 + 20 minutes).
- **Paused by Doug, about 05:00, and rightly.** *"Wait you have a 10K run but we have no interpolation?"*; *"No point in
  training if we don't have what we want. I need comprehension from you"*; *"The knobs don't look good either"*; *"If
  there is no hope of distinguihing DOI- from + it is useless. I don't think you've even figured out the base metmer"*;
  *"Yet you run 10K"*. The run was stopped (1,536 metamers kept in the store, unused). His principles, asked for and
  answered:
  - **The goal**: a really, really high success rate correcting DOI- to the photo; otherwise the anomaly drowns.
  - **The gradient**: *"We have to guide the gradient smoothly to the right answer. That is the only way we will see
    anomalies"*; about 80% of the set from the interpolation tied to our metric, chapter 30's TV-L1 warp and dissolve.
  - **The base**: metamers characteristic of DOI-, holding the image where DOI+ does not, as the good report pages show.
  - **Innovation**, about 20%: knobs near the real settings, seeds; each checked by eye at its extremes.
  - **Activity**: averaging trials in activity space is allowed if the test holds; **hold out 2 trials** (alone and
    their pair), train on every subset of the other 8.
  - **First**: sample the space and its edges and confirm these are the metamers we want to correct.
- **The proof of solid single trials (05:10).** On one grey axis (the monitor's whole range, as the vector-instantaneous
  and focused pages draw), this twin's single trials before DOI hold the lemur (dark surround, the eye) and after DOI
  most break (pages/one-axis-full-and-instantaneous.png, one-axis-seeds-22220.png). My own-range stretch had made them
  look noisy. Base chosen: the five seeds together (cleanest; the seeds' own textures are nuisance the corrector would
  have to strip); seeds alone as innovation; 10 seeds if 5 is not clean enough (he is open to both).
- **The edges (run-20261216-0515-edges)**: dataset.py rebuilt to his design; `--edges` draws every axis's extremes on
  one grey axis (trials averaged k = 1, 2, 4, 8; the held-out pair; DOI+ alone and in pairs; seeds alone; knobs at the
  edges of the photo's own trials; TV-L1 morphs at 1/4, 1/2, 3/4) for his eye before the set is made.
- **The edges, read (05:20).** Both photos: every k holds its image, clearer as k grows (k = 8 a clean lemur
  metamer); the held-out pair holds like the training ones; DOI+ holds less (the lemur's singles go light and broken,
  its pairs keep the face with bright distortions; the sunglasses' lower face blows white, the glasses checker); seeds
  alone hold, with texture. Knob edges hold except two, which go: the lowest gain blows the sunglasses out (k = 1 and
  8), the lowest floor washes the lemur at k = 1. So knobs move a quarter of the photo's own range either way. The
  morphs are a smooth path (the face emerges by a = 0.5) with mild pixel grain in the intermediates.
- **Do nothing first, and the instrument check it forced (05:35).** The pretrained model's restorations were
  salt-and-pepper from sigma 0.36 up, the photo's own included. The check (guth.denoiser_check) cleared the model: one
  call at sigma 0.2 leaves 0.0083 against sigma^2 0.04. My ODE was the fault: from sigma 0.36 the photo came back at
  0.039 in 20 Euler steps, 0.016 in 20 Heun, 0.009 in 100 Euler. Restorations now take 100 steps.
- **The corrector's design (05:45), the standard technique for his "guide the gradient smoothly to the right answer".**
  A density fine-tune would restore a metamer to the metamers; his corrector restores it to the photo. InDI
  (Delbracio & Milanfar 2023) trains on the states between the degraded picture and the clean one, the clean the
  target, and restores in small steps: our states are each training metamer (a = 0) and its TV-L1 morph toward the
  photo (a = 0.1 ... 0.9, the 80%), the target the photo, Guth's bias-free denoiser told sigma(a) = sigma0 (1 - a). A
  bias-free network cannot draw the photo from nothing: it changes its input, so what it learned to remove goes and
  what it never saw stays. Known answers on every read: the photo itself (stays), another photo's metamers (must not
  become the lemur; if they do, the corrector draws one picture whatever it is given), a planted bright disc (must
  survive). Levels, each read before the next (his "training tests at different levels as a smoke test"): smoke 20
  steps, small 300, medium 2,000. The whole set (dataset.make): 255 training vectors' bases, their seeds alone, their
  knobs a quarter-range each way, 3,060 training metamers with 27,540 morph states; the test and DOI+ with seeds.
  Launched with the sets (run-20261216-0550-set-and-smoke).
- **Done**: the metric proved as a ruler (chapter 30: halfway pictures placed halfway; each metamer's own photo first
  among 100 for 40-62% of floor-no-map's 992 single trials, and 56-80% of floor-no-map-three-knobs's 70, chance 1%);
  the core's probability passes its own test and cannot judge "looks right" for metamers; the twin settled
  (floor-no-map-three-knobs, now the pipeline's sixth); "corrected" defined (below).
- **Running (2026-12-16, night), the prep's last piece**: the space between noise and the photo for one activity
  vector, filled by natural selection, each seed alone, on the box's card: the lemur (run-20261216-0341-lemur-space),
  the sunglasses (run-20261216-0348-sunglasses-space). It decides whether place reads as "corrected" by eye.
- **Written, waiting on the prep and his go**: the training set's generator (9,000 / 1,000 / DOI+), the two detectors
  (the per-position Gaussian; Guth's model fine-tuned), the one-launch driver; then toward 100,000, the DOI+ maps, the
  lens.
- **Researching (2026-12-16)**: Guth et al.'s model for a fine-tune on one photo's metamers; how diffusion anomaly
  detectors build their normal sets and choose their noise level.

## What we are trying to do

Doug: *"Ultimately the coupled system takes neural activity and generates an image, and this is just a part of the
metamer microscope. But I know that if I want to see the sort of patterns that I expect to see, there is going to have
to be a very precise sort of frequency domain, wavelet shared, corrections that works specifically for this twin. It
needs to be really good. At the edje of memorization ability. But if it doesn't generalize, it won't have those basis
shapes that it uses to correct the little details"*; *"The better this works for only metamers for only one twin but
works really really really well for those generally, the beter"*; on the present: *"'The normal is restored loosely, so
the anomaly drowns in normal error.' - this is our situation now"*.

So: a detector that knows how one twin turns one photo's activity into DOI− metamers so exactly that what DOI adds
stands out. Its literature is anomaly detection by reconstruction (chapter 30): trained on the normal only, it
restores the normal, and the anomaly is what the restoration had to change; it fails by passing the anomaly through or
by restoring the normal loosely.

## The design, his rulings

- **One photo at a time** (*"Just do the lemur"*); the sunglasses beside it (*"DO a space for the sunglasses too"*).
- **The twin**: *"We should have one twin trained across both DOI- and DOI+ with DOI as a knob. And then we generate
  metamers for DOI+ with DOI set to no, to simulate the representation of DOI- - I think this is more fair"*.
- **The data**: *"Add 4 zeros to get 100K photos, train with 90K, save the 10K from one of the trials. We want the
  network to work flawlessly not just on test but on trained too"*: the photo's 10 trials before DOI × 10,000
  metamers; nine trials trained, one held out (mine: the last before DOI, nearest in time to the DOI+ trials).
- **The test that counts**: *"the real test is on the metamers that were generated starting from noise right? Those
  are going to be the only ones we care about. The rest were training tools"*.
- **Memory is wanted**: *"Don't we want it to memorize photos a little? ... Don't you want your tumor detector to
  memorize what the prostate looks like so that when it inverts one with the tumor you are sure to get an artifact in
  an othersise crisp picture?"* (MemAE's title is *Memorizing Normality to Detect Anomaly*).
- **Seeds alone, never averaged**: *"I see those as 5 different metamers, and I see little reason to average them"*;
  *"I don't think we want averaging at all"*. Every activity pattern its own target.
- **Real intermediaries, not invented**: *"what if we did recursive metamers, starting some on noise, some on the
  actual image, and then starting others on the results of those, hybridizing them into a space"*; the gradient lines
  his to draw (*"I want to control the gradient lines for intermediaries I think"*).
- **A robust anomaly**: *"we want to see that we get a robust anamoly as a function of neural activity"*: within a
  trial the maps agree across starts and seeds; between trials they differ as the activity does (the intraclass
  correlation, Shrout & Fleiss 1979). The held-out DOI− trial is the null.
- **The detector up front**: *"We should develop, up front, an anomaly detector (for hallucinations) and prove that our
  interpolation serves to make them go down uniformly"*.

## The technology

Diffusion (David Lipshutz's direction): Guth, Kadkhodaie & Simoncelli 2025's grey ImageNet64 energy model, adapted.
Made to measure the probability of a photo, not to restore (chapter 30, *What Guth's model was made for*); kept for its
grey ImageNet prior at our size with a generalising denoiser's bases (Kadkhodaie et al. 2024: the wavelet-like shapes
Doug's corrections need appear only when a denoiser generalises), its probability, and its lineage (Simoncelli's lab:
Freeman & Simoncelli 2011's metamers; the denoiser as a prior). Adapted in two fine-tunes:

1. **The detector**: its own objective on the normal metamers alone. Its energy says how anomalous a DOI+ metamer is
   (z-scored against the held-out trial, DDPM-OOD's calibration); its gradient says where and which way; its denoiser
   restores a DOI+ metamer to the nearest normal one and the difference is the map (AnoDDPM; DDAD's steering).
2. **The lens**: the metamer as an input, trained as a diffusion bridge from metamer to photo (I²SB, DDBM), its path
   ours (the dissolve, then his morph).

Control: a per-position Gaussian of the normal metamers (PaDiM, Defard et al. 2020), no network.

## The twin

The pipeline's new family (`pipelines/digital_twin/three_knobs`, 2026-12-15) holds five three-knob twins for 33977
(DOI− and DOI+ all-cells, DOI− and DOI+ matched, the DOI− three-match): floored data r = max(x − m, 0), inputs image,
gain, floor and entropy, **no DOI input**, each cell over its own recording's standard deviation, seeds averaged as
the pipeline reads every twin; none of their seeds on this machine yet. The twin with DOI as a knob is the analysis's
floor-no-map-three-knobs (1,074 matched cells, DOI 0/1, the same three knobs, validation 0.446). His ruling,
2026-12-16: *"there should be a twin that trains on both DOI- and DOI+ and that's the one we want"*: the joint twin,
floor-no-map-three-knobs (trained on both recordings, run-20261215-0239), on which the spaces are made. It is not yet
in the pipeline's family; adding it as a sixth design is the next step for the pipeline (its package is the other
session's, uncommitted).

**Simple DOI features, trained in to rule them out** (Doug, 2026-12-16: *"We can actually use the knobs to add
innovation. We can simulate some simple features that DOI could add and train with them. It might help to rule them out
as causes of the anomalies if anyone asks"*). What DOI does to the knobs, before to after (the stored table, medians,
1,074 cells): gain 385 to 325 (× 0.84), floor 516 to 428 (× 0.83), entropy 9.04 to 9.04 bits (× 0.999). Mine, to his
yes:

- **In the state**: each before-DOI trial's metamers also made with its knobs moved where DOI moves them (gain × 0.84,
  floor × 0.83), and across the after-DOI trials' knob range: what the change of state alone does to the drawing.
- **In the activity**: each before-DOI trial's activity given DOI's simplest effect, a gain on every cell (× 0.84),
  and per cell (each matched cell's own after-over-before ratio, the heterogeneous gain the literature expects), with
  the knobs measured on the changed activity.
- **Two detectors**: one trained on the normal alone, one also on these. The held-out trial with the features added
  must read normal on the second; on the real DOI+ trials, what the second still flags is not a gain, a floor or a
  sparseness change, and the difference between the two says how much of the anomaly those features explain.
- **The range is DOI's own**, the after-DOI knobs, so the second detector is not taught to forgive more than DOI's
  simple features.

**The 100,000: the plan** (Doug, 2026-12-16: *"We also need a plan to get to 100K images, 90K train and 10K test. WE
have each seed. We have each trial."*). Mine, to his yes. One photo (the lemur, then the sunglasses); its 10 trials
before DOI × the twin's 5 seeds, each alone = 50 (trial, seed) cells; 2,000 metamers in each = 100,000. Within a cell,
made in order, each generation's starts from the one before:

| kind | a cell | 100,000 | why |
|---|---|---|---|
| noise starts (generation 0) | 600 | 30,000 | the kind the DOI+ test is made of: the test that counts |
| photo start, grey start | 2 | 100 | the near end and Cobos's own start |
| hybrids, generation 1: each noise metamer with the photo metamer, ¼, ½, ¾ in turn | 600 | 30,000 | real metamers between |
| hybrids, generation 2: generation 1's in pairs, half and half | 398 | 19,900 | the space filled further |
| hybrids, generation 3: noise metamers in pairs, half and half | 400 | 20,000 | between noise metamers |

- **Train 90,000, test 10,000**: nine trials trained; the last trial before DOI held out whole (all five seeds, every
  kind), nearest in time to the DOI+ trials. Of its 10,000, the 3,000 noise-start metamers are the test that counts.
- **Nothing drawn at random**: noise starts are numpy default_rng(index) by their index; hybrid fractions in turn by
  index.
- **Every metamer kept with its context** (his 12-14 wish): photo, trial, seed, kind, generation, its parents and
  fraction, its knobs, its final error and re-evoke. None dropped; any that did not converge is flagged, not removed.
- **The simple DOI features** (above) are a second set of 20,000 beside the 100,000, for the second detector, not in it.
- **Where**: the box. On the quick path a single-seed metamer is about 0.07 s (0.35 s measured for five seeds, divided
  by five, an estimate), so 100,000 is about two hours; this computer's CPU would take days. Made on the canonical twin
  when the pipeline's floor-no-map-three-knobs lands with its seeds (his: *"when this twin is built, you can use it
  from the pipteline"*); the generator tested here first on the analysis seeds, small.
- **Size on disk**: 100,000 × 36 × 64 floats is 0.9 GB a photo, with its records: brought home over the wire, not
  through GitHub.

**The 100,000 in units of ten** (Doug, 2026-12-16, on the plan above: *"It's a start. Can you try to think a bit more
in units of 10? We can create a version of the twin in the analysis that has 10 seeds. We probably want our own"*;
*"What about using the knobs. We have DOI set to 0, but we can vary the floor, the entropy and the gain. Perhaps we can
even, what, correct the DOI+ trials in the right way, and add in some samples from those settings when generating
metamers? Not sure what the fair sampling would be"*; *"I'm not sure we want generations complete. We might want more
continuity at the expens e of incompleteness"*; *"you need to do the test and create the space"*). Mine, to his yes:

    10 trials before DOI  x  10 seeds (our own ten-seed twin)  x  10 knob settings  x  10 chains  x  10 steps
    = 100,000;  9 trials trained (90,000),  the last before DOI held out (10,000)

- **Our own ten-seed twin**: floor-no-map-three-knobs in this analysis, its five seeds and five more trained on the
  same build (about a minute and a quarter a seed on the box).
- **Ten knob settings, the same ten crossed with every trial**: five from the photo's trials before DOI and five from
  its trials after DOI (every other, by index), each three numbers in the twin's plane units, which already put both
  recordings on one scale. Crossed, the knobs carry nothing about which trial a metamer came from, and both states are
  seen equally, so a change of gain, floor or entropy cannot be the anomaly. The activity is before DOI only; the five
  after-DOI settings are three numbers a trial from DOI+, which the 2026-12-14 ruling (*"training will see NO DOI+
  data"*) did not foresee: his to rule.
- **Chains, not complete generations, pure to neural activity** (Doug: *"Test is a little weird then... When we
  hybridize, I think we have to stay pure to neural activity"*; *"That way, there isn't a bleeding of activity"*; and,
  correcting my reading that no start may hold the photo: *"I mean don't bleed different neural activity vectors"*,
  *"The two ends are still noise and photo for one activity vector"*): a hybrid never mixes metamers of two different
  activity vectors (two trials). A chain belongs to one activity vector and walks from its noise-start metamer to its
  photo-start metamer in ten links, each started from the one before blended a step toward the photo-start metamer:
  continuous, incomplete by design. The chain's first link is a noise-start metamer, the test that counts: 1,000 of the
  held-out trial's 10,000.
- **Tested first in the space**: chains beside the generations, for the lemur and the sunglasses, to see whether they
  draw continuous paths from noise to photo in the ruler's layout.

**The morph interpolations, kept for later** (Doug, 2026-12-16: *"I think we should still add your interpolations if
we need, just because they are driven by our distance metric in future training sessions, but we can be pure to start
and just use that for distance"*): training starts on real metamers alone; the metric's morphs (chapter 30) are read as
distance now and stay available as training material for a later session.

**The bleed, controlled** (Doug, 2026-12-16: *"we need to control how much the image bleeds in. Maybe it should just be
50/50 to start, which is the naive answer and we go from there"*): a hybrid starts from its first metamer blended with
the far end by the share s, up (1 − s) M(z) + s x and down (1 − s) M(x) + s z; s = 0.5 first, one hybrid each way, and
the two at 50/50 should meet if the recipe has one way between noise and photo.

**What "corrected" means, before any training** (Doug, 2026-12-16: *"The goal is to proove a point with 10K to
ourselves, if its in the right direction, try to get to 100K or whatever else we can get to in time. But if we don't
believe in our ability to define "corrected" we won't have a clear lens to detect anomalies"*; and of the order, *"you
aren't ready to build the dataset! We haven't finished prep yet"*, *"If we fuck up the training, we won't get
something"*). Mine, to his yes: a picture of one activity has a place by the proved ruler, p = d(picture, the nearest
noise metamer) / (d(picture, the nearest noise metamer) + d(picture, the photo metamer)), 0 a raw noise-start metamer,
1 the photo-start metamer, the most corrected this activity allows (its distance to the photo the floor). Corrected:
place near 1 and distance to the photo near the floor; how corrected: the place. Believed only if the prep shows place
tracking how lemur-like the pictures look (the filled space's strip, cell 0 to 9, a steady approach to the lemur, every
seed); then 10,000 proves the point if the held-out trial's noise-start metamers are carried near 1 and the DOI+ ones
fall short, the shortfall the anomaly; then toward 100,000 in the time left.

**The recipe and its path, the pipeline's** (Doug, 2026-12-16: *"FAST and correct. WE have developed a metamer recipe
over time. We want to use the right one"*; *"why quick at all if most arent'"*; *"No averaging over seeds anymore
right?"*). Every metamer is the pipeline's recipe, metamer.synthesis.cobos_batch as its cover states it (1,000 steps,
SGD at 100 on the gradient blurred 1 px for Suite2P, each cell's error in its training standard deviation, the lab's
featurevis driver), confirmed by the twin pipeline's session for the three-knob family; the starts are his rulings.
The path is the pipeline's rule (make.py): the one the box's own check (checks.path) passed, the quick path's Triton
kernel held to the fast path within 1.4e-3 of a pixel, else the fast path; the same pictures, only faster; 64 rows a
batch, the size every sweep found fastest, a short batch padded to one shape. No metamer here averages the seeds: each
is made through one seed alone; the pipeline's own metamers average them, by his separate ruling.

**How the prep is graded, and what decides interpolation** (Doug, 2026-12-16: *"Give an ETA for when the report will
be ready as well as a rubric for how you will grade the result. We need to deciee if we will need interpolation and and
that might need to be driven by research into diffusion and anomaly detection and this network"*). Set before the
results, for each photo (the lemur, then the sunglasses as its replication); each criterion pass, partial or fail:

| | criterion | read by | pass |
|---|---|---|---|
| A | the way from noise to the photo reads as a steady approach to the photo | his eye on the strip, cell 0 to 9, each seed; the ruler's distance to the photo falling cell by cell | 4 of 5 seeds by eye, and the distance falling in every seed |
| B | real metamers fill the way, the middle included | cells holding a metamer, per seed, of ten | 9 or 10 every seed; a hole in cells 3-7 is the sign below |
| C | children move: no fixed point | a child's distance from its nearer parent over its parents' distance, first generation | 0.3 or more |
| D | seeds differ at the noise end and agree near the photo | the spread of the seeds' metamers by the ruler, cell 0 against cell 9 | smaller at 9 |
| E | metamers started near the photo look like the photo (his hope) | the photo-start metamer's distance to the photo against a noise-start one's | under half |

What follows: A and B pass, then the training set is real metamers alone, pure, and interpolation waits. B fails with a
hole in the middle (the recipe snaps to the noise-like or the photo-like end), then real metamers cannot populate the
way and the morph intermediates go in, as the bridge's path. C fails, then more mutation, not interpolation. A fails,
then the ruler does not define "corrected" and nothing is trained until it does. The research (Guth et al.'s model;
diffusion anomaly detectors) is read against this before the call.

**Guth's model, read for this fine-tune (2026-12-16; the three papers and the repo at c84182f).** No published work
fine-tunes these models: every one is trained from scratch, so ours carries its own checks.
- **Keep their objective and noise levels** (the denoising term plus the time-score term, added with no tradeoff;
  noise variance log-uniform 1e-9 to 1e3, `noise.py`), the noise embedding's defaults (the checkpoint's
  `embed_noise_level_in_range: false`), and d = 2,560 for our 40 x 64 frames (their `DatasetInfo` assumes square
  images; `guth.py` computes its own loss with 2,560). No EMA, clipping or warm-up in the repo; Adam, 5e-4 theirs, our
  5e-5 a fine-tune's choice.
- **Memorisation is likely at 10^4 metamers of one photo** (Kadkhodaie et al. 2024: faces from scratch memorise at
  10 and generalise near 10^5; our images are far less varied). Watch it: train against held-out denoising error at
  each noise level (memorisation shows as train error falling at unit slope while held-out stays), and the two-halves
  test - two fine-tunes on disjoint halves compared on held-out metamers; their disagreement is the floor below which
  no anomaly score means anything.
- **Score energy two-sided**, against the held-out trial's distribution: the log density favours smooth, low-contrast
  pictures (their Fig. 4; A.3: *"out-of-distribution detection may be unreliable"*), so a smoother DOI+ metamer could
  read as more probable; and check any score against contrast and stroke density before calling it anomaly.
- **The lab's own restorer** is an alternative to the probability-flow ODE in `guth.py`: Kadkhodaie & Simoncelli
  2021's Algorithm 1 (h0 = 0.01, beta between 0.01 and 1).
- **Conditioning** (for the lens): one sentence in their Discussion, the losses and architecture unchanged; a
  condition would enter as a gain through the noise embedding, keeping homogeneity (an inference; no code).

**How diffusion anomaly detectors build their normal sets and choose their noise (read 2026-12-16;** AnoDDPM, Wyatt et
al. 2022; Pinaya et al. 2022; AutoDDPM, Bercea et al. 2023; DDAD, Mousakhan et al. 2023; DiffusionAD, Zhang et al.
2023; THOR, Bercea et al. 2024; pDDPM, Behrendt et al. 2023; Kascenas et al. 2023; Graham et al. 2023; SinDiffusion,
SinDDM**).**
- **Normal sets of a few hundred to 15,000**, little or no augmentation (DDAD: *"augmentation transformations may
  masquerade as anomalies"*): none of ours.
- **Every normal source the test comes from must be in training, or it reads as an anomaly** (THOR adds same-source
  normals). For us: every seed, every start kind, every trial but the held-out one - and the knobs. **The DOI+
  metamers are read at their own knobs, gain and floor about 16% below the normal trials'; a detector that never saw
  those knob values flags the knob shift itself.** That is the case for his simple DOI features, the after-DOI knob
  settings in the normal set (his call, deferred to what the prep shows).
- **The restoration noise is swept, never assumed**: published starts run from sigma about 0.36 to 1.7 (steps
  200-500 of 1,000); starts as low as ours (sigma 0.2) keep the anomaly (AutoDDPM's *"noise paradox"*: healthy
  fidelity falls as the start rises, detection rises). `guth.py` now sweeps sigma 0.1-1.0, each level's held-out
  restoration error first, each score a z-score against the held-out trial at its level, combined (Graham et al.).
- **Thresholds at each position from held-out normals** (Pinaya: the 97.5th percentile at each position), never tuned
  on anomalies; `padim.py` already reads each position against the held-out trial.
- **Gaussian noise, not simplex** (THOR: *"Simplex noise proves unsuitable for general anomaly detection tasks"*).
- **On interpolation**: the detectors restore through noise; none trains on intermediate pictures between the anomaly
  and the normal. So the detector needs no interpolation; the lens (the bridge to the photo) is where the rubric's
  hole-in-the-middle test decides it.
- **One image, many variants**: a model that sees the whole image memorises it (SinDiffusion); no paper trains on many
  metamers of one image.

**How the 10K detector will be graded** (set 2026-12-16, before any result; Doug: *"Do research and prepare a rubric as
it runs"*). For the lemur, each pass, partial or fail; what fails is written as a statement about the instrument at this
rung, never about whether DOI acts (Nancy's chapter 9):

| | criterion | read by | pass |
|---|---|---|---|
| 1 | it restores the normal almost perfectly | the held-out trial's denoising error at each noise level against the training trials' (the memorisation watch), and its restoration residual | held out within about a tenth of train |
| 2 | its floor is known | the two-halves test: two fine-tunes on disjoint halves, their scores of the held-out trial compared | the halves agree; their disagreement is the floor |
| 3 | DOI+ stands out beyond the floor | DOI+ metamers outside the held-out trial's own percentiles (two-sided for the energy; each noise level's z-score for the residual) | well beyond the 5% the held-out trial gives by construction, and beyond the floor |
| 4 | the anomaly belongs to the activity | the DOI+ maps' share of variance between trials (ICC), against the held-out trial's between seeds | above it |
| 5 | it is not the knob shift | the detector also taught after-DOI knob settings, beside the one without | most of the separation survives |
| 6 | the seeds agree on where | each position's exceedance, seed by seed, for one DOI+ trial | the same places |
| 7 | it finds what is planted | a distortion of known place and size put into held-out metamers | found at its place |
| 8 | it is clarified, by eye | the restored lemur crisp where normal, the maps local rather than diffuse | his reading |

What follows: 1-3 and 8 pass, then it goes to David; 1 fails, the normal is loose, more data or more seeds; 3 fails,
the instrument does not resolve DOI's change at this rung, and the next rung is the answer; 5 fails, DOI's change in
the picture is mostly its change of state (gain, floor), itself a description of how it acts.

**How pictures are read**: as seen (each picture's own 1st-99th percentile stretch, then z-scored), not through the
floor-twins report's focus (Doug, 2026-12-16: *"no everything we've done is an improvement"*).

## Report 1: the preparatory tests

- **The metric as a ruler**: chapter 30's halfway test, his page by eye at each picture's own contrast.
- **Each seed alone**: one trial's metamer through each of the five seeds beside the five together (his check of
  2026-12-15: *"I see those as 5 different metamers"*).
- **A space of metamers** (*"build a space of metamers, using the 5 cores, starting at noise and at the image and the
  building intermediaries, and organize them in a space approximately according to our distance metric, which should
  be documented in the report"*): for one trial of the lemur and of the sunglasses, each seed alone; generation 0
  from noise and from the photo, later generations from hybrids of earlier metamers; every metamer laid out by
  multidimensional scaling of the ruler's distances, the distance and the scaling's fidelity stated on the page.
