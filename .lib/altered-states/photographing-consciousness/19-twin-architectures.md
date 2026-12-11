# Twin architectures

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

> *"We need to explore different twins (they are our microscope). I am not convinced we have our architecture yet"*

> *"Yes technically, though this method is spread out over how we build the twins, integrate DOI in one or two, how we generate metamers, and everything around that. The architecture of the twin, normalization of data etc... That all works togetehr"*

The same day, asked to pick one reader: *"Haha you don't get this project if you think you can narrow that. We explore everything!! That's why we have a book with many many ideas. I told you we are building a microscope. You asked me: oh which version is complete? ITS NOT!!"*

And on 2026-09-27, when the first 2x twins drew squares ([Sprint 17](../projection/17-sprint-17--the-twins-on-a-graphics-card.md)): *"The MEI are, in some sense, a test of the twin and it failed. The twins should produce higher resolutions of the same thing."*

My reading: the twin is the developer of every photograph ([chapter 1](01-the-microscope.md)), and its architecture sets four things:

- the core: which image features exist;
- the readout: how each cell reads them;
- the inputs: what enters beside the image, DOI and the animal's pupil, running and gaze;
- the ensemble: how much of one network's chance rides on each picture.

Each is a set of variants to build and score on the whole chain's photographs, **none chosen in advance**.

## Where it stands

**Status:** idea

Every photograph so far comes from **one architecture**: the Lurz/Sensorium core at our 45 px reach, the full Gaussian readout, the image and his DOI neuron as the only inputs, five seeds averaged.

Several forms of how DOI enters are trained: the ten twins of the design on the data as stored, and on the floor-subtracted data his DOI neuron, the twin without DOI and the pair (one twin a recording). One of them is the microscope in use. It has no MEIs yet, and on its lens (no map) there is no twin without DOI. No other core, readout or ensemble has been trained on these data, nothing here is scored, and nothing runs before his word.

## The account

### The twin in use

`MODEL_CONFIG` and `TRAIN_CONFIG` in [train.py](../../../src/pipelines/digital_twin/twin/train.py), trained by the analysis's [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py):

```
core       4 layers, 64 channels, depth-separable after the first
           input kernel 9, hidden kernels 13 (Sensorium's are 7; changed at his word, 2026-10-08)
           reach 9 + 3 x 12 = 45 px, where Sensorium's is 27
readout    full Gaussian, one free position a cell, reading the last layer only (stack -1)
inputs     the 36 x 64 image and his DOI neuron, 0 before DOI and 1 after
           no pupil, no running, no eye-position shifter
training   the lab's trainer: Adam, Poisson loss, early stop on validation correlation
ensemble   five seeds, their predictions averaged (the mei package's EnsembleModel)
```

Exact, from the code: the unpadded first layer leaves a 28 x 56 map, and each cell's prediction is an affine function of the 64 features at one point of it, through ELU + 1 (Lurz 2021's readout, c + 7 parameters a cell, c the 64 features). So whatever a cell responds to around that point has to live inside those features' 45 px reach.

On the floor-subtracted data with no map, at FEV 0.15 (1,074 cells), its five seeds score 0.373 to 0.378 in validation, after 51 to 73 epochs at 1.9 to 2.7 minutes a seed on David's box ([its record](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/twin-cuda-no-map-floor/ensemble.json)).

It is not the twin the metamer recipe was published with. Cobos et al. 2022 inverted a three-layer network built after Walker 2019, fed running, pupil size and pupil position beside the image ([its methods](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/04-methods.md); [synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md), *Our twin is not Cobos's*).

### Scored alike

Parity first: his rule for the pair, 2026-09-27, *"Obviously pre and post twins need to be identical."*, carried to every variant (ours):

- the same 1,074 cells, the same floor-subtracted trials, the same lens: no map ([chapter 5](05-the-lens-settings-the-sweep.md));
- his DOI neuron in every one-twin variant that takes DOI, read at DOI-, the literal before DOI;
- the same recipe: Cobos's, 1 px blur, one metamer a single test trial ([instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py)); the recipe's own variants are [chapter 18](18-the-algorithm.md)'s;
- the same crop for the texture statistics: the window of the twin in use, kept for every variant. [features.py](../../../src/analyses/digital-discriminant-twin/features.py) builds the window from the readout's positions, and a factorized readout has no single position.

Then each architecture across the lens settings, one map or none and the FEV cuts: by his words above, the twin and the normalization go together.

The scorecard (chapter 17) has rows of the data and rows of the twin. FEV, the lab's oracle and split-half reliability belong to the recorded responses: on the same cells every architecture shares them. The twin's rows:

- validation and FEVE, comparable across architectures only on one lens;
- identification of each single trial's image among the 100, before DOI and after ([chapter 8](08-holding-the-image.md));
- Portilla & Simoncelli's statistics read by the report's LDA in bits, held out, each image taken out, time alone beside it ([chapter 7](07-what-the-distortion-is.md));
- the reinvoke, the recipe's check;
- his eye, on single-trial metamers and on MEIs. The MEIs come first, beside Walker's, Lurz's and the pair's MEIs of the same cells. Doug, 2026-09-27: *"Now you know that you can use MEI artifacts as a way of validating the twins. That is a good result."*

### The core

| variant | grounding | code |
|---|---|---|
| reach 45 px (in use) | ours, at his word, 2026-10-08 | `MODEL_CONFIG` |
| reach 27 px | Sensorium's hidden kernel 7; those twins and MEIs are at git tag `reach-27px` | `hidden_kern=7` |
| a wider reach | ours, unpublished | `hidden_kern` |
| 3 layers, 32 channels, kernels 15 and 7, every layer read (reach 27 px) | Walker 2019's core, which Cobos 2022 builds on and Ding 2026 used again | `Stacked2dCore` |
| every layer to the readout | Walker 2019 reads all its layers; Sensorium reads the last | `stack=None` |
| dense convolutions | Lurz 2021 chose depth-separable ones by an architecture search | `depth_separable=False` |
| the 72 x 128 frame | the 2x twins of September 2026, archived | git tag `archive/2x-twins` |
| a linear core, the known end | Walker 2019's matched control, every core nonlinearity removed | `linear=True` |
| squeeze-and-excitation, rotation-equivariant, self-attention | installed; their papers are not in the library | `SE2dCore`, `RotationEquivariant2dCore`, `attention_conv=True` |

The code is `sensorium.models.stacked_core_full_gauss_readout` and `neuralpredictors.layers.cores` in the root `.venv`, reached through `train.build`.

The reach was set by MEIs. At 27 px, 33977's CaImAn MEIs filled a hard-edged square the size of the reach, the network's receptive field and not the cell's. Doug, 2026-10-08: *"it is a perfect square ... it is an artifact. Let's change the parameter for both datasets and see what we get"*. [The Ledger](../the-ledger/01-the-register.md) keeps two measurements open: validation at 45 px against 27 px, seed for seed, and each cell's share of its sensitivity on the reach's outer ring.

The frame bounds the photograph exactly: nothing finer than the twin's pixel can appear ([chapter 1](01-the-microscope.md)).

- The 2x twins were made for the cells: their receptive-field power stays at 1.5 times the shuffled floor out to 0.55 cycles per degree, past the delivered frame's Nyquist of 0.265 ([the archive](../../../src/pipelines/.archive/2x-twins/.cover.md)).
- Of whether the 2x twin learned the finer frequencies, 2026-09-27: *"It doesn't seem to, but keeping that low made it possible."*
- He set the pipelines back to one frame on 2026-09-28: *"We don't want pipelines to have settings."* A 2x twin of this chapter would live in the analysis, as every twin of this book does, at his word. The 2x frames are on disk here (`library/data/.shared/imagenet_v2_gray-2x`).

### The readout

| variant | grounding | code |
|---|---|---|
| full Gaussian, free position (in use) | Lurz 2021 | `FullGaussian2d` |
| Gaussian, its position predicted from the cell's place on cortex | Lurz 2021's retinotopy network | `grid_mean_predictor` |
| factorized: a spatial mask times feature weights | Klindt 2017, as Lurz 2021 compared it | `FullFactorized2d` |
| multi-scale point readout | Sinz 2018; Walker 2019; six scales in Ding 2026 | `PointPyramid2d` |
| attention readout | installed; its paper is not in the library | `AttentionReadout` |

The readouts are in `neuralpredictors.layers.readouts`. `nnvision.models.models` has builders that join them to a core (`se_core_spatialXfeature_readout`, `se_core_point_readout`), each checked on a toy batch here first, seconds.

Lurz's comparison, on 4,597 matched neurons and 17,596 images: fraction oracle 0.886 ± 0.005 with the Gaussian readout, 0.826 ± 0.005 with the factorized one ([results](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/05-results.md)). Which of them draws the finer single-trial metamer is not asked there.

The position from cortex needs each cell's place on cortex, which the image scans do not ship (train.py). An earlier pipeline used it and went back to a free position ([comparison.md](../../../src/analyses/most-exciting-image/comparison.md)).

Walker's core with the multi-scale point readout, image only, is the nearest to Cobos's twin that the paper's description lets us build (my reading).

### Behaviour and gaze

| variant | grounding |
|---|---|
| pupil size, its change and running, as constant input planes | Franke 2022 and Sensorium (not in the library); the pipeline's behaviour arm |
| an eye-position shifter, moving every cell's readout position | Sinz 2018; Walker 2019 |
| a modulator: a gain for each cell, from behaviour | Sinz 2018; Walker 2019 |

The code: `static_loaders(include_behavior=True, include_eye_position=True)` with `AddBehaviorAsChannels`, the builder's `shifter=True`, and `neuralpredictors.layers.modulators.mlp.MLPModulator`.

Sinz 2018, on three scans: with the shifter and modulator off, 35.7%, 56.3% and 44.5% of the oracle; on, 50.4%, 68.3% and 57.7% ([results](../../papers/tolias--sinz~~stimulus-domain-transfer-in-recurrent-models-on-video-2018/05-results.md)). With them on a model can pass the oracle, so the published fraction of the oracle freezes them at their training mean (Walker 2019).

Our history ([research notes 10](../research-notes/10-the-digital-discriminant-twin.md), the entries of 2026-12-05): 33328's behaviour twins blurred their MEIs after DOI and flipped the visual field sign of the MEI centres from +1 to −1 ([comparison.md](../../../src/analyses/most-exciting-image/comparison.md), F9). The recorded causes: the shifter trained without regularisation, and a bug that held each twin at its own behaviour state. Every twin since takes the image alone.

Two things come before it returns:

- 33977's behaviour data. Doug, 2026-10-07: *"Erin said the behavorial data for 33977 was messed up and she tried to recover it. It's not clear how successful she was."* ([ensemble-recurrence](../../../src/analyses/ensemble-recurrence/.cover.md)).
- His rule that behaviour under the drug is a result, never a rival to the drug (2026-09-17; [The Exploration Report](../the-exploration-report/01-how-to-write-one.md)). A behaviour input can take up part of what DOI does, and the state a behaviour twin is held at when it reads becomes part of the literal (my reading). That state is his to set.

### The ensemble

| variant | grounding |
|---|---|
| five seeds, predictions averaged (in use) | the pipeline, `EnsembleModel` |
| each seed alone, the known end | Ding 2026 made VEIs from one model of its four, as a check |
| more seeds | ours |
| one ensemble of different cores | ours, unpublished |

Walker 2019 optimises on four networks at once because it "helps to reduce high frequency noise that can vary significantly with the starting image and can obscure the generated image" ([methods](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/04-methods.md)). Ding 2026 averages four models for every image it makes. Each seed alone needs no training: the five are kept.

### A pretrained core

The foundation model of Wang et al. 2025 is not in the library. What the library says of it:

- Ding et al. 2024 predicted the MICrONS neurons with a deep recurrent twin, a convolutional vision transformer with LSTM layers trained on natural movies, each neuron read by a position and a set of feature weights ([methods](../../papers/tolias--ding~~functional-connectomics-reveals-wiring-rule-2024/04-methods.md)).
- Ding et al. 2026 names that dynamic twin as built on Wang et al.'s foundation model, a CvT-LSTM. For static images it trained a CNN on the dynamic twin's predictions. In three mice that saw both, that CNN's MEIs and VEIs were "highly similar" to those of a CNN fit to the mice's own image responses ([figure 6](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/06-fig6-microns-invariance-hierarchy.md)).

Other pretrained cores:

- The static precedent, in the library. Lurz 2021 froze a core trained on many scans and animals and fitted only new readouts on a new animal: about 12% above training on that animal directly, 33% above an ImageNet VGG16 core, the same performance from 40% of the data. Images mattered more than neurons, and their count had not saturated at 17,500 ([results](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/05-results.md)). Our twin trains on 4,873 images before DOI and 4,768 after. In Lurz's Figure 4 the transferred cores beat direct training at a few thousand images, and the conditions met only at the full set ([figures 4 and 5](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/13-fig4-5-generalization.md)); that ours is that small case is my reading.
- A task-trained core: VGG16, as Lurz compared it, or AlexNet's third layer, Bashivan 2019's model of monkey V4, about 89% of the explainable variance on held-out images ([methods](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/04-methods.md)). Installed: `neuralpredictors.layers.cores.TransferLearningCore`. The trained weights are not in the repository.
- A core from our own animals before DOI (mine): Lurz's training across scans, on the Suite2P image recordings before DOI in the repository (33977's and 34452's; 33328 has only CaImAn, and new work is Suite2P only), with readouts fitted to 33977's cells. The literal, learned from more than one mouse. His word on using 34452 for it.

In a frozen core his DOI neuron has no trained kernel: one would have to be added and trained, or DOI enters only through refitted readouts (below).

### How DOI enters: one twin or two

| variant | where it stands | grounding |
|---|---|---|
| his DOI neuron, one input plane at 0 or 1 (in use) | trained: stored and floor data | the behaviour planes' form, Franke 2022 |
| DOI as a colour: the image times −1 before DOI and +1 after, beside his neuron | trained: stored data | Franke 2022's colour channels |
| either, its DOI values shuffled across trials | trained: stored data; the floor one stopped in its first seed | Franke 2022's shuffled control |
| no DOI input | trained: stored data, and floor data on one map | his idea, 2026-12-09 |
| two twins, one a recording (the pair) | trained: stored and floor data, each recording on its own map | Franke 2022's drug arms, separate models |
| one twin of the recording before DOI only, no map | not built; in chapter 10's plan | the literal, never shown an after-DOI trial |
| freeze and refit: a core frozen, readouts fitted after DOI | never run; in chapter 10's plan | Lurz 2021's transfer |
| warm start: the after-DOI twin started from the before-DOI one | not on these data | ours; The Build keeps it only as a check |
| stitching: the before-DOI core under the after-DOI readouts | not built | my note of 2026-11-06; its sources are not in the library |

Franke 2022 is not in the library. Its forms reach this table through research notes 10 (a first pass of 2026-12-05) and the code that implements them (`AddBehaviorAsChannels`). The warm start is in [The Build, chapter 12](../../../src/.lib/the-build/12-how-we-make-a-publication-grade-twin.md): an effect seen only when warm-started is suspect. Stitching is in my note [*Objectifying a representation*](../../theory/subjective-identity/objectifying-a-representation.md), section 3.

His words that bound this family:

- *"But we believe that there should be something that generalizes. How do we model this?"* (2026-12-05): why DOI is an input.
- *"I like the idea of having many versions to compare"* (2026-12-06).
- *"I don't accept any limiting model at all"* (2026-12-06), of DOI on each cell's own gain. That form, a gain and offset for each cell after the readout (the modulator's form in Sinz 2018 and Walker 2019), is out at his word.
- *"Read about color"* (2026-12-06), his answer on DOI at every layer's gain and offset. The reading found colour enters a twin once, at the input, so that form was set aside; it is his to bring back.
- *"Maybe we don't want to label DOI. Let it generalize on its own and see what happens"* (2026-12-09): the twin without DOI.

The reader, by his words. Which twin develops the photograph is [chapter 10](10-the-reader.md)'s question; here each form is an architecture to score.

- *"But without the comparison to non-DOI, if a hallucination is lossless, it can be removed by the model"* (2026-12-08). The literal before DOI reads every photograph: a one-twin form held at DOI-, or a twin never shown an after-DOI trial.
- *"can you please not use this control"* (2026-12-10), of the DOI+ reader. An after-DOI twin reads, as the DOI+ reader does, in a state that learned DOI (my reading). Its identification of the after-DOI trials is chapter 10's; on any page it waits on his ruling.
- The twin without DOI was shown the after-DOI trials as images, so as a reader it is not the literal (my reading). Beside the twins told DOI it measures what the input adds, Franke 2022's comparison.

Freeze and refit has two uses:

1. As a model of DOI, it lets DOI change only each cell's readout: a limit on how DOI acts. By his ruling of 2026-12-06 it waits on his word.
2. As a test, it is the eighth test of the plan of 2026-12-05 ([research notes 10](../research-notes/10-the-digital-discriminant-twin.md)): the core trained on four fifths of the cells, the other fifth's readouts fitted on trials before DOI only, their trials after DOI predicted with his neuron at 1 against 0, five folds. It measures what he chose the input for, that DOI's effect carries to cells the twin never saw after DOI. Never run. Whether its prediction at DOI 1 counts as the DOI+ control is already asked of him in chapter 10.

`nnvision`'s `simple_core_transfer` freezes a core and refits readouts, but it reads the lab's database; the same steps on our own checkpoints are a few lines of glue.

His twin with a sense of time takes the same kind of input as his DOI neuron; it stays in [chapter 15](15-time-and-doi.md).

### Where it runs, and its size

- On David's box, by the run protocol, at his word. Every twin lives in the analysis, `src/analyses/digital-discriminant-twin/`, which imports the pipelines and never edits them. Nothing runs on the lab's computers. The box's state is checked when a run launches.
- Here: only pages drawn from kept metamers, and toy batches of seconds.
- One variant at the size of the twin in use, from the runs of 2026-12-09 and 2026-12-10:

```
train five seeds                                  about 12 minutes   (1.9 to 2.7 a seed)
single-trial metamers, 992 + 971 at DOI-          about 24 minutes   (12.2 and 12.0, run-20261210-0004)
statistics, LDA, identification                   a few minutes
one variant                                       about 40 minutes
```

- Larger cores, the 2x frame and pretrained cores cost more: the first seed of each is timed before the rest.
- The first batch in Next is about 11 hours of the box, the eighth test about one more.

### Sources

Read for this chapter in the library, at least the abstract and the methods:

- Lurz et al. 2021: abstract, methods, results, discussion, commentary, figures 2 to 6.
- Sinz et al. 2018: abstract, methods, results, discussion.
- Walker et al. 2019: abstract, methods, results, figure 2.
- Cobos et al. 2022: abstract, methods, the encoding-model chapter.
- Ding et al. 2026: abstract, figures 1, 3 and 6; in [its PDF](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026.pdf) the model's methods, the synthesis conditions, and Extended Data figures 4 and 5.
- Ding et al. 2024: abstract; methods, the twin.
- Bashivan et al. 2019: abstract, methods.
- Michaiel et al. 2019: summary, methods.

Read in the installed packages: `sensorium.models.stacked_core_full_gauss_readout`; the arguments and docstrings of `neuralpredictors`' cores, readouts, shifters and modulators; the names of `nnvision`'s model builders and `simple_core_transfer`.

Our own records: research notes 10; train.py; The Build, chapter 12; the Ledger; synthesis-recipe.md; the 2x archive; [the MEI replication](../../../src/analyses/most-exciting-image-replication/analysis/.cover.md); comparison.md, F9; my note *Objectifying a representation*, section 3.

Only named here, not read: every paper under To fetch; FiLM (Perez et al. 2018) and conditional batch normalization (de Vries et al. 2017), as research notes 10 name them; model stitching (Lenc & Vedaldi 2015; Bansal, Nakkiran & Barak 2021), as my note names it.

### To fetch, at Doug's word

- Wang, Fahey et al. 2025, "Foundation model of neural activity predicts response to new stimulus types", Nature 640:470–477, with its code and trained weights (`cajal/fnn`, as our notes name it). Not in the library, unread.
- Willeke et al. 2022, "The Sensorium competition on predicting large-scale mouse primary visual cortex activity", arXiv 2206.08666, as Ding 2026 cites it: the config our core comes from. Not in the library, unread.
- Franke et al. 2022, "State-dependent pupil dilation rapidly shifts visual feature selectivity", Nature: behaviour planes, colour channels, drug arms as separate models, the shuffled control. Not in the library, unread.
- Klindt et al. 2017, "Neural system identification for large populations separating 'what' and 'where'", NeurIPS: the factorized readout. Not in the library, unread.
- Ecker et al. 2019, "A rotation-equivariant convolutional neural network model of primary visual cortex", ICLR: the installed rotation-equivariant core. Not in the library, unread.
- Li et al. 2023, "V1T: large-scale mouse V1 response prediction using a Vision Transformer", arXiv 2302.03023: a transformer core. Not in the library, unread.
- Pierzchlewicz et al. 2023, "Energy guided diffusion for generating neurally exciting images", NeurIPS: its check of an image on a model it was not made on, as synthesis-recipe.md records it. Not in the library, unread.
- The papers behind the installed squeeze-and-excitation core and attention readout: not yet identified.

## Potential, and what could break it

### What it could add

- **Another twin.** Doing Science names three checks before a separation is a result: each heavy feature alone, the ends by eye, another twin ([chapter 7](07-what-the-distortion-is.md)). The 1.09 bits a trial, read as longer, more regular strokes, come from one twin. Each variant here is that other twin.
- The resolution of a single trial's photograph (my reading). The distortion lives in fine structure: how far edges extend, regularity, corners, at the fine scale ([chapter 7](07-what-the-distortion-is.md)). The frame bounds it exactly; the layers the readout sees, the reach and the ensemble each shape how fine a structure one trial's metamer can draw.
- What DOI is known to change. Michaiel et al. 2019 (DOI 10 mg/kg, awake mouse V1, two-photon size tuning in layer 2/3): the driving and suppressive strengths and the suppression index fall (p ≤ 0.034), while tuning and receptive fields are failed rejections ([the book](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md)). A change in a cell's surround reaches a twin only through its features' reach and what its readout pools, so the reach and readout variants are where it could show (my reading).
- Where DOI acts. Scored side by side, the forms of DOI entry say whether the photograph needs DOI to shift features (his neuron), reshape them (the colour), or only reread them (refitted readouts).
- A steadier literal (my reading). A core learned from more images or more mice may carry less of one network's chance into each metamer, so a departure after DOI stands against less noise. Lurz's transfer result is evidence of that kind, without a drug.

### What could break it

The confounds every variant inherits:

- DOI and time are confounded by design: one image recording on each side of the injection, started 3 hours 8 minutes apart ([chapter 15](15-time-and-doi.md)). No architecture separates them.
- The microscope's light and the lab's rescale of each recording act on its levels ([chapter 2](02-cleaning-the-lens-the-floor.md)). With no map each cell keeps one scale over both recordings, so a level change reaches the targets. A twin told DOI can take it into its DOI input; a reader held at DOI-, or trained before DOI only, draws it as content. So the forms of DOI entry differ in how much of the instrument's level they draw (my reading).
- Telling the twin DOI raises its validation on one map, most on the data as stored (Results), which research notes 10 read as the fall of every cell's responses after DOI.
- Gain. DOI lowers V1's response gain (Michaiel 2019). An MEI cannot show a gain change: it is unchanged by any increasing change of a cell's response (exact; research notes 10). Of the MEIs at DOI 0 and 1, Doug, 2026-12-08: *"Good the MEI is exactly as predicted. We expected them to be the same"*. With his neuron, DOI enters as one learned offset on each first-layer feature (exact, from the code), so that sameness is partly the architecture's answer.

The instrument's own ways to fail:

- A better fit is not a finer photograph. In the sweep, validation rose with the FEV cut while the metamers before DOI blurred ([chapter 5](05-the-lens-settings-the-sweep.md)).
- Each architecture has its own invariances, and a metamer draws them. Ding et al. 2026, 97 neurons from eight mice: VEIs made with another architecture (Willeke 2022's, the Sensorium one ours comes from) stayed specific to their neurons, but how varied each neuron's VEIs were did not carry over, r 0.18 and 0.08 for its two seeds, against 0.43 and 0.54 for single models of the original four (Extended Data Fig. 4c). So a distortion seen through one twin's invariances may not appear through another's: the reason another twin is the check.
- Out of domain. A metamer is an image no twin was trained on. Sinz 2018: transfer between stimulus domains is asymmetric, and a readout good for both domains can be unreachable from one.
- The after-DOI responses are less reliable: the lab's oracle 0.460 before DOI and 0.428 after, on the 931 matched cells as stored, each image cut to equal repeats (research notes 10). So the pair's after-DOI twin fits worse (Results), and a difference between the two twins mixes DOI's change with that.
- A pretrained core learned other mice and other stimuli: in Lurz 2021 the ImageNet VGG16 core is 33% below the transferred data-driven one.
- A broken readout can look like DOI: 33328's behaviour twins flipped their MEI centres' visual field sign after DOI (F9).

### The known ends and controls

| guard | against |
|---|---|
| each seed alone | the ensemble's own smoothing |
| his neuron with DOI shuffled across trials | an input that carries nothing of DOI |
| the twin without DOI | what the input adds on this lens |
| the scrambled check, each trial's values shuffled across the cells ([chapter 6](06-the-shutter-single-trial-metamers.md)) | a twin that draws an image from no pattern |
| time alone, the halves of the recording before DOI ([chapter 15](15-time-and-doi.md)) | an hour's drift |
| the linear core | structure that needs no nonlinearity |
| the test chart, planted patterns ([chapter 11](11-the-test-chart.md)) | a twin too lossy to photograph a cause we set |
| MEI centres against each cell's place, at DOI 0 and 1 (F9's check; it needs the cells' places, as the cortex readout does) | a readout that scrambles where cells look |
| the reinvoke on a twin that did not make the metamer (ours, after Pierzchlewicz et al. 2023 as synthesis-recipe.md records it) | a metamer that fits only its own twin; a number on the activity |

## Results

None yet for this plan: no variant in it is scored.

What exists, from twins trained before this chapter. How DOI enters, validation (each cell's r over the validation trials of both recordings, averaged over the cells), five seeds each:

```
floor-subtracted, 1,074 cells                    one map           no map
  his DOI neuron, 0 and 1                        0.291 - 0.296     0.373 - 0.378   (in use)
  his DOI neuron, -1 and +1                      0.292 - 0.296
  no DOI input                                   0.275 - 0.280
  the pair, each recording on its own map        before DOI 0.278 - 0.280; after 0.253 - 0.263

as stored, 931 cells (2026-12-09)                one map           each recording's own map
  his DOI neuron, or DOI as a colour             0.432 - 0.438     0.265 - 0.275   (all five twins)
  no DOI input, or DOI shuffled                  0.240 - 0.252
```

The columns are different rulers ([chapter 5](05-the-lens-settings-the-sweep.md)). Records: each twin's `ensemble.json` under the analysis's `artifacts/33977-suite2p-floor/` and `artifacts/33977-suite2p/`, the floor pair's under `artifacts/33977-suite2p-floor/pipelines/digital_twin/`; research notes 10, the entry of 2026-12-09 on the ten twins.

Earlier changes of architecture, on other data:

- The reach, 2026-10-08, on the CaImAn data of both mice: at 27 px the MEIs carried a square the size of the reach, and 45 px was set to remove it. The first 45-px seed, 33328 before DOI, scored 0.316 in validation against 0.309 to 0.321 for its 27-px seeds ([the Ledger](../the-ledger/01-the-register.md)).
- The first layer as differences of Gaussians (plenoptic's `CenterSurround`) in place of 64 free 9 x 9 kernels, 2026-08-29, on 33328's twin before DOI (456 of its 749 cells past FEV 0.15): FEVE 0.3527 against 0.4831, five seeds each. On the same core and data, training without the readout's sampled position: 0.3709 against 0.4414 ([the replication](../../../src/analyses/most-exciting-image-replication/analysis/.cover.md)).
- The 72 x 128 frame, 2026-09-26 to 09-28, on the CaImAn data: on 33977 "the MEIs are large smooth blobs" (the archive's words); archived ([its cover](../../../src/pipelines/.archive/2x-twins/.cover.md)).
- The behaviour arm on 33328, its twins with a free position: after DOI the MEI centres' visual field sign flipped from +1 to −1 and their azimuth R fell from 0.85 to 0.64, where the image-only twins kept +1 (0.90 to 0.86), 71 cells ([comparison.md](../../../src/analyses/most-exciting-image/comparison.md), F9).

## What it rules out, and what it does not

Nothing yet: no variant is scored.

Once scored, it can rule out:

- that the distortion after DOI belongs to one architecture, for each variant it appears in;
- that a part of the twin leaves the single-trial photograph unchanged, part by part: the reach, the layers read, the readout, the frame, the ensemble, the form of DOI entry;
- that the DOI input is needed for the photograph, if the twin trained before DOI only draws the same.

It cannot:

- tell DOI from time, on any architecture;
- reach past 33977 and the floor-subtracted data (a second dataset is [chapter 14](14-replication.md)'s);
- make one architecture the microscope: every variant keeps its row on the scorecard.

The earlier results, on their own data, rule out the behaviour arm as first built (an unregularised shifter, the held-state bug), not one built correctly; and differences of Gaussians as a costless swap for the lab's first-layer kernels.

## Next

1. At his word, the first batch on David's box, each at the lens in use and scored alike, about 40 minutes a variant:
   1. the twin in use's own MEIs at DOI 0 and 1, which it does not have (`preview.py` without `--no-meis`; step 3 of chapter 10's plan, built once for both), looked at beside Walker's, Lurz's and the pair's;
   2. at no map: the twin without DOI; his neuron with DOI shuffled; DOI as a colour; a twin trained before DOI only (one switch in the analysis, marked as glue; chapter 10 trains it with its after-DOI partner);
   3. cores: reach 27 px; every layer to the readout; Walker's core; dense convolutions; the linear core;
   4. readouts: factorized; multi-scale point; Walker's core with it, image only;
   5. ensembles: each of the five kept seeds alone (metamers only); ten seeds.
2. The eighth test, freeze and refit as a test, five folds: chapter 10's step 5, scored here too.
3. Each behind its own word: the 72 x 128 frame; a core from our own animals before DOI; behaviour and gaze; the task-trained and foundation cores once fetched; the installed cores once their papers are here.
4. For every variant: its pages beside the twin in use's, his eye first; its row on the scorecard (chapter 17); chapter 7's reading repeated on it.

Questions for him:

- Shall I train the first batch of twins on David's box?
- May we bring Wang et al. 2025's foundation model, its code and its weights, into the repository?
- Should a twin in which DOI changes only each cell's readout be one of the twins we score?

For Erin, in the one consolidated message: which of 33977's pupil and running recordings were recovered, and whether the image scans include each cell's place on cortex.
