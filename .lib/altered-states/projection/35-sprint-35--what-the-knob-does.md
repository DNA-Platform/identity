# Sprint 35 — What the Knob Does

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Opened 2026-12-22** by his word: *"Make this a sprint and let's execute on it"*. It runs beside [Sprint 34](34-sprint-34--twenty-five-seeds-and-the-zoom.md), which is the Diffusion session's; the two share the box's card and say so to each other before every run. The title is mine: his question, from the same day, is *"We want to know what the knob is that one adjusts to go from DOI 0 to DOI 1 in a DOI+ image"*.

The analysis is [doi-conditional-effects](../../../src/analyses/doi-conditional-effects/.cover.md). The report is [distinct-effects](../../../src/reports/the-remembered-impression/distinct-effects.pdf) (until the evening of 2026-12-22, a-distinct-effect).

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
7. **The enlarger on this twin**: dropped the same day by his word, *"Don't use the enlarger. It looks good right now presented as a sequence for examples"*. Its one check stays on record (`doi-enlarged-check.json`); nothing in the report uses it.

## Written before anything is measured

- At DOI 0 the metamer is the image, so every quantity starts at the image's own value, and displacement starts at 0. **That anything rises from there is expected, not a finding.** The finding would be a quantity that moves the same way at every step, in nearly every image, with a size that grows with DOI.
- What is known from the 1,054 images at DOI 1: the band at 3 to 5 px rose in 98% of images; fine-scale P&S magnitudes in 95 to 97%; displacement in the nine path images rose from 0.09 to 0.80 px. Whether any of these rises at every step between is what part 3 tests.
- The enlarger: expected to hold up if every small picture of an enlargement is about as far from the original as clipping alone puts it.

## The twin

The pipelines' own `33977-suite2p/floor-no-map-three-knobs`, as built (identity ff0779b03a86): both image recordings, 1,074 matched cells; inputs the image, DOI, gain, floor, entropy; five seeds together. His rulings, 2026-12-22: *"I think you should be using the out of the box twin"*; *"You are using the 2-matched twin with DOI, the knobs right? It is the twin with the most cells and a DOI input"*.

- Reached through [doi_pipeline_twin.py](../../../src/analyses/doi-conditional-effects/doi_pipeline_twin.py) (`PipelineTwin`); every metamer goes through the pipeline's fast path.
- The sprint opened on the seeds pinned in metamer-anomaly-detection on 2026-12-15 (the canonical airplane's). Everything in the report was remade on the pipeline twin. A record with `pipeline` in its name is the pipeline twin's; one without is the pinned seeds' and is not read for the report.
- **The reference is DOI+=0**, the image at the DOI+ trial's own knobs: *"No need for DOI- because it's not unique. It just happens to be one for one and its not in test, so use DOI+=0 as reference"*.
- The names, on pictures and graphs: the image, DOI+=0, DOI+=1 (*"DOn;t we have DOI+=0 and DOI+=1? that can be the the nomenclature"*).
- How far: *"Well only explore from 0 to 2"*; *"The further we go from 1, the less we trust it"*.

## Where things stand

**2026-12-22, night.** The report is finished at 19 pages (commit 9c737b573), at his *"finish the report please"*. The examples are the first part's, as chosen with him (nine more pages of the effect evolving went in and came straight out: *"We chose our slides already... we did that"*; *"You had them in the first part"*); the lattice's page is the one of the effect evolving. Then the patterns, the featureless, fine detail added; the twin's seven-question survey (13); the control's four example pages of the first part's images (14 to 17, *"No four pages is good"*; *"You can report those for the shuffle and you're good"*); how strong the shuffled effect is, measured (18: fine detail added 0.00 at DOI+=1S against +1.41; the control twin's change in neural activity 3.1% of the twin's; its left scatter is part 4's scatterplot); and which variant has the more significant effect (19: DOI+=1 in 1,054 of 1,054). Out at his word: the control's survey and its difference (*"if the shuffled effect was insignificant, that survey is hallucinated"*), and the simple-object result (*"No need for the simple objects result to go in"*; it stays as the analysis's page). Before that the report had 13 slides and waited on the fine texture slides. Nothing is running on the box. Every run of the day is home except two: run-20261222-1232-doi-enlarged-and-path100 (stopped in its first minute, not on GitHub, cannot be closed) and run-20261222-1346-doi-pipeline-paths-100 (exit 1; run-20261222-1358 replaced it; not yet closed).

### Rulings since the opening (his words, 2026-12-22)

- **The measure's name is distinction** (bits per sample), never distinctness. A graph's label is a quantity and its units, never a sentence.
- **Two distributions**, in the grant's one-axis look (blue DOI+=0, red DOI+=1, see-through), and the change beside them: *"put the two figures side by side ... difference on the left and the two overlapping distributions on the right"*; *"you can put text but not at the expense of the figure. We want it centered on the axis"*. What he wants reported: *"the x% most textured images are when DOI=1, and y% of the metamers are more textured at DOI=1 than DOI=0"*.
- **Examples are simple objects**: *"Simple objects with clear changes we can comprehend by eye are going to be the best"*; *"Object modification is more visually evocatie that surround modification, though we might nore those as two distinct types"*; *"Don't forget to show pattern hallucination too"*. His two: 67637 (the lattice) and 116058 (the bird). Also strong: 108015, and 29818 (the shark he calls the goldfish). *"Chair is not so good"*.
- **The form of an example**: the image whole; DOI+=0 with the fade; DOI+=1 with the same fade; printed on a relative scale; three-across pictures 20% smaller.
- **The control is a shuffle, and it waits**: *"The control is randomizing DOI in a new train equal otherwise"*; *"Before you analyze the shuffle, you need to strongly characterize how the DOI knob changes and what types of changes it creates. Otherwise it's worthless. We need to compare to something"*; *"You are not done characteriizng the nature of the DOI+ effect on imagenet images. That is your job"*. The shuffled twin (`floor-no-map-three-knobs-doi-shuffled`) is trained and home, untouched.
- **Generic image measures are not the answer**: of the warp figure, *"Not interesting. Listen you can research the hallucination literature and find characteristics.? Do researhc on serotonergic psychedelics and DOI in particular to get a sense for what to expect"*.
- **The most featureless images** (his word; never "flats"): *"You can show the example across the population in this form, then show a collection of the most featureless images, and then show this and note that the effect is strengthed"*; *"That is a great sequence of slides if that result holds up"*; *"Are you accounting for what is in the field of view?"*.
- **No grey screen**: *"No grey screen please. Just use images"*. I had made the grey screen's metamer while he was asking for the fine-texture figure. Its record and four pages stay in the repository and are not linked, extended or put in the report. My reading, not his words: gratings are the same kind of made-up picture, so a check with them stays numbers and is not pictured unless he asks.
- **Talking comes first**: *"Run things in background so we can talk here"*, three times. Every python that draws, every box command and every push goes to the background.

### The report, [distinct-effects](../../../src/reports/the-remembered-impression/distinct-effects.pdf)

Renamed at his word: *"Rename the report to distinct-effects (change title and  and pdf name and remove all pdf)"*; *"And put the fine texture four slides"*. The title reads Distinct effects. The PDFs under its earlier names (a-distinct-effect, and my placeholder how-distinguishable) are removed; the other decks of the folder are untouched.

Built by `reports/the-remembered-impression/report/distinct-effects-deck.py` from `src/`. On 2026-12-23 it moved, with every picture it shows, from imaginary-representation into the-remembered-impression at his word: *"Also can you please move this report and all related figures into the-remembered-impression"*. The pictures are copied, as the report shows them, into `the-remembered-impression/artifacts/distinct-effects/`, named by page; the analysis keeps its own. Every picture is placed opaque: PowerPoint had given the figures with transparency a one-bit fax mask, which his viewer draws the wrong way round, so five pages (11, 12, 13, 18, 19) showed blank to him while MuPDF, which I checked with, showed them whole (*"Why are there so many empty slides and why don't you know?"*). Later the same evening, at his word: *"You have the vertical figures. They are much better than side to side which is cut off please fix"*; *"Choose featureless images of the same color please"*; *"put the featureless with the other halluciantion examples. Try to find the ones that look less artifactural. Tehy seem to contain a default image, which is less interesting"*; and of the sheet of candidates, *"Cool! Put it in"*.

| page | what it shows |
|---|---|
| 9 | patterns changed: eight images |
| 10 | featureless images changed: 24 of the 105 most featureless, all on the screen's grey (46 of the 105), the least like other images' changes first (doi_kinds' alikeness), the sheet he saw |
| 11 | fine texture added at DOI+=1, every image |
| 12 | fine texture added in the most featureless images |

The slide of each image's featureless parts came out: *"There seems to be two featureless figures. We don't want that. The second looks better. Get rid of the one smushed on teh x-axis"*. Pages 11 and 12 are `doi_knob_slides.stacked`: the two distributions above the change, on one scale across whose frame holds every drawn bin. The side-by-side form centred each axis and cut the red tail. The very most featureless images carry the most of the default image (alikeness about 0.12 to 0.15 on the grey ones; every image 0.075): a pair of blobs on the left with a curved band under them.

Put to him and not yet answered:

1. Page 12 says "about the same amount added, starting from less", not "strengthened" (the numbers below).

### Fine texture and the featureless (1,054 training images, records `doi-knob-pipeline-population`, `doi-featureless-pipeline-population`)

Fine texture: the RMS of the detail between Gaussians of sigma 0.6 and 1.2 px in the window the twin reads, in % of the screen's range. Featureless, of an image: its local contrast (SD under a Gaussian of sigma 2 px) weighted by the twin's field of view.

| | images | DOI+=0 to DOI+=1 | added (25% to 75%) | multiplied by | more at DOI+=1 | of the top 10%, at DOI+=1 |
|---|---|---|---|---|---|---|
| every image | 1,054 | 3.49 to 4.96 | +1.41 (1.02 to 1.78) | 1.41 | 99.1% | 83% |
| the most featureless 10% | 105 | 1.58 to 2.86 | +1.30 (0.89 to 1.59) | 1.86 | 95.2% | 100% |
| the featureless parts of each image | 1,054 | 1.38 to 2.79 | +1.40 (1.04 to 1.77) | 2.04 | 98.6% | 91% |

- **The amount added does not depend on what the image holds.** Spearman of an image's local contrast with the fine texture added: -0.08 in the window, -0.18 over the field of view. With the texture it starts with: +0.94.
- So "strengthened" holds as a ratio (1.86 against 1.41) and not as an amount (+1.30 against +1.41). The larger ratio is the same amount over less. His word decides how page 13 reads.
- The field of view: 60% of its weight is inside the window; the two rankings agree (Spearman 0.965).
- Two things to know about that field of view. It is `doi_pattern.soft_crop`, the map behind the report's fade, which was written for presentation only and is now a ranking weight. And it is read from `doi-levels-path.npz`, made on the pinned seeds (the same cells), not remade on the pipeline twin.

### The kinds of change, against the image under it ([doi_kinds.py](../../../src/analyses/doi-conditional-effects/doi_kinds.py), record `doi-kinds-pipeline-population`)

Every quantity is set beside the same image carrying another image's change, scaled to its own change's size. That comparison read what an unrelated change must: 50% in phase, 50% amplified, 33% on the pattern, equal shares by angle, edges over flats 1.06.

| what the change does | DOI+=1 | another image's change | images where larger |
|---|---|---|---|
| sits where the image has its pattern (share of energy; fine 51%, form 52%) | 51 to 52% | 34% | 97% |
| on edges over flats (energy ratio) | 2.44 | 1.06 | 91% |
| fine: in phase with the image's pattern (contrast, not position) | 55% | 50% | 75% |
| fine: of that, strengthens the pattern | 69% | 50% | 78% |
| fine: laid along the image's lines (share at 0 degrees; across is 9%) | 29% | 17% | 88% |
| form (8 px and more): the pattern moved | 0.81 px | 0.60 px | 80% |
| form: neighbours moved together (0 to 1) | 0.72 | 0.52 | 86% |
| alike another image's change (cosine; form 0.10, fine 0.04). Beside it here: how alike two images are | 0.075 | 0.003 | 98% |

Read tentatively, his reading stands: at fine periods the change strengthens what the image already has, along its own lines; at the periods of form it moves the image's pattern, neighbours together, which is what a warp does. This is his *"a combination of warping, adding texture"* split by period. A small part of the change is alike from image to image, and that part is larger where the image is featureless (cosine 0.109 in the most featureless tenth, 0.072 in the middle third, 0.066 in the most featured third). At the periods of form the change is also less in phase than an unrelated one (46% against 50%), which is position and not contrast.

**Fine first** (Bredenberg et al. 2026, on the 100 dose paths): the fine share of the change's energy falls from 48.9% at DOI+=0.1 to 43.2% at 1; it falls in 83 to 87% of images. The direction is theirs; the size is small.

### The twin asked what the mouse paper reports ([doi_twin_read.py](../../../src/analyses/doi-conditional-effects/doi_twin_read.py), record `doi-twin-read-pipeline`)

Michaiel, Parker & Niell 2019 report, for DOI in mouse V1, lower response amplitude, less surround suppression, and tuning left intact. I asked the twin at DOI 0 and DOI 1 with the trial's knobs held, on the 1,054 images and on gratings (numbers only).

- **Amplitude is not lower with the knobs held**: the population's response is multiplied by 1.043 and rises in 89% of images. The recorded activity after DOI over before is 0.87 a cell, lower in 80% of cells. The drop lives in the gain and floor knobs (medians 384 to 325 and 517 to 428), and the report's pictures hold those at the DOI+ trial's, so they leave it out.
- **Across cells, activity is redistributed**: the least driven fifth of cells is multiplied by 1.37, the most driven fifth by 0.85 (Spearman of change with the midpoint -0.51). A reader I sent says the paper's figures show the same direction; I have not verified that.
- **Within a cell it is the other way**: a cell gains most on the images that drive it most (the most driving fifth of images, 1.14; the least, 0.98).
- **One pattern over every image**: 54% of the change's squares is each cell's mean change over images.
- **Surround suppression is not reduced**: the index goes from 0.513 to 0.541, higher at DOI 1 in 61% of cells. The paper reports it lower.
- **Tuning is kept**: the same best orientation in 77% of cells (chance 12.5%), the same period in 74% (chance 16.7%).
- Two expectations I wrote first were wrong: that a cell's weakly driving images would gain, and that featureless images would gain more (most featureless tenth 1.026, most featured tenth 1.041).

### The last step: what the four pictures share (2026-12-23 to 12-25)

His question of 12-23 (*"FInd the invariant between all the metamers"*) and his of 12-24 (compact; an algorithm on the image and not the neurons; what it means to undo a hallucination). The record is [research note 12](../research-notes/12-what-the-four-pictures-share.md), which opens with where it stands. There are two reports since 12-25, at his word (*"we need more of a theory ... Can you put a prefix on this one like -data and then make a report with the same name that tries to provide a cohesive theory that is compatc"*): [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf), 28 slides, the compact theory; and [the data](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants-data.pdf), the 125 slides that had the first name until then (the body is slides 2 to 32, Appendix A the formalism, B the first build's pages, C published work). Code in `src/analyses/doi-conditional-effects/`: `doi_invariants.py`, `doi_algorithm.py`, `doi_algorithm_pages.py`, `doi_theory.py` (the theory's checks; it runs here, with no twin), and `doi_whole_state.py` (the box; not run).

- **A caution over every DOI+=1 number in this chapter and in distinct-effects.** DOI+=0 as made is the twin at DOI 0 *at an after-DOI trial's knobs*, a setting no trial had: the floor knob separates the two recordings (0.5% of trials after DOI lie inside the middle 98% of trials before). Against the recordings on the same images: the knob at 1 with the recording after DOI r 0.97, the knob at 0 with the recording before r 0.40; the knob raises the weakest third of neurons (1.30) where every recorded third falls (0.88, 0.87, 0.87). The twin's prediction is not what was wrong; my recipe asked it about a state it was never shown.
- **From the recordings alone, no twin.** Activity after DOI is 0.876 of before over all trials, 0.80 with the mouse still in both, 0.82 matched on running and pupil. Each neuron keeps its ordering of images (0.86) and its field. The tuning's gain is 0.66. The neurons fluctuate together more (0.028 to 0.052). Which of 100 images: 89% before DOI, 57% after for a reader calibrated before, 66% with each neuron recalibrated on its own recording.
- **The knob's pictures.** The amplitude swap leaves 48% of DOI+=1's change and 46 to 49% of four other kinds of change: DOI's change is inside a wide class, and its own part is where it sits. The best linear algorithm on the image gives 47% of the change's energy and by eye does not draw the effect.
- **Mine, not confirmed by him.** The names (the hallucination picture, the plane's picture and the whole-state picture, the antidote picture, the frame multiplier, open loop and closed loop) and the theory's formulation.
- **The theory, 2026-12-25 (mine, not confirmed by him): same fields, new levels, old reader.** Each neuron answers to what it answered to before (his sentence of 12-24: *"It's that the correlations that lead to the receptive field or MEI are preserved in the shift"*); how strongly it answers changes, by a gain and a constant of its own (I call the model the equalizer); a reader calibrated before DOI reads the re-leveled activity as a different picture. The opposite divides the levels out: in the stimulus (the antidote picture, not yet made), in the picture (amplitude matching, my new name for the swap), in the reader (each neuron on its own mean and spread, which needs no knowledge of DOI).
- **New on 12-25, from the recordings.** The fall is at the injection: the tuning's amplitude times 0.74 [0.69, 0.79] from the late half before DOI to the early half after, against 1.13 and 0.885 over the two steps with no injection between. The recording before DOI is not steady: its halves' tunings correlate 0.71, less than across the injection (0.79). Neurons differ in how strongly they answer (+0.32 in amplitude, highest fifth less lowest, sorted on own gain) and hardly in what they answer to (+0.05 in the tunings' correlation).
- **New on 12-25, about the pictures.** A random change of the neurons' activity peaks at the same 5.5 pixels as DOI+=1 and DOI+=2, so by my reading the texture's scale is the reader's and what is DOI's own is the coarse part; the check was made at the same untrained reference, and the painter's session's opposite prediction stands beside mine until the whole-state run. The image given DOI+=1's amplitudes has cosine 0.65 with the effect and by eye does not draw it: the object stays whole.
- **Six of the eleven expectations written first did not hold as written.** They are listed in research note 12's entry 16 and in the theory report's Appendix C.

### What the literature says to look for

According to PubMed; I read each abstract there on 2026-12-22. Only the first is also written into code, at the head of [doi_twin_read.py](../../../src/analyses/doi-conditional-effects/doi_twin_read.py):

- [Michaiel, Parker & Niell 2019](https://doi.org/10.1016/j.celrep.2019.02.104): the one study of DOI in mouse V1.
- Form constants from a cortex gone unstable: [Ermentrout & Cowan 1979](https://doi.org/10.1007/BF00336965), [Bressloff et al. 2002](https://doi.org/10.1162/089976602317250861), [Billock & Tsou 2007](https://doi.org/10.1073/pnas.0610813104). A fixed lattice over the picture: mostly not what ours show.
- [Bredenberg et al. 2026](https://doi.org/10.7554/eLife.105968): fine detail first. Ours: the direction, small.
- People: [Kometer & Vollenweider 2018](https://doi.org/10.1007/7854_2016_461) (a review), [Swanson 2024](https://doi.org/10.1167/jov.24.12.5) (psilocybin, stronger perceived surround suppression, six people), [Aqil 2025](https://doi.org/10.1038/s41467-025-65150-y), [Vejmola 2025](https://doi.org/10.1016/j.bpsgos.2025.100524), [Pais 2024](https://doi.org/10.1016/j.neuroimage.2024.120718), [Carter 2004](https://doi.org/10.1097/00001756-200408260-00023).
- What does not exist: a human study of DOI and vision; a theory for a cortex without orientation columns or for a viewed natural image; anyone picturing such a state with metamers or MEIs.
- Not verified, so not cited anywhere: the numbers read from Michaiel's figures by a reader I sent; Suzuki 2017 and 2024; two papers on gratings shown to a twin.

### What I got wrong today

- Made the grey screen's metamer when he had asked for the fine-texture figure.
- Ran drawings and box commands in the foreground while he was writing.
- The warp figure: a generic image measure, *"Not interesting"*.
- A sheet of candidates for the ten examples, stopped by him. Not to be restarted without his word.

### Open

1. His reaction to pages 10 to 13, and his four slides.
2. **The kinds, settled with him** before anything is asked of the shuffled twin. The table above has been made; he has not yet read it as kinds. Reading the shuffled twin needs `doi_pipeline_twin.py` to take a twin's name. His to rule: the knobs still tell the recordings apart in a shuffle; one shuffle or several.
3. **Ten examples of the hallucination evolving** in the report: only the lattice's page exists (`doi-pipeline-fine-67637-116058-108015-and-11.npz` holds the fine paths).
4. **The scatterplot of the most specific quantity** is not in the report.
5. Pages drawn before the names were settled say "DOI 0" and "DOI+ at DOI 1". Each is redrawn under a new name before it is read or linked.
6. A page of the papers' own figures beside ours has only been given as links.
7. "Impressed metamers", his tentative term, is not yet used anywhere.
8. **Steps.** He asked *"Maybe the metamer needs less steps"*. I kept 1,000 with the relative print, because every number was measured at 1,000, and showed him the step pages. He has not ruled.
9. **The whole-state run** (`doi_whole_state.py pictures` and `predictions`, each through the essential twin and the control, about 30 minutes on the card; with it the parked `doi_invariants.py recorded`): waits for his yes. Nothing was launched. On 2026-12-24 night the box's name did not resolve from this machine, and on 2026-12-25 it still does not (Tailscale answers "NoState" here: it is not running or not signed in on this machine), so the box's main is behind GitHub's (db2c3fd06, the theory report's commit). Before the run: Tailscale up here, then `sync`.
10. **His answers to my say-backs, none confirmed:** whether DOI+=0 means "this image before DOI" (the pages say so) or "DOI off with the population's state held where DOI left it" (what the recipe computes); whether the whole-state picture is the version he named on 12-16; the names; whether the canonical whole-state and antidote pictures should be pairs with both trials still.
11. Longer, at his word: a twin given the eye's place; the second mouse; a pair of sessions with a vehicle injection; traces at the frame rate.
