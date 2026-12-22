# Sprint 34 — Twenty-Five Seeds and the Zoom

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Before every step:** [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy), then [Sprint 31's anchors](31-sprint-31--wave-function-photography.md#the-anchors-2026-12-19-late-read-before-every-step), then [Sprint 33's rulings](33-sprint-33--canonical-denoising.md), which all hold. Comes from [Sprint 33](33-sprint-33--canonical-denoising.md).

**Opened 2026-12-22** by his word: *"Don't run but do reply and come up with a next sprint plan. You can close out the previous one. Let's keep going in this route"*. The title is a plain one of mine, his to change. On 12-21 he named the sprint after Canonical Denoising *"probabilistic denoising"*; whether this is that sprint or the one before it is his to say.

**Nothing has run.** His last word: *"Don't run yet just place"* (plan).

## What he asked for (2026-12-22)

*"I would like to see more seeds. What about 25 seeds to create one image sxs bigger? What if you make one 5x5 input with all 25 seeds versus some sort of stack. Does the denoiser have any chance of working on the 5x5 inpute? Could be like cortical regiones. What is the training procedute? How do you know you are training right? And then, can we simulate zooming in 2 levels by choosing different scalles (random 1/4 of an image, random 1/4 of that) where the activity is simulated with the twin, metamers are generated from that. I want those as the next to networks. And I want to know what you think we might see."*

*"Can we do a more radial rather than square network configuration?"*

Then, to my plan:

- Of stack, square and woven: *"Let's try all of these a bit just to see what artifacts develop. I assume we will have 5x5 pixels woven"*.
- Of the zoom, which I had written as one quarter and then a quarter of it for every trial: *"no, sometimes we go in one scale, sometimes 2 randomly, in some proportion (cointoss whether to run through the network or zoom maybe?) means we need bigger images so the zoom is detailed"*; *"just to be clear, we make it 0x, 1x or 2x bigger. With the coin toss algorithm, we can even keep going. Is there research on this?"*
- Of making the whole picture's metamer from the twin's simulated activity too: *"I would want to see the different for a little bit, to prove that we are getting something good. Let's not to this until we agree on stack, square or woven"*.
- Of asking the twin about a big picture shrunk back: *"maybe do that for all or sample of the 25 of the of the 5x5 pixels, to see if they are all metamers. That might be a fair assessment. I prefer something like that to averaging"*.
- Of round spots in place of square blocks: *"I like this idea. It's not quite a null upsample with round. I can almost imaging a honeycomb upsample. Not sure how I feel because it's more subjective. If we do the radian organization, can you explain more how that works? I am very interested in this and it's visual cortex inspiration"*.
- Of my hours: *"Are you sure you have GPU optimized metamers? Are you sure? That compute time is impossibly long"*; *"You can't be thinkign about GPU. If anything - read Doing Science - does not run GPU optimized on David's box its a bug"*.
- Of the reports: *"Do you have a report for this? If so, what is it. If not, can we make one? Let me know if we need and I'll come up with a location and a name. Remind me of the analysis and where the reports are. We should probably put all reports in 'the remembered-impression' and deprecate their individual report folders, for consistency. That is just moving and organizing"*.

## Rules this sprint starts with

- **Every metamer goes with its photograph** (*"Always send metamers with their initial image unless specifically showing a full resolution one"*).
- **A slow run is a bug to find, never a reason to order the science** ([Doing Science 9](../doing-science/09-not-optimized-for-the-box-is-a-bug.md)). No hours are given to him as a reason for anything; a time is given only after it is measured, alone on the card.
- **A big picture is judged by unweaving it, never by averaging it** (part 4).
- From Sprint 33, unchanged: the artifacts are the subject; no smoothing; his eyes judge texture; all seeds in, one picture out; the target a seed drawn by `canonical_choice.py`'s chance; one input given twice, no bias in which or where; the seven test photographs, mountain and lemur first; each seed alone, never averaged; pictures big.

## The parts, in order

1. **The metamer maker, on the pipeline's fast path. A bug, fixed first.**
   - My hours were wrong. `run-20261221-2103-canonical-seeds` made seeds 1 to 4 **at the same time** on the one card: 70 minutes for four seeds, about 18 minutes a seed, each process holding 2.15 GB of the card's 15.47.
   - And the maker is not optimized. [canonical_seeds.py](../../../src/analyses/the-remembered-impression/canonical_seeds.py), `canonical_set.py` and `noisy_metamers.py` call `cobos_batch` on the plain twin. The pipeline's own `fast_path` (frozen, benchmarked, compiled) and `quick_path` (the twin's 13-wide depthwise kernels through the Triton kernel; 0.35 s a metamer against 0.54 on another twin, images within 1.6e-4 of a pixel) are in [synthesis.py](../../../src/pipelines/metamer/synthesis.py) and were never used here.
   - The step: the seeds' metamers on the quick path; timed alone on the card at several batch sizes; the same pictures out as the plain path, checked on the first batch. Then a measured time, and only then the twenty seeds.
2. **Twenty more seeds**, his from Sprint 33 (*"make another 20 seeds so we have 25"*): seeds 5 to 24 of twin floor-no-map-three-knobs-lemur-new (in: image, DOI, gain, floor, entropy; 1,074 cells), each trained as seeds 1 to 4 were, each one's metamer of every trial from blank grey, 1,000 steps. `canonical_choice.py` again over the 25.
3. **Stack, square, woven: "a bit", to see what artifacts develop.** Twenty-five pictures in, one picture out, 5 times bigger (180 x 320). Only the arrangement of the input differs.
   - **In:** the 24 seeds that are not the target and one of them twice, 25, their places shuffled.
     - *Stack:* 25 layers, each seed's metamer made 5 times bigger by the null upsample (the at-once network of Sprint 33, with 25 where it had 5).
     - *Square:* one layer, the 25 whole metamers side by side, 5 x 5.
     - *Woven:* one layer; each of the twin's pixels a 5 x 5 block holding its 25 seeds' values. His null upsample, the copies taken from 25 seeds.
   - **Target:** as he defined it in Sprint 33: one seed by chance, made 5 times bigger by the null upsample, its blocks moved off the input's.
   - **Trained** on whole pictures, the same loss and steps for all three; pictures kept along the training.
   - **A first look that needs no new seeds (mine, his to drop):** with the five seeds we have, four in as 2 x 2 and the fifth the target, the picture 2 times bigger, in the same three arrangements.
4. **The check, his: unweave, and ask the twin of each.** The picture out is 180 x 320. Taking one place of every 5 x 5 block gives a 36 x 64 picture; there are 25 of them. Each is read by the twin at the trial's own moment: is it a metamer of the trial? All 25, each its own answer, none averaged, beside the same reading of the 25 seeds' own metamers.
5. **He chooses** among stack, square and woven.
6. **The zoom, with a coin toss.** Not before part 5.
   - **First, for a little:** the same trials' metamers from the recorded neural activity beside ones from the twin's simulated activity, *"to prove that we are getting something good"*.
   - **The algorithm, as I read him (his to correct):** a trial's photograph; a coin is tossed; one side, this view is used; the other, the view becomes a quarter of itself at a random place, and the coin is tossed again. So a view is 0, 1 or 2 zooms deep, *"in some proportion"*, and *"we can even keep going"*. The twin reads the view at the trial's own moment; the metamer is made from that simulated activity, from blank grey.
   - **The network** makes its picture 0, 1 or 2 doublings bigger.
   - **Bigger photographs.** The photographs stood on the screen at 144 x 256 ([as_shown.py](../../../src/analyses/the-remembered-impression/as_shown.py)), which holds two zooms exactly (a quarter is 72 x 128; a quarter of that is the twin's own 36 x 64). Going deeper needs the photographs larger than they were shown; whether the lab keeps their originals is to be found out.
7. **Radial.** To be explained to him and decided, with the papers' own figures, before anything is built.
   - **The honeycomb upsample:** each pixel one flat six-sided cell in place of a square. Still a null upsample: nothing is smoothed, only the cell's shape changes. His doubt: *"it's more subjective"*.
   - **Rings and spokes:** the picture laid on a sheet whose rows are rings, each a fixed factor wider than the last, and whose columns are angles; Guth's network works on the sheet. A zoom about the middle is then a shift along the rows, the thing such a network already treats alike. It joins part 6.
   - **Maps around a middle one:** the 25 maps laid out as the mouse's visual areas lie around V1, neighbours mirrored at their shared border.
8. **The report, and one folder for the reports.** Sprint 33's deck, [canonical-denoiser](../../../src/reports/photographing-experience/canonical-denoiser.pdf), is built around the painter he called an ink stain, calls the null upsampler smooth, and holds nothing of the seeds' network. A new report is needed; its name and place are his. His plan for the folders: the line's reports in `src/reports/the-remembered-impression/`, the folders they sit in now kept and marked as moved.
9. **Carried, not agreed:** training the at-once network on pieces several blocks tall, against its columns (mine; he asked whether I meant bigger shifts, I did not, and whether it adds blur, which I do not know); his consensus mechanism (Sprint 33, part 8); the runs of Sprint 33 still to be closed on the box (`0306`, `0344`, `0409`, `0328`, `0158`, and older).

## What I expect, written before anything runs

- **Stack:** as five in, more so. Cleaner, nearer what the twins agree on, less of any one seed's own marks. The lemur's bright patch with the dark spot under it may come through: 2 of 5 seeds' own pictures had it.
- **Square:** a mosaic or a mess. The same place of the scene sits 36 or 64 pixels apart in neighbouring tiles and Guth's network sees only what is near.
- **Woven:** grain where the twins disagree and form where they agree; the texture made of the twins' disagreement and not invented by the network. My bet for the most interesting.
- **Unweaving:** the stack's and the woven's 25 pictures read by the twin about as the seeds' own metamers are; the square's worse.
- **The zoom:** the twin's marks stay one size on the screen, so against the scene they are twice as fine at each zoom, and the network learns to put the twin's marks inside the twin's marks. If where a fine mark falls does not follow from the coarser metamer, it blends and comes out soft.
- **Simulated beside recorded:** the simulated metamers reach a lower error (the twin can always reach its own activity exactly; Sprint 33 found a recorded trial leaves 0.63 at the median) and look cleaner.

## Precedent, to be read and cut with the papers' own figures

From memory, each to be checked against the paper before it is leaned on:

- **Learning from a picture's own scales:** Shocher, Cohen & Irani 2018 (already cut, Sprint 33 part 7).
- **Pieces at random scales, the scale told to the network:** Chai, Gharbi, Shechtman, Isola & Zhang 2022, *Any-resolution training for high-resolution image synthesis*.
- **A stack of zooms kept consistent:** Wang et al. 2024, *Generative Powers of Ten*.
- **The fine given the coarse, one local network a scale:** Kadkhodaie, Guth, Mallat & Simoncelli 2023 (the factorization `as_shown.py` uses).
- **A coin tossed at each level to decide whether to go on:** Russian roulette, a randomly cut-off sum (Kahn 1955; Beatson & Adams 2019).
- **The weave:** Shi et al. 2016 and Wronski et al. 2019 (already cut, Sprint 33 part 17).
- **Radial:** the log-polar map from eye to cortex (Schwartz 1977, primates); a network on that map, where zoom and turning are shifts (Esteves et al. 2018, *Polar Transformer Networks*); metamers made with pooling regions that grow with distance from the gaze (Freeman & Simoncelli 2011); the cones' six-sided packing, and networks on a six-sided grid (Hoogeboom et al. 2018); mirrored maps at the borders of the mouse's visual areas (Garrett et al. 2014); a region of finer resolution reported in mouse V1 (van Beest et al. 2021).
- I know of no work where the finer scale's target is a model of the brain reading the zoomed picture.

## Open, his to decide

- **The sprint's name**, and whether this is his *"probabilistic denoising"*.
- **The report's name and place.**
- **The coin's proportion**, and whether the network is told how deep the view is.
- **The woven order:** one order of the 25 seeds for a whole picture, drawn anew each time (then the input unweaves into the 25 seeds' metamers exactly), or a new order in every block. I would begin with one order a picture.
- **The target for the weave.** As he defined it (a seed, null upsampled, blocks moved), or the reading in Sprint 33 part 17: each place of the block in turn held out and filled by another seed, the held-out seed's own pixel the target, so the picture out is a weave of 25 metamers the network made.
- **Radial:** which of the three, if any.

## Where things stand

- **2026-12-22, midday.** The sprint is open and planned. Nothing has run. Sprint 33 is closed. He is running on the box from another session; nothing of this sprint goes on the box until he says.
