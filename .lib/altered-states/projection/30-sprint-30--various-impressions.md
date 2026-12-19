# Sprint 30 — Various impressions

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-19: *"keep working on the theory paper and EM. Let's write a sprint... The goal of this sprint is to explore the varied
metamers, which should be unique to the seed. We will make 5 populations of them and use them together. Compute them, show me examples, how
you quantify their angle in terms of what the VEI authors used as metrics. And then let's look at them. Make me a report in
reports/photographing-experience titled various-impressions. Link to your theory paper, present the algorithm and keep the paper up to date
and then show examples to characterize the variety - the set of impressions generated and how they are quantified"*.

**Doug's verdict (2026-12-19):** *"I would say the last sprint was cery successful. We explored what I wanted to explore."* Still owed from it: a report on the diffusion network, *"next sprint perhaps"*.

## Where things stand: CLOSED 2026-12-19

Doug: *"So let's create the next sprint. Do you have the plane in current report and have it run through the demoiser thus far? That can be where we end. But upsample it with the
denoiser if possible"*; *"And call the sprint done right?"*. Next: [Sprint 31, Wave Function Photography](31-sprint-31--wave-function-photography.md).

**Delivered:** the report [various-impressions](../../../src/reports/photographing-experience/various-impressions.pdf), ending on the airplane after the denoiser; the papers
[The Remembered Impression](../../theory/the-remembered-impression/main.tex) and [attending-to-a-place](../../theory/attending-to-a-place/attending-to-a-place.pdf).

**Learned**, seed 0, the airplane:

- **Attending gives the variety.** One moment, one place: the twin says where, we say how many.
- **Detail finer than the twin's pixels comes only with micro-steps**, looking at the airplane itself, and takes tens of thousands of looks.
- **The weave on the tail is the twin's.** Smaller steps leave it; a perfect camera, through the same code, has none. The twin hardly answers to fine slanted lines.
- **The twin's own wave at the tail is two gratings at right angles**, each with two parts a quarter cycle apart. The real parts are the twin's; the second parts we made by moving
  them on a quarter cycle.
- **The network belongs at the end.** With noise of 10% of the range added and removed, the airplane changes by 1.5% and the weave stays.

**Not done, against what was asked:** five populations (one seed was explored; ten twins are trained); the measures of Ding et al. 2026 across populations; whether a population is its
seed's own; the new experience. All carried to Sprint 31.

**Wrong turns:** the network put inside the sampling (he moved it to the end); the weave blamed on square pixels; a wavelet built with its real part upright and its imaginary part level
(Doug: *"the direction of the grating should rotate 90 degrees"*); one wavelet a cell when he meant wavelets for a spot; patterns described before he had seen them.

## What Doug asked for, 2026-12-19, 17:00 to 17:30 (the list to work from)

Read [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy) first. Doug: *"assemble into a todo list and do it after you finish your current context
building tasks so when you change it is with the correct framework in mind"*.

**Understanding**
- [x] *"Say that back to me and explain it in five paragraphs ... write that down in photographing consciousness"*; *"read it frequently"*.
- [x] *"Put in memory to refresh your context with this analogy from your own notes, the book chapter, the theory paper and the slides"*.

**Twins and networks**
- [x] *"make sure to use the right one! The one with DOI as an input"*: it is; the airplane is among the trials it learned from, in both recordings.
- [x] *"The network needs to have the airplane"*: `familiar` (run-20261219-1713-familiar-network).
- [x] *"Keep the other network so we can do a new experience too"*: `as-shown-longer`, two copies.
- [x] *"Make 10 seeds even"*: run-20261219-1718-ten-seeds; seeds 5 to 9 predict as well as 0 to 4 (validation .443 to .453 against .441 to .455). Not yet used: each needs its own perspective.
- [x] *"Have code to generate the exact twin in the analysis folder so we have it as a reference"*: `the_twin.py`; every plane, answer and starting weight identical. Seed 0 taught again answers like the pinned one (median correlation .998 a cell); the weights are not identical, as the lab's trainer warns for a GPU.

**The slides**
- [x] *"'Sharp where the eye attends' = say 'The Experience of Photorealism'"*.
- [x] *"one or two good examples of those on one slide, and then maybe half that number to show more. Don't use that first one"*; *"calibrate for a medium sized desktop screen"*.
- [x] *"Same for the next slide with the blue circles. Show less, and make the blue a little less transparent"*.
- [x] Natural spots: *"keep that, add a slide above that is the same but with the best of them and less to be able to see ... keek the whole one in the next slide and mark is as detailed"*.
- [x] *"consider spreading out text slides a bit more with illustration examples where you think the info is important"*.
- [x] No "has to come from memory": *"we are simulating the experience of looking at the plane"*.

**Then**
- [x] The airplane with the network that knows it.
- [ ] Then the new experience; *"Let's ultimately do both and compare"*. Carried to [Sprint 31](31-sprint-31--wave-function-photography.md).

## What the collection is (Doug, 2026-12-19, as the sprint began)

*"start a new sprint, and write down notes about keeping the theory paper in sync with the report, exploring various metamers and how they
are different from VEIs, creating them from the remembered impression and the seed, and characterizing them visually, qiuantifying how they
related to their initial impression. We can think of the other as the thing you build as you experience something. You pay attention, micro
saccades, exploring it from different angles. We'll name that but that is what we are building. The collection of impressions represents
that"*.

- **The collection is the object.** Not any one picture in it, and not their average. It stands for what is built while something is being
  experienced: attending, small movements, the same thing from different angles.
- **Its name is a perspective.** Doug, 2026-12-19: *"Yes call the collection a perspectove"*.
- Microsaccades are his picture of the process. No recorded eye position is used anywhere.

## Notes to work by

- **The paper and the report say the same thing.** Any change to the algorithm, a measure or a number goes into both in the same sitting. The
  report links to the paper; the paper's numbers are written from the same saved file the report reads.
- **How they differ from VEIs** is a page of its own in the report and a table in the paper: what each starts from, what it must keep, what it
  must differ in, and what holds it.
- **Made from two things only:** the remembered impression (one trained trial, started at its photograph) and one seed. Each seed makes its own
  collection from its own impression.
- **Characterized by eye first.** Whole pictures, large, one impression beside its own variations.
- **Then measured against the impression they came from:** how far each strays (the angle), how unlike one another they are.

## What is asked

1. Five populations of varied metamers of one remembered impression (the airplane), one population a seed, kept apart and labelled.
2. Their angle, said in the measures of Ding et al. 2026: the share of the best response kept (85%), the distance between pictures (the
   diversity index), the likeness of the cells' answers (representational similarity).
3. Whether a population is its seed's own.
4. The report [various-impressions](../../../src/reports/photographing-experience/.cover.md): the algorithm, examples, the measures, a link to the paper.
5. The paper, [The Remembered Impression](../../theory/the-remembered-impression/main.tex), kept up to date with it.

## Where it stops

At the report. Then we look at it together. Not in this sprint: adding the drafts as waves, any upsampling, any network taught on them, Guth,
DOI. (*"no more long runs"*, the same day.)

## The idea of the report (Doug, 2026-12-19)

*"I think we have a familiar first impression, and then the process of attending builds an onbjective perspective by collecting various impressions from
many angles. They are then trandsuced into a single coherent repersentation that we call an experience. Please write that down as one of the early slides
of the report. FOlish spelling and grammar but leave phrasing. We can polish it later"*. Said in answer to *"What I think: use attending"*.

## The next sprint: generalization-from-familiarity (Doug, 2026-12-19)

*"next sprint you will write a report on your diffusion network from last night, showing the airplane and ahmburger images that I have open and explaining how
you made the diffusion network using only the images that we have in the training session. That is important in my opinion. Call that report
'generalization-from-familiarity'"*.

- **The pictures he had open:** [the airplane's impression, upsampled](../../../src/analyses/the-remembered-impression/pages/one-at-a-time/airplane-3-impression-upsampled.png)
  (36 x 64 to 576 x 1024), [the hamburger, upsampled](../../../src/analyses/the-remembered-impression/pages/one-at-a-time/burger-3-upsampled.png) (72 x 128 to
  144 x 256), and [one moment as it settles](../../../src/analyses/the-remembered-impression/pages/upsampled-impression-moment.png). Beside them in the same folder:
  what each was given, the smooth enlargement as the control, and the photograph.
- **The network:** `as-shown-longer`, below. It learned from 4,629 photographs of the training session and nothing else: no ImageNet weights, no other
  pictures. It had seen neither the hamburger nor the airplane, so both are generalization from what is familiar.
- **To say plainly in it:** past 144 x 256 nothing shown can teach it; the airplane's wheels and engines are invented. And he wants the airplane in the
  training set from now on, so a network taught with it is a second one, beside this.

## Keep the diffusion network (Doug, 2026-12-19)

*"In the sprint, please note to save your diffusion network. I realize that it was what David recommended, and we shouldn't discount it. It's
architecture might provide the perspective we need to combine impressions, and it really might be a good last step, as is, to polish the image
because it is build from the images the mouse has soon. And the plane doesn't need to be out of the network because we are doing familiar
experiences and the plane is small."*

**Two possible uses, both his:** its architecture, to combine the impressions; and the network as it is, as a last step that polishes the image.
Neither is started, and neither is part of this sprint's work.

**The network:** [as_shown.py](../../../src/analyses/the-remembered-impression/as_shown.py), the teaching named `as-shown-longer`. Guth, Kadkhodaie &
Simoncelli 2025's UNet, taught from nothing on 4,629 of the photographs the animal was shown.

- **Sizes:** it is given a picture of 36 x 64, the twin's own size and so a metamer's, and fills in 72 x 128; a second network goes on to 144 x 256, the
  size the photographs had on the screen. Beyond that the second is used again, on an assumption.
- **It was taught on the photographs, not on metamers.** An earlier one, `impressions-steady`, was taught on the metamers themselves, one for each
  trained trial, each started from its photograph, at 36 x 64
  ([learned_memories.py](../../../src/analyses/the-remembered-impression/learned_memories.py)). Those metamers were made with the five seeds together, not
  each seed alone. It is kept too.
- **What it does with what it is given:** it holds every pixel exactly (as the mean of the 2 x 2 it becomes) and adds detail between. So as it is it
  would keep an impression's ripples, not smooth them.
- **The airplane:** left out of `as-shown-longer`, in the teaching of `impressions-steady`. It should be in: *"REmember the airplane should be in the training
  set"* (Doug, 2026-12-19). The twin's training has it. `familiar` is the first network taught with it; `as-shown-longer` is kept for a new experience.

**Where it is kept:** on the box, `~/doug/altered-states/.tools/remembered-laws/`; and a second copy on Doug's machine,
`library/data/the-remembered-impression-networks/.tools/remembered-laws/` (neither is in git). SHA-256 begins:

| File | SHA-256 |
|---|---|
| `as-shown-longer-72.pt` | `d0fbb881b66c7e5c` |
| `as-shown-longer-144.pt` | `9669781dce7e9b03` |
| `impressions-steady.pt` | `c2ce325f7c49fe5e` |

## Seed 0's perspective, built by attending (2026-12-19)

Doug: *"Yes please. Build a perspective of impressions"*. The collection is **a perspective**, his name for it.

**The algorithm** ([perspective.py](../../../src/analyses/the-remembered-impression/perspective.py)): from the impression, follow the gradient that raises the
answers (square roots) of the cells looking at one place (Gaussian, 3 pixels), a small step at a time, no noise. 48 places spread over where this seed's own
cells look. Each walk is kept at 15, 32, 45, 60 and 75 degrees by the cells' answers: 239 impressions (the leftmost place never reached 75).

**The control:** the same walks, each place's cells swapped for others that look anywhere.

| At 60 degrees | Attending | Control |
|---|---|---|
| the change within 8 pixels of the place (9% of the picture), median | 81% | 22% |
| from the place to the centre of the change, median | 1.6 pixels | 11 pixels |
| likeness of two impressions' answers, mean | 0.09 | 0.58 |
| different patterns in the answers | 6.7 | 5.3 |
| different patterns on the page | 5.4 | 8.9 |

- **What is seen** (mine, tentative): at the airplane, its body darkens and the sky at its edge lightens; in open sky, ripples and stripes. The control makes
  ripples right of the tail wherever it was meant to attend.
- **About 12 places already give the variety in the answers** (6, 12, 24, 48 places: 4.7, 6.7, 7.0, 6.7 patterns). More places add where, not new kinds.
- **Two weak places:** the leftmost one, where few cells look, changes most (6% of the range at 60 degrees) and looks overdone. The cells look mostly from the
  nose rightward, so the left of the scene is hardly attended.
- **Still open:** by the paper's law of light these pictures are nearly impossible; whether the sky's stripes are the network's own; the other four seeds.

Pictures: `pages/perspective-seed-0-60-degrees.png`, its `-control`, and `pages/one-at-a-time/perspective-seed-0-*`.

## Many impressions a place, and saliency (Doug, 2026-12-19; an idea, nothing run)

*"how does attention at a place work? That is very interesting but is it epiphenomenal or did you make it do that? It's very cool and the substrate of
texture for upsampling. WE need many of those per location, though we don't want to force it. Saliency might be in there if sampled correctly. And then we'd
get more detail in places that are most interesting. If that was a justifiable phenomenon of the process of generating a perspective of impressions, that
would be unbelievable"*. Of the moving picture: *"this moving is great!"* (slide 3 of the report).

- **What was made to happen:** I chose the 48 places and which cells to raise at each. That the change lands there follows from it. **What was not:** what the
  change looks like, and which places take a small change and which a large one.
- **With no place chosen, saved pictures of seed 0, the airplane:** the change lands where the cells look (rank correlation over the screen 0.88 to 0.96). With that
  taken out, it does not favour the parts of the picture with contrast (-0.04 to -0.51). So the gradient alone has shown no saliency. One image only.
- **A published reason to let the activity choose:** Li 2002, *A saliency map in primary visual cortex* (doi 10.1016/s1364-6613(00)01817-9): V1 responds more at
  more salient places. It is a proposal, modelled on human visual search, not on the mouse.
- **The sampling proposed:** the cells are drawn in proportion to their activity on that one trial, each against its own usual activity; one cell attended at a
  time. Many cells look at one place and each wants something else there, so there are many impressions a place, more where the activity is high.
- **What would show it is real:** the same cells, other photographs: the places attended must move with the picture. If they stay, it is only where the cells look.

## Attending, sampled (2026-12-19, seed 0; halted for Doug)

Doug: *"we need many many samples that represent attending to a location. We need to capture variety and we need to sample it right"*; *"I like this, document it.
But I don't know how you are sampling it ... we should have that be something that falls out. If you choose the location, there should be a sort of falloff in
probability when it is used in the QM and diffusion context. We need to sample each location, across scales and in many directions. Better to have those
somehow determined by the twin"*.

**The derivation:** [attending-to-a-place](../../theory/attending-to-a-place/attending-to-a-place.pdf). In words:

1. Another moment: an answer the same cells might have given to the same impression (Poisson).
2. Its push on the picture is the score, what a diffusion model follows. Each cell pulls along its own gradient.
3. Attention takes the part of the push at one place, scale and direction, with Born's rule for the probability. The falloff is the window.
4. The picture climbs toward that moment through what is attended; how far is drawn from the angle's own probability.

**What my first way got wrong:** it added the cells at a place together and raised them all, so it gave one impression a place.

**Measured** ([attending.py](../../../src/analyses/the-remembered-impression/attending.py)): 28 different patterns in the answers from 1,024 draws, 29 predicted, 7 the
first way. The places drawn match the exact probability as well as fair draws do. Half the probability is in waves of about 3 pixels, a third in 6.

**Saliency:** the place moves with the picture (half to 1.7 times its usual, 100 photographs), but toward the quiet parts: rank correlation with the photograph's own
contrast -0.44 +- 0.03, control 0.01 +- 0.03. The same sign for every contrast window tried (1 to 5 pixels) and for edges. It is where the twin is easiest to
move.

**More where it is interesting** (Doug: *"ultimately we want our sample to be biased by saliancy ... we have the tools to sample changes everywhere and also sample more in
places the twin things is most interesting"*). Li 2002: the strength of V1's answers is itself the saliency map. So a place's probability is multiplied by how much more
than usual the cells answer there ([saliency.py](../../../src/analyses/the-remembered-impression/saliency.py), `attending.py 0 salient`).

- It moves toward the contrast: +0.33 +- 0.03, 82 of 100 photographs, control -0.04. The mouse's own recorded activity, one trial each: +0.22, 76 of 100, control -0.04.
- The twin's map and the recorded one agree at 0.65 (93 of 100, control -0.06), but the twin was trained on those trials.
- **For the airplane it is a small change:** 0.65 to 1.11 of usual, 6% of the probability moved, the lower 16 rows from 40% to 45%. 28.7 patterns in the answers (28.3 without).
- The pictures: [thirty](../../../src/analyses/the-remembered-impression/pages/attending-salient-seed-0-patterns.png), the first thirty that go 30 degrees or farther, nothing drawn on them.

**The rings** (Doug): *"No we need the ringed slife, though perhaps the rings could be lighter and transparent so that we can see the pattern behind"*. I had taken the slide out; it is
back, with lighter rings. The moving picture is named on it, beside the PDF.

## What controls attention, the natural spots, and the tail by hand (2026-12-19, seed 0; halted for Doug)

Doug: *"We really want to nail down what is you controlling attention ... and I really really want you to nail down how to sample this to capture the natural spots of attention"*;
*"to capture the perspective, we need to use what the twin naturally predicts as what the mouse would attent to because this is a photo of the mouse's experience"*;
*"I'm pretty sure we will need thousands of samples to do this. And I also need you to be able to express something like the density corresponding to each of those ... which would
assign a positive number everywhere but represents what is in focus"*; *"see if you can by hand assemble a high resolution image of the tail with those images"*.

All in the [report](../../../src/reports/photographing-experience/various-impressions.pdf), slides 7 to 16, and the
[derivation](../../theory/attending-to-a-place/attending-to-a-place.pdf), equations 15 to 18.

- **My settings** (window, directions, waves) move at most 4% of the attention. **The recording** fixes 86% of it: where the cells look.
- **One moment, one place:** the highest peak of a moment's answers over their usual is attended (after Li 2002). Contrast rank 57 +- 2, control 50 +- 2. 46% is any photograph's.
  The mouse's recorded trials: 54 +- 2 against 49 +- 3, not sure. On the airplane it attends to the right, where the wing and the trees meet, and seldom to the tail.
- **Wrong turn:** without the word peak, the rim of the recorded region (14% of the places) took 72% of the attention.
- **The density** is the window squared. Averages: plain gives the impression back; weighed by density the changes stay but two sets of 2,048 agree only 0.29. None is finer than the pixels.
- **Micro-steps work, looking at the airplane itself:** 0.23 to 0.38 (4,096 looks), 0.48 (65,536), 0.51 (a million; the ceiling). No micro-step: 0.22 to 0.24 always.
- **The climb's step size hardly matters:** 5 to 320 steps end within 3% of each other (median).
- **Corrected by Doug:** I wrote that the fine picture has to come from memory. *"no, we are simulating the experience of looking at the plane"*. The airplane is there, and familiar:
  the looks bring the detail and what was learned fills in with them. See [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy).
- **Two networks, both kept** (Doug: *"Keep the other network so we can do a new experience too. Let's ultimately do both and compare"*): `familiar`, taught the airplane;
  `as-shown-longer`, never shown it.

**His question, *"Whare are your anchors right now before you halt?"*:** his words; the first impression; the maths' own prediction; a control; his eye. **The missing one:** what
tells a real impression from the network's own texture. Some of the finest draws look like checkerboards.

**Not run:** the other seeds, the diffusion network's score added to the push.

## The first exploring: ways to a variety (2026-12-19, halted for Doug)

His scope for this run: *"study the VEI code, ask yourself what they are doing ... Have an answer for different ways we can pull out the various
impressions"*; *"Use VEI literally, as inspiration, and ask your self about my moving an image through space changed by gradient in a way that is
noise free"*; *"Stop after you have explored different ways of generating a variety"*. Of the cells-apart pictures (33 and 87 degrees): *"Those look
pretty good"*.

All on seed 0, the airplane. Code: [varied_metamers.py](../../../src/analyses/the-remembered-impression/varied_metamers.py),
[noise_or_step.py](../../../src/analyses/the-remembered-impression/noise_or_step.py),
[ways_round.py](../../../src/analyses/the-remembered-impression/ways_round.py). Results on the run branches `run-20261219-1426-noise-or-step` and
`run-20261219-1431-ways-round` (pushed, not harvested). Pictures: `pages/one-at-a-time/various-impressions-seed-0-*`, `ways-round-seed-0-*`.

- **What the VEI code does** (`cajal/microns-vei-2025`, `deis_reconfigured.py`, `DEI.make`): a picture is a point, one axis a pixel. Two pulls: the gradient
  of one cell's response, only for a picture below 85%; and the closest two of the set (the MEI counted among them) straight apart. Gradient blurred, mean and
  contrast reset, every step. No direction is chosen. The two-number version (Methods, after Baroni et al.) was not found in the published code.
- **The noise only breaks the tie.** None: the twenty copies never part. From the twin's own directions instead, the cells-apart set keeps 92% of the same
  variety in the answers (another draw of noise: 90%). Pushed apart in pixels, chance decides more: another draw shares 31% on the page, 66% in the answers.
- **The twin's answer is steep in few directions**: 2 hold 18% of all its movement at the impression, 10 hold 48%, 50 hold 84%.
- **Of each way's variety in the answers, the share inside the cells-apart set (32 degrees):** round two directions 91%, attending 87%, uphill 86%, the image
  moved a little 38%.
- **Moving:** a slide of 0.3 to 0.9 of a pixel, by direction, is already 32 degrees.

**Wrong turns.** The light's law as the only hold gives broad shades (half of it overall brightness). By that law every picture in this exploration but those is
almost impossible, so the paper's law and these pictures disagree: open. The canvas ran to black and white at the rim and never reached its angle: not a fair trial of it.

**Not done:** the five populations, the report, the paper. **Not checked:** whether the ripples are this animal's or the network's own (lens.py's weave of about
7 pixels stayed when the cells were shuffled).
