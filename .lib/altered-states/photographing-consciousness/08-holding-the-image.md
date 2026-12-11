# Holding the image: identification, toward graded measures

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10, of the identification figure: *"You found this. It is nowhere near good enough to be a photograph of a
hallucination, but it certainly contains the DNA of the fact that it is possible"*

The question that began this chapter, the same day: *"What is this holding an image? Can you quantify that and test>"*

Doug, later the same day (2026-12-10), of the answer: *"I don't know what image held means exactly and I reject that
this is binary. I can see something like the image in every case. But you are quantifying something. It just needs to
be heavily refined, and I want us to be able to see it in an image"*

Asked how to grade a trial holding its image (2026-12-10): *"In many different ways and see which one can be refined to
produce the best expression! I don't think you get that this is expansive"*

My reading: in the twin's sense, a single trial holds its image when its activity picks that image out from the others
shown. What he asks for now is how much of its image a trial holds, graded, measured on the activity, and drawn so he
can see it. Not one grade but many, each a variant, refined side by side. Which expresses it best is found by refining
them all, with **none chosen** beforehand.

## Where it stands

**Status:** implemented, refining

Identification is built ([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py)) and was run on
David's box (run-20261210-0203-identify). Read by the twin at DOI-, a single test trial picks its own image out of the
100 in **93%** of 992 trials before DOI and **74%** of 971 after (chance 1%). The candidates are ranked by the twin's own
Poisson likelihood, which is ours; Kay et al. 2008, whose identification this follows, rank them by correlation.

Doug called it *"a strong result"* (2026-12-10) and asked to distill it. It is yes or no, first or not, and he rejects
that holding an image is binary. By his ruling the graded measures are many, read by several readers, none chosen. A
builder is writing them now; none has run.

## The account

### The question

After DOI the single-trial metamers are more distorted, and none has lost its image by his eye: *"I don't see any lost
images. I do see more distorted ones"* (Doug, 2026-12-10;
[one reference image's single trials](../../../src/analyses/digital-discriminant-twin/instantaneous/twin-no-map-floor-29621.png)).
He asked what holding an image is, as a number, with a test.

### The method: identification, after Kay et al. 2008

Kay, Naselaris, Prenger & Gallant 2008 identified natural images from activity with an encoding model. The model
predicts the activity each candidate image would evoke. The image chosen is, as
[Research Notes, chapter 9](../research-notes/09-pictures-from-activity-by-a-decoder.md) records their rule, "the image
whose prediction correlates most with the measurement" (entry 5; chance there 1 in 120).

The paper is not in the library, and I have not read it. What I know of it is the library's notes:

- Research Notes, chapter 9, entry 5: the rule, correlation, and its chance.
- The [discrimination-semantics notes](../../theory/discrimination-semantics/notes.md), section 16.6: the paper "would
  not open", and it is "cited by its DOI for the idea of identification".
- The [imaginary-representation deck](../../../src/reports/imaginary-representation/report/literal-hallucination-deck.py)
  quotes one sentence of its abstract: "We show that these receptive-field models make it possible to identify, from a
  large set of completely novel natural images, which specific image was seen by an observer."

Here, in [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py):

- the encoding model is the twin: the DOI-neuron twin with no map at FEV 0.15 on the floor-subtracted 33977 data (the
  sweep's choice), five seeds as one ensemble, the pair's 1,074 cells;
- the candidates are the 100 test images shown in both recordings;
- the trials are every single test trial of those images, never trained on: 992 before DOI, 971 after;
- the match is the twin's own Poisson log-likelihood, the loss it was trained on, in place of Kay's correlation. That
  choice is ours.

```
LL_j  =  Σ_c [ r_c log λ_jc − λ_jc ]     r_c: the trial's response of cell c
                                          λ_jc: the twin's prediction for cell c and candidate image j, at DOI-
identified  ⇔  the trial's own image has the largest LL_j of the 100
P  =  exp(LL_own) / Σ_j exp(LL_j)         the posterior on its own image, the 100 equally likely beforehand
evidence  =  log2(100 P) bits             0 at chance, 6.64 certain
```

Nothing touches a metamer. The trial's recorded activity is what is read (his ruling of 2026-12-09: no numbers on
metamers).

### The stance

One reader for both recordings: the twin held at DOI-, the literal. Only the activity varies, before DOI against
after. So a fall after DOI is a fall in how often the twin at DOI- finds the shown image in the activity.

### The bits failed; identification replaced them

I first read the evidence in bits, image by image (Wilcoxon signed-rank over the images). It saturates. The Poisson
likelihood over the 1,074 cells puts nearly every posterior at 0 or 1: the median is 6.64 bits, certain, in every
reading, and wrong trials fall far below zero.

Recorded as a failed instrument: the bits stay in the file, and no result here rests on them.

In their place, the measure the library's notes give Kay et al.: whether the trial's own image ranks first among the
candidates, as the share of trials identified, over all trials and image by image (Wilcoxon signed-rank over the 100
images' shares). The ranking stayed the twin's likelihood, not Kay's correlation.

The run also read the after-DOI trials at DOI+, the twin's own reading, and the first identification page drew it as a
third bar. Of that bar Doug wrote *"can you please not use this control"* (2026-12-10). It is kept in the file, off the
page, and not read here.

### Distilling

Of the result: *"This is a strong result. Let's keep trying to distill it"* (Doug, 2026-12-10). Two splits of the same
trials followed, both ours, read in the session from the kept files:

1. Time within each recording, as a check: the share identified in the first half of its test trials, in the order
   shown, against the second half.
2. The metamers of the trials not identified, on chapter 7's axis: Portilla & Simoncelli's (2000) texture statistics of
   each single-trial metamer, each image taken out, read by the imaginary-representation report's
   [LDA](../../../src/analyses/discriminant-analysis/discriminant.py) (Ledoit-Wolf shrinkage, every trial held out) in
   bits toward after DOI. Identified against not identified, Mann-Whitney U. A published descriptor read by a
   discriminant; no metamer is compared with its image or with another metamer.

The statement I offered him: "DOI makes a single trial hold its image less often (1 in 14 trials fails before, 1 in 4
after), and a trial that does not hold its image shows the distortion in its metamer."

The 1 in 14 came from the rounded 93%. The file gives 74 of 992 trials not identified before DOI, 1 in 13.4, and 250
of 971 after, 1 in 3.9.

His answer is the third quote under The idea: not binary, something like the image in every case, refine it, and let
him see it. Asked how to grade it, he answered with the fourth: many ways, refined to the best expression.

### Graded measures: many, none chosen

By his ruling the plan is a set of variants: measures crossed with readers, each built, each with its known ends, each
shown to him as a picture.

#### The measures

Each grades how far a trial's own image leads the other 99 for one reader. The symbols are the method's above; ρ_j is
the correlation over the cells between the trial's activity r and the prediction λ_j.

```
rank    the own image's place when the 100 are ordered by a score     1 is first: identification
m_ρ  =  ρ_own − max over j ≠ own of ρ_j                              identified by correlation  ⇔  m_ρ > 0
m_LL =  LL_own − max over j ≠ own of LL_j       (nats)               identified here            ⇔  m_LL > 0
```

1. The rank of the true image: identification's own ordering. Read as a grade rather than first or not, ours.
2. Kay's correlation, and its margin over the best other image. The score is Kay's as the notes record it; the margin
   read as a grade is ours (one subtraction).
3. The twin's Poisson log-likelihood margin, in nats. It is the same number as the margin of his mistake exponent, by
   his note [Interpretation as the chance of mistaking](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.pdf)
   (2026-11-13; its definition of the exponent and its lemma "The loss is the exponent", read). Exact wherever the
   activity is never negative, as here. The microscope's reader reads the floor-subtracted responses, max(x − m, 0)
   ([floor_dataset.py](../../../src/analyses/digital-discriminant-twin/floor_dataset.py)), over each cell's standard
   deviation (the lab's NeuroNormalizer, read in the installed neuralpredictors). The pair's own maps give levels on
   [0, 1] ([normalisation.py](../../../src/pipelines/digital_twin/data/normalisation.py)).

   ```
   d(r ‖ λ_j)  =  Σ_c [ r_c log(r_c / λ_jc) − r_c + λ_jc ]      his mistake exponent, 0 log 0 = 0
               =  −LL_j  +  Σ_c ( r_c log r_c − r_c )            the last term is the trial's alone
   so   m_LL   =  min over j ≠ own of d(r ‖ λ_j)  −  d(r ‖ λ_own)
   ```

   [Chapter 13](13-mistakability-maps.md) reads the same margin, its reading (c). What saturated is this likelihood's
   posterior: the failed bits above are it turned into a probability. The nats themselves have no ceiling (exact), so
   how far they spread the trials the bits put at the cap is for the build to show.

#### The readers

As [chapter 10](10-the-reader.md) sets them out, each grading the same trials:

- the no-map DOI twin held at DOI-, the microscope's reader, for both recordings;
- the floor pair's pre-DOI twin, which never saw DOI, for both recordings (the after-DOI trials on two rulers, as
  chapter 10 reads them);
- the floor pair's post-DOI twin, the specialist, on the after-DOI trials;
- the DOI twin at DOI+ on the after-DOI trials stays in the file and off the pages (*"can you please not use this
  control"*, Doug, 2026-12-10). Any reading that wants it waits on his ruling.

#### The known ends

Read before any after-DOI trial:

- scrambled activity: each trial's values shuffled across the cells, one permutation a trial (numpy
  `default_rng(trial)`), as [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py)
  `--scrambled` does. The values are kept and the pattern lost, so its grades should sit at chance: the rank anywhere
  from 1 to 100, the margins below zero;
- another image's trial: a trial read for an image it did not show. Its margin for that image should fall below zero,
  and its rank below first;
- at the top, as chapter 10 lists it: the reader's own noiseless prediction of the image.

These are expectations. The run measures where each end sits, and in what order.

#### The picture

Each image's single-trial metamers, before DOI and after, laid out in the order of one measure, the grade under each,
scrambled metamers at the low end where they exist. It is the layout of
[along.png](../../../src/analyses/digital-discriminant-twin/investigate/along.png), drawn by
[investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py), ordered by a grade of the activity
instead of chapter 7's axis. Doug looks first, and his reading stands.

- For the microscope's reader the metamers exist:
  [instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz)
  holds one for every single test trial, 992 before DOI and 971 after, both read at DOI-, with the same trial ids as
  identification's file (checked today).
- Scrambled metamers exist for the seven reference images only (70 trials before DOI, 69 after).
- The other readers' metamers are not made: about 25 minutes on the box for 1,963 trials, by chapter 10's timing.
- No number is put on a metamer. The grade is the activity's; the metamers are only placed by it, and looked at (the
  second red rule of [Doing Science](../doing-science/.cover.md)).

#### Where it runs, and its size

- On David's box by the run protocol. Today's identification took 5 s there
  ([run-20261210-0203](../../../runs/run-20261210-0203-identify/meta.txt)).
- Each reading keeps one trials × 100 matrix a score: 992 × 100 numbers, 0.4 MB at float32 (arithmetic).
- Here, only the pages, drawn from the kept files.
- Code to build on: identify.py, whose trials × 100 log-likelihood is computed and not kept; `scrambled` in
  instantaneous.py; along.png's code in investigate.py; the pair's twins as chapter 10 loads them. `src/pipelines` is
  imported, never edited, and nothing touches the lab's computers.

### Sources

Read in the library for this chapter, the parts named:

- [Research Notes, chapter 9](../research-notes/09-pictures-from-activity-by-a-decoder.md), entry 5, its line on Kay et
  al. 2008.
- The [discrimination-semantics notes](../../theory/discrimination-semantics/notes.md): section 13.5's table, section
  16.2's identification test, and section 16.6.
- His note [Interpretation as the chance of mistaking](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.pdf):
  the setting, the mistake exponent, the lemma that the loss is the exponent, interpretation.
- [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py), whole; the
  [analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md)'s results and The light; chapters 10 and
  13 of this book; instantaneous.py's scramble; the kept files under Results.

Only named:

- Kay, Naselaris, Prenger & Gallant 2008: not in the library, unread; known through the notes above.
- Royall's bound: named in [three_qdas.py](../../../src/analyses/discriminant-analysis/three_qdas.py) and in chapter 10.

### To fetch, at Doug's word

Not in the library, unread:

- Kay, Naselaris, Prenger & Gallant 2008, *Identifying natural images from human brain activity*, Nature 452:352.

## Potential, and what could break it

### What it could add

- His *"DNA of the fact that it is possible"*, put on a scale: a grade for every trial, among them the 93% before DOI
  that first-or-not scores alike.
- A resolution number on the activity, beside his eye: how much of its image a single trial carries for a reader.
  [Chapter 1](01-the-microscope.md) asks him whether such a number should judge a change of lens.
- His eye on the number. Metamers placed by a grade show him whether the trials graded low are the ones he sees most
  distorted.
- How DOI acts, split by the reader (mine). The specialist on the after-DOI trials against the pre-DOI twin on its own
  trials, on one ruler. If the two grade alike, the image is in the after-DOI activity, and the literal's lower grades
  are a change it cannot read through. If the specialist's grades are lower too, a single trial carries less of its
  image for every reader we have built.

### What could break it, and what guards it

1. The level. The Poisson margin moves with the level of a trial's activity. Kay's correlation does not move when every
   cell of a trial is scaled by one factor (exact), and does move when the fall differs between cells. After DOI the
   level carries DOI's fall in response and the microscope's light, which falls x0.82 from the image recording before
   DOI to the one after ([the analysis cover](../../../src/analyses/digital-discriminant-twin/.cover.md), The light).
   Guard: both scores side by side, neither corrected. The level is part of how DOI acts, and the gain is his.
2. Overconfidence. Read as evidence, the twin's Poisson likelihood misleads far more often than Royall's bound allows:
   5.65% of the 992 trials before DOI by 8 bits or more, where the bound allows 0.39% (the twin's bits in
   [twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz);
   [chapter 10](10-the-reader.md), Results). Guard: the nats are the twin's own score, used to order and compare
   trials, never read as a probability.
3. The nearest other image. Every margin is taken against the best other of the 100, so an image with a close
   neighbour in the set cannot lead by much (exact). Guard: an image's trials are compared with each other and with the
   same image's trials before DOI, never margins across images.
4. The rank's ceiling. Before DOI, 48 of the 100 images have every trial ranked first (Results). For those images the
   rank grades nothing. Guard: the margins beside it.
5. A noisier trial. More noise lowers every correlation, and the margins with them. That is part of a trial carrying
   less of its image, not separable from it in these measures (mine).
6. Different rulers. The pair's twins read each recording on its own sine map, the microscope's twin with no map.
   Their grades compare within a reader, not with 93% and 74% (chapter 10).
7. Time. DOI and time are confounded by design, one image recording each ([chapter 15](15-time-and-doi.md)). Guard
   within the design: each recording's halves, as for identification (Results).
8. The DOI+ reader is off the pages. Any reading that wants it waits on his ruling.
9. One animal, one dataset, one processing: 33977, Suite2P with the floor subtracted.

## Results

Every number here is on the no-map DOI-neuron twin at FEV 0.15 on the floor-subtracted 33977 data, every single test
trial of the 100 images shown in both recordings, both recordings read at DOI-, the candidates ranked by the twin's
Poisson likelihood (ours; Kay et al. rank by correlation).

Identification, every single trial:

```
own image ranked first among the 100, by the twin's Poisson likelihood
before DOI    918 of 992 trials    93%
after DOI     721 of 971 trials    74%
chance                              1%
```

Image by image, each image's share of its trials identified (9 or 10 trials an image before DOI, 8 to 10 after):

```
after DOI against before, 100 images
lower after      79
higher after      9
the same         12
Wilcoxon signed-rank    p 3e-14
```

The ceiling of first or not, image by image (read by me today from
[twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz); no script
writes it):

```
images whose every single trial is ranked first
before DOI    48 of 100
after DOI     10 of 100
```

Time within each recording, the check:

```
share identified    first half of its trials    second half
before DOI          94% of 496                  91% of 496
after DOI           74% of 485                  75% of 486
```

The trials not identified, on chapter 7's axis (median held-out score, bits toward after DOI):

```
              not identified        identified        Mann-Whitney U
before DOI    -0.01  (74 trials)    -1.14  (918)      p 9e-7
after DOI     +1.84  (250)          +0.80  (721)      p 8e-10
```

The failed instrument, kept to show why it failed (evidence for the trial's own image, log2(100 P) bits):

```
              median    mean      lowest    share above 6.6 bits
before DOI    6.64      +2.41     -207      92%
after DOI     6.64      -11.75    -320      72%
```

The share near certain is about the share identified: the bits carry the same yes or no. The docstring's test on them,
each image's median bits after DOI against before, meets the ceiling: 40 of 100 images lower, the median of the
differences 0.00 bits.

The graded measures: none yet. A builder is writing them now.

Pages and files:

- [twin-no-map-floor-identified.png](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor-identified.png):
  left, every single trial before DOI and after, chance at 1%; right, each of the 100 images, its share before DOI
  against after, 79 below the line.
- [twin-no-map-floor.json](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.json): the three
  readings' shares and bits, and the bits' test image by image. The identification's test image by image (79 lower,
  9 higher, p 3e-14) is not in it: it is on the page and printed by `identify.py --pages`, from the npz.
- [The run's log](../../../runs/run-20261210-0203-identify/log.txt).
- The time halves and the split on chapter 7's axis were read from
  [twin-no-map-floor.npz](../../../src/analyses/digital-discriminant-twin/identify/twin-no-map-floor.npz) and
  [image-out-scores.npz](../../../src/analyses/digital-discriminant-twin/investigate/image-out-scores.npz). No script
  writes them yet.
- Chapter 7's axis and its numbers: the analysis cover,
  [What DOI does to a single trial's metamer](../../../src/analyses/digital-discriminant-twin/.cover.md#what-doi-does-to-a-single-trials-metamer-2026-12-10).

## What it rules out, and what it does not

It rules out:

- most single trials losing their image after DOI: 74% still pick their own image out of 100 for the twin at DOI-;
- a fall carried by a few images: 79 of 100 images fall, 9 rise;
- drift within a recording as the cause of the fall: the halves of each recording differ by 3 points at most, the
  recordings by 18 (92.5% against 74.3%);
- the trials not identified as the whole of the metamers' shift toward after DOI: the identified trials alone sit at
  -1.14 before DOI and +0.80 after.

It does not:

- say how much of its image a trial holds. First or not is yes or no: a trial whose own image comes second counts as
  not identified. Doug sees something like the image in every case, and his reading stands. The graded measures are
  being built.
- give Kay's shares. The 93% and 74% rank by the twin's Poisson likelihood (ours); Kay's correlation is to be computed
  beside it, and may give others.
- separate image lost from the activity from a reader that cannot see through a change DOI makes. One reader, the twin
  at DOI-, reads both recordings.
- make the shift on chapter 7's axis DOI's alone. Before DOI the 74 trials not identified sit at -0.01, against -1.14
  for the rest, so part of what the axis reads appears without DOI, in the trials whose activity misses its image.
- say which comes first, the trial not identified or its metamer's shift. Both are read on the same trials.
- separate DOI from the time between the two recordings (one recording each). One twin, one dataset.

## Next

1. The graded measures, each one above by each reader above, known ends first. On the box, seconds to minutes. Stops
   at their numbers in this chapter and their pictures in front of him.
2. The pictures: each image's single-trial metamers in the order of each measure, scrambled metamers at the low end.
   His eye first.
3. Refine every measure on its known ends and his reading, none dropped: *"see which one can be refined to produce the
   best expression"*.
4. The two splits into identify.py, so the code writes what this chapter reads.

A question for Doug: should the box make scrambled metamers for all 100 images, or are the seven reference images'
enough for the pictures' low end?
