# Cleaning the lens: the floor

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-09, the asks that started it: *"What do you think we can do WITH the data we have to fix the image-evoked data"*; *"I bet this is seriously ruining our metamers"*.

His reason for retraining the twins on the corrected data, the same day: *"The idea is that there will be less pressure on the twin to generalize because values are more stable over time. And there's more neurons."*

My reading: every stored event stands on a floor, about a fifth of the neuron's resting fluorescence, left there because the lab's processing skipped Suite2P's baseline step, and the floor slides down with the microscope's light all day. Taking it off removes that slide from what the twin has to explain, before anything is read about DOI.

## Where it stands

**Status:** implemented, confirmed

The floor-subtracted dataset, `33977-suite2p-floor`, is built and housed in the analysis; src/pipelines are untouched, at Doug's word. On it FEV, the lab's oracle and every twin's validation rose, and 1,074 cells clear the pair's cut where 931 did. Doug looked at the three examples: *"I looked at the comparisons and everything looks better"* (2026-12-09).

The twins of the sweep (2026-12-09) and of the single-trial metamers (2026-12-10) are trained on it.

Open is the floor itself. Here it is estimated from each cell's responses; the exact floor needs each cell's fluorescence from the lab database, the stored traces that [chapter 3](03-the-literatures-correction.md)'s job would read at his approval.

The floor is now one correction among several. The literature's correction ([chapter 3](03-the-literatures-correction.md)) and his flat envelope ([chapter 4](04-one-correction-a-model-of-the-data.md)) are to be scored beside it, on chapter 17's standard figure (Next).

## The account

All of it on 2026-12-09, in the order it happened; every quote of Doug's in this section is from that day. The code is in [the digital discriminant twin's analysis](../../../src/analyses/digital-discriminant-twin/.cover.md). My notes of the day are [Research Notes, chapter 10](../../../library/.lib/research-notes/10-the-digital-discriminant-twin.md): the entries The light, corrected and The floor, and Where it stands.

### The light, first

- Doug asked whether the activity is *"a faithful representation of the change in activity relative to pre DOI and not a calcium artifact"*.
- The microscope's light falls all day: ×0.82 from the image recording before DOI to the one after (each field's mean intensity above the detector's zero, the lab's `meso.Quality.MeanIntensity`).
- [`light_ruler.py`](../../../src/analyses/digital-discriminant-twin/light_ruler.py) divides each event by its field's light at its trial: Suite2P's FAQ's division by F0, the field's light standing in for each neuron's F0, which was not stored. A power fitted on the light (0.59) was withdrawn the same day as an invented step.

### The lab's chain, read

I read the lab's processing on its server, read only.

- Each cell's stored trace is Suite2P's F - 0.7 Fneu. It is made from each field's movie after the lab rescaled it to uint16 by that movie's own minimum and maximum, field by field and recording by recording (`meso.Segmentation.make`, method 19; [f-scale](../../../runs/lab/20261209-122920-f-scale-33977.py)).
- Remade from the raw movie of 12-1 (the image recording before DOI), field 1, its first 1,000 frames ([raw-f-check](../../../runs/lab/20261209-124340-raw-f-check-33977.out)):

```
stored = 3.854 (F - 0.7 Fneu) + 292.4        per cell r 1.000000 (median and 1st percentile of 3,392 masks)
```

- The lab's spike method 7 runs Suite2P's `dcnv.oasis` (tau 0.5 s) on that trace directly, with no baseline removed. Rerun on seven stored traces it gives the stored activity exactly ([spike method 7](../../../runs/lab/20261027-214942-suite2p-spike-method-7.out)).
- Suite2P's own pipeline removes a baseline first: `preprocess`, the maximin of the trace over a 60 s window (Suite2P's documentation, [deconvolution](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-deconvolution.md)).

### Why that leaves a floor

OASIS (Friedrich, Zhou & Paninski 2017, [the paper](../../papers/paninski--friedrich~~oasis-deconvolves-calcium-traces-online-2017/.cover.md)), which Suite2P runs with no sparsity penalty (Pachitariu, Stringer & Harris 2018, [the paper](../../papers/harris--pachitariu~~unconstrained-deconvolution-infers-spikes-robustly-2018/.cover.md)), models the calcium as falling by g each frame:

```
c_t = g c_(t-1) + s_t        g = exp(-1 / (tau fs)) = 0.81        tau 0.5 s (the lab's), fs 9.42 frames a second
```

With no baseline removed, a neuron resting at F0 is fitted as calcium held at F0, which takes new activity every frame:

```
s_t = (1 - g) F0 = 0.19 F0        the floor
```

- It is each neuron's own, because F0 is.
- It slides with the light: the median cell's floor follows its field's light minute by minute, the slow fall and, less deep, the brief dips ([floor-and-light.png](../../../src/analyses/digital-discriminant-twin/floor-and-light.png)).

### Four corrections

[`floor.py`](../../../src/analyses/digital-discriminant-twin/floor.py) takes each neuron's floor m off its responses x, from the data we have (Doug: *"Yes do it. And in the report, show the results. Don't get lost too much on this"*). Four versions:

```
the sliding floor, divided       max(x - m, 0) / m     m: Suite2P's sliding baseline of the neuron's own responses
the light floor, divided         max(x - m, 0) / m     m: one constant per neuron times its field's light at the trial
the floor off, over the light    max(x - m, 0) / L     m: the sliding floor;  L: the field's light
the floor subtracted             max(x - m, 0)         m: the sliding floor
```

- The sliding floor is Suite2P's `preprocess` (maximin, 60 s) run on the neuron's responses, trials in the order shown. Taking it off approximates Suite2P's baseline step, done after the deconvolution instead of before it.
- Corrected on 2026-12-10. I wrote here that OASIS is linear but for its clip at zero, which the max restores. Read against Suite2P's OASIS code, it is not: with a floor under the trace, the fitted calcium may fall by up to 19% of the floor a frame, so it follows the noise and puts an event at most frames. No subtraction after the fact takes that noise back out ([chapter 3](03-the-literatures-correction.md), Why it is not the floor again).
- Dividing by m is the FAQ's "normalize the deconvolved events by the F0 of the fluorescence trace", m being 0.19 F0. Over the light is the FAQ's "take the mean F0 before subtracting the neuropil and normalize by that", the field's light standing in ([the FAQ](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-faq.md)).
- Ours: the baseline taken from the trial responses, since the fluorescence was not delivered; and the light floor's one constant per neuron, the median over the recording of its sliding floor over its light.

### Reliability could not choose

- The first check was the repeated images: the lab's oracle per cell and the lab's FEV per unit, with the pair's 0.15 cut redone (Doug: *"We also will have to recompute FEV right because it might change which neurons to keep with our 0.15 cutoff"*).
- Both divided floors raised both (Results), and so did the subtraction later. That a correction makes the repeats agree better does not make it the right one: reliability rose under every version I measured, so it could not choose between them.

### The day chose

Doug: *"Isn't the critical slide the correction of this? ... I would bin the spontaneous and show four segments - show before (up) and after (down)"*; and then *"We're not concerned about the widening range? ... we need a principled way to conclude that"*.

- The page (`floor.py --day`): the 548 cells followed through all four recordings, the recordings end to end, each cell over its own mean in the images before DOI, the median cell by minute; as stored above, corrected below.
- The criterion (ours): a correction should leave nothing locked to the instrument. Within each recording, r over minutes between the median cell's level and its field's light.
- What it showed: **every division reversed the drift**. The stored level falls through the image recording before DOI; each divided level rises and turns against the light. The subtraction was the flattest there, and the least locked to the light in both image recordings.
- Why, on the same cells: the median cell's sliding floor is **about four fifths of its stored response**, and it fell 10% through the recording while the part above it did not fall. Dividing that steady part by a falling floor makes it rise.
- My reading: the fall is additive, under the responses rather than in them, so a division that presumes the response scales with F0 overshoots here.
- Then Doug: *"I mean, it looks way better than before. Think we'll get good metamers? Build the three examples so we can see"*.

### The dataset and the three examples

- [`floor_dataset.py`](../../../src/analyses/digital-discriminant-twin/floor_dataset.py) writes max(x - m, 0), m the sliding floor, for every unit of both image recordings, and builds `33977-suite2p-floor`: the same scan folders, images, behaviour and metadata, with the responses and their statistics replaced ([floor-dataset.toml](../../../src/analyses/digital-discriminant-twin/floor-dataset.toml)).
- It is housed in the analysis, not in src/pipelines. [`floor_space.py`](../../../src/analyses/digital-discriminant-twin/floor_space.py) registers it at runtime and points the pipelines' output roots into the analysis; [`floor_pipelines.py`](../../../src/analyses/digital-discriminant-twin/floor_pipelines.py) runs the pipelines' own conductors through it. Doug: *"We aren't ready to update that yet"*; *"put everything new in that analysis too"*.
- The three examples, each retrained on the floor dataset through the pipelines' own code, FEV recomputed and the pair's cut redone (Doug: *"Definitely report differences in FEV, in whatever else, and we'll see MEI and metamers by eye"*):
  1. the pair's metamers: the seven reference images' metamers before and after DOI, read by the twin of the recording before DOI, Cobos et al. 2022's recipe ([the paper](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md));
  2. the pair's MEIs: twenty cells, before DOI above after, Walker et al. 2019's recipe ([the paper](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md));
  3. the twin without DOI on one map: Doug's sine norm, each cell's one map over both recordings, the twin never told which trials are DOI; its seven metamers.
- The report is caiman-and-suite2p's second deck, [suite2p-normalization.pdf](../../../src/reports/caiman-and-suite2p/suite2p-normalization.pdf), slides 17 to 20 ([its cover](../../../src/reports/caiman-and-suite2p/.cover.md)).

## Results

### As stored, and with the floor subtracted

From the pipelines' own records, as on the deck's slide 17:

```
                                                as stored          floor subtracted
FEV median, before / after DOI                  0.096 / 0.093  ->  0.118 / 0.101
units at FEV >= 0.15, before / after DOI        2,050 / 1,605  ->  2,456 / 1,771
the lab's oracle median, before / after DOI     0.215 / 0.209  ->  0.251 / 0.222
the pair's validation, pre twin / post twin     0.265 / 0.252  ->  0.279 / 0.259
the twin without DOI on one map, validation     0.248          ->  0.277
the pair's cells                                931            ->  1,074   (926 of the 931 kept)
```

- FEV: the lab's `fev` (neuralpredictors) of every unit of each image recording, on the test images' repeats; the median over units.
- The lab's oracle: `oracle_corr_jackknife` (neuralpredictors) of every unit, on the same repeats; the median over units.
- Validation: each twin's validation correlation, the median of its five seeds. The stored twins are fitted on 931 cells and the floor-subtracted ones on 1,074, so the fits are not on identical cells.
- The pair's cells: matched before and after DOI, FEV >= 0.15 in both (the pipeline's `neuron_ids`).

### The day

The 548 cells followed through all four recordings, the median cell, each cell over its own mean in the images before DOI ([the-day.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/floor/the-day.json)). The first ten minutes of each image recording, then its last ten:

```
                                 images before DOI    images after DOI
as stored                        1.049 -> 0.958       0.861 -> 0.820
the sliding floor, divided       0.857 -> 0.973       0.999 -> 1.017
the light floor, divided         0.790 -> 0.980       0.940 -> 0.979
the floor off, over the light    0.826 -> 0.974       0.979 -> 1.029
the floor subtracted             0.914 -> 0.931       0.861 -> 0.840
```

Locked to the light: r over minutes between the median cell's level and its field's light, within each recording:

```
                                 images before DOI    images after DOI
as stored                         0.90                 0.52
the sliding floor, divided       -0.76                -0.45
the light floor, divided         -0.86                -0.74
the floor off, over the light    -0.83                -0.61
the floor subtracted             -0.34                -0.15
```

- The subtraction is the flattest within the image recording before DOI. Within the one after DOI the sliding division drifts about as little (+0.018 against -0.021).
- In the two spontaneous recordings the subtraction is not the least locked: 0.25 before DOI and -0.74 after, against 0.04 to 0.11 and -0.72 to -0.80 for the divisions. The floor dataset has only the image recordings.

### How much of a response is floor

The same 548 cells, the image recording before DOI, the median cell, each cell over its mean stored response (Research Notes, chapter 10, The floor; measured with `floor.py`'s own functions):

```
                                         first ten minutes    last ten
the stored response                      1.049                0.958
its sliding floor                        0.836                0.752
the response with the floor subtracted   0.195                0.205
```

The median cell rests within 10% of its sliding floor on 23.5% of trials.

### The first check, on the divided floors

The lab's oracle per cell (`Scan.reliability`'s formula: each test trial against its image's other repeats), the 931 cells, the 100 test images shown in both recordings, equal repeats; and the pair's cut redone on the lab's FEV ([numbers.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/floor/numbers.json)):

```
                               as stored    sliding floor, divided    light floor, divided
oracle median, before DOI      0.460        0.484                     0.475
oracle median, after DOI       0.428        0.439                     0.438
the pair's cells               931          1,022                     984
```

### By eye

- Doug, 2026-12-09: *"I looked at the comparisons and everything looks better"*.
- Doug, of the MEIs, 2026-12-09: *"MEI preview is great. I didn't think it would be different but I do see a bit of resolution improvement and that is cool"*.
- Mine, under his: the twin without DOI keeps the beetle's stripes after DOI where the stored one smears them, and the ridge and the clock's dial with them.

### The pages

At the top of the analysis:

- [floor-and-light.png](../../../src/analyses/digital-discriminant-twin/floor-and-light.png): the median cell's floor (solid) and its field's light (dotted), by minute, the four recordings end to end.
- [floor-the-day-subtracted.png](../../../src/analyses/digital-discriminant-twin/floor-the-day-subtracted.png): the day as stored (above) and with the floor subtracted (below). The three divisions in the same form: [sliding](../../../src/analyses/digital-discriminant-twin/floor-the-day-sliding.png), [light](../../../src/analyses/digital-discriminant-twin/floor-the-day-light.png), [over the light](../../../src/analyses/digital-discriminant-twin/floor-the-day-over-light.png).
- Five single cells, as stored and with the floor subtracted, at the 1st, 10th, 50th, 90th and 99th percentile of their blank screen over their images before DOI: [1](../../../src/analyses/digital-discriminant-twin/floor-neuron-1.png), [10](../../../src/analyses/digital-discriminant-twin/floor-neuron-10.png), [50](../../../src/analyses/digital-discriminant-twin/floor-neuron-50.png), [90](../../../src/analyses/digital-discriminant-twin/floor-neuron-90.png), [99](../../../src/analyses/digital-discriminant-twin/floor-neuron-99.png) (unit 7043).
- [floor-oracle.png](../../../src/analyses/digital-discriminant-twin/floor-oracle.png) and [floor-fev.png](../../../src/analyses/digital-discriminant-twin/floor-fev.png): the first check, the two divided floors against the stored, per cell and per unit.

The three examples, as stored and floor subtracted:

- the pair's metamers: [as stored](../../../src/pipelines/metamer/artifacts/33977-suite2p/figures/metamers.png), [floor subtracted](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/metamer/33977-suite2p-floor/figures/metamers.png)
- the pair's MEIs: [as stored](../../../src/pipelines/mei/artifacts/33977-suite2p/figures/comparison.png), [floor subtracted](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/mei/33977-suite2p-floor/figures/comparison.png); its cells are cut on the corrected FEV, so its first cells are not all the same cells
- the twin without DOI: [as stored](../../../src/analyses/digital-discriminant-twin/metamers-before-and-after-no-doi.png), [floor subtracted](../../../src/analyses/digital-discriminant-twin/metamers-before-and-after-no-doi-floor.png)

## What it rules out, and what it does not

It rules out:

- Dividing these events by their floor or by the light. Every division reversed the drift within the image recording before DOI and locked the level against the light: r -0.45 to -0.86 in the two image recordings, against -0.34 and -0.15 for the subtraction.
- For the median cell, that the stored fall through the image recording before DOI is in the responses above the floor: its floor fell 10%, the part above it rose 5%.
- The sine norm doing this work. It maps each cell's responses through one monotone map, and a floor that moves from trial to trial reorders them (the deck, slide 16). Doug keeps it for its outliers: *"I would still say yes because it has natural outlier handling that might be good, but we can consider with and without sinenorm"* (2026-12-09).

It does not settle:

- The exact floor. Here m is the lower envelope of each cell's responses, one value a trial. For a busy cell that is the envelope of its activity, not its floor: unit 7043's fell ×0.29 through the image recording before DOI while the light fell ×0.87, so the subtraction takes that decline with it, whether it is the cell's own or the plane's ([floor-neuron-99.png](../../../src/analyses/digital-discriminant-twin/floor-neuron-99.png)). Only the cell's fluorescence decides ([chapter 3](03-the-literatures-correction.md)).
- The noise OASIS put into the events above the floor. The subtraction takes off the floor, not that noise; Suite2P's own order, the baseline off before the deconvolution, pools it ([chapter 3](03-the-literatures-correction.md): from the code, with a synthetic check).
- The light's brief dips. Suite2P's maximin keeps a brief dip at its centre, so the floor falls at each dip and the subtracted level jumps up there (the day's lower panel).
- A slow real change in the resting level. The 60 s sliding floor removes it with the light's slide: if DOI moves a neuron's resting fluorescence slowly, the subtraction takes that out too.
- The recordings' scales. The lab's rescale of each field's movie, recording by recording, stays in the units; the subtraction takes off the floor, not that scale, which a division would have cancelled.
- The spontaneous recordings, which the floor dataset does not contain.

## Next

Doug, 2026-12-10:

> *"We want to try our new correction, my flat envelope adjustment, going back to the lab and applying the suite2p
> correction from the literature to correct drift and then doing my envelope correction etc... many different forms
> to see where the best resolution is. We want to quantify the quanity of our microscope."*

My reading: the floor is one of those forms, scored beside the others, not chosen ahead of them. The other corrections are now chapters of their own. Each is to be scored beside the floor and the data as stored, on [chapter 17](17-quantifying-the-microscope.md)'s standard figure:

- [Chapter 3](03-the-literatures-correction.md), the literature's correction: Suite2P's baseline step restored in the lab's own code, the baseline taken off each stored trace before the deconvolution, all four recordings, through the lab's exporters. It waits on his approval of the lab job.
- [Chapter 4](04-one-correction-a-model-of-the-data.md), his flat envelope: his Hilbert-transform correction, each recording on its own, on the stored responses and on the floor-subtracted ones. Laid on chapter 3's responses, his *"and then doing my envelope correction"*, it is chapter 3's fourth variant. Its variants wait on his yes.

This chapter's own next form is the floor read from each cell's fluorescence, my proposal of 2026-12-09, awaiting his word:

```
x' = max(x - (1 - g) b, 0)
```

- b: Suite2P's maximin baseline (60 s) of the cell's stored fluorescence trace, averaged over the trial's response window; g = 0.81.
- I proposed it as Suite2P's missing step after the fact. By chapter 3 it takes off the exact floor but not the noise OASIS put above it, so it is a variant beside chapter 3's chain, not the same correction.
- It needs one read of the lab database per image recording, about 230 MB for the 931 cells, so his approval first. Chapter 3's job reads the same stored traces, for every soma unit.
- Its checks before any twin: the median cell flat within the recording before DOI, unit 7043 decided by its own F0, and no jumps at the light's dips. Chapter 3 takes the same checks for its chain.

src/pipelines take the floor, or any correction, only at Doug's word.

A question for him: what other forms should join these on chapter 17's figure?
