# Spontaneous metamers: blank or patterned

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-11, making this the first priority:

> *"Listen, can you prioritize doing the spontaneous instantaneous metamer analysis on a twin that is trained with the 100 blank images, and also one that has our current drift currection. And then we compute instantaneous metamers using a twin only trained on DOI- image-evoked? We can add a spontaneous-metamers-v2 project, so we can put the new twin technology in there"*

The result he is after, the same day:

> *"You can see how we generated figures. If we can show, in a way contrast can be compared, that the global metamer of each looks blank, but the instantaneous ones look very different (starting from noise and starting from the blank screen as the base image to generate from!) we would have a solid result"*

And what comes second, the same day:

> *"Update the book, and just put some priority on that one. As a second, work on the envelope correction, - you can make a digital-twin-resolution analysis folder and then an envelope-correction report to see if we can make a better twin with better metamers. If we succeed, we can use that twin there too"*

The question is from his note of 2026-12-10: *"wee if we get instantaneous metamers that are blank versus patterned"*. Both spontaneous recordings were made in front of the 127.5 grey screen (Jake, via Doug, 2026-11-12), so every sample's stimulus was blank.

My reading (mine):

- Three twins, each trained on the image recording before DOI, on the cells followed into both spontaneous recordings (*"The match is three recordings"*, 2026-12-10):
  1. with the 100 blank images: 100 samples of the spontaneous recording before DOI, each taught as the twin's response to that screen;
  2. the same on the data with our current drift correction, the floor subtracted ([chapter 2](02-cleaning-the-lens-the-floor.md));
  3. only trained on DOI- image-evoked: no sample taught.
- A fourth, if the envelope correction makes a better twin ([chapter 4](04-one-correction-a-model-of-the-data.md)). I read "there" as here.
- The global metamer: one metamer of a recording's samples averaged. "Of each": each spontaneous recording, under each twin. An instantaneous metamer is one sample's own, a sample being one 0.5 s window of neural activity.
- Two starts: noise, and the blank screen as the base image.
- "A way contrast can be compared": every tile on one grey axis, none rescaled.

So the page: each recording's global metamer beside its instantaneous ones, for each twin, from both starts.

## Where it stands

**Status:** building

The analysis is [spontaneous-metamers-v2](../../../src/analyses/spontaneous-metamers-v2/.cover.md), his name for it. It was built and reviewed on 2026-12-10 as spontaneous-metamers.

The first run started on the box on 2026-12-11 at 02:12, `run-20261211-0212-spontaneous-v2-quick-look`: every one of the 5,837 instantaneous metamers by twin 1, from the recipe's start, about 65 minutes. It is **not home**, so there is no result.

- Built, not run: twin 2 and its sets. Its floor-subtracted spontaneous samples were made on this computer on 2026-12-11.
- Built today in the working tree, uncommitted and not run: the four starts, the page he asked for with its global metamers, the mean of k samples, and fixes from the review.
- Not on disk as I write: twin 3 on the floor-subtracted data.

## The account

Every part is a set of variants, each built and read on the same pages (*"We explore everything!!"*, 2026-12-10). The commands and where files go are in the [analysis cover](../../../src/analyses/spontaneous-metamers-v2/.cover.md), which predates today's build.

### The twins

```
    his words                       data                          cells   where it stands
1   the 100 blank images            as delivered, the sine map     622    exists (grey-screen-100); the first run is its
2   our current drift correction    floor subtracted, no map       715    built, not trained
3   only DOI- image-evoked          as delivered, the sine map     622    exists; its metamers of every sample are stored
                                    floor subtracted, no map       715    to build: twin.py always teaches the 100
4   "that twin"                     the envelope correction's        -    waits on chapter 4
```

- Each is five seeds as one ensemble, FEV 0.15, the pipeline's architecture and the lab's trainer.
- None has a DOI input: the reader is held at the literal before DOI and only the activity varies ([chapter 1](01-the-microscope.md)).
- A sample after DOI is read on two scales, both made. Its own day's, which 548 of the 622 cells and 631 of the 715 have: **a forced subset**, asked in every set. Or the image recording before DOI's: all cells.
- Twin 3 has the cells of the taught twin on the same data, so the two differ in the 100 samples alone.

The code: [quick_look.py](../../../src/analyses/spontaneous-metamers-v2/quick_look.py) (twin 1), [twin.py](../../../src/analyses/spontaneous-metamers-v2/twin.py) and [spontaneous_samples.py](../../../src/analyses/spontaneous-metamers-v2/spontaneous_samples.py) (twin 2), [photographs.py](../../../src/analyses/spontaneous-metamers-v2/photographs.py) (the one maker), [global_and_instantaneous.py](../../../src/analyses/spontaneous-metamers-v2/global_and_instantaneous.py) (his page), [blank_or_patterned.py](../../../src/analyses/spontaneous-metamers-v2/blank_or_patterned.py) (the other pages and the readings). For twin 4: [envelope.py](../../../src/analyses/digital-twin-resolution/envelope.py), not yet run.

Other variants are a line each in the cover's *Later, not built*. At his word only: counts other than 100, mouse 34452, and [Sprint 24](../projection/24-sprint-24--the-instantaneous-metamers.md)'s pipeline run.

### What each twin develops

Two runs, for each twin, scale and start:

- Every sample, 5,837 targets: the twin's own answer to the screen, the 100 taught samples, the 2,322 other samples before DOI (held out), the 2,422 after DOI, and 992 single image trials before DOI.
- The page's sets, about 510 targets:
  - each recording's global metamers: of the whole recording, and of its second half, which before DOI was shown to no twin (Erin's grant Figure 5 took that half);
  - 96 instantaneous samples of each recording, evenly spaced in time;
  - the mean of k samples, for k = 1, 4, 16, 64 and all;
  - those three again with each sample's values scrambled across the cells;
  - the twin's own answer to the screen, and the seven reference images' repeats averaged beside their single trials.

### The starts

```
recipe       a grey blank at the images' mean, 114.8 of 255           the first run
screen       the 127.5 screen itself, 0.2015 in the twin's pixels     built today
noise        one draw a picture, seeded by the sample's index         built today
same-noise   one draw for every picture, the lab's seed 0             built today
```

- His "the blank screen as the base image" I read as the screen the mouse saw. The recipe's own blank is 12.7 grey levels darker. Both are made.
- The noise is the lab's start for MEIs: standard deviation 1 in the twin's pixels, 63 grey levels. Its size is a variant.
- One draw a picture is the builder's glue (ours), with a check against the pipeline's `cobos_batch` ([synthesis.py](../../../src/pipelines/metamer/synthesis.py)) on a toy twin.

### The pages and the readings

- His page: a row a recording, its global metamers first, then ten instantaneous ones in time order; under them the known ends. Every tile on one grey axis: the monitor's black 0 to white 255, centred on the screen, a constant never computed from a metamer. One page for each twin, scale and start, and a summary with the twins side by side.
- Beside it: a page of the mean of k, and sheets of 100 tiles a set.
- An extra page, built as never the lead: each metamer's own contrast, the standard deviation of its pixels inside the window the cells read. Whether that number is reported is his ruling.

Read three ways, each against its minute:

1. By eye first. His reading of a picture stands over mine.
2. Features: Portilla & Simoncelli's statistics of each metamer alone, read in bits by the imaginary-representation report's LDA, held out ([chapter 7](07-what-the-distortion-is.md)'s instrument). Here without the per-crop standardisation (ours), so how much is drawn stays in.
3. On the activity: identification as [chapter 8](08-holding-the-image.md) runs it, the 127.5 screen added to the 100 test images (ours).

### The published grounding

Read in the library:

- [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md), the recipe: "we feed a blank initial image to the encoding model" ([methods](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/04-methods.md)). Its [Figure S2](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/14-sup-fig-s2-trial-consistency.md) is "from a single recording trial" where the main text's are "from responses averaged over many trials": the published pair of instantaneous and averaged. Averaging a whole recording of rest is the pipeline's, and ours.
- Noise starts: [Walker et al. 2019](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md) "start with a Gaussian white noise input image" and warn of "high frequency noise that can vary significantly with the starting image and can obscure the generated image". [Chapter 9](09-the-edit-to-the-literal.md) has the others, and what a start does to a metamer.
- [Shin et al. 2025](../../papers/adesnik--shin~~recurrent-pattern-completion-drives-sensory-inference-2025/.cover.md): with no stimulus on, activating the V1 cells that encode an illusory contour gave activity that a decoder trained on visual responses read as that contour (median 0.372, chance 0.25). Here the twin is the model of visual responses.
- [Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md): DOI moved evoked rates more than saline did (L2/3, p 0.005), and spontaneous rates no more than saline. Rates, not patterns.

To fetch next, unread:

- Portilla & Simoncelli 2000 and Kay et al. 2008: approved on 2026-12-10, not yet in the library.
- On spontaneous activity and the patterns images evoke, from the [reference list](../../papers/histed--deveau~~recurrent-networks-encode-natural-statistics-by-sequence-filtering-2025/09-references.md) of the library's Deveau, Zhou et al. 2025: Kenet et al. 2003 (Nature 425), Berkes et al. 2011 (Science 331), Luczak, Barthó & Harris 2009 (Neuron 62), Han, Caporale & Dan 2008 (Neuron 60), Stringer et al. 2019 (Science 364).

### Where it runs, and its size

Everything on David's box; here, only pages from what the box made.

```
the page's sets: one twin, scale and start     about 510 metamers     about 6 minutes
  for three twins, two scales, four starts     24 runs                about 2.5 hours
every sample: one twin, scale and start        5,837 metamers         1 to 1.2 hours
  its scrambled end                            as many again
a twin, five seeds                                                    about 10 minutes
```

The rates are the box's: 0.59 s a metamer on 548 cells ([every.json](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/every.json)), 0.74 s on 1,074 ([the hallucination-hunt log](../../../runs/run-20261210-0004-hallucination-hunt/log.txt)).

Where it stops: each run, when its pages are made and its known ends read; the whole, when Doug has looked at the pages.

## Potential, and what could break it

### What it could add

Mine:

- The nearest our data come to his objective. Only the grey screen was shown, so what a sample after DOI develops into beyond the screen was not on the screen.
- A page to judge each lens by, blank and patterned ends both on it ([chapter 17](17-quantifying-the-microscope.md)).

### The known ends that decide it

Mine:

1. Scrambled samples: each sample's values permuted across the cells, so it keeps its values and loses which cell carried which. Built, not run. If their instantaneous metamers are as patterned as the real ones, the pattern is what the twin draws for any activity of that size.
   - Its limit: a scrambled sample also loses each cell's own level. A second end would keep it: each cell's samples permuted in time within its recording (ours, novel; not built). The global target is then unchanged exactly; only which cells are active together is lost.
2. The mean of k samples, k growing: how blank a picture gets by averaging alone. Built, not run, real and scrambled.
   - One image's repeats averaged, beside its single trials: there the samples share a picture, and averaging should keep it.
   - Not built: the same series over single trials of different images, each certainly a picture. If their mean also develops into a blank, a blank global metamer says nothing of what the moments carry.
3. The twin's own answer to the screen, developed from each start: the blank of that start.
4. Time alone: one recording's first half against its second.

### What could break it

Mine, each with its guard.

#### Blank by teaching

Under its Poisson loss, the twin's best single answer to 100 different samples is their mean:

```
g  =  ( r₁ + r₂ + … + r₁₀₀ ) / 100
```

- g: the twin's answer, for one cell, to the grey screen;
- rᵢ: that cell's activity in the i-th taught sample.

The picture: a hundred different samples are shown as answers to one screen, and the twin can give a screen only one answer. Exact for the loss on the 100 alone. Measured on twin 1: its answer follows the mean of its 100 at r 0.991 over 548 cells ([research notes, chapter 8](../research-notes/08-metamers-of-what-was-on-the-screen.md)).

- The global metamer before DOI is blank largely by teaching: the held-out half's mean follows the taught mean at r 0.948, where the recording's own two halves follow each other at 0.962.
- A single sample is not blank by teaching, a taught one included: each differs from g, and its metamer has to draw the difference. The one tile blank by construction is the twin's own answer to the screen.
- "Blank" means "like rest before DOI". His words of 2026-11-20 are in [Doing Science on Altered States](../doing-science-on-altered-states/.cover.md): the protocol is named spontaneous activity, not emptiness-evoked activity.

So the taught 100 are an end, never a result. The test is the held-out samples before DOI and the samples after DOI. Of the 2,322 held out, the first half's sit half a second from taught ones; the second half, 1,211 samples, was shown to no twin.

#### The start

From noise, a blank does not come out blank. On twin 3 the twin's own blank came back from three noise starts as noise, by my eye, while it reinvoked its target at r 0.98 (Results). Guard: on every page, the twin's blank from the same start; from noise, "blank" means "like that tile". Outside the window the cells read, a picture stays at its start: a square, a known look.

#### Scale and gain

The scale alone moves the answer. On the recorded activity, 548 cells, on the axis from rest before DOI to image-evoked before DOI, rest after DOI lies at a median of

```
on its own day's scale                           +67 bits    2,422 of 2,423 samples on the image-evoked side
on the scale of the image recording before DOI   -59 bits    on the side of rest
```

([numbers.json](../../../src/reports/imaginary-representation/artifacts/feature-spaces-lda/numbers.json)). From before DOI to after, the raw amplitude under images fell to 0.82 and at rest to 0.95 ([the earlier analysis](../../../src/analyses/spontaneity-and-emptiness/.cover.md), 2026-11-19); a sample's own day's scale divides by the first. Guard: both scales on the page.

#### DOI, time and the light

DOI and time are confounded by design: one spontaneous recording each side of the injection, started 54 minutes apart ([lab.json](../../../src/analyses/recording-quality/artifacts/33977-suite2p/lab.json)).

- The light fell ×0.91 from one to the other (each field's intensity above zero, 0.907 to 0.916 over the four fields).
- Within the recording after DOI, the median cell's floor-subtracted level rises from 0.619 of its mean in the images before DOI, in the first ten minutes, to 0.671 in the last, and follows its field's light at r −0.74 over minutes (548 cells; [the-day.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/floor/the-day.json)).

The minute curve shows how the samples change. It cannot say whether the drug, the time or the light changes them ([chapter 15](15-time-and-doi.md)).

#### The instrument's own failures

- What the twin cannot take in. Its only input is the image; activity the screen does not drive is drawn as pixels, or not at all. Twin 1's global metamer after DOI reinvokes its target at r 0.49, against 0.95 before DOI (Results). Guard: the reinvoke on every page.
- The lens. On the floor-subtracted data a third of rest is exactly zero (Results), so a blank row under twin 2 could be the lens and not the teaching. Guard: twin 3 on the same data.
- The LDA's two ends are the taught samples and the image trials: it reads rest-like against image-like, not blank against patterned.

## Results

None yet from this plan: the first run is not home.

What exists bears on the result he is after. All of it is mouse 33977, the delivered data on the sine map, each sample on its own day's scale, 548 cells asked. The readings of pictures are by my eye; his stand over mine.

#### Global metamers, twins 1 and 3

[grey-trained.png](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/figures/grey-trained.png), Erin's grant Figure 5 ([figures.pdf](../../../src/reports/erins-grant/figures.pdf)): one grey axis, the window the cells read, the recipe's start.

```
                          before DOI, the second half    after DOI
twin 1, taught the 100    flat grey          (0.95)      dark blobs, bright streaks   (0.49)
twin 3, taught none       light, streaked    (0.38)      dark blobs, bright streaks   (0.49)
```

In brackets, the recipe's check: the reinvoke, r over the 548 cells between the twin's answer to the metamer and its target ([grey-trained.json](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/grey-trained.json)).

On this data and this scale the global metamer after DOI **does not look blank** to me, under either twin. The request that figure answered asked for it as "weird blobs" ([the report's cover](../../../src/reports/erins-grant/.cover.md)).

#### Instantaneous metamers, twin 3

Every sample of both recordings and every image trial, 10,811 ([every-metamers.npz](../../../src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/every-metamers.npz)); ten of each on one grey axis in [untaught-twin-blank-or-patterned.png](../../../src/analyses/spontaneous-metamers-v2/pages/untaught-twin-blank-or-patterned.png).

- Before DOI: mostly light, with streaks; a few tiles darker and blotched.
- After DOI: dark blobs and bright patches, about as contrasted as the single image trials under them. The first tile, at minute 0, is light like those before DOI.
- The reinvoke, median r over 548 cells: 0.29 before DOI, 0.36 after, 0.48 for image samples (every.json).

#### Starts, twin 3

[classes-cobos.png](../../../src/analyses/metameric-moments/artifacts/33977-suite2p/figures/classes-cobos.png), 2026-11-05: the twin's blank, two samples before DOI, two after and one image sample, each from three noise starts, black, mid-grey and white.

- The same form appears from each noise start and from mid-grey, the noise left around it and over it.
- The twin's blank comes back as noise from noise, and as flat grey from mid-grey.
- The reinvoke is the same from every noise start and from mid-grey to the second decimal: 0.29 to 0.30 before DOI, 0.35 to 0.36 after ([the moments cover](../../../src/analyses/metameric-moments/.cover.md)).

#### On the activity

Floor-subtracted rest, twin 2's 715 cells, read here from the stored files (a check, not kept in the repository). Values exactly zero:

```
rest before DOI             35.6%
rest after DOI              35.1%
image trials before DOI     21.2%
```

Teaching the 100, on the delivered data: validation 0.237 to 0.243 a seed with them, 0.236 to 0.244 without (622 cells; grey-trained.json).

## What it rules out, and what it does not

It rules out, on the delivered data:

- Reading a noise-start tile for blankness on its own. By my eye the twin's blank comes back from noise as noise.
- That teaching the 100 cost the twin its images: validation is the same to the second decimal.

It does not:

- Say whether a single sample is blank or patterned under a taught twin. That run is not home.
- Say that rest before DOI is blank. Its global metamer is blank by teaching.
- Make twin 3 a judge of blank. By my eye its rest before DOI is streaked; beside the taught twins it shows what the teaching changes.
- Say which scale to read rest after DOI on. The two put its median about 125 bits apart.
- Separate DOI from time, the light or the gain.
- Reach the floor-subtracted data for rest, or past mouse 33977.

## Next

1. When the first run is home: its page, for his eye first.
2. Today's build reviewed and committed. Then the page's sets by twin 1 from each start, on both scales: his page, minutes a run.
3. The two floor-subtracted spontaneous files to the box; twin 2 trained; twin 3 on the same data, with a switch in twin.py for no samples; their pages.
4. Every sample from the new starts, and the scrambled ends: hours a run.
5. The statistics by the report's LDA and identification, known ends first; each against its minute.
6. A better twin from chapter 4's correction is read here as a fourth.
7. These metamers are centres for [chapter 13](13-mistakability-maps.md)'s maps too: *"This should work is the blank screen spontaneous metamers (the population or instantaneous right?) maybe we see cooler patterns in the instantaneous even though the center is plain"* (2026-12-10).

A question for Doug: may each metamer's own contrast, the standard deviation of its pixels, be reported as a number beside the pictures?
