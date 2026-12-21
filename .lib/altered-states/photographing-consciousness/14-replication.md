# Replication on another dataset

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

- *"Oh! Also run this on the other dataset - the first one. And see if we can replicate some of this"*
- *"I thought we had suite2p for it"*
- *"Don't do it on caiman. Oh no, no suite20"*

[Chapter 5](05-the-lens-settings-the-sweep.md#next) and the sweep's code
([sweep.py](../../../src/analyses/digital-discriminant-twin/sweep.py)) record the first sentence on 2026-12-09.

My reading (mine until he confirms it):

- "This" is the microscope as it stands and what it gave on mouse 33977: the single-trial metamers seen by his eye
  ([chapter 6](06-the-shutter-single-trial-metamers.md)), their texture statistics read in bits
  ([chapter 7](07-what-the-distortion-is.md)), and identification on the activity
  ([chapter 8](08-holding-the-image.md)).
- "The first one" is mouse 33328, the first animal.
- To replicate is to find the same shape in a second mouse, each dataset read on its own and never pooled:
  "Replication is shape" ([Doing Science, chapter 4](../doing-science/04-saying-what-the-result-is.md)); *"We don't
  do cross dataset statistics yet"* (Doug, 2026-10-24).
- His last two lines set the processing: Suite2P, not CaImAn. In our data 33328 exists only in CaImAn, which I read
  as his "Oh no".

## Where it stands

**From the lab, 2026-12-21.** Jacob Reimer's two suggestions for the paper (the
[cover](.cover.md#the-papers-critical-path-jacob-reimer-2026-12-21)) widen this chapter: replication across mice is one
kind of consistency; **metamers from two visual areas of the same mouse, alike**, is the one he names as the strongest
evidence. Which areas these mice were recorded in is a question for Erin.

**Status:** waiting on Doug

Nothing has run. 33328 is in our data only in the lab's CaImAn processing. On 2026-10-29 we ran the lab's own Suite2P
code on its two image recordings, 16 fields each: 2,934 soma before DOI and 1,914 after. The products sit in the lab
home, never fetched or exported. Fetching needs his approval (the lab's computers); exporting needs the trial
alignment, about a session of work by my estimate. 34452 in Suite2P is exported and ready to start, but he ruled it out of the
metameric moments, its after-DOI image recording lost light, and one field fell out of register. **His word decides
the data:** 33328's Suite2P, 34452, or both.

## The account

### The shape, stated before anything runs

Replication is the same shape, so the shape comes first. What the microscope gave on 33977, on the floor-subtracted
Suite2P data, with the no-map DOI neuron twin at FEV 0.15 (1,074 cells) and both recordings read at DOI-:

1. His reading of the single-trial metamers: the image in every trial, more distorted after DOI
   ([chapter 6](06-the-shutter-single-trial-metamers.md)). With each trial's values shuffled across the cells, no
   image.
2. A single trial picks out its own image among the 100 test images less often after DOI: 93% of 992 trials before,
   74% of 971 after; 79 of the 100 images lower, 9 higher ([chapter 8](08-holding-the-image.md)). Time alone, the two
   halves of the recording before DOI, moves it 2.4 points ([chapter 15](15-time-and-doi.md)).
3. Portilla & Simoncelli's texture statistics of each single-trial metamer tell after DOI from before, held out, each
   image taken out: 1.09 bits a trial, against -0.03 with the labels shuffled within each image
   ([chapter 7](07-what-the-distortion-is.md)).
4. The families that carry it beyond what time alone gives them: spatial frequency and regularity, and the three
   parts of the edges, bars and corners family (how far each edge's energy extends; orientations together; scales
   together). Grey levels and phase move no more than time alone. Image by image, in about three images of four:
   edges extending further, more regular structure, fewer corners.
5. The trials the twin does not identify score more after-like on that axis, before DOI and after
   ([chapter 7](07-what-the-distortion-is.md)).

The same shape in a second mouse is the same directions, the same families and his reading of its pages, each
measured beside that dataset's own known ends.

Never compared across datasets:

- bits, which grow with the number of cells and trials (as
  [Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md) set for 34452);
- how sharp a metamer is, since fewer cells constrain an image less ([chapter 5](05-the-lens-settings-the-sweep.md));
- absolute amplitudes: Suite2P's documentation compares cells by "relative quantities"
  ([its FAQ](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-faq.md)).

All three mice saw **the same 100 test images**, the seven reference images among them. I counted this from each
image recording's trial table (`frame_image_id` and `tiers` under `meta/trials`, in
[library/data](../../data/)): 100 test images in each of the six recordings, the same 100 in all three mice. So each
dataset's pages show the same images, and the image-by-image directions can be set side by side. A number across
datasets waits on his word.

### The three mice

| | 33977 | 34452 | 33328 |
|---|---|---|---|
| in our data | the lab's Suite2P, exported by us | the lab's Suite2P, exported by us | the lab's CaImAn only, as delivered |
| fields | 4 | 4 | 16 (8 depths, 50 to 85 µm) |
| frame rate | 9.42 Hz | 6.09 Hz | 6.39 Hz |
| soma in Suite2P, before DOI → after | 6,084 → 4,903 | 7,848 → 4,571 | 2,934 → 1,914 (our run, not exported) |
| the pipeline's pair: matched, FEV 0.15 in both, as stored | 931 (1,074 floor-subtracted) | 369 | not made |
| the image recordings' starts | 3 hours 8 minutes apart, one day | 3 hours 28 minutes apart, one day | about a day apart (below) |
| light after DOI over before, the lab's photons per pixel, by field | 74 to 77% | 27 to 31% (fields 1, 3); 69 to 70% (fields 2, 4) | 52 to 61% (fields 1, 3, 5, 7); 85 to 104% (fields 2, 4, 6, 8) |
| the lab's mean intensity, first third of the recording before DOI to its last | -8 to -10% | -21 to -34% | -2 to +2% |
| register | each field's depth within 5 µm across its four recordings | field 1 put 12.7 µm deeper in the after-DOI image recording | not read |
| spontaneous recordings | before and after DOI | before and after DOI | none |

Where each row comes from:

- soma: [33977-suite2p.toml](../../../src/pipelines/digital_twin/configs/33977-suite2p.toml),
  [34452-suite2p.toml](../../../src/pipelines/digital_twin/configs/34452-suite2p.toml), and our run's units
  ([20261029-232941-suite2p-33328-units.out](../../../runs/lab/20261029-232941-suite2p-33328-units.out));
- the pair: the pipeline's ensemble record
  ([34452's](../../../src/pipelines/digital_twin/artifacts/34452-suite2p/ensemble_34452-suite2p-pre_B_pre-post.json),
  [33977's](../../../src/pipelines/digital_twin/artifacts/33977-suite2p/ensemble_33977-suite2p-pre_B_pre-post.json));
  1,074 from [chapter 5](05-the-lens-settings-the-sweep.md);
- the starts: the lab's session table
  ([20261020-215004-screen-during-spontaneous.out](../../../runs/lab/20261020-215004-screen-during-spontaneous.out));
- fields, frame rate and light: one read of the lab's quality tables for all three mice
  ([20261024-151122-imaging-quality.out](../../../runs/lab/20261024-151122-imaging-quality.out)); for 33328 it
  prints fields 1 to 8 of the 16;
- the register: [Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md),
  entry 1.

[Chapter 15](15-time-and-doi.md)'s x0.87 and x0.82 for 33977's light are the light ruler's measure (each field's mean
intensity above the detector's zero). The table's two light rows are the lab's own quality tables,
read the same way for all three mice.

33328's hours. By the lab's session table its two image recordings are on consecutive dates, 2025-12-16 and
2025-12-17, the scans starting 24 hours 11 minutes apart. The delivered files' trial times give the same dates: 22
hours 15 minutes between the two recordings' first trials, each recording's trials spanning 1 hour 47 minutes
(`frame_trial_ts`, in [the delivered folders](../../data/33328-caiman/)). The two clocks differ by two hours on the
second day. [Datasets, chapter 1](../datasets/01-the-two-scans.md) reads Erin's timeline slide as one continuous
session of about ninety minutes. Not resolved; which day DOI was given is in nothing I read.

### Which data: the variants

A. 34452 in Suite2P.

- Ready to start: exported by our procedure from the lab's tables and held to Erin's delivery; the pipeline's twins,
  MEIs and metamers made ([34452-suite2p.toml](../../../src/pipelines/digital_twin/configs/34452-suite2p.toml)).
- Needs its floor-subtracted dataset. [floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py),
  [floor_space.py](../../../src/analyses/digital-discriminant-twin/floor_space.py) and
  [features.py](../../../src/analyses/digital-discriminant-twin/features.py) name 33977 today and would take a
  dataset name: ours, in the analysis; src/pipelines is not edited. Then the DOI neuron twin by
  [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py) `--dataset`.
- His rulings stand beside it: *"We only have one dataset with spontaneous. We are ruling out the most recent one."*
  (2026-10-29, of the metameric moments); *"write notes that when we aggregate, to leave that one out"* (2026-10-24).
  So it is read on its own, its instrument said first, never pooled.

B. 33328 in Suite2P.

- What exists. On 2026-10-29 we ran the lab's own code, unchanged, on both image recordings, field by field, every
  insert captured and nothing written to the lab's database: segmentation 19 and classification 4, the fluorescence
  as the lab stores it (F - 0.7 Fneu), spike method 7 (Suite2P's OASIS), then the units
  ([one field's run](../../../runs/lab/20261029-174528-suite2p-33328-6-2-mstored-f01.py);
  [the units](../../../runs/lab/20261029-232941-suite2p-33328-units.out)).
- Checked first against the lab's own outputs, on 33977's recording 12-2, field 1:
  - the masks and soma calls identical, 1,588 of 1,588
    ([gate 1](../../../runs/lab/20261029-170445-suite2p-gate1-segmentation.out));
  - the traces bit for bit ([the practice run](../../../runs/lab/20261029-173100-suite2p-practice.out));
  - the events, on stored traces ([spike method 7](../../../runs/lab/20261027-214942-suite2p-spike-method-7.out));
  - the units' centroids ([gate 3](../../../runs/lab/20261029-173658-suite2p-gate3-centroids.out)).
- Needs, on the lab's computer and only at his approval (Doug, 2026-12-09: *"You need APPROVAL to run things on the
  lab computers"*): the export, nexport's procedure as our export pipeline runs it, which already takes our own
  processing in place of the lab's tables (`units_from`,
  [nexport_in_the_lab_image.py](../../../src/pipelines/export/nexport_in_the_lab_image.py)); the new units' stack
  coordinates by the lab's step
  ([stack_coordinates_in_the_lab_image.py](../../../src/pipelines/export/stack_coordinates_in_the_lab_image.py));
  then the fetch. Then the match ([matched](../../../src/pipelines/matched/.cover.md)), the floor and the twin.

C. Both, each on its own, never pooled.

Not built, at his word: 33328 in CaImAn (*"Don't do it on caiman"*). The recipe's gradient blur is set per
processing, 2 px for CaImAn and 1 px for Suite2P ([synthesis.py](../../../src/pipelines/metamer/synthesis.py)), and
[Doing Science, chapter 4](../doing-science/04-saying-what-the-result-is.md) keeps his reason: *"caiman - it is not an
even test because we are biased to suite2p in the metamer calculation."* Chapter 5's
`sweep.py --dataset 33328-caiman` stands down with it.

Beyond our three mice: the [dataset chapters of The Paper Generator](../../the-paper-generator/.cover.md)
list other labs' psychedelic recordings. By its table none is a two-photon recording of V1 shown natural images
before and after the drug, so none can feed this chain as it stands.

### Which lens: the variants, on each dataset

1. The lens as it stands, every setting as on 33977: the floor subtracted, his DOI neuron at 0 and 1, no map, the
   lab's FEV 0.15 on the pair's cells, five seeds, Cobos's recipe with the 1 px blur, one metamer a single test
   trial, both recordings read at DOI-. This is the replication proper.
2. Its own sweep: chapter 5's nine settings, judged by eye (`sweep.py --dataset <name>`). The lens was chosen by eye
   on 33977's metamers; another mouse may draw sharpest at another setting (my reading).
3. As stored, without the floor. The floor was chosen on 33977's day ([chapter 2](02-cleaning-the-lens-the-floor.md));
   here it shows what the floor does in another mouse.
4. One developer for two mice (mine). Lurz et al. 2021's transfer: the 33977 twin's core frozen, a new readout fitted
   for the second mouse's cells on its trials before DOI only, then every trial read at DOI-. The two mice's
   photographs would then differ by their activity and their readouts alone. Lurz's transfer across animals is
   published; with the DOI channel inside the core and the readout fitted on one recording, it is ours.

### Which readings, on each dataset

The readings of chapters 6 to 8 and 15, by their own code, the dataset's name changed:

- the recipe's checks: each trial's values shuffled across the cells
  ([instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py) `--scrambled`), and the
  reinvoke;
- identification on the activity ([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py)), beside
  time alone, the two halves of the recording before DOI;
- the single-trial pages of the seven reference images, for his eye (`instantaneous.py --all`);
- the texture statistics (features.py), the report's LDA with each image taken out
  ([investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py)), family by family
  ([families.py](../../../src/analyses/digital-discriminant-twin/families.py)), and the trials at the axis's two ends
  ([exemplars.py](../../../src/analyses/digital-discriminant-twin/exemplars.py));
- the image-out score beside identification.

The DOI+ reader is on no page (*"can you please not use this control"*, 2026-12-10). A reading that would want it
waits on his ruling.

### Where it runs, and its size

| step | where | size, from 33977's runs |
|---|---|---|
| 33328 only: the export and the fetch | the lab's computer, at his approval | about a session of work (my estimate); one recording's Suite2P export took 9 minutes there ([33977's 12-1](../../../runs/lab/20261012-172946-nexport-33977-12-1-1-19-7.out)) |
| the floor-subtracted dataset | its responses here, its build on David's box | minutes (floor_dataset.py) |
| the DOI neuron twin, five seeds | David's box | about three minutes a seed ([the analysis's cover](../../../src/analyses/digital-discriminant-twin/.cover.md)) |
| every single-trial metamer | David's box | 43 minutes for 33977's every-trial set and two more sets of the reference trials ([run-20261210-0004](../../../runs/run-20261210-0004-hallucination-hunt/meta.txt)) |
| the scrambled check | David's box | 2 minutes ([run-20261210-0059](../../../runs/run-20261210-0059-scrambled-check/meta.txt)) |
| identification | David's box | seconds ([run-20261210-0203](../../../runs/run-20261210-0203-identify/meta.txt)) |
| texture statistics, LDA, families, pages | here | a few minutes for the statistics (features.py) |
| its own sweep, the second lens | David's box | 1 hour 50 minutes for 33977's eight twins and their metamers ([run-20261209-2107](../../../runs/run-20261209-2107-floor-sweep/meta.txt)) |

34452's pair has 369 cells as stored, about a third of 33977's 931, so its twin is no slower (my reading).

Where it stops (mine, to agree with him): for each dataset, one pass of the lens as it stands with every reading, set
beside 33977's and reported. Then stop. Each other lens is its own run, at his word.

### The published grounding

Read for this chapter, each for the part that bears on it:

- [Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/.cover.md),
  abstract and methods. DOI in awake mouse V1 by widefield, two-photon imaging and electrophysiology. The two-photon
  results are given as animals and cells (11/269, 11/197, 8/144, 9/215), the cells averaged within each animal
  before the mean over animals; saline mice beside DOI ones; the stimuli replayed 15 to 20 minutes after the
  injection. In that sense each of our datasets is one animal, without saline.
- [Skyberg et al. 2025](../../papers/niell--skyberg~~doi-and-active-vision-in-freely-moving-mice-2025/.cover.md), a
  preprint, abstract and methods. Each mouse its own control in one session of about three hours: the blocks, an
  injection, 15 minutes, the blocks again in reverse order; saline mice beside DOI ones. DOI's effect on visual
  responses was "on average suppressive but highly variable on a cell by cell basis". 33977's and 34452's designs
  are of this kind, about three hours on one day; 33328's, by its dates, is not.
- [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md), abstract
  and methods. The recipe was made in seven mice, and its metamers reproduced the original image's activity best of
  the methods tested, "even when tested in a different animal whose neural activity was not used to produce the
  metamer". Their cells came from CaImAn; their gradient was blurred 2.5 px.
- [Lurz et al. 2021](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/.cover.md), abstract
  and methods. Thirteen scans of seven animals. A core trained on other animals, given only a new readout, predicted
  a new animal better than training on that animal alone. The ground for the fourth lens above.
- [de Vries et al. 2020](../../papers/koch--de-vries~~allen-brain-observatory-surveys-mouse-visual-cortex-2020/.cover.md),
  the abstract and the methods' quality control, cell matching and ΔF/F, from the paper in the library. 243 mice in
  one standardized pipeline, with "quality control measures not dependent upon stimulus-driven activity": a session
  failed on a "loss of baseline intensity in excess of 20%", and an experiment was excluded with "z-drift above 10μm
  over the course of the entire session". These are the published standards I state each recording's instrument
  against (my reading), never used here to drop a variant.
- Suite2P's documentation, in [its book](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/.cover.md):
  the [FAQ](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-faq.md) (deconvolved
  values in arbitrary units; between cells, compare "relative quantities") and the
  [multiday page](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-multiday.md)
  (recordings of different days run together "will not work so well" with "significant non-rigid shifts between
  days"; then ROICaT or Track2p).

### To fetch, at Doug's word

- Kay, Naselaris, Prenger & Gallant 2008, "Identifying natural images from human brain activity", *Nature*: the
  source of identification ([chapter 8](08-holding-the-image.md)). Not in the library, unread.
- Majnik et al. 2025, Track2p, and Hakim's ROICaT, as Suite2P's multiday page names them: cells tracked across days,
  if 33328's recordings are a day apart. Not in the library, unread.
- Baruchin, Cozan, Mikhniak, Stringer & Schröder 2026, "Correcting axial-motion artifacts in two-photon calcium
  imaging with suite2p-in-depth", bioRxiv: a plane that moves, as 34452's field 1 did. The library has
  [its cover](../../papers/schroder--baruchin~~suite2p-in-depth-corrects-axial-motion-2026/.cover.md) only; the
  preprint is not in the library, unread.

### Sources

Read for this chapter:

- the five papers and the Suite2P documentation above;
- this book's chapters 1, 5, 7, 8 and 15; [Doing Science](../doing-science/.cover.md) (its cover, chapters 1, 2 and
  4); Research Notes, chapters 4 and 10; [Datasets](../datasets/.cover.md), chapters 1 and 5;
  [The Altered Cortex, chapter 1](../the-altered-cortex/01-the-dataset-and-the-design.md);
  [Projection, sprint 16](../projection/16-sprint-16--the-pipeline-and-the-second-animal.md);
- the three configs, the analysis's cover and code, the export's code, the lab runs and the box runs linked above.

Named only, not read here:

- Kay et al. 2008; Track2p and ROICaT; Baruchin et al. 2026 (above);
- Portilla & Simoncelli 2000, the descriptor of [chapter 7](07-what-the-distortion-is.md), not in the library's
  papers;
- Pachitariu et al. 2017, Suite2P's preprint: the library has its cover and documentation, not the paper.

## Potential, and what could break it

### What it could add

- A photograph two brains develop alike. If the distortion's families appear in a second mouse in the same
  directions, the distortion is what DOI does to V1 more than what one recording did (my reading).
- A second instrument. The three mice differ in light, plane and hours (the table). A shape that comes through
  different instruments is less likely to be any one instrument's (my reading).
- A second look at the lens. It was chosen by eye on 33977 ([chapter 5](05-the-lens-settings-the-sweep.md)). Its
  photographs of another mouse, judged by his eye, say whether it develops more than the brain it was tuned on (my
  reading).
- The hours. A time account would have to give the same shape at about three hours (33977, 34452) and at about a day
  (33328, by its dates) (my reading).
- Not resolution. Both candidates give the twin fewer cells than 33977's 1,074 (34452's pair: 369 as stored; 33328's
  not made), so their photographs are not expected to be sharper (my reading, from chapter 5's cuts).

### The skeptic's case

- DOI and time are confounded by design in every dataset: one image recording on each side of the injection. A
  second dataset varies the hours; it removes the confound in none.
- The light. Suite2P's events are in the fluorescence's units: the lab's spike method 7 divides by nothing, the floor
  subtraction does not divide, and no map keeps one scale across both recordings
  ([chapter 2](02-cleaning-the-lens-the-floor.md)). So a field that lost light gives smaller responses after DOI.
  By the lab's photons per pixel, 33977 kept 74 to 77% of its light; 34452's fields 1 and 3 kept 27 to 31%; 33328's
  fields 1, 3, 5 and 7 kept 52 to 61%.
- The plane. In 34452's after-DOI image recording the lab's registration puts field 1 12.7 µm deeper; in that
  region the registered depth is not trustworthy in any of its four recordings, and by their MEIs the matched cells
  are the same cells ([Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md),
  entries 1 and 8). 33328's register across its recordings is not read. de Vries's standard is 10 µm over a session.
- 34452's direct test already fails: the before-DOI twin reading the after-DOI image responses
  ([Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md#where-it-stands)).
  Reading at DOI- takes the same stance, the literal before DOI, with another twin. So in 34452 a loss of image after
  DOI could come from the recording alone (my reading). Doug, 2026-11-25: *"If the data can't be compared across
  recordings, that is the problem"*.
- Fewer cells. 369 in 34452's pair against 931 in 33977's, both as stored. On 33977, by my eye, 430 cells drew
  blurrier metamers before DOI than 1,074 did ([chapter 5](05-the-lens-settings-the-sweep.md)).
- 33328's processing: the lab's code, checked against the lab's outputs, with one difference, its motion. 33328 was
  segmented on its stored rigid motion correction (the lab's method 9), as the lab segments a scan on the motion it
  already has; 33977's and 34452's Suite2P scans carry Suite2P's nonrigid registration, method 17
  ([the lab's Suite2P scans](../../../runs/lab/20261029-173100-suite2p-practice.out)). Method 17, asked for the same
  day, was killed for memory at its check ([gate 2](../../../runs/lab/20261029-174059-suite2p-gate2-motion.out)).
- 33328's two days. If its recordings are a day apart, the animal was mounted twice, and Suite2P's documentation
  warns about "significant non-rigid shifts between days". Its CaImAn match found 749 pairs, 45 to 52% of each
  recording's cells ([Datasets, chapter 5](../datasets/05-caveats.md)).
- 33328's labels. Which recording is before DOI rests on the lab's session numbering
  ([The Altered Cortex, chapter 1](../the-altered-cortex/01-the-dataset-and-the-design.md)); the dates agree with it.
- Behaviour. In 34452 the pupil fit loses the eye through the second half of the after-DOI image recording, and the
  mouse ran through the after-DOI spontaneous recording. A change of behaviour is part of what DOI does: said beside a
  result, never taken out.

### The known ends and controls

In each dataset, as on 33977:

- time alone: the two halves of the recording before DOI, beside every reading;
- each image taken out, and the labels shuffled within each image, the LDA's zero;
- each trial's values shuffled across the cells: on 33977 the recipe draws no image from them;
- the reinvoke: the recipe did its job (33977: r 0.599 before DOI, 0.590 after, the median over single trials).

Beside each result: each recording's light and register, against de Vries's standards.

The light's own control (mine, at his word). In 34452 and 33328 some fields kept their light and some lost it, while
DOI reached every field. Identification on the activity of each group's cells, before DOI against after, would show
whether the change follows the light. It is a forced subset, said first wherever it is shown.

## Results

None yet: no part of this chain has run on another dataset.

Before this chain, on other instruments, on the activity:

- 33328 in CaImAn, 2026-09-20 and 21 ([Projection, sprint 16](../projection/16-sprint-16--the-pipeline-and-the-second-animal.md)).
  The lab's FEV, the median over each pair's matched cells, before DOI → after:

  ```
  33328, 749 cells, CaImAn as delivered                  0.201 → 0.146    lower in 68% of cells
  33977, 3,254 cells, Suite2P as Erin delivered it       0.121 → 0.101    lower in 58% of cells
  ```

- 34452 in Suite2P, 2026-11-25 ([Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md),
  entries 2, 4 and 6). Before DOI the imaginary-representation report's space is built as in 33977: a held-out
  image-evoked sample names its own image among the 100 test literals in 89.5% (34452, the report's 391 cells) against
  90.0% (33977, its 548). The lab's oracle on those cells, median, from the first four tenths of each image recording,
  repeats matched:

  ```
                 before DOI    after DOI
  34452, 391       0.407         0.199
  33977, 548       0.311         0.285
  ```

- 34452: the before-DOI twin reading the after-DOI image responses fails
  ([Research Notes, chapter 4, Where it stands](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md#where-it-stands);
  the report, [mouse-34452](../../../src/reports/mouse-34452/.cover.md)).

## What it rules out, and what it does not

Nothing yet. What each outcome will be taken to mean, written before anything runs, as
[Research Notes, chapter 4](../research-notes/04-the-other-dataset-with-spontaneous-recordings.md) did for 34452:

| in one dataset | what I would say |
|---|---|
| before DOI, identification near chance (1%), or images drawn from scrambled cells | the microscope is not built in that dataset; nothing after DOI is read from it |
| all five parts of the shape | the same shape in a second mouse, through that dataset's light, plane and hours |
| some parts | each part said as it came out; the missing ones count against |
| in 34452, after-DOI metamers that lose their image | not told from its after-DOI recording, whose direct test already fails |
| the change only in the fields that lost light | the light, in that dataset |
| another shape, with the checks before DOI met | it counts against, and I say so |

In any outcome it does not:

- tell DOI from time inside a dataset;
- give a number across datasets or pool them (his word first);
- reach a saline mouse, another drug or another lab: none is in our data.

## Next

1. His word on the data. The question: *Which second dataset do you want: 34452 now, 33328's Suite2P from the lab
   with your approval, or both?*
2. 34452: floor_dataset.py, floor_space.py and features.py given a dataset name (ours, in the analysis); the lens as
   it stands on David's box; the readings here; set beside 33977's; stop.
3. 33328, at his approval: the export on the lab's computer and the fetch; the match; then as 34452.
4. For Erin, through him (dataset questions are hers): were 33328's two image recordings one session or two days, and
   when was DOI given? And does the lab have other DOI mice recorded this way? Her deck labels an earlier mouse's
   scans pre-drug and post-drug, 33245
   ([The Altered Cortex, chapter 1](../the-altered-cortex/01-the-dataset-and-the-design.md)). If two days,
   [Datasets, chapter 1](../datasets/01-the-two-scans.md) changes; Libby and I keep it.
5. Chapter 5's next step, the sweep on 33328 in CaImAn, stands down at his word.
