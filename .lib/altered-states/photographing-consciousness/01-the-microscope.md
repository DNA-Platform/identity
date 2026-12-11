# The microscope

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

> *"I want you to think of what we are doing as increasing the resolution of a microscope. It is a type of microscope
> where you take a picture of an active brain, and then develop the photo through a process that converts the image of
> the actiev brain into an image of what it represents. We need a lens on that camera that is as high resolution as
> possible, and that is why it is a microscope. Does that make sense?"*

> *"We finally have instantaneous metamers that look like what they are supposed to look like! That is us having a
> good microscope."*

> *"And you have your objective. Take a photograph of hallucination"*

> *"To photograph hallucination is to photograph consciousness."*

The same day, asked whether "this method" meant the current settings (the floor-subtracted data, no map, FEV 0.15):

> *"Yes technically, though this method is spread out over how we build the twins, integrate DOI in one or two, how
> we generate metamers, and everything around that. The architecture of the twin, normalization of data etc... That
> all works togetehr"*

The same day, asked to pick one reader:

> *"Haha you don't get this project if you think you can narrow that. We explore everything!! That's why we have a book
> with many many ideas. I told you we are building a microscope. You asked me: oh which version is complete? ITS
> NOT!!"*

And the same day, on how to quantify it:

> *"You keep trying to limit everything. How do we quantify the ability to photograph a hallucination? Do we have that?
> No we don't! But we do know some basic things. We should come up with one standard visualization that at least
> quantifies what we know. And we could add others. Can we quantify MEI detail? Can we quantify DOI- metamer
> naturalness? We haven't figured that out yet. And then we are really early days at DOI+ discrimination"*

My reading: the microscope is **the whole chain, judged as one instrument** by the photographs it develops, and the
first judge of its resolution is his eye on single-trial metamers. The objective is a photograph of hallucination,
which by his words of 2026-12-08 can appear only against the literal before DOI.

What his stance sets for this book, as I take it:

- the microscope is **never complete**, and no version of it is the one;
- every part is a set of variants, each built and scored on the whole chain's photographs, and none is dropped;
- how to score them is his open question. One standard visualization of what we already know comes first, others
  beside it: [chapter 17](17-quantifying-the-microscope.md).

## Where it stands

**Status:** frame

This chapter frames the book: what the microscope is, its parts, and what it is for.

As of 2026-12-10 the microscope in use is the chain whose instantaneous metamers he called a good microscope: the
floor-subtracted Suite2P data of mouse 33977, no map, FEV 0.15 (1,074 cells), his DOI neuron at 0 and 1, Cobos's
recipe, one metamer a single trial, the twin held at DOI 0. The first photographs of the activity after DOI are taken
with it. It is one version, and not complete: each of its parts has variants still to build and score.

The parts in use, and what each has given, are chapters 2 and 5 to 8. Chapters 3 and 4 are two more corrections of the
data, waiting on his word. The other ideas, and the questions around them, come after, one chapter each.

The table of contents catalogues them, as he set it when he asked for the book: *"We can use the table of contents to
catalogue the ideas and keep track if they have been implemented, confirmed or denied, a bit about where we are at"*
(2026-12-10). It is also the book's to-do list. Each row carries its chapter's status, so what is to do, building or
waiting on Doug is read there. His note of 2026-12-10, *"put on todo list"*, is kept as
[chapter 16](16-spontaneous-metamers.md).

No number yet quantifies the ability to photograph a hallucination (*"Do we have that? No we don't!"*);
[chapter 17](17-quantifying-the-microscope.md) is building the standard visualization he asks for.

## The account

### Asked for since November

The microscope was asked for before it worked. On 2026-11-03 Doug named two parts of it, which
[Doing Science, chapter 1](../doing-science/01-the-scientist-and-the-assistant.md) records as its two lenses (an older
sense of the word than this book's): image space, where MEIs and metamers *"translate the neural activity"*, and
information theory, *"the essential tools that need to be purified to create the sort of microscope that we need for
visualizing the aspect of hallucination that might be legible when looking at mouse v1"*.

The same day he set what a change to it owes: *"Changes in representation are free because that is just a microscope
... But when there is a parameter that you choose that could really change the result, without justification you are
in danger of overfitting"* ([Doing Science, chapter 2](../doing-science/02-no-bad-science.md)).

On 2026-11-06 my first microscope failed its own check. A linear reading of the twin at the blank screen took up no
more of the change from one image to the next than of the change between two repeats of one image (a median 0.3% of
either step, each cell in its noise units). So from one sample of activity to the next it could not tell a change of
image from noise.

What it had to be, I wrote then, was the metamer of each sample of activity, by the published recipe
([my notes, section 15](../../theory/subjective-identity/notes.md#15-annotation-the-subjective-as-the-work-of-understanding-2026-11-06);
[A14, the real microscope](../../theory/subjective-identity/analyses.md#a14-the-real-microscope)).

### The camera, part by part

1. The photograph: the two-photon recording of mouse V1. Mouse 33977 in the lab's Suite2P processing (segmentation 19,
   spike method 7): the image recordings before DOI (session 12, scan 1) and after (session 17, scan 3), and the
   spontaneous recordings 12-2 and 17-1
   ([33977-suite2p.toml](../../../src/pipelines/digital_twin/configs/33977-suite2p.toml)).
2. The developer: the digital twin and the metamer recipe, the process that turns recorded activity into an image of
   what it represents.
   - The twin is the lab's Lurz/Sensorium core and Gaussian readout
     ([Lurz et al. 2021](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/.cover.md)), trained
     by the lab's trainer at the pipeline's `MODEL_CONFIG`
     ([train.py](../../../src/pipelines/digital_twin/twin/train.py)), five seeds as one ensemble. `MODEL_CONFIG` is the
     Lurz/Sensorium config with one change of ours, at his word (first asked for 2026-10-08): the hidden kernel 7 to
     13, so the core reaches 45 pixels instead of 27. Here it is one network on both image recordings with DOI as an
     input. The join and the DOI channel are ours, marked GLUE in
     [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py).
   - The recipe is Cobos et al. 2022's
     ([paper](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)): the image the twin
     needs to produce the recorded response. A grey blank start, each cell's squared error in its own standard
     deviation, step 100, 1,000 steps, the gradient blurred 1 pixel for Suite2P
     ([synthesis.py](../../../src/pipelines/metamer/synthesis.py), `cobos_batch`).
3. The lens: everything between, set together.
   - The correction of the data: each cell's floor, Suite2P's sliding baseline of its responses, taken off them. It
     is the step the lab's spike method skipped, applied by us after the fact
     ([floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py);
     [chapter 2](02-cleaning-the-lens-the-floor.md)).
   - The normalization and the twin's settings: no map, the lab's NeuroNormalizer, each cell's responses over its
     standard deviation, here one standard deviation across both recordings (ours); the cells found in both
     recordings and cut at the lab's FEV 0.15, 1,074 on the floor-subtracted data
     ([chapter 5](05-the-lens-settings-the-sweep.md)).
   - How DOI enters: in one twin, as an input (his DOI neuron, 0 before DOI and 1 after), or in two twins, one for
     each recording.
   - The recipe's settings, its blur among them.
   - The shutter: one metamer a single trial, never the average over an image's repeats
     ([chapter 6](06-the-shutter-single-trial-metamers.md)).
   - The reading: the twin held at DOI 0, the literal before DOI, for the activity before DOI and after.

My reading of where the twin and the recipe sit, since each appears twice: as processes they are the developer; how
each is built and set is part of the lens.

### Read against the literal (2026-12-08)

On 2026-12-08 Doug set what a photograph of the activity after DOI is read against: *"A subjective thing can only
appear relatively"*; *"without the comparison to non-DOI, if a hallucination is lossless, it can be removed by the
model"*.

A twin that reads the after-DOI activity at DOI+ can undo what it learned DOI does. So **the twin is held at DOI 0**
for both recordings, and only the activity varies
([preview.py](../../../src/analyses/digital-discriminant-twin/preview.py), its readings).

### The lens, chosen by eye (2026-12-09)

His DOI neuron twin on the floor-subtracted data at nine settings, on one page: one map or none, the cells cut at FEV
0.15, 0.175, 0.2 or 0.25, and his neuron at 0/1 or −1/+1. Doug, 2026-12-09: *"What if we turned the FEV up to 0.2? Or
0.175? 0.25? ... look at the metamers by hand"*.

By my eye, as reported to him:

- no map draws the sharpest metamers;
- a higher cut sets DOI+ further from DOI- but blurs DOI- with it, fewer cells constraining the image less;
- −1/+1 draws what 0/1 draws.

Recommended to him, and used since: 0/1, no map, FEV 0.15
([sweep.py](../../../src/analyses/digital-discriminant-twin/sweep.py)). The other eight settings stay variants of the
lens, to be scored beside it.

### The shutter (2026-12-10)

He read the metamers of each image's averaged responses as the same before DOI and after, and saw why that could be:
*"I'm actually not surprised that the metamers are the same because hallucinations might be independent of the image
so they average out"* (2026-12-10). So one metamer for every single test trial
([instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py)).

The instrument's check came with it: each trial's values shuffled across the cells, so the target keeps its values and
loses its pattern.

His reading of the single trials: *"I don't see any lost images. I do see more distorted ones"* (2026-12-10). My first
reading, that some trials lose the image, was withdrawn the same day. His words that open this chapter came that day
too.

### The first photographs (2026-12-10)

At those settings the single-trial metamers before DOI and after were measured as the second red rule allows.
Features of each metamer by a published descriptor, Portilla & Simoncelli 2000's texture statistics, read in bits by
the imaginary-representation report's LDA (Ledoit-Wolf shrinkage, five contiguous blocks held out), each image taken out
first ([investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py),
[families.py](../../../src/analyses/digital-discriminant-twin/families.py)).

Beside them, on the activity: the twin's identification of each trial's image among the 100 test images
([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py)), after Kay et al. 2008, who identified
images with an encoding model. The ranking is not theirs:

- Kay et al. rank the candidates by the correlation between the predicted and the measured activity, as the library's
  notes record them ([Research Notes, chapter 9](../research-notes/09-pictures-from-activity-by-a-decoder.md));
- here the candidates are ranked by the twin's own Poisson likelihood, the loss it was trained on. That choice is ours
  ([chapter 8](08-holding-the-image.md)).

The paper is not in the library, and I have not read it. The library has its abstract, quoted in the
imaginary-representation deck, and Research Notes 9's line on its ranking. Kay's correlation is not computed in the
result below.

The working record is [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md) and the
[analysis's cover](../../../src/analyses/digital-discriminant-twin/.cover.md).

### Sources

Read in the library, at least the abstract and the methods:

- [Lurz et al. 2021](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/.cover.md): a core shared
  by every cell, and the Gaussian readout, which reads each cell's features at one place in the image.
- [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md): "we feed a
  blank initial image to the encoding model and iteratively optimize it via gradient descent so that the predicted
  neuronal response matches the recorded neuronal response" (methods, p. 8).

Only named here:

- Portilla & Simoncelli 2000: not in the library; the words for its families are
  [chapter 7](07-what-the-distortion-is.md)'s.
- Ledoit & Wolf's shrinkage: named, as scikit-learn runs it in the report's LDA.
- Kay, Naselaris, Prenger & Gallant 2008: not in the library, unread (above).

### To fetch, at Doug's word

Not in the library, unread:

- Kay, Naselaris, Prenger & Gallant 2008, "Identifying natural images from human brain activity" (title as best known),
  Nature 452: how it ranks the candidates, which the ranking here departs from.

## Results

All at the settings above, but for the sweep's page, which shows all nine.

What a single trial shows, by eye:

- [twin-no-map-floor-29621.png](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-29621.png):
  the dog's ten repeats before DOI and ten after, one metamer a trial, both read at DOI-. His reading: the image in
  every trial, more distorted after DOI. By my eye the most distorted are its last three repeats after DOI. The page's
  last row reads the after-DOI trials at DOI+, the reading he asked us not to use (*"can you please not use this
  control"*, 2026-12-10, said of its bar on the identification page).
- [twin-no-map-floor-scrambled-29621.png](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-scrambled-29621.png):
  the same trials, each trial's values shuffled across the cells: tangled strokes and no image, before DOI and after.
- [metamers-sweep-floor.png](../../../src/analyses/digital-discriminant-twin/metamers-sweep-floor.png): the lens at
  the nine settings, DOI- and DOI+ for the seven reference images.

Whether a single trial picks out its own image, on the activity. Every single test trial of the 100 test images
shown in both recordings, read by the twin at DOI-, is ranked against all 100 images by the twin's own Poisson
likelihood (ours; after Kay et al. 2008, who rank by correlation); the share whose own image comes first
([twin-no-map-floor-identified.png](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-identified.png)):

```
before DOI   93%
after DOI    74%
chance        1%
```

Image by image, 79 of the 100 are lower after DOI and 9 higher (Wilcoxon signed-rank on each image's share,
p 3e-14).

The recipe's check, the reinvoke: r over the 1,074 cells between the twin's response to a single-trial metamer and
that trial's own activity, the median over every single test trial (992 before DOI, 971 after, both read at DOI-):

```
before DOI   0.599
after DOI    0.590    lower after DOI in 58 of 100 images (each image's median; Wilcoxon p 0.014)
```

Without the 1 pixel blur, on the seven reference images' single trials (70 before DOI, 69 after), the reinvoke is
higher in 80% of trials before DOI and 90% after, by a median 0.007 and 0.008 in r. By my eye the blur takes off fine
hatching that both recordings carry; nothing new to DOI comes through without it.

The first photograph of what DOI changes, by features. Portilla & Simoncelli's 216 statistics of each single-trial
metamer, each image taken out, read by the report's LDA, held out; 992 trials before DOI, 971 after
([lda-metamers-image-out.png](../../../src/analyses/digital-discriminant-twin/investigate/lda-metamers-image-out.png)):

```
                                     bits a trial   on their own side
held out, each image taken out        1.09          72% before DOI, 69% after
labels shuffled within each image    -0.03          48%
```

The families that carry it, in Portilla & Simoncelli's words: edges whose energy extends further and more regular
structure after DOI, in about 75 of the 100 images; fewer corners where orientations meet, in about 77. Together:
longer, more regular strokes ([families.png](../../../src/analyses/digital-discriminant-twin/families/families.png)).

At the two ends of the axis, by my eye: the beetle's stripes run on past it and curl, the clock's dial becomes a
lattice of dots ([what-i-see.png](../../../src/analyses/digital-discriminant-twin/investigate/what-i-see.png)). His
readings, 2026-12-10: *"Ripples, swirls and lattices are great"*; *"If there is an effect in theese metamers, it is
weak"*.

## What it rules out, and what it does not

It rules out:

- Choosing a part by its own number. A change to one part is judged by the photographs of the whole chain. In the
  sweep the twin's validation rose with the FEV cut, because the cells kept are the reliable ones, while by eye the
  higher cuts blurred the metamers before DOI.
- Reading the after-DOI activity through the twin's DOI+ state as what DOI changed. What the twin learned DOI does,
  it can undo; the literal before DOI is held.
- Judging resolution by comparing a metamer with its image or with another metamer: the second red rule of
  [Doing Science](../doing-science/.cover.md) (2026-12-09).

It does not:

- Rest on a law of optics. Microscope, camera, lens and developing the photo are his picture of the chain (the
  shutter is this book's word, not his); no physical law has entered. Resolution is judged by his eye on single-trial
  metamers, and no number for it is set yet: how to quantify it is his open question
  ([chapter 17](17-quantifying-the-microscope.md)).
- Show what the developer cannot express. Exact, from the code: every metamer is one 36 × 64 image, the twin's
  published frame ([train.py](../../../src/pipelines/digital_twin/twin/train.py)), so nothing finer than its pixel can
  appear, whatever the activity carries.
- Say which part limits the resolution now. Each part's chapter asks that of its part.
- Reach past one animal, one dataset and one twin: 33977, Suite2P with the floor subtracted, the no-map DOI neuron
  twin.
- Tell DOI from time. Before and after are one recording each, so the two are confounded by design; time alone is
  measured only within the recording before DOI.

## Next

- Raise the resolution in every part, as variants: each idea in its own chapter, each variant built and judged on the
  whole chain's photographs, none dropped (*"We explore everything!!"*; *"That all works togetehr"*; both
  2026-12-10). A change that could move the result is justified where its photograph is shown (his rule of
  2026-11-03).
- The objective is his: *"Take a photograph of hallucination"* (2026-12-10). By his words of 2026-12-08 it is
  developed with the twin held at the literal before DOI; which photograph is one is his to say.
- Asked for on 2026-12-10, on his to-do list: the spontaneous recordings, 12-2 and 17-1, on the floor-subtracted data
  through the same chain, one metamer a sample of activity, blank or patterned, with the same scrambled check
  ([chapter 16](16-spontaneous-metamers.md), building).
- This chapter's question for him: whether a number beside his eye should judge a change of lens. I read his words on
  quantifying, above, as the answer: one standard visualization that quantifies what we know, with others added.
  [Chapter 17](17-quantifying-the-microscope.md) builds it.
