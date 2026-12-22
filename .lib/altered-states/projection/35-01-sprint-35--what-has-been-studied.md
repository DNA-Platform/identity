# Sprint 35 — What Has Been Studied

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Written 2026-12-22** beside [Sprint 35](35-sprint-35--what-the-knob-does.md), at his word: *"Look at the VEI paper. Research various papers about these twins. Can anything be said in terms of what has been studied already? Maybe there is a relevant measure somewhere there and we can connect it directly to existing literature"*; *"The twin itself might be read in gradient space to say something aboyt what is evolving between the images"*; *"use our image deformation. We used this for a denoiser and it was good. It might show something about the artifacts"*; *"Read those and start brainstorming techniques where you will be able to characterize the change. We have distinction"*.

This chapter is reading and a plan. **Nothing here was run.** Each expected outcome is written before its measurement. Costs are estimates, not timings.

## The answer, short

- **Yes, three things can be said today in published words**, from numbers already in hand: the path's curvature (Hénaff), the fine band in cycles per degree (beside Skyberg's), and texture that follows the image's own edges (against the VEI paper's canvas). They are in the next section.
- **The VEI paper's measures carry over as measures of pictures, not as its claim.** Its images hold the response and vary the picture. Ours hold the image and move the response. So its tests (shift, transplant, mask, median frequency) are borrowed, its word *invariance* is not.
- **Our deformation is TV-L1 optical flow**, validated in `halfway.py`. Its published partner for a network is Petrini's relative sensitivity to a deformation against noise of equal size.
- **Distinction is already the literature's unit.** For a small change of the picture it is the Fisher information the eigen-distortion papers use, in bits per sample.
- Ten techniques are ranked below. The first three: the warp against the texture in bits; what DOI makes the twin more and less sensitive to; the curvature of the path with its tangent at DOI 0.

## What can be said today, in published words

No new run is needed for these. Each is a restatement of a number the sprint already has (the pinned copy's 100 paths), so each waits on the pipeline twin's paths to be final.

1. **The path's curvature.** Our *cos step to step before* is Hénaff's curvature written as a cosine. In pixels, mid-path:

   ```
   whole picture   cos 0.960   16 degrees per 0.1 DOI
   fine band       cos 0.932   21 degrees per 0.1 DOI
   coarse band     cos 0.986   10 degrees per 0.1 DOI
   last step (to DOI 1):   25, 31 and 15 degrees
   ```

   The path bends more in the fine band, and more near DOI 1. Its floor (two paths of one image) is not measured yet.

2. **The fine band, in cycles per degree.** The twin's pixels are 0.53 px per degree ([resolution.py](../../../src/pipelines/.analyses/digital-twin/resolution/resolution.py), Lurz 2021), so:

   ```
   the fine band, periods 3.3 to 5 px     0.11 to 0.16 c/deg
   a 4 px period                          0.13 c/deg
   the twin's limit (2 px period)         0.265 c/deg
   Skyberg 2025, high-frequency cluster   0.21 -> 0.13 c/deg after DOI
   ```

   The band where texture is added sits where Skyberg's cluster moves to. That is a place on an axis to check, **not a claim**: the recipe's blur sets the fine end of what a metamer can show (see *Two checks*).

3. **Texture that follows the image.** The fine change runs along the image's edges in 57 to 60% (chance 25%) and across them in 5 to 8%. The VEI paper's variable part is a texture canvas that can slide. Ours is placed by the image. Whether it also tolerates a shift is technique 4.

4. **The order of onset against the physiology.** Contrast gain moves first (half reached at DOI 0.30). Michaiel 2019's first result is that DOI lowers visual response gain while tuning holds. A lower gain predicts a metamer of **lower** local contrast, since the twin reads it at DOI 0. The sign of our contrast gain has to be checked against that before anything is said.

## The VEI paper's measures

[Ding, Tran … Tolias 2026](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md), *Nature Neuroscience* 29:851–863. Read whole, methods included. Our earlier note is [here](../the-literature/06-bipartite-invariance-tolias-2026.md).

Its images are **varied exciting inputs** (VEIs): 20 pictures a cell answers nearly as strongly as its most exciting image (MEI), pushed apart from each other.

- **How they are made (Eq. 4).** Start from the MEI plus noise; hold each response at 0.85 of the MEI's or more; push the *smallest* pixel distance between any two pictures up.

  ```
  L = (1/n) sum_i max(c - r_i / r_MEI, 0) - lambda * min_ij d(I_i, I_j),   c = 0.85
  ```

- **Diversity index (Eq. 5, Fig. 2b).** Mean pixel distance among a cell's VEIs, placed between a simulated simple cell (0) and a simulated complex cell (1).

  ```
  D = (d - d_lower) / (d_upper - d_lower)
  ```

- **Controls nearer the MEI (Eq. 6, Fig. 3a–c).** Pictures closer to the MEI than any VEI give 55% (synthesized) and 63% (natural) of the VEI response. So the VEIs are particular directions, not nearness.
- **Representational similarity (Fig. 3e–f, 4d).** Cosine similarity of population responses in 53 principal components (95% of variance).
- **The bipartite model (Eq. 8, Fig. 4a–c).** A cell's VEIs are rebuilt as a fixed part and a variable part:

  ```
  VEI = m_V * T + m_F * MEI
  ```

  `m_V` is where pixel variance across the VEIs is high (a threshold on the share of total variance, 0.2 to 0.6); `m_F` is the rest of the MEI's mask; `T` is a crop of a texture canvas (as Cadena et al.).
- **Harmonic mean (Eq. 9).** `H = 2 r d / (r + d)` of activation and diversity; it picks the mask size.
- **Bipartite invariance index (Fig. 4g).** Area under the curve of predicted activation against the variable part's size. Medians: simple 0.53, complex 0.87, V1 cells 0.65.
- **Necessity and specificity (Extended Data).** Variable part masked out: 33% of the response left. Fixed part masked out: 74%. Fixed part replaced by natural patches: 55%. **Another cell's texture swapped in: 74%.**
- **Shown to the mouse (Fig. 4e–f).** Texture over the whole field gives 31% of the VEI response; texture in the variable part only gives 86%.
- **Median spatial frequency (Fig. 5c).** Radial power spectrum in ten equal bins, the median by linear interpolation, in cycles per degree. The variable part has the higher median in 77.0% of cells.
- **Frequency tuning of each part (Fig. 5d).** Correlation of a crop's median frequency with the predicted response: fixed part negative in 79.08% of cells (median −0.14), variable part positive in 64.75% (median 0.09).
- **Matching score (Fig. 5b, g).** Overlap of the model's mask with a segmentation label.

  ```
  s = sum(m_bipartite * m_seg) / sum(m_MEI)
  ```

- **Decoding two VEIs from the population (Fig. 2i).** Logistic regression, median 80%.

What carries over:

- **Its tests of pictures.** Shift, transplant, mask by variance, median frequency, matching score. They are techniques 4 and 8.
- **Its finding as a thing to look for.** A fixed low-frequency pattern and a variable high-frequency texture. The effect adds fine texture and moves the coarse pattern less; the paper's split is the nearest published description of that.
- **Not its claim.** It defines invariance as *"input transformations that preserve response magnitude"*. The DOI path does the opposite: it moves the response target and asks what picture follows.

## Our image deformation

**What it is.** [`deformation.stretch`](../../../src/analyses/digital-discriminant-twin/deformation.py): TV-L1 optical flow (Zach, Pock & Bischof 2007; scikit-image's `optical_flow_tvl1` at its defaults), each picture z-scored in the window the twin reads, the first picture carried onto the second.

**What it returns.**

- *how far* (mean arrow length, px);
- *what it leaves* (energy of the second minus the carried first, over the second's);
- the *plain* difference;
- the *affine part*: shift, zoom (the flow's divergence), rotation (its curl), and the affine share;
- the flow's radial spectrum (`spectrum`).

**Why it is trusted.** [`halfway.py`](../../../src/analyses/metamer-anomaly-detection/halfway.py) is its check: the ends read 0; a picture's own photograph ranks first among 100; a known warp is read back; pictures made halfway are placed halfway. It was the corrector's reading measure (`corrector.py`, `space.py`, `round_trip.py`), and `focus.py` uses its energy while a metamer is made.

**Its published counterparts**, as named in [chapter 23](../photographing-consciousness/23-deformation-between-metamers.md):

- divergence, curl and shear of a flow (Koenderink & van Doorn 1975);
- divergence and the Jacobian determinant as local growth, deformation-based morphometry (Ashburner et al. 1998);
- the split of a flow into a part with no curl and a part with no divergence (Bhatia et al. 2013);
- for a network reading a deformed picture: **Petrini et al. 2021** (relative sensitivity to a deformation) and Mallat 2012 (the size of a deformation is its gradient).

**In the sprint's code.** `doi_knob.py` and `doi_evolution.py` already call `deformation.stretch`. `doi_pattern.py` still calls the solver bare, without the window's z-score; a number from it is not from the validated instrument.

## The ranked techniques

Ranked by what each lets us say in published words about the change along DOI. Order of doing differs: 7 is free and comes first, then 1.

| # | Technique | Paper, figure | Quantity (units) | What it would say | Cost (estimate) |
|---|---|---|---|---|---|
| 1 | The warp against the texture, in bits | Petrini et al. 2021, Eq. 4 | distinction left after the warp alone; after the leftover alone (bits per sample) | how much of the effect is moved pixels and how much is added texture, as the twin reads it | CPU minutes, GPU about a minute |
| 2 | What DOI makes the twin more and less sensitive to | Zhou et al. 2023; Feather et al. 2025, Fig. 1; Berardino et al. 2017, Fig. 1–2 | sensitivity ratio, DOI 1 over DOI 0 (ratio) | the picture changes the twin tells apart better after DOI, and worse | GPU 10 to 20 minutes |
| 3 | Curvature of the path, and its tangent at DOI 0 | Hénaff et al. 2019; 2021, Eq. 1–2, Fig. 1 | curvature of the path (degrees per 0.1 DOI) | whether the path is straighter in the twin's activity than in pixels | GPU seconds; the tangent reuses 2 |
| 4 | Shift and transplant of the added texture | Ding et al. 2026, Fig. 4 and Extended Data | share of a band's bits lost to a shift (fraction) | whether the added texture is a canvas or the image's own | GPU about a minute |
| 5 | The knob read as physiology reads DOI | Michaiel et al. 2019; Skyberg et al. 2025; Franke et al. 2022, Fig. 2 | response to a grating (fraction of DOI 0's); preferred spatial frequency (c/deg) | whether the twin's DOI input carries the published gain drop and frequency shift | gratings GPU seconds; MEIs much more |
| 6 | The DOI path against a morph and a blend | Beier & Neely 1992, through `halfway.py` | place along the path (fraction); detour (ratio) | whether DOI 0.5 is a half-moved picture or a half-faded one | CPU minutes, GPU seconds |
| 7 | The flow's own statistics along the path | Koenderink & van Doorn 1975; Ashburner et al. 1998 | zoom and rotation of the flow (rms, per px); affine share (fraction) | the kind of warp: local growth, swirl, or a whole-picture shift | CPU minutes |
| 8 | The fixed and the variable part of the effect | Ding et al. 2026, Fig. 4a–c, 5b–c, 5g | median spatial frequency of the change (c/deg); matching score (fraction) | where the effect is the same every time and where it varies | 5 times a paths run; needs his word |
| 9 | One twin's metamer read by the other | Feather et al. 2023; Ding et al. 2026, Fig. 3d–f | distinction left in the other twin (bits per sample) | whether the effect is the design's or one training's | GPU seconds |
| 10 | A geodesic from the image to the DOI 1 metamer | Hénaff & Simoncelli 2016 | detour of the DOI path (ratio) | whether DOI takes the twin's shortest way | GPU minutes an image |

## Gradient-space readings

**Distinction for a small change is Fisher information.** With z = 2√r and J the gradient of z with respect to the picture, a small change δ of the picture has

```
distinction = c^2 * (δ' J'J δ) / (2 λ ln 2)      (bits per sample)
```

J'J with z = 2√r is the Fisher information of Poisson responses; c and λ are distinction's own constants (for DOI: c 0.8254, λ 5.4365). So every reading below is in bits per sample, and the eigen-distortion papers' matrix is ours.

Two metrics are in play and each technique names which: **distinction's** (z = 2√r), and **the recipe's** (the prediction over the cell's SD), which is what actually moved the picture.

A gradient is the twin's own slope at one picture. It is calculus on the twin, not a linear model of the data.

### 2. What DOI makes the twin more and less sensitive to

- **Paper.** Berardino, Ballé, Laparra & Simoncelli 2017 (eigen-distortions, Fig. 1–2). Zhou, Chun, Subramanian & Simoncelli 2023 for two models; drawn in Feather, Lipshutz et al. 2025, Fig. 1. Zhou's own equations were not read.
- **Measure.** One model: the eigenvectors of its Fisher matrix at an image are the changes it is most and least sensitive to. Two models A and B: the changes ε that make this ratio largest and smallest, the generalized eigenvectors of the two Fisher matrices.

  ```
  ratio(ε) = (ε' I_A ε) / (ε' I_B ε)
  ```

- **On our twin.** A is the twin at DOI 1, B the same twin at DOI 0, at one image and the trial's own knobs. Two pictures an image: the change DOI makes the twin most *more* sensitive to, and most *less*. Then: the share of the effect's picture (DOI 1 metamer minus image) lying along the most-gained changes, and each extreme picture's median spatial frequency (c/deg). The floor is two seeds at DOI 0.
- **Expected, written first.** From Michaiel (gain falls, tuning holds) the dull outcome is one ratio below 1 for every change, the two extreme pictures alike in kind. That would be the gain drop again and not a finding. The finding would be a spread of ratios wider than the two-seed floor, with the most-gained change at a different spatial frequency than the most-lost. I do not predict the direction.
- **Lets us say.** "DOI raises the model's sensitivity to these distortions and lowers it to those", with the pictures, in the words of the eigen-distortion papers. It does not pass through the metamer recipe, so it is a second, independent reading of the knob.
- **Cost.** A gradient for every cell at 2,304 pixels, twice an image; 100 images in an estimated 10 to 20 GPU minutes. The Fisher matrix may need a ridge where the twin is blind; how Zhou handles that is to be read first.

**2a, the one-model version.** Along the effect's own picture: *distinction per unit of pixel change (bits per sample per squared pixel unit)*, beside the twin's most and least visible changes of the same size at that image. It says whether DOI's change is among the most visible the twin has, or a middling one. Expected: well above the least visible, since the recipe follows the gradient; how near the top is the open part.

### 3. Curvature of the path, and its tangent at DOI 0

- **Paper.** Hénaff, Goris & Simoncelli 2019 (perception); Hénaff, Bai, Charlton, Nauhaus, Simoncelli & Goris 2021 (V1), Eq. 1–2, Fig. 1. Their distance in neural activity is discriminability in d′, as distinction's is.
- **Measure.** For a sequence x_t:

  ```
  v_t = (x_t - x_{t-1}) / |x_t - x_{t-1}|
  c_t = arccos(v_t . v_{t+1})          curvature = mean of c_t, in degrees
  ```

- **On our twin.** In pixels it is in hand (16 degrees per 0.1 DOI). To add: the same on the twin's activity, x_t = z of the twin's prediction for the image at DOI d_t, and on the metamers read at DOI 0. And the **tangent at DOI 0**: the least-squares picture change that gives the twin's own slope of activity with DOI, in the recipe's metric, then *cosine of the change to the tangent (cosine)* at each DOI.

  ```
  tangent = (J'J + ridge)^-1 J' (df/dDOI),   all at the image and DOI 0
  ```

- **Expected, written first.** The path is straighter in activity than in pixels: DOI enters the twin as one smooth input, and each metamer carries its own leftover from the recipe, which adds angle in pixels. That ordering is expected and not a finding. The finding would be curvature in activity above its floor (the twin's answer turning, different cells taken up at low and high DOI), or pixel curvature that stays once the floor is taken off. For the tangent: the cosine falls with DOI (the change at 0.1 already has cosine 0.70 to the change at 1). The finding would be a band that leaves the tangent early while another stays on it; coarse 0.80 against fine 0.61 hints at it.
- **Lets us say.** "The path is curved by X degrees in pixels and Y in the model's activity", Hénaff's sentence, for a DOI input in place of a video. And how far up DOI the twin's slope at the image alone accounts for the change.
- **Cost.** Activity: forward reads only, GPU seconds. The tangent reuses technique 2's gradients. The floor needs a second path for a few images.

### 10. A geodesic from the image to the DOI 1 metamer

- **Paper.** Hénaff & Simoncelli 2016.
- **Measure.** The sequence of pictures between two ends that is shortest in the model's response; a path is compared with it.
- **On our twin.** Ends: the image and its DOI 1 metamer, the twin at DOI 0, distinction as the length. *Detour of the DOI path (ratio; 1 is the shortest way)*.
- **Expected, written first.** Near 1 in activity (technique 3 expects a nearly straight path there). The pictures between may still differ; that would be the result.
- **Lets us say.** Whether the DOI path is the model's shortest way between its two ends.
- **Cost.** An optimization an image, GPU minutes each. Last, and only if 3 leaves a question.

## The deformation

### 1. The warp against the texture, in bits

- **Paper.** Petrini, Favero, Geiger & Wyart 2021, Eq. 4 (figure numbers as I recorded them: 2 and 3). Mallat 2012 for why a small warp of fine structure looks like fine change.
- **Measure.** A network's sensitivity to a deformation τ against noise η of the same size:

  ```
  R_f = < |f(τx) - f(x)|^2 > / < |f(x + η) - f(x)|^2 >,   |η| = < |τx - x| >
  ```

- **On our twin.** `deformation.stretch(image, metamer at DOI d)` gives the flow. Three pictures, each read by the twin at DOI 0:
  1. the image carried by the flow alone;
  2. the image plus the leftover alone (metamer minus carried image);
  3. the metamer.

  Against the target (the twin's prediction for the image at DOI d): *distinction to explain*, *distinction left after the warp alone*, *after the leftover alone*, *after the metamer* (all bits per sample). And Petrini's ratio with distinction as the squared distance and the leftover, scaled to the warp's size, in place of noise: *relative sensitivity to the warp (ratio)*.
- **Expected, written first.** Neither part alone reaches the target. The leftover carries more at low DOI and the warp gains with DOI, since displacement's half is reached later (0.52) than fine texture on edges (0.40). By Mallat, some of what the frequency split calls fine texture will be claimed by the warp. Those are expected. The finding would be a lopsided share (one part above 80% of the bits) or an order that reverses along the path. I have no grounded expectation for which side of 1 the ratio falls.
- **Lets us say.** "Of the bits that separate the twin's answer after DOI from its answer before, this many are carried by moving the image and this many by what is added", and the twin's relative sensitivity to that warp, Petrini's quantity.
- **Cost.** Flows on the CPU here, minutes for 100 paths. Reads: about 6,000 forward passes, an estimated GPU minute.
- **Its floor.** Optical flow explains what it can by moving pixels. The same split on the image plus a change that is no warp (another image's leftover, same size) must give the warp near 0 bits. Bits are quadratic, so the two shares need not add; report both and the remainder.

### 6. The DOI path against a morph and a blend

- **Paper.** Beier & Neely 1992 for the morph (each end carried part of the way, then cross-dissolved). The measures are `halfway.py`'s.
- **Measure.** For a picture h between ends m and p, with d the deformation's distance:

  ```
  place   = d(m, h) / (d(m, h) + d(h, p))
  detour  = (d(m, h) + d(h, p)) / d(m, p)        1 is on the path
  ```

- **On our twin.** m the image, p the DOI 1 metamer, h the DOI 0.5 metamer. Beside it two made pictures at one half: the morph and the plain blend. Then distinction between the twin's reading of each and its reading of the DOI 0.5 metamer.
- **Expected, written first.** Place near 0.5: half the DOI 1 change is reached at DOI 0.47, so that is expected. From displacement's late onset I expect DOI 0.5 nearer the blend than the morph. The finding would be the morph winning, or neither: a DOI 0.5 picture that is not between its ends at all (detour well above 1).
- **Lets us say.** Whether the effect grows by moving things or by fading them in, with the validated instrument.
- **Cost.** CPU minutes; reads in GPU seconds.

### 7. The flow's own statistics along the path

- **Paper.** Chapter 23's list: Koenderink & van Doorn 1975; Ashburner et al. 1998; Bhatia et al. 2013.
- **Measure.** From the flow (u, v): divergence (local zoom), curl (local rotation; his *"Swirls seems good"*), the Jacobian determinant (local growth), the affine share, the flow's spectrum.
- **On our twin.** `deformation.stretch` and `spectrum` at every DOI of the 100 paths, and for the 1,054 at DOI 1.
- **Expected, written first.** All grow with DOI because displacement grows; not a finding. In hand: zoom 0.041 to 0.203, rotation 0.035 to 0.149 (rms), their ratio 1.17 rising to 1.36. The finding would be a ratio that changes with DOI beyond its floor, an affine share that is not small (a whole-picture shift or zoom would be the method's, not a local warp), or swirl centres at the same places across images.
- **Lets us say.** The kind of warp, in the flow literature's words.
- **Cost.** CPU here, minutes.

## From the VEI paper

### 4. Shift and transplant of the added texture

- **Paper.** Ding et al. 2026: the model (Fig. 4a–c) and the necessity and specificity tests (Extended Data), where another cell's texture leaves 74%.
- **Measure.** The paper slides and swaps the variable part and reports the share of the response left.
- **On our twin.** Split the effect's picture into its fine and coarse band. (a) Shift one band by 1, 2, 3 px, add it back, read at DOI 0: *share of the band's bits lost to a shift (fraction)*, the distinction a shift costs over the distinction removing the band costs. (b) Transplant: image A with image B's fine band: *distinction left with another image's texture (bits per sample)*.
- **Expected, written first.** A 2 px shift puts a 4 px pattern in antiphase, so the fine band must lose more than the coarse; that ordering is expected. The finding would be the reverse or near equality: the twin reading the added texture without its phase, as the paper's variable part. For the transplant I expect failure, bits left near the no-texture case, because the fine change follows the image's own edges. The finding would be a transplant that works.
- **Lets us say.** Whether DOI's added texture is "a texture canvas" in the paper's sense, or structure placed by the image.
- **Cost.** Forward reads, an estimated GPU minute.

### 8. The fixed and the variable part of the effect

- **Paper.** Ding et al. 2026, Fig. 4a–c (mask by pixel variance), 5c (median spatial frequency), 5b and 5g (matching score).
- **Measure.** As in *The VEI paper's measures*.
- **On our twin.** Several metamers of one image and DOI; pixel variance of the change across them (a measurement, no averaged picture); the mask where it is high; *median spatial frequency of the change (c/deg)* in each part by the paper's method; *matching score (fraction)* of each part against the image's edges.
- **Expected, written first.** The variable part has the higher median frequency. The paper finds it (77% of cells) and so does any recipe that leaves fine detail less pinned, so it does not tell them apart. The finding would be a matching score to the edges above what the edge map's area gives.
- **Lets us say.** Where the effect is fixed and where it varies, on the paper's own axes.
- **Cost and a question that is his.** The several metamers have to come from somewhere: each seed alone (five times a paths run, against making metamers with the seeds together) or an image's repeats at their own knobs (test images, kept for later). Not to be run without his word.

## From the physiology and the state papers

### 5. The knob read as physiology reads DOI

- **Paper.** Michaiel, Parker & Niell 2019: amplitude, both coefficients of the size-tuning fit and the suppression index fall; orientation, spatial frequency and receptive fields do not separate. Skyberg et al. 2025: the high-frequency cluster's preferred spatial frequency 0.21 → 0.13 c/deg. Franke et al. 2022, Fig. 2 and Extended Data Fig. 5: most exciting images made for a quiet and an active state of the model's behaviour input, compared by a named image statistic. Wang et al. 2025 for reading tuning from a twin.
- **Measure.** Each paper's own: response amplitude, suppression index (its formula to be taken from Michaiel's methods before any run), preferred spatial frequency. Franke's captions were read; its main text is behind a paywall.
- **On our twin.** Gratings over size, contrast, orientation and spatial frequency into the twin at DOI 0 and DOI 1: *response to a grating (fraction of DOI 0's)*, *suppression index (fraction)*, *preferred spatial frequency (c/deg)*. Then, as Franke: most exciting images at DOI 0 and DOI 1, compared by median spatial frequency.
- **Expected, written first.** Amplitude falls and tuning holds; the twin was taught on both recordings, so that would be the published result again. The finding would be a preferred frequency that falls among the cells tuned highest, as Skyberg reports, or any tuning that moves where Michaiel finds none.
- **Lets us say.** "The model's DOI input reproduces the reduced gain of Michaiel et al." or does not, and the effect's band beside Skyberg's shift on one axis.
- **Cost.** Gratings: GPU seconds. Most exciting images for every cell at two DOI levels are the costly part; the MEI work may already hold them.
- **Limits.** The twin never saw gratings. Its pixels end at 0.265 c/deg, so Skyberg's 0.21 is near its edge.

### 9. One twin's metamer read by the other

- **Paper.** Feather, Leclerc, Mądry & McDermott 2023 (model metamers); Ding et al. 2026, Fig. 3d–f (VEIs made with other models).
- **Measure.** A picture made to match in one model, read by another.
- **On our twin.** The pinned copy's DOI d metamer read by the pipeline twin at DOI 0 against the pipeline twin's own target, and the reverse: *distinction left in the other twin (bits per sample)*.
- **Expected, written first.** Mostly holds: two trainings of one design, and their changes already point alike (cosine 0.85 at the median of 1,054). The finding would be many bits left.
- **Lets us say.** That the effect belongs to the design and the data, not to one training.
- **Cost.** GPU seconds.

## Two checks that come before the band is named

1. **The band against the recipe's blur.** The gradient is blurred at σ = 1 px. If `blur_for` is a plain Gaussian (to confirm in the pipeline), each step passes this share of a pattern:

   ```
   period 12 px   0.87
   period  8 px   0.74
   period  5 px   0.45
   period  4 px   0.29
   period  3 px   0.11
   period  2 px   0.007
   ```

   The 3 to 5 px band is on the blur's shoulder: the finest thing the recipe lets through. A thousand steps can make up part of it, so this is a test and not a verdict. **Test:** a few images made at σ 0.5 and 1.5. Expected: the band's period follows σ at least in part. If it does, the period is the recipe's; the amount of texture and its place along edges may still be the twin's. Cobos et al. 2022, Fig. S3 is the precedent (noise at σ 0, blur at 3.5 and above). GPU minutes.

2. **The flow's floor.** Before technique 1: a change that is no warp must read as no warp. Stated under technique 1.

## Considered and set aside

- **Readings one cell at a time** (each cell's local filter at DOI 0 and 1, after Goldin et al. 2022; each cell's share of the bits mapped at its readout position, Lurz et al. 2021). Against his rules: ask the whole twin, never cell by cell; a readout position is not the image's place.
- **Images on which two models disagree most** (Golan et al. 2020; Burg et al. 2024; Wang & Simoncelli 2008). Technique 2 asks the same of DOI 0 and DOI 1 at our own images, without synthesizing new ones.
- **Integrated gradients along DOI** (Sundararajan et al. 2017). An attribution to pixels; the metamer already is the picture.
- **Petrini's ratio for the twin itself**, with their random deformations. It needs random draws and says nothing of the path.
- **Geometric hallucination patterns** (Bressloff et al. 2001; Ermentrout & Cowan 1979; Klüver) and Suzuki et al. 2017's model-made hallucinations. Whole-cortex patterns without an image; ours is one image's change. To hold for the discussion, not to measure.
- **Pattern completion** (Fu et al. 2023, preprint, abstract only). The fine change follows edges; an analogy to name, no measure taken from it.
- **Functional types** (Ustyuzhaninov et al. 2022; Willeke et al. 2026). Which types DOI moves is a question about cells; later.

## Citations

**Verified this session** (PubMed, the publisher's page or arXiv; the shelf where marked):

- Ding et al. 2026, *Nat Neurosci* 29:851–863, 10.1038/s41593-026-02213-3 (shelf; read whole).
- Hénaff, Goris & Simoncelli 2019, *Nat Neurosci* 22:984–991, 10.1038/s41593-019-0377-4.
- Hénaff et al. 2021, *Nat Commun* 12:5982, 10.1038/s41467-021-25939-z (Eq. 1–2 read).
- Berardino et al. 2017, NeurIPS 30:3530–3539, arXiv 1710.02266.
- Zhou et al. 2023, NeurIPS UniReps workshop, bioRxiv 10.1101/2023.11.17.567604.
- Feather, Lipshutz, Harvey, Williams & Simoncelli 2025, ICLR, arXiv 2410.15433 (Fig. 1 read).
- Petrini et al. 2021, NeurIPS, arXiv 2105.02468 (Eq. 4 read).
- Mallat 2012, *Comm Pure Appl Math* 65:1331–1398, arXiv 1101.2286.
- Hénaff & Simoncelli 2016, ICLR, arXiv 1511.06394.
- Feather, Leclerc, Mądry & McDermott 2023, *Nat Neurosci* 26:2017–2034, 10.1038/s41593-023-01442-0.
- Franke et al. 2022, *Nature* 610:128–134, 10.1038/s41586-022-05270-3 (abstract and captions).
- Wang et al. 2025, *Nature* 640:470–477, 10.1038/s41586-025-08829-y.
- Fu et al. 2023, bioRxiv 10.1101/2023.03.13.532473 (abstract).
- Goldin et al. 2022, *Nat Commun* 13:5556, 10.1038/s41467-022-33242-8.
- Golan, Raju & Kriegeskorte 2020, *PNAS* 117:29330–29337, 10.1073/pnas.1912334117.
- Burg et al. 2024, ICLR, arXiv 2401.05342.
- Cadena et al. 2018, ECCV, 10.1007/978-3-030-01258-8_14.
- Bressloff et al. 2001, *Phil Trans R Soc B* 356:299–330, 10.1098/rstb.2000.0769.
- Suzuki et al. 2017, *Sci Rep*, 10.1038/s41598-017-16316-2.
- Ustyuzhaninov et al. 2022, bioRxiv 10.1101/2022.02.10.479884.
- Willeke et al., bioRxiv 10.1101/2023.05.12.540591; eLife reviewed preprint RP109875.
- Sundararajan, Taly & Yan, arXiv 1703.01365.
- On the shelf: Michaiel 2019, Skyberg 2025, Cobos 2022, Lurz 2021, Walker 2019, Bashivan 2019.

**Not verified this session:**

- Named in our own code or chapter 23, not looked up again: Zach, Pock & Bischof 2007; Beier & Neely 1992; Koenderink & van Doorn 1975; Ashburner et al. 1998; Bhatia et al. 2013.
- From memory only: Wang & Simoncelli 2008; Ermentrout & Cowan 1979; Klüver's form constants.
- Verified in part: Zhou 2023's own equations (read through Feather 2025's figure); Franke 2022's main text; Fu 2023's measures; Petrini's figure numbers; Sundararajan's venue; the VEI paper's Fig. 5c values in c/deg; Goldin's method as used on a network's gradients.

## Where things stand

- 2026-12-22: read and ranked. Nothing run, no code changed.
- Numbers quoted here are the pinned copy's 100 paths; the pipeline twin's paths were running when this was written.
- First in order: technique 7 and the flows for technique 1 on the CPU; the blur check and techniques 1, 3 and 4 are forward reads on the box.
- His to decide: where technique 8's several metamers come from.
