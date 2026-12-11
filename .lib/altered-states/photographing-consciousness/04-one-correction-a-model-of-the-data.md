# One correction: a model of the data

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

His words, in the order he gave them (2026-12-11):

> *"I want a super high resolution microscrope. SUrely you can find an analogy here right? Physicists probably do
> things like this. We need light to be the right brightness and color to train the twin optimally. Tje sinenorm only
> works if the value of the map remains constant"*

> *"And remember that I think we can use the twin to test the result. I want the result to be stationary."*

> *"I'm willing to assume a neuron is stationary if it helps make a correction"*

> *"Good I would prefer one correction. So maybe in the book, replace envelope correction with a more sophisticated
> model of the data, that is wholistic right? And it needs to be applied to spontaneous because we are showing the same
> thing over and over so drift is expected due to sensitization of some sort"*

> *"… We can make this model a part of the result right? Actually, we just want to train the model on DOI- because we
> expect drift in DOI+ due to the DOI. The drug doesn't last forever"*

## Where it stands

**Status:** building. Doug's model is designed below, not built; two quick rounds tested only their choices
(*Results*). Since 2026-12-11 evening the work is the **signal-correction** analysis and its deck, the envelope
correction's successor: the model as an offset and a gain, x = d + g · a, read as a market (*The financial analogue*,
below), and each correction to be judged on the three benchmark twins (*Next*).

**Files and folders** (2026-12-11):

- the analysis: [src/analyses/signal-correction/](../../../src/analyses/signal-correction/) - its
  [cover](../../../src/analyses/signal-correction/.cover.md), [pca.py](../../../src/analyses/signal-correction/pca.py),
  [pages/](../../../src/analyses/signal-correction/pages/), [artifacts/pca.json](../../../src/analyses/signal-correction/artifacts/pca.json);
- the deck: [signal-correction.pdf](../../../src/reports/caiman-and-suite2p/signal-correction.pdf), built by
  [signal-correction-deck.py](../../../src/reports/caiman-and-suite2p/report/signal-correction-deck.py) from
  [signal-correction-figures.py](../../../src/reports/caiman-and-suite2p/report/signal-correction-figures.py)'s
  [figures](../../../src/reports/caiman-and-suite2p/artifacts/signal-correction/) and the pages below;
- the versions, the day and single cells (the original on top since 2026-12-11):
  [stationary.py](../../../src/analyses/digital-twin-resolution/stationary.py),
  [stationary/](../../../src/analyses/digital-twin-resolution/stationary/);
- the floor kept signed, its own dataset: [floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py)
  `--signed`, [floor-dataset-signed.toml](../../../src/analyses/digital-discriminant-twin/floor-dataset-signed.toml),
  `library/data/33977-suite2p-floor-signed/.floor/` (here and on the box, sent by sha256); the clip judged in
  [the_clip.py](../../../src/analyses/spontaneous-metamers-v2/the_clip.py)
  ([where rest sits in each cell's order](../../../src/analyses/spontaneous-metamers-v2/pages/the-clip-rest-on-the-map.png)).

What the floor leaves (2026-12-11, every responsive unit, each over its own mean):

| recording | wander of the median cell, by minute | the same trials shuffled in time |
|---|---|---|
| images before DOI | 0.052 | 0.024 |
| spontaneous before DOI | 0.039 | 0.018 |
| spontaneous after DOI | 0.047 | 0.023 |
| images after DOI | 0.055 | 0.032 |

## The account

### The model Doug has in mind

The structure is Doug's (2026-12-11), in my words, built to its feel, not his wording:

1. **An optical drift:** the microscope's light, a slow trend with long memory, probably set by each field's
   properties, expected to fall, alike for a field's neurons.
2. **A random process with short memory.**
3. **A neuronal drift, neuron by neuron:** absent only from the image recording before DOI (12-1); present in both
   spontaneous recordings (sensitization to twenty minutes of grey screen) and in the image recording after DOI (the
   drug wearing off).

Learned on 12-1, where only the first two act, it runs on the other three to separate the drift out, built like
Suite2P's own model.

### His questions, answered

**What does Suite2P assume?** From the installed 0.14.4 code, its docs and
[Pachitariu 2018](../../papers/harris--pachitariu~~unconstrained-deconvolution-infers-spikes-robustly-2018/.cover.md)
(pp. 7977–7978):

- motion only in the plane (FAQ); fixed masks; neuropil 0.7 of the surround (`extract.py`);
- each cell's own floor, added: a 60 s running minimum, then maximum (`dcnv.py`), subtracted, never divided out (our
  events skip it, keeping a floor of 0.19 F0);
- one decay time, activity never negative, white noise.

[OASIS](../../papers/paninski--friedrich~~oasis-deconvolves-calcium-traces-online-2017/.cover.md) has one constant floor
(p. 4), [CNMF](../../papers/paninski--pnevmatikakis~~cnmf-demixes-and-deconvolves-calcium-imaging-2016/.cover.md) one
added background per field. **None has a gain that changes over time, noise with memory, or a neuron's own drift.**

**A model like it, with our assumptions?** Yes: Suite2P's skeleton and floor, plus a gain per field from its measured
light, noise with memory, and a drift per neuron except in 12-1.

**Is the optical drift monotonic decreasing, and alike for each neuron?** From the
[floor-and-light page](../../../src/analyses/digital-discriminant-twin/floor-and-light.png):

- **Not monotonic over the day:** it falls within each image recording, fastest at first (×0.87 across 12-1), is flat
  within ±2% in the spontaneous ones, rose between 17-1 and 17-3, fell 8% in 17-3's first ten minutes, then held.
- **Its slow trend is alike within a field:** floors and responses follow it by about one power (floor/responses,
  fields 1–4: 0.94/1.10, 0.59/0.61, 0.92/1.11, 0.73/0.59; the responses' power differs by up to 0.43 between halves of
  the test images), near 1 in fields 1 and 3, near 0.6 in the dimmer fields 2 and 4 (3 photons a pixel against 6).
- **Its fast part is not:** after DOI the floors follow its 10% dips only partly, and each cell's floor wanders on its
  own over a minute.
- **The research,** my reading: bleaching and loss of immersion water lower the baseline
  ([de Vries 2020](../../papers/koch--de-vries~~allen-brain-observatory-surveys-mouse-visual-cortex-2020/.cover.md),
  p. 14); drift in depth acts cell by cell
  ([Baruchin 2026](../../papers/schroder--baruchin~~suite2p-in-depth-corrects-axial-motion-2026/.cover.md), abstract and
  code only). No model I read assumes a monotonic decay; ours does not.

**What does it fit?** See *The model*.

**Can it infer the neuronal drift?** Yes, best in the spontaneous recordings: there the light moves at most 3% and the
floors about 5%, while the level climbs 17–20%; a power off by 0.43 shifts the optics about 1%. In 12-1, after optics,
the short memory adds under 2% to the level by minute (held-out spread 0.080 against 0.078 shuffled). Blind spots:
drift with the light's time course; a memory DOI lengthens; drift in depth, of the drift's own form, so a weight reads
"neuronal or axial" until we know if scans 12 and 17 have z-stacks.

**What is novel?**

1. Each field's gain law, learned within the recording from repeated images, as from standard stars in astronomy.
2. Grey-screen drift without the drug (12-2) beside the same cells with it (17-1).
3. The drug wearing off in 17-3, split into gain and offset (Lin's split) over time.
4. Whether repeated images are stationary standards: before DOI they fall 11% with each field's light (r +0.55 to
   +0.63), while the 548 cells followed all day keep their level over all trials (0.914 → 0.931).

### The model

For cell c in field f at sample t (a trial, or a half-second bin):

```
x_c(t) − m_c(t) = O_f(t) · y_c(t)
O_f(t)          = S_f(t)^α_f · (L_f(t) / S_f(t))^δ_f
y_c(t)          = μ_c(p_t) · exp(z_g(t) + u_c s_r(t)) + h_c z_o(t) + w_c s_r(t) + ε_c(t)
u_c = w_c = 0   in 12-1 (assumed)
```

- `x_c`: the stored events; `m_c`: the cell's own floor (Suite2P's sliding baseline), measured; the difference stays
  signed.
- `y_c`: the activity above the floor at the day's starting light; `p_t`: the image shown, or the grey screen.
- `O_f`: the field's optical factor; `L_f`: its light
  ([light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)) over its value at the start; `S_f`:
  the light's slow trend, a Gaussian process with memory τ_S.
- `z_g`, `z_o`: the gain and offset all cells share; zero mean, each a sum of two first-order autoregressions
  (memories τ_1, τ_2).
- `ε_c`: white noise of variance σ_c²/O_f, as shot noise grows with the square root of the photons
  ([Rupprecht 2021](../../papers/friedrich--rupprecht~~cascade-infers-spike-rates-from-ground-truth-2021/.cover.md),
  p. 22).
- **Learned on 12-1:** α_f, how strongly field f follows the light's slow trend (1 = in proportion); δ_f, the same for
  its brief dips; μ_c(p), cell c's mean response to test image p; h_c, its coupling to the shared offset; σ_c, τ_S,
  τ_1, τ_2.
- **Fitted in 12-2, 17-1 and 17-3, the rest fixed:** each cell's level there; s_r, the recording's slow time course;
  u_c and w_c, each neuron's signed weights on it, as gain and as offset.

Only these means and covariances are claimed; the Gaussian, the maximum-entropy law with them, is a simplifying
assumption. Identification: optics is shared by a field and follows its light; the short memory averages to zero; the
drift is absent from 12-1. Only 17-3's repeats split the drift's gain from its offset.

### Fitted before DOI, then applied

On 12-1 by expectation-maximization, as for GPFA, the twin kept out. Then, in the other three:

1. **The correction,** (x − m) / O_f, as in flat-field correction (subtract the dark, divide by the flat); O_f from
   each recording's own light through 12-1's law, the same sign, nothing fitted.
2. **The drift,** fitted with the 12-1 parameters fixed (Yu 2009, Eq. A6), and reported.
3. **Removed only as learned before DOI:** 12-2's drift, from 12-2 and, unchanged, from 17-1. The rest of 17-1's drift,
   and 17-3's, is the drug's course, a result. It is first set beside pupil and running (suspect in 33977, per Erin).

The short memory stays in: behaviour is evidence.

### The published models it follows

- **The floor:** Suite2P's sliding baseline (read: its code and docs).
- **Optics, a dimmer on the field:** CNMF's background b fᵀ, here a measured factor (read: its model).
- **One shared gain, and an offset with a coupling per cell:**
  [Lin 2015](../../papers/harris--lin~~shared-cortical-variability-is-gain-and-offset-2015/.cover.md), Eq. 7 (read:
  Eqs 2, 4–7 and the supplement's fitting).
- **Their memory, and new data with the parameters fixed:**
  [Yu 2009](../../papers/sahani--yu~~gaussian-process-factor-analysis-of-single-trials-2009/.cover.md), Eqs 4–5 and A6
  (read: Methods, Appendix).
- **One drift, a signed weight per neuron:**
  [Cowley 2020](../../papers/smith--cowley~~slow-drift-of-neural-activity-signals-impulsivity-2020/.cover.md),
  pp. 554–555 (read: paper and supplement).
- **Slow change is each neuron's own:**
  [Goris 2014](../../papers/simoncelli--goris~~gain-fluctuations-partition-neuronal-variability-2014/.cover.md), p. 862
  (read: paper only).

Ours, with no published name: α_f and δ_f, a recording assumed free of drift, standards within the recording.

### Tests

1. **The standards, first:** on one cell set, repeats against once-shown images by minute in 12-1. If they disagree,
   the repeats adapt (α_f then from the floors and once-shown images) or 12-1 drifts.
2. **Held out, per field:** alternate test images in id order, then swapped; pass or fail against each field's
   shuffled band. Floors and standards agree on α_f within a tolerance fixed beforehand from image-id-mod-4 splits.
3. **The dips,** beside running, pupil and the other fields; one that follows behaviour sets δ_f = 0 everywhere.
4. **The memory:** after optics, τ_1 and τ_2 reproduce 12-1's correlations at 1, 5 and 50 trials (one memory, through
   0.065 and 0.040, predicts 0.0002 at 50 against 0.018–0.023), and 12-2's short lags.
5. **The drift, leaving neurons out** (Yu 2009, p. 620): s_r from even-id cells; each odd-id cell's weights fitted
   on alternate minutes, its other minutes predicted against shuffled ones.
6. **Optics, cell by cell:** an optical or axial cause moves a cell's floor and its repeats' gain by one factor; a
   neuronal offset does not.
7. **The twin** (DOI−, floor, usual sinenorm): leftovers by minute flat before DOI, on the validation tier
   (`twin_leftovers`).
8. **The lab's oracle and FEV,** beside the floor subtracted.

## How it came about

- **2026-12-09:** the floor (chapter [2](02-cleaning-the-lens-the-floor.md)), the dark step alone.
- **2026-12-10 and 11:** his envelopes (chapter [27](27-the-sinenorm-and-its-way-back.md)), set aside with a running
  mean; the physics analogy; two quick rounds; his three-part model; Queenie's review, applied but for one point.

## Potential, and what could break it

**What it could add:** maps that mean the same at every minute, as the sinenorm needs; drift measured neuron by neuron,
with and without the drug.

**What could break it:**

- **The light is not a pure lamp reading:** MeanIntensity includes the field's activity; the ruler's slow baseline
  only limits it.
- **The standards may drift** (novel, 4).
- **Extrapolation after DOI:** over 12-1's mean, the light stays above about 0.89 in 12-1, below 0.88 in 17-3, dipping
  to 0.71.
- **The dips may be the animal** (motion, blood vessels): psilocybin prolongs how capillary flow follows activity
  ([Zirkel 2026](../../papers/schaffer--zirkel~~psilocybin-prolongs-neurovascular-coupling-in-v1-2026/.cover.md)).
- **One drift for both grey screens** assumes sensitization restarts with each recording.
- **DOI and time are confounded by design** (chapter [15](15-time-and-doi.md)).

**Declined from Queenie's review:** learning the grey screen's memory from 12-2. The drift acts there, and his structure
learns the memory where none does; 12-2's short lags check it instead.

### The financial analogue

The recording read as a market (Doug, 2026-12-11, who wants it stated in a quant's terms): a neuron is an asset; its
level above its floor in a minute, the price, bounded below by its quiet as a price by zero; the lab's floor, (1 - γ)
F0, a fixed charge on every quote, taken off before log space means anything; the light reaching each field, the market
factor, measured and also found as the first principal component of the neurons' returns (Sharpe 1963; Connor &
Korajczyk 1986; Laloux et al. 1999); each neuron's sensitivity to it, its beta; the light's slow monotone loss, a trend
to hedge by dividing by M^β. Where it breaks: a neuron is bounded, its rate a sigmoid of its drive (Doug: *"It is
sigmoidal. It doesn't just run off"*), so its gain reverts like a rate in a band (logit, not log); its quiet is visited
constantly, so the log is taken of the gain, never of single samples; the light's brief dips are not exogenous (they come
with the pupil and running). The gain then has the form of stochastic volatility (Taylor 1986; Harvey, Ruiz & Shephard
1994): log g = β log M + T + R, the market's trend hedged, the neuron's own non-reverting trend T the instrument (to
test), the mean-reverting R the neuron (kept).

## Results

Two quick rounds ([stationary.py](../../../src/analyses/digital-twin-resolution/stationary.py),
[numbers](../../../src/analyses/digital-twin-resolution/stationary/numbers.json)), testing their choices, not the
model:

- **A floor from the field's light,** not each cell's own: FEV ≥ 0.15 in 2,116 units against the floor's 2,457, oracle
  0.462 against 0.496, leftovers correlated with the trials 1, 5, 50 before at 0.145, 0.121, 0.089 (each cell's own
  floor: 0.041, 0.034, 0.015).
- **The light's gain** holds the held-out level in fields 2 and 4 in both splits, and fails in fields 1 and 3 three
  times in four; over all cells one split (+0.029 an hour) lies just outside its band (+0.027).
- **Each cell's own floor, signed, over a monotone falling light,** nearest to this correction: FEV ≥ 0.15 in 2,386
  units, oracle 0.485; fields 2 and 4 pass held out, field 1 fails; the 548 day cells' level over all 12-1 trials climbs
  0.83 → 0.97.
- **No version yet makes 12-1's level by minute stationary.**
- **What every cell shares** ([pca.py](../../../src/analyses/signal-correction/pca.py)): the first principal component
  of the 6,083 cells' minute-to-minute returns holds 12% of the variance (1% shuffled) and follows the light's brief
  dips (r +0.57); a full division by the light overshoots (r -0.54: the cells' beta on the light is below 1); the slow
  rise is the second component in every version.
- **The dips come with the animal**: the pupil (r -0.41) and running (r -0.25) change with the light's falls; each cell
  follows them with its own beta (split-half r 0.61), some the other way. They are evidence, not hedged.
- **Each cell's own trend is real and no version narrows it**: 62% of cells change by more than 10% an hour before DOI
  (3% with each cell's minutes shuffled); the light's correction centres the median cell (-8% to 0% an hour) and leaves
  the spread ([each-cells-trend.png](../../../src/reports/caiman-and-suite2p/artifacts/signal-correction/each-cells-trend.png)).
- **Each cell's floor moves with its responses**: floor trend against response trend r 0.68 across cells, slope 0.55,
  so the responses move about half as much as their floors; dividing by the whole floor overshoots (66% against 62%).
- **The clip**: max(x - m, 0) tied 21% of the image trials and 36% of rest samples at the bottom of each cell's sine
  map; kept signed, 0% and 1%; max(signed, 0) reproduces the clipped data exactly.

## What it rules out, and what it does not

- **It rules out** the floor alone (the light's gain is still in the repeats), a floor from the field's light, one
  memory, and carryover between trials.
- **It does not yet decide** whether the fall before DOI is the light, repetition or the neurons; the standards test
  does.

## Next

**The benchmark twins** (Doug, 2026-12-11), each rebuilt on each corrected dataset with the same cells, seeds and
settings, judged beside the clipped floor's: (1) the DOI- twin taught rest, read on both spontaneous recordings, its
globals and single samples against their scrambled ([chapter 16](16-spontaneous-metamers.md)); (2) the one-map DOI
twin on both image recordings, its DOI- and DOI+ metamers; (3) the DOI- single twin, its -/+ metamers. Their exact code
and commands are being pinned from the runs that made them before anything is built (*"we are playing telephone with
the twins we use"*). The signed twin of chapter 16 is ready to train with the clipped twin's 715 cells (stopped once
when it picked its own 701).

Before any version: the two tests of the gain - whether each cell's trend reverts, and whether it varies smoothly
across the field (a tilt or a change of focus; Aitken et al. 2022).

1. **The theory paper** in library/theory, outline first for Doug's word: definitions, assumptions, identifiability,
   estimation, a simulated recording with every part planted and recovered.
2. On stored arrays: the standards test, the dips, the memory.
3. For Erin: do scans 12 and 17 have z-stacks?
4. stationary.py built to the paper (ρ becomes a check: ×0.97 over 107 minutes), then every test; minutes on the box.
5. Then the twin on the corrected data, its metamers (chapter [16](16-spontaneous-metamers.md)), and the correction's report.
6. For Doug: which output the twin reads in the spontaneous recordings, optics removed or 12-2's drift too.
