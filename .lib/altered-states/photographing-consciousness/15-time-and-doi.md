# Time and DOI

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug has not asked this in these words. His words nearest to it:

- 2026-10-07, with that day's drift findings ([ensemble-recurrence](../../../src/analyses/ensemble-recurrence/.cover.md)): *"We're not trying to write a detector for the effect of the drug. DOx chemicals last for an incredibly long time."*
- 2026-12-09, an idea for later ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)): *"woah what if we give the twin a sense of time! Not right now ... build a metamer where we show a bunch of examples and then also pass in something about time, and then see if we see a change. Doi- can have negative values and DOI+ can have positive values, and we might capture some of the transition."*

My reading: DOI acts for hours, so each recording is one condition of the drug, but each side of the injection has one image recording, the two started 3 hours 8 minutes apart, and every reading of before against after carries those hours with it. This chapter keeps track of how much of each reading's change the hours alone could make.

## Where it stands

**Status:** open

Inside the recording before DOI, about an hour of time alone reads 0.00 to 0.06 bits on the four texture-statistic families that carry DOI's change in the single-trial metamers; before against after reads 0.18 to 0.58 on them. Identification falls 2.4 percentage points across that recording and 18.3 at DOI. Read as a scale, held after DOI comes back late in its recording, about 1½ to 2 hours after the injection, while the response level does not. Grey levels and phase move no more with DOI than with time alone.

Time across the **three hours between the recordings** cannot be told from DOI in this dataset: every trial after DOI is also about three hours later than its image's trials before.

## The account

### The design

One day, 2026-08-04, four recordings in this order (session-scan; [lab.json](../../../src/analyses/recording-quality/artifacts/33977-suite2p/lab.json), the scans in [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)):

```
12-1   images before DOI        started 11:12:29   108 minutes
12-2   spontaneous before DOI   started 13:03:39    20 minutes
       the injection, in the 34 minutes between
17-1   spontaneous after DOI    started 13:57:47    20 minutes
17-3   images after DOI         started 14:20:40   108 minutes
```

The 100 test images come in the same order in both image recordings, each image's repeats (about ten) back to back. In the kept identification file the test trials form one run per image, the same 100 runs before DOI and after ([twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz)).

So before against after compares each image with itself, at the same place in its recording. What it cannot hold equal is everything the hours between bring, the light among them.

### The light

The microscope's light is the part of those hours we have measured. It falls all day (each field's mean intensity above the detector's zero): x0.87 within the image recording before DOI, x0.82 from that recording to the one after, while the detector's gain stays between quantal size 246 and 268 ([light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)).

The floor ([chapter 2](02-cleaning-the-lens-the-floor.md)) subtracts each cell's floor, Suite2P's sliding baseline of its own responses, recording by recording ([floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py)). That addresses the slow fall within each image recording: the median cell's level, first ten minutes against last, goes 0.914 to 0.931 before DOI where as stored it went 1.049 to 0.958, and 0.861 to 0.840 after DOI where as stored it went 0.861 to 0.820 (Results).

The subtracted level still carries the light's brief dips: Suite2P's maximin keeps a brief dip at its centre, so the floor falls at each dip and the subtracted level jumps there ([chapter 2](02-cleaning-the-lens-the-floor.md); [floor-the-day-subtracted.png](../../../src/analyses/digital-discriminant-twin/floor-the-day-subtracted.png), the lower panel; the dips themselves, minute by minute, on [floor-and-light.png](../../../src/analyses/digital-discriminant-twin/floor-and-light.png)). Across recordings, the levels carry the lab's rescale of each recording before Suite2P and are not read (the analysis's [cover](../../../src/analyses/digital-discriminant-twin/.cover.md), *The light*).

### Drift seen before

In October, on the stored events with their floor still in, the image recording before DOI drifted ([ensemble-recurrence](../../../src/analyses/ensemble-recurrence/.cover.md)):

- its first twenty minutes were a state of their own;
- its halves' mean response profiles were less alike (r 0.903) than its later half and either half after DOI (0.925, 0.927); the halves after DOI, 0.984;
- the drift was mostly slow change in the baseline fluorescence, the floor.

That floor is what the subtracted data now take off.

### Time alone, the instrument's known end

On 2026-12-10 two published instruments read what DOI does ([the analysis's cover](../../../src/analyses/digital-discriminant-twin/.cover.md), *What DOI does to a single trial's metamer*):

- Portilla & Simoncelli's 216 texture statistics (2000) of each single trial's metamer, whole and family by family in their own words (section 2.5), read in bits by the imaginary-representation report's LDA (scikit-learn's, Ledoit-Wolf shrinkage, each recording's trials held out in five contiguous blocks; [families.py](../../../src/analyses/digital-discriminant-twin/families.py); [chapter 7](07-what-the-distortion-is.md));
- the twin's identification of each trial's image among the 100, on the activity (Kay et al. 2008; [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py); [chapter 8](08-holding-the-image.md)).

Beside each I read time alone: the recording before DOI, its test trials in the order shown, first half against second. The split is ours. Before DOI there is no drug to change, so the halves differ by time, and by their images (below).

The halves' middles are about 54 minutes apart (by the trials' order, at [floor.py](../../../src/analyses/digital-discriminant-twin/floor.py)'s 1.08 s a trial). Two things follow from the design:

- each image's repeats fall in one half, so the halves show different images, 50 and 50, none shared;
- taking each image's mean out would take the halves' difference out with it, so time alone is read as measured, the image left in. It stands beside before against after as measured (0.80 bits), not beside the image-out reading (1.09 bits).

I read the identification halves from the kept file, split the same way, as [chapter 8](08-holding-the-image.md) did (it gives them rounded); no page draws them. After DOI the split at 485 trials falls inside one image's repeats, so those halves share that one image. Time alone on the texture statistics is read only before DOI.

The light was also checked against the pictures. The analysis's [cover](../../../src/analyses/digital-discriminant-twin/.cover.md) (*Instantaneous metamers*) found the most distorted trials at the recording's usual light, and the light's real dips, after DOI and the deep one before it, drawing the image as the other trials do. Rechecked trial by trial in [chapter 6](06-the-shutter-single-trial-metamers.md): four of the five most distorted trials after DOI sit at the recording's usual light; the fifth, the dog's 8th repeat, sits on a one-trial dip, darker than all but 26 of the recording's 5,836 trials.

## Results

Measured on the no-map DOI neuron twin at FEV 0.15 on the floor-subtracted data: every single test trial of the 100 images, 992 before DOI and 971 after, both recordings read at DOI-, the literal.

### Texture statistics

Every statistic, as measured ([families.json](../../../src/analyses/digital-discriminant-twin/families/families.json)):

```
before DOI against after DOI          0.80 bits a trial    66% on their own side
time alone, the halves before DOI     0.22 bits a trial
```

Family by family, named from Portilla & Simoncelli's section 2.5 ([families.py](../../../src/analyses/digital-discriminant-twin/families.py)); time alone is the grey bar on [families.png](../../../src/analyses/digital-discriminant-twin/families/families.png):

| family | statistics | before against after, bits | time alone, bits |
|---|---|---|---|
| edges, bars, corners (magnitude) | 132 | 0.65 | 0.08 |
| · how far each edge's energy extends | 104 | 0.58 | 0.06 |
| · orientations together (corners, crossings) | 12 | 0.20 | 0.04 |
| · scales together (sharp structure across scale) | 16 | 0.18 | 0.00 |
| spatial frequency and regularity | 39 | 0.41 | 0.03 |
| grey levels | 13 | 0.11 | 0.09 |
| edges or lines, shading (phase) | 32 | 0.11 | 0.17 |

### Identification

The share of single trials whose own image the twin ranks first among the 100 (chance 1%), read from [twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz):

```
before DOI, first half → second half    93.8% → 91.3%     2.4 points    496 trials a half
before DOI → after DOI                  92.5% → 74.3%    18.3 points    992 and 971 trials
after DOI, first half → second half     73.6% → 74.9%                   485 and 486 trials
```

Image by image, before DOI against after: 79 of the 100 images lower after DOI, 9 higher, Wilcoxon p 3e-14 ([twin-no-map-floor-identified.png](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-identified.png)). The halves have no image-by-image test: before DOI each image sits in one half, after DOI all but one.

### Held as a scale, over the session

Doug, 2026-12-27: *"We don't care about held as a binary so much as a scale"*; of what follows, *"The over time effect is cool ... Note it somewhere - a time based analysis"*. Held is the same identification's margin: the twin's log likelihood of the trial's own image less the best other's, in nats ([held_over_time.py](../../../src/analyses/digital-discriminant-twin/held_over_time.py), from the kept [file](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-bound-floor-signed.npz)). Each recording is summarised by itself; the two are linked only by the image.

```
median held             before DOI +20.4 nats (992 trials)     after DOI +10.4 nats (971 trials)
each image's median     86 of 100 lower after DOI, 14 higher; Wilcoxon p 8e-14
per fifth of the session order (20 images, about 22 minutes each)
  before DOI            +21   +24   +20   +20   +17
  after DOI              +8   +12    +8   +10   +14
each image's fall (before less after) against its place in the order
  rank r -0.26, p 0.009; with each image's held before DOI taken out, partial rank r -0.24, p 0.02
  places 1-62           median fall +13.3 nats, 59 of 62 images held less after DOI
  places 63-100         median fall  +6.3 nats, 27 of 38
```

The fall looks more like a step than a slope, near the 65th minute of the recording after DOI, about 1½ to 2 hours after the injection. The share identified was too coarse to show it (73.6% → 74.9% by halves, above). The response level does not come back with it (0.861 → 0.840, first ten minutes to last, under The light below): my reading is that the image's code recovers while the gain stays low, though the dimming light pulls the level down and could hide a small recovery. The stork (place 58) and the white dog (place 2), the clearest examples of a distorted trial after DOI, both sit before the step.

Pages: [held-as-a-scale](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-bound-floor-signed-held-as-a-scale.png), every trial and each image before against after; [held-over-the-session](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-bound-floor-signed-held-over-the-session.png), by fifths and image by image, with minutes.

### The light

The light from [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py); the level is the median cell's, of the 548 cells followed through all four recordings, each cell over its own mean in the images before DOI ([the-day.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/floor/the-day.json)):

```
the light, image recording after DOI over the one before       x0.82
the light, within the image recording before DOI               x0.87
```

The level, first ten minutes of each image recording, then its last ten:

```
                     images before DOI    images after DOI
as stored            1.049 → 0.958        0.861 → 0.820
floor subtracted     0.914 → 0.931        0.861 → 0.840
```

r over minutes between the level and its field's light, within each image recording:

```
                     images before DOI    images after DOI
as stored            +0.90                +0.52
floor subtracted     -0.34                -0.15
```

Pages: [light-ruler-the-day.png](../../../src/analyses/digital-discriminant-twin/light-ruler-the-day.png), the day on one clock; [floor-and-light.png](../../../src/analyses/digital-discriminant-twin/floor-and-light.png), the floor against the light, minute by minute; [floor-the-day-subtracted.png](../../../src/analyses/digital-discriminant-twin/floor-the-day-subtracted.png), the level as stored and floor subtracted, minute by minute.

## What it rules out, and what it does not

It rules out:

- that about an hour alone, inside the recording before DOI, moves the four families that carry DOI's change as far as DOI does: 0.00 to 0.06 bits against 0.18 to 0.58;
- that identification's fall is a slide within a recording: 2.4 points across the one before DOI, flat across the one after (73.6%, 74.9%), against 18.3 at DOI; read as a scale, held drifts down 4 nats across the one before DOI and comes back 6 across the one after, so the gap narrows inside the recording after DOI and does not come from it;
- the light, for four of the five most distorted trials after DOI: they sit at the recording's usual light ([chapter 6](06-the-shutter-single-trial-metamers.md)).

It does not:

- reach the hours between the recordings, the injection among them: its halves are about 54 minutes apart inside one recording, the image recordings 3 hours 8 minutes apart across the injection;
- match its halves on images as before against after does (50 and 50, none shared), so time alone carries an image-set difference with it;
- read time inside the recording after DOI on the texture statistics (identification only);
- tell DOI's part of the change in grey levels and phase from an hour's drift: there before against after reads no more than time alone (grey levels 0.11 against 0.09; phase 0.11 against 0.17);
- rule out the light on one trial: the dog's 8th repeat after DOI, one of the five most distorted, sits on a one-trial dip ([chapter 6](06-the-shutter-single-trial-metamers.md));
- take time out of before against after anywhere in this dataset. With one image recording on each side of the injection, any separation inside it would rest on an assumption about how time acts across the gap (my reading).

## Next

- The step in held after DOI, near its 65th minute: running and pupil per trial, the same fifths, to tell a change of state from the drug's own time course.
- The spontaneous recordings, 12-2 and 17-1, either side of the injection and nearer to it; their middles are 54 minutes apart, the span of the halves before DOI. Doug pointed to them for the light's continuity across the day, 2026-12-09: *"If you need continuitty for the correction, you'll need the spontaneous recordings."* Their samples' metamers on the floor data, read by the same statistics and LDA, would give DOI's change with less of the day on top; the floor dataset does not yet hold them ([chapter 2](02-cleaning-the-lens-the-floor.md)).
- A curve, not halves: each held-out trial's score on the image-out axis against its minute, before DOI and after, from the kept scores ([image-out-scores.npz](../../../src/analyses/digital-discriminant-twin/investigate/image-out-scores.npz), in the order shown) and each trial's index in the kept statistics ([5-seeds-cuda-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/features/5-seeds-cuda-no-map-floor.npz)). Doug, 2026-10-07: *"A timeseries of 4 is a terrible timeseries"*.
- A second dataset (chapter 14): its own drift and its own hours between recordings; whether the same families move the same way there.
- A saline injection: none in our data. Both DOI studies in our library record saline-injected mice beside DOI-injected ones ([Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md); [Skyberg et al. 2025](../../papers/niell--skyberg~~doi-and-active-vision-in-freely-moving-mice-2025/.cover.md), a preprint).
- His twin with a sense of time (The idea, above): it would read time inside each recording beside DOI; at the injection both would still change together (my reading).
