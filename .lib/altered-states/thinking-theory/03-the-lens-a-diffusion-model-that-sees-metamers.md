# 3. The lens: a diffusion model that sees metamers for what they are

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **opened:** 2026-12-14, from Photographing Consciousness chapters [26](../photographing-consciousness/26-the-corrector.md)
  (the idea, its credit, the paradigm) and [29](../photographing-consciousness/29-fine-tuning-the-lens.md) (the model,
  the engineering, the literature); the build is [metamer-correction](../../../src/analyses/metamer-correction/.cover.md).
  This chapter holds only what the idea leans on that is not yet earned, and how it would be.

---

## Doug's words

- *"We are simply trying to build a lens that can **see** the metamers for what they are"*
- *"an eye with a lens that is capable of optically correcting the metamer so that it looks like the original image
  ... That network would be performing the work of the student in my art class"*
- *"when we want to test DOI metamers, we can generate metamers with DOI = 1, which we expect inversion to work on
  because that gives the twin privildged access to correct any abberations itself. And then DOI -1, which is the
  metamer seen through the lens of a brain not knowing how ot change its representation to adapt to DOI"*
- *"If we wanted to interpolate anything, wouldn't we use deformation to make intermediaries between metamers and
  images? Maybe that could create lotso f innovation to fill the distance space"*
- *"We wouldn't be building this part of the tool if we felt that averaging would help. This tool is an admission that
  we think metamers to images are highly nonlinear"* (2026-12-15, after *"I don't think averaging is a very good
  isea"*)

The design is Doug's; the diffusion method and "a downstream system" are David Lipshutz's.

## What it is

A network taught, before DOI only, to turn a twin's metamers back into the photos they came from: pairs of a metamer and
its photo, nothing else. Then shown metamers of activity after DOI, made by the same twin two ways: at DOI +1, where the
twin has absorbed the drug and the lens should return the photo, and at DOI -1, where it has not. What the lens draws
from the second and not the first is the candidate.

## What is proved (published, cite as given)

| claim | status | where |
|---|---|---|
| the least-squares denoiser at Gaussian noise variance t is `y + t ∇ log p_t(y)`: a denoiser is a score | Proved | Miyasawa 1961; used by Guth, Kadkhodaie & Simoncelli 2025 as `y − t ∇_y U` (read in their code) |
| a perfect score run back from noise samples the learned distribution; run from a guide noised to a level, it samples photos near the guide | Proved for a perfect score; SDEdit's trade (more noise, more realistic, less faithful) Measured | Meng et al. 2022 (read: its appendix D.2's measures) |
| a diffusion model generalises rather than copies at about 10⁵ distinct photos (two models on disjoint photos draw the same samples) | Measured | Kadkhodaie et al. 2024 (abstract, Figures 1-2); Guth et al. 2025, Figure 2 |
| a pretrained model fine-tuned with a zero-started input follows its condition within about 10⁴ steps; robust below 5 × 10⁴ pairs | Measured | Zhang et al. 2023, ControlNet (PDF) |
| an energy model can be conditioned on where the noise is (a covariance) by per-pixel gains | Measured on linear problems | Zilberstein et al. 2026 (HTML; code read) |

## What the lens uses beyond it: what needs justifying

1. **A metamer is a photo plus noise where the twin is blind.** For a linear twin and a converged recipe, a metamer
   started from noise of variance s² is the photo's part the twin sees plus that noise in the twin's blind part
   (**Proved** for a linear twin: Photographing Consciousness chapter [9](../photographing-consciousness/09-the-edit-to-the-literal.md)).
   For the real twin, which is not linear, and the recipe's blurred gradient: **Not solved.** Doug's reading, which
   decided the plan: *"metamers are so weird ... It will never get anything even kind of like a real image with regular
   noise"*. So the lens is taught on real metamers only. A test that could go either way: the round trips' residuals
   (metamer minus photo) against noise of the twin's blind part.
2. **Varied starts and the VEI recipe sample one metamer class.** The images a twin cannot tell apart form a class; noise
   starts and Ding et al.'s varied images draw members of it. **Interpretation.** How much of the variety sits inside
   the window the cells read, and not only where the twin is blind, is **Measured** by the deformation between metamers
   of one target (to do).
3. **The deformation path as training.** Bridge methods train on pictures between the degraded and the clean one
   (InDI, Delbracio & Milanfar 2023: a straight blend, its best results leaning toward the degraded end; **Measured**,
   published). Doug's path is the metamer warped part of the way along its TV-L1 flow to the photo, with what the warp
   leaves faded in: the shortest path's two costs, stretch and change of appearance (metamorphosis, Trouvé & Younes
   2005). That it teaches the lens better than a blend, or at all: **Not solved.** Prior art for a deformation path in
   bridge training: **Not checked**; the family is flow matching along a chosen path and Cold Diffusion's fixed
   degradations (named, unread). Held out of training since 2026-12-15 (his challenge; chapter 29 of Photographing
   Consciousness): the deformation is the measure, so a lens taught it is graded by its own answer key; it teaches
   corrections the data did not ask for, which would reach DOI's own warps; a deterministic path gives one photo per
   metamer, their mean where many fit; a warp cannot add what the twin is blind to. Reopened only if the round trip
   finds metamers differ from photos mostly by displacement.
4. **The two readings isolate DOI.** The same trial, the same lens, only the twin's DOI differs, so what differs between
   the drawings is the twin's DOI and nothing of the lens (**Proved**, by construction, as a one-difference design). That
   the difference is the drug and not the 188 minutes between the recordings: **Not solved** (Photographing
   Consciousness chapter 15). That it is a hallucination: Doug's to say.
5. **The lens's spread is the art class.** A lens that samples its posterior draws many photos from one metamer; how
   much they differ says how much the metamer pins down (**Proved** for a perfect posterior sampler, **Interpretation**
   for a trained one). Every drawing is kept; nothing is averaged (Doug: *"We want the DOI distortions so we don't want
   to throw away things in the protocol"*).
6. **The measure is the image's, not the twin's.** A distance through the twin cannot see the lens's work: the metamer
   is made to give the photo's activity and already scores near the best on it (**Proved**, by construction, up to the
   recipe's final error). Doug: *"I would think it should be image based, not twin based"*. The measures: the
   deformation (Doug's; Keil & Craig 2009's displacement and amplitude score is its precedent) and two-way
   identification in pixels and image-network features (Ozcelik & VanRullen 2023's panel), each passing known ends
   first. **Measured** in their fields; on metamers, **Not solved** until the known ends pass.
7. **The premise: from metamer to image is highly nonlinear, so nothing is averaged.** Doug's (above): the lens is
   built because no average would do its work. What follows:
   - an average of metamers is not the metamer of an average, and the metamer of averaged trials is not what the trials'
     own metamers share (**Proved**, wherever the twin is not linear: they are equal only if it is);
   - the lens's one step is itself an average: the least-squares denoiser returns the mean of every photo the metamer
     could have come from (Miyasawa, the table's first row, **Proved**). Where the map is many-to-one those photos
     differ, and their mean is none of them (**Interpretation** for our metamers, to be seen). So the lens is read by
     sampling, run back step by step to draw one photo at a time (item 5), never by its one-step output;
   - in the plan: the trial subsets are struck (2026-12-15); the seeds are made independently and never averaged (Doug, after
     his seed check: *"I see those as 5 different metamers, and I see little reason to average them. In fact, they
     are different enough that one way to get innovation is simply to make a lot of seeds"*): a metamer through each
     seed alone, many seeds, the target always a real trial and only the reader varied. Seeds that score alike yet draw
     differently are networks the data allows equally (deep ensembles as draws of them: Wilson & Izmailov 2020,
     **Interpretation**, theirs), so many seeds sample how far the data leaves the twin open (chapter 29 of
     Photographing Consciousness, *His seed check*); the
     twin's prediction for a photo with no trial is a mean response (a network trained on the Poisson loss predicts the
     mean), so whether ImageNet's predicted metamers belong is his, open.
8. **How much data.** By analogy only so far (items in the table); measured by the learning curve on nested subsets and
   by the two-halves test (two lenses on disjoint photos draw the same). **Not solved.**

## What would justify it

1. The round trip's test (built, not run): photos the twin never trained on give metamers that land where its training
   photos' land, by the deformation and re-evoke.
2. The pretrained lens's known ends: a noisy photo comes back; scrambled activity's metamers do not; planted patterns
   survive. Without them nothing the lens draws after DOI is read.
3. The learning curve and the two-halves test, for how much data; then item 3's comparison, intermediates against none.
4. Then the two readings after DOI, by Doug's eye first.
