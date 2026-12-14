# Sprint 28 — Normalised to the recording

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `active` (2026-12-14, late): the focus moved to the 2-recording twin (see [Where things
  stand](#where-things-stand)); the pauses delivered; two literature reviews done; the next steps await his word.
- **before it:** [Sprint 27](27-sprint-27--one-map-and-the-whole-recording.md), one map and the whole recording
  (kalman-for-suite2p.pdf Part 3).

---

The day Part 3 was delivered, Doug sent a screenshot of a page of spontaneous metamers whose after-DOI row was wild,
and asked what produced it. The answer was the map: spontaneous activity after DOI read on the map of the images
after DOI, on data that sit on a high floor. Pulling that thread took the whole day: every across-DOI level we had
reported, Erin's grant discriminants included, turned out to depend on which recording's map the activity was read
on; nothing published calibrates a level across our recordings; and Doug reframed the work around an invariance -
the pattern of activity carries what is seen, the magnitude is more like perceptual contrast - with results
normalised to each recording. The sprint's build is a twin that reads the pattern given the magnitude and the
baseline as inputs.

## The names

Doug, 2026-12-13, of "17-3's image responses are about 15% smaller than 12-1's": *"what do those dates index!! I
don't think map to date is sensible"*; *"Semantic indexing!"*. From here on the four recordings are named by what
they are, in the order recorded: **images before DOI**, **spontaneous before DOI**, **spontaneous after DOI**,
**images after DOI**. A map is **the before-DOI map** (made from the images before DOI) or **the after-DOI map**.

## The rulings, verbatim

- Of the twins that matter: *"I care about three twins - the DOI- twin for DOI+/- match, the twin with both DOI- and
  DOI+ for the same match, and the DOI- twin for the three match trained with spontaneous blank"*.
- Of absolute levels: *"We are having trouble having ANY sense of justification for saying we know what level the
  data is. You have failed to produce a correction that says we understand anything better than we do under
  normalization. So the separate sine map is maybe the only coherent view of reality, and if so, we should be
  training the twin on a version of blank that isn't on the same map"*; *"If you showed me compelling evidence that we
  can do better than each recording session normed on its own, I would be very scared"*; *"Listen stop being judgy"*.
- The hypothesis: *"maybe there is evidence for an invariance in the brain. Ponder what I just wrote and look for
  visual cortex results in any system that suggest perhaps that it is the relative neural activity that determines
  what we see, and that perhaps magnitude is more like perceptual contrast"*.
- The twin: *"What about a twin that inputs contrast the way we were considering doing DOI, and then we build the
  model on a -1 to 1 sinenorm with another number representing the magnitude? The average? ... Then you can model
  corrections to get the contrast without worrying about how it changes the shape of the neurons"*; *"then we can
  generate metamers and MEI under different contrast assumptions"*; *"I like the idea of sinenorm vector (try -1 to 1
  and 0 to 1 unless you know it doesn't matter) along with an architecture where we can input the a and b of ax+b,
  and we try our best to approximate them holistically"*; *"Ignore the extrema. Making values more compact seems to
  work well for the twin in general and I have my reasons"*.
- The model, cut down: *"Why is it not: magnitude * pattern + baseline"*; *"you just added in 7 variables or
  something"*. It is three things.
- The build: *"I'm just curious if we could model this. Can we see if this produces a sensible twin? Go back to the
  DOI architectures where we tried to add DOI in ... We could even possibly train with different guesses for a and b
  to capture uncertainty. But I feel like it should be easier to approximate population a and b. How do we express
  them in the network?"*.
- The pauses: *"Wait we have blanks in the training? Interesting. I think they have the grey screen on them"*; *"Are
  they consistent with the grey screen? Can we see the change in levels?"*.
- The literature: *"Don't forget to review the literature"*.
- Exploring (2026-12-14): *"Start exploring. The goal might be to see if we can capture a better twin using the
  factorization. Use sinenorm for the activity vector"*; *"I think I want to know first if we can get a decent MEI +
  metamer pair"*; *"Or even, to average across them in some way"*; *"I want to know if it could work with just pattern
  and spread, and not level - because we have trouble knowing level"*; *"I would personally love a reason to include
  level, but then see what the twin thinks about the same MEI or metamer at different levels. Maybe we even train it
  with the same data across a range of levels to express uncertainty"*.
- The physics: *"surely level and spread change predictably. How do spreads change? How do levels change? Are they
  proportional? Do we expect them to be? What do we expect from the physics of light?"*.
- The focus: *"I would focus on the 2-recording twin that uses both DOI- and DOI+ data, and save the DOI- twin with
  three matched recordings for thinking about spontaneous metamers and LDA"*; *"we use 3-match recordings for
  spontaneous analysis including the spontaneous metamers and LDA, and the two trial recordings for metamer analysis of
  images between DOI- and DOI+"* (so the 2-recording twin has no blank).
- The DOI twin: *"You will see the clearest metamers on the DOI+/- twins. We probably want to build the DOI twin, add
  in the DOI signal just like we do the spread and level?"*; *"When you create DOI+ metamers, set DOI to 0, because we
  want to see what the metamer looks like from the perspective of the brain. which didn't magically reconfigure itself
  for DOI. We know that because the MEIs are the same when we create separate twins for DOI- and DOI+"*.
- The names: *"What are the best terms for a and b? Gain, ___, pattern, DOI as inputs"*: gain and offset (the affine
  model, Lin et al. 2015; Arandia-Romero et al. 2016).
- The light: *"um are you not optically correcting?"*; *"You know the gain and offset change optically"*; *"If you
  don't even try to correct, there is no point adding them. You said you see the change"*.
- The scoring: *"this is your scoring system right? Like... find a better one?"*; and of the word I used for scoring
  with each trial's own gain and offset: *"What is a leak?"*, *"I can't possibly believe that is accurate"*.
- The research: *"Are you sure you are using quantifications of those things that are optimal? Have you researched
  this? You know how to quantify things in the way that's best for learning?"*.

## The wild row

His screenshot was `src/analyses/spontaneous-metamers-v2/pages/taught-100-as-delivered-own-first-pass-start-recipe-global-and-instantaneous.png`:
the third of his twins (DOI-, the three-recording match, taught 100 moments of spontaneous before DOI as the grey
screen, on the data as delivered), spontaneous after DOI read on the after-DOI map. Reproduced from scratch on the box
(`run-20261213-1546-spontaneous-v2-reproduce-grey-screen`): the same pictures; and the same twin with spontaneous
after DOI on the before-DOI map (`...-pre-first-pass-...png`) is faint, like before DOI.

What makes it (a workflow of four readers and an adversarial check, every number re-run):
- Compared with spontaneous activity, the image responses after DOI are about 15% smaller than before DOI. About
  four fifths of that is the light: the images after DOI were recorded last at 0.71 of the day's first light, the
  images before DOI first at 0.87.
- On the data as delivered every cell sits on a high floor (its mean 2.85 of its spreads above zero), so a 15%
  smaller map moves a typical spontaneous value from level 0.21 to 0.80 in every cell at once. Spontaneous after DOI
  averages level 0.50 on the after-DOI map, 0.31 on the before-DOI map; the taught grey sits at 0.35.
- Every after-DOI moment then asks the twin for more activity than an image trial does (0.47 of a cell's spread
  above grey against 0.36), with no image's pattern across cells: the scrambled moments look just as wild. Image-strength
  contrast with no image layout.
- The same look on every delivered-data page read on the after-DOI map and on the dropped floor versions; the same
  arithmetic with the opposite sign on the DOI+/- twin with one map over both image recordings (all seven after-DOI
  metamers collapse into one shape); never on the before-DOI map, one map, the new correction (maps 4 to 4.6 times
  flatter) or the pair. Wild pages ask at least +0.44 spreads above grey; every other page at most +0.15.

## The audit of every discriminant across DOI

A workflow reproduced Erin's grant numbers to 1e-12 bits and refitted the axes on every reading. The first axis,
spontaneous before DOI (0) to images before DOI (1), how far spontaneous after DOI moves:

| reading | way | moments on the image side |
|---|---|---|
| as delivered, the after-DOI map (the grant) | 0.815 | 2,422 of 2,423 |
| as delivered, the before-DOI map | 0.21 | 2 |
| as delivered, one map | 0.17 | 0 |
| as delivered, no map | 0.20 | 4 |
| the new correction, the after-DOI map | 0.45 | at the boundary |
| the new correction, one-scale readings | 0.17-0.19 | few |

The MEI overlap: 0.81 on the after-DOI map, 0.03 on the before-DOI map. The second axis (spontaneous before against
after DOI): d' 13.3 on the grant's reading, 6.7-7.3 on one scale as delivered, 2.05-2.27 on the new correction. The
same reversal is stored for the decks to David ("hallucinated 100%" becomes 4 of 2,423), the naive Bayes of
Research Notes chapter 9 (2,409 becomes 34), and mouse 34452's report. Root: the data as delivered were deconvolved
with no baseline removed, so they carry the fluorescence baseline and scale with the light; and the scan order flips
across DOI (images first before DOI, spontaneous first after), so the after-DOI map reads spontaneous after DOI
about 11% high from the light alone. What to tell David and Erin is Doug's decision.

The light, as a fraction of the day's first (light_ruler medians): images before DOI 0.865, spontaneous before DOI
0.816, spontaneous after DOI 0.746, images after DOI 0.708. The quantal size moved 2-4% over the day: the fall is
lost photons, not electronics.

## The literature, twice

Both reviews ran as workflows with every citation checked against the primary source; the syntheses and source
lists are kept in [The Literature](../the-literature/.cover.md) (copied from the session's scratchpad).

**Activity levels across recordings and a drug.** The published standard: the same cells before and after, each
period over its own baseline, a saline group on the same schedule, the change judged against saline's (Michaiel
2019; Ali 2020; Shao 2025; Cichon 2023). Saline alone moves event rates 5 to 37%. No checked study compares levels
across a drug on a per-recording rank transform. Nothing calibrates a level across our recordings without a saline
session or an activity-independent channel; we have neither. What needs no calibration: rest against images inside
one recording from interleaved blanks (Azimi 2020; Stringer 2019; Michaiel 2019) - our pauses; MEI and metamer
structure (Franke 2022 built a model per state, compared MEI structure, and called absolute amplitudes across states
hard to interpret); tuning shape; correlations. Spike studies: DOI lowers V1's evoked gain and leaves grey-screen
spontaneous rates unchanged (Michaiel 2019; Skyberg 2025 in darkness); 5-HT2A acts on evoked gain, 5-HT1A on
spontaneous (Azimi 2020): the published expectation is that the images moved toward rest. Questions for Erin (beside
the three of 12-10): a saline day with the same order; the 34 minutes between the spontaneous recordings, across
which the light stepped down 8-9% with no trend inside either; the laser power log; a second channel.

**The invariance hypothesis.** Pattern carries identity invariant to a shared gain is the published first-order
model in every system: contrast-invariant tuning (Sclar and Freeman 1982; Skottun 1987; Niell and Stryker 2008),
divisive normalisation (Heeger 1992; Carandini and Heeger 2012), multiplicative gain of locomotion, attention and
serotonin with tuning kept (Niell and Stryker 2010; McAdams and Maunsell 1999; Seillier 2017), pooled population
profiles contrast-invariant (Busse 2009, 98.5% separable; Kraynyukova 2022, 99.9%), one multiplicative factor per
trial capturing 89% of stimulus-subspace variance in mouse V1 (Stringer 2019 Science), gain plus offset per trial
(Lin 2015), hill height as certainty (Ma 2006). The residuals: in mouse layer 2/3 contrast is a heterogeneous gain
and decoders trained at one contrast fail at another (Lee 2019); DOI's single-unit changes are bidirectional
(Michaiel 2019; Watakabe 2009), so DOI is most likely a heterogeneous gain, which turns a normalised vector.
Magnitude as perceived contrast holds for attention and adaptation in humans (Carrasco, Ling and Read 2004; Fuller
and Carrasco 2006: saturation moves, hue does not) and fails as stated for psychedelics: V1 evoked gain falls while
people report intensification, and the apparent contrast of an isolated grating is unchanged under psilocybin
(Swanson 2024); the one mouse perceptual test found detection tracking pattern heterogeneity, not the mean (Montijn
2015). Nobody has decoded identity from per-trial normalised population vectors across a gain state in V1.

## The pauses

Each image recording has nine pauses of about 61 s of blank screen between trials (plus gaps of 3-7 s), in the lab
pull's full traces on the box (`~/doug/altered-states/lab-pull`, still there), not in our exports.
`src/analyses/the-pauses/pauses.py` cuts them with the export's own estimator (nexport's filter and spline at sample
points every 0.5 s, 2 s after the last trial's window, 1 s before the next) and compares them with the images of the
same recording and the same day's spontaneous recording (`run-20261213-1919-the-pauses`, home; the page
`src/analyses/the-pauses/pages/33977-suite2p-baselined-pauses.png`; every number in `artifacts/.../pauses.json`).

- **Inside a recording there is almost no level to see.** Images over pauses in the population mean: 1.04 before
  DOI, 1.03 after; cell by cell median 1.07 and 1.05 with a wide spread (0.75 to 1.48); 62% and 60% of cells more
  active during images; the share of cells at zero the same (7.6% and 7.9%). Images against rest is a pattern
  difference, which is why the discriminants read a pattern.
- **DOI leaves the images-over-rest ratio where it was**: after over before, cell median 1.01, population 1.03, 47%
  of cells fell. The margin after the last trial moves the ratio only from 1.03 (1 s) to 1.05 (4 s).
- In raw units rest and images are both about 13% lower after DOI while the light is 19.5% lower: over the light,
  both about 7-10% higher, if events scale with the light.
- **The grey screen:** per sample 31% of cells at zero in the pauses and 31% in the spontaneous recording; a pause
  sample resembles its own recording's mean pattern as much as a spontaneous bin resembles its (0.14-0.18 either
  way); but the pauses' cell pattern correlates 0.84 with the same recording's images and 0.67 with the spontaneous
  recording (which itself correlates 0.75 with the images), and the pauses are 15% more active than the spontaneous
  recording after the light is divided out. The pauses are rest in the image session's state.
- The light variant's pauses-over-spontaneous numbers in `artifacts/33977-suite2p-baselined-light/` are void: the
  script read the undivided spontaneous recording (fixed in f8edc6b0e; the variant needs rerunning).

## The factorisation, and the twin

Doug cut the model to three things, once each cell is on its own map over its recording:

```
activity_t  =  magnitude_t · pattern_t  +  baseline_t
```

the pattern the moment's values ranked across cells on the sine map (-1 to 1, or 0 to 1), the magnitude the moment's
spread across cells, the baseline its mean. The per-cell map is preprocessing; the drift of each cell over the
recording is a residual, measured, not a term.

The research before the build (a workflow: three decompositions on a simulated population, the precedents, the
play on our recordings, an adversarial check, a specification), on the new correction's 744 cells:
- A shared number per moment explains little of a trial's deviation from its image's mean: gain alone 3.7%, gain and
  offset 7.8%, floor 0.3%. The average is mostly the count of silent cells (-0.82) and total activity (0.92); the two
  fitted numbers are collinear (-0.75). Session time moves patterns four times more than the magnitude (z 12.7
  against 5.6); the pattern does change with the magnitude, modestly, beyond reliability.
- Invariances on the real recording: any per-cell correction over the recording leaves the pattern exactly; a
  light-like drift moves it by 0.9999 in Spearman; a trial-wise additive shift breaks the tie among cells at zero (8%
  per image trial, 30% per rest moment).
- On a recording's own sine map the whole-recording mean pattern is flat by construction (each cell's mean level is
  minus its share of silent half-seconds, spread 0.014), so a blank taught from the spontaneous recording's own map
  carries no cell-specific structure. The pauses inside the training recording are the blank on the training map.
- Map-free, spontaneous moments resemble images barely above the scramble (0.101 against 0.090), equally before and
  after DOI.
- Precedents: the state as constant input channels and synthesis at a held state (Franke 2022; Willeke 2022; our DOI
  neuron); pattern times a shared gain plus offset (Lin 2015; Stringer 2019; Goris 2014; Ma 2006); the multiplicative
  modulator (Sinz 2018). Ours: the population's own magnitude fed back as input (read from the same trial's
  responses), synthesis at a held magnitude, the pattern as the target.

Where a and b enter, three routes from the DOI architectures: two constant planes beside the image (the pattern may
depend on them; built first); `a · image + b` as the extra channel (the magnitude as the image's contrast and
brightness; a hypothesis; second); on the output, `a · pattern + b` (the literal model; the null architecture).

The build, in progress: `pattern_twin.py` - the three-recording match at FEV 0.15 (744 cells), images before DOI,
the per-cell map as the twins use, targets the across-cell sine map on 0 to 1 (Poisson) and -1 to 1 (identity
output, Gaussian loss), a and b per moment by least squares of the levels on their own pattern, standardised, as two
planes; the taught blank the 100 even rest moments with their own a and b; `--jitter` for training with guesses;
`--check` here; train, `--measure` (validation correlation; the per-trial Spearman between predicted and measured
patterns beside the current sine-map twin's; the channel-read test; 24 MEIs at the images' and the rest's held
values beside the current twin's) and `--metamers` (the first 24 rest moments before and after DOI at the rest's
held values, with the scramble) on the box. One build, then the position.

## Where things stand

- **THE 2-RECORDING TWIN, CHOSEN AND TESTED (2026-12-14, runs `-0545-pattern-doi-twin`, `-0623-pattern-doi-compare`,
  `-0640-pattern-doi-control`, `-0713-pattern-doi-paired`, all home).** `src/analyses/digital-discriminant-twin/
  pattern_doi_twin.py`: both image recordings, each on its own per-cell map, the pair's 1,144 cells, the pattern as the
  target, DOI his neuron; with gain and offset (light-corrected events, log gain and log offset over gain, stored once in
  `artifacts/33977-suite2p-baselined/gain-and-offset/`) or DOI only (`--planes none`, the control). Scored against the
  existing 2-recording twin (DOI neuron, single map, per-cell levels) on the same cells, trials and measured patterns:
  the pattern score, and each test image's pattern against its repeats over their split-half ceiling (CC_norm, Hsu et
  al. 2004, Schoppe et al. 2016), with Wilcoxon's paired test image by image. From the image alone the DOI-only pattern
  twin beats the existing twin on 97% (before DOI) and 98% (after DOI) of the 100 test images (p < 10^-17; median
  +0.03; over the ceiling 0.711 / 0.739 against 0.673 / 0.697) and the gain-and-offset twin on 76-88%; given each
  trial's own gain and offset the gain-and-offset twin is best (higher than the existing twin on 98-100%). Position
  (Nancy): for image metamers between DOI- and DOI+, read at DOI 0, the DOI-only pattern twin; gain and offset belong to
  state questions. MEIs are the same at DOI 0 and DOI 1 and across gains; the metamers keep their forms and rise in
  contrast with the gain (for Doug's reading). The light check on the exact correction: after over before, level
  x1.035 (images), x1.028 (pauses), x1.054 (rest), the share active x1.00. Pages:
  `src/analyses/digital-discriminant-twin/pages/33977-suite2p-baselined-pattern-doi-0-1[-no-planes]-{pair,levels,compare}.png`.
- **2026-12-14, late: the focus is the 2-recording twin.** Two workflows run: wf_503ad89e-854 builds
  `src/analyses/digital-discriminant-twin/pattern_doi_twin.py` (gain, offset and DOI as planes beside the image, the
  pattern as the target; both image recordings, each on its own per-cell map; the pair's cells; no blank; gain and
  offset from the light-corrected events of 33977-suite2p-baselined-light; metamers before and after DOI both read at
  DOI 0; shared code moved into `src/analyses/spontaneous-metamers-v2/factorization.py`), to the brief in the session
  scratchpad (doi-pattern-twin-brief.md, its CHANGES section on top); wf_71828f07-3ab researches the names, the
  estimators of gain and offset, their encoding for learning and the scoring (CC_norm, Schoppe et al. 2016, the
  candidate). After both: read the diff, apply the research, smoke here on 33977-suite2p-baselined, commit, launch on
  the box with --check first.
- **The physics (a3b695c3a, `src/analyses/spread-and-level`):** on the 1,177 cells in all four recordings, raw events,
  each moment's spread is proportional to its level in every recording (log-log slopes 0.90-1.13; the level moves by
  the active cells' amplitude, the share above zero barely moves); across DOI the cloud slides down the proportional
  line by the light ruler's fall (images level x0.837, spread x0.870, light x0.820; pauses x0.832 against x0.820; rest
  x0.964 against x0.914; the share active x1.00; spread over level x0.99-1.02). Spread is no safer than level: both
  carry the light by one factor.
- **The grid (`run-20261214-0201-factorization-grid`, finished, pushed, NOT yet closed** - the build's uncommitted
  files are in the tree; close it with the stash protocol after the commit): the scorecard, the pattern score (median
  per-trial Spearman across cells against the measured per-cell levels): the current twin 0.283; pattern 0-1 0.299,
  -1-1 0.302, no planes 0.290, levels 0.296, raw-pattern 0.262 (no planes 0.255), pauses-100 0.296, pauses-all 0.292,
  jitter 0.5 0.297 (its planes almost unread: channel read 0.995). FEVE 0.58-0.62 on the pattern targets (the levels
  twin 0.745 on its own targets). Re-evoke of the seven test images about 0.72-0.73 at each image's own gain, the
  current twin 0.724.
- **Scored from the image alone** (the kept 0-1 twin's five seeds, here; `--fair` in f16e1d1de): gain and offset held
  at the training median for every trial, the pattern score 0.279 (with each trial's own 0.299), FEVE 0.531 (0.600),
  the ensemble's validation correlation 0.249 (0.276). On the common currency the factorized twin is level with the
  current twin; the planes add nothing reliable. The averaged reading (the twin averaged over its gains and offsets)
  is written, not yet run.
- **The three-match twin is parked** for spontaneous metamers and LDA; its knob's run is held, its modes tested
  (f16e1d1de: --recipes, --fair, --redraw, --planes a, --jitter-level).
- **Delivered:** the audit of every discriminant across DOI; the wild row's account; the two literature reviews; the
  pauses (page and numbers); Part 3 of kalman-for-suite2p.pdf (Sprint 27).
- **The pattern twin, delivered (2026-12-14, `run-20261213-2342-pattern-twin`, home at a3d672a71).** A sensible
  twin. On the new correction's 744 cells, both ranges beside the current sine-map twin:

  | | current twin | pattern, 0 to 1 | pattern, -1 to 1 |
  |---|---|---|---|
  | validation correlation, 5 seeds | 0.254-0.257 | 0.255-0.264 | 0.262-0.264 |
  | FEVE, median over reliable cells (count) | 0.56 (358) | 0.60 (341) | 0.61 (341) |
  | the pattern score, per test trial Spearman | 0.28 | 0.30 | 0.30 |
  | the channel-read test (1.0 = planes unread) | - | 0.96 | 0.96 |

  Seeds trained in about 2 minutes each, early-stopped at 73-107 epochs. The planes are read a little (the
  screen's predicted pattern moves to 0.91 between the images' and rest's planes); the MEIs barely move with them.
  The two ranges are the same to the second decimal. MEIs by eye: the current twin's pictures, a few cells with
  more fine texture (8, 141, 6027, 112). The rest metamers at rest's held planes (the first 24 moments before DOI
  not taught, the first 24 after): before and after DOI alike, faint and textured; the scramble throws up violent
  tiles; re-evoke 0.24-0.27 real against 0.21-0.25 scrambled. The taught blank is learned: the screen at rest's
  planes predicts a pattern correlating 0.81 with the mean of the 2,322 untaught rest moments. Pages:
  `src/analyses/spontaneous-metamers-v2/pages/33977-suite2p-baselined-pattern-<range>-even-100-{meis,rest-metamers}.png`;
  numbers in `artifacts/33977-suite2p-baselined/pattern-<range>-even-100/{ensemble,measure,metamers/record}.json`.
  Position: the factorisation works as a twin; the pattern is almost invariant to the magnitude in this model,
  and read at one magnitude, rest after DOI looks like rest before.
- **Next, at his word:** the pauses as the taught blank; every rest moment after DOI against before in this twin at
  one magnitude, the map-free DOI test; the jitter variant; the pauses' light variant rerun.
- **Box:** main at f8edc6b0e; the lab pull still on the box; the floor run `run-20261213-0546-kalman-whole`
  unharvested (out of review). The foreign open-datasets files (69) are set aside with `git stash push -u` around
  every launch, close and sync, never committed.
- **Open for Doug:** what to tell David and Erin about the grant discriminants; the four questions for Erin; the
  light variant of the pauses to rerun; the pauses as the taught blank (the design's cleanest fix) and as rest for
  the pair and the DOI+/- twin.
- **Memory:** his-three-twins, semantic-names-for-recordings, grant-discriminants-depend-on-the-reading,
  pattern-and-magnitude-twin, levels-across-recordings-literature, invariance-hypothesis-literature.

## Wrong turns, so they are not taken again

- Reading one recording through another's map and calling the result a level change: it smuggles the light and the
  scan order back in. Every across-DOI level claim we made did this.
- Naming recordings by their indices in prose.
- Piling variables onto his three-term model; writing verdict words ("judgy").
- The light variant's spontaneous bins read from the undivided dataset (fixed).
- Calling the scoring of a twin with each trial's own gain and offset a "leak" (2026-12-14): Doug asked three times
  what it meant and did not believe it. It is a conditional model scored with its condition; say "given the trial's
  own state" against "from the image alone", with both numbers.
- Offering the 2-recording twin a blank: the two image recordings are for image metamers between DOI- and DOI+.
- Documenting modes in a docstring before writing them (--recipes, --fair, --redraw fell through to training until
  the smoke tests caught it): read the code, not the summary.
- Computing gain and offset on events with the light still in them, after measuring that the light moves both.
