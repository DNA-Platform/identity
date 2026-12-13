# Sprint 26 — The floor and the light

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `report delivered` (2026-12-13): kalman-for-suite2p.pdf Part 2 (slides 19-38) and the paper
  the-floor-and-the-light.pdf, every page looked at; awaiting his reading. See [Where things stand](#where-things-stand).
- **before it:** [Sprint 25](25-sprint-25--the-kalman-floor-for-suite2p.md), the Kalman floor (loops 0 to 3) and its
  verdict.

---

His a x + b with a tool for each half: b, the floor, read only where the cell is quiet (loop 4); a, the gain, the
microscope's measured light. Then the twin trained on it without the sine map, beside the maximin twin on the same
cells, and our tests. The report stays `src/reports/caiman-and-suite2p/kalman-for-suite2p.pdf`, extended.

## The request, verbatim

Doug, 2026-12-13, after Sprint 25's verdict (*"Explain better what you succeded at and failed at. I can't even tell if
you think something went right"*; *"Can you please try to synthesize and take responsibility"*), of the plan:

> *"Sounds great and get it in the report, which is really good so far. I like what your're doing there*
>
> *Feel free to loop and try different Kalman veriations if you see something justifiable and even elegant but more
> sophisticated, just explain you reasoning, and move forward and build the twins. I don't think we want to need
> sinenorm with this. Imagine you are addressing that. You can test that the MEIs are the same or are more clear or
> whatever. You have a feel for why your floor almost worked but didn't. You can probably get a sense for whether you
> are improving this. Feel free to peek at the calcium imaging / kalman filtering for specific use cases. It might be
> there. Or it might be related to other domains where you have a sort of convolved spike train. Do your work. You are
> doing great"*

The plan he approved (mine, 2026-12-13): (1) the model as a short theory paper - b the Kalman floor, a the measured
light, x stationary in fixed units; why one cell's trace cannot identify its own floor, and why the shared trace and
the light can; (2) a simulated recording with minute-long bouts and a planted light fall, every part recovered, the
slow speed fitted properly; (3) the dataset (floor, then over the light), the twin before DOI beside the maximin twin
on the same cells and settings - **without the sine map** (his edit); (4) explained variance, MEIs by eye, the rest
test at Run 4's size.

## Why the floor almost worked, and the change (loop 4)

Loops 1 to 3 made the floor the trace's slow **mean**, shifted down by a constant (Suite2P's 8th percentile). A bout
raises the mean, so it raised the floor; learning the speed from the field's shared trace (loop 3) made it slower, not
different in kind. But activity only adds fluorescence (spikes are never negative: Vogelstein et al. 2010; Friedrich,
Zhou & Paninski 2017), so the floor is seen only where the cell is quiet, and there the trace is the floor plus noise
and nothing else. **Loop 4 reads the floor on the quiet windows only**: the structural model's level with every active
window missing to the smoother (D&K 2012 section 2.7), so a bout is bridged from the quiet on either side; which
windows are active is read from the floor itself and iterated (a window more than two noise sds above it; the
asymmetric truncated quadratic of baseline estimation, Mazet et al. 2005); the noise is read below the floor, where
only noise lives. The released form of the same idea is the Allen Institute's two-photon pipeline's inactive-frame
floor (frames above a line plus 3 sd masked, the floor the median of the rest over 600 s; ophys_etl_pipelines, read in
its code; de Vries 2020 used a 180 s running median, a different floor); CNMF's baseline is the fluorescence averaged
over an interval with no spikes. Ours is its Kalman form.

**The gain**: the light ruler (light_ruler.py, 2026-12-09) at its slow part only - its running median over 600 s, the
Allen pipeline's floor window - because the light's brief dips come with the animal (pupil r -0.41, running r -0.25; chapter 4)
and behaviour is evidence. The activity above the floor is divided by it to the power each field's gain follows it
with, learned before DOI on 12-1's activity by minute with the repeated test images left out (his *"train on DOI- under
the assumption that a should be 1"*); the published divide (power 1, Suite2P's FAQ) beside it. Dividing by each cell's
own floor (dF/F) is ruled out on these traces: the stored trace is 3.854 (F - 0.7 Fneu) + 292.4 (chapter 3), an offset
the light never touches.

## Predictions, written before the real recordings ran

The simulated recording's first two rounds had run (below, Where things stand); the real recordings had not.

| | Prediction | Fails if |
|---|---|---|
| R1 | By eye, on Sprint 25's example cells: loop 4's floor runs under unit 137's bouts and under unit 4229's eight-minute bout (loop 3 rose into it), and under the bouts at rest | it rises into a bout |
| R2 | Active windows: 25 to 75% of a cell's windows (the simulated kinds 27 to 74%) | under 10% or over 90% |
| R3 | The speed learned on 12-1's quiet windows: a reach under a minute (simulated 0.25) | - (descriptive) |
| R4 | 12-1, the median unit's mean by minute, over the light: no more minutes outside the band than loop 3's 41 of 107 | more than 41 |
| R5 | The held-out repeats' gain, 12-1 by ninths: without the light it falls as every floor (to about 0.87); over the light at the learned power, inside the shuffled band in every ninth and in every field | the gain still falls by more than the band, or rises |
| R6 | The gain's law: fields 1 and 3 near 1.0 to 1.1, fields 2 and 4 near 0.6 (chapter 4's 1.10, 0.61, 1.11, 0.59) | - (descriptive) |
| R7 | Rest: more windows at zero than loop 3's 5.1% (the floor at the quiet's mean, not below it), fewer than the maximin's 31% | outside 5 to 31% |
| R8 | Over the light, the images after DOI within 10% of the images before DOI in level (the rough division: 220 against 210) | more than 10% apart |
| R9 | Over the light, rest after DOI at or above rest before (the rough division: 196 against 184): "possibly some gain" | rest after DOI more than 10% below |
| R10 | Units at FEV >= 0.15 before DOI, over the light: at least loop 3's 2,503 (the repeats no longer drift in gain) | fewer than 2,503 |
| R11 | The simulated shared bouts: the light carries part of them, so over the light their gain inside the bouts falls below outside (0.9 to 1.0); without the light, 1 | below 0.9: the light must have the activity taken out first |

The twins (after the dataset):

| | Prediction | Fails if |
|---|---|---|
| T1 | Explained variance: the Kalman floor's twin over the light, no map, at least the maximin twin's, no map (FEVE median and correlation to the repeat average) | lower |
| T2 | MEIs by eye: the same cells' MEIs with the same structure as the maximin twin's (place, orientation, polarity), and cleaner than the maximin's no-map twin (its cross-hatch, fine detail 0.257 against 0.153 on the map) | different structure, or more cross-hatch |
| T3 | The rest test: no better than the maximin twin's (0.82 of the distance left at rest, 0.54 on image trials): chapter 28 put the gap in rest's own fluctuations | - (it decides only if it moves) |

## How the twin's dataset is chosen, written before the real numbers came home

- **The floor:** the loop-4 version whose floor, by eye on Sprint 25's example cells, runs under the bouts and does
  not follow the trace's slow wandering in quiet stretches. If both speeds (each cell's quiet windows; the field's
  quiet windows together) run under the bouts, the slower one, the shared speed: it leaves slow activity to the
  activity ("we don't believe in drift").
- **The light's power:** the one under which the held-out repeats' gain is flattest across the four fields (the
  median over fields of the gain's trend % an hour, nearest 0); the learned power if the two tie within a point.
- Recorded here, 2026-12-13, before either was seen: on the first real numbers only 7% of windows read as active
  (R2 failed for field 1 of 12-1) and the learned speed was 12 s, which on these traces would take the small activity
  under the threshold, so loop 4 at the shared speed (`floors.py --model bottom-shared`) was started beside it
  (`run-20261213-0247-kalman-bottom-shared-floors`).

## The figures

1. The simulated recording, one cell a kind: the planted floor, the maximin, loop 3, loop 4 (simulate_light.py's page).
2. The real floors on Sprint 25's example cells, loop 4 beside loop 3 (pre-DOI images, pre-DOI rest).
3. The day by minute, mean and sd, with loop 4 and loop 4 over the light.
4. The held-out repeats' gain by ninths, every field, with and without the light.
5. The twins: explained variance; the MEIs of the same cells side by side (maximin sine map, maximin no map, the
   Kalman floor over the light no map); the rest test's distance left.

## Where it stops

At the twins' tests (T1 to T3) and the report rebuilt with them, every page looked at. A loop that changes the floor or
the light is run only if a prediction fails for a reason the next loop names; the gain as a Kalman state (a_k on the
repeats) is the next sprint's, not this one's.

## Where things stand

*(edited, never appended; last edited 2026-12-13)*

- **The readers** (a workflow of three, 2026-12-13): the twins' code mapped (Run 4's twin.py command, 744 cells, 5
  seeds, 22 minutes a twin; no explained variance, MEIs or distance-left script existed), every correction already
  tried (25 versions; no twin ever trained on light-divided data), and the literature (the floor is separated from
  slow activity only by one-sidedness pinned at quiet frames, an independent measurement, or structure shared across
  cells; the Allen inactive-frame floor; photometry's control channel; MLspike's Brownian floor; Aravkin's generalized
  Kalman smoothing).
- **Built** (`b3a97d6c5` to the Sprint 26 plumbing commit): kalman.py loop 4 (structural_level_masked, each cell its own
  missing windows, equal to statsmodels to 6e-15; bottom_level; learn_bottom; learn_bottom_shared); simulate_light.py;
  floors.py --model bottom with the light and the gain's law; deconvolve variants kalman-bottom, kalman-bottom-light,
  kalman-bottom-light-1; checks by field; twin.py --cells-of and --measure; the_clip.py --twins kalman and the distance
  left (reproduces chapter 28's 0.823 and 0.537).
- **The simulated recording, round 2** (`run-20261213-0214-kalman-simulate-light-2`, 144 cells, six kinds): loop 4's
  floor error 0.02 to 0.10 of the floor's range in every kind (loop 3 0.08 to 0.35, loop 1 to 2.8, the maximin to 2.1);
  a bout lifts it 1% of its height (maximin 41%, loop 1 39%); of a slow rise in a quiet rate it takes 14% (loop 3 92%,
  loop 1 100%). Its learned speed is fast (reach 0.25 min) and harmless there. Over the measured light the planted
  gain comes back to 0.96 to 1.04 at the last ninth (0.81 to 0.87 without).
- **The simulated recording, round 3** (in `run-20261213-0234-kalman-bottom`, 168 cells, seven kinds with bouts shared
  by 24 cells, the light's slow part): loop 4's floor error 0.02 to 0.10; over the light's slow part the planted gain
  comes back exactly (1.000 to 1.004 at the last ninth), the shared bouts 1.048.
- **Loop 4 on the real traces** (`run-20261213-0234-kalman-bottom`, and at the shared speed
  `run-20261213-0247-kalman-bottom-shared-floors`):
  - **R2 failed:** only 5 to 11% of a cell's windows read as active (the median cell 6 to 7%), against the simulation's
    27 to 74%: on these traces most spikes raise the trace by less than twice its noise, so amplitude cannot mark them.
    The floor of the quiet windows then sits at the middle of the trace's noise (47 to 48% of frames below it, loop
    3's 8%), and after OASIS 84% of frames rest at zero (loop 3 58%).
  - The speed learned on each cell's quiet windows is 12 s (0.2 min): fast enough to take small activity. At the
    field's shared speed the reach is 2.3 to 3.1 min in 12-1 and about 22 min at rest (12-2, three fields of four).
  - **By eye, at the shared speed:** at rest the floor stays flat under unit 4999's bouts (loop 3 rose about 100); in
    12-1 it still rises into unit 4229's eight-minute bout, about 170 against loop 3's 230, because that bout sits
    inside the noise band and nothing marks it active (**R1 failed** for that cell).
  - **The gain's law failed:** learned from the activity by minute against the light, the powers came out 2.0, 2.0,
    3.2 and 2.0 (r 0.54 to 0.62): the activity by minute rises and falls with the light's slow dips, which come with the
    animal, so the slope measures the animal. Recorded and not used; the light is divided at power 1, the published
    divide. (At the shared speed the same estimator gave NaN: minutes of non-positive activity; now guarded.)
- **Loop 4's datasets** (`run-20261213-0234-kalman-bottom`, home): the held-out repeats' gain in 12-1, % an hour:
  maximin -11.4, loop 3 -9.8, loop 4 (the floor only) -13.5, loop 4 over the light at power 1 **-0.3**, at the learned
  power (2 to 3) +18.9 (the failed law). The median unit's sd: maximin -12, loop 4 over the light -4.8. Units at FEV >=
  0.15 before / after DOI: loop 4 over the light 2,668 / 1,927 (maximin 2,628 / 1,889, the most of any version). Rest
  windows at zero 48% (R7 failed). By eye loop 4 at each cell's quiet speed (12 s) follows the trace's wandering inside
  the noise: rejected.
- **Loop 5, the light first** (Doug's invitation to loop: *"try different Kalman variations if you see something
  justifiable and even elegant"*): the paper's Corollary 4.2 - divided by the light, a cell's floor is beta_t + d/l_t,
  which moves only with its own optics and the offset's slow rise; every movement the cells share is the light's,
  measured. Each trace over its field's light's slow part (power 1) first, then loop 4's floor of the divided trace at
  the shared speed (`floors.py --model bottom-shared --over-light`, variant `kalman-over-light`,
  `run-20261213-0311-kalman-over-light-twin`, home; its twin step stopped because a run sees only the data folders that
  existed at its launch). Reach 3.2 to 7.1 min in 12-1. **By eye** the smoothest floor yet: at rest flat under unit
  4999's bouts; unit 4229's eight-minute bout lifts it about 90 (loop 4 at the shared speed 170, loop 3 230): R1 in part.
  Its checks: the held-out gain in 12-1 +1.1% an hour (fields +0.2, +5.2, -4.4, +7.1), sd -3.5% an hour, 2,567 / 1,868
  units, rest 49% at zero, levels 65.7 / 54.2 / 59.4 / 72.6 (images after DOI +10.5%, rest after +9.6%).
- **The light's power, field by field:** at power 1 the bright fields (1, 3) hold and the dim ones (2, 4) overshoot by
  10 to 28% over 12-1 - chapter 4's powers (1.1 and 0.6) are real; the pooled trend hid it. **Loop 6**
  (`light_power.py`, `run-20261213-0350-kalman-light-powers`, running): each field's power learned on half the repeats
  (the even places in hash order, the team's gain law), the other half held out; learned 1.28, 0.62, 1.84, 0.23 (r 0.25,
  -0.35, 0.57, -0.62) - the right direction, noisy from nine blocks of fifty images.
- **The twin** (`run-20261213-0346-kalman-over-light-twin-2`, home): twin.py --no-map --cells-of 33977-suite2p-baselined
  on `33977-suite2p-baselined-kalman-over-light`, the maximin twin's 744 cells, 5 seeds; validation 0.312 to 0.320
  (the maximin's no-map twin 0.323 to 0.328). Measured beside both maximin twins (twin.py --measure; the report's
  `twins.json`), on the 353 cells reliable on all three: FEVE 0.560 (maximin, sine map), 0.549 (maximin, no map),
  **0.537 (ours, no map)**; correlation to the repeat mean 0.644, 0.692, 0.683. Sixteen MEIs side by side: **the same
  structure** in every cell (place, orientation, polarity); fine detail 0.143, 0.177, 0.169 - the sine map's the
  smoothest, ours a little cleaner than the maximin's without the map. **The rest test** (Run 4's size, the share of
  the distance from grey still left, own scale, every start): rest before DOI 0.89, 0.82, **0.78**; after 0.84, 0.78,
  0.76; image trials 0.75, 0.54, 0.52 (the before-DOI scale, fair scramble: 0.90, 0.84, 0.82).
- **The report**, [kalman-for-suite2p.pdf](../../../src/reports/caiman-and-suite2p/kalman-for-suite2p.pdf), 38 slides:
  Part 1 (slides 2-18) word for word as delivered on 12-12 (checked against the committed PDF's text); the title line
  now names both parts; Part 2 (19-38): where Sprint 25 left us, why the floor almost worked, the paper, the simulated
  recording, the real traces (what the simulation did not have), loop 5's floors, the light's power (failed from
  activity), the standards field by field, loop 6, the spread, the cells, the twins (explained variance, MEIs, the rest
  test), the predictions marked, what we conclude. Every page rendered and looked at; three fixed (a title under its
  figure, a caption into the footer, R8 rounded to look passed).
- **The predictions, marked** (loop 5 unless named): R1 in part (flat under rest's bouts; an eight-minute bout lifts
  it about 90, loop 3 230); **R2 failed** (6-7% of windows active); R3 descriptive; **R4 failed** (64 of 107 minutes
  outside the band; sparser events narrow the band itself); R5 in part (pooled +1.1% an hour against -11.4, the dim
  fields overshoot); **R6 failed** (powers 2.0-3.2 from activity: the animal); **R7 failed** (49% of rest at zero);
  **R8 failed narrowly** (+10.4%); R9 held (+9.6%); R10 held (2,567); R11 held (1.03); **T1 failed narrowly** (0.537
  against 0.549); T2 in part (the same MEIs, not clearer than the sine map's); T3 better than said (0.78 against 0.82).
- **My position** (the report's last slide): a real improvement in the data's units - the gain is the light before DOI,
  the floor is the trace at the cell's quiet - and the same twin without the sine map, not yet a better one. Next, at
  his word: each field's power learned on the once-shown images (the team's method, the repeats held out) and the twin
  retrained; then the DOI comparisons in fixed units.
- **Why a mathematician might not be impressed by the paper** (to hand over with it, not yet improved): Proposition 2.2
  is a limit, with no rate or bound for a given memory and length; the quiet-window estimator's consistency is not
  proved (its fixed point, and the bias from activity under the threshold, are named, not bounded); Proposition 3.3
  conditions on exact end values; the light's power is set to 1 by argument, not derived; the neuropil subtraction's
  activity-driven part is outside the model (only its constant part is the offset d); the selection of the quiet
  windows depends on the values, so the likelihood on them is not the full one.
- **The paper** built: `library/theory/the-floor-and-the-light/the-floor-and-the-light.pdf`, 6 pages, 29 checks pass
  (`check.py`: SymPy for Propositions 2.2, 3.3 and 4.1; the simulated recording's claims).


## Wrong turns, so they are not taken again

- **Judging a floor on a simulated recording whose spikes stand far above the noise** (rounds 1 and 2): every
  quiet-window floor passed, and on the real traces only 7% of windows could be marked. Plant spikes inside the noise.
- **Learning the light's power from the activity by minute** (floors.py gain_law): the light's slow dips come with the
  animal, so the slope measured the animal (2.0 to 3.2). Learn it where the light's movement is not the animal's, and
  hold a test out.
- **A floor's speed learned on each cell's quiet windows** (12 s): it follows the trace's own wandering inside the
  noise. Learn the speed where cells' activity averages out, and on the trace over the light.
- **Reading a pooled gain trend as flat** (+1.1% an hour): the fields cancelled (+7 and -4). Read every field.
- **Training a twin in the run that builds its dataset:** a run's worktree sees only the data folders that existed at
  its launch. Build the dataset, close, then launch the twin.
- **Citing de Vries 2020 for the 600 s inactive-frame floor:** that is the Allen Institute's released pipeline code; de
  Vries 2020 used a 180 s running median.
