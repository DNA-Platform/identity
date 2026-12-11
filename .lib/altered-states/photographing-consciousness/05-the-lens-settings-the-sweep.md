# The lens settings: the sweep

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-09: *"What if we turned the FEV up to 0.2? Or 0.175? 0.25? Can you play around with different options, noting how many neurons we lose, look at the metamers by hand, and see if you can find settings that have the clearest metamers, and have the most interesting difference between pre and post DOI?"*

His guess, the same day: *"I would guess that FEV up, DOI integrated as neuron with right values, and the same map or no map (consider it) would yield the best result"*.

And on the values, the same day: *"Would -1 and 1 be better or does it not matter? How do we choose the numbers for DOI and not"*.

My reading: three settings of the twin decide what its metamers can show: which cells it learns (the FEV cut), how each cell's responses are normalized before it learns them (one sine-norm map, or none), and the numbers his DOI neuron carries. He asked for each to be chosen by looking at the metamers, counting the cells each cut loses.

## Where it stands

**Status:** implemented, confirmed

Nine twins on the floor-subtracted data, five seeds each, trained on David's box and drawn on one page. The page is in the report, whole and carved one image a slide.

The choice, mine and recommended to him: **his DOI neuron at 0 and 1, no map, the lab's FEV 0.15** (1,074 cells). It is the twin the next day's single-trial analyses are built on.

Two points stay open, his: no map gives up his sine norm, and nothing yet says whether the higher cuts' larger DOI difference is beyond noise.

## The account

On 2026-12-09 each cell's floor came off its responses. The floor-subtracted data, `33977-suite2p-floor` ([`floor_dataset.py`](../../../src/analyses/digital-discriminant-twin/floor_dataset.py)), are

```
max(x - m, 0)
```

with x a cell's response on a trial as delivered and m Suite2P's sliding baseline of the cell's own responses. On them 1,074 cells of the pair reach the lab's FEV 0.15 in both recordings; the data as delivered give 931.

The twin is the [digital discriminant twin](../../../src/analyses/digital-discriminant-twin/.cover.md#the-sweep-on-the-floor-subtracted-data): one network on both image recordings of mouse 33977 (Suite2P), before DOI and after, every weight shared, DOI one more input channel, his DOI neuron. The rest is the pipeline's established twin, imported: the lab's loader, `train.build` at `MODEL_CONFIG`, the lab's trainer, five seeds ([`discriminant_twin.py`](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py)).

The sweep sets three things, each a flag on that file:

1. The cut, `--fev <t>`. FEV is the fraction of explainable variance: the share of a cell's response variance set by which image was shown, from the repeated test images (the lab's `fev`, [`noise_ceiling.py`](../../../src/pipelines/digital_twin/data/noise_ceiling.py)). The lab's rule keeps a cell of the pair at FEV 0.15 or more in both recordings (`FEV_THRESHOLD`, [`loaders.py`](../../../src/pipelines/digital_twin/data/loaders.py)). The flag sets that threshold at run time; the pipeline is not edited. Tried: 0.15, 0.175, 0.2, 0.25.
2. The map, `--no-map`. One map is his sinusoidal normalization, fitted once per cell over both recordings together, levels (1 - cos)/2 on [0, 1]. No map is the lab's own normalization, NeuroNormalizer: each cell's responses over its standard deviation, floored at 1% of the cells' mean standard deviation. One step is ours: the standard deviation is taken over both recordings' trials together, so before DOI and after share one scale; the lab reads one scan's.
3. The values, `--signed`: his DOI neuron's channel at -1 before DOI and +1 after, in place of 0 and 1. One twin, at 0.15 on one map.

Read from the code, the values can change this core only through the size of the DOI kernel (exact):

- The first layer is unpadded (`MODEL_CONFIG`, `pad_input=False`, [`train.py`](../../../src/pipelines/digital_twin/twin/train.py)). Every position of its 9 x 9 window lies inside the frame, where the DOI plane is one value, so the plane adds one constant to each first-layer feature.
- A batch norm follows that layer (`Stacked2dCore`, `batch_norm=True`), and every batch mixes trials before and after DOI (one random sampler over both recordings).

With v the DOI state (0 before DOI, 1 after), S the sum of one feature's DOI kernel in the 0/1 twin and S' in the -1/+1 twin:

```
0 and 1:     the constant is   v S
-1 and +1:   the constant is   (2v - 1) S'  =  2v S' - S'
```

The -S' is the same on every trial, and the batch norm takes it off. What is left, 2v S', is v S with S = 2 S'. So the two are one twin up to the size of the DOI kernel. The training loss sees that size in one place only, the first layer's smoothness penalty, and there inside a ratio over all that layer's kernels together (`LaplaceL2norm`, |laplace w|^2 / |w|^2).

How to choose the numbers is then a convention, and the lab has one. Its state channels (pupil size, its derivative, running) are divided by their standard deviation and not centred (NeuroNormalizer, `subtract_behavior_mean=False` by default), so a state's zero stays its zero. 0 before DOI and 1 after keeps that.

Eight new twins ran on David's box in one run, [`run-20261209-2107-floor-sweep`](../../../runs/run-20261209-2107-floor-sweep/log.txt): the core tests first, then each twin and its metamers by `preview.py --no-meis` (Cobos et al. 2022's recipe, as the metamer pipeline runs it; no MEIs). The ninth, one map at 0.15 with 0 and 1, is the first twin of [`run-20261209-2038`](../../../runs/run-20261209-2038-floor-every-twin/log.txt), the fuller set on the floor data, stopped after that twin so the sweep could run.

[`sweep.py`](../../../src/analyses/digital-discriminant-twin/sweep.py) draws the nine on one page from their kept metamers, nothing built: the seven reference images, one row a twin, each metamer through its own grey range, so the page shows shape, not size.

Its stance: each recording read in its own state. DOI- is the activity before DOI read at DOI 0; DOI+ is the activity after, read at DOI 1.

Doug, 2026-12-10, of the page: *"That's an amazing figure. Please find a way to get it in a report ... put a link to the whole image with the whole image, which is hard to see, and then carve it up"*. Slide 34 of the report is the whole page, linked to its file; slides 35 to 41 carve it, one reference image a slide, one map left and no map right.

By eye (my reading; his word on the page is the one above):

- No map draws the sharpest metamers: the clock's dial (image 93269), the sunglasses' two lenses (image 14089).
- A higher cut makes the DOI+ metamers differ more from the DOI- ones, but the DOI- ones blur with it: fewer cells constrain the image less. **The cut changes both sides**, so I do not read the extra difference as DOI.
- -1/+1 draws what 0/1 draws.

Set against his guess: FEV up widened the difference between the DOI- and DOI+ pictures and blurred the DOI- picture with it; -1/+1 drew what 0/1 drew and scored the same, and 0 and 1 keep the lab's zero; of one map or none, none draws sharpest. The choice: his DOI neuron at 0 and 1, no map, FEV 0.15, the lab's cut.

## Results

The cells each cut keeps: the pair's cells (matched in both recordings, passing the cut in both), on the floor-subtracted image recordings of mouse 33977:

```
FEV cut    cells    of the 1,074
0.15       1,074    100%
0.175        875     81%    199 lost
0.2          713     66%    361 lost
0.25         430     40%    644 lost
```

Validation, the lab trainer's score: each cell's single-trial correlation between the twin's prediction and its responses on the validation trials of both recordings, averaged over cells; the median of five seeds:

```
FEV cut    one map    no map
0.15       0.295      0.375
0.175      0.307      0.391
0.2        0.315      0.400
0.25       0.340      0.434

one map, FEV 0.15, DOI at 0/1      0.295   (seeds 0.291 to 0.296)
one map, FEV 0.15, DOI at -1/+1    0.295   (seeds 0.292 to 0.296)
```

- Down a column the rise is the cells, in my reading: a higher cut keeps the more repeatable cells, and a twin's single-trial correlation with a cell rises only as far as the cell repeats itself.
- Across the columns there is no one scale: one map's twin predicts the sine norm's levels; no map's predicts the responses over one number per cell, which a correlation does not see.

Each seed's score is in the two runs' logs, linked above, and in each twin's `ensemble.json` (`artifacts/33977-suite2p-floor/twin-cuda<suffix>/` in the analysis).

The pages:

- The whole sweep: [metamers-sweep-floor.png](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor.png)
- One reference image a page: [8612](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-8612.png) (the mountain), [22220](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-22220.png) (the lemur), [34332](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-34332.png) (the moon), [90657](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-90657.png) (the beetle), [29621](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-29621.png) (the dog), [93269](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-93269.png) (the clock), [14089](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor-14089.png) (the sunglasses)
- The report: [digital-discriminant-twin.pdf](../../../src/reports/digital-discriminant-twin/digital-discriminant-twin.pdf), slides 34 to 41 ([its cover](../../../src/reports/digital-discriminant-twin/.cover.md))
- Each twin's own two pages: `metamers<suffix>.png`, each recording in its own state, and `metamers-read-before-doi<suffix>.png`, both read at DOI- (the literal). The chosen twin's: [metamers-no-map-floor.png](../../../src/analyses/digital-discriminant-twin/metamers-no-map-floor.png), [metamers-read-before-doi-no-map-floor.png](../../../src/analyses/digital-discriminant-twin/metamers-read-before-doi-no-map-floor.png)

The sweep's entry in my notes: [Research Notes, chapter 10, Where it stands](../../../library/.lib/research-notes/10-the-digital-discriminant-twin.md#where-it-stands).

## What it rules out, and what it does not

It rules out, on this core:

- That the numbers on his DOI neuron matter. By the code, 0/1 and -1/+1 are one twin up to the DOI kernel's size; trained, they score the same validation (0.295, the median of five seeds each) and, by eye, draw the same metamers.
- Taking the higher cuts' larger DOI difference as DOI's on sight: the DOI- metamers change with the cut too.

It does not:

- Say whether that larger difference is beyond noise. The split halves at each cut would; they are not made.
- Measure sharpness: "no map is the sharpest" is my reading by eye, one twin a setting, one mouse.
- Rank the settings by validation, for the two reasons under the table.
- Keep his sine norm: no map gives it up.
- Reach another core: the -1/+1 result rests on an unpadded first layer and a batch norm over batches that mix both states.
- Stand as DOI's effect: the page reads each recording in its own state, so its DOI difference is what the twin's DOI reading does not undo. The reader held at DOI- (the literal) is the stance for that, and the next day's analyses take it.

## Next

1. His two open points. Whether no map stays, given it gives up the sine norm. And the split halves at each cut (each test image's repeats in two: `preview.py --halves` makes their metamers, `reliability.py` draws them; pictures looked at, never scored), to see whether the higher cuts' DOI difference is beyond what the trials alone make.
2. His ask, 2026-12-09: *"Also run this on the other dataset - the first one"*. The first one is mouse 33328, the first animal (CaImAn); `sweep.py --dataset 33328-caiman` draws its sweep once its twins exist, and none is trained yet.
