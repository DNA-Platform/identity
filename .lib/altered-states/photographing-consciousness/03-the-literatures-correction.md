# The literature's correction, through the lab's code

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10:

> *"Should we use the lab code to pull 33977 and implement that correction in the literature? You said it is
> something well defined, but needs to happen in the pipeline. Maybe Jake's lab code already has it"*

> *"We want to try our new correction, my flat envelope adjustment, going back to the lab and applying the suite2p
> correction from the literature to correct drift and then doing my envelope correction etc... many different forms
> to see where the best resolution is."*

My reading: the correction is Suite2P's own baseline step. Suite2P's pipeline takes each trace's sliding baseline off
before OASIS deconvolves it. The lab's spike method 7 runs OASIS without that step, which leaves the floor of
[chapter 2](02-cleaning-the-lens-the-floor.md) under every event.

- *Well defined*: every setting is Suite2P's or the lab's. Nothing is fitted.
- *In the pipeline*: it acts on every frame of each neuron's fluorescence, before the deconvolution and before the
  exporter turns frames into one response a trial. Our delivered data contain only the responses, so it is done in the
  lab, on the traces the lab stores, with the lab's own call and one step restored.
- Jake's lab code, as read on 2026-10-13, **does not take the baseline off**. Whether it does today is the first
  probe of the job below.

Then his flat envelope ([chapter 4](04-one-correction-a-model-of-the-data.md)) goes on top, and the floor stays beside it, each one lens
on the same microscope. I add no idea of my own. David read the lab's records for the plan today; the plan below is
his, with my corrections marked.

## Where it stands

**Status:** waiting on Doug

The plan is sized and nothing has run. The job is a probe of the lab's code, the correction on every stored trace of
the four recordings, and the lab's own exporters: about half an hour of 4-CPU containers. It **waits on his explicit
yes**. Nothing has run on the lab's computers since his stop of 2026-12-09. The decay time it uses is a question for
Erin.

## The account

### What the lab's code does

Read in the lab's code (reimerlab/pipeline, master ed73cf54, read 2026-10-13;
[the record](../../../runs/lab/20261013-170541-suite2p-code.out)) and checked against its stored rows:

- The stored trace, `meso.Fluorescence.Trace` of segmentation 19, is Suite2P's neuropil-subtracted trace in each
  field's own scale. The lab rescales each field's movie by that movie's minimum and maximum before Suite2P reads it
  (the record, lines 825-857). Remade from the raw movie of 12-1, field 1, its first 1,000 frames
  ([raw-f-check](../../../runs/lab/20261209-124340-raw-f-check-33977.out)):

```
stored = 3.854 (F - 0.7 Fneu) + 292.4     per cell r 1.000000, median and 1st percentile of 3,392 masks
stored against F alone                    per cell r 0.943, median
```

- In 12-2's four fields the scale is 3.88 to 3.99 ([the 12-2 run](../../../runs/lab/20261209-125423-f0-events-33977-12-2.out)).
  It is not measured for 12-1's other fields, 17-1 or 17-3.
- Spike method 7 calls `dcnv.oasis(trace, batch_size=1, tau=0.5, fs=fps)` on the stored trace, with no baseline
  removed (lines 1590-1605). Rerun on seven stored traces of 12-1 and 12-2, it gives the stored activity exactly:
  largest difference 0 ([spike method 7](../../../runs/lab/20261027-214942-suite2p-spike-method-7.out)).
- Segmentation 19's Suite2P settings do list Suite2P's baseline: `dcnv_preprocess`, maximin, 60 s, σ 10 frames
  (lines 936-941). But `do_deconvolution` is False (line 868), and the spike method never calls `preprocess`.
- The code refuses any other spike method on segmentation 19 (lines 1511-1512).
- Its tau is marked "hardcoded for GCaMP8m" (lines 861 and 1592). 33977 is GCaMP6s by the lab's tables
  ([the Reimer lab](../../../src/.lib/the-skillset/02-01-als-remote-lab--the-reimer-lab.md), *Our data, at the
  source*).

One thing the code as read does not explain. It stores Suite2P's `F.npy` (lines 955 and 1003-1007), while 33977's
rows are F − 0.7 Fneu. So the rows were made by another version than the one read. The correction acts on the stored
trace either way.

### What the literature does

Suite2P's pipeline, in its code (Suite2P 0.14.4 in our `.venv`: `run_s2p.py` lines 202-209, `extraction/dcnv.py`
lines 92-142, `default_ops.py` lines 160-164) and in its documentation
([Spike deconvolution](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-deconvolution.md)):

```
Fc = F - 0.7 Fneu             the neuropil taken off: the stored trace, up to the lab's scale and offset
B  = maximin(Fc)              a Gaussian of σ 10 frames, the running minimum over 60 s, then the running maximum
s  = OASIS(Fc - B; tau, fs)   non-negativity only, no sparsity penalty
```

The lab's spike method 7 is the last line run on Fc itself, with B left in.

On the stored trace the chain needs no movie. For a positive scale a and any offset b:

```
maximin(a y + b) = a maximin(y) + b        so the baseline step removes b
OASIS(a y)       = a OASIS(y)              its constraint is a cone
```

So the chain on the stored trace gives Suite2P's events in each field's scale. This is exact for 0.14.4's scipy
filters, which keep a constant at the trace's ends. From the code, not run: these are the events Suite2P's pipeline
would have stored with the lab's own settings.

The published grounding, read in the library:

- OASIS's own model has the baseline in it: fluorescence y_t = a c_t + b + noise. For a known baseline, "one merely
  needs to initialize OASIS by subtracting ... the baseline b". Of "drifting baselines b" the authors write that the
  algorithm could "operate over shorter temporal windows, but we do not pursue this here" (Friedrich, Zhou &
  Paninski 2017, Methods; [the paper](../../papers/paninski--friedrich~~oasis-deconvolves-calcium-traces-online-2017/.cover.md)).
  My reading: Suite2P's 60 s maximin is such a window.
- Pachitariu, Stringer & Harris 2018, the paper behind Suite2P's choice
  ([the paper](../../papers/harris--pachitariu~~unconstrained-deconvolution-infers-spikes-robustly-2018/.cover.md)):
  - deconvolution with no penalty did best in their tests;
  - the kernel's timescale is fixed from the indicator, in three groups: fast 0.7 s, medium 1.25 s and slow 2 s
    (Methods; 0.75 s in Results);
  - lengthening or shortening it by a factor of 2 "did not significantly affect performance";
  - their benchmark without ground truth is a repeat reliability: the correlation of responses to repeated stimuli.
- Neither divides by F0. The FAQ offers the division only "If you really need to compare absolute firing rates", and
  warns that "these choices will affect your result and interpretation"
  ([FAQ](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/suite2p-docs-faq.md)).

The decay time, tau, in the sources the library has:

- Chen et al. 2013 named GCaMP6s, 6m and 6f "for slow, medium and fast kinetics, respectively"
  ([the paper](../../papers/kim--chen~~gcamp6-sensors-detect-single-action-potentials-2013/.cover.md)). In mouse V1,
  GCaMP6s's half decay after one action potential is about 0.55 s (Fig. 3f, read by eye; its axis prints 0.6 where
  0.4 belongs). As an exponential's time constant that is about 0.8 s (t½ / ln 2, my conversion).
- Pachitariu et al. 2018 set the GCaMP6 timescales "according to their version". My reading is that 6s falls in their
  slow group, 2 s.
- Rupprecht et al. 2021 tuned Suite2P's OASIS against ground truth. Of tau, sig_baseline and win_baseline, "only the
  first two significantly affected the performance of the algorithm in our hands" (Methods; tau searched from 0.5 to
  3 s; [the paper](../../papers/friedrich--rupprecht~~cascade-infers-spike-rates-from-ground-truth-2021/.cover.md)).
- The Allen Brain Observatory set its decay constant from optical and electrical recordings "with the same genetic
  background and calcium indicator" (de Vries et al. 2020, Methods;
  [the paper](../../papers/koch--de-vries~~allen-brain-observatory-surveys-mouse-visual-cortex-2020/.cover.md)).

Against the lab's 0.5 s:

```
Chen's about 0.8 s                    a factor of 1.6, inside the factor of 2 Pachitariu tested
a slow group's 2 s (my reading)       a factor of 4, outside it
```

Which tau to use for 33977 is Erin's to say (Questions for Erin).

### Why it is not the floor again

In chapter 2 I took the floor off after the deconvolution, from each cell's own responses, and wrote that OASIS is
linear but for its clip at zero. Read against the code, that is an approximation.

- OASIS lets the calcium fall each frame to no less than g times its last value, g = 0.81 here (`dcnv.py` lines
  20-37). With a floor under the trace, that leaves room to fall by 19% of the floor a frame, more than most noise. So
  the fit follows the noise down and up, and puts an event at most frames.
- From a baselined trace there is little room to fall, and the noise at rest is pooled into stretches with no event.
- So the stored events carry differenced noise on top of the floor. No subtraction after the fact takes that noise
  back out.

Measured on 12-2, the spontaneous recording before DOI, as each field's median over its soma units:

```
frames at rest    Suite2P's chain                77.4% to 77.9%    the 2026-12-09 run; its outputs since removed
                  as stored (spike method 7)     29.9% to 35.9%    the delivered files, read 2026-12-10
```

The sources are [the 12-2 run](../../../runs/lab/20261209-125423-f0-events-33977-12-2.out) and the delivered files in
`library/data/33977-suite2p/DOI_33977_12_2_predrug_spont/` (814, 915, 813 and 907 soma units).

I also checked the algebra on synthetic traces, here, in seconds, with Suite2P 0.14.4's own functions; this is not
data. On 200 made-up traces of 11,400 frames with a constant floor known exactly, taking the floor off after OASIS
left events at rest in 48% of frames, where the chain left 79%. Those events also followed the true spikes less
closely: r 0.91 against 0.98, the median over the 200 traces. The sizes depend on the noise and the rates I chose;
only the direction carries over.

### The variants

Doug, 2026-12-10: *"We explore everything!!"* Each variant is built and scored as a lens on chapter 17. None
replaces another.

1. As stored: the lab's spike method 7 (`33977-suite2p`). This is the reference.
2. The floor subtracted: chapter 2's correction, after the deconvolution, from each cell's responses
   (`33977-suite2p-floor`). It exists.
3. The literature's correction: Suite2P's chain on the stored traces of all four recordings, through the lab's
   exporters. To build, at his yes.
4. The literature's correction with his flat envelope on top: variant 3's responses, then his adjustment, recording by
   recording, as [chapter 4](04-one-correction-a-model-of-the-data.md) sets it. To build after variant 3. Its open settings (the
   window, each neuron or each field, negative values) are his.

Variants 3 and 4 each split further, as answers come:

- tau: the lab's 0.5 s, and Erin's value for GCaMP6s if it differs.
- Units: each field's rescaled units as stored, and the microscope's units with the lab's rescale undone. Undoing it
  needs one 1,000-frame movie read per recording, about 3 minutes for 12-2 alone on 2026-12-09. It is not Suite2P's
  step, and it reads the movie, so it waits on his word.
- The FAQ's division by F0: this needs F before the neuropil comes off, so the whole movie, the job he stopped.
  Chapter 2 found that every division of the approximate floors reversed the drift. It waits on his word.

The job covers all four recordings. The two image recordings make the twin's dataset. The two spontaneous ones get a
correction for the first time, since the floor dataset has none. Doug, 2026-12-09: *"If you need continuitty for the
correction, you'll need the spontaneous recordings."*

For the spontaneous recordings there is also a route with no lab read, from my notes
([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md), *The floor*): rebuild each
cell's calcium from its stored events by OASIS's recursion, and take (1 − g) of that calcium's Suite2P baseline off
each frame's events. It stays a variant, as [chapter 16](16-spontaneous-metamers.md) keeps it, and it is approximate:

- the recursion rebuilds OASIS's fitted calcium, not the fluorescence;
- the first pool's value is never output (`dcnv.py` line 37);
- it subtracts after OASIS, which is not the chain (above);
- the lab read it saves is small: the two spontaneous recordings' soma traces, about 0.33 GB.

### The build, step by step

Nothing in steps 2 to 7 runs before his yes.

1. Ask, in one message: each run with its image, CPUs, memory, minutes, disk and what it answers. This section is the
   draft of that message; the question is in Next.
2. `lab.sh check`. The route was last used on 2026-12-09.
3. Probe, seconds, text only, in the lab's Suite2P image (`suite2p-minion:310`, Suite2P 1.0.0.1;
   [its record](../../../runs/lab/20261013-170428-suite2p-source.out)):
   - print `dcnv.baseline_maximin`, to see how 1.0.0.1 treats a trace's ends;
   - search the lab's working copy and the image for `preprocess` or a new spike method, and read
     `shared.SpikeMethod` again. If the lab has added the step since 2026-10-13, theirs is used;
   - list what is left in `~/doug-out`. The spontaneous export reads our October stack-coordinate runs, because the
     lab never registered 12-2 and 17-1 ([the October export](../../../runs/lab/20261012-235018-spontaneous-33977-1-19-7.out));
   - mine: read whether each recording's stored traces go below zero somewhere, as 12-1's do. F − 0.7 Fneu can and F
     cannot, and only 12-1 and 12-2 were remade from the movie.
4. One field first: 12-2 field 1, 1,588 traces × 11,400 frames, 4 CPUs, 16 to 32 GB, about a minute.
   - OASIS on the stored traces must give the stored method-7 rows exactly, difference 0, as on 2026-10-27. If not,
     stop.
   - Then `preprocess` (maximin, 60 s, σ 10 frames) and OASIS, with `device=cpu`: the image's default is CUDA, which
     fails there ([the record](../../../runs/lab/20261209-122920-f-scale-33977.out)). The share at rest must come
     back near 77%, the known end from 2026-12-09.
5. Every soma unit of 12-1, 12-2, 17-1 and 17-3, field by field: the chain, no movie, no division.
   - It reuses [the 2026-12-09 script](../../../runs/lab/20261209-123554-f0-events-33977.py), which reads only the
     stored traces, with its F0 division removed. It writes what the exporters read: `field<f>-downstream.npz`,
     `units.csv` and `stack_coordinates.csv`.
   - My correction: David's plan commits that file to src/pipelines/export. It goes in
     [the analysis](../../../src/analyses/digital-discriminant-twin/.cover.md) instead, because src/pipelines stay
     untouched at Doug's word (*"put everything new in that analysis too"*, 2026-12-09).
   - It reads about 3.0 GB of float32 traces: 6,084, 3,449, 3,859 and 4,903 soma units
     ([processings](../../../runs/lab/20261012-224958-processings.out)) over 61,217, 11,400, 11,400 and 61,201 frames.
   - It takes about 10 to 20 minutes on 4 CPUs, in 32 GB. That is an estimate, scaled from 12-2's about 13 s a field.
6. The lab's exporters, unchanged, in `ml-gpu-pipeline:cleaned`, reading step 5 through `LAB_IN` (`units_from`):
   - [nexport](../../../src/pipelines/export/nexport_in_the_lab_image.py) for 12-1 and 17-3, compared file by file with
     Erin's delivered archives. Every file but the responses and their statistics must stay identical, or the job
     stops. In October these exports ran 549 s and 405 s at 4 CPUs and 64 GB, and matched her archives file for file
     ([12-1](../../../runs/lab/20261012-172946-nexport-33977-12-1-1-19-7.out),
     [17-3](../../../runs/lab/20261012-173903-nexport-33977-17-3-1-19-7.out));
   - [the spontaneous export](../../../src/pipelines/export/spontaneous_in_the_lab_image.py) for 12-2 and 17-1, which
     took 25 s in October.
7. Fetch every run's output against its SHA-256 manifest: about 0.7 GB, estimated from the delivered data. Remove what
   the runs wrote in `~/doug-out` on jr-compute003. Record every run in runs/lab and commit it.
8. Build the dataset beside `33977-suite2p-floor`, the same way:
   [floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py), housed by
   [floor_space.py](../../../src/analyses/digital-discriminant-twin/floor_space.py), src/pipelines untouched. Recompute FEV and redo the pair's 0.15 cut; the floor moved it from 931 cells to 1,074. This runs on
   the box, as the floor dataset was built ([its run](../../../runs/run-20261209-1659-floor-three-twins/command.sh)).
   Its name is mine until he renames it: `33977-suite2p-baselined`, after the docs' "We first baseline the traces".
9. Train the twins on the box at his word. The first is the microscope's twin (no map, his DOI neuron at 0 and 1, FEV
   0.15, five seeds), at about 3 minutes a seed ([the sweep's log](../../../runs/run-20261209-2107-floor-sweep/log.txt)).
   Then the single-trial metamers and identification follow.

### Where it runs, and its size

- Steps 2 to 7 run on the lab's server jr-compute003, in the lab's own images, driven from here by
  [the lab tool](../../../src/.lib/the-skillset/02-als-remote-lab--lab.sh)
  ([als-remote-lab](../../../src/.lib/the-skillset/02-als-remote-lab.md)). Nothing is written to the lab's tables.
  In all: about half an hour of 4-CPU containers, a few GB of temporary disk, and about 0.7 GB brought home.
- For scale, what he stopped on 2026-12-09: three containers re-extracting F from the raw movie, at about 2 hours an
  image recording. 12-1 had reached frame 11,000 of 61,217 after 2,020 s
  ([its record](../../../runs/lab/20261209-125732-f0-events-33977-12-1.out)). It was stopped and its outputs removed
  at his word ([stop](../../../runs/lab/20261209-133235-stop-f0-runs-33977.out),
  [removed](../../../runs/lab/20261209-133304-clean-f0-runs-33977.out)). This job reads no movie.
- Steps 8 and 9 run on David's box, by the run protocol, `status` first. Here, only the pages and the reading.
- Variant 4's envelope takes minutes, the size of a [floor.py](../../../src/analyses/digital-discriminant-twin/floor.py)
  run. It runs on the box, or here at his word.

### How each variant is scored, on chapter 17

- First, his eye: the single-trial metamers of the seven reference images and of all 100, at the microscope's
  settings, beside the floor's ([chapter 6](06-the-shutter-single-trial-metamers.md)). His reading stands over mine.
- On the activity:
  - the lab's oracle, Erin's measure for analyses without a twin;
  - FEV, only where the pipeline's 0.15 cut needs it;
  - identification among the 100 test images, read at DOI- ([chapter 8](08-holding-the-image.md));
  - the twin's validation.
- The photograph of what DOI changes: the texture statistics, read by the report's LDA
  ([chapter 7](07-what-the-distortion-is.md)).
- The checks chapter 2 set before any twin:
  - the median cell flat within the recording before DOI;
  - unit 7043 decided by its own fluorescence;
  - no jumps at the light's brief dips.

What the two existing arms already have, from [chapter 2](02-cleaning-the-lens-the-floor.md) and
[chapter 8](08-holding-the-image.md), before DOI / after DOI:

```
                                                       as stored         floor subtracted
the lab's oracle, oracle_corr_jackknife,               0.215 / 0.209     0.251 / 0.222
  median over every unit of each recording
the lab's oracle, Scan.reliability's formula,          0.460 / 0.428     not measured
  the 931 matched cells, equal repeats
FEV, median over every unit                            0.096 / 0.093     0.118 / 0.101
the pair's cells, FEV >= 0.15 in both                  931               1,074
identification, the microscope's twin, at DOI-         not measured      93% / 74%
```

Two cautions on these numbers:

- Reliability rises under any correction that takes slow drift out. Each test image's repeats are spread over the
  whole recording in time. An image's repeats span a median 5,050 of 5,965 trials before DOI and 4,927 of 5,836
  after, counted by `trial_idx` (my count, 2026-12-10). So drift lowers their agreement. Chapter 2 found that
  reliability could not choose between corrections: it scores, but it does not judge alone.
- The pair's cells change with each correction (931 to 1,074 with the floor), so the twins are not fitted on
  identical cells.

### Sources

Read in the library, at least the abstract and the methods:

- Suite2P's documentation, its Spike deconvolution and FAQ pages
  ([beside the Suite2P cover](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/.cover.md)),
  and Suite2P 0.14.4's code in `.venv` (`run_s2p.py`, `extraction/dcnv.py`, `default_ops.py`).
- Friedrich, Zhou & Paninski 2017, OASIS: abstract, the model, *Additional baseline*.
- Pachitariu, Stringer & Harris 2018: abstract, Materials and Methods, the kernel results, Discussion.
- Chen et al. 2013, GCaMP6: summary, the in vivo results, the methods on neuropil and ΔF/F0, Fig. 3.
- Rupprecht et al. 2021, CASCADE: abstract, the methods on the ground truth's F0 and on tuning Suite2P's OASIS.
- de Vries et al. 2020, the Allen Brain Observatory: summary, the methods on quality control, ΔF/F and event
  detection.
- Michaiel, Parker & Niell 2019: the library's chapters on its
  [abstract](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/02-abstract.md)
  and [methods](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/04-methods.md).

Only named, not read; the library has a cover and no text:

- Pachitariu et al. 2017, the Suite2P preprint
  ([cover](../../papers/harris--pachitariu~~suite2p-processes-10000-neurons-2017/.cover.md)).
- Jia, Rochefort, Chen & Konnerth 2011
  ([cover](../../papers/konnerth--jia~~two-photon-imaging-of-sensory-evoked-dendritic-calcium-2011/.cover.md)). It is
  cited for a running-minimum baseline, which is in its unread text.
- Patterson & Piston 2000, photobleaching under two-photon excitation
  ([cover](../../papers/piston--patterson~~two-photon-photobleaching-is-higher-order-2000/.cover.md)).
- Baruchin et al. 2026, suite2p-in-depth, axial drift
  ([cover](../../papers/schroder--baruchin~~suite2p-in-depth-corrects-axial-motion-2026/.cover.md)).
- Vogelstein et al. 2010, named in the lab's description of spike method 7; not in the library.

### To fetch, at Doug's word

- Chen et al. 2013, Supplementary Information: Supplementary Table 3, the in vivo decay times as numbers. Not in the
  library, unread.
- Suite2P's documentation, the settings page, where tau is described. Not in the library, unread.
- Pachitariu et al. 2017, *Suite2p: beyond 10,000 neurons with standard two-photon microscopy*, its text. Not in the
  library, unread.

## Potential, and what could break it

### What it could add

The developer reads one response a trial, and a single trial's metamer is drawn from it
([chapter 6](06-the-shutter-single-trial-metamers.md)). Each item below names what would change and how each outcome
reads.

- A single trial with less in it that is not response. No floor sits under any event, and the noise at rest is pooled
  instead of passed on: 77% of frames at rest on 12-2, against 30% to 36% as stored.
  - If his eye finds the single-trial metamers sharper, or identification before DOI rises, the floor's noise was
    limiting the lens.
  - If they draw what the floor-subtracted data draw, chapter 2's estimate already took what mattered, and both stay
    on the scorecard.
- Busy cells decided by their own fluorescence. Unit 7043's floor fell ×0.29 through the image recording before DOI,
  where the light fell ×0.87. Only its trace says whether that fall is the cell's or the plane's (chapter 2).
- The spontaneous recordings, corrected for the first time. The samples with no image on the screen go through the
  same lens as the images ([chapter 16](16-spontaneous-metamers.md)).
- Nothing of ours to explain. Every step is Suite2P's or the lab's, where the floor subtraction after the fact is ours
  ([Doing Science](../doing-science/.cover.md), its first red rule).
- With his flat envelope on top: the slow changes of level and spread inside each recording are flattened after the
  floor is gone. That is one more of his *"many different forms"*.

### What could break it

Confounds:

- DOI and time, by design. Each side of the injection has one image recording, the two started 3 hours 8 minutes
  apart ([chapter 15](15-time-and-doi.md)). The correction acts on each recording alone and changes neither.
- The microscope's light. It falls ×0.87 within the image recording before DOI and ×0.82 from it to the one after,
  measured as each field's mean intensity above the detector's zero
  ([light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)).
  - The chain takes each neuron's additive floor off, from its own trace.
  - It subtracts and does not divide, so whatever the light multiplies into the transients stays in.
  - Chapter 2's lock reads this: r over minutes between the median cell's level and its field's light, within each
    image recording. As stored it was 0.90 and 0.52; with the floor subtracted, −0.34 and −0.15.
- Gain.
  - DOI's published effect in mouse V1 includes a net fall of visual response amplitude (Michaiel, Parker & Niell
    2019: widefield amplitude; single units moved both ways). Their two-photon responses were ΔF/F with F the 10th
    percentile, a division that cancels a light change.
  - Our events after DOI carry three gains at once: DOI's, the light's where it scales the transients, and the lab's
    rescale of each field's movie. That scale is 3.85 to 3.99 where measured (12-1 field 1, and 12-2), and is not
    measured in 17-1 or 17-3.
  - This is so in every variant here except the one in the microscope's units, which takes out the rescale only.
  - The twin's DOI neuron can carry a gain common to all cells. A gain that differs from field to field it may not
    carry.

Ways the instrument could fail:

- tau. The lab's 0.5 s is its GCaMP8m constant. For GCaMP6s, the sources above give about 0.8 s (Chen) and, by my
  reading, 2 s (Pachitariu's slow group). Rupprecht et al. found tau one of the two settings that mattered. Erin's
  answer sets a sub-variant; it does not stop the job.
- The window's shape. The maximin is a minimum filter then a maximum filter, so it follows every dip in a trace (a
  brief dip of the light, a pause in the images) and removes peaks narrower than 60 s. So a neuron driven without
  rest for over a minute has that drive taken as baseline: Suite2P's design. In the image recordings a busy neuron may
  rest only in the pauses, nine of about 61 s in each. This is my reading of the filters' arithmetic. The check is
  the busiest cells' baselines, minute by minute, unit 7043 among them.
- Slow real changes. Anything slower than about a minute is taken off alike: the light's slide, or a slow change DOI
  makes in a neuron's resting level (as in chapter 2).
- Two versions of Suite2P. The lab's image has Suite2P 1.0.0.1 (torch) and our `.venv` has 0.14.4 (scipy). The scale
  identity above is exact for 0.14.4. How 1.0.0.1 treats a trace's ends is unread, and step 3 prints it; it touches
  only the first and last 30 s of each recording.
- The exporter's `units_from` was built for our CaImAn processing. Its known end is the file-by-file comparison with
  Erin's archives.
- His envelope on sparse responses (variant 4). The chain's responses rest more often than the stored ones. Where a
  neuron barely responds, the envelope's band is narrow and the map's gain large, and on sparse input the map can go
  below zero: [chapter 4](04-one-correction-a-model-of-the-data.md) finds both on the floor-subtracted input. The check is chapter 4's
  own count of gains and negatives, recording by recording.

Known ends and controls that guard it:

- Spike method 7, reproduced exactly on one field before anything else (difference 0).
- The share at rest on 12-2, near 77% (2026-12-09).
- Every exported file but the responses identical to Erin's delivery.
- Chapter 2's three checks, and its lock to the light.
- Time alone, inside the recording before DOI, split in time order by `trial_idx`.
  - The split used so far (chapters 7 and 15) follows the kept files' order, which groups each image's repeats.
  - Both of its halves span the whole recording: the test trials before DOI sit a median 56.4 and 53.3 minutes into
    it.
  - This is my check of 2026-12-10, of `5-seeds-cuda-no-map-floor.npz` against the trial metadata.

## Results

None yet. Nothing of the literature's correction has been built for 33977.

What the records already show:

- The lab's code, as read on 2026-10-13, does not take the baseline off. Its spike method 7 reproduces the stored
  activity exactly: 7 units, difference 0.
- The stored trace is each field's scale times F − 0.7 Fneu, plus a constant (12-1 field 1, 1,000 frames,
  r 1.000000).
- On 12-2 the chain left events at rest in 77.4% to 77.9% of frames, and the stored events rest in 29.9% to 35.9%,
  each as a field's median over its soma units. The chain's events themselves were removed with the stopped job's
  outputs. Only their summary remains, in [the record](../../../runs/lab/20261209-125423-f0-events-33977-12-2.out).

## What it rules out, and what it does not

It rules out:

- That the lab's code already has the step, as of the code read on 2026-10-13 (his *"Maybe Jake's lab code already
  has it"*). The settings list the step; the spike method skips it.
- That the correction needs the movie. The stored trace is F − 0.7 Fneu up to each field's scale and offset. The
  baseline step removes the offset, and both steps carry the scale (exact for 0.14.4).
- That the floor subtraction is the same correction. OASIS's bound on the fall says it is not, and so does 12-2's
  share at rest.

It does not:

- Show that the correction raises the microscope's resolution. Nothing is built.
- Take out gain. The lab's per-field rescale, any multiplicative effect of the light, and DOI's own gain stay in the
  events. Only the microscope-units variant takes out the rescale, and only the rescale.
- Tell DOI from time, by design.
- Keep a change slower than about a minute. That goes with the drift.
- Settle tau, or whether the lab has added the step since 2026-10-13.
- Correct axial drift, a change in each cell's depth (Baruchin et al. 2026, named only).

## Next

1. His yes to the bundled job; then steps 2 to 7, recorded, with their outputs removed after.
2. Erin's answers, below, on tau, the pauses and the lab's code.
3. The dataset and the twins on the box (steps 8 and 9), then chapter 17's scoring beside the floor and as stored.
4. His flat envelope on the corrected responses, as [chapter 4](04-one-correction-a-model-of-the-data.md) sets it.

Questions for Doug, one each:

- Do you approve the bundled lab job as sized here: about half an hour of 4-CPU containers on jr-compute003, about
  0.7 GB brought home, and no movie read?
- Should the microscope's units (the lab's rescale undone) be a variant too, at one 1,000-frame movie read per
  recording?
- Should the FAQ's division by F0 be a variant, though it needs the whole movie read you stopped?

Decided unless he says otherwise:

- all four recordings in the one job;
- the chain run in the lab's own Suite2P image, the version behind spike method 7;
- the dataset named `33977-suite2p-baselined`.

His words that govern every step on the lab's machines, 2026-12-09: *"Listen end that. You need APPROVAL to run things
on the lab computers"*; *"Clean this up ASAP. This is real compute and it doesn't belong to me"*.

## Questions for Erin

Dataset questions go to Erin, in one message (Doug, 2026-10-06: *"Erin is responsible for that."*). Here is a draft for
Doug to send:

> Hi Erin, three questions about 33977's Suite2P processing (segmentation 19, spike method 7), before I redo its
> deconvolution with Suite2P's baseline step:
>
> 1. Decay time. Spike method 7 uses tau = 0.5 s, marked in the code as hardcoded for GCaMP8m, and the database lists
>    33977 as GCaMP6s. Which tau should the deconvolution use for 33977?
> 2. The pauses. Each image recording (12-1 and 17-3) has nine pauses of about 61 s between trials. 17-3 also has 18
>    shorter gaps of 4 to 7 s, and 12-1 has six. What was on the screen during them: the grey of the blank, or
>    something else?
> 3. The code. When I read the lab's pipeline on 2026-10-13 (master ed73cf54), spike method 7 ran OASIS on the stored
>    trace with no baseline removed, though segmentation 19's settings list Suite2P's maximin baseline. Has the lab
>    added that step, or another spike method, since? The stored traces are F − 0.7·Fneu, which the code I read does
>    not write, so the rows may come from another version.
>
> Thanks, Doug

Why each question matters here:

1. tau sets the deconvolution kernel, and both values for GCaMP6s from the sources above sit above the lab's.
2. The answer says whether those minutes of the image recordings are activity at the blank screen, like the
   spontaneous recordings. The pauses are also where a busy neuron's resting baseline can be read.
3. It answers his *"Maybe Jake's lab code already has it"* for today, not for 2026-10-13.

The pause counts come from each image recording's trial times (`meta/trials`, `frame_trial_ts` in `trial_idx` order,
at their one-second resolution), counted 2026-12-10.
