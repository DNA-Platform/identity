# The shutter: single-trial metamers

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10: *"So am I defeated? The twin is able to simply, despite differences, read the metamer from DOI just
as well as not? Surely there are instantaneous metamers that might look different? Can I task you with trying to find
hallucination in the metamers? How can we see it? Look at the data. Instantaneous metamers. Do we need to play with the
algorithm to not erase hig hfrequency stuffr? Maybe we are erasing the details! I'm actually not surprised that the
metamers are the same because halucinations might be independent of the image so they average out."*

My reading: a regular metamer is made from an image's repeats averaged, so it keeps only what the repeats share. A
single-trial metamer is the image the twin needs to produce one trial's activity: one trial, one picture. A change
that differs from trial to trial stays in it.

## Where it stands

**Status:** implemented, confirmed

Built and run on David's box on 2026-12-10: one metamer for every single test trial, the trials before DOI and after
both read by the twin at DOI-, the literal. Doug's reading of the pages stands: **after DOI the single trials are the
image, more distorted**, and none is lost.

Three checks ran beside it: the light, the cells scrambled, and the recipe without its blur. Rechecking the light trial
by trial for this chapter, I found **one of the five most distorted trials on a brief dip in the light** (see
Results). By the trials' timestamps, an image's repeats are spread over the whole recording, not shown back to back as
the analysis cover says. Not yet tested: whether 1,000 steps is enough.

What the distortion is made of was measured next, the same day: the analysis cover's section
[What DOI does to a single trial's metamer](../../../src/analyses/digital-discriminant-twin/.cover.md#what-doi-does-to-a-single-trials-metamer-2026-12-10).

## The account

### Why one trial

The twin's regular metamers are Cobos's recipe on each image's test repeats, averaged
([preview.py](../../../src/analyses/digital-discriminant-twin/preview.py)). To Doug they looked the same before DOI and
after (2026-12-10, above: *"the metamers are the same"*). His explanation, the same message: *"halucinations might be
independent of the image so they average out"*. So: do not average.

In the main text Cobos et al. 2022
([the paper](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)) make their
reconstructions from responses averaged over many trials; in the supplement they show reconstructions from single
trials (Supplementary A.3,
[Figure S2](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/14-sup-fig-s2-trial-consistency.md)).
A single-trial metamer is their recipe on one trial's activity.

Single-trial metamers of the seven reference images were made before, by the twin of the recording before DOI
([research notes, chapter 7](../research-notes/07-texture-metamers.md)). Here they come from the one twin with DOI as
an input.

### What was run

[instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py) runs Cobos's recipe as the metamer
pipeline runs it ([synthesis.py](../../../src/pipelines/metamer/synthesis.py), `cobos_batch`):

- a grey blank start;
- each cell's squared error in its own standard deviation over the twin's training trials;
- step 100, 1,000 steps;
- the gradient blurred at 1 px each step: of Cobos's nine blurs (0 to 4 px), the one a seed held out from the making
  chose, pooled over the two Suite2P twins.

The twin is the sweep's choice ([chapter 5](05-the-lens-settings-the-sweep.md)): his DOI neuron (0 before DOI, 1
after), no map (the lab's NeuroNormalizer, one standard deviation per cell over both recordings), the 1,074 cells
matched across both recordings at the FEV 0.15 cut, on the floor-subtracted data (`33977-suite2p-floor`), five seeds
as one ensemble.

The stance is Doug's, 2026-12-08: *"A subjective thing can only appear relatively"*. So the twin reads the trials
before DOI and the trials after at DOI- (DOI 0), the literal, and only the activity varies. The trials after DOI were
also read at DOI+, the twin's own reading, which can undo what it learned DOI does.

The targets are every single test trial. An image's repeats, 8 to 10 of them, are spread over the whole recording, not
shown back to back: after DOI the dog's ten fall between minute 9 and minute 106 of the recording's 106.5, by each
trial's timestamp in the dataset (`frame_trial_ts`, in the order of `trial_idx`). The dataset numbers an image's test
trials consecutively, so the kept files list them together; on the pages they run in the order shown.

```
the seven reference images               70 trials before DOI     69 after
the 100 test images shown in both       992 trials before DOI    971 after
```

The pages: one for each reference image, a row for each reading, every trial's metamer in the order shown, each through
its own grey range (shape, not size). And one page of averages on a single grey axis: over each image's trials, and
over every trial of the 100 images, where the images average away.

Two runs made them:
[run-20261210-0004-hallucination-hunt](../../../runs/run-20261210-0004-hallucination-hunt/log.txt) (the recipe, the
recipe without its blur, and the same seven on the one-map twin) and
[run-20261210-0059-scrambled-check](../../../runs/run-20261210-0059-scrambled-check/log.txt). What they made is kept in
[instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)
and its `-no-blur` and `-scrambled` siblings.

### My first reading, withdrawn

I first read the pages as some trials after DOI losing the image: the dog's last three repeats, the clock's last two,
one of the mountain's, the lemur's first two and two of the beetle's. I built the scrambled check, read its strokes as
the same forms, concluded the forms were the twin's, and called the hunt null.

Doug looked at the pages, 2026-12-10: *"I don't see any lost images. I do see more distorted ones"*. His reading
stands. I withdrew mine the same day.

### The three checks

1. The light. The light ruler ([light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)) gives
   each field's light at the frame each trial was read
   ([the day](../../../src/analyses/digital-discriminant-twin/light-ruler-the-day.png)). Are the most distorted trials
   the light's dips?
2. The cells scrambled, ours. Each trial's values are shuffled across the cells, one permutation a trial, so the target
   keeps its values and loses its pattern. It shows what the twin draws for activity that matches no image: whether
   the instrument could have answered otherwise.
3. The blur, ours, a variant. Cobos blur the gradient each step "to avoid high frequency noise in the reconstruction"
   ([methods, p. 8](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/04-methods.md#the-reconstruction-method-model-inversion)).
   Doug asked whether that erases the details. `--no-blur` runs the same recipe with no blur on the gradient, to see
   what the blur takes off; it is not the recipe.

### Why averaging hides it

A regular metamer averages the activity over the repeats, and **the distortion differs from trial to trial**: most in
the dog's last three repeats and the clock's last two, not in every repeat.

### What came next

Doug, 2026-12-10: *"you have to start quantifying features of these metamers"*. Portilla & Simoncelli's (2000) texture
statistics of every single-trial metamer, read by a discriminant, were the next step; the numbers are in the
[analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md#what-doi-does-to-a-single-trials-metamer-2026-12-10).

## Results

### The pages

The no-map twin, the one read here:

| image | the recipe | without the blur | cells scrambled |
|---|---|---|---|
| mountain, 8612 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-8612.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-8612.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-8612.png) |
| lemur's eye, 22220 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-22220.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-22220.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-22220.png) |
| moon, 34332 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-34332.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-34332.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-34332.png) |
| striped beetle, 90657 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-90657.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-90657.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-90657.png) |
| white dog, 29621 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-29621.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-29621.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-29621.png) |
| clock, 93269 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-93269.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-93269.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-93269.png) |
| sunglasses, 14089 | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-14089.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-14089.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-14089.png) |
| the averages | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-average.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-average.png) | [page](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-average.png) |

The one-map twin's pages, `twin-floor-<image>.png` and
[twin-floor-average.png](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-floor-average.png), were
drawn in the same run and are not read here.

### What the pages show

Doug's reading:

- After DOI the single trials are the image, more distorted; none is lost.

My reading:

- The distortion is most visible in the dog's last three repeats after DOI
  ([dog](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-29621.png)) and the clock's
  last two ([clock](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-93269.png)).
- With the cells scrambled the twin draws tangled strokes and no image at all, before DOI and after
  ([dog, scrambled](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-29621.png)).
  Averaged over an image's trials they leave texture with no image
  ([averages, scrambled](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-average.png)).
- Without the blur a fine hatched texture appears in the trials before DOI and after alike; nothing new to DOI comes
  through ([clock, without the blur](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-no-blur-93269.png)).
- Averaged over every trial of the 100 images, the trials after DOI read at DOI- share a broad, weak brightening that
  the DOI+ reading removes
  ([averages](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-average.png), last
  column).

### The light at the five most distorted trials

The ruler at each trial's frame, the mean of the four fields, relative to the day's start, ranked among the 5,836
trials of the image recording after DOI (median 0.708), from
[ruler-by-trial.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/light-ruler/ruler-by-trial.npz);
the minute is the trial's timestamp from the recording's first trial:

```
                      minute    light    trials darker, of 5,836
dog, 8th repeat        94.5     0.611        26   (0.45%)
dog, 9th repeat       103.0     0.685     1,007   (17%)
dog, 10th repeat      106.2     0.686     1,035   (18%)
clock, 9th repeat      86.0     0.724     4,038   (69%)
clock, 10th repeat     87.2     0.725     4,411   (76%)
```

The dog's first seven repeats after DOI sit at 0.688 to 0.724. All four fields read its 8th repeat low (0.598 to
0.622). In time it is a dip of a few seconds: the light reads 0.651 to 0.653 over the minute before it, 0.623 on the
next trial, and 0.646 from 6 seconds later.

### Re-evoke, the recipe's check

Re-evoke is Cobos's criterion as the pipeline computes it: the correlation, over the twin's 1,074 cells, between the
twin's response to the metamer and the trial's recorded activity. It checks that the recipe did its job, on the
activity; it is never a reading of the picture.

With the blur and without, on the seven images' single trials read at DOI-, median over trials:

```
              with the 1 px blur    without    trials higher without
before DOI          0.611            0.617      56 of 70  (80%)
after DOI           0.614            0.624      62 of 69  (90%)
```

Every single trial of the 100 images, read at DOI-, with the blur:

```
median over trials                 before DOI 0.599 (992 trials)    after DOI 0.590 (971 trials)
each image's median over trials    lower after DOI for 58 of 100 images    Wilcoxon signed-rank p 0.014
```

So a single-trial metamer re-evokes its trial's activity at about r 0.6, a little less after DOI.

## What it rules out, and what it does not

It rules out:

- a lost image: no single trial after DOI loses its image, by Doug's eye;
- reading the regular metamers' sameness as the single trials': the regular metamer averages the activity over the
  repeats, and the distortion differs from trial to trial;
- the twin's drawing of activity that matches no image: scrambled cells draw no image at all, before DOI and after, so
  they do not account for an image that stays and distorts;
- the blur erasing something new to DOI: the hatching it takes off is in both recordings;
- the light, for four of the five most distorted trials: they sit at the recording's usual light.

It leaves open:

- the light on one trial: the dog's 8th repeat after DOI sits at the bottom of a dip of a few seconds, darker than all
  but 26 of the recording's 5,836 trials, and the light may add to its distortion;
- the steps: whether 1,000 steps is enough for a single trial is not tested;
- what the blur's re-evoke gain means: it is measured by the same twin that made the metamers, while the 1 px was
  chosen by a seed held out from the making; it says the twin matches a trial a little more closely without the blur,
  not that the blur erases what the trial carries;
- whether the distortion grows with time in the recording: the most distorted come late, the dog's last three repeats
  at minutes 94 to 106 and the clock's last two at minutes 86 and 87, of 106.5; not measured (my reading);
- whether the distortion depends on the image: averaged over every image only a weak brightening is shared, so it is
  not one fixed pattern laid on every trial (my reading); its dependence on the image is not measured here;
- the brightening's undoing: only the DOI+ reading shows it, and later that day Doug asked, of the identification
  page, that the DOI+ reading not be used as a control (2026-12-10: *"can you please not use this control"*);
- other twins and data: this is one twin, on 33977's floor-subtracted Suite2P data.

## Next

- The steps: 3,000 steps against 1,000 on the same single trials (proposed, not run).
- The light's dips: look by eye at the test trials that fall on them, below each recording's 1st percentile of light:
  12 after DOI, the dog's 8th repeat among them, and 11 before (mine).
- Spontaneous activity, one metamer a sample, on the floor-subtracted data, with the same scrambled check (offered, not
  run; [research notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md#where-it-stands)).
