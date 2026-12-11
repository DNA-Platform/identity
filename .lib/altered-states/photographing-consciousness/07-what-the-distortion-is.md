# What the distortion is: texture statistics and the report's LDA

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

- *"Okay but you have to start quantifying features of these metamers. We don't correlate the metamers themselves or with the image but you can find features that might be measureable. Maybe you should run LDA?"*
- *"You can but there's tons of overfitting. Check results after you get a match"*
- *"Stop quoting a pile of statistics as one thing!!"*
- *"which ones specifically and what do they mean when put togeyher"*
- *"And these are for textures"*
- *"Ripples,swirls and lattices are great"*

My reading (mine): the distortion he sees after DOI can be named by a published descriptor of form, measured on each metamer by itself and read by a discriminant on held-out trials. What it finds is then said one family of statistics at a time, in the descriptor's own words.

## Where it stands

**Status:** implemented, confirmed

Portilla & Simoncelli's texture statistics tell a single trial's metamer after DOI from one before, every trial held out: 1.09 bits a trial once each image is taken out. **Weak per trial, consistent across images**: a single trial lands on its own side about 7 times in 10, where chance is 5, and each statistic named below moves the same way in about three images of four.

Read in Portilla & Simoncelli's terms, the families that carry it say longer, more regular strokes and fewer corners where edges meet (my reading). Doug, 2026-12-10: *"these are good results. Keep track"*. One twin, one dataset. The analysis's own record is [its cover](../../../src/analyses/digital-discriminant-twin/.cover.md#what-doi-does-to-a-single-trials-metamer-2026-12-10).

## The account

### Where it began

The single-trial metamers ([chapter 6](06-the-shutter-single-trial-metamers.md), [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py)) draw the image in every trial after DOI, more distorted. That is Doug's reading; my first, that some trials lose the image, is withdrawn (Doug, 2026-12-10: *"I don't see any lost images. I do see more distorted ones"*).

The day before, he had ruled out numbers on metamers (Doug, 2026-12-09: *"COrrelation means nothing!!"*). [Doing Science](../doing-science/.cover.md) now records what the two days set:

- nothing that compares a metamer with the image or with another metamer is a finding;
- a feature of each metamer on its own is allowed: from a published descriptor, read by a discriminant in bits, held out, with its known ends first.

### Failed first: measures I built by hand

I first built a ripple, a lattice and a swirl measure for the forms I saw. They failed their known ends before I read DOI with them:

- a grating read as a perfect lattice;
- a blob read as more of a swirl than a spiral.

I deleted them. Nothing below rests on them.

### What is measured

The descriptor is Portilla & Simoncelli 2000's texture statistics, computed by plenoptic 2.1.0's `PortillaSimoncelli`, the Simoncelli lab's released code. The reading behind the choice is in [Research Notes, chapter 7](../research-notes/07-texture-metamers.md). The code is [features.py](../../../src/analyses/digital-discriminant-twin/features.py).

- The crop is 24 x 40 pixels, centred on the window the twin's cells read. It is the largest the twin's 36 x 64 frame allows at two scales (2 scales, 4 orientations, spatial correlation width 5; the published 4 scales and width 7 do not fit). That gives 216 statistics.
- Each crop is first set to mean 0 and standard deviation 1, so the statistics are the metamer's form, not its size (ours).
- Images go in one at a time, because plenoptic 2.1.0 mixes the images of a batch.
- The statistics average over the crop and keep no layout: they are texture statistics. On the one window the cells read, they are one pooling region of Freeman & Simoncelli 2011's model.

The metamers are one per single test trial of the 100 test images shown in both recordings: 992 trials before DOI, 971 after (`instantaneous.py --all`).

- The twin takes DOI as his DOI neuron (0 before DOI, 1 after), with no map, on the pair's 1,074 cells at FEV 0.15 of the floor-subtracted 33977 Suite2P data, five seeds as one ensemble.
- The recipe is [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)'s, as the metamer pipeline runs it.
- Both recordings are read at DOI-, the literal.

### How it is read

My first discriminant was PCA then Fisher's, split by image (features.py). Its axis's look disagreed with the report LDA's, so it is not read. The file is kept for the statistics.

The discriminant read is the LDA *"we did when working in imaginary representation report"* (Doug, 2026-12-10). It is imported from [discriminant.py](../../../src/analyses/discriminant-analysis/discriminant.py) (`fitted`, `blocks`), as the [imaginary-representation report](../../../src/reports/imaginary-representation/.cover.md) runs it:

- scikit-learn's `LinearDiscriminantAnalysis`, solver lsqr, Ledoit-Wolf shrinkage, equal priors;
- each recording's trials held out in five contiguous blocks, in the order shown, each block scored by the discriminant fitted without it;
- a trial's score is its log posterior odds in bits, toward after DOI. A reading's number is the bits a held-out trial gives toward its own recording, averaged over both.

The test images were shown in the same order in both recordings, each image's repeats back to back. So for 97 of the 100 images, one held-out block contains all of that image's trials in both recordings, and the fit that scores them never saw the image. I checked this from the trial order kept with the statistics.

It is drawn as that report's two-histogram figure (Doug, 2026-12-10: *"It should be blue before and red after. Check the imaginary repersrntation project"*). The code is [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py).

As measured, each statistic is z-scored over both recordings. The known end is time alone: the recording before DOI, its first half against its second.

### The image taken out

Most of the statistics' spread is which image a trial showed. So I took each image out: each trial's statistics less its image's mean over both recordings' trials, no label used, then the same LDA (ours; Doug, 2026-12-10: *"Maybe with teh texture statistics we can get a better LDA"*; *"ANd that will help us produce a figure like that"*). Its zero is the labels shuffled within each image.

[along.png](../../../src/analyses/digital-discriminant-twin/investigate/along.png) lays out each reference image's single trials, both recordings, in the order of these held-out scores, so no trial helps place itself. Its first version was ordered by the as-measured LDA fitted on every trial, not held out. Doug, 2026-12-10, of the along figure: *"Wait this figure is great. I see it in the right half. You can see the images look distorted with patterns"*.

### Which families, and what they mean together

Doug, 2026-12-10: *"Stop quoting a pile of statistics as one thing!!"*; then *"There's something there! Okay go for it"*.

[families.py](../../../src/analyses/digital-discriminant-twin/families.py) reads the same LDA on each family alone and on all but each, with time alone beside each. The families and their meanings are Portilla & Simoncelli's own (2000, section 2.5, pp. 16-17):

- grey levels (marginal statistics): their mean, spread, skew, kurtosis and range, given no further meaning;
- spatial frequency and regularity (raw coefficient correlation): "the salient spatial frequencies and the regularity (linear predictability) of the texture, as represented by periodic or globally oriented structures";
- edges, bars, corners (magnitude statistics): "structures in images (e.g., edges, bars, corners)";
- edges or lines, shading (cross-scale phase): they "distinguish edges from lines, and help in representing gradients due to shading and lighting effects".

I also read the magnitude family in three parts, named in my plain words: how far each edge's energy extends; orientations together (corners, crossings); scales together (sharp structure across scale).

Then each statistic image by image: each image's median over its trials after DOI against its median before, a Wilcoxon signed-rank test over the 100 images, Benjamini-Hochberg at 0.05 over the 216 statistics.

### By eye

Doug, 2026-12-10: *"You say you see it. Can you show me what you see by eye?"*

[exemplars.py](../../../src/analyses/digital-discriminant-twin/exemplars.py) shows four reference images. For each, the two single-trial metamers most like before DOI and the three most like after, chosen by the held-out image-out scores, not by me. The words under them are mine, by eye, never tallied.

### Beside identification

[Chapter 8](08-holding-the-image.md) asks whether a single trial's activity still picks out its own image: the twin's identification among the 100 test images, on the activity, not the metamer. Its measure is yes or no, the trial's own image ranked first or not; the method and its source are in that chapter. I set the two side by side, trial by trial: do the trials not identified sit elsewhere on this axis?

### His reading

Doug, 2026-12-10: *"If there is an effect in theese metamers, it is weak"*. And, of these results: *"these are good results. Keep track"*.

## Results

### Before DOI against after, every trial held out

```
                                          bits a trial   on their own side
the image taken out                           1.09       72% before, 69% after
as measured                                   0.80       68% before, 65% after
the image taken out, labels shuffled         -0.03       48%
  within each image (its zero)
time alone, as measured                       0.22
  (before DOI, first half against second)
```

Measured on Portilla & Simoncelli's 216 statistics of 992 single-trial metamers before DOI and 971 after, over the 100 test images.

- [lda-metamers-image-out.png](../../../src/analyses/digital-discriminant-twin/investigate/lda-metamers-image-out.png): the reading.
- [lda-metamers.png](../../../src/analyses/digital-discriminant-twin/investigate/lda-metamers.png): as measured.
- [statistics.png](../../../src/analyses/digital-discriminant-twin/investigate/statistics.png): the eight statistics the as-measured LDA leans on most, one at a time, beside the two halves before DOI.

### Which families

```
LDA on one family alone, as measured        statistics   bits (own side)   time alone   all but it
every statistic                                  216       0.80 (66%)          0.22          -
grey levels                                       13       0.11 (57%)          0.09        0.79
spatial frequency and regularity                  39       0.41 (65%)          0.03        0.70
edges, bars, corners                             132       0.65 (66%)          0.08        0.48
  how far each edge's energy extends             104       0.58 (67%)          0.06        0.62
  orientations together: corners, crossings       12       0.20 (59%)          0.04        0.79
  scales together: sharp structure                16       0.18 (60%)          0.00        0.79
edges or lines, shading                           32       0.11 (56%)          0.17        0.78
```

Measured on the same trials with the image left in; time alone is the same family on the recording before DOI, first half against second. Page: [families.png](../../../src/analyses/digital-discriminant-twin/families/families.png); the numbers: [families.json](../../../src/analyses/digital-discriminant-twin/families/families.json).

- Spatial frequency and regularity give 0.41 bits and how far edges extend 0.58, against 0.03 and 0.06 for time alone.
- Without the magnitude family, every other statistic together gives 0.48 bits.
- Grey levels give 0.11, about what time alone gives them (0.09); phase gives 0.11, less than time alone (0.17).

### Image by image

```
images of 100 with more of it after DOI than before (50 = no change)
how far one orientation's edge energy extends, fine scale               75
smoothness at a small shift (frequency and regularity), coarse scale    74
corners, crossings: two orientations' edges together, fine scale        23   (77 with fewer)
edges aligned across the two scales, fine scale                         25   (75 with fewer)
```

Measured on each image's median over its single trials after DOI against its median before; each row is the statistic of its kind that moved in the most images. 76 of the 216 statistics pass Benjamini-Hochberg at 0.05. The page names every passing kind and scale in plain words, those of the grey-level and phase families too: [statistics.png](../../../src/analyses/digital-discriminant-twin/families/statistics.png).

On that page the phase family's edge-or-line statistic, fine scale, is higher after DOI in 75 images too; as a family, phase tells before from after no better than time alone (0.11 against 0.17 bits, above).

Together, my reading in Portilla & Simoncelli's terms: **longer, more regular strokes and fewer corners where edges meet**.

### By eye

My words, under the trials the axis chose ([what-i-see.png](../../../src/analyses/digital-discriminant-twin/investigate/what-i-see.png)):

- the beetle (image 90657): "after DOI the stripes run on past the beetle, across the window, longer and more of them; in one trial they curl into loops";
- the clock (93269): "after DOI the dial becomes a regular lattice of bright dots, and repeated parallel streaks appear beside it";
- the sunglasses (14089): "after DOI the lenses fill with parallel stripes, and diagonal streaks cross the cheek";
- the dog (29621): "after DOI the body is smoother and broader and its edge detail goes; in one trial a band folds round in a curve".

Every trial of all seven reference images along the axis: [along.png](../../../src/analyses/digital-discriminant-twin/investigate/along.png). Doug's reading of it, in the account above, stands over mine.

### Beside identification

```
image-out score, median bits toward after DOI
              identified             not identified    Mann-Whitney U
before DOI    -1.14  (918 trials)    -0.01  (74)       p 9e-7
after DOI     +0.80  (721)           +1.84  (250)      p 8e-10
```

Measured on the held-out scores ([image-out-scores.npz](../../../src/analyses/digital-discriminant-twin/investigate/image-out-scores.npz)) against the twin's identification ([twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz)), trial by trial. "Identified" means the twin ranks the trial's own image first among the 100, [chapter 8](08-holding-the-image.md)'s measure ([its page](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-identified.png)). The test is two-sided, within each recording.

The trials not identified score more after-like, before DOI and after.

### Not read

- The ripple, lattice and swirl measures: they failed their known ends and were deleted.
- My PCA-then-Fisher discriminant in features.py, with its readings: its axis's look disagreed with the report LDA's.

## What it rules out, and what it does not

It rules out:

- Which image a trial showed. Each image is taken out first, and with the labels shuffled within each image the reading is -0.03 bits.
- The metamer's size. Each crop is set to mean 0 and standard deviation 1.
- A fit to the trials scored (Doug, 2026-12-10: *"tons of overfitting"*). Every score is held out, and for 97 of the 100 images the fit never saw the image it scores.
- A few images. Each statistic named above moves the same way in about three images of four.
- Time within the recording before DOI, for the four families that carry it (spatial frequency and regularity, and the magnitude family's three parts): alone, they give 0.00 to 0.06 bits there, against 0.18 to 0.58 for DOI.

It does not rule out:

- Time across the day. DOI and time are confounded by design, one recording each. Time alone is measured only within the recording before DOI.
- That part of the after-like texture is what the twin's recipe draws for a trial the twin does not identify. Those trials score more after-like in both recordings. The four medians lean against "only that": identified or not, after DOI sits about 1.9 bits further toward after than before (identified +0.80 against -1.14; not identified +1.84 against -0.01). Before against after within the identified trials, or within those not identified, is not tested on its own.
- Where. The statistics average over the crop: they say what kind of structure, not where it lies.
- Another twin or dataset. This is one twin, on 33977. Doing Science names three checks before a separation is a result: each heavy feature alone, the ends by eye, another twin. The third is not done.

## Next

1. Read before against after within the identified trials alone (918 before, 721 after), the LDA refitted on them and held out: does the after-like texture remain when every trial's image is identified?
2. The same reading on another twin, Doing Science's third check.
