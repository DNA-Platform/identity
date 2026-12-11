# The reader: which twin develops the photograph

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10, in the order he said them:

> *"I mean... we see the MEI are unchanged. If we use that as a measure of representation, that can justify us using
> just the pre-DOI twin."*

> *"Now bring the DOI information to the pre-DOI twin. How should they interact. Should they have any interaction at
> all? Do we just want to know what the image looks like when trained on the pre-DOI trials? We finally have
> instantaneous metamers that look like what they are supposed to look like! That is us having a good microscope."*

> *"I have a feeling that the twin we have is splitting the difference in distortion between the two conditions in an
> attempt to understand both at once. And that hallucination averages out and it likely an invertible thing so that
> the twin can see through it. We need to ponder that"*

The same day, asked which reader should develop the photographs from here:

> *"Haha you don't get this project if you think you can narrow that. We explore everything!! That's why we have a book
> with many many ideas. I told you we are building a microscope. You asked me: oh which version is complete? ITS
> NOT!!"*

> *"We need to explore different twins (they are our microscope). I am not convinced we have our architecture yet"*

My reading: the reader is the twin whose predicted activity the metamer recipe matches. It is the half of the developer
that says what a pattern of activity stands for. A photograph of after-DOI activity is only as literal as its reader:
a reader that learned what DOI does can develop it away. So the reader is a part of the microscope with variants of its
own, each built and scored the same way, and **none of them is the reader**.

His three thoughts, pondered (mine):

1. Unchanged MEIs say each cell is driven by the same image features before DOI and after. That licenses the before-DOI
   twin as the dictionary for after-DOI activity: what each cell's activity stands for. It cannot license the after-DOI
   level, or anything that changes from trial to trial. An MEI is made from the twin's average answer, and it is
   unchanged by any increasing change of a cell's response (exact;
   [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md), its first section).
2. Splitting the difference is the DOI twin's own arithmetic. DOI reaches the twin as one learned offset on each
   first-layer feature (exact, from the code; the notes' entry of 2026-12-05). Every other weight serves both
   recordings. Whatever DOI does that one offset a feature cannot carry, the shared weights fit to both recordings at
   once. So the twin at DOI- is not the twin of the before-DOI trials alone. How far it is from one is measured against
   twins that never saw DOI.
3. An invertible change loses nothing. If DOI's change of a trial's activity can be undone, the image is all still in
   the trial. A reader that learned the change sees through it; a reader that never saw DOI does not. What the literal
   develops and a learning reader develops away is where a lossless hallucination would show.

My extension, offered to him 2026-12-10, **the specialist test** (mine): the pair's post-DOI twin identifies after-DOI
trials. If it reaches what the pre-DOI twin reaches on its own trials (about 93%), the image is all there in the
activity and the drop is a reader that cannot see through an invertible change; if it stays near 75 to 80%, the image
is held less in a single trial whatever the reader. Its refinements are under what could break it, below.

## Where it stands

**Status:** building

One reader is built and read: the no-map DOI-neuron twin held at DOI-, the microscope of
[chapter 1](01-the-microscope.md). It picks a single test trial's own image out of the 100 test images in 93% of
trials before DOI and 74% after ([chapter 8](08-holding-the-image.md)). The floor pair's two twins are trained and not
yet read; a builder is adding them to identify.py today. No twin at the microscope's settings has been trained on one
recording alone, and Lurz 2021's freeze-and-refit, planned as gate 8 of the design, was never run. "MEIs unchanged"
rests on 20 cells, all from twins other than the one in use.

## The account

### Asked for before

The pre-DOI twin as the reader of both recordings is his, from October. Doug, 2026-10-09: *"I think we just want to
see pre- and post- read on the pre- twin, but save the post- twin ones for reference and for the spectral analysis."*
The metamer pipeline's pages follow it ([metamers.py](../../../src/pipelines/metamer/figures/metamers.py)).

Each twin of a pair reading the other recording, trial by trial, is his from 2026-12-05
([Sprint 24](../projection/24-sprint-24--the-instantaneous-metamers.md)): *"pre twin also computes metamers for post
data, post twin computes metamers for pre data"*; *"Instantaneous metamers for all single trials of image-evoked
activity on each twin (pre- runs pre and post, post runs post and pre) so that's a LOT"*.

The first single-trial metamers, on the stored data in early December, were already the pair's pre-DOI twin reading
both recordings. He asked to be sure of it (2026-12-03: *"Can we confirm that they are made using the pre-DOI twin?"*;
[Research Notes, chapter 7](../research-notes/07-texture-metamers.md), entry 5).

The stance every reading here keeps is his of 2026-12-08: *"But without the comparison to non-DOI, if a hallucination is
lossless, it can be removed by the model"*; *"A subjective thing can only appear relatively, so you need a stronger
epistemic stance to justify these comparisons"*
([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)). The literal is a reader before
DOI. A reader that learned DOI is read beside it, never in its place.

### The readers

Each is a variant to build and score. Each comes with its stance in a line: which reader is the literal, what varies,
and what a difference would mean.

1. The DOI twin held at DOI- (built, read). His DOI neuron (0 before DOI, 1 after), no map, the floor-subtracted 33977
   data, the pair's 1,074 cells at FEV 0.15, five seeds as one ensemble
   ([preview.py](../../../src/analyses/digital-discriminant-twin/preview.py),
   [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py)).
   - Stance: one reader for both recordings; only the activity varies.
   - Its shared weights saw the after-DOI trials. That is where his splitting the difference would live.

2. The floor pair's pre-DOI twin, a literal that never saw DOI (trained, not read). The twin pipeline's image-only twin
   of the before-DOI recording alone: the same 1,074 cells, trained from scratch, each recording on its own sine map
   ([its record](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/digital_twin/33977-suite2p-floor/ensemble_33977-suite2p-floor-pre_B_pre-post.json)).
   It loads as `33977-suite2p-floor-pre/B/pre-post` through `pipelines.digital_twin.load_twin`, with
   [floor_space.py](../../../src/analyses/digital-discriminant-twin/floor_space.py) imported first. (B is the pipeline's
   image-only arm, not the colour twin.) It reads its own trials, and the after-DOI trials on two rulers:
   - the after-DOI recording's own map, which takes each cell's change of level out and keeps its order. That is the
     pipeline's ruler (Doug, 2026-12-05: *"Anything from a twin should be at the same scale"*,
     [activity.py](../../../src/pipelines/metamer/activity.py));
   - through the before-DOI map ([normalisation.through](../../../src/pipelines/digital_twin/data/normalisation.py)),
     which keeps the level.
   - Stance: the literal is fixed and never learned DOI; the activity varies.
   - The decoder form of this reading is De Filippo 2026's cross-epoch decoding: a classifier trained before the
     injection and tested after it
     ([their glossary](../../papers/ott--de-filippo~~psilocybin-collapses-change-detection-toward-surprise-2026/09-glossary.md)).

3. The floor pair's post-DOI twin, the specialist (trained, not read). The same, trained on the after-DOI recording
   alone ([its record](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/digital_twin/33977-suite2p-floor/ensemble_33977-suite2p-floor-pst_B_pre-post.json)).
   - It reads the after-DOI trials: the specialist test.
   - It reads the before-DOI trials. With reader 2's reading, that gives both directions of The Altered Cortex's
     asymmetry criterion ([chapter 7, clause 1](../the-altered-cortex/07-the-criteria-for-hallucination.md)). There
     the character of each direction's misses matters, which wrong images they land on, not only how many.
   - Stance: the reader changes with the activity. It asks whether the image is in the after-DOI activity for a reader
     trained on it, not how that activity looks to the literal.

   The pair is not his design for one twin of both states. Doug, 2026-12-06: *"There shouldn't be two twins. If the
   architecture allows for complete separation without generalization, you haven't designed this"*. Here its two
   twins are readers, as he asked for them on 2026-10-09 and 2026-12-05.

4. The pair at the microscope's settings (to build). Two no-map twins, each trained on one recording: the floor data,
   the same 1,074 cells, the lab's NeuroNormalizer. The first is his *"Do we just want to know what the image looks like
   when trained on the pre-DOI trials?"*; the second is the specialist beside it.
   - The normaliser has two forms, both built: each cell's standard deviation over its own recording, or over both
     recordings as the microscope's is. In the second, the after-DOI recording sets one number a cell of the literal.
   - Code: a one-recording switch in
     [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py) (GLUE, ours);
     everything else the established twin.
   - Why: readers 2 and 3 are on the sine map, so their shares sit beside the microscope's 93% and 74% only as another
     instrument's. This pair makes the specialist test like for like with [chapter 1](01-the-microscope.md)'s
     microscope.

5. Lurz 2021's freeze-and-refit (to build). The published way to bring new data to a trained core: *"In transfer
   experiments, we froze all parameters of the core and trained a new readout only"* (Lurz et al. 2021, p. 5, read in
   [the paper](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021.pdf)).
   Sinz et al. 2018 give the design in full: one core, readouts trained on one domain, on the other and on both, the
   gradient stopped so no readout's training reaches the core
   ([their Figure 4](../../papers/tolias--sinz~~stimulus-domain-transfer-in-recurrent-models-on-video-2018/13-fig4-domain-transfer-limits.md)).
   Applied across DOI (ours: the papers transfer across neurons and across stimulus domains, never across a drug):
   - the pre-DOI core frozen, readouts refitted on the after-DOI trials. Each cell may move where it reads and which
     features it weighs; the features stay the before-DOI ones;
   - one readout fitted on both recordings over the same frozen core;
   - the reverse: the post-DOI core frozen, readouts refitted on the before-DOI trials;
   - the core's batch norms held in eval mode, or left to take the new recording's statistics. The lab's trainer has
     the switch for the gradient, `detach_core` in the installed `sensorium/training/trainers.py` (read): it stops the
     core's gradient and its regulariser. It still calls `model.train()`, so the batch norms move unless they are held.
     Re-estimating batch norm on new data is a published domain adaptation (AdaBN; to fetch).

   What it answers, in Lurz's terms: the refit against the direct condition, which here is the cold-trained post twin
   (reader 3). If the refit predicts the after-DOI trials as well, after-DOI activity is a re-reading of before-DOI
   features. If not, it needs features the before-DOI core lacks. Sinz found transfer one-directional (a movie core
   carried to noise, a noise core not to movies); the reverse refit asks the same of DOI.

   Our own library warns about this machinery: for the drug comparison we never warm-start the post twin from the pre
   core, because transferred features bias it toward baseline
   ([our commentary on Lurz](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/08-commentary.md)).
   As a literal reader, that bias is the point. As a test of whether features changed, it is the hypothesis, judged
   against the cold post twin.

   Gate 8 of the design is the same machinery aimed at the DOI twin
   ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md), the revised plan): its core
   frozen, a held-out fifth of the cells' readouts fitted on before-DOI trials only, their after-DOI trials predicted at
   DOI 1 against 0, five folds. It asks whether what the DOI input learned carries to cells the twin never saw after
   DOI. Planned 2026-12-05, kept 2026-12-06, never run. It predicts at DOI 1, so it waits on his ruling about the DOI+
   reading.

6. The design's twins, as a ladder of readers (trained; looked at by eye, none read by identification). From the code,
   ordered by how much the two recordings share:
   - the twin without DOI: every weight shared, never told which trials are DOI (Doug, 2026-12-09: *"Maybe we don't
     want to label DOI. Let it generalize on its own and see what happens"*); one reader for both recordings;
   - A, his DOI neuron: one offset a first-layer feature;
   - B, DOI as a colour: its own first-layer filter for every feature, everything after shared. A is nested in B;
   - A and B with their DOI values shuffled across trials: rungs that use no DOI (Franke 2022's shuffled control);
   - the pair, readers 2 and 3: nothing shared.

   His splitting the difference is the question of where on this ladder the DOI- reading stops being a compromise.
   Doug, 2026-12-06: *"I like the idea of having many versions to compare"*. On the stored data all ten exist (931
   cells, both maps). On the floor data, A, the twin without DOI and the signed A exist on one map; at no map only A.
   The fuller set on the floor data was started on 2026-12-09 and stopped after its first twin for the sweep
   ([run-20261209-2038](../../../runs/run-20261209-2038-floor-every-twin/meta.txt)).

7. The empirical reader, no twin (to build). Kay's matching by correlation, with each image's predicted activity
   replaced by its measured mean over its other repeats: the leave-one-out mean of the lab's oracle (Walker 2019;
   Lurz 2021). The template is ours.
   - Within a recording it is a specialist with no model.
   - Across, an after-DOI trial matched to the before-DOI means, it is De Filippo's cross-epoch generalization in
     template form.
   - It learns nothing, so it cannot split any difference. Its limit is its templates: 8 or 9 other repeats an image,
     noisier after DOI.

8. A reader with a noise model (to build). The twin's prediction as each image's mean, and the covariance of the
   trials about it by a published regularised estimator: shrinkage toward a sphere (Ledoit and Wolf 2004) or shared
   fluctuations (factor analysis, Santhanam et al. 2009), chosen by held-out likelihood as the imaginary-representation
   report's [three_qdas.py](../../../src/analyses/discriminant-analysis/three_qdas.py) chooses.
   - Identification by that Gaussian likelihood is how van Bergen and Jehee 2018 decode with an encoding model and its
     noise covariance (read). They found that a decoder blind to correlated noise misjudges the uncertainty, and that
     correlations that follow tuning matter most.
   - The covariance from the before-DOI trials is the literal's noise; from the after-DOI trials, the specialist's.
   - My reading (mine): this is where invertible can mean more than the average. A twin can see through a change of
     the mean response. A change that varies from trial to trial but stays in a few directions can be seen through
     only by a reader that knows those directions.
   - Its bits are read only after the misleading-evidence check (Royall's bound, as three_qdas.py checks it).

9. The DOI+ reader (in the file, off the pages). The DOI twin held at DOI+ reading the after-DOI trials, kept in
   [twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz) and not read
   here, at his word: *"can you please not use this control"* (2026-12-10). Every plan above that would want it, as what
   DOI information adds to a reader, waits on his ruling.

Not planned, by his rulings:

- Lurz's other join of matched scans, shared features with *"a scan-specific scale and bias for each neuron after the
  linear readout"* (p. 5). It is the design's rung E, dropped on 2026-12-06: *"\"DOI on each neuron's own gain.\" - why
  this? I don't accept any limiting model at all"*.
- Error-in-variables with the twin as its tuning function (Garon, Keeley and Williams 2026), which also keeps one
  reader across conditions; he rejected the twin in that role
  ([purpose.md](../../../src/analyses/error-in-variables/purpose.md)).

### How every reader is read

The same instrument for every reader, so that only the reader differs:

- identification on the activity, [chapter 8](08-holding-the-image.md)'s measure, on the same 992 before-DOI and 971
  after-DOI single test trials of the 100 images. Ranked by the reader's own likelihood, and by Kay's correlation beside
  it, as the [analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md) now asks. Known ends first,
  where they should sit: each trial's values scrambled across the cells (as
  [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py) scrambles them) near chance,
  1%; the reader's own noiseless prediction at the top;
- its single-trial metamers of the same trials, by Cobos's recipe
  ([Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)), looked at
  by him first, with the scrambled check beside them;
- [chapter 7](07-what-the-distortion-is.md)'s texture statistics of those metamers, read by the report's LDA in bits,
  each image taken out, held out. Two readers' metamers are compared only as groups by the discriminant, never trial
  against trial (the second red rule of [Doing Science](../doing-science/.cover.md));
- time alone for each reader: the before-DOI recording's first half against its second
  ([chapter 15](15-time-and-doi.md));
- the scorecard beside each: its validation, its FEVE, the lab's oracle of the data it reads, each with its cell set.

### MEIs unchanged, measured on the twin in use

His license for the pre-DOI twin is the MEIs, and his rule for MEIs is to look first. Doug, 2026-10-23: *"I don't like
that you are using numbers and not looking at the MEI. You have proven blind to this artifact yet you insist on
quantifying."* ([Sprint 19](../projection/19-sprint-19--the-sinusoidal-twins.md)). So, in this order:

1. The twin in use has no MEIs: its preview ran with `--no-meis`, and
   [its record](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/preview.json)
   has none. [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py) without that flag makes them at
   DOI 0 and 1, by Walker's recipe, for the twenty cells the MEI comparison opens with. All 1,074 cells at both values,
   about 2,150 MEIs, at his word.
2. The floor pair on every cell with both MEIs on disk: 896 of the 1,074 (960 before-DOI MEIs, 896 after). The MEI
   pipeline's own `organize` and `figures` phases ([organize.py](../../../src/pipelines/mei/organize.py)), run through
   [floor_pipelines.py](../../../src/analyses/digital-discriminant-twin/floor_pipelines.py) without the `--cells 20` they
   ran with. The remaining cells' MEIs on the card.
3. Each page beside the reference MEIs: [the paper's page](../../theory/sinusoidal-normalization/figures/meis.png) and
   Lurz 2021's
   [Figure 6](../../papers/sinz--lurz~~generalization-in-data-driven-models-of-v1-2021/14-fig6-meis.md). The same
   neurons beside the reference wherever the reference has them.
4. Only then the numbers, as support: the pipeline's shift-tolerant aligned correlation, against its different-cell
   null.
5. Before any difference is called a change, the split-half reference (ours): two twins trained on halves of the
   before-DOI recording that share no images, their MEIs compared cell by cell. That is what "unchanged" looks like with
   independent data.

### Where each runs, and its size

```
reader or step                                          state        on the box
the DOI twin at DOI-                                    read         done; the run took 5 s
the pair's two twins, both rulers, both directions      trained      seconds
the pair at no map, one recording each, two forms       to train     about 15 min a twin, the first seed timed
freeze-and-refit: three refits, two batch-norm forms    to build     readouts only, about an hour, timed first
gate 8, five folds                                      planned      about 1.5 h; waits on his ruling
the ladder on the stored data, ten twins                trained      seconds a twin
the ladder at no map on the floor data, four twins      to train     about an hour
the empirical reader                                    to build     seconds
the reader with a noise model                           to build     minutes
a reader's single-trial metamers, 1,963 test trials     to make      about 25 min
MEIs of the twin in use, 20 cells at DOI 0 and 1        to make      minutes
MEIs of the floor pair, 896 cells, organize + figures   on disk      minutes, no card
the split-half twins and their MEIs                     to build     about 1 h 15 min, timed first
```

Sizes from today's runs: identification took 5 s
([run-20261210-0203](../../../runs/run-20261210-0203-identify/meta.txt)); single-trial metamers took 12.2 minutes for
992 trials ([run-20261210-0004](../../../runs/run-20261210-0004-hallucination-hunt/log.txt)); a joint no-map twin took
about 2.5 minutes a seed (its ensemble record). The rest are estimates, each timed on its first seed before the rest.

Everything runs on David's box by the run protocol (`bash src/.lib/the-skillset/01-als-remote--box.sh`, `status`
first). Here, only reading and pages from what the box made. Nothing needs the lab's computers, and `src/pipelines` is
imported, never edited.

### Sources

Read in the library, at least the abstract and the methods:

- Lurz et al. 2021: the paper book's chapters (abstract to commentary, Figures 4 to 6) and the PDF's pages 4 to 6
  (readout sharing, training, transfer).
- Sinz et al. 2018: abstract, methods, Figure 4.
- De Filippo et al. 2026: abstract, methods (the design), the glossary's cross-epoch decoding, the results on decoding.
- Michaiel, Parker and Niell 2019: the summary and its assertions, methods.
- van Bergen and Jehee 2018: the PDF's abstract and sections 2.5 to 2.7.
- Walker et al. 2019: abstract, methods.
- Cobos et al. 2022: abstract, methods.

Ours, read for this chapter: [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md) (the
plans, the ladder, gate 8, the ten twins, Where it stands, the entries);
[chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md) (two twins of one
recording); [chapter 7](../research-notes/07-texture-metamers.md) (the twin of the 2026-12-03 single-trial metamers);
[The Altered Cortex](../the-altered-cortex/02-the-question-made-falsifiable.md), chapters 2 and 7;
[Doing Science](../doing-science/.cover.md); Sprints 19 and 24; the
[analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md); this book's chapters 1, 7, 8 and 15; the
code linked above.

Only named here:

- Franke et al. 2022: not in the library; known here through Research Notes chapter 10's first pass.
- Kay, Naselaris, Prenger and Gallant 2008: not in the library; its abstract only, as the imaginary-representation deck
  quotes it ([chapter 8](08-holding-the-image.md)).
- Santhanam et al. 2009 and Garon, Keeley and Williams 2026: in the library, not read for this chapter.
- Ledoit and Wolf 2004, and Royall's bound: named in three_qdas.py.
- AdaBN.

### To fetch, at Doug's word

Not in the library, unread:

- Kay, Naselaris, Prenger and Gallant 2008, *Identifying natural images from human brain activity*, Nature.
- Franke et al. 2022, *State-dependent pupil dilation rapidly shifts visual feature selectivity*, Nature: the state
  channel, the drug arms as separate models, the shuffled control.
- Li, Wang, Shi, Liu and Hou 2016, *Revisiting batch normalization for practical domain adaptation* (AdaBN), arXiv.
- Royall 2000, *On the probability of observing misleading statistical evidence*, Journal of the American Statistical
  Association.
- Ledoit and Wolf 2004, *A well-conditioned estimator for large-dimensional covariance matrices*, Journal of
  Multivariate Analysis.

## Potential, and what could break it

### What it could add

- A literal that cannot undo anything. Readers 2 and 4 never saw DOI. If the after-DOI trials they develop show what
  [chapter 7](07-what-the-distortion-is.md) found (longer, more regular strokes; lattices), the distortion is in the
  activity as the before-DOI dictionary reads it, not something shared weights made while fitting both recordings.
- Two developments of one trial (mine). The literal's metamer of an after-DOI trial beside the specialist's metamer of
  the same trial. What the literal draws and the specialist develops away is the part of DOI's change a reader can learn
  to undo: the lossless part, in his words. Looked at by him; read only as groups by chapter 7's discriminant.
- How DOI acts, split two ways (mine). The gap between the two specialists, each on its own trials, is image lost from
  a single trial for readers trained on it. The gap between the specialist and the literal on the after-DOI trials is
  what DOI changed that a reader can learn. Both are DOI's effect, read by different instruments.
- His splitting the difference, put on a scale. On the before-DOI trials, the ladder says whether sharing the
  recordings helps the literal (more trials) or costs it (a compromise).
- Resolution. The reader is one setting of the developer. Scored on the same trials, the readers say which development
  sharpens the photograph, and his eye says which looks like what it should.
- The license, measured. MEIs on every cell, on the twin in use, beside a split-half reference. A cell whose MEI differs
  beyond the reference is where DOI changed what drives a cell: a finding about how DOI acts, and a cell the literal
  misreads by construction.

### What could break it, and what guards it

The instrument's failure modes, each with its guard. None is a rival to DOI's effect; each is how much a reading of it
can blur.

1. Readers on different rulers. The pair reads each recording on its own sine map; the microscope reads with no map.
   Guard: compare within a reader's family (pre-by-pre against post-by-post), and use the no-map pair (reader 4) for
   comparisons with the microscope. My test's "about 93%" belongs to the DOI twin, so it is refined to the specialist's
   own pre-DOI partner (mine).
2. A reader trained on noisier data reads worse, whatever the trial carries. Guard: each reader's validation, FEVE and
   signal correlation beside its identification. The post twin's signal correlation is about the pre twin's (Results),
   so a lower post-by-post share would come more from the single trial than from the reader (my reading; FEVE is scored
   on different cells in the two).
3. Identification is a lower bound. A reader's share says a trial carries at least that much of its image for that
   reader. So "whatever the reader" in my test can mean only the readers we have built (my refinement). Guard: the
   empirical reader and the noise-model reader, which see what a twin's likelihood of independent cells cannot.
4. Less reliable responses after DOI. The lab's oracle falls from 0.460 to 0.428 on the 931 matched cells (stored
   deconvolved amplitude, each image cut to the same repeats; Research Notes, chapter 10), and from 0.251 to 0.222 on the
   floor-subtracted data (the median over every unit of each recording; [chapter 2](02-cleaning-the-lens-the-floor.md)).
   That is DOI's change in the activity (Doug, 2026-12-09: *"Less reliable responses sounds like hallucination."*). It
   lowers every reader's share of the after-DOI trials; it is measured, never removed.
5. The level and the ruler. DOI's fall in response gain is DOI's own (Michaiel 2019). Across the two recordings the
   level also carries the light's fall (x0.82 between the image recordings) and the lab's rescale of each recording's
   movie ([the analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md), The light;
   [chapter 15](15-time-and-doi.md)). The recording's own map takes all three out; the pre map and the microscope's one
   scale keep all three. Guard: both rulers, and Kay's correlation beside the likelihood. Correlation over the cells is
   free only of a gain shared by every cell in a trial, and a cell's fall varies: after DOI a cell's mean is 0.82 of its
   mean before at the median, 0.68 to 1.01 (the 3,256 matched cells' stored responses, every trial).
6. More trials, or a compromise. The DOI twin sees each of the 4,741 training images shown in both recordings twice,
   once in each state; a twin of one recording sees each once. A difference between them on before-DOI trials mixes the
   two. Guard: the ladder brackets the DOI twin, the twin without DOI sharing everything and the pair nothing. An
   equal-data control, the DOI twin trained on half of each recording's training trials, is ours, at his word.
7. A frozen core leans to the literal by construction. Guard: the refit is read against the cold post twin, and its
   machinery is checked first: the pre core's readouts refitted on the before-DOI trials should give back the pre
   twin's own validation. Both batch-norm forms are built and named.
8. The license's limits. An MEI is gain-blind and made from the average (exact), so unchanged MEIs say nothing of the
   after-DOI level or of a hallucination that averages out: *"A trial-averaged instrument (an MEI, a metamer) sees
   per-trial displacements as blur"* ([The Altered Cortex, chapter 2](../the-altered-cortex/02-the-question-made-falsifiable.md)).
   - The DOI twin's DOI-/DOI+ sameness is partly its architecture's answer (point 2 of my reading).
   - The reference of two twins of one recording (0.938, Results) shares trials, so it is generous.
   - The stored pair's 0.821 mixes a change in what drives a cell with the post twin's noisier data.
   - Guard: the split-half twins, and looking first.
9. The cells. Every reader reads the pair's cells, FEV 0.15 in both recordings. On the stored data, 433 of the 3,256
   tracked cells reach it before DOI only (Research Notes, chapter 10). What DOI did to them is outside every reader
   here.
10. Time. DOI and time are confounded by design: one image recording on each side, started 3 hours 8 minutes apart
    ([chapter 15](15-time-and-doi.md)). Guard within the design: time alone, the before-DOI halves, for each reader. The
    published designs that separate the two have saline arms (Michaiel 2019; De Filippo 2026, saline on the first day);
    this recording has none.
11. The DOI+ reader is off the pages; every reading that wants it waits.
12. One animal, one dataset, one processing: 33977, Suite2P with the floor subtracted.

The known ends, read before any reader's after-DOI trials:

- each trial's values scrambled across the cells: chance in identification (1%), tangled strokes in the metamers;
- the reader's own noiseless prediction: the top of identification;
- each reader on its own recording's trials: that reader's top;
- the shuffled-value twins: rungs that use no DOI;
- for MEIs: a cell against a different cell, and the split halves.

## Results

### The reader read

The no-map DOI-neuron twin held at DOI-, the floor-subtracted 33977 data, the pair's 1,074 cells, every single test
trial of the 100 images shown in both recordings
([twin-no-map-floor.json](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.json);
[chapter 8](08-holding-the-image.md)):

```
own image ranked first among the 100     before DOI   918 of 992   93%
                                         after DOI    721 of 971   74%
                                         chance                     1%
```

Image by image, each image's share of its trials identified: 79 of 100 lower after DOI, 9 higher, 12 the same
(Wilcoxon signed-rank, p 3e-14).

Why reader 8's bits wait on a check. The twin's own Poisson evidence for each trial's image, log2(100 P) bits, read by
me today from the kept file
([twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz); no script
writes these shares):

```
single trials misled by 8 bits or more     before DOI   5.65%    after DOI   21.9%    the bound allows   0.39%
single trials misled by 32 bits or more    before DOI   3.73%    after DOI   15.7%
```

By Royall's bound, a likelihood true to the data misleads by c bits or more in at most 2^-c of trials (as
[three_qdas.py](../../../src/analyses/discriminant-analysis/three_qdas.py) checks it). Before DOI the twin's bits do
so about fourteen times as often at 8 bits; [chapter 8](08-holding-the-image.md) records them as a failed instrument.

### The readers trained and not yet read

The floor pair, trained on the box on 2026-12-09 (build df7e78c3c), each twin from scratch on one recording, the same
1,074 cells, each recording on its own sine map
([validation, before DOI](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/digital_twin/33977-suite2p-floor/validation/validate_33977-suite2p-floor-pre_B_pre-post.json);
[after DOI](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/digital_twin/33977-suite2p-floor/validation/validate_33977-suite2p-floor-pst_B_pre-post.json)):

```
                                                   pre-DOI twin         post-DOI twin
validation r, its five seeds                       0.278 to 0.280       0.253 to 0.263
FEVE, median over the cells it scores              0.583 (645 cells)    0.633 (449 cells)
signal correlation, median over the 1,074 cells    0.607                0.601
single-trial correlation, median                   0.298                0.282
```

Measured by the twin pipeline's validation, each twin on its own recording's test trials.

The ten twins of the design on the stored data (931 cells), and on the floor data the one-map DOI twin, the one-map
twin without DOI and the sweep's twins: trained, their pictures looked at, none read by identification. Their
validation is in [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md) and the
[analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md).

Freeze-and-refit, gate 8, the no-map pair, the empirical reader and the noise-model reader: none yet.

### MEIs, looked at first

- The stored DOI twin's MEIs at DOI- and DOI+
  ([meis.png](../../../src/analyses/digital-discriminant-twin/meis.png)). Doug, 2026-12-08: *"Good the MEI is exactly
  as predicted. We expected them to be the same"*.
- The floor one-map DOI twin's twenty cells
  ([meis-floor.png](../../../src/analyses/digital-discriminant-twin/meis-floor.png)), by my eye today: each cell's MEI at
  DOI+ is its MEI at DOI-, the same feature in the same place at the same polarity.
- The floor pair's twenty cells
  ([its comparison page](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/mei/33977-suite2p-floor/figures/comparison/page-01.png)),
  by my eye today: the same feature in the same place for all twenty, the detail changed in a few. Unit 11354's two
  dark dots above a bright band become one faint dark band; unit 6237's textured upper edge becomes a smooth band;
  unit 136 gains faint lines about its dark spot.
- Beside [the paper's page](../../theory/sinusoidal-normalization/figures/meis.png), which shows other cells: most of
  the floor's MEIs are compact features fading to grey, as there; a few are broad dark blobs heavier than any on it
  (units 10184 and 4129, in both twins).

His reading of these pages stands over mine. Then the numbers, as support: the pipeline's shift-tolerant aligned
correlation of a cell's two MEIs.

```
                                                        cells   median                     range
the floor one-map DOI twin, DOI- against DOI+             20     0.983                      0.914 to 0.993
the floor pair, before DOI against after                  20     0.922                      0.849 to 0.955
  a cell against a different cell, the pair's null               0.559                      95th percentile 0.832
the stored DOI twins told DOI, DOI- against DOI+          20     0.967 to 0.985 (four twins' medians)
  the same twins with DOI shuffled                        20     0.988 to 0.998 (theirs)
the stored pair, before DOI against after                931     0.821
two twins of one recording, the stored data              329     0.938 before DOI, 0.935 after
```

Sources: the floor one-map twin's
[preview.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-floor/preview.json);
the pair's
[null](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/pipelines/mei/33977-suite2p-floor/organized/walker/mei_prepost_aligned_corr_null.json)
and its organized stacks beside it; [Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)
for the stored DOI twins and the stored pair;
[chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md) for the two
twins of one recording.

The stored pair's MEI filter, the MEI pipeline's own page for its 931 cells
([spectrum-and-filter-log.png](../../../src/pipelines/mei/artifacts/33977-suite2p/figures/spectrum-and-filter-log.png)),
looked at by me today: from before-DOI MEIs to after-DOI MEIs the filter is near 1 up to about 0.15 cycles per degree
and rises to 2.91 at 0.21. There both spectra have fallen more than a hundredfold from their lowest frequencies. Not
read in the notes. The filter is his technique, his to rule on.

### Published, beside them

- Michaiel, Parker and Niell 2019, DOI at 10 mg/kg (ours is 2), awake mouse V1
  ([their assertions](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/02-abstract.md)):
  response gain and surround suppression fall; retinotopy, tuning and receptive fields are not rejected, failed
  rejections rather than equivalence (retinotopy p 0.999; orientation selectivity p 0.214, 91 cells; spike-triggered
  average correlation p 0.348, 41 cells).
- De Filippo et al. 2026, psilocybin: receptive fields unchanged, and cross-epoch decoding of image identity not
  significantly altered.

## What it rules out, and what it does not

It rules out:

- One reader chosen before the readers are scored (his ruling, 2026-12-10).
- Reading unchanged MEIs as "nothing changed". Exact: an MEI cannot see a change of a cell's level, or anything that
  varies from trial to trial.
- The DOI twin's DOI-/DOI+ MEI sameness as evidence apart from its architecture: DOI enters it as one offset a
  first-layer feature.
- Reading the DOI+ reader while it is off the pages.

It does not:

- Say whether the image is all there in an after-DOI trial. The specialist test is not read.
- Say whether the DOI twin at DOI- is a compromise. No twin at its settings has been trained on one recording.
- Show the MEIs unchanged on the twin in use, on more than 20 cells of the floor data, or against a split-half
  reference.
- Separate DOI from time: one image recording on each side.
- Reach the cells DOI made unreliable. Every reader reads cells at FEV 0.15 in both recordings.
- Reach past one animal and one dataset.

## Next

1. Read the floor pair's two twins with identify.py, the builder's change today: pre-by-pre, post-by-post (the
   specialist test), the pre twin reading the after-DOI trials on both rulers, the post twin reading the before-DOI
   trials. Known ends first. Seconds on the box. Stops at one page and its numbers in this chapter.
2. The empirical reader on the same trials, within each recording and across. Seconds. Stops at its shares beside the
   twins'.
3. MEIs, looked at first: the twin in use's twenty at DOI 0 and 1, then the pair's 896, then the numbers. Minutes.
   Stops at the pages in front of him.
4. Train the no-map pair in both normaliser forms, four twins, and read them as in step 1. About an hour. Stops at the
   specialist test like for like with the microscope.
5. Freeze-and-refit, its instrument check first. About an hour. Stops at the refits against the cold post twin.
6. The ladder: identification by the ten stored twins (seconds), then the four no-map floor twins (about an hour).
7. The noise-model reader, Royall's check before any bit is read.
8. For each reader read: its single-trial metamers of the test trials, chapter 7's texture statistics and LDA, and his
   eye.
9. The split-half twins, the reference for the MEIs.

Questions for Doug:

- Does gate 8's prediction at DOI 1, a check of the twin rather than a reading of a photograph, count as the DOI+
  control you asked us not to use?
- Do you want to look at the stored pair's MEI filter, the rise at 0.21 cycles per degree, beside its MEIs?
