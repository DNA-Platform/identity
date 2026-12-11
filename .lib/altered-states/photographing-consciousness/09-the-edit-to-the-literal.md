# The edit to the literal: metamers started from the real image

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

My offer to Doug, 2026-12-10, verbatim (mine):

> 'The edit to the literal. Start each single-trial metamer at the stimulus itself instead of grey; Cobos's recipe already allows this. The result is the smallest change to the real image that this trial's activity demands, which is literal reality with excess features in your semantics, as a picture.'

Doug, 2026-12-10, of it:

> *"Fantastic idea. Put that as its own chapter. I would add to start as the DOI- metamer and interpret the DOI+, and to do this for different relationships. The image verses population metamers of each, individual ones, starting from a population DOI- metamer and then doing each of the individual ones. Great idea"*

My reading of his addition: four relationships, each a start and a target, all read by the twin held at DOI-, the literal.

1. The image, edited to each recording's population, its test repeats averaged (*"The image verses population metamers of each"*).
2. The image, edited to each single trial (*"individual ones"*).
3. The image's DOI- population metamer, edited to the population after DOI (*"start as the DOI- metamer and interpret the DOI+"*).
4. The same DOI- metamer, edited to each single trial, before DOI and after (*"starting from a population DOI- metamer and then doing each of the individual ones"*).

I read "DOI+" here as the activity after DOI, read at DOI-. The question is in Next.

Three corrections to my own offer, from the reading below (mine):

- Cobos et al. 2022 start from a blank only. It is the pipeline's `cobos_batch` that takes an image start, and the lab's reconstruction code that ships one.
- "The smallest change" is exact only for a linear twin run to the end, and then in the recipe's blurred metric. For our twin it is true at best near the image.
- The edit can take features away as well as add them. A fade is the "less" side of his Q27 below, not excess.

### Where it comes from in his semantics

- A literal is the twin's representation of a picture ([The technique](../../theory/discrimination-semantics/the-technique.md), move 1). The start here is the picture whose literal the twin gives.
- *"in the absence of reality, any featured literal is hallucination"* (Doug, 2026-11-16; [the semantics notes](../../theory/discrimination-semantics/notes.md), Part 12).
- *"Most importantly, literal rather than figurative"*; *"You actually see a hallucination. You don't imagine it."* (Doug, 2026-11-17, the same Part).
- *"can we find times where it is literal with MORE features than what is literally there? Is that a pull of attention into vision? Less features than featureless is a pull away from vision"*; *"We might be able to see hallucination in this space"* (Doug, the same notes' Q27, written into them 2026-11-18).

My reading: the edit draws Q27's "more features than what is literally there" on the real image, and its "less" as a fade.

### Asked before, in another form (2026-12-02)

[Research Notes, chapter 6](../research-notes/06-compositions-by-mei-techniques.md), entries 7 to 9:

- *"I want to know what minimal image, in some sense, composes to make each of the individual images. ... use the image as a reference and run it through ... go to each instance, compute the minimal whose union would make the specific instance, and then use the MEI algorithm to produce the minimal image whose union is the individual activity ... (do all 10 for each). And then go to post-DOI, use the same pre-DOI twin, and do the same things"* (Doug, 2026-12-02).
- *"So you might as well look from the image that was known to be presented in both cases"* (Doug, 2026-12-02).

That form composed by union, in the activity. The least image it asks for does not exist in the twin: no image both raised the needed neurons and left the covered ones at the grey screen's activity (entry 8). His reading: *"I think we just don't have a composition model. I would think we would need a way of them to be drawn on each other"* (entry 9).

The edit asks no composition rule of the activity. The recipe draws on the real image, and the twin decides what the drawing evokes (my reading).

## Where it stands

**Status:** building

The builder has written the flags into [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py), not yet committed, and nothing has run:

- `--start grey | stimulus | before-population`: today's blank, the image as the twin takes it, or the image's population metamer before DOI;
- `--steps N`, for 3,000 beside 1,000;
- for each new start, each image's population metamer before DOI and after and each of its single trials, made image by image;
- pages with each metamer and, under it, its edit, the metamer less its start, on one diverging grey scale (`--edit-range`, a constant).

Of the known ends below, only the scrambled cells (`--scrambled`) and the steps can be made with these flags.

Before any run, the elegant case says what to expect (The account). For a linear twin the image start draws **today's metamer laid on the image**, and the DOI- metamer start draws today's metamer exactly. So what the edit can add lies in our twin's curvature, the recipe's unfinished steps, and what the eye reads on the real image (mine).

## The account

Two words below:

- "today's metamer" is the same target's metamer from grey, as [chapter 6](06-the-shutter-single-trial-metamers.md) makes it;
- "the edit" is the metamer started from the image, a picture; the builder's "edit row" is that metamer less its start.

### The recipe already takes a start

[synthesis.py](../../../src/pipelines/metamer/synthesis.py), `cobos_batch`, read (pipeline code is never edited): `start` is "the blank's value in the twin's pixel units - 0, the images' mean grey, as Cobos and the lab start ... - or an image (H, W) every target starts from".

Two facts from the code:

- One start a call. An image start is repeated over every target in the call, and today's runs batch 128 trials of many images at once (`CHUNK` in instantaneous.py). A start at each trial's own image needs the calls grouped by image, as the builder now makes them.
- The units. The kept `stimuli` in [instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz) are the seven images as the twin takes them, from each image's first test trial before DOI: the twin's pixel units, the start's units. The builder's docstring gives the two recordings' image standardisations as under 0.002 of a unit apart, so one image serves both.

The paper's recipe starts at a blank. Cobos et al. 2022 ([the paper](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md), methods p. 8): "To obtain reconstructions, we feed a blank initial image to the encoding model and iteratively optimize it via gradient descent so that the predicted neuronal response matches the recorded neuronal response". Their single trials (supplement A.3, [Fig. S2](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/14-sup-fig-s2-trial-consistency.md)) are the one method the paper describes, on one presentation: "Reconstructions on a single presentation of the stimulus are noisier though still qualitatively similar to the original image".

The lab's released reconstruction code ships a start at the presented image: `OriginalImage` in the installed `reconstruction` 0.1 (Willeke, sinzlab), `.venv/Lib/site-packages/reconstruction/optimization/initial.py`. It fetches the image from its table and returns it as the start.

- No paper in the library reports a reconstruction started from it.
- As released it restricts by `image_class` and `image_id`, where its table's keys are `img_class` and `img_id`. Under the installed DataJoint 0.14.9 a restriction with no matching key restricts nothing, so it could fetch only from a table holding one image. Nothing shows it was run.
- instantaneous.py's new docstring calls it Cobos's released code. synthesis.py records `sinzlab/reconstruction` as Willeke's, Cobos's own being `ecobost/brainreader`, and the installed package's metadata names Konstantin Willeke as its author.

So the start is the lab's and the pipeline's. The reading, a trial's demand drawn on the real image, is ours.

Doug asked once before for the start's part to be studied. On 2026-11-05, of the theory note's result that a metamer is the twin's normal form plus the start's painting in the twin's subjectives: *"it sounds like we need to study this"* ([the moments cover](../../../src/analyses/metameric-moments/.cover.md), Equivalence classes).

### The relationships

The twin: his DOI neuron, no map, FEV 0.15, the pair's 1,074 cells on the floor-subtracted 33977 data, five seeds as one ensemble ([chapter 5](05-the-lens-settings-the-sweep.md)). Cobos's recipe as the pipeline runs it: step 100, the gradient blurred at 1 px, 1,000 steps or more (`--steps`). Every row is read at DOI-.

| start | target | what it draws | whose |
|---|---|---|---|
| grey | each single test trial | today's single-trial metamer | built ([chapter 6](06-the-shutter-single-trial-metamers.md)) |
| grey | an image's test repeats, averaged | today's population metamer | built for the seven |
| the image | its repeats averaged, before DOI and after | the image edited to each recording's population | his |
| the image | each single trial, before DOI and after | the image edited to each trial | mine, and his |
| the image's DOI- population metamer | its repeats after DOI, averaged | the DOI+ interpreted from the DOI- | his |
| the image's DOI- population metamer | each single trial, before DOI and after | each trial interpreted from the DOI- | his |

What the two populations should show (mine):

- before DOI, an edit that is small where the twin predicts the image well; it carries the twin's error for that image and what ten repeats do not average away;
- after DOI, what DOI does to that image on average.

His reading of the averages puts the rest in the single trials: *"halucinations might be independent of the image so they average out"* (Doug, 2026-12-10).

Reading such a grid by eye has a published form. Bashivan, Kar & DiCarlo 2019 ([the paper](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/.cover.md)):

- Fig. S1: "Each row displays images generated using the same random starting image, but optimized for each target site".
- Of five starts for one site (p. 6): "Visual inspection suggests that the five stretch controller images generated by the algorithm for each neural site are perceptually more similar to each other compared to those generated for different neural site (see Figures 2 and S1), but we did not psychophysically quantify that similarity."

Hold the start and the differences are the targets'. Hold the target and the differences are the starts'.

Their starts are random images: "we start from an image that consists of random pixel values drawn from a standard Normal distribution", 700 steps ([methods](../../papers/dicarlo--bashivan~~neural-population-control-via-deep-image-synthesis-2019/04-methods.md)). Walker et al. 2019 ([the paper](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md), methods) "start with a Gaussian white noise input image" and optimise four networks at once, which "helps to reduce high frequency noise that can vary significantly with the starting image". Our five seeds as one ensemble are that guard. None of the three papers starts at a natural image.

Starting one synthesis from another's result is published. Ding et al. 2026 ([the paper](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md), Methods, "Generation of VEIs"): "we initiated from 20 instances of the target neuron's MEI with different additive Gaussian white noises". They then checked the start: VEIs "initiated with full-field random white noise instead" kept "high representational similarity to the original VEIs" (Methods, "Generalization of VEIs"; results, Fig. 3d-f). That is the form of relationships 3 and 4, and of the check that the start did not decide the picture (the builder cites the same paper for the DOI- metamer start).

### What the start does, in the elegant case

The [Subjective Identity notes](../../theory/subjective-identity/notes.md), section 8.2, for a linear twin y = A x, run to the end (exact, checked numerically there):

```
x*  =  A⁺y  +  (I − A⁺A) x₀
```

- x₀ is the start, y the target activity.
- A⁺y is the metamer from grey (grey is 0 in the twin's pixel units).
- (I − A⁺A) x₀ is the start's part the twin cannot see. No step touches it.
- With the gradient blurred, descent ends at the solution nearest the start in the blur's metric (the same section).

Applied to our starts (mine, derived from it; checked numerically on a random linear twin with a 1 px blurred gradient, a scratch check not kept in the repository):

```
start                          where the recipe ends, for a linear twin
grey                           A⁺y
the image s                    A⁺y  +  the part of s the twin cannot see
the DOI- metamer  A⁺y_pre      A⁺y        a metamer from grey has no part the twin cannot see
```

With the blur, A⁺ and "the part the twin cannot see" are taken in the blur's metric. After any number of steps k, not only at the end:

```
from the image, after k steps   =   from grey, after k steps   +   the image as k steps leave it
```

The image is left whole where the twin is blind, and partly where the twin sees but the steps move slowly.

So, for a linear twin:

- the image start draws today's metamer laid on the image;
- its change to the image is the least, in the blur's metric, that gives the target: my offer's "smallest change", exact only here;
- the DOI- metamer start draws today's metamer of the same target, once the steps finish.

For our twin the builder's docstring says: "Nothing holds an image near its start but the descent: an edit is where the recipe's steps take the start, not the smallest change that would do." For a linear twin the two coincide; for ours, the pages and the checks say how far apart they are (mine).

The project's own page of starts shows the first of these by eye: [classes-cobos.png](../../../src/analyses/metameric-moments/artifacts/33977-suite2p/figures/classes-cobos.png), 2026-11-05, on 33977's Suite2P moments twin (five seeds, the 548 cells followed through all four recordings), one target a row and six starts.

- My eye: from three noise starts, mid-grey and white, the same structure appears in each row, and around it the start stays, noise, grey or white. From black, less of it appears in the rows before DOI.
- On the activity: the reinvoke was the same from every noise start and from mid-grey to the second decimal, and lower from black (0.19 against 0.29 to 0.30, the spontaneous half-seconds before DOI; [the moments cover](../../../src/analyses/metameric-moments/.cover.md), Equivalence classes).

A start far from where the twin is fitted can land somewhere else. That is the twin's curvature (mine).

### How it is read

1. By eye first; his reading of a picture stands over mine. The builder's page, one a reference image and start: the stimulus (and the start, where it is not the stimulus); then before DOI and after, the population metamer and every trial's metamer in the order shown, each through its own grey range (shape, not size); under each, its edit on one diverging grey scale for the whole variant (size, so a fade shows as a fade).
2. On the activity: each target's error at the first step and the last (the recipe's trace), and the reinvoke beside today's metamer's.
3. Features of each metamer on its own, whatever its start: Portilla & Simoncelli's statistics, read by the imaginary-representation report's LDA, each image taken out, held out, as in [chapter 7](07-what-the-distortion-is.md) ([investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py), [families.py](../../../src/analyses/digital-discriminant-twin/families.py)). The image is in every edit, so taking it out matters more here.
4. Not done: any number that compares a metamer with its image, its start or another metamer ([Doing Science](../doing-science/.cover.md), the second red rule). The builder's edit row has no number on it, and its scale is a constant, never computed on a metamer.
5. Open, his to rule: the edit row is a subtraction, the metamer less its start (labelled ours, novel, in the code). On 2026-12-02 an after-less-before subtraction of pictures made from the activity was withdrawn at his words: *"You misunderstand. No linear anything, no mean. What is this compositional thing if not to avoid linear anything"* ([Research Notes, chapter 6](../research-notes/06-compositions-by-mei-techniques.md), entry 7). The metamers above each edit row are the picture itself, whatever he rules.

### Known ends and controls

Ours unless named. Each is read by eye, with its error and reinvoke on the activity.

| check | start | target | what it should draw |
|---|---|---|---|
| the literal | the image | the twin's own response to it, at DOI- | the image untouched: at the start the error and its gradient are zero (exact) |
| the far end | image A | the twin's response to image B | B where the twin sees, A where it is blind |
| cells scrambled ([chapter 6](06-the-shutter-single-trial-metamers.md)'s check) | the image | each trial's values shuffled across the cells | what the edit draws for activity that matches no picture |
| a fade | the image | the twin's response to the image faded toward the screen's middle grey | fewer features, none new |
| a planted feature | the image | the twin's response to the image with a lattice drawn on it | the lattice; noise-free, so it shows the edit can draw excess, not that it can at a single trial's noise |
| split halves | the DOI- metamer of half the repeats before DOI | the other half, averaged | what "interpret" draws when only the trials differ |
| the steps | each start | each target | 3,000 steps beside 1,000 |

The fade and the planted feature are standards the twin can make, the remedy The technique names for the words it cannot yet keep apart (sections 3 and 7, mine). The split halves are The Altered Cortex's noise floor; `preview.py --halves` makes them for other twins, not yet for this one.

### Where it runs, and its size

- On David's box, by the run protocol, like today's instantaneous runs ([the log](../../../runs/run-20261210-0004-hallucination-hunt/log.txt)). Here, only pages from kept files.
- Today's pace at 1,000 steps, on the box: 70 single trials in 0.8 min, 992 in 12.2 min, at 128 trials a batch.
- The builder's estimate from that pace, about 0.7 ms a target a step: the seven reference images are 153 targets (14 populations, 70 trials before DOI, 69 after), about 2.5 min at 1,000 steps and 7 min at 3,000; all 100 add 2,163 targets (200 populations, 992 and 971 trials), about 30 min at 1,000 steps. Batches of one image's targets are not yet timed.
- Relationships 3 and 4 need each image's DOI- population metamer. This twin's folder has the seven's from today ([metamers.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/metamers.npz), `metamers_doi0`), not the 100's. The builder's `before-population` start makes them first, from grey (7, or 100 with `--all`).

### Sources read for this chapter

At least the abstract and methods of each:

- Cobos et al. 2022, the PDF in the library: abstract, methods, supplement A.3 and A.5, the captions of Figs. S2 and S3.
- Bashivan, Kar & DiCarlo 2019, the preprint PDF and the library's chapters: abstract, methods (the synthesis), results p. 6, the captions of Figs. 5, S1 and S2.
- Walker et al. 2019, the preprint PDF: abstract, the MEI methods (pp. 20-21), the caption of Fig. 3.
- Ding et al. 2026, the PDF in the library: abstract, Methods (generation of MEIs and VEIs, generalization of VEIs), the results on synthesis conditions, the captions of Figs. 1a and 3.
- Michaiel, Parker & Niell 2019 ([the paper](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md)), the library's chapters: the claim and the methods.
- Code: `cobos_batch`; instantaneous.py as the builder left it; `reconstruction` 0.1's `initial.py` and its table; DataJoint 0.14.9's restriction by a mapping; plenoptic 2.1.0's `Eigendistortion` docstring.
- The library: the Subjective Identity notes, sections 8.1, 8.2 and 8.10; the semantics notes, Part 12 and Q27; The technique; Research Notes, chapter 6, entries 7 to 9; the metameric-moments cover, Equivalence classes.

### To fetch, at Doug's word

Not in the library, unread. Named only, with author, year and title as best known:

- Berardino, Laparra, Ballé & Simoncelli 2017, "Eigen-distortions of hierarchical representations" (NeurIPS). Named for the changes a model sees most and least around a given image; known here only from plenoptic's docstring.
- Szegedy et al. 2014, "Intriguing properties of neural networks" (ICLR). Named for the question whether the least change to a real image that moves a network is visible at all.
- Fong & Vedaldi 2017, "Interpretable explanations of black boxes by meaningful perturbation" (ICCV). Research Notes, chapter 6, records reading it on 2026-12-02 outside the repository; not read for this chapter.
- Landweber 1951, "An iteration formula for Fredholm integral equations of the first kind" (American Journal of Mathematics). Named for what stopping a gradient inversion early does.

## Potential, and what could break it

### What it could add

- **A trial's demand drawn on the real image.** Today's metamer rebuilds the picture from the activity alone. The edit draws the same demand with the real image under it: literal reality with what the trial adds or takes away (my offer, corrected above).
- Where. Chapter 7's statistics say what kind of structure changes after DOI, not where it lies ([chapter 7](07-what-the-distortion-is.md), What it rules out, and what it does not). On the real image the eye can say where: whether the longer strokes run on from the image's own edges, within its objects, or across the background (mine).
- A published lead for where: DOI reduces surround suppression in mouse V1 (Michaiel, Parker & Niell 2019, two-photon, Fig. 2). If DOI acts so here, structure carried past an object's edge is one place to look (my reading).
- The twin's curvature near real images. The twin is fitted on natural images, and the edit starts at one; grey and black are further from them. A higher reinvoke from the image than from grey would be resolution gained, measured on the activity (mine).
- Relative appearance, in the picture. The DOI- metamer start draws the after-DOI activity as a change of the before-DOI picture, his stance of 2026-12-08: *"A subjective thing can only appear relatively"*. For a linear twin it draws today's metamer; where ours does not, the difference is the twin's curvature at the DOI- picture or the steps (mine).

### What could break it

- The image start keeps the image. Wherever the twin is blind, and partly wherever the steps are slow, the edit is the image whatever the activity (exact for a linear twin). An edit that looks like its image shows nothing by that alone; only its departures can be read. Guards: the far end, the scrambled cells.
- The start chooses the picture. The recipe is a local optimiser: the edit shows the change nearest its start, not the only image that gives the activity. Guards: the three starts side by side, the reinvoke beside each.
- The steps. What 1,000 steps have not reached stays the image (exact for a linear twin). Guard: 3,000 steps.
- Before DOI the edit is not nothing. A single trial sits far from its literal: on the pair's pre-DOI twin of 2026-12-02 (931 cells, each recording on its own sinusoidal map), the twin's response to a picture matched that picture's single trials at r 0.03 to 0.44, medians by picture and recording ([Research Notes, chapter 6](../research-notes/06-compositions-by-mei-techniques.md), entry 8). The edits before DOI are the reference those after DOI are read against.
- DOI and time are confounded by design: one image recording each side of the injection, started 3 hours 8 minutes apart; time alone is measured only within the recording before DOI ([chapter 15](15-time-and-doi.md)).
- The microscope's light falls x0.82 from the image recording before DOI to the one after ([chapter 15](15-time-and-doi.md)). The floor subtraction takes off each cell's slow floor, not the light's brief dips, and one of the five most distorted trials after DOI sits on one ([chapter 6](06-the-shutter-single-trial-metamers.md)). Less light, less activity: drawn as a fade. Guard: the light ruler at each trial's frame ([light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)).
- The gain. DOI reduces sensory drive in mouse V1: a net fall in the widefield response, single units changing both ways (Michaiel, Parker & Niell 2019). In our data the image-driven variance fell more than the trial-to-trial variance, x0.64 against x0.70 after DOI over before, so a smaller share of each response is locked to the image (deconvolved amplitude, no map, the 931 matched cells as stored; [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)). Levels across the two recordings also carry the lab's rescale and the light.
- What the gain draws. Read at DOI-, less drive than the literal asks the edit to take contrast out of the image: a fade, which I read as Q27's pull away from vision. For a linear twin, one factor in every cell draws exactly as the image's seen part faded by that factor; a fall that differs by cell need not (mine). That is how DOI acts, kept, never removed. Guard: the fade known end shows what a loss alone draws.
- The instrument. A start in the wrong units, or the wrong image in a call of many; a metamer drawn through its own grey range hides a fade; nothing clips the image in the loop. Guards: the literal known end; the edit row's one scale.

## Results

None yet.

What exists to start from:

- today's single-trial metamers, every test trial of the 100 images, with the seven images as the twin takes them ([instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz));
- the seven reference images' population metamers from grey, before DOI and after, both read at DOI- ([metamers.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/metamers.npz), `metamers_doi0` and `metamers_pst_at_doi0`);
- the elegant case above: a derivation, checked on a random linear twin, not on ours.

## What it rules out, and what it does not

For a linear twin, exact (mine):

- the edit says nothing about the activity that today's metamer does not: it is today's metamer laid on the image;
- the DOI- metamer start draws today's metamer, once the steps finish.

Once run on our twin, it can rule out:

- an after-DOI departure that is only the start: the far end and the scrambled cells show what the start alone draws;
- a fade passing for excess: the fade shows what a loss alone draws;
- unfinished steps passing for the image: 3,000 steps beside 1,000.

It does not:

- show the other pictures that give the same activity: each edit is one of them, where the steps take its start (the nearest, for a linear twin);
- give a number on an edit against its image or another metamer: it is read by eye, and by its own features held out;
- tell DOI from time (one recording each), or reach beyond 33977 and the no-map DOI-neuron twin on the floor-subtracted data;
- use the DOI+ reader: that waits on his ruling (*"can you please not use this control"*, 2026-12-10).

## Next

1. On the box, the seven reference images: `--start stimulus` and `--start before-population`, each at 1,000 and 3,000 steps, with `--start stimulus --scrambled` beside them.
2. The known ends the flags do not make yet, the literal first (the image untouched): the far end, the fade, the planted lattice, the split halves.
3. His reading of the pages first; then the error and the reinvoke on the activity; then chapter 7's statistics and LDA on the edits.
4. All 100 images (`--all`), their DOI- population metamers made first from grey by the `before-population` start.
5. Mine to offer, one line: beside each edit, the twin's eigendistortions at its image (plenoptic's `Eigendistortion`, installed), the changes the twin sees most and least there.
6. A question for him: does "interpret the DOI+" mean the activity after DOI read by the twin at DOI-, or the twin read at DOI+?
7. A question for him: may the pages show each metamer less its start, given "No linear anything"?
