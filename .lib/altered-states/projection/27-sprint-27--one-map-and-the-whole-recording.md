# Sprint 27 — One map, and the whole recording

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `report delivered` (2026-12-13): kalman-for-suite2p.pdf Part 3 (slides 39-57), checked number by number; awaiting his reading. See [Where things stand](#where-things-stand).
- **before it:** [Sprint 26](26-sprint-26--the-floor-and-the-light.md), the floor and the light (loop 5, the twin with
  no sine map, kalman-for-suite2p.pdf Part 2).

---

Three things he asked of Sprint 26's twin, and one he left open. The floor with nothing held out. Whether the sine map
adds anything to the twin on it, and whether one sine map across every epoch takes away what the map was for. The
spontaneous metamers shown as pictures. And, if I can see one, a fuller Kalman model than his a x + b.

## The request, verbatim

Doug, 2026-12-13, after reading the report's Part 2:

> I'm not sure. I like the MEI. I'm not sure they are worse. They might capture the functional bipartite structure
> better than any. They feel like a combination of the other two. Does the sinemap add anything to this twin? I would
> love it if you put something visual about the spontaneous metamers to see what this looks like. I imagine we need one
> sine map for all epochs, which might basically kill the purpose. Like, when we do the twin, what if we take one
> sinemap on DOI- and DOI+, and when we do the three matched, one sine map across them all. That might change the
> result and it might possibly remove the utility of the sine map - but maybe give it a check
>
> Don't hold out anything after training Kaiman. we aren't doing anything predictive. You can do forward backward
> filtering, Nothing needs to be caual because there is nothing in our model that affects the data. The goal is to
> remove what we think might be spurious. If you can see other ways to articulare the Kalman filter that is a more
> sophisticated model that might help, don't stick to my linear form. Maybe you can see an obvious extension of it
>
> No need to hold anything out right? Do I make sense there? We're not encoing some secret thing about our result in
> the filter. It is just a correction

**His reading of the MEIs stands:** the Kalman twin's MEIs may carry the functional bipartite structure best, a
combination of the other two. The report's T2 mark ("the same MEIs, not clearer than the sine map's") was my reading
of a picture, not his. The new MEI pages put every twin's MEIs of the same cells side by side for him to read. They
carry no number.

## Holding out: my answer

Yes. The floor never sees which window is a repeat, so it cannot carry our result. The smoother already runs forward
and back. Loop 5 held out the repeated test images' windows, 26% of the image recordings' windows, both where the
numbers were learned and where the floor was smoothed. That was only so the gain check on those repeats could be
called held out. It also put the test images through a different path from the training images. Now nothing is held
out (floors.py `--whole`).

The one case where holding out ever mattered: a correction's number fitted to make the responses look right. Loop 6
fitted each field's light power to flatten the repeats' gain. The check of that same gain cannot then fail, and it
could remove a real slow change in the animal. The cure is not to hold some responses out. It is not to fit a
correction's numbers on responses at all: the light stays at power 1, set by the physics.

## The variants

All on the maximin twin's 744 cells (`--cells-of 33977-suite2p-baselined`), DOI-, taught 100 samples of rest at even
intervals, five seeds, the pipeline's training:

```
data                                        map                                   twin folder
maximin (33977-suite2p-baselined)           each recording its own (as always)    sine-map-even-100           made
                                            none (the lab's NeuroNormalizer)      no-map-even-100             made
                                            ONE over the three matched            one-map-even-100            new
loop 5, the repeats held out                none                                  maximin-cells-no-map-...    made
loop 5, nothing held out (-kalman-whole)    none                                  maximin-cells-no-map-...    new
                                            each recording its own                maximin-cells-sine-map-...  new
                                            ONE over the three matched            maximin-cells-one-map-...   new
```

**One map** (twin.py `--one-map`): his algorithm unchanged, made once per cell over every value it took in the three
recordings the twin's match links: every trial of 12-1, and every bin of 12-2 and 17-1. The training responses, the
samples taught, and rest before and after DOI are then on one map.

"When we do the twin ... one sinemap on DOI- and DOI+" I read as the same rule for a twin of both image recordings
(12-1 and 17-3 on one map). This sprint's twins are DOI- twins on the three-recording match, so the one map here is
the three matched. The DOI- and DOI+ pair is the next place the rule goes, at his word.

**Each test, every twin:**

- explained variance on the 100 repeated test images (each on its own targets, which are not like for like across
  maps);
- the MEIs of the same 24 cells, by eye;
- the rest test (the share of the distance from grey still left, own scale, every start);
- and the spontaneous metamers as pictures: rest moments before and after DOI through every twin, beside the same
  moments scrambled across the cells.

## Predictions, written before anything ran

- **W1, nothing held out barely moves the floor.** Its reach is 3 to 7 minutes and a test trial's windows span 1.5 s,
  so the smoother's floor under them was already set by their neighbours. The 12-1 gain trend stays within 2% an hour
  of loop 5's +1.15. The units at FEV >= 0.15 stay within 2% of 2,567 / 1,868.
- **W2, the no-map twin on it** explains within 0.01 of loop 5's (FEVE 0.537 on the 353 cells) and keeps the same MEIs.
- **S1, the sine map on the Kalman data** (each recording its own) explains at least the maximin's sine-map twin's
  0.560 on its own targets. A sine-map twin sees only each cell's order of values within a recording, and the light
  removes a slow drift that reorders them; the maximin's map could not. On the rest test it lies farther from rest
  than the Kalman twin with no map, as the maximin's did (0.89 against 0.82).
- **O1, one map keeps what the map does within the image recording.** On both datasets the one-map twin explains
  within 0.01 of the per-recording map's and makes the same MEIs: the image responses' levels move only by where
  rest's values fall among them.
- **O2, the one map changes the reading after DOI, not before.** Rest before DOI was already read on 12-1's map, so its
  distance left moves by less than 0.03. Rest after DOI is no longer read against the images after DOI, so it moves
  more than rest before. I do not predict the direction.
- **O3, on whether one map removes the map's use** (his guess): I expect it does not on explained variance or MEIs (O1)
  and that whatever the map does for the reading after DOI is gone by construction. That would mean the per-recording
  map's work was the session normalisation, which the light now does in the data's units.

## Is it principled? His question, and the compaction

Doug, 2026-12-13, while the runs went: *"Are you operating in a principled way? Do you believe you are creating a Kalman
filter that is well-formed, and respects the assumptions? Are you checkign what the result is, seeing if your approach
works, and then adjusting? Are you compacting theoretically so as to produce the simplest thing? That is usally where
the best result is - when you truly undertsand the problem"*; and *"I assume you are working with the original suite2p
and not ones with the floor removed right?"* (Yes: every floor is read from the lab's stored F - 0.7 Fneu, before any
baseline; the maximin dataset gives only the comparison twins and the 744 cells.)

My answer: not fully. The pieces are published; the whole is a chain of patches (the light, then a per-cell
random-walk floor read on windows selected by their own values, then OASIS), and its Gaussian assumption is broken
where activity sits inside the noise. The compaction our own paper's model gives: if each cell's optics hold still,
**the floor and the gain move with one thing per field, the light**, and each cell needs one constant -
floor_i(t) = d + beta_i l(t), activity = (y - d)/l - beta_i - with no per-cell floor that moves on its own. A Kalman
filter then has one proper job: the field's light as one shared state, measured by the field's mean intensity, every
cell's quiet level and every cell's noise.

**The noise as a second meter of the light** (`run-20261213-0553-noise-light`, CNMF's noise level by minute): before
DOI it falls with the light ruler in all four fields (log slopes 0.90 to 1.22, r 0.85 to 0.91; ninth by ninth within
about 2%, the dim fields included). So the light is right, and the dim fields' low first ninth after loop 5 (0.71,
0.75) is not the light's: the maximin divided by the same light gives a flatter gain there, and loop 5's first ninth
sits 7% (field 2) and 12% (field 4) below it - **the per-cell Kalman floor makes it**. After DOI (17-3) the light falls
5% while the noise holds: noted, not acted on.

**Predictions for the straight-line test** (`light_line.py`, each cell's floor the 8th percentile of each minute;
written before its numbers came home):

- **L1:** the straight line in the measured light explains most of each cell's floor's movement over 12-1's minutes
  (median share above 0.6): the light falls 14% and the floors move with it.
- **L2:** the cells' light (the floors' rank-one factor with a common offset) agrees with the measured light within 2%
  in every field before DOI, as the noise did.
- **L3:** d agrees between the two halves of the cells by unit id within 10%.
- **L4:** each cell's own slow movement, left after the line, is small for the percentile floor (median ratio 1.5 to
  3: some slow activity lifts even the 8th percentile) and larger for loop 5's Kalman floor, whose per-cell freedom
  follows slow activity.

**The straight-line test, marked** (`run-20261213-0610-light-line`): **L1 failed** - in 12-1 the line in the measured
light explains 10 to 13% of each cell's floor's movement over minutes (17% in the cells' own light); **L3 failed** - d
is not identified (the halves of the cells give -2,553 and -42 in field 3; the lab's constants give 494 in 12-1 field
1, the fit -760); **L2 failed narrowly** (the cells' light 2 to 4% under the measured in the first ninth); **L4 held** -
what is left is slow and each cell's own (10-minute means 7 to 8 times the independent minutes' spread; loop 5's floor
follows more of it, about 10). Each cell's quiet level wanders on its own by far more than the light moves it - with
the indicator's slow decay a tonically firing cell never reaches its true zero, so much of it is likely slow activity,
which one trace cannot separate from drift. The well-posed floor would be each cell's lower envelope as a line in the
light (quantile regression, d shared by the field); written, not run.

## His re-scoping, 2026-12-13

> Good plan. Please get some results in the report. You can compact if you find things that beat past results, you
> can rewrite as if you were trying that to start if it can be phrased that way
>
> I want to see MEI comparisons, metamers, and spontaneous metamers with DOI+ to compare. No one cares about the floor
> version as it was not better than the existing. It is not under review anymore
>
> Any results so far? Are we sure we are training twins efficiently?

So the floor leaves review: no Kalman twins (run C never launched); `run-20261213-0546-kalman-whole` finishes as a
record only. The sprint is now the maps on the existing correction (Suite2P's maximin), judged by MEIs, metamers and
spontaneous metamers before and after DOI, in the report's Part 3:

- **the reader** (twin.py, the three-recording match, the twin before DOI): its own map, one map (12-1, 12-2, 17-1),
  no map - all made;
- **the pair** (`pair.py`, the image pair's cells, a twin before DOI and a twin after): its own map (the pipeline's
  pair, loaded), one map over 12-1 and 17-3, no map - MEIs of the same neurons before and after DOI, and the reference
  test images' metamers before and after DOI read by the twin before DOI.

**One map, the reader** (`run-20261213-0547-maximin-one-map`): validation 0.254 to 0.257 (its own map 0.254 to 0.257),
FEVE 0.562 on its 359 reliable cells (0.560 on 358): **O1 held** - one map explains what each recording's own map
explains. The sine map's targets are less reliable than no map's (358 of 744 cells at FEV 0.15, against 744).

**Efficiency**: 1.5 to 1.6 minutes a seed, 7.9 a twin of five; the card about 80% busy with 1.6 of 16 GB. The run
protocol's close (recording thousands of pipeline files) takes about 15 to 25 minutes, more than training: so one run
for the pair's three maps, one close.

## What the maps showed, and the light (2026-12-13, evening)

**Rest's quietness** (Doug: *"The one sine map explains the data as well as a separate map for each recording - yeah
but this doesn't respect the quiteness of spontaneous. Right?"*): right that explained variance on image trials cannot
see rest. The levels the reader gives each kind of activity (median, share at exactly 0): its own map - rest before
DOI 0.26 (30%), rest after 0.36 (29%), image trials 0.34 (10%); one map - 0.24, 0.27, 0.32. On 17-3's own map rest
after DOI reads above the image trials: re-normalising the session after DOI takes its quietness away. One map keeps it.
Pooling rest's distinct values did not lift rest (my worry, wrong).

**The pages, redrawn at his word** (*"Without spontanoeus DOI+, this is nonsensical. Of course the instantaneous are
more variable than the full metamer"*): rest before and after DOI on one page, at the same aggregation - each map two
rows, the whole recording's metamer, then six single moments - and the same moments scrambled.

**His reading** (*"Doesn't look like we have the result. I am surprised. We see DOI- quieter I think"*), and his 11-29
measure (RMS contrast in the cells' crop, recipe start): on each session's own scale the single moments go 0.13-0.14
before DOI to 0.17-0.18 after under every map - DOI- quieter. The whole recording's metamer: its own map 0.030 to
0.058, no map 0.024 to 0.082, one map 0.031 to 0.035. On the before-DOI scale for every map the difference shrinks
(whole 0.029 to 0.039, 0.029 to 0.035, 0.025 to 0.040; singles 0.116 to 0.116, 0.127 to 0.139, 0.118 to 0.141).
Neither reading is fixed units: the new correction's events scale with the microscope's light, which as a fraction of the day's first light is 0.877-0.886 in 12-1, 0.805-0.816 in rest before DOI and 0.740-0.746 in rest after - about 8% lower after DOI than in rest before, 16% than in 12-1. **I first said x0.78 and 22%, from memory, to Doug and on the slides; the independent check recomputed it from the light record (runs/lab/20261209-114207-light-per-frame-33977.out through floors.write_light) and the slides were corrected.** One scale reads rest after DOI too dim by that much, while 17-3's scale also normalises away what DOI did to the image responses.

**So: the new correction over the light** (`deconvolve.py --variant light`, `33977-suite2p-baselined-light`: Suite2P's
default events each divided by its field's light, power 1, the light checked by the noise), then one map on it - the
per-recording map's drift handling put back in physical units without normalising DOI away. Building in
`run-20261213-0651-light-build`; its twins in the next run (a run cannot see a data folder made after its launch).
Doug asked *"What is this maximin? I don't recall even discussing it"* - it is Suite2P's name for its default baseline,
the new correction he approved on 12-11; I say "the new correction" from here.

**The floor run** (`run-20261213-0546-kalman-whole`, out of review) built its dataset; its last step (the twin
pipeline's ceiling) stopped on the same wall. Closed later as a record.

## The pair, and the report's Part 3 (2026-12-13, night)

**The pair** (`run-20261213-0634-pair-maps`, 1,144 cells of the image pair; 14 minutes a map): before DOI / after DOI,
cells reliable on each twin's own targets and FEVE - its own map 669 / 435, 0.594 / 0.609; one map over 12-1 and 17-3
633 / 470, 0.585 / 0.623; no map 1,144 / 1,144, 0.521 / 0.560. The independent review of pair.py found no bug; its one
gap that mattered (a seed that never converged) is now refused.

**By eye**: each neuron keeps its MEI's place, orientation and polarity through DOI under every map; after DOI the sine
maps' MEIs lose some fine bars; one map and its own map alike. The test images' metamers, read by the twin before DOI:
recognisable after DOI under every map; fainter after DOI on one map than on its own map (its own map stretches the
after-DOI responses to the full range; part of the faintness is the light, about 18% lower in 17-3).

**The rest test, the three maps** (the share of the distance from grey still left, own scale): its own map 0.895 /
0.842 / 0.753 (rest before, rest after, image trials); one map 0.897 / 0.874 / 0.756; no map 0.823 / 0.775 / 0.537.

**The predictions, marked**: **O1 held** (one map explains what its own map explains: 0.562 / 0.560; the pair within
0.014; the same MEIs); **O2 held** (rest before DOI moved 0.002 of the distance left, rest after 0.032); **O3 held in
substance** (one map removes nothing on explained variance or MEIs; what it removes is the re-normalisation of the
session after DOI). W1, W2 and S1 are void: the floor left review.

**The report**: [kalman-for-suite2p.pdf](../../../src/reports/caiman-and-suite2p/kalman-for-suite2p.pdf), 50 slides,
Part 3 at slides 39-50 (the question, the maps, explained variance, the MEIs of the twin before DOI and of the pair,
the test images before and after DOI, rest before and after DOI at the same aggregation, the scrambled control, rest's
quietness by map, his measure on both scales, the rest test, where we are); every slide rendered and looked at, four
fixed (a panel's overflow, two titles that crowded their tables or overclaimed, the tall figures set beside their
reading). Part 1 and Part 2 unchanged but for the title line.

**Running**: `run-20261213-0749-light-twins` - the twin before DOI on the new correction over the light (one map, no
map), its first passes, and the pair over the light (one map, no map). Its slides are written to appear once its
pages exist. `run-20261213-0546-kalman-whole` (out of review) stays unharvested until the sprint closes, so its older
checks.json does not overwrite main's.

## Over the light, and the check of Part 3 (2026-12-13, late)

**The new correction over the light** (`run-20261213-0651-light-build` and `run-20261213-0749-light-twins`; its twins on the
same 744 cells, its pair on the same neurons): explained variance about where it was (the twin before DOI on one map
FEVE 0.554 on 379 reliable cells against 0.562 on 359; the pair on one map 0.591 / 0.610, 689 / 421 reliable). On one
map over the light rest after DOI's median level is 0.32 against rest before 0.25 and six trials of one test image 0.28.

**The independent check of Part 3** (a workflow of two, every number and claim on slides 39-57; 35 problems): the
light's fall (8% between the rest recordings, 16% from 12-1, not 22%); one map's two readings are the same one map
asking 655 or 744 cells, not two scales; "image trials" were six trials of one test image (8612); the whole
recording's metamer before DOI is every moment not taught (2,322), not a second half; its own map reads rest on the
session's image map; "costs nothing", "the same MEIs", "clearly" overreached; numbers rounded twice. All fixed: the
numbers now come at full precision from the twins' own files (kalman-for-suite2p-maps.py), with the spread.

**Moment by moment** (his measure over the 24 moments before DOI against the 24 after, one-sided Mann-Whitney, a
description): its own map separates rest after DOI on the session's reading (0.132 to 0.173, 18 of 24, p 0.009) and
not on 12-1's (0.115 to 0.116, p 0.39) - the session's re-normalisation; one map does not (p 0.20-0.25); over the light
no map does on 12-1's scale (0.136 to 0.168, 17 of 24, p 0.006), one map shows a trend (0.156 to 0.188, p 0.13).

**My position now** (the report's last slide): for DOI- against DOI+ the sine map adds nothing - on one scale its ranks
compress the difference, per recording it makes part of it; in the light's units no map shows rest after DOI more
active, up to the lab's rescale of each movie (unread for 17-1 and 17-3). One map explains about as much as its own
map, each on its own targets, and by eye draws alike MEIs.

## The independent audit (a workflow of four, 2026-12-13)

An auditor given the paper and the code, a theorist given the physics and the measured facts, and an adversarial
verifier for each, none told my answer (journal: the session's workflow wf_2c6504f0-512):

- **Confirmed:** the input is the lab's stored Suite2P trace with no floor removed before ours; the Kalman filter, the
  exact diffuse start and the RTS smoother are correct for the model they are given (kalman.py:428-472, term by term).
- **Confirmed violations:** the quiet windows are not quiet here (5-11% marked); the missing windows are chosen by
  their own values (missing not at random); on the quiet set the residual is neither zero-mean nor white; the speed is
  not one model's likelihood; the floor over the light is not only the cell's optics; the noise grows with the light
  (one r_e, OASIS's equal weights); the events are not in one set of units across recordings (the lab's rescale of
  each movie is never divided out).
- **The theorist's simplest model** (independently the same as mine): y_i(t) = d_fR + l_f(t)[b_i + k_i c_i(t)] + e,
  one constant a cell, d from the lab's numbers (12-1 field 1: 493.6; 12-2 fields 1-4: 442, 357, 326, 417, from
  runs/lab/20261209-125423-f0-events-33977-12-2.out); the one well-formed Kalman role is the light (log l as a smooth
  common trend with a per-field deviation and an AR(1) for the animal's dips), not each cell's floor.
- **What the verifiers added:** 12-1's floor speed was used on the 20-minute rest recordings, where the same pipeline
  finds the floor nearly still (its own 12-2 fit 300 to 6,100 times slower); the field-to-field spread in the gain
  trend is in the delivered events too (no floor at all: -10.8, -9.4, -12.9, -7.5% an hour), so not only the floor's;
  with the 8th percentile's noise offset corrected, field 1's straight line is roughly what d = 493.6 predicts.
- For the new correction over the light, the offset d drops out: Suite2P's own baseline is subtracted before the
  light divides, so (F - baseline)/l is the activity over the light whatever d is. What remains across recordings is
  the lab's rescale of each movie (12-1 field 1 3.854, 12-2 3.879 to 3.986: within about 3.5%; 17-1 and 17-3 unread).

## Where it stops

At the seven twins measured (explained variance, MEIs, the rest test, the pictures), the report extended with them,
every page looked at. The fuller Kalman model is built only if one passes the paper and the simulated recording first,
and its twin is the last step.

## Where things stand

*(edited, never appended; last edited 2026-12-13)*

- Code: floors.py `--whole`, deconvolve.py variant `kalman-whole`, its config
  `33977-suite2p-baselined-kalman-whole.toml`, checks.py's version, twin.py `--one-map` (and `--cells-of` held to any
  of the reference dataset's maps with the same draw and count), the_clip.py `--twins maps`.
- Next: run A (CPU) the floor with nothing held out, its dataset, score and checks; run B (the card) the maximin
  one-map twin, measured and its first passes; then run C, the three Kalman twins on the new dataset.

## Wrong turns, so they are not taken again

*(none yet)*
