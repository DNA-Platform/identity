# Sprint 34 — Twenty-Five Seeds and the Zoom

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Before every step:** [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy), then [Sprint 31's anchors](31-sprint-31--wave-function-photography.md#the-anchors-2026-12-19-late-read-before-every-step), then [Sprint 33's rulings](33-sprint-33--canonical-denoising.md), which all hold. Comes from [Sprint 33](33-sprint-33--canonical-denoising.md).

**Opened 2026-12-22** by his word: *"Don't run but do reply and come up with a next sprint plan. You can close out the previous one. Let's keep going in this route"*. The title is mine, by his word the same day: *"You title the sprrint"*. It is kept.

**Nothing has run.** His last words: *"Clean up the canonical denoiser report and we'll go from there"*; *"Keep preparing the report and sprint, no running"*.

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

## His direction, later the same day

To my reply to the above. **Where this section and the one above differ, this one holds.**

- Of which comes first: *"we are doing radial instead. I like that idea. Note the neuroscience inspiration in the report"*. Radial takes the place of stack, square and woven.
- Of the network making its picture 0, 1 or 2 doublings bigger: *"could be more depending on the coin toss. The coins naturally constrain this. You can do a biased coin or another curve for the probability if there is a natural solution to this that's better than mine"*.
- Of a zoom being a shift on the cortex, and the mouse's finer region (van Beest et al. 2021): *"perhaps be inspired by this"*.
- Of the honeycomb upsample being still a null upsample: *"okay let's do thsi"*.
- Of the report: *"Reaname photographing experience to the rememberd impression. Put this in the canonical denoiser report. Get those lemur and mountain images in there that I like, and other supporting slides to document this trajectory. You can scale back on earlier slides if new directions heavily dominate to keep the report lengt down"*.
- *"You title the sprrint. Clean up the canonical denoiser report and we'll go from there. Remember to express the visual processing inspiration of the canonical denoiser. The target is noisy too. That is essential. Experience feels high resolution compared to the input. That is the upsampling. Twins as cortical regions with the radial layout - based on visual ares. Put these, in professional form, as justifications for decisions. Show that mountain with its texture. The lemur with its eye (those were the one-seed ones that we have to beat). When creating seeds, throw away ones that are worse somehow. Select for good seeds"*.
- *"Keep preparing the report and sprint, no running"*.

## Rules this sprint starts with

- **Every metamer goes with its photograph** (*"Always send metamers with their initial image unless specifically showing a full resolution one"*).
- **A slow run is a bug to find, never a reason to order the science** ([Doing Science 9](../doing-science/09-not-optimized-for-the-box-is-a-bug.md)). No hours are given to him as a reason for anything; a time is given only after it is measured, alone on the card.
- **A big picture is judged by unweaving it, never by averaging it** (part 5).
- **The pictures to beat** are the one-seed network's [mountain with its texture](../../../src/reports/the-remembered-impression/artifacts/canonical-denoiser/one-seed-1-mountain.png) and [lemur with its eye](../../../src/reports/the-remembered-impression/artifacts/canonical-denoiser/one-seed-2-lemurs-eye.png) (his).
- **Seeds are selected:** the worse ones thrown away, by a measure stated before, every seed measured (part 2).
- **Each decision carries its reason in vision**, in professional form (his): the target is noisy too; experience feels high resolution compared to its input, and that is the upsampling; the twins are cortical areas, laid out as the visual areas are.
- From Sprint 33, unchanged: the artifacts are the subject; no smoothing; his eyes judge texture; all seeds in, one picture out; the target a seed drawn by `canonical_choice.py`'s chance; one input given twice, no bias in which or where; the seven test photographs, mountain and lemur first; each seed alone, never averaged; pictures big.

## The parts, in order

1. **The metamer maker, on the pipeline's fast path. A bug, fixed first.**
   - My hours were wrong. `run-20261221-2103-canonical-seeds` made seeds 1 to 4 **at the same time** on the one card: 70 minutes for four seeds, about 18 minutes a seed, each process holding 2.15 GB of the card's 15.47.
   - And the maker is not optimized. [canonical_seeds.py](../../../src/analyses/the-remembered-impression/canonical_seeds.py), `canonical_set.py` and `noisy_metamers.py` call `cobos_batch` on the plain twin. The pipeline's own `fast_path` (frozen, benchmarked, compiled) and `quick_path` (the twin's 13-wide depthwise kernels through the Triton kernel; 0.35 s a metamer against 0.54 on another twin, images within 1.6e-4 of a pixel) are in [synthesis.py](../../../src/pipelines/metamer/synthesis.py) and were never used here.
   - The step: the seeds' metamers on the quick path; timed alone on the card at several batch sizes; the same pictures out as the plain path, checked on the first batch. Then a measured time, and only then the twenty seeds.
2. **More seeds, selected.** His from Sprint 33 (*"make another 20 seeds so we have 25"*) and now: *"When creating seeds, throw away ones that are worse somehow. Select for good seeds"*.
   - Seeds 5 and on of twin floor-no-map-three-knobs-lemur-new (in: image, DOI, gain, floor, entropy; 1,074 cells), each trained as seeds 1 to 4 were, each one's metamer of every trial from blank grey, 1,000 steps. More are made than are kept; 25 are kept. `canonical_choice.py` again over the kept ones.
   - **The measure is his to choose.** Three candidates:
     - *The twin's validation correlation*, the standard for a twin: its prediction against recorded neural activity it was not trained on. Seeds 0 to 4: 0.4507, 0.4548, 0.4449, 0.4442, 0.4446.
     - *The other twins' reading of its metamers* (his *"generalization across the seeds"*): seed s's metamer of a trial, read by each other seed at the trial's own moment, against the trial's recorded neural activity.
     - *His eyes*, on the seven photographs.
   - **One case, no conclusion:** on the lemur the eye came through from seeds 0 and 4, weaker from 2, almost not from 1 and 3. Validation correlation orders the seeds 1, 0, 2, 4, 3. The seed it puts first is one that almost lacks the eye, so that measure alone may throw away seeds he likes.
   - Never a closeness of a metamer to its photograph: *"Metamers are itneresting because and not in spite of not looking like the original"*.
3. **The radial layout: the twins as cortical areas.** In place of stack, square and woven.
   - **The reason in vision.** The mouse's V1 sends to many areas around it, and at least nine hold their own orderly map of the visual field (Wang & Burkhalter 2007; Garrett et al. 2014). Neighbouring maps are mirror images at the border they share: V1 and LM meet along the vertical meridian. Each seed is one such map: the same scene, read again, differently.
   - **The sheet (my reading, his to correct).** One layer in: an odd square of maps, each one seed's metamer of the same trial. A map an odd number of places left or right of the middle is turned over left to right; an odd number of places up or down, top to bottom. Then every border is a mirror: the same edge of the scene lies on both sides, and only the seed changes.
     - 5 seeds: a middle map and four around it, the corners blank grey ([the sketch](../../../src/reports/the-remembered-impression/artifacts/canonical-denoiser/next-layouts.png)).
     - 9 seeds: 3 x 3. 25 seeds: 5 x 5, a second ring.
     - The numbers fit his rule: the seeds that are not the target and one of them twice are 5, 9 or 25. Their places are shuffled every time, the middle included: no seed is favoured.
   - **The upsample:** the honeycomb (part 4).
   - **The target,** as he defined it: one seed by chance, made big by the null upsample, its cells moved off the input's. It is laid on the sheet as the input is, in every place, so every place trains. **The picture out is read at the middle map.**
   - **The network:** Guth's UNet as in Sprint 33 (3 scales, 3 layers a block), one layer in. The same loss, steps and pieces as the at-once network.
   - **The first step needs no new seeds:** the five seeds we have, the cross, at the sizes already trained (2 to 32 times bigger), beside the one-seed pictures (the ones to beat) and the five-at-once pictures, each with its photograph.
4. **The honeycomb upsample.** Each pixel becomes one flat six-sided cell in place of a square: the rows' centres set a quarter pixel left and right in turn, each point of the big picture taking the nearest centre's value. Still a null upsample: nothing is blended. The target's cells are moved off the input's, as its blocks were. It can be put in the one-seed network too, the square blocks beside the six-sided cells, to see what the cell's shape alone does to the marks.
5. **The check, his: unweave, and ask the twin of each.** A picture N times bigger holds N x N small pictures, one place of every block (or cell) each. Each is read by the twin at the trial's own moment: is it a metamer of the trial? All of them, or a sample taken evenly, each its own answer, none averaged, beside the same reading of the seeds' own metamers.
6. **The zoom, with a coin toss.** After the radial layout's first pictures; it no longer waits on a choice among stack, square and woven.
   - **First, for a little:** the same trials' metamers from the recorded neural activity beside ones from the twin's simulated activity, *"to prove that we are getting something good"*.
   - **The algorithm, as I read him (his to correct):** a trial's photograph; a coin is tossed; one side, this view is used; the other, the view becomes a quarter of itself at a random place, and the coin is tossed again. The twin reads the view at the trial's own moment; the metamer is made from that simulated activity, from blank grey. The network makes its picture as many doublings bigger as the view is deep.
   - **How deep:** as deep as the coin goes; *"The coins naturally constrain this"*. The photographs stood on the screen at 144 x 256 ([as_shown.py](../../../src/analyses/the-remembered-impression/as_shown.py)), which holds two zooms exactly (a quarter is 72 x 128; a quarter of that is the twin's own 36 x 64). Deeper needs the photographs larger than they were shown; whether the lab keeps them is to be found out.
   - **The coin's curve.** With K the deepest zoom the photographs hold:
     - *His fair coin:* depth 0, 1, 2 with chance 1/2, 1/4, 1/4 at K = 2. Half of all training is the whole view, and a mean of one zoom however deep K goes.
     - *Every depth as often as any other (my candidate):* at depth k the coin says go on with chance (K - k) / (K - k + 1). At K = 2: 2/3, then 1/2, giving 1/3 each. The reason: natural scenes are reported to have statistics alike at every scale (Field 1987; Ruderman & Bialek 1994, both found in PubMed, neither read by me for this), so no scale earns more of the training than another.
     - *Every part of the scene as often at every depth:* a quarter shows a quarter of the scene, so depth k needs 4^k views: chance 1/21, 4/21, 16/21 at K = 2. Nearly all the training is then the deepest zoom, where there is only simulated activity. I would not begin there.
   - **Inspired by the cortex (*"perhaps be inspired by this"*); mine, his to take or drop:**
     - *A finer middle in a coarser surround.* The zoomed view as the middle map of the radial sheet, the whole view's maps around it, as the mouse's finer region sits inside its wider map (van Beest et al. 2021).
     - *Rings and spokes.* The picture laid on a sheet whose rows are rings, each a fixed factor wider than the last, and whose columns are angles (Schwartz 1977, in primates). A zoom about the middle is then a shift along the rows, which Guth's network already treats alike.
7. **The report, and one folder for the reports. Done 2026-12-22.** `src/reports/photographing-experience/` is now `src/reports/the-remembered-impression/`. [canonical-denoiser](../../../src/reports/the-remembered-impression/canonical-denoiser.pdf) is cleaned up, 23 slides: the idea and each decision with its reason in vision, the one-seed mountain and lemur as the pictures to beat, five seeds at once, what we learned, the radial layout and the zoom as what comes next. The painter he called an ink stain is removed.
8. **Set aside, not dropped:** stack, square and woven (*"we are doing radial instead"*); the woven one remains his *"I assume we will have 5x5 pixels woven"*.
9. **Carried, not agreed:** training the at-once network on pieces several blocks tall, against its columns (mine; he asked whether I meant bigger shifts, I did not, and whether it adds blur, which I do not know); his consensus mechanism (Sprint 33, part 8); the runs of Sprint 33 still to be closed on the box (`0306`, `0344`, `0409`, `0328`, `0158`, and older).

## What I expect, written before anything runs

- **The radial sheet, big.** Guth's network sees a few tens of pixels to each side (to be measured, not assumed). At 32 times bigger that is two or three of the twin's pixels. So in the middle of a map the network sees one seed only, and I expect the one-seed picture there, that seed's own marks. A neighbour matters only in a thin band along the border.
- **The radial sheet, small.** At 2 and 4 times bigger a neighbour's reading of the same place is within reach over much of the map. There I expect the picture to change with the neighbour: cleaner where two seeds agree, or marks doubled across the border.
- **What follows if so:** the layout alone does not bring the seeds together in a big picture. Two things would: the sheet seen while small and the result made bigger in turns (his question of Sprint 33: *"DOes it work autoregressively?"*), or a link between the same place of the scene in different maps, as the cortex has (V1's projections to the areas around it are orderly, point to matching point; Wang & Burkhalter 2007). Neither is built until he has seen the first pictures.
- **The honeycomb:** the columns of the at-once pictures, which follow the square blocks' edges, weaken or turn to three directions; the marks stay.
- **Unweaving:** the small pictures of a good big picture read by the twin about as the seeds' own metamers are.
- **Selected seeds:** the three measures will not order the seeds alike (the one case above).
- **Stack, square, woven (set aside; written 12-22 morning):** stack as five in, more so; square a mosaic or a mess, since the same place of the scene sits 36 or 64 pixels apart in neighbouring tiles; woven grain where the twins disagree and form where they agree.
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
- **Radial, checked against PubMed 2026-12-22 (abstracts only):**
  - Wang & Burkhalter 2007, [doi:10.1002/cne.21286](https://doi.org/10.1002/cne.21286): V1 projects to 15 fields, at least nine with complete, orderly maps; only LM shares the vertical meridian with V1.
  - Garrett, Nauhaus, Marshel & Callaway 2014, [doi:10.1523/JNEUROSCI.1124-14.2014](https://doi.org/10.1523/JNEUROSCI.1124-14.2014): nine known areas and two more; higher areas' maps often incomplete or biased.
  - van Beest et al. 2021, [doi:10.1038/s41467-021-24311-5](https://doi.org/10.1038/s41467-021-24311-5): a region of smaller receptive fields in front of and slightly above the mouse.
  - Schwartz 1977, [doi:10.1007/BF01885636](https://doi.org/10.1007/BF01885636): the log-polar map from eye to cortex, in primates.
  - Freeman & Simoncelli 2011, [doi:10.1038/nn.2889](https://doi.org/10.1038/nn.2889): metamers made with pooling regions that grow with distance from the gaze.
  - Field 1987, [doi:10.1364/josaa.4.002379](https://doi.org/10.1364/josaa.4.002379), and Ruderman & Bialek 1994, [doi:10.1103/PhysRevLett.73.814](https://doi.org/10.1103/PhysRevLett.73.814): natural scenes' statistics and scale. Found; not yet read for the coin's curve.
- **Radial, from memory:** a network on the log-polar map, where zoom and turning are shifts (Esteves et al. 2018, *Polar Transformer Networks*); networks on a six-sided grid (Hoogeboom et al. 2018). That the eye's cones are packed six-sided is **not** in Curcio et al. 1990's abstract and is left out of the report until a source is read.
- I know of no work where the finer scale's target is a model of the brain reading the zoomed picture.

## Open, his to decide

- **The measure that selects seeds**, and how many are made for 25 kept.
- **The radial sheet:** whether my reading of it is his (a middle map, the others around it, turned over at each shared border, the picture read at the middle).
- **The coin's curve:** his fair coin, or every depth as often as any other; and whether the network is told how deep the view is.
- **Whether the zoom joins the sheet** (a finer middle in a coarser surround), or stays its own network.
- **Square blocks or six-sided cells for the one-seed network too**, to see the cell's shape alone.

## Where things stand

- **2026-12-22, midday.** The sprint is open and planned. Nothing has run. Sprint 33 is closed. He is running on the box from another session; nothing of this sprint goes on the box until he says.
- **2026-12-22, afternoon.** His direction taken in: radial in place of stack, square and woven; the honeycomb upsample; the coin as deep as it goes, its curve open; seeds selected. The reports' folder is renamed and [canonical-denoiser](../../../src/reports/the-remembered-impression/canonical-denoiser.pdf) is cleaned up (23 slides). Still nothing has run: *"Keep preparing the report and sprint, no running"*. **The next step, at his word:** part 1 (the metamer maker on the quick path, timed alone), then part 3's first step with the five seeds we have.
