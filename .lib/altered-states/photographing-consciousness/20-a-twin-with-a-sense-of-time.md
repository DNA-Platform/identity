# A twin with a sense of time

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-09:

> *"Though... woah what if we give the twin a sense of time! Not right now. You can just ponder it. If we lined things
> up, it would be really cool if we could do something like build a metamer where we show a bunch of examples and then
> also pass in something about time, and then see if we see a change. Doi- can have negative values and DOI+ can have
> positive values, and we might capture some of the transition. I assume there are ways to express temporal structure
> in twins like this"*

And the same day:

> *"Okay well let's get this working first and that can be an interesting generalization. Perhaps we should model DOI
> as -1 and 1, though I don't know when to model something as 0 1 or -1 1 or something else. We'll get there."*

[Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md) keeps the first, shortened, as
*An idea for later, his*.

My reading (mine):

- A sense of time: each trial's time given to the twin as an input, the way his DOI neuron gives it DOI.
- Lining things up: the day's four recordings set on one clock.
- His signs: the clock's zero at the injection, every trial before DOI negative, every trial after positive.
- His metamer: one developed with the twin's clock held at a chosen time; the change is looked for from one time to
  the next.
- The transition: what the twin does between the two image recordings, where the injection falls.
- "This", to get working first: the DOI twin.

## Where it stands

**Status:** idea

Not right now, at his word (2026-12-09). Nothing is built or trained.

What it would stand on is in place: the DOI-neuron twin of [chapter 1](01-the-microscope.md), and each trial's own
time, already in the repository. His question about the numbers is answered for one channel on this core by
[chapter 5](05-the-lens-settings-the-sweep.md)'s arithmetic (below).

Found while researching it: the halves [chapter 15](15-time-and-doi.md) reads as time alone are two sets of images at
the same times, not two times. Time alone, by the trials' own times, is **not yet measured** (The account).

## The account

### The day on one clock

Mouse 33977, 2026-08-04. Each scan's start and length from the lab's scan records
([lab.json](../../../src/analyses/recording-quality/artifacts/33977-suite2p/lab.json)), in minutes from the middle of
the 34 minutes between the two spontaneous recordings (13:40:48), the stretch the injection fell in:

```
12-1   images before DOI          -148 to  -40 minutes
12-2   spontaneous before DOI      -37 to  -17
       the gap, the injection      -17 to  +17
17-1   spontaneous after DOI       +17 to  +37
17-3   images after DOI            +40 to +148
```

- The two image recordings sit symmetrically about that middle, to within 5 seconds.
- **The injection's minute** is in nothing I read. So the image recording after DOI starts 23 to 57 minutes after the
  injection, and 17-1 starts 0 to 34 minutes after it.
- Each image trial's time is in the repository twice: its onset on its scan's frame clock (the lab's frame times, read
  2026-12-09 and [kept](../../../runs/lab/20261209-114633-frame-times-33977.out); `onset_frames` in
  [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)), and its timestamp in the delivered
  trial tables (`frame_trial_ts`). The tables' timestamps run on another clock, 5 hours 56 minutes from the scan
  records' (each scan's start less its first trial's timestamp: 5:55:37 before DOI, 5:55:42 after), so differences
  agree to seconds. No new read of the lab is needed.

What the clock is, part by part (my reading):

- before DOI, 12-1 and 12-2: time without DOI, about two hours of it;
- after DOI, 17-1 and 17-3: time and DOI's own course together;
- the 80 minutes between the image recordings: no image trial; the spontaneous recordings are the only activity there.

### How the test images sit in time

Counted here today from the delivered trial tables (`frame_trial_ts`, `tiers`, `frame_image_id` and `trial_idx`
under `meta/trials` in [33977-suite2p](../../data/33977-suite2p/)):

```
one test image's repeats, first to last     before DOI   44 to 105 minutes (median 91) of the recording's 106
                                            after DOI    44 to 105 minutes (median 91)
```

- Each test image is shown through most of each recording, not in one stretch.
- The test images come in the same order in time in both recordings: 963 of the 971 test trials after DOI follow the
  order of the 992 before.
- Each image's trials after DOI are 171 to 206 minutes after its trials before (each image's median trial; median
  188).

What it does to [chapter 15](15-time-and-doi.md)'s known end:

- The kept files of the texture statistics and of identification hold the test trials in the dataset's file order,
  which groups each image's repeats (`test_trials` in
  [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py); `ordered` in
  [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py), which
  [families.py](../../../src/analyses/digital-discriminant-twin/families.py) imports). Chapter 15's halves are that
  order: 50 images and 50, none shared.
- By each trial's own time, the two halves of the 992 trials before DOI span the same stretch: the first half's median
  56.4 minutes after the recording's first trial (quartiles 26.6 to 80.4), the second's 53.3 (26.4 to 79.3).
- A split by the trials' own times keeps all 100 images in both halves, their middles 26.4 and 79.9 minutes in.

So chapter 15's 0.22 bits, its 0.00 to 0.06 bits on the four families that carry DOI's change, and identification's
2.4 points compare two sets of images at the same times. Every chapter that cites those halves as time alone cites
the same split.

### Which numbers: his second question

His *"Perhaps we should model DOI as -1 and 1"* was tried on 2026-12-09: −1/+1 drew what 0/1 drew, at the same
validation, 0.295 (the median of five seeds; one map, FEV 0.15, the floor-subtracted data;
[chapter 5](05-the-lens-settings-the-sweep.md)).

Why, exact from the code, for any one channel and any values a trial at a time:

- The first layer is unpadded (`pad_input=False`, `MODEL_CONFIG` in
  [train.py](../../../src/pipelines/digital_twin/twin/train.py)), and its convolution has no bias when a batch norm
  follows (`Stacked2dCore.add_first_layer`, in the installed `neuralpredictors`). So a constant plane of value c adds
  c·S to every position of each first-layer feature, S the sum of that feature's kernel on the plane.
- Recoding the channel as a·c + b adds b·S to every trial alike, which the batch norm after the layer takes off, and
  multiplies the rest by a, which a kernel a times smaller undoes.

```
c   →   a·c + b        the same twin, up to the size of the channel's kernel
```

The training loss sees that size only in the first layer's smoothness penalty, inside a ratio over all its kernels
(chapter 5). So the numbers one channel carries are a convention. The lab's, for a state: divided by its standard
deviation, its zero kept (`NeuroNormalizer`, `subtract_behavior_mean=False`, read in the installed package). For the
clock: minutes from the gap's middle over their standard deviation.

What changes the twin is **which channels it gets**, not their numbers. The variants differ there.

### How time would enter: the variants

Each at the microscope's settings ([chapter 1](01-the-microscope.md)): the floor-subtracted 33977 Suite2P data, no
map, the pair's 1,074 cells at FEV 0.15, five seeds. Only the input changes. Each is built and scored, none chosen
(Doug, 2026-12-10: *"We explore everything!!"*).

1. His clock. His DOI neuron's one channel carrying the clock, negative before DOI and positive after. Exact, from the
   arithmetic above: the clock moves every first-layer feature along one fixed direction, by its value. Whether the
   network bends that line into a step at the injection or a slope through the day is learned (my reading).
2. The step and the clock. His DOI neuron at 0 and 1, and the clock as a second plane.
3. Each recording's own clock. His DOI neuron, and each recording's clock zeroed at its middle: the clock takes the
   drift inside each recording, and everything between the recordings stays with DOI, as now.
4. DOI's own course. Variant 2, and DOI times the clock as a third plane (zero before DOI), so DOI's course can differ
   from the day's drift.
5. Time as a colour. Variant 2, and the image times the clock as a channel with its own first-layer filters, so time
   can change which image features each first-layer feature reads: the colour twin's form (GLUE 7 in
   [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py); Franke 2022's colour
   channels).
6. The shuffled clock. Variants 1 and 2 with the clock shuffled across trials: a clock that carries nothing (Franke
   2022's shuffled control, GLUE 8).
7. The spontaneous samples too. Variant 2 taught 100 samples of 12-2 and 100 of 17-1, each at its DOI value and its
   own time, as responses to the grey screen at 127.5. The protocol is the pipeline's, which teaches each twin of the
   four-recording pair its own condition's spontaneous recording (Doug, 2026-12-05: *"pre for pre, post for post"*;
   [spontaneous.py](../../../src/pipelines/digital_twin/data/spontaneous.py)). Joining both in one twin, with their
   times, is ours. It needs the cells matched across all four recordings, 371 at FEV 0.15 on the floor data, and the
   floor dataset's spontaneous recordings, not yet built ([chapter 16](16-spontaneous-metamers.md)).

All but variant 5 give the clock as a plane, the state form his DOI neuron already takes (Franke 2022 and Sensorium;
not in the library). Each clock is one more piece of glue, marked as ours.

Waiting, each for its own reason:

- A gain for each cell from the clock, the modulator of Sinz 2018 and Walker 2019. For DOI that form is out at his
  word (2026-12-06: *"I don't accept any limiting model at all"*; [chapter 19](19-twin-architectures.md)); for the
  clock, his to say.
- The clock setting every layer's gain and offset (conditional normalization; FiLM, Perez et al. 2018, is one form).
  For DOI it was set aside after his *"Read about color"* (2026-12-06; chapter 19); his to bring back.
- A recurrent core across trials, after Sinz 2018's GRU or Wang 2025's LSTM. Those are published for video, where time
  is a clip's frames; across our trials, one image and one 0.5 s window each, the form would be ours (my reading). It
  waits on reading Wang 2025.
- A latent state the twin infers trial by trial (Bashiri et al. 2021): not in the library; its form waits on reading
  it.

### How it would be read

Each reading with its stance (Doug, 2026-12-08: *"A subjective thing can only appear relatively, so you need a
stronger epistemic stance to justify these comparisons"*):

1. The literal at one hour. DOI held at 0 and the clock at a time before DOI, two variants: the before-DOI
   recording's middle (−94 minutes) and its last minute (−40), nearest the injection. Every single test trial read by
   the microscope's three instruments: its metamer
   ([instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py)), identification
   ([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py)), and the texture statistics' LDA in bits
   ([families.py](../../../src/analyses/digital-discriminant-twin/families.py)). Stance: one reader at a stated hour;
   only the activity varies.
2. Time alone, in the twin's own sense. DOI held at 0, the clock moved across the before-DOI span. For each test
   image, the twin's predicted activity at one time against another, by his mistake exponent
   ([mistakes.py](../../../src/analyses/digital-discriminant-twin/mistakes.py)), in nats within one twin; and the seven
   reference images' trials before DOI developed at those times, looked at. Stance: the reader varies on the side with
   no drug, so it shows what the twin learned an hour does.
3. His metamers across the day. The same activity developed at clock values from −148 to +148 minutes, looked at for
   a change. Past the gap's middle the twin is in its after-DOI state, as the DOI+ reader is, so this waits on his
   ruling (*"can you please not use this control"*, 2026-12-10).
4. Where the twin's transition falls: his middle, on the clock. The reference cells' MEIs at clock values across the
   gap, and the time t at which the MEI at t is as likely mistaken for the MEI at −40 minutes as for the MEI at +40,
   his formalism of 2026-12-07 ([chapter 12](12-veis-and-the-misinterpretation-metric.md)):

   ```
   d( f(MEI_t) ‖ f(MEI_−40) )  =  d( f(MEI_t) ‖ f(MEI_+40) )

   f   the twin's predicted activity       d   his mistake exponent, a Poisson divergence
   ```

   MEIs at times after the injection wait on his ruling.
5. Each trial's own best time. The clock value at which the twin explains a held-out trial best, by its own Poisson
   likelihood, a search in one dimension: the sixth test of the plan of 2026-12-05
   ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)), put on the clock (ours). The
   search past the gap's middle waits on his ruling.

Each variant takes its row on the microscope's scorecard ([chapter 17](17-quantifying-the-microscope.md);
[scorecard.py](../../../src/analyses/digital-discriminant-twin/scorecard.py)) beside the twin in use. Its validation
is read twice: with each trial's own time, and with the clock frozen at its training mean, as Walker 2019 froze its
modulator for the fraction of oracle.

### The published grounding

His *"I assume there are ways to express temporal structure in twins like this"*, by what the library contains:

- [Sinz et al. 2018](../../papers/tolias--sinz~~stimulus-domain-transfer-in-recurrent-models-on-video-2018/04-methods.md),
  the ancestor of our twin. Two parts carry time, both within a video clip: a convolutional GRU over the frames that
  "models the lag between input and neural response" (the paper book's methods), after a burn-in of 15 frames; and the
  modulator, a GRU from pupil, its change and running to a gain for each cell at each moment. With the shifter and
  modulator off, 35.7, 56.3 and 44.5% of the oracle on three scans; on, 50.4, 68.3 and 57.7%
  ([results](../../papers/tolias--sinz~~stimulus-domain-transfer-in-recurrent-models-on-video-2018/05-results.md)).
- [Walker et al. 2019](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/04-methods.md),
  for still images: an MLP from running, pupil and its change to a gain for each cell, behaviour divided by its
  training-set standard deviation. For the fraction of oracle, shifter and modulator are frozen at their mean training
  input, since with them a model can pass the oracle.
- [Garon, Keeley & Williams 2026](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/04-methods.md):
  a latent carried from one time bin to the next by a Gaussian random walk (their sequential Monte Carlo). The latent
  is the variable the cells encode, and the paper book reads it as not ours: "SMC exploits temporal continuity, and
  our trials have none."
- [Michaiel, Parker & Niell 2019](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/04-methods.md),
  DOI's course in mouse V1: 10 mg/kg subcutaneous, the stimulus set replayed 15 to 20 minutes after the injection in
  reverse order, stereotypy within 5 to 7 minutes. Their
  [Figure S1B](../../papers/niell--michaiel~~doi-reduces-visual-gain-and-alters-dynamics-in-v1-2019/09-sup-fig-s1-dose-and-kinetics.md)
  follows the evoked two-photon response through each 18-minute block (DOI: 17 animals, 359 cells). By my eye, before
  the injection it falls through the block in the saline and DOI groups alike; after DOI it is lower from the first
  point and flat from about minute 6. No statistic is printed.
- [De Filippo et al. 2026](../../papers/ott--de-filippo~~psilocybin-collapses-change-detection-toward-surprise-2026/04-methods.md),
  psilocybin: each session split by its injection into blocks of 22 minutes, with a saline session the day before.

None of them gives an encoding model the time of day, or a drug's course, as an input; the psychedelic studies keep
time apart by their design. Research Notes chapter 10's first pass of 2026-12-05, made outside the library, found no
"twin or CNN encoding model of neural activity with a drug, anaesthesia or brain-state flag as an input". The twin
with a sense of time is his idea, and its glue would be ours.

### The code it would reuse

- [discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py): `WithDoi` already takes
  one value a trial (its shuffled twins). The lab's `transform_function` makes one plane per value, so two or three
  values give two or three planes. `held` builds the planes for a synthesis; `shuffled_values` and GLUE 7 give
  variants 6 and 5.
- The lab's own path for a value a trial, which [Doing Science](../doing-science/.cover.md)'s first rule puts first:
  `AddBehaviorAsChannels` and `NeuroNormalizer`, as the pipeline's
  [behaviour.py](../../../src/pipelines/digital_twin/data/behaviour.py) serves pupil and running on one pooled scale
  for both recordings; the clock in a view of each recording, never written into the delivered folders.
- Each trial's time: `onset_frames` in [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)
  and [lab.json](../../../src/analyses/recording-quality/artifacts/33977-suite2p/lab.json).
- The readings: `AtDoi` in [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py),
  [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py),
  [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py),
  [features.py](../../../src/analyses/digital-discriminant-twin/features.py),
  [families.py](../../../src/analyses/digital-discriminant-twin/families.py),
  [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py),
  [mistakes.py](../../../src/analyses/digital-discriminant-twin/mistakes.py) and
  [scorecard.py](../../../src/analyses/digital-discriminant-twin/scorecard.py).
- Variant 7: [spontaneous.py](../../../src/pipelines/digital_twin/data/spontaneous.py), imported, never edited.

### Where it runs, and its size

- On David's box, by the run protocol (`bash src/.lib/the-skillset/01-als-remote--box.sh`, `status` first), at his
  word.
- Here: only the clock, in seconds, and pages from what the box made.
- Nothing needs the lab's computers, and `src/pipelines` is imported, never edited.

One variant at the size of the twin in use, from [chapter 19](19-twin-architectures.md)'s measured runs:

```
train five seeds                                   about 12 minutes
single-trial metamers, 992 + 971 trials            about 24 minutes
statistics, LDA, identification                    a few minutes
one variant                                        about 40 minutes

variants 1 to 6, seven twins                       about 5 hours
reading 2, each twin                               a few minutes
readings 3 to 5, each twin, after his ruling       about 15 minutes
```

Each first seed is timed before the rest. Variant 7 waits on chapter 16's build.

### Sources

Read for this chapter in the library, at least the abstract and the methods:

- Sinz et al. 2018: abstract, methods, results, the paper book's commentary.
- Walker et al. 2019: abstract, methods.
- Michaiel, Parker & Niell 2019: the summary, methods, Figure S1 (its caption, and the figure by eye).
- De Filippo et al. 2026: abstract, methods.
- Garon, Keeley & Williams 2026: abstract, methods.

Read in the installed packages: `neuralpredictors`' `transform_function` and `NeuroNormalizer`
(`data/transforms.py`), and the core's first layer (`layers/cores/conv2d.py`).

Ours: Research Notes chapter 10 (*An idea for later, his*; the entries of 2026-12-05 and 2026-12-07; Where it
stands); this book's chapters 1, 5, 7, 8, 10, 12, 14, 15, 16, 17 and 19; the code linked above, with train.py,
behaviour.py and spontaneous.py; lab.json; the delivered trial tables; [Erin's design
slide](../../resources/erins-presentation/02-the-experimental-design.md).

Only named here: every paper under To fetch, known here through Research Notes chapter 10.

### To fetch, at Doug's word

Not in the library, unread:

- Franke et al. 2022, *State-dependent pupil dilation rapidly shifts visual feature selectivity*, Nature: a state as
  input planes, held during synthesis; the shuffled control.
- Perez, Strub, de Vries, Dumoulin & Courville 2018, *FiLM: Visual Reasoning with a General Conditioning Layer*, AAAI.
- de Vries et al. 2017, *Modulating early visual processing by language*, NeurIPS: conditional batch normalization.
- Dumoulin, Shlens & Kudlur 2017, *A Learned Representation for Artistic Style*, ICLR: conditional instance
  normalization.
- Bashiri et al. 2021, *A flow-based latent state generative model of neural population responses to natural
  images*, NeurIPS.
- Wang, Fahey et al. 2025, *Foundation model of neural activity predicts response to new stimulus types*, Nature.

## Potential, and what could break it

### What it could add

- DOI's course, image by image. Each test image is shown through most of each recording, so a clock inside the
  after-DOI recording reads the same image early and late in it, about 40 to 148 minutes after the gap's middle:
  whether the distortion grows, stays or fades over those hours. That is how DOI acts over time, as a curve, the form
  he asked for (2026-10-07: *"A timeseries of 4 is a terrible timeseries"*).
- The transition, where the data can see it (my reading). Michaiel's mice were read in their after-DOI state 15 to 20
  minutes after the injection (at 10 mg/kg; ours is 2 mg/kg by
  [Erin's design slide](../../resources/erins-presentation/02-the-experimental-design.md)). Our image recording after
  DOI starts 23 to 57 minutes after the injection, so the onset may come before it; 17-1, starting 0 to 34 minutes
  after, is the recording nearest. Variant 7 is taught it. The others answer between the recordings by generalizing
  from both sides, which is the design (Doug, 2026-12-07: *"If I wanted a lookup table I would make one"*), and 17-1's
  activity is what that answer is read against.
- A literal that knows the hour (my reading). Drift the clock explains need not be folded into the image features:
  his words for the floor, 2026-12-09, *"less pressure on the twin to generalize because values are more stable over
  time"*. And the literal can be held at −40 minutes, the before-DOI recording's last, in place of an average over its
  108.
- A known end from the twin itself: time alone, as a curve, on the side with no drug.
- His picture of the transition, after his ruling: metamers on one clock, looked at for a change.

### The skeptic's case

Each item is how much it could blur the reading of DOI's change, never a rival to it; The Exploration Report's rule
for the instrument is to "measure each one's share of a difference"
([its first chapter](../the-exploration-report/01-how-to-write-one.md)).

- DOI and the hours between the recordings are one variable here. Each image's trials after DOI are 171 to 206
  minutes after its trials before. A twin told both DOI and the clock splits the change at the injection between them
  by its form, by how its clock carries across 80 minutes with no image trial, not by trials there (my reading). The
  only activity with time and no DOI near the injection is 12-2's, to 17 minutes before the gap's middle. A second
  dataset has its own hours between ([chapter 14](14-replication.md): 34452, 3 hours 28 minutes; 33328, about a day).
- After DOI, the clock is DOI's own course and the day's drift together. Inside 17-3 they part only if time is
  assumed to act after DOI as it did before (my reading).
- The microscope's light and gain. The light falls all day: x0.87 within the image recording before DOI, x0.82 from
  it to the one after (the light ruler, each field's mean intensity above the detector's zero;
  [chapter 15](15-time-and-doi.md)). Research Notes chapter 10 set the floor first, "or time learns the light's slide"
  (my note); the floor takes the slow fall off the level: the median cell, first ten minutes to last, 0.914 to 0.931
  before DOI (548 cells followed through all four recordings, each over its own mean in the images before DOI, in time
  order; chapter 15). The subtracted level still jumps at the light's brief dips
  ([chapter 2](02-cleaning-the-lens-the-floor.md)); a smooth clock learns the smooth part that remains, not a one-trial
  dip. The light at each trial's moment is measured (light_ruler.py), so it could be an input of its own: named here,
  not planned. The gain is his to weigh (his ruling of 2026-09-25, Research Notes chapter 10).
- The animal's state. Arousal drifts through a day and changes under DOI, and a clock can take some of it up. A twin
  read at each trial's own time develops away what it learned time does, that part with it, and under DOI that part
  is DOI's (Doug, 2026-09-17: *"great evidence for hallucination"*). So the photographs are developed at one held time
  before DOI (his stance, 2026-12-08: *"if a hallucination is lossless, it can be removed by the model"*).
- Trials fitted one by one. Every training trial has its own clock value; the lab trainer's early stopping on the
  validation trials, and the shuffled clock, guard against it.
- Scores across inputs. A twin given a trial's variables can pass the image-only oracle (Sinz 2018; Walker 2019), so
  validation is read with the clock frozen too.
- His ruling. Readings at times after the injection wait on it.

### The known ends and controls that guard it

| guard | against |
|---|---|
| the shuffled clock (variant 6) | a clock that carries nothing |
| the twin without a clock, the microscope in use | what the clock adds |
| time alone without a twin, by the trials' own times: the before-DOI recording split by time, all 100 images in both halves (not yet measured) | a sense of time that finds more than time moved |
| the after-DOI recording split by time the same way, by identification and the texture statistics | a course of DOI the activity does not show |
| the scrambled check, each trial's values shuffled across the cells ([chapter 6](06-the-shutter-single-trial-metamers.md)) | a twin that draws an image from no pattern |
| 12-2 and 17-1 at their own times ([chapter 16](16-spontaneous-metamers.md)) | an answer between the recordings with nothing recorded to read it against |

## Results

None yet. Nothing with a clock has been trained.

Measured here for this chapter, on the design and not on a twin: the day on one clock and how the test images sit in
time (The account), from lab.json and the delivered trial tables.

## What it rules out, and what it does not

Nothing yet: nothing is built.

Once built, it could rule out (my reading):

- a distortion that grows or fades across the after-DOI recording, image by image, where the clock's curve after DOI
  stays level;
- the literal's own hour in the photographs, where the literals at −94 and −40 minutes develop the same.

It could not:

- tell DOI from the hours between the recordings in this dataset: any split rests on the twin's form across the gap;
- place the injection, whose minute is not in our files;
- reach past 33977 and the floor-subtracted data, or make any one variant the twin.

The design facts found here rule out reading chapter 15's halves as time alone.

## Next

1. Before any twin: time alone by the trials' own times, from the kept files, here in seconds. It is chapter 15's
   known end, split again by time, and the one this twin is read against.
2. Nothing else runs before his word (*"Not right now"*, 2026-12-09).
3. At his word, here: each image trial's minutes from the gap's middle, from its frame onset and lab.json, checked
   against lab.json's starts and lengths.
4. On David's box, about 40 minutes a variant: variants 1 and 2 with their shuffled clocks first, then 3 to 5;
   readings 1 and 2 on each; each scored beside the twin in use ([chapter 17](17-quantifying-the-microscope.md)), his
   eye first on the pages.
5. After his ruling on times after the injection: readings 3 to 5.
6. Variant 7, once chapter 16 builds the floor dataset's spontaneous recordings.
7. The papers under To fetch, read before any form drawn from them is built.

Questions for him:

- Is the microscope far enough along to start the twin with a sense of time?
- Do metamers at times after the injection fall under *"can you please not use this control"*?

For Erin, in the one consolidated message: the minute of the DOI injection on 2026-08-04.
