# Sprint 35 — What the Knob Does

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Opened 2026-12-22** by his word: *"Make this a sprint and let's execute on it"*. It runs beside [Sprint 34](34-sprint-34--twenty-five-seeds-and-the-zoom.md), which is the Diffusion session's; the two share the box's card and say so to each other before every run. The title is mine: his question, from the same day, is *"We want to know what the knob is that one adjusts to go from DOI 0 to DOI 1 in a DOI+ image"*.

The analysis is [doi-conditional-effects](../../../src/analyses/doi-conditional-effects/.cover.md). The report is [a-distinct-effect](../../../src/reports/imaginary-representation/a-distinct-effect.pdf).

## What he asked for (2026-12-22)

*"You need to explain the metamer process in one sldie before the examples. You need to try to quantify the effect. You need to select the best examples of different kinds of distortions. Really look carefully with your eyes after quantifying. Use the P&S statistics and our deformation algoritm so see if you can find patterns in the transition. See if you can find something in either that changes monotonically in [DOI+=0, DOI+ =1] to prove you know what it is. Think about texture and deformation, and consider the VEI functional bipartite paper to see if it has things that might inspire you. Get 10 total examples of the hallucination evolving in the report, and then let's get a scatterplot of the most speciifc quantity that changes as you go from DOI=0 to 1 in the DOI+ images. You might use that to find the best examples. Make this a sprint and let's execute on it. We want the population quantification too. If you can find types of distortions that we can characterize them by, explore that too. We will use or define quantitieswith names that describe what they mean"*.

The same hour, of the enlarging network's note that it had seen only another twin's metamers made from blank: *"what twin to do you use? WE need to check if it holds up on this one"*; *"That is the one in pipelines"*.

Earlier rulings that hold: *"We care about DOI=0 for DOI- and DOI=1 for DOI+ right now. Work on the train images, and we'll do more analysis on the test images"*, so every measure is found on training images and the test images are kept. And of the effect's name: *"You can call it the effect. It is not grain. It is a combination of warping, adding texture"*.

## The parts

1. **The metamer, on one slide**, before the examples: the image and the trial's knobs into the twin at DOI d; its prediction the target; a picture that begins as the image, changed 1,000 times by the error's gradient, blurred (step 100), where the error is the mean over cells of ((prediction − target) / the cell's SD)², the twin reading at DOI 0. What comes out is a picture that, before DOI, the twin answers as it answers the image after DOI.
2. **Quantities with names that say what they mean**, each of one picture alone or of the deformation from the image:
   - from **the deformation split** (the knob, first cut: TV-L1 optical flow, guided filter, the rest): *displacement* (how far the pixels moved, px), *local contrast gain*, *texture left*;
   - from **P&S**: the statistics that moved in 95% of images at DOI 1 (fine-scale magnitude spread, magnitude autocorrelation, cross-scale correlation);
   - from **the bipartite paper** (Ding et al.): its varied exciting inputs split a field into a fixed low-frequency pattern and a shift-tolerant high-frequency texture. The effect raised power at periods of 3.6 to 4.4 px and left the low frequencies. Candidates: *pattern kept* (the low frequencies), *texture added* (the band at 3 to 5 px), and whether the added texture stays put or moves (shift-tolerance).
3. **Monotonic on [0, 1]**: DOI+ from 0 to 1 by 0.1 for 100 training images (the preserve run's, evenly spaced by id). For each quantity: in how many images it changes the same way at every step.
4. **The most specific quantity**: the one that changes with DOI most consistently across images. Its scatterplot: the image's value against DOI+ at DOI 1's, one dot a training image, the 1,054 of the subset. The population numbers.
5. **Kinds of distortion**: by eye first, then each kind defined by the quantities; the best examples of each kind found through them, then looked at carefully.
6. **Ten examples in the report**: the airplane, the lemur, and eight training images (two of each kind), in the seven-picture form of pages 5 and 6.
7. **The enlarger on this twin**: the Diffusion session's network, taught on the lemur-new twin's metamers from blank, run on this twin's metamers; each big picture unwoven into its 256 small pictures and each read by this twin, in distinctness bits.

## Written before anything is measured

- At DOI 0 the metamer is the image, so every quantity starts at the image's own value, and displacement starts at 0. **That anything rises from there is expected, not a finding.** The finding would be a quantity that moves the same way at every step, in nearly every image, with a size that grows with DOI.
- What is known from the 1,054 images at DOI 1: the band at 3 to 5 px rose in 98% of images; fine-scale P&S magnitudes in 95 to 97%; displacement in the nine path images rose from 0.09 to 0.80 px. Whether any of these rises at every step between is what part 3 tests.
- The enlarger: expected to hold up if every small picture of an enlargement is about as far from the original as clipping alone puts it.

## The twin

floor-no-map-three-knobs, the seeds pinned in metamer-anomaly-detection on 2026-12-15, five together. The canonical airplane was made with them. The pipelines' floor-no-map-three-knobs is the same design taught again: 39 to 43 of each seed's 44 tensors differ, and seed 0 scores 0.4475 against the pinned 0.4470. It stays the pinned seeds unless he says otherwise.

## Where things stand

- 2026-12-22, about 12:33 on the box: run-20261222-1233-doi-enlarged-unwoven-and-path100 launched (the enlarger's check, then the 100 paths). An earlier launch the same minute was stopped in its first minute: it shrank big pictures by block means, which he does not want.
