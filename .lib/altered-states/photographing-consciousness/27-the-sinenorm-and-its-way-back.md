# The sinenorm, and the way back to the recording's values

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

**The sinenorm is Doug's.** It is the twin's normalization of neural activity. In his words today:

> *"But sinenorm sorts teh data and replaces those values with the corresponding values of a sinewave (alreadyy
> sotted) so unless you have proven something profound, that can't be true and I am scared that you invented that.
> But is it a useful approximation?"* (Doug, 2026-12-11)

His three steps, for one neuron's samples in one recording:

1. Take the distinct values and sort them: w₁ < w₂ < … < w_M.
2. Give the k-th the level

   ```
   l_k = −cos( π (k − 1) / (M − 1) )
   ```

   These are the values of a sine wave at M evenly spaced phases, already sorted, from −1 to 1.
3. Give each sample its value's level.

It is pointwise in value: a level depends only on which values occur, never on how often or when.

**Why a way back is needed.** His flat envelope (chapter [4](04-one-correction-a-model-of-the-data.md)) works in sine levels and has
to come back to the recording's values:

> *"We can sinenorm, compute cosine of phase and throw away the amplitude, and then is there a way to invert the
> sinenorm somehow using a different function? That might do what we want but you'll have to run it on the signals
> and see"* (2026-12-10)

> *"I like my sinenorm, replace amplitude with average, figure out how to invert (not easy - might need to be fit?)"*
> (2026-12-11)

He asked for this chapter: *"please put something in our book to describe sinenorm and your contribution to its
inverse"* (2026-12-11).

**The way back is in his theory.** His [sinenorm research document](../../theory/sinusoidal-normalization-research/sinusoidal-normalization-research.pdf) already holds it:

- *On a sample*: a sample "factors into its sorted values, which carry the units, and its ranks, which carry the
  shape", and every signal is an increasing function of the cosine of its rank, f = A(cos πτ_f), A = s_f⁻¹.
- Definition *The inverse map*: for a signal x with no plateau, x = sₓ⁻¹(σ(x)).

**What I did (mine):** wrote its sample form as code, checked it, and found where it needs a choice. I wrote it
first without reading his document, which I should have done. On a sample it is the sine table read backwards. From a
level l, its place in the sorted list is

```
k − 1 = (M − 1) · arccos(−l) / π
```

and the recording's value at that place is w_k.

- `arccos(−l)/π` runs from 0 at the lowest level to 1 at the highest. It undoes step 2's position formula.
- Between two entries, the way back reads between the two neighbouring values, linearly in their place. That part is
  my choice.

## Where it stands

**Status:** implemented, refining

His newest direction (2026-12-11): *"The solution is finding the right way to compute the envelope. Use recursive
sinenorm on the amplitude. Can you run sinenrom a few times until you extract most of the interesting stuff"*. That is
his theory's **envelope chain** (*Factoring a signal*: the tree, Theorem *A node*, Proposition *Cutting a branch*,
Remark *Time scales*: "each level of the envelope chain removes one driving frequency and hands the next the
modulation of its peaks"). It is being built now on the floor-subtracted data, cut at each level in turn, and drawn in
the floor report's figures (chapter [4](04-one-correction-a-model-of-the-data.md)). The way back here is what rebuilds each level.

Built and checked on synthetic signals, and drawn on three real neurons in each recording (the preview below). Not yet
through a twin; chapter 4's rounds do that.

## The account

**What it needs.** The recording's sorted distinct values, kept beside the levels.

- The sinenormed signal alone keeps only the order: any increasing re-scaling of the data has the same sinenorm.
- So from its output alone nothing comes back, which is what his first answer, *"no it doesn't"* (2026-12-11), was
  about. With the sorted values kept, his inverse map returns x exactly.
- His definition asks for no plateau. The floor-subtracted responses have one: many samples sit at exactly 0, one
  value at the lowest level. On a sample the way back still returns that value exactly; between levels near it the
  interpolation is a choice. The envelopes in his chain have no plateau (his Lemma *The envelope is as good as
  band-limited*), so the chain below avoids the question.
- With the sorted values kept, every level that came from the recording maps back to its own value. Reading again, he
  said: *"wait maybe this is right, or close to right"*.

**What it is not.** It is not new: it is his inverse map, on a sample. I first called it "an exact inverse" without
saying that it needs the sorted values, and he was right to stop me.

**Three ways back, for values that are not the recording's own levels.** His envelope produces such values.

1. **By the table** (above): interpolated between neighbouring entries. Ours.
2. **Rank-matched:** the recording's own values handed out in the new signal's order, which is histogram matching.
   The values stay exactly the recording's.
3. **Fitted:** the increasing function that brings the new signal closest to the recording (isotonic regression).
   This is my reading of his *"might need to be fit?"*. One function per neuron, so it cannot bring a slow drift back.

**What it means for the twin.** The twin reads each neuron through the usual sinenorm, so it sees only each neuron's
order of values.

- An increasing map of a neuron's values leaves the twin's data unchanged. So the way back does not matter to the twin
  on its own recording.
- His *"replace amplitude with average"* and "amplitude → 1" give the twin the same data, because a positive constant
  keeps the order. They differ only where clipping ties values.
- The way back does matter in two places:
  - where one recording's values are read on another recording's table (spontaneous bins on the image recording's map;
    after-DOI activity on the before-DOI map);
  - for the lab's FEV and oracle, which are computed on values.

The checks are [way_back.py](../../../src/analyses/digital-twin-resolution/way_back.py) (synthetic, seconds). The
preview is [preview.py](../../../src/analyses/digital-twin-resolution/preview.py) (real neurons, seconds).

## Potential, and what could break it

**What it could add.** Any operation done in sine levels can now come back to the recording's units. That covers his
envelope today and anything later, and it lets FEV, the oracle and cross-recording readings run on corrected data.

**What could break it.**

- **Clipping.** A level past ±1 comes back as the neuron's very largest or smallest value. In the first draw of the
  preview, his swap pushed 10–12% of trials past +1. Every one came back as the neuron's single largest response: tall
  false spikes.
- **Scaling instead of clipping** avoids that, but the most extreme sample sets the scale and squashes everything else.
  That is the flattened third row of the preview.
- **The ends are sensitive.** The sine is flat at its two ends, so near rest and near the largest responses a small
  change of level moves far along the table (Results, 3).
- **Nothing beyond the range.** It can never return a response bigger than the neuron's biggest recorded one.

The rank-matched way back has none of the first two problems, and it changes nothing the twin sees.

## Results

**On a synthetic signal** (planted response sizes, a planted gain that falls to 0.6, noise, a floor at 0;
[way_back.py](../../../src/analyses/digital-twin-resolution/way_back.py)):

1. **Its own levels:** the data comes back within 1e-12 by interpolation, and exactly by reading the nearest entry.
2. **Values it never saw:** a table built from the first half, used on the second half, where 65% of the values were
   new. Value → level → value returns each within 3e-14.
3. **Sensitivity:** a level change of 0.01 moves 6 table entries in the middle, and 86 at either end (the largest
   response 3.09 → 2.48).
4. **After his swap**, every way back gives nearly the same thing. The way back is not where the result is decided:

| | planted sizes kept in order | drift, late ÷ early (planted 0.60; 1 = gone) |
|---|---|---|
| as recorded | 0.91 | 0.65 |
| amplitude → its average (his), any way back | 0.38–0.40 | 0.75–0.84 |
| a 60 s running mean instead (a sliding normalization, not his correction) | 0.92 | 0.74–0.75 |

**On real neurons** (33977, floor-subtracted image responses in the order shown; three neurons a recording, at the
median, 90th and 99th percentile of mean response):
[before DOI](../../../src/analyses/digital-twin-resolution/preview/pre.png) and
[after DOI](../../../src/analyses/digital-twin-resolution/preview/pst.png).

- After the floor, these six neurons barely drift within a recording. Each neuron's mean over its last 10 minutes,
  divided by its mean over the first 10:
  - before DOI: 1.02, 1.06, 0.91
  - after DOI: 1.06, 1.02, 1.17
- His correction, scaled so nothing is clipped, **moves big responses onto neighbouring trials**. In the three-minute
  views, tall responses appear on trials where the recorded one was ordinary, and recorded peaks shrink. Each trial
  belongs to its image, so this moves responses onto other images.
- My reading: the phase of the analytic signal lands on a response's own trial only when the signal is a smooth
  oscillation. Trial after trial of different images is not one.
- A 60 s running mean of the amplitude, drawn beside it, keeps each trial's shape. But it is a sliding
  normalization, the floor's family, not his envelope correction: *"If you need a running mean, mine just isn't
  working"*; *"That's not a solution to an envelope correction"* (Doug, 2026-12-11). It is out of the report.
- He found the preview's pages unreadable: *"Your images are nonsensical to me"* (2026-12-11). They were drawn in a
  form of my own. The correction is being redrawn in the floor report's own figures, as a new report in
  caiman-and-suite2p (chapter 4).

## What it rules out, and what it does not

- **It rules out** calling the way back an inverse of the sinenorm, and clipping as a way into ±1.
- **It does not decide** his correction. The twin rounds of chapter 4 do, on the twin he specified: *"Remember that we
  want the twin that has no DOI. Not no-map. We want DOI-, floor correction, sinenorm as usual, no DOI+"* (2026-12-11).
  The preview predicts that his swap will cost each trial its own response. The twin is the test.

## Next

1. The envelope-correction report in caiman-and-suite2p, in the floor report's figures: his swap and his first
   version on top of the floor-subtracted data, each read back by rank (chapter [4](04-one-correction-a-model-of-the-data.md)).
2. Then the twin rounds on the twin he specified. No running mean in any arm.
3. At his word: write the way back into the sinenorm's own theory, the
   [sinusoidal-normalization research document](../../theory/sinusoidal-normalization-research/sinusoidal-normalization-research.pdf),
   with what it needs and where it is only an approximation.
