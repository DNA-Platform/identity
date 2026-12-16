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
- **The edges confirmed (Doug, 2026-12-16, about 06:20):** *"The edges look good btw"*, *"As far as I can tell by
  eye"*. The lemur's set was made in 24 minutes (3,408 metamers, 27,540 morph states); the sunglasses' follows. Asked
  how I feel about fine-tuning Guth, Kadkhodaie & Simoncelli's model on it: good, with the one risk the research names
  (one clean target invites the constant map, the lemur for anything) and its guards read at every level - short
  training first, the collapse alarm (another photo's metamers), planted discs and warps that must grow with their
  strength, the locality knob, readings A and B beside the network-free baseline. If it collapses early, the published
  fix is patch-level training with a smaller receptive field (SinFusion). Before training, the corrector and the set
  builder are reviewed for silent bugs (a workflow, three concerns, each checked). The results go into the prep
  document (his: *"Looking forward to seeing results in the prep document too"*).
- **The corrector works on DOI-, and the lemur's DOI+ keeps a remainder (07:15, run-20261216-0701, 2,000 steps).**
  Fixed first, from a code review and the smoke: each state told the noise level typical of its place on the path
  (told its own distance, the model was half told the answer, and the smoke drew checkerboards); rate 1e-5 with
  clipping; the one call as the headline read; the read by k. The lemur, median distance to the photo in the window
  (monitor levels), the five seeds together, as made -> restored:

  | | singles | pairs |
  |---|---|---|
  | training | 0.136 -> 0.034 | 0.129 -> 0.027 |
  | held out | 0.111 -> 0.039 | 0.104 -> 0.036 |
  | DOI+ | 0.203 -> 0.131 | 0.181 -> 0.107 |

  By the ruler, what is left to undo: held out 0.47 px, DOI+ 1.36 px. By eye: held-out DOI- comes back as the lemur;
  DOI+ as a hazy lemur with features displaced about the face and eye. The collapse alarm holds (the sunglasses'
  metamers stay sunglasses, 0.36 -> 0.32); planted discs come back at about 30% of their strength, in proportion;
  planted warps are mostly undone, as designed. One control already in the numbers: DOI+ pairs, less noisy than DOI-
  singles, stay at 0.107 while DOI- singles come back to 0.039 - the remainder is not just noisier activity. The
  sunglasses show no remainder yet (held out 0.073, DOI+ 0.074), its corrector trained without its knob variants (they
  had leaked the held-out range) and its held-out harder. Next (run-20261216-0732): the knob control - the same DOI+
  activity read at DOI-'s median knobs, since DOI+'s own knobs (gain and floor x0.84) lie outside the range trained on
  - with the morph states every 0.05 and 6,000 steps; then the sunglasses remade with the training-only knob range. A
  skeptical review of the remainder's other explanations runs beside it.
- **The lemur: a positive result by his definition (08:00, run-20261216-0732, 6,000 steps, morph states every 0.05).**
  Median distance to the photo, the five seeds together, as made -> restored (one call):

  | | singles | pairs |
  |---|---|---|
  | held out (DOI-) | 0.111 -> 0.021 | 0.104 -> 0.016 |
  | DOI+ | 0.203 -> 0.107 | 0.181 -> 0.081 |
  | DOI+ read at DOI-'s knobs | 0.180 -> 0.097 | 0.184 -> 0.092 |

  - DOI- restored nearly exactly, the held-out trials five times nearer the photo than as made (the ruler: 0.18 px left).
  - DOI+ keeps about five times more (1.1 px by the ruler), and the knob control keeps it: read at DOI-'s median
    knobs the same vectors keep their remainders (Spearman 0.80 across the 55 vectors; medians 0.092 against 0.081).
  - It is the trial's own: the five seeds alone agree on which vectors keep it (Spearman 0.84, 0.70 to 0.91, seed
    against seed); a single trial's remainder against the mean of its pairs', 0.96 (n 10).
  - Trial by trial (restored; held-out DOI- 0.017 and 0.024): 2588 0.267, 2589 0.127, 2590 0.223, 2591 0.088, 2592
    0.026, 2593 0.065, 2594 0.168, 2595 0.144, 2596 0.066, 2597 0.027. Two DOI+ trials come back as DOI- does; eight
    keep 3 to 15 times more. The remainder tracks how far each DOI+ metamer was from holding the image as made
    (Spearman 0.93): what DOI+ did not hold, the corrector cannot give back.
  - By eye: held-out DOI- comes back as the lemur, crisp; DOI+ as the lemur with displaced bright structure, or, where
    the metamer held least, hazy. The collapse alarm holds (the sunglasses' metamers stay 0.30 from the lemur).
  - The held-out restoration was still improving at step 6,000.
- **The trials page (08:06, the saved model read again):** held-out DOI- trials come back as the photo (0.016-0.024,
  0.18-0.36 px); DOI+ by what remains - 2590, 2594, 2595, 2589 the lemur with the face displaced, smeared or split
  by a dark bar (1.6-2.5 px of structured flow); 2588 haze, which read at DOI-'s knobs carries wavy stripes across the
  face; 2591, 2596, 2593 milder; 2597 and 2592 clean, as DOI- (pages/corrector-22220-large-trials.png).
- **What the remainder is, questioned ([chapter 34](34-the-remainder-questioned.md)).** Much of it may be DOI's known
  cut in response gain (Michaiel, Parker & Niell 2019) seen through the lens: six of the ten DOI+ singles lie below
  the gains the corrector trained on (5.55-8.46) and carry most of it (Spearman -0.62); the knob control moved the
  knob inputs, not the activity. Inside the trained gains DOI+ still keeps a remainder (median 0.047 over 18 vectors;
  2591, 2596). Deciding controls made: gain plants on DOI- activity (scaled 1.0 to 0.62), DOI+ averaged over k = 1 to
  10, the one call told six noise levels, a level-and-contrast fit. Either answer is how DOI acts.
- **The sunglasses at full scale (08:47, run-20261216-0805; set remade with the training-only knob range).** As made
  -> restored: held out 0.203 -> 0.034 (singles), 0.032 (pair); DOI+ 0.229 -> 0.046 (singles), 0.213 -> 0.031 (pairs);
  at DOI-'s knobs 0.039 and 0.031. By the ruler 0.35 px held out, 0.38 px DOI+. By eye (pages/corrector-14089-large-
  trials.png) every DOI+ trial comes back photorealistic, the face crisp, and three (4155, 4157, 4152) carry a local
  anomaly in the same place - a bright spot at the bridge of the glasses, the nose, with up to 0.95 px of local flow:
  his "artifact in an otherwise crisp picture". Read at DOI-'s knobs those three come back clean, while 4151 and 4150
  come back worse: for the sunglasses part of what remains depends on the state the activity is read in. The
  sunglasses' after-DOI gains lie inside the gains its corrector trained on; the lemur's mostly below - the two
  photos' difference is the one the gain plants decide (run-20261216-0902).
- **The controls (09:15, run-20261216-0902): DOI+ lies on the curve of weakened held-out DOI-, as every unseen input
  does; matched by its measured gain, a gain cut accounts for about 60% of the lemur's remainder** (the headline
  corrected at 10:15 by three independent checks; their corrections below). The held-out DOI- trials with their
  activity scaled down (the gain and floor knobs scaled with it), never trained on, as made -> restored (one call):

  | held-out DOI- | single trials | their pair |
  |---|---|---|
  | x 1.0 | 0.111 -> 0.021 | 0.104 -> 0.016 |
  | x 0.9 | 0.140 -> 0.040 | 0.131 -> 0.040 |
  | x 0.8 | 0.187 -> 0.074 | 0.179 -> 0.061 |
  | x 0.7 | 0.240 -> 0.146 | 0.232 -> 0.130 |
  | x 0.62 | 0.290 -> 0.214 | 0.270 -> 0.192 |

  - DOI+ lies on that curve: at the same distance as made the weakened held-out trials come back to 0.096 (singles)
    and 0.064 (pairs); DOI+ to 0.107 and 0.081. Trial by trial DOI+ sits on both sides of it (median excess -0.012 to
    +0.001); the 0.01-0.02 I first read is the medians compared across a convex curve.
  - **The curve is not specific to gain** (the checks, 10:15): every input the corrector never trained on lies on it -
    DOI+ at any gain, DOI+ averaged, each seed alone. The corrector gives back what its input holds; distance restored
    follows distance as made, whatever made the input far.
  - **Matched by gain instead**, each DOI+ trial against a held-out trial weakened to that trial's own measured gain
    (DOI+'s median x0.80 of the held-out's): 0.073 (singles) and 0.056 (pairs), against DOI+'s 0.107 and 0.081. A gain
    cut of DOI+'s size leaves about 60% of the lemur's excess over the held-out; DOI+ is drawn farther from the photo
    than its gain alone explains (most of all 2590: 0.223 against 0.068).
  - The plants scaled the floor knob with the activity. The floor is Suite2P's slow baseline (the across-cell mean of
    the 60 s maximin), which across trials does not move with gain (r -0.007 before DOI, +0.089 after), so at x0.7
    and x0.62 every plant's floor (5.9-7.8) lies below all 11,801 trials the twin saw. Remade with the floor held.
  - Averaging DOI+ brings it nearer (k = 1: 0.107; k = 4 to 10: 0.049-0.061) but not to the held-out's 0.017-0.024,
    and it stays on the gain curve all the way.
  - Not the read's mechanics: told other noise levels, the one call brings DOI+ no nearer than 0.074 (told 0.25) while
    the held-out reaches 0.017 (told 0.20). The best level-and-contrast fit leaves DOI+ at 0.072 and the gain plants at
    0.061: both keep their distance, so for neither is it lightness alone.
  - The sunglasses: DOI+ comes back as the held-out does from the same distance (excess -0.003), and the gain plants
    come back well even at x 0.62 (0.058).
  - What this cannot yet say: whether the after-DOI *pattern*, brought back to DOI-'s gain, holds the lemur. A
    corrector's output distance follows its input's, whatever made it. So the gain plant runs in reverse next
    (run-20261216-0933): every DOI+ vector with its activity scaled up to DOI-'s median gain, its pattern its own, read
    through the same corrector. If the remainder goes, it was the gain; if it stays, it is in the pattern.
- **The gain plant in reverse (09:45, run-20261216-0933): brought to DOI-'s gain, 6 of the lemur's 10 trials come back
  to DOI-'s own spread (InDI); four do not** (corrected at 10:15 by the checks; I had counted 8 against a loose bar).
  Each DOI+ vector's activity times c = (DOI-'s median gain) / (its own gain), its gain and floor knobs times c,
  entropy its own (dataset.matched); read through the same corrector, never trained on. The lemur's single trials
  have c from 1.02 to 1.69 (median 1.31: the after-DOI run at about three-quarters of DOI-'s gain). The five seeds
  together, single trials, medians:

  | | as made | restored, one call | restored, InDI |
  |---|---|---|---|
  | held-out DOI- | 0.111 | 0.021 | 0.018 |
  | DOI+ at its own gain | 0.203 | 0.107 | 0.098 |
  | DOI+ at DOI-'s gain | 0.165 | 0.052 | 0.023 |

  - Trial by trial at DOI-'s gain, InDI: 2592 0.016, 2589 0.017, 2596 0.017, 2593 0.018, 2597 0.022, 2595 0.024 -
    within DOI-'s own spread (0.014-0.024 over its ten singles); 2591 0.032 and 2590 0.039 nearer but not there;
    **2588 (0.219, c 1.69) and 2594 (0.090, c 1.44) far at both gains tried.**
  - By eye (the trials page's seventh column, the one call): 2592 and 2597 as the held-out; 2596, 2593, 2589, 2595 the
    lemur, softer; 2590 lighter, its face shifted about a pixel; 2591 dimmed; 2594 the lemur's outline without its
    highlights; 2588 haze.
  - **What remains follows how well the twin draws each trial** (the checks): across the ten singles the remainder at
    DOI-'s gain against each trial's re-evoke (Spearman -0.90) more than against c (0.58). 2588 and 2594 are the two
    the twin re-evokes worst (0.35 and 0.37; the held-out 0.63). 2594 stays above the weakened-DOI- curve in every
    reading at a distance as made inside DOI-'s range: the clean candidate for a change beyond gain. 2588 is not yet
    separable from its scaling (the largest, c 1.69) and its floor.
  - **The match was not clean:** it scaled the floor knob too (above), to 8.7-14.5 against DOI-'s 9.5-11.1, four
    trials beyond the trained range. Redone with the floor held at its own value, and with gain and floor both at
    DOI-'s.
  - Seed by seed the match mostly fails: by InDI 18 of 50 single-seed metamers reach the held-out's level (10 of 10
    held out do). The result is the five seeds together's.
  - Pairs: one call 0.081 -> 0.035, InDI 0.039 -> 0.019 (the held-out pair 0.016 and 0.019).
  - The two reads keep different things. InDI erases planted discs and warps 2 to 5 times more than the one call, so
    InDI is the lemur's restoration read and the one call the more sensitive anomaly read - but the one call too
    erases most of a plant (it keeps 10-16% of a disc), and **the window distance cannot see a local anomaly at all**
    (a planted disc moves it by 0.0014). Local anomalies need local maps, read against the held-out's. InDI is no
    restoration read on the sunglasses (held out 0.049-0.057; the photo itself carried 0.17 away). By the one call DOI+
    at DOI-'s gain keeps 0.052, about two and a half times the held-out's.
  - The sunglasses' after-DOI run kept DOI-'s gain (c 0.83 to 1.32, median 1.03) but not its floor (8.2-8.7 against
    9.8-10.9). Little changes (0.046 -> 0.041, held out 0.034). **The anomaly at the bridge is a loss**: the photo's
    bright nose between the lenses comes back grey (4155 -0.25 over a 5 x 5 patch; 4157 -0.14, 4152 -0.09; held out
    -0.01 to -0.04), bright only in the |restored - photo| map. It follows the floor: at DOI-'s gain 4155's floor came
    to 10.56 and its dimming went, 4157's and 4152's stayed near 8.9 and theirs stayed; at DOI-'s knobs all three
    come back clean while 4151 and 4150 acquire it.
  - **What it says, as corrected.** For six of the lemur's ten after-DOI trials, the pattern scaled by one number
    reads as the lemur; about 60% of the lemur's remainder is its lower gain. The rest follows how poorly the twin can
    draw each after-DOI trial, with 2594 the clean case beyond gain. Whose cut the gain is - DOI's, the microscope's
    falling light, the mouse's state - this lens cannot tell; the two photos' runs lost different gains (the lemur's
    x0.76, the sunglasses' x0.97) while both lost floor (about x0.8), so it is not one fall for the whole recording.
- **The hardest fold (10:48, run-20261216-0959): the held-out floor is not the easy pair's.** The first two repeats
  shown held out (2648, 2649: re-evoke 0.55 and 0.59, the lowest of the ten; the first fold's pair 0.63), the set made
  again without them, the corrector trained the same (6,000 steps). The training's own trace, the held-out one call:
  0.088 at step 668, 0.038 at 2,667, **0.022 at 6,000** (the first fold's easy pair: 0.019); the collapse alarm flat
  at 0.31. The hardest DOI- trials come back as near as the easiest. The run's records stopped at their first write (a
  name clash, fixed in a4f60feaf); its reads are made again from the saved model in run-20261216-1056, with the
  floor-held plants and the first anomaly maps.
- **The floor, held (11:22, run-20261216-1056): gain alone explains little; gain and floor most.** The plants and the
  reverse plant made again with the floor knob held at the trial's own (it is the slow baseline; a gain does not move
  it), and the reverse plant also read at DOI-'s gain and floor. Lemur, single trials, medians:

  | | as made | one call | InDI |
  |---|---|---|---|
  | held-out DOI- | 0.111 | 0.021 | 0.018 |
  | DOI+ at its own gain and floor | 0.203 | 0.107 | 0.098 |
  | DOI+ at DOI-'s gain, its own floor | 0.196 | 0.080 | 0.060 |
  | DOI+ at DOI-'s gain and floor | 0.161 | 0.039 | 0.020 |

  - **A gain cut alone does little.** A held-out trial weakened to each DOI+ trial's own gain, its floor its own,
    comes back to 0.028 (DOI+ 0.127 over the same nine trials, the held-out 0.021): 7% of the excess. The earlier
    "gain match" scaled the floor too, and the floor did most of its work.
  - **Read at DOI-'s gain and floor, 8 of 10 come back by InDI** (0.016-0.023, DOI-'s own spread 0.014-0.024);
    **2588 (0.194) and 2590 (0.113) do not**, and the hard fold's corrector agrees (0.229, 0.149). By the one call
    the median is 0.039 against the held-out's 0.021: 2 of 10 within DOI-'s spread.
  - The sunglasses: gain alone changes nothing (0.046 -> 0.044); gain and floor bring DOI+ to 0.029, below the
    held-out's 0.034. 4155's bridge dimming goes with the floor.
  - Re-evoke rises when the floor is DOI-'s (2588 0.33 -> 0.43, 2594 0.35 -> 0.46): the twin draws the after-DOI
    activity better at DOI-'s baseline.
  - **The floor is about the size of the light's fall.** DOI+'s floor knob is x0.84 (lemur) and x0.80 (sunglasses) of
    DOI-'s, the microscope's light x0.82 (chapter 15); the gain x0.76 and x0.97. The lens sees the knobs, not their
    cause: DOI's, the light's, or the state's.
- **The anomaly maps (11:22, run-20261216-1056), and their own test failed.** Each restoration's |restored - photo|
  as z against the 18 held-out restorations, pixel by pixel in the cells' window; a picture's score the mean of its
  top 5% of z; the bar the held-out maps' own largest, each left out in turn (lemur 7.9, hard fold 6.6, sunglasses
  4.3).
  - **The known answers fail:** the planted disc scores 1.5 (lemur), 2.7 (hard fold), 2.1 (sunglasses), all below the
    bar; the planted 3 px warp 1.4, 1.6 and 4.5. The corrector erases a local plant into the held-out's own variation,
    as it was built to. So these maps cannot see a local anomaly of that size.
  - **DOI+ scores far above the bar anyway** (lemur 3.7 to 43 at its own gain). Read at DOI-'s gain and floor, the
    lemur's above the bar are 2588, 2590, 2594, 2595 (first fold) and 2588, 2590, 2594 (the hard fold); the
    sunglasses' 4150, 4151, 4155. 2588, 2590 and 2594 stand out in both folds.
  - The lemur's three remaining folds run now (run-20261216-1134, about two hours), so each DOI+ trial gets a
    cross-conformal p-value against all ten left-out DOI- trials.
- **Paused by Doug: one image is not working (2026-12-16, about 14:00).** Of the sunglasses' trials page, where DOI+
  4156, a metamer that barely holds the face, comes back as the crisp photo (0.042): *"Interesting but too memorized"*.
  Then *"Listen, pause. This isn't working"*; *"We need more images"*; *"No, the one image isn't working"*. Chapter
  33's first dispute come true: with one target the corrector draws the photo whatever it is given (Kadkhodaie et al.
  2024: a denoiser copies up to ~100 photos and generalises at ~100,000). His next design: *"Clearly the system needs
  to abstract. What if we check what metamers look like that were part of the twin training? If they look like
  metamers, maybe we train exclusively with them, and then use all of the test images as test"*. So: the corrector
  trains on metamers of the twin's training trials (4,873 photos before DOI, each shown once), after a look that
  they are metamers like those of trials the twin never saw (the 100 validation photos' single trials, the 100 test
  photos'); the test is every test photo's trials, before DOI and after. The re-read of the five folds at DOI-'s gain
  and floor (run-20261216-1349) finished on the box and is not yet home.
- **Metamers of trials the twin trained on look like metamers (run-20261216-1446, 14:50).** Twenty single trials
  before DOI, evenly spaced through the 4,873, the five seeds together from the blank at their own knobs, beside the
  seven test photos' first single trials made the same way: by eye the same kind of picture (the twin's strokes and
  checker over the photo's layout, no photographic detail). The twin predicts its trained trials a little better
  (median r 0.49 against 0.44; the test photos span 0.22-0.57); re-evoke 0.61 against 0.55. My call, on the prep
  report's last slide: acceptable to train with. Doug's next: *"prepare to train with a similar training dataset except
  just with metamers and the intermediaries. All test DOI- trials and all DOI+ trials will not be in"*; the
  interpolation is again chapter 30's TV-L1 warp and dissolve.
- **The set across photos, generating (run-20261216-1502, from 15:02).** Doug: *"Let's build that training set"*;
  *"remember to generate the test images for DOI- and DOI+ as well, so everything is generated"*; and of the store,
  *"You can get rid of these ones - we can't be hording 100,000 test images"* (the one-photo sets, 1.8 GB, deleted;
  their records and pages stay in git). across.py, plan 2a117c0706e4: train 4,873 (each with 19 TV-L1 states to its
  own photo, 97,460 pairs), validation 100, test DOI- 992, test DOI+ 971 (read at DOI 0); 5,073 photos; the five
  seeds together, the blank, own knobs; about 0.5 s a metamer. corrector_across.py written: each metamer to its own
  photo, the validation photos its check while training (and own photo first among the hundred), the test read
  only at the end. Training waits on his go; a 20-step smoke first.
- **The recipe, researched (15:40; chapter 35 to hold the research).** Fine-tune the whole network (PITI: pretrained
  beats scratch more as data shrinks), Adam 2e-5 after 200 warm-up steps, batch 128, EMA 0.999, every read through
  the EMA weights; the pool on the card (*"if it's not GPU optimized on the box it's a bug"*). His ruling on when to
  stop: *"if an anomaly can be generalized from DOI- it is not an anomaly we want to detect ... if DOI- has anomalies
  we aren't done training"* - train until unseen DOI- comes back; the planted disc describes, never stops. His three
  hours (*"We have three hours. I want to try to get a DOI+ test together"*): 50 minutes of training, then a first
  DOI+ look at the checkpoint the validation photos choose; DOI+ is not read before. Upsampling: later (his).
- **The anchor (his, 15:35): the corrector turns up the resolution on what we already see.** *"We already see the
  anomalies. This network is meant to turn up the resolution on what we can see by eye"*; and DOI+ read at every
  check-in (*"test DOI+ metamers, especially ones with no held image. See if the results start to separate - DOI-
  restored and DOI+ not"*; *"if can see evidence that it works for even ones that are held, that would be
  amazing"*). So: DOI+ read at every checkpoint beside DOI-, never choosing; the test trials compared like for like
  by one shared ruler of how far each started from its photo (held most, held least); and eight pairs followed, a
  DOI- trial that holds and a DOI+ trial with an anomaly seen by eye (no image held: the lemur 2588, the mountain
  5573; a pattern: the lemur 2597's stripes, the clock 3242's rings, the beetle 11's wavy stripes; changed: the
  sunglasses 4152's white lower face and 4155's checkered glasses, the dog 150's streaks). A positive result: DOI-
  becomes its photo while the DOI+ anomaly stays, drawn sharper on a near-photo.
- **His idea, for later (15:58): the source of MEI patterns is the source of hallucination.** *"For the network to
  generalize, there will be a sort of basis set for natural scenes, and with things like the Fourier transform or
  wavelets for jpegs, even small changes lead to distortion"*; *"jpgs! Don't they have slightly psychedelic
  distortions in certain cases?"*. Its published footing: generalising denoisers use geometry-adaptive harmonic bases
  (Kadkhodaie et al. 2024), JPEG's coefficient errors ring and shimmer along edges, and the form constants are the
  cortex's own unstable patterns (Ermentrout & Cowan 1979; Bressloff et al. 2001) - the clock pair's concentric rings.
  My evaluation (asked: *"Please evaluate my thoughts so you can judge and make decisions"*): any code for images
  under a budget errs in the shape of its basis - JPEG in cosines (ringing, mosquito noise, the basis showing through
  as stripes and checkers; its DCT near the natural images' principal components, its quantisation set by human
  visibility), the twin's metamers in MEI-like features, a generalising denoiser in contour-following ripples; so a
  well-trained corrector should show DOI+'s remainder as ripples and halos along contours, and DOI- held out will
  carry the same shape, weaker - DOI is what DOI+ carries beyond it. Decided: JPEG (quality 50, 20, 10) planted on the
  validation metamers at every checkpoint, its surviving share beside the disc (corrector_across.JPEG).
- **The loop (his, 15:52):** *"just keep iteratively training, generating more test images, testing on DOI- and DOI+
  in intervals, innovating on the training dataset carefully, and pulling more test DOI- and DOI+ pairs in as you go,
  but not too many"*. Rounds of training resumed from the kept state (corrector_across --level rounds --resume), one
  innovation at a time between them, looked at first (each seed alone, then knobs near each trial's own); a few new
  pairs a round. It stops when unseen DOI- stops coming closer across two rounds, or at his word.
- **Round 1 at 4,000 steps (17:00; run-20261216-1637): it works, by his eye.** Doug: *"I see it working. The part of
  the DOI- metamer restored looks like real parts of the target. It may only show the sunglasses, but those look
  right"*; *"The DOI+ doesn't have that property"*. Looked at again, enlarged: before DOI the restorations draw real
  parts of the photo in their places (the sunglasses 4242: the bright nose between the lenses, a lens each side, the
  pale lower face; 4239 the nose and bridge; the mountain's horizon; the dog's white body); after DOI they draw parts
  the photo does not have (4152: one dark lens with a streak dropping from it, no nose; 4155: a dark blob below the
  band; the mountain: a dark blob in the sky). I had read it first as blur and numbers (validation 0.174 as made to
  0.124; like for like DOI+ as DOI-) - his reading stands. Then his: *"Just do a small batch every big chunk of steps
  with known DOI+ artifacts, so it's just a sanity check to guide training"*; *"please show me pictures. I NEED you to
  not quantify this only. You need to look"*; and upsampling the network's picture for the artifacts (*"Maybe the
  sunglasses one would already have done that if we upsampled in the network"*).
- **A selective blur: "an eraser that leaves the most plausible real part" (his, 17:10).** Doug: *"Maybe it's just
  blurring"*; *"It feels like it might be a selective blur"*; *"Like an eraser that leaves the most plausible real
  part"*. Tested by eye (each metamer blurred as much as best matches its restoration, level and contrast fitted):
  where it is only a blur, the restoration looks like the blurred metamer (the clock after DOI: its bright crescent is
  the rings blurred; the mountain and beetle after DOI); where it is selective, the restoration is sharper than any
  blur and what is sharp is a real part of the photo (the mountain's straight horizon, the sunglasses' nose between
  the lenses, the dog's upright body, the lemur's dark surround) - and after DOI 4152 a single sharp lens, no nose.
  Mine: this is the one call of a denoiser that generalises (Kadkhodaie et al. 2024: it keeps what fits natural
  images along the picture's own geometry, erases the rest); so DOI's patterns themselves are erased, and the anomaly
  shows in what is left. The draws (round 2) and the upsampled network test whether it can draw the patterns.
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
