# 1. The angular representation function and the factorized twin

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **opened:** 2026-12-14, the night the 2-recording twin was built on it

---

## Doug's words

- *"sinenorm was designed to approximately make a signal hilbert factorizable. It can be run on a signal anywhere and
  it centers it so that it can be comprehended on the circle"*
- *"It is an interesting function right? Is it my addition to this field? We might end up having to justify it in an
  appendix. though I wonder if there is a small dopey paper here for the neural networks community? That is easier to
  cite"*
- *"Not sure where our factorization comes in. How often do people factorize inputs? Maybe it can just be a paper about
  the twin, rather than a general paper, though we approach sinenorm and factorization generally for this kind of
  architecture and then apply it to this use case"*
- *"It isn't just about experiment. We would derive a solution based on some principle"*

## What it is

The sinenorm is Doug's **angular representation function** (his name, Result 42): a sample's distinct values sorted, the
k-th of M given

$$\ell_k = -\cos\frac{\pi(k-1)}{M-1} \in [-1, 1],$$

each value its level (ties share one). The levels are the Chebyshev-Lobatto nodes - the points numerical analysis crowds
toward the ends of an interval because that is where interpolation goes wrong; their limiting density is the arcsine
law, $1/(\pi\sqrt{1-y^2})$, which is a point turning evenly on a circle seen along a diameter.

**One function, two jobs** (2026-12-14). In the INPUT's terms it zooms: the bulk gets nearly even, nearly linear room
and the tails are pressed flat. In the OUTPUT's terms it is universal: whatever went in, what comes out is distributed
exactly like the values of a pure sine wave (the arcsine law), so every variable put through it reaches a network in
one language, as the phase of an oscillation - an argument for using it everywhere in the twin (the pattern, the gain
knob, the offset knob) rather than a new scale per input. Doug: *"cool right?"*

**Of a Gaussian** (x with mean $\mu$ and spread $s$, $z = (x-\mu)/s$, $\Phi$ the normal cumulative):

$$y = -\cos(\pi\,\Phi(z)) \approx 1.25\,z \text{ near the middle}$$

| x at | 0 | $\pm0.5s$ | $\pm1s$ | $\pm2s$ | $\pm3s$ |
|---|---|---|---|---|---|
| y | 0 | $\pm0.57$ | $\pm0.88$ | $\pm0.997$ | $\pm1.000$ |

Nearly straight to about $\pm0.7s$; the middle 68% of samples get 88% of the range, the outer 32% the last 12%. Doug's
reading, confirmed: *"Does it give a uniformish range over maybe -sigma to sigma"* - roughly, the zoom he meant.

**Its relatives** (Proved where cited; the links are ours). The rank step is histogram equalization, the efficient-coding
rule of Laughlin 1981 (a neuron with a bounded, finite-resolution output carries most information when its response is
the input's cumulative distribution; Barlow 1961; Bell and Sejnowski 1995), and the quantile transform of machine
learning. Two differences: the cosine on top (the circle's arcsine law, not uniform), and the sort over DISTINCT values,
so ties count once and frequency is removed by design, not used - a fast and a slow spike train of one shape normalize
alike. For continuous values (no ties) it acts as equalization.

## What the results book proves (cite by number)

| claim | status | where |
|---|---|---|
| any strictly increasing distortion (gain, offset, any monotone curve) is removed exactly | Proved | Result 1 |
| it is the only increasing re-encoding with a sine wave's values | Proved | Result 2 |
| constant envelope and mean zero on the analytic signal force a sine wave's values; uniform on the circle; the largest oscillation in the disc | Proved | Results 34, 35, 36 |
| the chain from the reading $f = a\cos\varphi$ to $\sigma$, in seven steps | Proved, assembled | Result 41 |
| linear near the centre; its differential form $g' = \pi p_f \sqrt{1-g^2}$ | Proved | Results 28, 25 |
| the sort converges to $\sigma$; its error bounded by Kolmogorov's distance | Proved (ties not solved) | Results 8, 27 |

## What the twin uses beyond it - what needs justifying

1. **Across cells, not in time.** The twin's target is each moment's vector sine-normed *across the cells*: a set of
   values with no time order. The derivation is for signals in time. **Not solved: Result 20 (the domain).**
2. **As a learning target and as knobs.** Why a network should learn better from it. **Not solved: Result 22
   (learning).** Known: bounded, monotone distortions removed, every angle used equally; interpretation: the bulk gets
   the code, the extremes do not dominate. Measured on the twin (2026-12-14, the fair comparison against the per-cell
   twin on each recording's own map): the sine-normed pattern is better on 91-93% of the test images and equal per
   cell (CC_norm). That is a measured comparison that could have gone the other way.
3. **A gain inside it, by range** (derived 2026-12-14, here). For $s = a\,x$ with a gain $a$ varying over the sample:
   near the median it is linear, so the gain acts as a scale (**Proved to first order**); through the bulk of a
   log-normal magnitude it is $\approx 1.25\,(\log a + \log x - \mu)/\sigma$, so multiplication becomes addition
   (**Proved to first order** under log-normality; the gains are near log-normal, normal Q-Q of log gain 0.998,
   **Measured**); at the tails $d\sigma/ds \to 0$ and the gain is erased (**Proved**, the limit). Of a Gaussian:
   $\pm1$ spread maps to $\pm0.88$, $\pm2$ to $\pm0.997$.
4. **The factorization.** activity = gain · pattern + offset, read as the analytic signal's own: envelope · cos(phase) +
   mean. The pattern is the sine-normed vector (the phase's cosine), the gain the envelope, the offset the mean.
   **Interpretation.** The estimator - gain and offset as the least-squares slope and intercept of the light-corrected
   events on the pattern - is **ours**.
5. **The knobs, and how their values were chosen** (2026-12-14). Doug's principle: *signed* for an opposition (DOI before
   and after, -1 and +1; the pattern above and below the moment's middle), *positive* for a magnitude (gain and offset,
   small against large) - and its root in the factorization: the pattern is a phase's cosine, the gain an envelope, the
   offset a centre. Considered and set aside, each with why: log then centred (LeCun et al. 1998, Efficient BackProp: a
   multiplicative variable's equal ratios as equal steps, and centred inputs learn faster - but the first convolution
   is followed by a batch norm that re-centres, and the log of a ratio turns a magnitude into an opposition); the ratio
   to the median (a size, unbounded, readable as multiples); $\log(1 + x)$ (positive, bends where $x \approx 1$);
   $\log(x / x_{\min})$. Chosen, Doug: *"Well I care about the frequency. I believe zooming in on the region of interest
   is important"*; *"just sinenorm everything to [-1 1]"* - the gain and offset knobs sine-normed over both recordings'
   training trials on $[-1, 1]$, one stored map (so DOI's change in gain is kept, and a setting reads back as a gain).
   What that knob is: a **position** - where a trial's gain sits in the brain's own range (trough, middle, crest) - not a
   **size**; inside the trials' range every setting names a gain, beyond $\pm1$ a setting is labelled beyond the trials.
   The gain is near log-normal (normal Q-Q of log gain 0.998, skew -0.16; of the gain itself 0.987, skew 0.62:
   **Measured**, 11,801 trials), so through the middle the knob is linear in log gain, $\approx 0.5 + 0.63\,(\log g -
   \mu)/\sigma$ on $[0, 1]$ (equal ratios for equal steps; *"It has a logish shape"*), and going back from the knob to the
   gain is exponential there. Which encoding *learns best* is decided by the scores, not by Doug (*"I am not the arbiter
   of neural network training success"*); the choosing-values research (The Literature, chapter 9) sets out the
   principles with their sources.
6. **How often inputs are factorized.** Shared-gain and affine models of population activity write a response as gain
   × drive + offset (Goris, Movshon and Simoncelli 2014; Lin, Okun, Carandini and Harris 2015; Arandia-Romero et al.
   2016); networks are conditioned on state by input channels (Franke et al. 2022), multiplicative modulators (Sinz et
   al. 2018) or FiLM (Perez et al. 2018). Normalizing the *target* to a gain-free pattern and feeding the gain back as a
   knob is not known to us published. **Not checked: the prior-art search comes first.**

## The small paper

A paper about the twin, approaching the angular representation function and the factorization generally for this kind
of architecture (a core, a readout, a population target), then applied to DOI.

1. **The principle and the derivation**: Result 41's chain, extended to sets of values without time order (closing
   Result 20) and to a learner (a model and a statement for Result 22).
2. **The factorization**: a population response as angular pattern, gain and offset; the pattern exactly free of a
   moment's shared gain (Result 1 across cells); the gain's three regimes (item 3).
3. **The twin**: the pattern as the target, the gain and offset as sine-normed knobs, DOI as a signed plane.
4. **Tests that could fail**: the Sensorium 2022 public data with only the target encoding changed (the lab's scaling,
   log, quantile to uniform, rank to normal, the sinenorm), scored per cell (CC_norm) and per pattern; and the DOI twin
   (the fair comparison; the knobs; DOI+ metamers read at DOI -1).

Before anything is claimed as Doug's contribution: the prior-art search (a cosine of the rank, Chebyshev nodes as a
target, a gain-free target with the gain as an input).
