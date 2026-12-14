# 2. A twin that runs on analytic signals

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **opened:** 2026-12-14, an idea for one day; the pictures drawn, the twin's reading running, no twin built

---

## Doug's words

*"BTW, where appropriate, it might be one day cool to adjust a twin to work with analytic signals. We could input a 2D
analytic image to a twin. It would be something like associating a family of phase shifted images with a single MEI.
Can we even have all of it work with just complex numbers? Can twins operate complex?"*; *"No complex target. We have
no continuity. Complex input, and then complex inversions!"*; *"Don't we get something like the VEI for free in the
functional bipartite paper in the library? A most likely metamer or MEI and then a whole phase space of
alternatives"*; *"We could try to prove that the twin already thinks like this by comparing the distance between
result in the twin and different phases of the image. I bet they are similar"*.

## What the analytic signal says about a picture (drawn: [analytic-signal](../../../src/analyses/analytic-signal/.cover.md))

The 2D analytic signal is the monogenic signal (Felsberg and Sommer 2001): with the picture's own mean $m$ removed,
$f_M = (f, R_x f, R_y f)$, the Riesz transforms (multiplier $-i k_j/|k|$) in the Hilbert transform's role. Each pixel is
a point on a sphere - two angles, the local phase $\varphi$ and the orientation - at a distance, the amplitude $A$.

- **Proved (exact).** $\text{picture} = m + A\cos\varphi$: an offset, a gain (a map) and a pattern on $[-1, 1]$ - the
  twin's factorization ([chapter 1](01-the-angular-representation-function-and-the-factorized-twin.md)), of a picture.
- **Proved (exact, linear).** The picture's family is the field seen from every point $n$ of the sphere,
  $f_n = n \cdot f_M = \cos d\, f + \sin d\,(\cos a\, R_x f + \sin a\, R_y f)$: the phase turned by $d$ toward $a$ (the
  fractional Hilbert transform, Lohmann, Mendlovic and Zalevsky 1996, with the Riesz transform steered to $a$, Unser and
  Van De Ville 2010). Two angles are forced: no single turn moves every orientation at once. Drawn as Doug's circle -
  the picture in the middle, the direction around, the turn outward; one line through the middle is one whole turn, and
  half a turn, in every direction, is the negative.
- **Proved (the shift theorem), and drawn.** A turn adds the same angle to every frequency's phase; a move adds one in
  proportion to the frequency. On a grating they are one thing: the turn moves it along its direction, a whole turn one
  wavelength. On a picture they part: each frequency moves its own distance, so the window - where the energy is, the
  gain - stays, and the turn changes the structure's kind (edges to lines to the negative). Features sit at peaks of
  local energy and their kind is the phase there (Morrone and Burr 1988). Within one band a turn is nearly a move again.
  Doug expected moves (*"to the left a bit, right a bit, up and down"*); the mountain stays put.
- **Measured.** The sinenorm brings a skewed picture toward the constant-amplitude world and leaves a spread one: the
  lemur's eye, gain's modulation std(A)/mean(A) 0.72 to 0.42 and the pattern's share of the picture 0.74 to 0.91; the
  mountain 0.33 and 0.94 either way (its sinenormed frame correlates 0.99 with the original).

## Three levels, easiest first

1. **An analytic image in.** The monogenic signal as extra input channels, as DOI and the knobs enter now. **Not built.**
2. **A complex core.** Complex convolutions and batch normalization (Trabelsi et al. 2018); a real response from the
   modulus, the energy model of complex cells (Adelson and Bergen 1985). Such a unit has a family of phase-turned images
   for its MEI. Twins of mouse V1 have found invariance families with real networks (Ustyuzhaninov et al.; Baroni et
   al.'s invariance manifolds); a complex core would build them in. **Not built.**
3. **Complex inversions.** The MEI or metamer synthesised AS an analytic image, $A(x)\,e^{i\varphi(x)}$, its family
   $\mathrm{Re}\big(A\,e^{i(\varphi+\delta)}\big)$: one amplitude map, every turn of it. **Not built.**

**Not pursued: a complex target.** No continuity: across cells within a moment, or across trials shown in random order,
nothing has a time order, so the target's analytic signal is undefined (the results book's open Result 20).

## The family and the varied exciting inputs (interpretation)

[Ding et al. 2026](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md)
find each cell's varied exciting inputs by search - twenty images as different as possible, each at least 85% of the
MEI in the model - and then explain them: a fixed subfield from the MEI and a texture subfield filled with crops of one
canvas (86% of the VEI response in vivo).

- **A turn over the whole picture is the complex cell's family:** the paper's "mouse complex" row, phase varying,
  orientation and frequency kept - a small subset, the paper says.
- **The bipartite family is a phase field:** turned in the texture subfield, held in the fixed one. The split becomes a
  map read off the twin - where the phase is free - instead of a parameterization fitted afterwards.
- **What a turn cannot make:** the texture cell's crops are moves, and a turn moves only within a band. For narrow-band
  textures the two meet.
- **"Most likely" needs a prior.** With a modulus readout every point of the circle drives the cell equally; the one
  drawn is where the optimizer landed.
- **For metamers the turn is not free** - simple-like cells read the phase - so it is a measurement: the population's
  tolerance of a turn, before and after DOI; and a reading of the after-DOI metamers' distortions, in the phase or in the
  gain.
- Doug's own notes already hold it: the light cone's generator is *"the texture's phase shift"*, drawn as *"the MEI in
  the centre, the varied inputs on a ring around it"*
  ([subjective-identity notes](../../theory/subjective-identity/notes.md), the neuron's light cone).

## What would justify it

- **Does the twin already read this way** (Doug's test, running on the box): the canonical pair of twins' change of
  response to the 100 test images turned and moved, against the same changes with their phases scrambled (same size,
  same spectrum) and against another picture. A turn read as nearer than its scrambled match says the twin treats the
  phase as special. ([twin_reading.py](../../../src/analyses/analytic-signal/twin_reading.py))
- Level 1: the same twin with and without the monogenic channels, a comparison that could go the other way. Level 2:
  its MEI families against the real twins' invariance manifolds on the same cells. Level 3: the inverted analytic
  image's family against level 2's.

**The citations are from memory, not yet checked** (Doing Science: every one checked before it is used).
