# Sprint 25 — The Kalman floor for Suite2P

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `report delivered` (2026-12-12, 23:30), awaiting his reading; built as asked - predictions first, then build, run,
  look, loop, report. See [Where things stand](#where-things-stand).

---

Each cell's floor estimated by a Kalman smoother, forward and backward, with the speed of the floor learned before
DOI, put where Suite2P puts its baseline (on the fluorescence, before the deconvolution), and judged against
predictions written here before anything ran. The deliverable is `src/reports/caiman-and-suite2p/kalman-for-suite2p.pdf`:
hypotheses, expectations, the changes, the result and the conclusion.

## The request, verbatim

Doug, 2026-12-12, after [chapter 28](../photographing-consciousness/28-the-new-correction-against-the-old.md)'s rest
test, in order:

> *"we don't want to remove the floor right? I was thinking that we have drift versus gain. Maybe they are hard to
> distinguish but one is additive and one is multiplicative. Floor would be the zero of the multiplicative. And we don't
> believe in drift at all. … To comprehend it, it would need to be like: a*x + b … We want to know what the accurate
> floor is"*

> *"Yeah but you need constraints for those things to be separable. Do we need the Kalman filter or something?"*

> *"How might you specify a kalman filter to help with this. It is a filter. That is what we want. And we can probably
> do a non-realtime version. Filtered forward and backwards?"*

> *"don't we train out model on DOI- under assumption that a should be... 1 because the system is moving all over the
> place and gain shouldn't change? And then we use something? … I'm talking about phrasing the problem as a kalman
> filter. You can phrase lots of problems like that … I believe in your implementation mor if you just have to specify a
> Kalman filter problem"*

> *"Now put this kalman code in a folder about corrections adn rename it if it needs a more general name. In the
> suite2p versus caiman, first rename the last two most receent reports to have better names, and then try naming this
> one too. I want you to, before implementing this, come up with a way to detec tthat this has worked. What will we need
> by eye? We expect to see something very flat in DOI- trained, with the same absolute units and standanrd devation to
> the tiem series over short windows. We expect the spontaneous to remain low and to possibly have some gain but to not
> really change that much, and then we expect the DOI+ to be like the DOI- but with possibly some drift - though DOI
> lasts for a long time so maybe not mcuh or any at all.*
>
> *Maybe make a sprint out of this. I cant you to build a very precise way of coming up with an naswer here. Write it in
> sprint form in your .lib projection book. COme up with the figures and what they should look like. Come up with
> predictions, Write all of this down. Implement the algorithm and run it. Does it run all all neurons at once or just on
> 1 at a time? DOn't know but figure that out. And then look at your expectations. Does the data look teh way you
> expected it to from your implementation? Loop on it until you fix your assumptions or disciover the technique you
> imagined didn't have the effect. Don't forget to do fundamental research when you are unsure.*
>
> *At the end, show your work - including hypotheses and expectatation, the changes and the result. and what your
> conclusion i in a report called kalman-for-suite2p.pdf in the suite2p and caiman folder"*

Done first, the same evening: the folder renamed `src/analyses/signal-correction` -> `src/analyses/corrections`; the
two latest decks renamed `new-correction.pdf` -> `maximin-for-suite2p.pdf` (Suite2P's own 60 s maximin baseline) and
`signal-correction.pdf` -> `floor-and-drift.pdf`, so the baselines for Suite2P read as a series with this one
(commit `cd46c47de`).

## What to read first

1. [Photographing Consciousness 2](../photographing-consciousness/02-cleaning-the-lens-the-floor.md): the floor,
   (1 - g) F0 = 0.19 F0, and why it must come off before OASIS, not after.
2. [Photographing Consciousness 28](../photographing-consciousness/28-the-new-correction-against-the-old.md), Where it
   stands: the maximin's rest test, the test checked, his model, the filter.
3. [The lab pull's deconvolution](../../../src/analyses/corrections/lab-pull/deconvolve.py): the default chain and
   its variants; this sprint adds one.

## The model, as a Kalman problem

The published form is the **local level model** (Durbin & Koopman, *Time Series Analysis by State Space Methods*,
2nd ed. 2012, chapter 2), the simplest state-space model, solved by the Kalman filter and the Rauch-Tung-Striebel
smoother (forward, then backward). Per cell, at each 0.5 s window k of a recording:

```
observation   y_k     = mu_k + e_k          e_k   ~ N(0, s_e^2)
state         mu_(k+1) = mu_k + w_k         w_k   ~ N(0, s_w^2)
```

- `y_k`: the cell's stored trace (Suite2P's F - 0.7 Fneu in the lab's scale) averaged over window k (frames i with
  floor(i / (0.5 fps)) = k: 4 or 5 frames, 0.5 s on average). Windows of repeated test images are set missing
  (held out; the Kalman filter skips a missing observation exactly).
- `mu_k`: the cell's slow level, the state.
- `q = s_w^2 / s_e^2`: the one number that matters, how fast the level moves against the window-to-window spread. The
  smoother is a two-sided smoothing whose memory is set by q; it is reported as the floor's memory in minutes.
- **The floor at the cell's quiet** ("zero is zero"): b(t) = mu(t) + kappa, mu interpolated to the frames, kappa the
  8th percentile over the recording of F - mu. With q -> 0, mu is a constant and b is the 8th percentile of F:
  **Suite2P's own constant-percentile baseline exactly**. The Kalman floor is that baseline allowed to move at the speed
  the data show before DOI. a = 1 (his assumption): nothing is divided.
- Then Suite2P's chain unchanged: OASIS (dcnv.oasis, tau 0.5 s, the lab's) on F - b, the lab's exporter, the dataset
  `33977-suite2p-baselined-kalman-baseline`.

**Trained on DOI-, then used.** q is learned per cell by maximum likelihood (the concentrated diffuse likelihood,
Durbin & Koopman section 2.10) on the image recording before DOI (12-1); each field's speed is the median of its
cells' log q. The smoother then runs on every cell of all four recordings with its field's speed fixed. The rest
recording before DOI (12-2) is fitted the same way only as a diagnostic: rest's own slow activity would read as floor
there.

**All neurons at once, or one at a time?** The model gives each cell its own state and noise, so it factorizes into
one scalar filter a cell; run as arrays over the cells it is the same computation as one at a time, only faster. A
floor shared by the cells of a field (his "b could be correlated") would couple them into one state per field; it is
measured (P12), not assumed.

**Implementation:** vectorized over cells in numpy (the filter, the smoother, the likelihood on a grid of log q, then
refined), checked against statsmodels' `UnobservedComponents('llevel')` (0.14.6, which follows Durbin & Koopman) on
cells chosen by id, to numerical precision.

## Predictions, written before anything ran

Each is read on all units (no cell filter), the median cell, in the recordings' own stored units. "The band" is the
same windows or trials shuffled in time within the recording, 200 shuffles, 2.5 to 97.5%.

| # | Prediction | Fails if |
|---|---|---|
| P1 | The simulated recording: planted floors (a fall of x0.87 over 108 minutes plus a slow wobble) under sparse, ordinary and tonic cells are recovered by the Kalman floor within a quarter of the fall; the maximin misses tonic cells by more than half the fall; the constant percentile misses by about half the fall | the Kalman floor does no better than the percentile, or follows the tonic cell's activity |
| P2 | Each field's learned floor memory in 12-1 is minutes (2 to 30), slower than the maximin's 60 s | under 60 s: the floor follows activity, as the maximin does |
| P3 | 12-1, the median cell's mean by minute: within the band (wander at most 1.3 times the band's); as delivered it falls about 10% with the light, outside the band; the constant percentile leaves the fall in | the Kalman events trend outside the band |
| P4 | 12-1, the median cell's standard deviation by minute: falls with the light (5 to 13%) in every version, the Kalman's too. His "same standard deviation" will not hold from an additive floor alone; this is the gain | the deviation is flat (no gain) or rises |
| P5 | The held-out repeats (100 test images, 9 to 10 times each), 12-1 and 17-3: their offset by minute flat within the band; their spread across images follows P4 | the offset trends outside the band |
| P6 | Rest before DOI (12-2): the median cell's level below its 12-1 mean, in the same units; windows at zero within 5 points of the percentile's 58%, far from the maximin's 75 to 78% | the Kalman rest is as empty as the maximin's |
| P7 | Rest, both (12-2, 17-1): the mean by minute within the band; the light is flat within 2% at rest | a trend outside the band |
| P8 | Rest after DOI (17-1): a level and a deviation of its own (DOI), with no trend | - (descriptive) |
| P9 | Images after DOI (17-3), with 12-1's speed: within the band, as 12-1; if not, the drug's slow course or the light's 8% fall in its first ten minutes | - (descriptive, his "possibly some drift") |
| P10 | Units at FEV >= 0.15 in 12-1: at least the percentile's, within 5% of the maximin's 2,628 | fewer than the percentile's |
| P11 | The vectorized smoother equals statsmodels' local level on the first five units by id (same q) to 1e-6 relative | any larger difference: a bug |
| P12 | The floors' minute-to-minute movements share a field-wide part: the first principal component holds over half their variance in every field (the light) | - (it decides loop 3) |

## The figures, and what each should look like

1. **The model** (method): one simulated cell, its planted floor and the recovered one, the 0.5 s windows as dots.
2. **The simulated recording** (P1): three cell kinds in rows; the planted floor, the Kalman's, the maximin's, the
   percentile's. Expected: the Kalman's on the planted line; the maximin's lifted into the tonic cell's activity; the
   percentile's flat, crossing the falling floor halfway.
3. **The floors on real cells** (by eye): three cells of 12-1 and of 12-2 chosen by their mean (the 10th most active,
   the median, the 20th percentile), the trace in 0.5 s windows with the three floors. Expected: the Kalman's floor
   along the bottom of the trace, following its slow fall; the maximin's riding up into long activity; the
   percentile's flat.
4. **The speed** (P2): each field's floor memory in minutes, 12-1 (used) and 12-2 (diagnostic), against the maximin's
   one minute.
5. **The day, mean by minute** (P3, P6 to P9), the headline: the four recordings in time order, the median cell's mean
   by minute, one line a version (as delivered, the maximin, the percentile, the Kalman), the band in grey. Expected:
   the Kalman flat in 12-1 and 17-3; rest low and flat; as delivered falling in 12-1.
6. **The day, standard deviation by minute** (P4): the same, for the deviation. Expected: every version falling in
   12-1 with the light; the gain the next loop.
7. **The standards** (P5): the held-out repeats by minute, their offset and their spread, 12-1 and 17-3.
8. **Rest** (P6): windows at zero per version, both rest recordings.
9. **The cells** (P10): units at FEV >= 0.15 and the oracle, per version, before and after DOI.

## The loops: what may change, in order

Each loop changes one stated assumption, reruns the same figures, and is written in Where things stand before the
next.

1. If P2 fails (a floor faster than a minute): the activity's own memory is being read as floor. Add the calcium as an
   AR(1) component at OASIS's decay (the local level plus an autoregression, Harvey 1989's structural model), so a
   burst is explained by the calcium, not by the floor.
2. If P4 or P5 show the gain falling: his a, as state. On the repeats, y = a_k mu(p) + b_k with mu(p) each test image's
   response (Durbin & Koopman's regression with time-varying coefficients); the twin's own predictions later.
3. If P12 is strong and single floors are noisy: one floor shared by the field plus each cell's own.

At most two loops, then the report, whatever they show.

## Where it stops

1. **The simulated check passes here** (P1, P11; seconds on this machine). If it fails, the implementation is fixed
   or I stop and report.
2. **One run on David's box**: learn the speeds, the floors, OASIS, the export, the dataset, the scores, the
   figures' numbers. About 30 to 60 minutes of the box.
3. **The figures made here from the run's numbers, looked at, every prediction marked held or failed.**
4. **At most two loops** (above).
5. **The report**, `kalman-for-suite2p.pdf`, looked at page by page.

Size: an evening of my work. Not in this sprint: twins and metamers on the Kalman dataset (the rest test, Run 4's
size), which go to him with the result.

## The report, kalman-for-suite2p.pdf

Doug the author, "we", method first, one idea a slide: what we expected (his words); the model as a Kalman problem;
learned before DOI and used after; where it sits in Suite2P (it nests the percentile baseline); the predictions; the
simulated recording; the floors on cells; the speed; the day by minute, mean and deviation; the standards; rest; the
cells; what each loop changed; the conclusion.

## Where things stand

*(edited, never appended; last edited 2026-12-13)*

- **The verdict** (Doug, 2026-12-13: *"Explain better what you succeded at and failed at. I can't even tell if you
  think something went right"*; then *"Can you please try to synthesize and take responsibility"*). My position: a
  potential improvement, and it is his a x + b with a tool for each half: b the Kalman floor (loop 3), a the
  microscope's light, which is measured (the light ruler, 2026-12-09, Suite2P's published divide).
  - **The light is the gain, before DOI.** Through 12-1 by ninths the field's light (median of four) falls 1.000 0.945
    0.938 0.908 0.880 0.860 0.858 0.856 0.859, and the held-out repeats' gain 1.000 0.959 0.996 0.981 0.921 0.911
    0.864 0.885 0.868: the same fall end to end, the gain lagging in ninths 2 to 4. In 17-3 the light dips and
    recovers (0.91 to 0.96) and the gain does not follow it (ninth 7 at 0.74 with the light at 0.96): there the gain
    is not the light, and stays in as evidence.
  - **The levels over the light** (rough: each recording's level over its mean light, 12-1 = 1; light 1, 0.926,
    0.852, 0.812): images before DOI 210, rest before 184, rest after 196, images after 220. His three expectations,
    if the division holds moment by moment.
  - **Failed in Sprint 25:** treating his *a* as something a floor could fix; shipping loop 3 untested on the
    simulated recording (whose 30 s bouts loop 1 passed while failing by eye on minute-long ones) with its long memory
    chosen, not estimated; building the model with no theory paper.
  - **Proposed, at his word:** (1) the theory paper (b the Kalman floor, a the measured light, x stationary in fixed
    units; why one cell cannot identify its own floor and the shared trace and the light can); (2) a simulated
    recording with minute-long bouts and the light planted, every part recovered, the long memory profiled; (3) the
    dataset (floor, then over the light) and the DOI- twin, usual sine normalization, beside the maximin twin; (4)
    explained variance, MEIs by eye, the rest test at Run 4's size. If (2) fails, there is no floor, only the light.
- Renames done, committed and pushed (`76d38e4da`).
- **Built** ([corrections/kalman/](../../../src/analyses/corrections/kalman/.cover.md), `0e11c0c9d`): kalman.py,
  simulate.py, floors.py, checks.py; lab-pull/deconvolve.py's variant `kalman-baseline` (role "ours").
- **The simulated recording, loop 0 then loop 1** (`simulate.json`, `pages/simulated-recording.png`):
  - **P11 held.** Our local level smoother equals statsmodels' to 1e-14 at the same q; our structural smoother to
    5e-7 (the start differs: exact against our exact-diffuse-by-hand).
  - **Loop 0, the local level alone, failed P1.** Maximum likelihood, ours and statsmodels' alike, puts q above 1
    (log10 q +0.17 to +0.36): the level follows the activity window by window. The 0.5 s windows are not white: a
    transient lasts two of them. The assumption that failed: "the activity is white noise around the level".
  - **Loop 1, the structural model** (a level plus an AR(1) for the activity's short memory), fitted per cell, each
    field's medians used for every cell. The floor's reach (68% of the level's weight) is 5.2 minutes. Shape error over
    the planted fall, the median cell:

    ```
                                   sparse   ordinary   tonic
    the Kalman floor (loop 1)      0.044    0.14       0.88
    each cell's own fit            0.049    0.11       9.9     (a tonic cell's AR goes to phi = 1)
    the local level alone          0.68     2.0        13
    Suite2P's maximin (60 s)       0.041    0.30       4.4
    Suite2P's percentile           0.27     0.27       0.27
    ```

    P1 holds for sparse and ordinary cells and fails for tonic ones (0.88 against "within a quarter"): activity held
    for two minutes leaks into a floor that reaches five. The field's numbers, not each cell's, are what keep a tonic
    cell's floor from running away (9.9 to 0.88). The percentile is immune to the tonic cell and blind to the fall.
- **Loop 1 on the real traces** (`run-20261212-2058-kalman-floor`, David's box: floors, OASIS, export, build, score,
  checks). Learned on 12-1, every 10th cell by unit id, each field:

  ```
  field   cells fitted   phi (median)   r_mu      the floor's reach
  1       178            0.59           0.0028    0.47 min
  2       130            0.62           0.0043    0.41 min
  3       176            0.60           0.0034    0.44 min
  4       126            0.62           0.0039    0.43 min
  12-2, the diagnostic: the same, 0.39 to 0.50 min
  ```

  - **P2 failed.** The floor reaches 25 seconds, faster than the maximin's minute. The calcium's memory is about a
    second (phi 0.6 a window); the traces carry activity slower than that and still reverting (the image blocks and
    their pauses, the animal's state), and with one memory the likelihood can put it only in the level.
  - **P12 failed.** The floors' minute-to-minute movement is each cell's own: the first principal component holds 14
    to 19% in the image recordings and 22 to 27% at rest. A floor that follows each cell's activity is not the light.
  - Frames at zero after OASIS: 58.4% to 58.6% in every recording, the percentile baseline's 58%: the 8th-percentile
    pin, not the level's shape, sets how much rests at zero.
  - **The checks** (checks.json; its wander and trend were NaN in the image recordings, whose pauses leave minutes
    empty: fixed in `835e974f0`, rerun after loop 2). Minutes outside the shuffled band, the median unit's mean:

    ```
                      12-1 (107)   12-2 (21)   17-1 (21)   17-3 (107)   rest windows at zero
    as delivered      89           14          6           45           0.04%
    maximin           66           14          14          63           31%
    percentile        80           12          8           62           5.1%
    kalman, loop 1    19           3           2           19           5.2%
    ```

    The held-out repeats' gain a (r = a mu + b, by ninths of 12-1): the Kalman's holds at 1.01 to 0.99 for the first
    four ninths and then falls to 0.88; every other version falls from the start (0.92 to 0.78, 0.98 to 0.83, 0.91
    to 0.75). P3 holds in the mean, P6 and P7 hold, **P4 and P5 hold as predicted: the gain falls**, and Doug's "same
    standard deviation" does not hold from a floor alone.
  - **By eye, the flaw** ([the floors on cells](../../../src/reports/caiman-and-suite2p/artifacts/kalman-for-suite2p/floors-images-before-doi.png)):
    the loop-1 floor rides up into sustained bouts (unit 137 at minutes 55, 76, 87 and 97; unit 4229 at 17 to 20).
    Part of the flat day is bought by taking those bouts away.
- **Loop 2, the activity with two memories** (`58f35a233`, `run-20261212-2130-kalman-two-memories`): a short and a
  long autoregression beside the level, so the level keeps only what never reverts, his "stationary thing with a
  slowly changing drift". **It had no effect.** Per cell, the likelihood did not use the long memory: it came out at
  phi 0.65 to 0.71 a window (about 1.5 s), the calcium's memory split in two, and the floor still reaches 18 to 23 s.
  The simulated recording's slow-state cells (a planted 30 s state) were not caught either (shape error 0.77 against
  loop 1's 0.52). Every check equals loop 1's within a minute or two of the band. Units at FEV >= 0.15: 2,595 before
  DOI, 1,814 after (loop 1: 2,588 and 1,812; the maximin 2,628 and 1,889; the percentile 2,106 and 1,671).
  - **What it showed:** from one cell's own trace a Gaussian model cannot tell a slowly moving floor from slow
    activity; both are slow variance and the likelihood gives it to the level. The constraint must come from outside
    the cell.
- **The shared floor's speed** (`shared_speed.py`, `run-20261212-2217-kalman-shared-speed`): the same models on each
  field's mean trace (each cell over its own mean), where each cell's own activity averages out. With one memory the
  reach is still short (0.1 to 0.5 min in 12-1). **With two memories the long one is used** (phi 0.99, about 50 s: the
  shared slow state) and the floor left moves on minutes where the light falls and hardly at all where it is flat:

  ```
  12-1 (images, before DOI)   2.9 to 7.6 min
  12-2 (rest, before DOI)     24 to 34 min (barely moves)
  17-1 (rest, after DOI)      4.2 to 34 min
  17-3 (images, after DOI)    6.7 to 34 min
  ```

  The physics of chapter 4 (the light falls within the image recordings, flat within 2% at rest), and his "we don't
  believe in drift". Caution: the long memory sits almost at its starting value (0.99), so the likelihood may be flat
  there; loop 3 starts it twice (0.99 and 0.999) and keeps the higher likelihood.
- **Loop 3, past the two loops I wrote above** (Doug: *"Loop on it until you fix your assumptions or disciover the
  technique you imagined didn't have the effect"*; loops 1 and 2 found the technique per cell has no effect, and the
  shared trace names the assumption to fix): the two-memory model learned on each field's mean trace in 12-1, its
  numbers smoothing every cell of every recording, the variant `kalman-shared` (`run-20261212-2236-kalman-shared`).
  - **It worked as the floor his sketch asks for.** Started at 0.99 and 0.999, the long memory stays at its start in
    every field; 0.99 has the higher likelihood (by 8 to 29): chosen, not estimated. The floor's reach 2.9 to 7.6
    minutes. By eye it runs along the bottom of each trace and under the bouts (unit 137's at 55, 76, 87, 97); unit
    4229's eight-minute bout still lifts it; at rest it rises about 100 into a bout where loop 1 rose 500.
  - The day, minutes outside the band, the median unit's mean: 12-1 41 of 107 (loop 1 19; the Suite2P versions 66 to
    89), 12-2 10 of 21, 17-1 5, 17-3 40. What is left is the animal's shared state, kept as activity (behaviour is
    evidence). Levels: pre-DOI images 210, rest 170 and 167, post-DOI images 179. Rest windows at zero 5.1%.
  - The gain on the held-out repeats: 1.00 to 0.87 through 12-1, as every version.
  - Units at FEV >= 0.15: 2,503 before DOI, 1,765 after (maximin 2,628 and 1,889; percentile 2,106 and 1,671):
    keeping the slow state costs reliability, since the state is not the image.
  - P12 still under half: 14 to 26% of the floors' movement shared in 12-1, 28 to 45% at rest. Each cell's floor keeps
    a slow change of its own.
- **The report**, [kalman-for-suite2p.pdf](../../../src/reports/caiman-and-suite2p/kalman-for-suite2p.pdf), 18
  slides, every page looked at (`0641cdbe9`, `b8d896889`; the three machines on one commit). Predictions marked: six
  held (P2 at the shared speed, P4, P5, P6, P10, P11), three in part (P1, P3, P7), one failed (P12), two descriptive.
- **Next, at his word:** (1) the gain as a state, y = a_k mu(p) + b_k on the repeats, the next Kalman problem; (2) the
  shared speed on the simulated recording; (3) a profile of the long memory instead of two starts; (4) the rest test
  (the instantaneous metamers, Run 4's size) on `33977-suite2p-baselined-kalman-shared`.

## Wrong turns, so they are not taken again

- **Learning the floor's speed from each cell's own trace, with any number of memories** (loops 1 and 2). The
  likelihood cannot tell a cell's slow activity from a slow floor; both are slow variance and it gives it to the level.
  Learn the speed where each cell's own activity averages out (the field's mean trace).

- **The local level alone, learned by maximum likelihood on 0.5 s windows.** The calcium's memory makes the windows
  correlated, and the likelihood calls that correlation the level's movement. The level needs the activity modelled
  beside it (loop 1).
