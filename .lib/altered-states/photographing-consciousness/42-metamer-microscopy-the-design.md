# Metamer Microscopy: the design, as it stands

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

His, 2026-12-22, night: *"Okay give your rundown. Features, architecture, what's good. What are your concerns. What is the
goal. What do we predict? What are the tests"*; then *"And please write this down somewhere in the Photographing
Consciousness and in the sprint plan, and edit it as it changes. We will run soon"*.

**How to use it.** This chapter is the design as it stands. It is edited in place whenever the design changes, and each
change is listed at the end with its date and his words. The order of the runs and what has run are in
[Sprint 34's plan to run](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#the-plan-to-run-live-edited-as-it-changes).
The code is [twenty_five_seeds.py](../../../src/analyses/the-remembered-impression/twenty_five_seeds.py); its docstring
is the specification, and this chapter must agree with it. The report is
[Metamer Microscopy](../../../src/reports/the-remembered-impression/metamer-microscopy.pdf), subtitled, his: *"Denoising
as a consensus mechanism can increase the resolution of a metamer"*.

## Where it stands

**2026-12-22, night, later.** Written, never run. Waiting on the other session to finish on the box (his: *"We are
finishing something up first in the other session"*), then his word to run. Five seeds of the twin exist; 30 are
planned. Decisions open to him are [at the end](#open-his-to-decide).

**2026-12-22, late night.** His mosaic is in the code as the `mosaic` arm, to be tested against the `best` (his). `choose`
now checks whether the best is unbiased. Papers' figures for the targets, the dial and the scales are cut. Guards 5, 7
and 8 and the pegs are written here but not coded. [His questions, answered](#his-questions-of-2026-12-22-late-night-and-my-answers).

**Then his ruling, [uncertainty and pattern in duality](#uncertainty-and-pattern-in-duality-his-ruling-2026-12-22-late-night).**
The choices it makes self-evident are proposed there: each block held to its place's 25 opinions as a set, the
arrangement free; seeds judged by their own prediction of the mouse. None coded.

**2026-12-23, early.** The set hold drawn for him on made-up numbers, with the papers' own figures, and his freedom from
blank (*"it has to be a property of the input"*) worked in: [the set hold, drawn, and freedom from blank](#the-set-hold-drawn-and-freedom-from-blank-his-2026-12-23).
In the code: the `set-hold` arm, and `FREE_FROM_BLANK` for every target made of the inputs (checked on made-up numbers).
The default is still the drawn target. Nothing run.

**2026-12-23, then his word:** *"Yes set the hold as freedom"*. **The set hold, with freedom from blank, is the default
target;** drawn, best, weave and mosaic are arms, and `no-freedom` turns freedom off. Predictions written
[first](#with-the-set-hold-and-freedom-the-default-2026-12-23); his questions answered
[below](#is-freedom-enough-and-was-radial-for-texture-2026-12-23). Nothing run.

**2026-12-23, his anchors and his go.** *"the result needs to be anchored to the most elegant thing ... mosaic so nothing
even needs to be selected as target, and tons of freedom where justified in input and output"*; *"Go! Do the work. Build
the thing and make us an amazing microscope for metamers."* **The default target is his mosaic, with freedom from
blank;** my set hold is an arm. Every kept seed goes in. Two knobs rest at 1: freedom (his) and the twins' say (mine).
The whole is [anchored below](#the-design-anchored-2026-12-23); what he means by self-evident is
[chapter 43](43-what-he-means-by-self-evident.md). **It is running on the box** (his: *"You have the box entirely"*):
the views are made, the five twins' metamers are being made, then the choice and the small microscope.

**2026-12-23, the first real pictures.** The small microscope (his mosaic, four twins in, 2 x 2 out) has run and its
pictures of the 24 photographs are drawn: [the first real pictures](#the-first-real-pictures-2026-12-23). All 30
twins are taught. Running: his test, the mosaic against the best by the reinvoke. Next: the zoom (stage 2, guard 8,
the dial, his resolution check), then the set hold, the weave and no move, then 3 x 3.

**2026-12-23, the zoom run.** Stage 2 has run, with guard 8, the dial and his resolution check:
[the zoom, run](#the-zoom-run-2026-12-23). The zoomed views' pictures are of their parts. Stage 2 changed stage 1's
pictures very little. A pattern that one twin alone draws is not carried into the picture under the mosaic; the set
hold is the arm made for that, so it and his weave now run before 3 x 3.

## The design, anchored (2026-12-23)

**Where this section and an older one differ, this one holds.**

His anchors: *"the result needs to be anchored to the most elegant thing. Remember that the seeds should capture
different aspects of the images, we pusehed them. They would be selected as best more or less evenly. 25 is square so we
can easily join them to scale, the input and output pixels are the same, fien tuning represents the synthetic data so we
can constraint it, and 1/f helps scale, use larger images to zoom no upsampling, let the real neural data be the top of
the 1/f so that it is in fine tuning, mosaic so nothing even needs to be selected as target, and tons of freedom where
justified in input and output. Texture as uncertainty and scale invariance are desirable, and we want this to be a
projection of the plausible experience of the mouse and not a denoised actual image"*.

### As images

| | |
|---|---|
| **in** | 25 twins' metamers of one trial, 36 x 64 each. Every twin goes in; none is left out |
| **order** | shuffled anew each example |
| **each made bigger** | 5 times: every pixel a 5 x 5 block, nothing blended |
| **out** | one picture, 180 x 320: as many pixels as went in |
| **target** | a 36 x 64 mosaic of the same 25 inputs. Each place takes one input's own value; each input gives 1/25 of the places; dealt anew each example |
| **held** | each 5 x 5 tile's average, against its mosaic value: 1 number of 25. As firmly as that value lies from blank |
| **the twins' reading** | the picture is unwoven into its 25 small pictures; each is read by one of the 25 twins against the trial's neural activity |

In small: the first 4 twins by id in, 2 x 2 out. No twin judges ([his corrections](#his-corrections-of-the-check-in-2026-12-23)).

### His list, item by item

| his words | where it is |
|---|---|
| *"the seeds should capture different aspects ... we pusehed them"* | **not yet true:** the five differ only by their random start. Pushing them apart is Study 9, not built |
| *"selected as best more or less evenly"* | `choose` records how often each is the best |
| *"25 is square"*; *"the input and output pixels are the same"* | 25 in, 5 x 5 out, 57,600 pixels each way |
| *"fien tuning represents the synthetic data so we can constraint it"* | stage 2 learns the zoomed, simulated views beside the real ones |
| *"1/f helps scale"* | the magnification is drawn evenly in log |
| *"use larger images to zoom no upsampling"* | crops with whole-number means only; larger originals to be asked of the lab |
| *"let the real neural data be the top of the 1/f"* | half of every stage-2 batch is whole and recorded |
| *"mosaic so nothing even needs to be selected as target"* | the default target |
| *"tons of freedom where justified in input and output"* | in: freedom from blank. Out: 24 of every tile's 25 numbers free in any one example; the target's move takes much of that back ([drawn](#what-the-targets-move-asks-made-up-numbers)) |
| *"Texture as uncertainty and scale invariance are desirable"* | to be seen in the pictures; the knobs below |
| *"a projection of the plausible experience ... not a denoised actual image"* | the twins' reading is in the loss; the photograph is nowhere |

### The targets, by how much they hold

His question: *"And only 1/25th of the target is constrained so the rest is free? Is that true?"* True of his mosaic.
False of my set hold, which I had made the default that morning and called "essentially" his. It is not the same thing.

| target | held in each tile | a target chosen? |
|---|---|---|
| the weave (his) | all 25, each in a dealt place | no |
| the set hold (mine) | all 25, places free | no |
| **the mosaic (his), the default** | **1: the tile's average** | **no** |
| the best (his test) | 1: the tile's average | yes, by the reinvoke; it is one of the 25 inputs |

His ruling was that the unknown is *"left free to be represented as pattern"*. The set hold forces the twins'
disagreement into every tile. The mosaic leaves it free, and the twins' reading decides.

### Two knobs, one line

His: *"I really like knobs on the microscope as long as the setting 1 for pos or 0 for positive and negative is the
self-evident thing, and the knob truly represents a free parameter"*; *"What if we put a knob on freedom ... Put an
exponent on it and teh exponent starts at 1"*; *"So might they be complementary? Are those two knobs?"*

```
how firmly a value holds  =  (its distance from blank) ^ freedom  /  the twins' say
```

| knob | on the line | at rest | what it turns | word |
|---|---|---|---|---|
| **freedom** (his) | the slope | 1: proportional | **where** the picture is free | `freedom=<x>` |
| **the twins' say** (mine) | the level | 1: the two parts start equal | **how loud** the twins are, everywhere at once | `twins=<x>` |

- Two knobs, complementary. The parts of the loss are set equal at the first step, so turning freedom tilts the line
  and leaves its level alone.
- **Why only these two:** a power of the distance is the one form with no scale in it, no threshold, no near or far.
  His 1/f reason. A scale-free hold has a slope and a level, and nothing else to set.
- Drawn on made-up numbers: [the line](../../../src/analyses/the-remembered-impression/pages/knobs-sketch/1-slope-and-level.png);
  [where the picture is held, each knob turned alone](../../../src/analyses/the-remembered-impression/pages/knobs-sketch/2-where-it-holds.png)
  (`knobs_sketch.py`).
- **Mine, to be straight:** "equal at the first step" is my convention for the say's 1.
- **Inside a tile 24 of 25 numbers are free at any setting.** Freedom decides how firmly the tile's *average* is held,
  so it frees the coarser scale. The twins' say decides how strongly the free part is written.
- **Predicted:** freedom sets the extent of texture, the twins' say its strength.
- Other knobs: the zoom (1: the photograph whole); the dial after stage 2 (0: the real data alone;
  [below](#the-texture-dial-7-explained)); `texture=<x>`, for the set hold alone (1: the twins' disagreement as it is).
- **A knob turned while he looks** (proposed): Guth's network is told one number at every layer. Tell it the knob
  there and train across the knob's range, drawn evenly in log. One network then holds every setting. Published as
  loss-conditional training (Dosovitskiy & Djolonga 2020; from memory, to be read and its figure cut).

### Cut at his word

His: *"why is the weakest left out? We have 25 twins... isn't this 25 in and 25 woven together?"*; *"Everything is the
simplest thing ... what can be reduced"*.

- **The 26th seed, and then the judge too (2026-12-23).** 25 twins, 25 in, none beyond. His: *"I don't want more twins. You have 25. What do
  you need a twin to judge? You have the set that determines how good of a metamer something is"*.
- **The residual at the zoomed views (2026-12-23).** His: *"Why do anything with a residual? You zoom and run through the network"*.
- **Keeping 25 of 30 by the reinvoke (2026-12-23).** His: *"throwing away 1/6 is not it"*. One bar instead, below.
- **The drawn target.** With every seed in, a seed drawn as the target is the mosaic dealt a whole picture at a time.
  The mosaic is its even form.
- Kept as arms, one word each: the set hold, the weave, the best, the stack, the orders.

### What the first runs found (2026-12-23)

- **The views:** 5,865 trials before DOI, 4,973 photographs. Zooms as designed: 608 whole (10%), 1,467 at 4/3 (25%),
  2,323 at 2 (40%), 1,467 at 4 (25%).
- **The instrument check** ([metamer_paths_check.py](../../../src/analyses/the-remembered-impression/metamer_paths_check.py)).
  My hold of the quick path on the plain path's pixels stopped the first run. Expected, written first: the paths agree
  at one step and drift with the steps, and the plain path drifts from itself as much. Found, eight trials, seed 0:
  - one step: every path within 1.6 x 10^-4 of the others (black to white is 4.04);
  - 1,000 steps: every path at the same error, 0.6258;
  - two makings by one path: correlation 0.9988 to 0.99997; a typical difference of 0.4% to 2% of the metamer's own
    spread; a rare single pixel off by up to 1.1.
  - **So with no smoothing the recipe does not make the same pixels twice, and two makings are still the same
    picture.** The hold is now the same step and the same final error.
- **The time:** 0.10 s a metamer on the quick path, 64 at once. 512 at once are no faster a metamer. About 10 minutes
  a twin for the whole views. The zoomed views' metamers are made before stage 2, not before.
- **The noise at the simulated scales** ([simulated_noise_check.py](../../../src/analyses/the-remembered-impression/simulated_noise_check.py);
  [the mountain](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/mountain-labelled.png), [the lemur's eye](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/lemurs-eye-labelled.png)). Expected, written
  first: metamers of the twins' prediction show less fine texture than metamers of recorded activity; with the trial's
  residual added, about as much. It held. Five twins, the sixth trials:
  - from recorded activity the metamers run to full black and white and carry strong pattern, and stop far from their
    activity (error 0.43 to 0.47 on the mountain, 0.74 to 0.78 on the lemur);
  - from the twins' prediction, whole or zoomed, they are grey and low in contrast, and reach their activity almost
    exactly (0.004 to 0.011);
  - with the residual added to the zoomed view's prediction, the contrast and the pattern are back.
  - **Not written before, seen on the big pictures: the pattern is the residual's, the layout the view's.** On the
    mountain a twin draws the same curls in the same places from the recorded whole and from the zoomed view plus the
    residual; on the lemur the bright part moves to where the zoomed view has it.
  - **Closed by him, 2026-12-23:** *"no clue but it sounds bad. Why do anything with a residual? You zoom and run through
    the network"*. A zoomed view's neural activity is the twin's prediction for it and nothing else. The switch is out
    of the code.

### His corrections of the check-in (2026-12-23)

**Where this section and an older one differ, this one holds.** He read [the check-in](44-check-in-the-architecture-the-tests-and-my-anchors.md)
and corrected five things.

1. **No judge.** *"I don't want more twins. You have 25. What do you need a twin to judge? You have the set that
   determines how good of a metamer something is"*. A picture is as good as the set of twins reads it against the
   trial's neural activity. `make` writes the set's reading of every small picture, of the inputs, of the photograph
   and of the blank screen.
2. **No "25 of 30".** *"you invent things and they have no self-evident quality. Yes you should get rid of twins but
   choose it based on quality threshold that all need to clear while distinct. There is an elegant thing that is self
   evient to solve and throwing away 1/6 is not it"*.
   - My rule was worse than arbitrary: it dropped the twins whose pictures the others accept least, which selects for
     agreement, against [his ruling](#uncertainty-and-pattern-in-duality-his-ruling-2026-12-22-late-night).
   - Now: the set is the first 25 twins by id. One bar, the same for every twin. A twin that misses it is replaced
     by the next by id and the set is read again. Nothing is ranked; no share is thrown away; no twin is marked down
     for a picture unlike the others'.
   - **The bar, mine, his to set:** the other twins of the set read the twin's metamer at least as close to the
     trial's recorded neural activity as they read the photograph itself, on the median trial. Different pictures,
     one reading: a metamer's definition, asked of the twins.
   - **Distinct:** his own check, how often each twin is the best, *"more or less evenly"*.
3. **A larger test set.** *"We need to see more examples than those two. Please choose a larger set of test images, and
   use different variations too. Have a set, use different trials, choose the set because they have different features
   so I can see."* [24 photographs](../../../src/analyses/the-remembered-impression/pages/test-set/the-test-set.png),
   chosen by eye from the 100 shown more than once, the seven first; three trials of each (first, sixth, last).
   Every trial of them is out of every training. In code: [test_set.py](../../../src/analyses/the-remembered-impression/test_set.py).
4. **No residual.** Above.
5. **A worry comes with its correction.** Of my list "Where the design is weakest": *"if its so weak why run it? What
   are your corrections? Weak at what? You usually fail to understand the task"*. The list was about one thing:
   whether the picture has anything inside a tile, or comes out as one metamer's pixels made bigger.

   | what I wrote | what it is | correction |
   |---|---|---|
   | only the twins' reading puts pattern inside a tile | his design, not a weakness. The fault is mine: each small picture is read by a twin drawn at random, so a tile of one value satisfies it | the weave and the set hold, which put the twins' differences inside the tile, run behind the default |
   | flat blocks in, maybe flat blocks out | the same worry | every overview page sets one input beside the picture |
   | twins differ only by their start | "while distinct" was never measured | the bar's record: how often each twin is the best |
   | 2 x 2 understates | a fact about a small test | 3 x 3 and 4 x 4 as the twins arrive |
   | nothing radial | waiting on which he means | question 1 of the check-in |

### The first real numbers (2026-12-23)

Twins 0 to 3, the photograph whole, 5,342 trials learned from (164 fewer than before: the trials of the test set's 17 new photographs are out).

**The bar.** Written before: a twin's own reading of its metamer is the nearest, by construction. Whether the others
read it nearer than the photograph was not known: this is the test.

| twin | its metamers, read by the other three (error left; the blank screen is 1) | the photograph, read by the same | trials on which the metamer is read at least as close as the photograph |
|---|---|---|---|
| 0 | 0.712 | 0.768 | 94% |
| 1 | 0.723 | 0.770 | 91% |
| 2 | 0.723 | 0.766 | 91% |
| 3 | 0.741 | 0.767 | 79% |

- **Every twin clears.** A metamer one twin made from a trial's recorded activity is read by the other twins as
  nearer that trial than the photograph the mouse was shown. Each twin's own reading of its own: 0.63 to 0.66.
- So the metamers carry something of the trial that the photograph does not, and it is not one twin's alone.

**Distinct: not even.** His check, how often each is the best of the four:

| twin | 0 | 2 | 1 | 3 |
|---|---|---|---|---|
| trials on which it is the best | 2,932 (55%) | 1,169 (22%) | 918 (17%) | 323 (6%) |

- By chance, 25% each. Twin 0 is the best on more than half; twin 3 hardly ever.
- It is not one harsh reader: with every reader's errors ranked first, twin 0 wins more (3,789).
- Two halves of the readers pick the same best on 48% of trials (by chance 25%).
- **Not explained yet.** Twin 0's validation correlation is in the middle (0.4507), and its own metamers are fitted
  the least tightly (0.657). To look at when the next twins' metamers are made: is twin 0 alone, or one end of a
  spread.
- For his test of the best as the target: the best is mostly twin 0's metamer. *"as long as it's unbiased"*: it is
  not, as it stands.

**The card's memory.** The first chain stopped at its first training step: out of memory, the card shared with the
teaching. A training now halves its micro-batch when the card is full and makes the step again. Small trains at 16.
- About 14 GB for a million pixel-copies through the network. 4 x 4 fits one trial at a time; **5 x 5 does not fit
  the 16 GB card as written** (about 20 GB for one trial). To solve before the whole size, not a reason to change
  anything else.

### What the target's move asks (made-up numbers)

His range for the move: *"lots of adjustments at 0 to half pixel (which has -2 to 2 pixels in each direction"*. I had
written that the mosaic leaves 24 of a tile's 25 numbers free. That is true of one example only.

- Over all the moves, every 5 x 5 window around a tile is asked to average the tile's value. At 5 x 5 the moves
  (-2 to 2) are every place a tile can sit, so the asks have exact answers, and they are a lattice.
- Drawn, on made-up numbers, the hold alone, no network and no twins:
  [what the hold asks](../../../src/analyses/the-remembered-impression/pages/hold-moves-toy/1-what-the-hold-asks.png)
  ([hold_moves_toy.py](../../../src/analyses/the-remembered-impression/hold_moves_toy.py)).
  - 5 x 5, moved: the picture leaves the flat blocks for a grid of bright and dark lines, to -1.23 and 1.94 where the
    inputs run -0.15 to 1.04. A tile's centre moves most (0.35 of black to white), the cross through it next.
  - 5 x 5, not moved: every place moves 0.009. Nothing is asked inside a tile.
  - 2 x 2, moved: 0.019 everywhere. The small size does not show it. 3 x 3 behaves like 5 x 5.
- **So the move is a constraint, and it writes a lattice of its own**, which comes from the hold and not from the
  twins. The moved-inputs check cannot see it: it moves with the inputs.
- His to decide: no move; the move as the best of the placements instead of all of them; or as now. `no-move` runs
  beside the default.

### The micro-batch is part of what is trained (2026-12-23, engineering)

Found while fitting the bigger sizes on the card. Mine, and it changes no picture he has asked for.

- **What it is.** A step learns from 32 trials. They go through the network a few at a time (a micro-batch) and their
  gradients are summed.
- **Why it matters.** Guth's layers divide by the size of the activity over the micro-batch. In training that is the
  micro-batch's own; when a picture is made it is the kept average. So the number of trials in a micro-batch is part
  of what is trained. Two arms with different micro-batches differ in more than their name.
- **What I had.** When the card ran out of memory the micro-batch was halved. The first training ran at 16 because
  the teaching shared the card. An arm started on a free card would have run at 32.
- **Now.** The micro-batch is fixed a size: 16 for the small microscope, as its first training ran. `micro=<n>` is an
  arm of its own, named.
- **When the card runs out,** the copies' layers are made again on the way back instead of being kept (PyTorch's
  checkpointing, each block and each layer inside it). The same numbers, less kept on the card, more time.
  - Checked on made-up numbers: the same output, the same gradients, the same kept averages once put back.
  - The network already runs at half precision; that was no correction to offer.
- **Open, for the whole size:** 2 trials at a time is all the card holds there. One control is queued at the small
  size, `micro=2`, to see by eye whether so few trials a micro-batch changes the pictures.
- **Measured on the box** (20 steps each way, `run-20261223-0444-mosaic-against-best`): the most memory on the card
  falls from 9.0 GB to 2.9 GB with the layers made again. The checks agree to four figures at every step (the last:
  0.1825 and 0.7587 against 0.1825 and 0.7589). The last figures differ as two runs on a card do.

### The first real pictures (2026-12-23)

His mosaic as the target, the twins' say 1, freedom 1; four twins in, a picture 2 x 2 times the size out; 10,000 steps
(`run-20261223-0415-microscope-small-on-the-set`). Shown on the test set: 24 photographs, three trials of each, none
trained on.

- A row a photograph: [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-1.png), [2](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-2.png), [3](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-3.png),
  [4](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-4.png), [5](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-5.png), [6](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/overview-6.png).
- One trial in full: [the mountain](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/01-mountain/trial-2.png), [the lemur's eye](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/02-lemurs-eye/trial-2.png).
- Inside the tiles, the part the mosaic's hold is silent on (each pixel minus its tile's average, 4 times as strong):
  [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-1.png), [2](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-2.png),
  [3](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-3.png), [4](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-4.png),
  [5](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-5.png), [6](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real/inside-the-tiles/overview-6.png).

**The training's own checks**, on the watched trials: the hold 0.307 at the start, 0.179 by step 500, 0.180 at the
end; the twins' reading of the small pictures 1.138, then 0.754 by step 500, 0.737 by step 4,000, 0.736 at the end.
Nearly all of it happens in the first 500 steps, and the picture at step 500 already has the last one's layout.

**Against the [predictions written first](#with-his-mosaic-and-freedom-the-default-2026-12-23).** What I see; his eyes
judge.

- **From afar:** what the four inputs share. Expected by construction, not a finding.
- **Inside the tiles, the open question: patterned.** Two different things are there.
  - *Edges and strokes placed finer than an input pixel.* They follow contours: the cloud's dark spot, the horizon,
    the beetle's stripes, the water tower's lines. Where the picture is at white or at black, the tiles are flat.
  - *A faint regular lattice,* clearest in the backdrop, the same arrangement in every photograph. With the inputs
    moved one pixel along it stays on the network's grid. By the rubric it is the network's own mark. **This is the
    risk I wrote down, and it happened.**
- **Stronger in contrast than the inputs' average.** Expected by construction: the hold weighs each input's value by
  how far its twin pushed it from the blank (his freedom), so at every place the inputs that pushed hardest count
  most. The picture goes beyond the screen's black and white in places, as the metamers themselves do (the recipe
  has no cut in its loop); the pages cut both the same way.
- **The three trials of a photograph differ plainly.**
- **The twins' reading** (the mountain's sixth trial; the blank screen is 1): the picture's small pictures 0.52; the
  inputs 0.57 by the other twins and 0.48 by their own; the photograph 0.55. Between own and others, as expected.

**The lattice: weak at what, the correction, where it stands.**

- **Weak at: the 2 x 2 size.** Nothing in the training can see a lattice two pixels across when a tile is two pixels
  across. A tile's average cancels it, however the tile is moved. Each small picture takes one place of every tile, so
  the lattice is one grey added to a whole small picture, which a twin hardly reads.
- **The correction, predicted before it runs:** at 3 x 3, and at his 5 x 5, a tile is an odd number of pixels across.
  A lattice of two then does not cancel in a tile's average, and it lands in every small picture as a checkerboard,
  which the twins read. **I expect it gone or much fainter at 3 x 3.** If a lattice shows there with a period of three,
  it is the tiles' and not the network's steps of two: a different thing, to look at then.
- **Where it stands:** 3 x 3 needs the metamers of twins 5 to 9; they are being made.
- **A second thing the moved inputs show:** with the inputs one pixel along, much more is drawn inside the tiles (the
  beetle's stripes, the lemur's face). So the network draws differently when the inputs' blocks sit off its own steps
  of two. At 2 x 2 a tile's edge and the network's own step coincide, and the network can tell one from the other
  only at the odd sizes. One more reason the small size understates the microscope.
- **What would tell a mark from the picture, at any size: his zoom.** A mark of the network keeps its size in pixels
  when the view is zoomed; a part of the picture grows with the zoom. His resolution check (the whole's picture cut to
  the zoomed part, beside the zoomed view's picture made smaller) shows exactly this. It runs with stage 2.

### His test: the mosaic against the best by the reinvoke (2026-12-23, run)

One switch apart (`run-20261223-0444-mosaic-against-best`): the same four twins in, the same network, the same hold by
tile averages; the target his mosaic, or the one input the other twins read as nearest the trial's neural activity.

- Side by side, a row a photograph: [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-1.png), [2](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-2.png), [3](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-3.png),
  [4](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-4.png), [5](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-5.png), [6](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-best-real/overview-6.png).
- The best's own pages: [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-best-real/overview-1.png); [inside its tiles](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-best-real/inside-the-tiles/overview-1.png).

Against the [predictions written first](#the-mosaic-against-the-best-by-the-reinvoke-his-test-2026-12-23):

- **From afar the two are alike.** As predicted.
- **Up close they are plainly different,** which I had written would be a finding. The best's pictures are drawn in
  continuous strokes, with rows, dots and rounded cells one output pixel across; the mosaic's keep more of the
  inputs' blocks. His eyes judge which is the mouse's.
- **By the set of twins, the mosaic's small pictures are read slightly nearer** the trial's neural activity: 0.737
  against 0.745 on the watched trials (the blank screen is 1). I predicted the best's "no worse"; it is slightly
  worse. One training's own checks move by about 0.002 from one to the next. Whether 0.008 is more than two
  trainings of one thing differ is what the repeat of the default says (`run-20261223-0628-repeat-default`).
- **The best is learned by heart. Not predicted.** The hold's check, the target's error through the network:

  | target | on the trials learned from | on the watched trials |
  |---|---|---|
  | his mosaic | 0.171 | 0.181 |
  | the best by the reinvoke | 0.082 | 0.155 |

  The network is not told which input is the best. On the trials it learned from it comes to know; on a new trial it
  cannot. The mosaic deals a fresh target every time, so there is nothing to learn by heart.
- **His condition, unbiased: not met.** On the whole view twin 0 is the best on 55% of the trials learned from; on the
  zoomed views twin 1 is, on 45% (twins 0, 2, 3: 34%, 17%, 5%). So which twin leads depends on the view, and no twin
  leads evenly.
- **A mark that comes and goes:** in the best's picture of the moon a field of dots sits in the black. With the
  inputs moved one pixel along it is gone. It neither stays on the grid nor moves with the inputs: it is drawn only
  when the tiles sit on the network's own steps of two. One more thing the odd sizes will tell.

**Where I stand (his to decide):** the mosaic stays the default. Nothing is chosen, so nothing is biased, and nothing
can be learned by heart. The best's fine marks are a different kind of picture and worth his look before the best
is put down.

### The zoom, run (2026-12-23)

Stage 2 (`run-20261223-0627-zoom-small`), from the default's network. In: the same four twins' metamers, of the
photograph whole (from recorded neural activity) in half of every batch, and of a zoomed view (from the twin's
prediction alone, his: no residual) in the other half. Target: his mosaic, as in stage 1. It starts where stage 1
left off (his), is held near stage 1's whole pictures, and guard 8 keeps the last network whose real check holds.
10,000 steps, 101 minutes, 10.2 GB.

**Written before I looked:**

- stage 1 beside stage 2, the whole pictures: nearly the same by eye;
- his resolution check: what belongs to the photograph agrees between the whole's picture, cut, and the zoomed
  view's picture, made smaller; a mark of the network stays on the pixel grid and does not;
- the dial: a gradual change, small at every setting.

**The pages.**

- His resolution check, a row a trial (the photograph with the part outlined, the part, the whole's picture cut to
  the part, the zoomed view's picture made smaller by its means): [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-1.png),
  [3](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-3.png), [5](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-5.png), [9](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-9.png),
  [11](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-11.png), [12](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-12.png), [13](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-13.png),
  [14](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/overview-14.png); 17 pages. One trial large: [the mountain](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/resolution/01-mountain-trial-1.png).
- The microscope zoomed in, a sheet a trial (the view the twin was shown, the four input metamers, the picture
  large): [the lemur's ear, 4 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/02-lemurs-eye-trial-3.png),
  [the beetle's stripes, 2 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/04-striped-beetle-trial-2.png),
  [the man's eye, 2 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/16-mans-face-trial-3.png),
  [the airship in its sky, 2 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/08-airship-trial-2.png); a row a trial,
  [page 1](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/overview-1.png) of 17.
- Stage 1 beside stage 2: [the whole pictures](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-real-tuned/overview-1.png);
  [the resolution check, both](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real--small-set-real-tuned/resolution/overview-1.png).
- The dial: [five settings](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/compared/small-set-real-tuned-dial-000--025--050--075--100/overview-1.png).

**The training's checks** (watched trials; the twins' error of the small pictures, the blank screen is 1):

| view | stage 1's end | stage 2's end |
|---|---|---|
| the photograph whole (recorded neural activity) | 0.7367 | 0.7337 |
| the zoomed views (the twin's prediction) | 0.1102 | 0.1069 |

- Guard 8: the bound is 0.7386 (stage 1's end and its largest change between two checks). The real check held at
  all 21 checks; the network kept is the last.
- The dial, on the zoomed views: 0.1102, 0.1089, 0.1079, 0.1072, 0.1069 at 0, 1/4, 1/2, 3/4, 1. The real check
  holds at every setting.
- Stage 1's network had never learned from a zoomed view and already read them at 0.110.

**What I see.**

1. **Stage 2 is the same as stage 1 by eye,** and the dial's five settings are the same. Expected: it starts at a
   thirty-second of stage 1's first rate and is held near stage 1's pictures.
2. **The zoomed view's picture is of its part.** The lemur's ear is an arc, the beetle's stripes are stripes, the
   sunglasses are two lenses, the typewriter keys are rings, the duck's head is a dark head with a bill. His
   *"use larger images to zoom no upsampling"*, seen.
3. **The whole's picture, cut to the same part, agrees on the coarse layout only.** It is harsher, near black and
   white, and holds none of those shapes inside its tiles. So the check confirms nothing inside the whole's tiles
   as the picture yet. In three rows even the layout differs (the moon's first trial, the guitar strings' sixth, the
   launch's last): featureless parts where the whole's cut carries strong blocks.
4. **The network's own lattice** is plain in the grey surround of the zoomed views' pictures: on the grid, as at
   the whole view.
5. **A pattern one twin alone draws is not carried into the picture.** In the airship's sky twin 2 draws a diamond
   lattice and the other three leave it nearly plain; the picture has it faintly. In the man's eye twin 1 draws a
   grid of bars; I do not see them in the picture. His eyes may see more than mine.
6. **Nor is a pattern every twin draws, each its own.** This is the case his ruling names (*"when there is no best,
   we want uncertainty to be free to be drawn as a pattern"*):
   - [the guitar strings, a plain part, 4 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/15-guitar-strings-trial-2.png): all four twins draw a
     fine pattern over the plain part, each a different one (dashes, diagonals, curves, dots). The picture carries
     none of them.
   - [the launch, 2 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/24-launch-trial-2.png): twins 0 and 2 draw a strong lattice over the sky,
     twins 1 and 3 leave it plain. The picture has it faintly.
   - [the metal plate, 2 times](../../../src/analyses/the-remembered-impression/pages/twenty-five-seeds/twenty-five-seeds-small-set-real-tuned/zoomed/12-metal-plate-trial-2.png): the photograph itself is fine texture. Each
     twin answers with its own fine texture. The picture keeps little of it.

**Why 5 and 6 happen, from the code.** Under the mosaic each tile's average is held to one twin's value at that place,
dealt anew each example. Over many deals the picture that fits best sits in the middle of the four twins' values
(the hold's power ends stage 1 at 1, which is the median). A pattern only one twin draws is the outlier at every
place, so it drops out. Four different patterns have a plain middle, so they drop out together. Stage 2 takes the power on from 1 toward 0, which favours one twin's own value over the
middle, but at a thirty-second of the rate it moved little.

- **Weak at:** carrying the twins' own patterns into the picture, whether one twin's or each twin's own. His ruling
  asks for it: the twins' disagreement is pattern, never noise to cancel.
- **The correction, in the code:** the set hold (mine). Every tile holds the same handful of values as its place's
  inputs, wherever each sits in the tile. The lone twin's value must then be in every tile where it drew: at full
  strength, in one pixel of the tile. Where every twin drew its own pattern, the tile keeps the four values'
  spread, so the disagreement stays inside the tile as texture. Its `texture` knob (the one he liked) sets how far
  the handful stands from its own average.
- **Predicted before it runs:** [below](#the-set-hold-and-his-weave-against-the-mosaic-on-the-zoomed-sheets-2026-12-23).
- **Where it stands:** queued right after the repeat of the default, with his weave
  (`run-20261223-0955-set-hold-and-weave`), ahead of 3 x 3.

**Withdrawn, mine:** I had thought of making his resolution check a hold in stage 2 (the whole's picture, cut, held
to the zoomed view's picture made smaller). It would pull the picture made from recorded neural activity toward the
twin's reading of the photograph: the denoised image he does not want. Not built, and not proposed.

**At 2 x 2 the check has a ceiling.** A pixel of the whole's 2 x 2 picture is a pixel of the 2-times view's input.
So the whole's picture could at most hold what the 2-times view's inputs hold, never what a 4-times view shows.
His 5 x 5 passes the 4-times view. One more way the small size understates the microscope.

## The goal

A photograph of the experience at 5 times the twin's size: a 180 x 320 picture of what the twin says one trial's neural
activity holds. The texture it makes up is an element of the experience. It is not a better metamer, and it is not the
photograph (his: *"It is a photograph of the experience as expressed by the twin!"*; *"I WANT THE ARTIFACTS"*).

- **Now:** a great microscope for the trials before DOI.
- **Later:** after-DOI trials through the same network, unchanged.

## What is internal (his ruling, 2026-12-22, night)

His: *"The twin is our canonical mouse for fine tuning. It is not weird to synthesize data, you are trained like that.
The twin wouldn't need a microscope if it contained the image. The image has been input through the mouse. I am
concerned that you don't know what internal is"*.

- **Internal** is whatever came through neural activity, recorded from the mouse or simulated by the twin, our canonical
  mouse.
- **The photograph is the stimulus.** It enters the twin as it entered the mouse, and only neural activity comes out.
- The network never sees the photograph; it sees metamers made from neural activity. That is what *"uses the actual
  image nowhere"* means.
- **Synthesized neural activity is fair data,** made by the canonical mouse.
- The line I must draw: what came through the activity, against what I put there (the start, a prior, the network).

## Uncertainty and pattern in duality (his ruling, 2026-12-22, late night)

His, correcting me: *"No! I want uncertainty / pattern dualoty. What is unknown is left free to be represented as pattern. Pattern and
uncertainty are in duality. To interpolate with a lattice or a fractal is a way of resolving uncertainty. It has a blank
average or a simple average at soem scale but at another scale, it say something about what is supposed to be there. Do
you understand? And I want that information to come from what's in the twins. We chose our seeds to be different on
purpose so if one is tmore of an outline accurate twin, or more of a single object placement twin, we want that
information to be used. Hence twins might be like visual areas. But when there is no best, we want incertainty to be
free to be drawn as a pattern, thus controlling the thing that averages away easily as a slightly higher spatial scale.
I hope this finally makes sense. And we see from the other session that DOI encodes the creation of patterns. It is
definitely in the twin for sure!"*; *"So with that said, how would that clarify your principles to make self-evident
choices"*.

**What I had wrong.** I wrote that a consensus keeps what the twins agree on and drops what each seed invents, and that
what each seed invents is the artifacts he wants. Withdrawn. The twins' disagreement is not noise to cancel, and not
artifacts wanted for themselves. It is knowledge one twin has, to be used, or uncertainty, to be drawn as pattern.

**The principles, as I now hold them:**
1. **Pattern and uncertainty are in duality.** What is unknown is left free and drawn as a pattern (a lattice, a
   fractal). At one scale its average is blank or simple; at the next finer scale it says what is supposed to be there.
2. **The information comes from the twins.** The seeds differ on purpose, like visual areas (his analogy). What one twin
   knows (an outline, an object's place) is used, never averaged away.
3. **Where there is no best, the uncertainty is free,** drawn at the scale just finer than the one where it averages
   away.
4. **DOI encodes the making of patterns, and it is in the twin** (his, from the other session).

**The choices they make self-evident (proposed, none coded):**
1. **Hold each block to its place's 25 opinions, as a set.** Sort the block's 25 values and the 25 seeds' values at
   that place, and hold the one to the other:

   ```
   gap at a place = sort(the block's 25 values) - sort(the 25 seeds' values there)
   ```

   - As many pixels out as in, exactly: nothing thrown away, nothing invented (his first specification).
   - The block's mean is the simple average; its spread is the twins' disagreement; **only the arrangement is free**, and
     the twin's part decides it.
   - It is his mosaic lifted to the 5 x 5 scale, with the places left free instead of dealt at random.
   - Checked on made-up numbers: any arrangement of the opinions costs 0; every block flat at the average costs; where
     every seed agrees, the block is plain; where they disagree, it carries their spread.
   - Precedent: holding a set of values by sorting is how texture is held to statistics. Portilla & Simoncelli 2000 hold
     marginal histograms ([3d, Figure 8](../../../src/analyses/the-remembered-impression/pages/precedents/3d-portilla-2000-figure-8.png)); a sliced Wasserstein loss sorts to the
     same end (Heitz et al. 2021, from memory, not yet cut).
2. **No target seed, and no best chosen by me.** What one twin knows reaches the picture two ways: its own values are
   in every block, and the twin's part asks every small picture to hold what every twin needs (a different twin reads
   it each step): the union, not the consensus. `best` stays an arm.
3. **The set wiring** cannot tell which seed is which, so it cannot copy a seed into a fixed place (the plain weave). It
   must arrange the opinions by what they are, and that arrangement is the pattern.
4. **Seeds kept for being different.** The test of a seed reads its metamers with the other twins, which rewards a seed
   for being like the others and would throw away a specialist. Proposed instead: each twin judged by its own prediction
   of held-out recorded activity, against the mouse, and kept if good, whatever it is like. The measure stays his.
5. **The best by the reinvoke favours the generalist:** the metamer most twins read well holds what they share. As a
   target it pulls the twin's scale toward the consensus. Its unbiased check stays.
6. **The zoom:** what is uncertain at one scale is shown at the next. The zoomed views teach the finer pattern from the
   twin's own prediction; 1/f stays.
7. **The fine scales are where uncertainty becomes pattern:** guard 5 freezes the known (coarse), and the dial sets how
   much of the zoom's pattern.
8. **DOI later:** the twin makes more pattern after DOI, and the network sees only through the twins, so DOI+ shows
   through it unchanged.

**The test of every picture** (Doug, 2026-12-21, "uncertainty into texture"): the fine pattern must change where the
twins' disagreement changes, and be the twins'. Where every seed agrees, a block is plain.

**Not settled by the principles yet: places every seed left grey.** They agree because every metamer starts from the
same blank, not because the twins know grey is there. By his duality they are unknown and should be free; the set hold
would hold them plain. The self-evident remedy is the zoom, in which a part the whole never read is read closer. His
definition of attention (where a metamer moved from blank) would mark them too, but "moved" needs a threshold I cannot
yet make self-evident. **Settled the next morning by his freedom from blank,** [below](#the-set-hold-drawn-and-freedom-from-blank-his-2026-12-23): no threshold is needed.

## The set hold, drawn, and freedom from blank (his, 2026-12-23)

His words: *"Explain. It isn't self-evident to me yet and I can't see it. Sorting sounds pretty scary but I bet it makes
sense. You have to explain the end result as images and their compositon, the inputs and the target"*; of the
precedent: *"okay I am listening. And self-evident can be because we want to give freedom to invent textures based on
literature"*; *"Are we still radial? That was important for scale invariance and texture + scale invariance = fractal as a
hypothesis"*; of the places every seed left grey: *"Can we scale the freedom of every input based on how close it is to
blank? Anywhere in the metamer. I'm not sure what the self-evident falloff should be. Can you find a way of pinning the
freedom of a pixel to the blank that generates it and working that into the architecture? Like, there must be a way to
kind of say the backdrop is free - this might help clouds even be in the sky because the sky behind is free"*; *"How
about that? Freedom over constraint. Help me do it"*; and then: *"I am okay with a lot of the inputs being free but it
has to be a property of the input"*.

### The set hold, as pictures

**Said as images: what goes in, in what order, and the target** (his, 2026-12-23: *"Please try to describe this in the
form of what are the images that go in in what order, and what is the target"*). One training example:
1. **In:** one trial's metamers, one from each kept seed's twin, each 36 x 64 and begun from blank grey; the weakest
   seed's is left out, so 25 go in (a leftover of the drawn target: to be 25 twins, 25 in, nothing left out, [below](#what-is-arbitrary-in-my-choices-and-what-can-be-reduced-2026-12-23)). Their order is shuffled anew each example, and the network cannot tell them apart
   anyway. Each is enlarged 5 times, every pixel a flat 5 x 5 square.
2. **Out:** one image, 180 x 320.
3. **The target is the 25 input images themselves, woven together.** Cut the output into 5 x 5 tiles, one for each pixel
   of the 36 x 64 (the tiles slide by up to 2 pixels each example, so they leave no edges). Each tile must hold one
   pixel from each of the 25 inputs, from that place. Where in the tile each sits is free, so the target is every weave
   of the 25 inputs at once, and the network picks one.
4. **The holes:** a pixel an input left at blank grey is a hole in the weave, free; one pushed halfway from grey counts
   half.
5. **Who picks the weave: the twins.** The output is unwoven into 25 small images (small image 1 is the top-left pixel
   of every tile, and so on); each is read by one of the twins, paired anew each step, and must give the trial's
   neural activity.

| target | the target image | compared |
|---|---|---|
| drawn (the default until 2026-12-23) | the 26th seed's metamer | each tile's average against its pixel |
| mosaic | a 36 x 64 image, each pixel taken from one input, the inputs in equal shares | each tile's average against its pixel |
| weave | the 25 inputs woven, a random arrangement in every tile, new each step | every pixel against its dealt value |
| **set hold (the default)** | **the 25 inputs woven, the arrangement free, the blanks holes** | every tile against its 25 values, in any arrangement |

Sorting is only how the computer checks "the same 25 values, in any arrangement".

Drawn on made-up numbers ([set_hold_sketch.py](../../../src/analyses/the-remembered-impression/set_hold_sketch.py)):
[one place](../../../src/analyses/the-remembered-impression/pages/set-hold-sketch/1-one-place.png) and [comparing and freedom](../../../src/analyses/the-remembered-impression/pages/set-hold-sketch/2-sorting-and-freedom.png).

- **In:** the 25 seeds' metamers, 36 x 64 each. At any one place they give 25 values, one a seed: a handful.
- **Out:** one picture, 180 x 320. Each place of the twin's grid is a 5 x 5 block of it: 25 pixels, as many as the
  handful.
- **What a block is held to:** to be the same handful, wherever each value sits inside the block. 10 dark, 8 light and 7
  grey in, 10 dark, 8 light and 7 grey out.
- **Sorting is only how two handfuls are compared without caring where each value sits:** both lined up from dark to
  light and paired by rank. If they are the same handful, every gap is 0, whatever the arrangement.
- **From afar** every block is the handful's average, the simple average of the seeds. **Up close** it keeps their
  disagreement, as an edge, a lattice or any pattern; which one, the twins' reading decides.
- **Beside the others,** in the first picture: the weave deals the same 25 values into random places, anew each step;
  the network cannot learn a random deal, so every pixel learns the average and the block comes out flat (Noise2Noise).
  The set hold keeps the weave's values and frees its places. Today's hold (drawn, mosaic) holds only the block's
  average; its inside is free, but nothing asks it to carry the disagreement.
- **A correction to what I wrote last night:** it is his *weave* with the places left free (and his mosaic's "exactly
  1/25 of each" at the 5 x 5 scale). And it holds more than today's hold: 24 more numbers a block, as a handful. What
  frees it again is his freedom from blank, below.

**The papers' own figures:**
- **The comparison by sorting:** *"We project n-dimensional features onto random directions, sort the 1D projections,
  and compute the L^2 difference between the sorted lists"* ([15a, Heitz et al. 2021, Figure 2](../../../src/analyses/the-remembered-impression/pages/precedents/15a-heitz-2021-figure-2.png);
  their Equation 12 is the set hold's gap, on a handful of features where ours is a handful of pixel values).
- **A handful does not fix the arrangement:** *"The distribution of features does not encode their spatial organization"*
  ([15b, their Figure 9](../../../src/analyses/the-remembered-impression/pages/precedents/15b-heitz-2021-figure-9.png)). For them a limit, fixed by tags; for us the freedom, given to the
  twins' reading.
- **Texture held to value statistics:** Portilla & Simoncelli 2000 ([3d, Figure 8](../../../src/analyses/the-remembered-impression/pages/precedents/3d-portilla-2000-figure-8.png)).

### Freedom from blank, a property of the input

**A pixel's freedom is read off the input itself:** how close that seed's own pixel sits to the blank it started from.
Nothing else is consulted: no target, no twin, no threshold.

- **Why the distance from blank means something:** every metamer starts at the blank and the recipe is plain gradient
  steps (`cobos_batch`: SGD, a fixed step, nothing clipped), so how far a pixel ended from the blank is how hard its twin
  pushed it, in total. A pixel the twin never pushed is still at the blank.
- **The falloff: in proportion to the push.** Each input value holds as far as its twin pushed it: at the blank,
  nothing; pushed far, fully.
  - It is zero at the blank, so the backdrop is exactly free.
  - It adds no number: no threshold, and no scale, since LAMBDA sets the hold and the twin's part equal at the first step.
  - Any other falloff (squared, a threshold, a rank) adds a choice. Normalized convolution weighs each value by its
    certainty the same way (Knutsson & Westin 1993, from memory).
- **Under the set hold** the push travels with its value through the sort, so each block pixel is held as firmly as the
  input value it is paired with. Four kinds of place ([the second picture](../../../src/analyses/the-remembered-impression/pages/set-hold-sketch/2-sorting-and-freedom.png)):
  - every input agrees: the block is plain, held;
  - they disagree: the block keeps the handful, the near-blank values free;
  - **one twin knows** (24 left it blank): one pixel holds its value, 24 are free. The one twin's knowledge is used,
    never diluted by 24 non-opinions (his duality, principle 2);
  - **every input left it blank** (the backdrop): the block is wholly free.
- **Checked on made-up numbers:** the inputs' own values in any arrangement cost 0.000; every block flat at the average
  0.030; every input at blank, any picture, 0.000; one input knows and its value is present, 0.000; absent, 0.001.
- **Which targets:** those made of the inputs, where freedom is a property of the input: `set-hold`, `mosaic`, `weave`.
  The drawn and the best are held as before: their target is a seed that is not an input.

**Clouds in the sky (his hope).** Freedom lets a cloud be drawn where the twin does not object; it does not put one
there. What is drawn in a free place is what the network has learned the twins draw elsewhere, and what the zoom shows
when the twin reads the sky up close. A hypothesis, to be seen.

**Into the architecture.** The network already sees every input's freedom, since a pixel's value is its distance from
blank. The explicit way carries each input's confidence beside its value through every layer:
- **The normalized convolution layer:** data and confidence in, data and confidence out ([15e, Eldesokey, Felsberg &
  Khan 2020, Figure 3](../../../src/analyses/the-remembered-impression/pages/precedents/15e-eldesokey-2020-figure-3.png)).
- **The hole as part of the input,** filled by the network ([15c, Liu et al. 2018, Figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/15c-liu-2018-figure-1.png)). Their
  enlargement puts each small pixel in a bigger grid and marks the rest as holes ([15d, their Figure 12](../../../src/analyses/the-remembered-impression/pages/precedents/15d-liu-2018-figure-12.png)):
  the nearest published cousin of our 5 x 5 blocks.
- **Not coded:** it rebuilds Guth's layers, whose code is on the box, and their normalization layers subtract means, so
  a blank input does not stay zero inside. Proposed as a test arm, his word first.

### Are we still radial?

Not in the code. "Radial" has meant two things:
- **(a) the seeds as areas around a centre.** It became the set wiring: each seed its own copy of the network, joined
  at every scale. Areas, without the ring laid out in space.
- **(b) each picture laid out by direction and log distance from a centre,** where a zoom is a slide. This is Study 8,
  proposed and never coded.
- **The honeycomb upsample** (his: *"okay let's do thsi"*) is not in the code either: the blocks are square. The set
  hold would work on six-sided cells as well: each cell its handful, compared by quantiles where a cell has 24 or 26
  pixels.

**Scale invariance today** comes from the network never being told the magnification, and from the 1/f zoom in
training. **His fractal hypothesis, in these terms:** one rule at every scale, together with uncertainty drawn as pattern
just finer than where it averages away (the set hold), applied again at every zoom, gives the same kind of pattern at
every scale. A hypothesis, to be seen in the pictures.

### Is freedom enough, and was radial for texture? (2026-12-23)

His words: *"Yes set the hold as freedom. Please predict what you think the effect will be. Do we need anything except the
freedom we are now giving it? You used to think radial was important to texture"*.

**Is freedom enough? Where the twins disagree or one of them knows, yes. In the backdrop, no.**
- Where seeds disagree, the set hold supplies the pattern (the handful must be drawn), and freedom releases the values
  near blank. Where one twin knows, freedom lets its value stand undiluted. Nothing more is needed there.
- **In the backdrop, freedom gives room but no pattern.** With a blank start the twins put nothing there, so by his rule
  (*"I want that information to come from what's in the twins"*) plain is the honest picture. The network learns
  "the inputs agree, so plain" wherever they agree, and in the backdrop all 25 agree at the blank.
- **The one source of pattern there that stays within his rules is the start.** Begin each metamer from 1/f noise (his
  self-evident 1/f) in place of blank grey, a different noise for every seed. What the twin never pushes keeps natural
  1/f pattern, so the backdrop's handful becomes 25 different natural possibilities. The set hold draws that handful as
  pattern, as it draws any disagreement: the uncertainty drawn as pattern, literally.
  - Freedom is then the distance from that start, *"the blank that generates it"* in his words, and stored with each
    metamer.
  - Sprint 33's [lemur's eye, from blank and from 1/f noise](../../../src/analyses/the-remembered-impression/pages/noisy-metamers/12-the-lemurs-eye-new-before-and-after-one-over-f-noise.png) shows what this looks like: begun from
    1/f noise, the parts the twin does not read kept cloud-like patches.
  - **It changes his recipe** (*"the SIMPLEST metamer technique which starts blank"*): his decision. I would test it as
    an arm, the blank start against the 1/f start, both under the set hold with freedom.

**Was radial for texture? I tied it to scale invariance,** and he tied scale invariance to texture (fractal). Then the
reading on texture his vision fills in (Sprint 34) moved the radial part:
- **Where texture metamers come from:** Freeman & Simoncelli's regions keep only statistics, more so further from the
  gaze. The radial part is in the pooling, a loss, not in how the input is laid out. And content decides more than
  distance (Wallis et al. 2019), so the centre should be where the twin attends.
- **That is now in the hold:** every block keeps only its handful (statistics, no places), and freedom makes each
  value firm where the twin pushed and free where it did not. It is the radial pooling idea centred on the twin's own
  push instead of the middle of the screen, with one size of region (5 x 5) where theirs grow.
- **What radial still adds is the layout where a zoom is a slide (Study 8),** for scale invariance. That comes now from
  the 1/f zoom and from never telling the network the magnification. I would put Study 8 after we see whether the set
  hold's pattern looks alike across zooms.

### What is arbitrary in my choices, and what can be reduced (2026-12-23)

His words: *"Okay wait why is the weakest left out? We have 25 twins... If we have 25, isn't this 25 in and 25 woven
together? Why can't we have some sort of radial architecture imposed on this?"*; *"Look at decisions I have made. Even the
weave, thre freedom, 1/f... same pixels in and out. Everything is the simplest thing. DO you see? What is arbitrary in your
choices and what can be reduced"*.

**Done 2026-12-23 at his go, with one correction: the target is his mosaic, not my set hold.** Cut: the 26th twin and
the drawn target. Kept as arms rather than cut: the best (his *"Test both"*), the weave, the orders, the stack. The
anneal stays: the mosaic is a dealt target, which is what the anneal is for. What follows is the inventory as I wrote
it that morning, when I still had the set hold as the default.

**To cut (leftovers of designs he has replaced):**
- **The 26th twin.** It existed so the drawn target could hold one image out. Under the set hold: 25 twins, 25 in, 25
  woven, nothing left out.
- **The target arms** (drawn, best, mosaic, weave) **and all of target choosing** (the reinvoke's best, the ranking, the
  unbiased check). There is no target to choose.
- **The order arms** (fixed, ranked) **and the stack.** Under his shuffle the stack is pushed to treat the 25 alike, and a
  first layer that treats them alike sees only their average: it cannot see the handful it must hold.
- **The anneal** to the most probable value. It was for a random target; the set hold has nothing random to average.
  The plain squared gap.
- **Stage 2's anchor and guard 5** (my weight, my reading of his bin). Real in every batch by his 1/f, and his guard 8,
  are enough.
- **Test 1b** (stopping metamers early): his recipe is 1,000 steps.
- **The test of a seed by the other twins** (it rewards a seed for being like the others). In its place the standard:
  each twin's own prediction of held-out recorded activity.

**To keep, because each follows from his:**
- **The set wiring:** with his shuffle and *never average*, it is the only wiring that sees each seed (published:
  Aittala & Durand 2018).
- The twins reading the output; the moves; the 1/f zoom with real in every batch; guard 8; freedom from blank.

**Still mine, one choice each:**
- LAMBDA: the hold and the twins start equal, the no-preference choice.
- Guth's noise-level input: his network needs one (Sprint 33's value).
- The judge: one twin never trained against, to read the result fairly. Evaluation, not the microscope.
- The dial: only a way to look after training.

**Radial, imposed:** possible, and the simplest form adds one choice. The region whose handful is held grows from a
centre, doubling each time the distance doubles (Freeman & Simoncelli's pooling, `2h`). It would spread what is seen into
the unattended surround, like filling-in. But **freedom from blank is already a radial falloff, measured instead of
imposed:** firm where the cells look, freer outward. Imposing a shape adds a centre and a rate that the data already
gives. Recommended: freedom alone first, then the growing region as a test if the surround stays plain.

## Features, in order

1. **Seeds.** The twin `floor-no-map-three-knobs-lemur-new`, 1,074 cells, taught with 30 seeds (his number to set; 5
   exist).
   - The set is the first 25 by id; one bar every twin clears; a twin that misses is replaced by the next
     ([his corrections](#his-corrections-of-the-check-in-2026-12-23)). No judge. In small: the first 4.
2. **Views.** Every trial has two:
   - **The whole photograph,** with its recorded neural activity.
   - **One zoomed view,** with its neural activity simulated by the twin, all seeds' predictions together.
   - **The zoom needs no resampling** (his): a crop of k x 36 by k x 64 of the screen's 144 x 256, with k x k means,
     so m = 1, 4/3, 2 or 4. A magnification is drawn by 1/f and the nearest of the four is taken: about 10%, 25%, 40%
     and 25%.
   - **Drawn nearest the top, the view is the normal one:** the whole photograph and its recorded activity (his).
   - Its place lies on the twin's pixels (every 4 of the screen), so it lines up with the whole's pixels and with the
     5 times picture's. His resolution check (test 6b) needs that.
   - Laid out by the R3 sequence; nothing is drawn by chance.
3. **Metamers.** Every kept seed's twin makes its metamer of every view by his simplest technique: from blank grey, no
   smoothing, 1,000 steps (`cobos_batch`). It runs on the quick path, 64 at once, held to the plain path first by the
   same step and the same final error ([what the check found](#what-the-first-runs-found-2026-12-23)). One view at a
   time: the whole first, since stage 1 learns from it alone.
4. **The reinvoke (his word).** Every metamer is read back by the other kept seeds' twins at the trial's moment, and its
   error from the view's neural activity is measured by the error the metamers are made with. It selects the seeds and
   picks the view's best for the `best` arm; by default it chooses nothing in training (his: *"Ranking? I think we do
   away with that"*).
5. **The network.** Its input is 25 metamers, each null-upsampled 5 times (every pixel a 5 x 5 block, nothing blended),
   in a fresh random order each example (his shuffle). Its output is one 180 x 320 picture in one pass: as many pixels
   out as in.
6. **The loss.** Two parts, equal at the first step:
   - **Toward the target, held by its means:**
     - The target is his mosaic of the 25 inputs: each place one input's own value, each input 1/25 of the places,
       dealt anew each example. No target is chosen and no seed is left out.
     - Each of its 36 x 64 pixels is compared with the mean of the picture's 5 x 5 pixels over it, moved -2 to 2 pixels
       every way (his half pixel), as firmly as that value lies from blank (his freedom).
     - The other 24 numbers of every block are left free.
     - The error is squared at first and turns toward the most probable value (Noise2Noise's annealed L0).
   - **The twin's part:** the picture is unwoven into its 25 small pictures, one for each place in a block. Each is read
     by a different input seed's twin at the trial's moment and compared with the view's neural activity. So the
     twin's part decides exactly the numbers the hold leaves free.
7. **Two stages, one schedule** (his: *"decide that the train is all real data and you fine tune the other scales"*;
   *"Where the network left off seems like the self-evident one?"*):
   - **Stage 1, the training:** from nothing, the whole photograph alone, recorded activity.
   - **Stage 2, the fine-tuning:** it starts where stage 1 left off: its weights, its rate, Adam's memory and the
     anneal. Half of every batch is whole and the rest zoomed. The frozen stage-1 network is beside it, and every whole
     picture is held near what stage 1 made (the anchor).
   - **One schedule over both stages:** the rate is halved 10 times over twice stage 1's steps.
     - It falls from 5 x 10^-4 to 3.1 x 10^-5 in stage 1, and from 1.6 x 10^-5 to about 10^-6 in stage 2.
     - Halved 10 times within stage 1 alone, stage 1 would end at 1/512 of its start, and stage 2, starting there,
       would barely move.
     - The anneal is shared the same way: stage 1 ends at absolute error (the median), and stage 2 goes on to the most
       probable value. Fine-tuning never restarts at squared error, which would pull the pictures back toward smooth.
8. **Looked at by eye.** The rubric:
   - At 0, 5, 10, 25, 50 and 100% of each stage, the pictures of the test set are saved (24 photographs, mountain and
     lemur first; three trials of each at the end, the sixth trial before).
   - Each is saved again with its inputs moved one pixel; what stays on the pixels' grid is the network's own mark.
   - At these checks every kept seed goes in, as in training.
9. **Read afterwards by the set:** every twin reads every small picture (his: *"You have the set that determines how
   good of a metamer something is"*).
10. **Kept out of training:** every trial of the test set's 24 photographs, every 20th trial, and the lemur's ten trials.

## Architecture

The network is Guth, Kadkhodaie & Simoncelli 2025's UNet as the painter has it: 3 scales, 3 layers a block, taught
from nothing (his: Guth's network, *"everything stays in the experiment"*). Two wirings:

- **The set** (Aittala & Durand 2018):
  - One copy of the UNet per seed, all with the same weights.
  - After every block, each copy is told the strongest of every feature across the copies, through a 1 x 1 layer that
    starts at zero.
  - The copies are joined by the strongest of every feature before the last block, which runs once.
  - No order of the seeds can change its picture.
- **The stack:** the 25 seeds are the input layers of one UNet. It is the arm he has seen texture from, and the only
  one an order can change: the shuffle by default, `fixed` and `ranked` as tests.

Cost, estimated from Sprint 33's rate and not yet measured, 10,000 steps:

| run | time |
|---|---|
| small stack | about 13 minutes |
| small set | about 45 minutes |
| whole stack | about 80 minutes |
| whole set | about 28 hours a stage |

## What is good

- The network never sees the photograph. Its target is a metamer, and the twins judge (right is what the twin says).
- No target is chosen, and no picture is ever averaged. A target drawn anew teaches what the seeds share, ending at the
  most probable value; the join takes the strongest feature.
- **The target holds only what it proves** (2,304 numbers). The twin's part decides the rest, one small picture for
  each place in a block.
- **As many pixels out as in:** 25 x 36 x 64 = 180 x 320.
- Real neural activity first, then the zoom, interleaved with the whole, without resampling. One schedule, so the
  fine-tuning starts where the training left off.
- Checks are built in: the rubric, the moved inputs, the judge, and his check that every seed is the best sometimes.

## Concerns (mine)

1. **Nothing has run.** Each part is published; the combination is new.
2. **What the twin does not constrain, the network decides.** Inside the blocks the hold is silent. Where the twin
   reads weakly (the edges of the field), the network's own habit fills in. The rubric's moved inputs and the arm
   without the twin show it.
3. **The output is finer than the screen.** 180 rows against the screen's 144, and the zoom stops at the screen's own
   pixel. The finest detail comes from the network's one rule, never from a training view.
4. **Simulated neural activity is the twin's mean answer,** without the trial-to-trial variability that recorded
   activity has. Whether that changes the metamers' texture is test 1. *(Not a concern about the photograph: see
   [what is internal](#what-is-internal-his-ruling-2026-12-22-night).)*
5. **Seed selection can be biased.** A seed whose own twin is the harshest reader is never read by it. His check
   watches; ranks within each reader would remove it.
6. **The pixel anchor resists new texture.** The anchor through the twin is proposed [below](#freedom-in-the-model).
7. **Stage 1 ends at the median, not the most probable value,** because the anneal is shared with stage 2. The
   stage-1 pictures are therefore a little nearer the seeds' middle than a stage 1 annealed alone.

## His questions of 2026-12-22, night, and my answers

**Should metamers stop at the best reinvoke, not at 1,000 steps?**
- I do not know how the other twins' reading of a metamer moves over its 1,000 steps. Its own twin's error keeps
  falling; the others' might flatten, or turn up as the metamer takes on its own twin's quirks.
- **It is cheap to find out:** save each metamer at a few steps (100, 200, 400, 700, 1,000) and have the other twins
  read them.
- If the others read it best before 1,000, stop there: where the twins that did not make it read it best. The judge
  stays out of both stopping and choosing.
- Until the curve is seen, 1,000 steps stays: his simplest technique.

**Is the reinvoke right? How should a metamer be ranked?**
- Yes in kind: by how well twins that did not make it read it as the trial's recorded neural activity, by the error the
  metamers are made with (Feather et al. 2023 judge a model's metamers by other models).
- One fix: rank within each reader first, then combine. That removes each reader's harshness and its own misfit to the
  recording. Computed (`best_by_rank`); it steers nothing.
- No calibration is needed for ranking: under the twin's law the error is its distinction, squared and uncalibrated, so
  the order is the same.

**Isn't one stage fine-tuning?** Yes: stage 1 is the training, stage 2 the fine-tuning. It now starts where stage 1 left
off (his).

**Is the simulated zoom using the photograph?** No. I had it wrong: [what is internal](#what-is-internal-his-ruling-2026-12-22-night).

**What does it mean to leave the numbers inside a block free?** (His: *"I was thinking that was what the null does.
What does it mean to leave them free? I didn't know that was an option. Is that part of the network that values need
to be specified?"*)
- The network always makes all 57,600 numbers. "Free" means only that the target's part of the loss does not look at
  them. Nothing has to be specified.
- **The null upsample** is one picture with the target's means: the one with nothing inside the blocks. As the target,
  it demanded exactly that picture. Held by its means, the target accepts every picture with the same means.
- Inside a block, what decides is the twin's part, whose 25 small pictures are the 25 places of every block, and the
  network's own habits where the twin is silent.

**His random weave as the target** (*"Take the 25 and associate them randomly. That will create a crazy upsample ... Is
that a form of noise? ... How does this rank as an idea?"*):
- **It is noise.** At every pixel the target is one of the 25 seeds' values at random. The noise's spread at a place is
  how much the seeds disagree there.
- **Noise2Noise** (Lehtinen et al. 2018): a target with random corruption teaches the network the target's expected
  value (squared error the mean, absolute error the median, the annealed L0 the most probable value). So the weave's
  randomness would be averaged away, not turned into texture.
- **It also pins more than the hold.** Every place in a block has the same 25 candidates, so the expected weave is flat
  within each block: it pulls all 25 numbers toward one value, blocks again.
- **Per block or one dealing for the whole picture:** the same for a loss that compares pixel by pixel. Each pixel's
  target is a random one of the 25 either way.
- **As the upsample of the inputs:** one dealing for the whole picture is the shuffle laid out in space, the same
  information as the shuffled stack (the sub-pixel layer of Shi et al. 2016, run backwards). Dealt anew in every block,
  it scatters each seed's metamer into lone pixels, and the network can no longer follow one seed's edges.
- **How it ranks:** as a target, below the hold. As a picture to look at, it is the honest map of where seeds disagree
  (his: *"Weaving would show which pixels naturally disagree"*).
- **His insight is the default now:** no choice of target. Drawing the target at random teaches what the seeds share,
  the same as the weave, while the hold leaves the 24 free.
- **Changed from before:** I had preferred the best target, because a drawn one teaches the mean early. The anneal ends
  at the most probable value, and he asked for no choice, so drawn comes first and best is the arm.
- The weave is an arm (`weave`), to be seen.

**Fixed or random seeds with the weave** (*"If they truly represent different kinds of features, maybe its good to knwo
where they are"*):
- With the weave as the target, a fixed dealing is only a rearrangement of the inputs. The network would learn to copy
  them into place: the woven square he found too pixelated.
- So fixed against random belongs to the inputs' order. Under `fixed`, each seed sits in its own place, and removing one
  seed at a time shows where in the picture its features go.

**Stage 2's starting rate:** his choice, *"where the network left off"*, made possible by one schedule over both stages
(feature 7).

**One target with everything free, or random pixels from different seeds with everything free?** (His: *"Okay so do we do
1 target everything free? Or to we do random pixels from different images everything free??"*)
- **One target, everything free.** That is the default in the code.
- **The full weave cannot be held by its means.** The mean of a woven block is the average of the 25 seeds there: no
  randomness is left, and it holds the picture to the seeds' average, which is never wanted. The weave stays random only
  pixel by pixel, which leaves nothing free.
- **A random seed for every target pixel, held by its mean, teaches the same as one drawn seed:** every place's target is
  a random seed's value there either way. It only steadies the gradients. But if the draws come from the 25 inputs, the
  target part becomes the most probable of the inputs' own values at each place: nothing unseen to predict.
- **One seed kept out of the inputs** is Noise2Noise proper: the network must predict a seed it cannot see (his: *"I need
  it to generalize"*).

**The same trial over and over?** (His: *"Of if we do the random one, I would use the same trial over and over if you need
lots of steps. Not sure what ioptimal training should be here"*)
- **It already happens across steps.** 10,000 steps of 32 are 320,000 examples over a few thousand trials, so every trial
  comes back dozens of times. Each time it brings a fresh target, a fresh order and a fresh half-pixel move, and over
  training each trial meets most of its 26 targets.
- **Repeating a trial within one batch,** with several draws, would only steady the gradient, at the cost of fewer
  different trials a step.
- If the trace's checks are too noisy, that is the step to take.

**Where do fine-tuning rates start, and is there a principled discount for synthetic data?** (His: *"Where do fine tuning
rates start. You can give it a synthetic discount, but I don't know a principles way to do that"*)
- **Common practice, named from memory:** about a tenth of the first training's rate, or where it ended. Ours starts
  stage 2 at 1.6 x 10^-5, a thirty-second of stage 1's first rate: where stage 1 left off, near the usual tenth
  (5 x 10^-5).
- **A discount:** I know no principled number either. The principled form is a constraint rather than a weight: the
  synthetic views may teach as much as they like, **so long as the real never gets worse.** That is the twin's reading of
  the whole pictures on the watched trials (already in the trace), held within its own check-to-check spread of stage 1's.
  The checkpoint is kept where that holds.

**Heuristics for fine-tuning that keep the first result and add texture or color** (his: *"What are heuristics for fine
tuning where you don't want to lose the intiial result but want to... text it or color it etc..."*). Named from memory,
to be read before any goes in:
1. **A low rate, or the schedule continued:** in the code.
2. **Replay the original data:** in the code (half of every batch whole).
3. **Hold the new outputs near the old** (Learning without Forgetting, Li & Hoiem 2016; DreamBooth's prior
   preservation, Ruiz et al. 2023): in the code, in pixels. Through the twin it is the content loss of style transfer
   (Gatys et al. 2016 kept content by a network's features and added texture by their statistics).
4. **Hold each weight by how much the first result depends on it** (Elastic Weight Consolidation, Kirkpatrick et al.
   2017): principled, a Bayesian prior from the first training, but it needs that dependence measured for our loss.
5. **Freeze the coarse scales, tune only the finest** (partial fine-tuning, Yosinski et al. 2014, by layers). Guth's UNet
   is built by scales, and what the zoom teaches is finer detail. Frozen coarse scales cannot change the picture's
   layout; only its texture can move.
6. **Small updates** (LoRA, Hu et al. 2021; *"LoRA learns less and forgets less"*, Biderman et al. 2024).
7. **A dial after training** (WiSE-FT, Wortsman et al. 2022): the weights between stage 1 and stage 2 mixed at 0, a
   quarter, a half, three quarters and all. **His eyes choose how much texture.** It mixes the network's weights, never
   its pictures.
8. **Keep the best checkpoint** by the real check above.

**How I feel about them:** keep 1 to 3, with the anchor through the twin. Of the rest:
- **5 fits his aim best:** the layout is the first result, and the texture is what is added.
- **7 gives his eyes the last word.**
- **8 makes "don't lose the initial result" a number,** in place of a discount.
- 4 and 6 I would leave for now.

## His questions of 2026-12-22, late night, and my answers

His: *"the random pixel means it only sees 1/25th of each image. Assign those so its exactly 1/25 of each, in the right
position, with uniform distribution of a location being chosen per seed. THis is a very strong result> Self-evident. No
need to choose a canoncial even. I worry that it is harder to generalize but itsn't it more free? We find denoising
happens by accident. Might the lemur happen by accident in thic case? Or do we just want the best one? ... It's hard.
Test both but my gut says 'best one' is best as long as it's unbiased"*; *"Do a last bit of research on these different
choices to see if figures from papers can weigh in"*; *"remember tha twe want natural, so 1/f with the low frequencies
driven by the real data and you can make that bin big"*; *"I really like the idea of a texture dial. But how do we know
what the right one is? I like that dial a lot. Please explain it"*; *"8 is good, I agree"*; *"Okay so where are we. Keep
writing up the plan. What seems random that might need to be pegged so something (like 1/f or best, or something
else)"*.

The papers' own figures are cut, one a file, by
[precedents_targets_and_dial.py](../../../src/analyses/the-remembered-impression/precedents_targets_and_dial.py) into
[pages/precedents/](../../../src/analyses/the-remembered-impression/pages/precedents/), with their captions word for word in `precedents.json`.

### His mosaic: now the `mosaic` arm

- **In the code:** no target seed. Each of the target's 2,304 pixels is one input's own value at that place. Every input
  holds an equal share (92 or 93 places), and the places are dealt anew each example. It is held by its 5 x 5 means, as
  the drawn target is. The weakest kept seed is left out, so the 25 best go in. Checked on made-up numbers: 92 or 93
  places each, every place its own input's value.
- **What it teaches (Noise2Noise):** each block's mean goes to what the 25 inputs share at that place: their mean while
  the loss is squared, their median halfway, their most probable value at the end. There is nothing unseen to predict.
- **The three targets teach nearly the same thing at the twin's scale:**
  - *drawn:* the same consensus, of a seed it cannot see (the median of 24 seen is about the median of the 25th);
  - *mosaic:* the consensus of the 25 it sees;
  - *best:* the best seed, as far as the others can predict it. The only one with a direction: toward whatever makes a
    seed best.
- **Inside the blocks, all three leave 24 of 25 numbers free** for the twin's part to decide. The texture he wants comes
  from the same place under all three.
- **"Harder to generalize?"** No, easier: the consensus of what it sees is one rule for every trial. Drawn is the harder
  one, since it predicts a seed it never sees. **"More free?"** The same freedom inside the blocks, and the mosaic
  chooses nothing, so it is the most self-evident.
- **"Might the lemur happen by accident?"** I expect it most under the mosaic. A consensus across seeds keeps what all
  the twins agree the trial holds and drops what each seed makes up. That is how denoising happened by accident, and it
  is the report's subtitle. **Withdrawn, his correction:** I wrote that what each seed makes up is the artifacts he
  wants. It is not; see [uncertainty and pattern in duality](#uncertainty-and-pattern-in-duality-his-ruling-2026-12-22-late-night).
- **Papers' figures:**
  - [12a, Noise2Noise, Figure 3](../../../src/analyses/the-remembered-impression/pages/precedents/12a-lehtinen-2018-figure-3.png): a random corruption at every pixel of the targets.
    Squared error learns the mean (the text's colour shows through); absolute error learns the median (clean). Our
    anneal passes the median and ends at the most probable value ([6d, Figure 4](../../../src/analyses/the-remembered-impression/pages/precedents/6d-lehtinen-2018-figure-4.png)).
  - [12b, Neighbor2Neighbor, Figure 2](../../../src/analyses/the-remembered-impression/pages/precedents/12b-huang-2021-figure-2.png): input and target both made by choosing pixels at
    random in every 2 x 2 cell of one picture. It is a published random weave used as a target, and it trains a
    denoiser. It differs from ours: its pixels are neighbours in one picture, his are 25 seeds at one place.

### The best, "as long as it's unbiased": `choose` now checks it

Three ways the best could be biased:
1. **One seed always best:** his check, already recorded.
2. **The readers' taste, not the trial:** a choice by one measure can raise that measure while the truth falls.
   - [12c, Gao, Schulman & Hilton, Figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/12c-gao-2023-figure-1.png): the best of n by a learned reward. The
     reward chosen by keeps rising; the true reward rises, then falls, sooner for weaker rewards.
   - **The check, now in `choose`:** the readers' best is read again by readers who did not choose it: the judge, and
     each half of the readers by the other. It records the best's mean place among the kept, beside chance, and its
     share in first place, beside 1 / kept. Unbiased: it stays near the top for readers who did not pick it.
3. **Cherry-picking narrows:**
   - [12d](../../../src/analyses/the-remembered-impression/pages/precedents/12d-alemohammad-2024-figure-26.png) and [12e, Alemohammad et al., Figures 26 and 27](../../../src/analyses/the-remembered-impression/pages/precedents/12e-alemohammad-2024-figure-27.png):
     generators retrained on their own outputs, generation after generation. Without a bias the digits drift and merge;
     with a bias toward quality each class collapses onto one image.
   - We train once, not in a loop. The mild form to watch, by eye: pictures of different photographs in one seed's
     style.

**Test both, his:** `mosaic` and `best`, each one change from `drawn` (test 3). Drawn sits between them: it differs from
the mosaic only by the unseen seed, and from best only by which seed.

### 1/f, the low frequencies from the real data, and a big bin

**My reading:** the recorded activity proves the picture at the twin's resolution, 36 x 64: its low frequencies. The
zoom adds only what is finer. Under 1/f most of a natural picture's contrast is in those low frequencies, so the real
data driving them keeps the picture natural.

The bin is in two places:
1. **The share of real views in stage 2 is already big:** half of every batch is whole, on its recorded activity, plus
   the draw's own m = 1, so 55% in all. **And it is not a free number:** it is 1/f drawn over zooming out as far as zooming
   in (m from 1/4 to 4), and since the mouse sees no more than the screen, every zoom out is the whole. So `REAL_SHARE`
   = 1/2 is settled by his 1/f.
2. **Guard 5, the scales:** the UNet works at four sizes: 184 x 320 (the picture's 180 rows padded), 92 x 160,
   46 x 80 and, in its middle, 23 x 40. The twin's 36 x 64 lies between the two coarsest.
   - **The real data's bin:** the two coarsest sizes, 46 x 80 and 23 x 40 (every block that works there, and its join
     layers), frozen in stage 2. The two finest, 92 x 160 and 184 x 320, are tuned.
   - **"Make it big":** if the real check (8) asks for it, 92 x 160 is frozen too.
   - **Papers' figures:**
     - [5f, Kadkhodaie et al. 2023, Figure 5](../../../src/analyses/the-remembered-impression/pages/precedents/5f-kadkhodaie-2023-figure-5.png): the fine scales generated over a
       real 40 x 40 low-pass picture;
     - [14a](../../../src/analyses/the-remembered-impression/pages/precedents/14a-pinkney-2020-figure-1.png) and [14b, Pinkney & Adler, Figures 1 and 2](../../../src/analyses/the-remembered-impression/pages/precedents/14b-pinkney-2020-figure-2.png):
       the low-resolution blocks from the base model and the high-resolution from the tuned one give one model's
       structure with the other's rendering;
     - [14c, StyleGAN, Figure 3](../../../src/analyses/the-remembered-impression/pages/precedents/14c-karras-2019-figure-3.png): the coarse styles carry pose and shape, the fine
       ones colour and microstructure.
   - **A published caution:** tuning only the normalization layers changed colour but could not carry a fire texture
     (DNI's Figure 9; not cut). Freezing too much can stop texture being learned. So the bin is set by the twin's resolution and widened only if the real check asks.

### The texture dial (7), explained

**What it is.** After stage 2 there are two sets of the same network's weights: stage 1's (real data only) and stage
2's (tuned with the zoom). For a setting α, every weight is put α of the way from stage 1's value to stage 2's:

```
weights(α) = (1 - α) x stage 1 + α x stage 2
```

Each α is one whole network. It makes its own picture from the same 25 inputs. **No picture is blended.**

**Why it works:** stage 2 began at stage 1 and moved a little, so the straight path between them stays good. Two
networks trained apart cannot be mixed this way: DNI's Figure 2 shows filters after fine-tuning still correlated with
their parents, two runs from scratch not (Wang et al. 2019; not cut).

**What it looks like:**
- [13a, ESRGAN, Figure 10](../../../src/analyses/the-remembered-impression/pages/precedents/13a-wang-2018-figure-10.png): mixing the weights, the texture grows steadily from α = 0
  (smooth) to 1 (texture). Mixing the pictures only lays the artifacts over at part strength.
- [13b, DNI, Figure 5](../../../src/analyses/the-remembered-impression/pages/precedents/13b-wang-2019-figure-5.png): *"the pixel interpolation strategy fails to separate the artifacts
  and textures"*. The same reason we never average pictures.

**How do we know the right one?** Three answers:
1. **There is no one right one.** [13c, DNI, Figure 6](../../../src/analyses/the-remembered-impression/pages/precedents/13c-wang-2019-figure-6.png): grass wants weaker denoising to
   keep its texture, the sky stronger. Their best (red frames) is chosen per picture, by eye.
2. **WiSE-FT's default:** halfway, when nothing else is known. The best setting was only 0 to 0.4 points better than
   halfway (their appendix B). [13d, WiSE-FT, Figure 6](../../../src/analyses/the-remembered-impression/pages/precedents/13d-wortsman-2022-figure-6.png): some α beats both ends.
3. **Mine, by his principle "Freedom until constraint is proved":** the most texture the real data allows. That is the
   largest α whose real check (8) holds: the twin's reading of the whole pictures on the watched trials no worse than
   stage 1's, within its check-to-check spread. No free number.

**My recommendation:**
- compute that largest α;
- show the seven test photographs at α = 0, 1/4, 1/2, 3/4 and 1, with it marked;
- his eyes choose, at or below it.

One α for all photographs, or one each, is his to decide. With guard 5 the dial turns only the fine scales, so at every
α the layout is stage 1's.

### Guard 8, agreed (his: *"8 is good, I agree"*)

Stage 2 keeps the last checkpoint at which the whole pictures' real check is within stage 1's spread. The dial then
runs between stage 1 and that checkpoint. Not yet in the code.

### What is random, and what it can be pegged to

| choice | now | peg |
|---|---|---|
| the target | drawn each example | his two: the `mosaic` (no choice) or the `best` (the reinvoke); test both |
| the zoom's magnification and place | the R3 sequence, by 1/f | already pegged: nothing by chance |
| whole or zoomed, in stage 2 | a coin each example, 1/2 | 1/f (above), and exactly half of every batch |
| the trials in a batch | drawn with replacement | every taught trial once a pass, in a fresh order each pass |
| the half-pixel move | one of 25 at random | each trial meets all 25 moves once every 25 visits |
| the mosaic's places | dealt anew each example | each place meets every input once every 25 visits of its trial |
| which twin reads which small picture | a fresh pairing each step | already balanced inside an example |
| the inputs' order | the shuffle (his) | stays: the set cannot see order; the stack tests it |
| the network's first weights | one fixed seed | stays: one network |
| `ANCHOR` = 1 | engineering | replaced by guard 8, or the anchor through the twin |
| the dial | none yet | the largest α the real check allows |

**The general peg, from his mosaic: random but balanced.** Every option comes exactly as often as every other, in a
fresh random arrangement. The expected answer is the draw's, with less noise (stratified sampling). None of these pegs
is coded; they are his to decide.

## Freedom in the model

His: *"We have freedom as the default. Is there a freedome based option? Are we putting freedom in the model as needed?"*
The principle, his: *"Freedom until constraint is proved"*.

**Where freedom is, now in the code:**
- **the inputs' order:** the shuffle (his);
- **the target:** none chosen; one drawn at random each example, or his mosaic, no target seed at all;
- **the target's pixels:** held only by their 5 x 5 means, 24 of every 25 numbers free;
- **the join:** the strongest of every feature, never an average;
- **the loss:** ending at the most probable value;
- **the twin's part:** any texture that reads the same is equally right;
- **the target's place:** moved by up to half a pixel.

**Proposed, not in the code: the anchor through the twin.** Today it is ANCHOR times the squared difference of the
pixels between the tuned network's whole pictures and stage 1's. Every pixel is held, texture the twin cannot see
included.

- **Through the twin:** unweave both pictures into their 25 small pictures and have the input seeds' twins read both, at
  the trial's moment. Stage 1's are read without gradients. The anchor is the reinvoke's own error between the two
  readings:

  ```
  anchor = mean over cells of ((twin(tuned) - twin(stage 1)) / cell spread)^2
  ```

- Texture the twin cannot tell apart costs nothing; a change in what the twin reads costs.
- **With freedom:** no cost up to the spread between two kept seeds' metamers of the same view; only the excess costs.

## Predictions, written first

### With his mosaic and freedom, the default (2026-12-23, anchored)

Written before the first pictures. The expected first, then what would be a finding.

- **From afar** (each tile's average): what the 25 inputs share where they pushed. Expected by construction.
- **Inside the tiles: the open question.** The hold is silent there. Two ways it can come out:
  - *flat:* the network's habit, since its inputs are flat blocks. That is the denoised picture, and a failure by his
    word.
  - *patterned:* where the twins disagree, what they share is washed out and drives the cells too weakly. The twins'
    reading is then unsatisfied, and the only way to add drive while a tile's average is held is pattern inside the
    tile. This is his duality arriving by itself.
  - **I expect flat with the twins' say at 0, some pattern at 1, more at 4.** If the say changes nothing, the twins'
    reading is not what fills the tiles and the design needs another source of pattern.
- **Where the twins agree:** plain, at any setting.
- **The mosaic against the set hold:** the set hold patterned wherever the twins disagree, by construction; the mosaic
  cleaner. If the mosaic at say 1 already draws the disagreement, the set hold is not needed.
- **Freedom:** at 0 the backdrop is held at blank and stays plain. At 1 it is free; no twin pushed there, so I expect
  it near blank unless the network carries pattern over from beside it. At 2 the faint parts let go too.
- **The two knobs:** freedom sets the extent of texture, the twins' say its strength.
- **The risk:** one arrangement everywhere, a fixed dither. That would be the network's own mark. The rubric's moved
  inputs tell.
- **The five twins are not the best equally often** (Sprint 33's counts were uneven).

### The mosaic against the best by the reinvoke (his test, 2026-12-23)

His: of the mosaic, *"please test this against the against the best by reinvoke"*. Earlier: *"Test both but my gut says
'best one' is best as long as it's unbiased"*. One switch apart: the same four twins in, the same network, the same
hold by tile averages; the target is the mosaic of all the inputs, or the one input the other twins read as nearest
the trial's neural activity. The network is not told which input that is.

Written before the run:

- **From afar the two are alike.** The network cannot be told which input is the best, so the best's tile averages
  can only be held toward what the best usually is: near what the inputs share.
- **Where one twin is reliably the best and its metamer can be told from the others,** the best's picture follows that
  twin more closely: more of one twin's contrast and pattern, less of a mixture.
- **By the set** (the four twins; the judge is gone at his word): the best's small pictures are read no worse than the
  mosaic's. With twins that differ only by their random start I expect the difference to be small.
- **His condition, unbiased:** `choose` reads each best again by twins that did not choose it. Expected: nearer the
  front than chance, not always first.
- **A finding would be:** the two plainly different by eye; or the set reading one clearly nearer.
- **Known before the run (2026-12-23):** the best is twin 0's metamer on 55% of trials, so it is not unbiased as it
  stands. Expected from that: the best's picture leans to twin 0's.

### The set hold and his weave against the mosaic, on the zoomed sheets (2026-12-23)

Written before either runs. One switch apart from the default: the same four twins in, the same network, stage 1
alone (the whole view); the pictures of both views made after. The place to look is the zoomed sheets, where each
twin's own pattern can be seen beside the picture.

- **The set hold (mine).** In the airship's sky twin 2's diamond lattice shows in the picture, and in the man's eye
  twin 1's bars: each at full strength in one pixel of every tile where that twin drew. Inside the tiles much more
  is drawn than under the mosaic. Over the guitar strings' plain part and the metal plate the picture is textured
  inside its tiles, as strongly as the four twins differ there; the arrangement inside a tile is the network's and
  the twins' reading's, so it need not be any one twin's pattern. From afar the picture is like the mosaic's. The set's reading of the small
  pictures: a little worse than the mosaic's 0.737, since the hold asks for values the twins' reading alone would
  not choose. If the lone twin's pattern does not show, the hold is not doing what I say it does and I look for
  why.
- **His weave.** Every pixel is held to one twin's value, dealt anew each example. I expect each pixel to go to the
  middle of the four, as under the mosaic, but now pixel by pixel: the least drawn inside the tiles of the three,
  and no lone twin's pattern. This is what Noise2Noise predicts of a target dealt at random.
- **Either way** the comparison is read against the repeat of the default: how far two trainings of the same thing
  differ.

### With the set hold and freedom (2026-12-23, when I had it as the default)

Written before anything runs; the expected first, then what would be a finding.
- **From afar** (each block's mean) the picture is the seeds' simple average where they pushed, as under drawn and the
  mosaic. Expected by construction, not a finding.
- **Up close, where seeds disagree:** fine pattern of 1 to 5 pixels, its contrast about the seeds' spread there. **No
  hard 5 x 5 blocks,** because the moves ask every 5 x 5 window to hold its nearest place's handful. Fine contrast where
  seeds disagree: set hold > drawn and mosaic (alike) > weave (flat).
- **The pattern's shape comes from the twin's part.** Each small picture must satisfy whichever twin reads it, so I
  expect lines and edges continuing across blocks rather than speckle.
- **Where seeds agree:** plain, alike under every arm.
- **Where one or a few twins pushed and the rest stayed blank: the first place freedom shows.** Their values stand at
  full strength (an outline, an object's place), and the free pixels around them are filled from their neighbours. A
  specialist's contrast: set hold > set hold `no-freedom` > drawn and mosaic.
- **The backdrop, where every seed stayed blank: plain grey, against his hope of clouds.** Freedom alone gives room, not
  pattern ([above](#is-freedom-enough-and-was-radial-for-texture-2026-12-23)). Any faint marks there are the network's own
  (its steps of 2, 4, 8): the moved-one-pixel rubric tells.
- **The risk: one arrangement everywhere,** a fixed dither (darkest top left, say). That would be the network's mark,
  not the twins'. His test of every picture decides it: the pattern must change where the twins' disagreement changes.
- **In training:** the handful is reached quickly (nothing random to average, so the anneal does little), and the
  twin's part does the rest.

### Before 2026-12-23 (the drawn target the default)

- **In training:** smooth at first, while the loss is still squared error. Then texture of 1 to 5 pixels inside the
  blocks, from the twin's part, following the photograph's edges and differing by trial. With the hold, no blocks to
  fade.
- **The twin's share of the loss matters more than the wiring** (texture in enlargers came from a second loss in a
  network's features: Ledig et al. 2017; Johnson et al. 2016; named from memory).
- **The weave arm comes out as blocks of what the seeds share,** smoother inside the blocks than the hold (Noise2Noise).
- **The best arm is sharper at the twin's scale than drawn or the mosaic,** one seed's picture rather than what the
  seeds share.
- **The mosaic and drawn come out nearly alike,** the mosaic a little more what the seeds share. If the photograph
  appears by accident, it appears there first.
- **The dial's largest allowed α is below 1:** the zoom moves the whole pictures a little, and the real check stops
  it short of all of stage 2.
- **Ranked, the stack leans on the first few ranks;** shuffled, on none in particular; fixed, on the seeds it learns to
  trust.
- **Seeds will not win equally often.** In Sprint 33 the nearest-to-average counts were 2,152 / 449 / 896 / 1,344 /
  1,014 of 5,855.
- **Less salient parts stay plainer,** against his hope, because metamers from blank leave unread parts grey. The zoom
  gives every part its turn and may change that.
- **In stage 2,** the whole pictures barely move, and zoomed views show the same kind of texture.
- **The judge** reads the small pictures a little worse than the seeds' own metamers.

## The tests, and what each settles

| # | test | settles |
|---|---|---|
| 0 | smoke: one step of every part | memory and time; the quick path against the plain |
| 1 | `simulated_noise_check.py` | whether simulated neural activity gives metamers less texture than recorded; sets `RESIDUAL` |
| 1b | metamers saved at several steps, read by the other twins | whether to stop at the best reinvoke |
| 2 | `choose small` and its pages | the seeds kept; every seed best sometimes; two halves of the readers agree; the best unbiased (read again by readers who did not choose it) |
| 3 | `train small`, one change at a time from the default (set wiring, shuffle, his mosaic, freedom 1, the twins' say 1): `twins=0` and `twins=4`; `freedom=0` and `freedom=2`; `set-hold`; `best`; `weave`; the stack; the stack `fixed`; the stack `ranked` | whether the twins' reading fills the free numbers with pattern; whether the say turns texture and freedom its extent; the mosaic against the set hold; his *"Test both"*: the mosaic against the best |
| 4 | remove one input at a time (his: *"isn't it easier to know what matters for an image?"*): by rank, and under `fixed` by seed | what matters for an image; where each seed's features go |
| 5 | the twins' say and freedom, more values, on the arm 3 favours; then one network told the knob | the knobs' ranges; a knob turned while he looks |
| 6 | `tune`: the anchor on and off; pixels or through the twin | whether fine-tuning keeps the whole and what the zoom adds |
| 6b | his resolution check (*"You can also chekc to see if the resolution is being improved"*): on watched trials zoomed 2 or 4 times, the whole's 5 times picture cut to the zoomed view's part, beside the zoomed view's own 5 times picture made 2 or 4 times smaller by its means (no resampling), after stage 1 and after stage 2 | whether the big picture, looked at closer, agrees with what the network makes of the closer view: resolution gained, by eye and by the difference of the network's own two pictures |
| 6c | the dial: stage 1 to stage 2's kept checkpoint at α = 0, 1/4, 1/2, 3/4, 1; the largest α the real check allows, marked | how much texture, by his eyes, within what the real data allows |
| 7 | 9 seeds in, 3 x 3 out | where the wiring is chosen |
| 8 | the whole: 25 in, 5 x 5 out, one arm | the microscope |

## Open, his to decide

- The anchor through the twin, with the seeds' spread free (recommended), or pixels.
- Seed selection by ranks within each reader (recommended), or by raw errors.
- `REAL_SHARE`: settled by my reading of his 1/f (half whole, 55% in all), unless he reads it otherwise.
- The target to keep, after test 3: the `mosaic` or the `best` (his gut: the best, if unbiased).
- Stopping metamers at the best reinvoke, after test 1b.
- How many seeds are taught (`TRAINED`).
- Fine-tuning's guards: 8 agreed (his). 5, the coarse scales frozen up to the twin's resolution, as I read his "make
  that bin big". 7, the dial, its setting chosen as above. None in the code yet.
- The pegs: random but balanced, [the table](#what-is-random-and-what-it-can-be-pegged-to).
- One dial setting for all photographs, or one each.
- From his duality: seeds judged by their own prediction of held-out recorded activity (proposed). The set hold is an
  arm; his mosaic is the default (2026-12-23).
- The knobs: which to keep on the microscope, and whether to build the one network that is told the knob.
- The twins: 20 more taught from other starts now, or pushed apart first (Study 9).
- The backdrop: metamers begun from 1/f noise as an arm, beside the blank start (proposed; changes his recipe). The places every seed left grey: settled by his freedom from blank.
- Freedom in the architecture: the normalized convolution as a test arm (proposed, not coded).
- Radial (b) and the honeycomb: when to put them in the code.
- Stage 2 as it stands changes little (it starts where stage 1 left off, his). Whether the zoomed views should have
  more say is his; I have not changed it.

## Changes

- **2026-12-22, night.** Written. Already in the code that night:
  - the zoom without resampling, the normal view nearest the top (his);
  - the inputs best first by the reinvoke (his), later made the `ranked` arm;
  - his ruling on what is internal, which withdrew my concern that the zoom used the photograph.
- **2026-12-22, night, later.** In the code, by his words:
  - *"Happy with the shuffle. Might be worth a test for fixed seed and ranked by reinvoke?"*: the shuffle is the
    default, with `fixed` and `ranked` as arms;
  - *"of course that's better"*: the target held by its 5 x 5 means;
  - *"more self-evident in that there is no choice of target at all"* and *"Ranking? I think we do away with that"*:
    the target is drawn at random by default, with `best` and his `weave` as arms;
  - *"Where the network left off seems like the self-evident one?"*: one schedule over both stages (rate, Adam's
    memory, anneal).
- **2026-12-22, night, later still.** His questions of one target against random pixels, of fine-tuning's rates and
  heuristics, and of using the same trial over and over, answered above. In the code: the zoomed views' places on the
  twin's pixels, for his resolution check (6b). Its script and the guards 5, 7, 8 are not written.
- **2026-12-22, late night.** His mosaic, his gut for the best "as long as it's unbiased", his 1/f bin, the dial and 8
  agreed, answered [above](#his-questions-of-2026-12-22-late-night-and-my-answers) with the papers' figures. In the
  code: the `mosaic` arm; `choose`'s check that the best is unbiased. `REAL_SHARE` moved out of the open list by his
  1/f.
- **2026-12-22, late night, then.** His ruling, uncertainty and pattern in duality, written as its own section; my
  sentence calling the seeds' inventions the artifacts withdrawn; the choices it makes self-evident proposed. Nothing
  coded.
- **2026-12-23, early.** The set hold drawn on made-up numbers and explained as pictures; my "his mosaic lifted to the
  5 x 5" corrected to his weave with the places free. Five papers' figures cut (`precedents_set_and_free.py`). His
  freedom from blank, a property of the input, worked in. In the code: the `set-hold` arm and `FREE_FROM_BLANK`,
  checked on made-up numbers. Radial answered: not in the code. Nothing run.
- **2026-12-23, later.** His *"What is arbitrary in your choices and what can be reduced"*: the inventory written
  (to cut, to keep, still mine); radial imposed answered. Awaiting his yes; nothing cut, nothing run.
- **2026-12-23, then.** His *"Yes set the hold as freedom"*: the set hold with freedom is the default target, the drawn
  target an arm, `no-freedom` added. Predictions written first. Is freedom enough (not in the backdrop: the 1/f start
  proposed) and was radial for texture (its pooling idea is now in the hold) answered. Nothing run.
- **2026-12-23, his anchors and his go.** *"the result needs to be anchored to the most elegant thing ..."*; *"Go!"*;
  *"You have the box entirely"*. [The design, anchored](#the-design-anchored-2026-12-23): his mosaic the default with
  freedom, every kept seed in, the 26th seed and the drawn target cut, the knobs (`twins`, `freedom`, `texture`). A
  repaired fault: the hold by means had lost a line and could not have run. The three stores moved inside the
  repository on the box. **First runs:** the views made; the instrument check found that with no smoothing no path
  makes the same pixels twice, though two makings are the same picture; the hold on the quick path corrected; metamers
  made one view at a time.
- **2026-12-23, his knob on freedom.** *"Put an exponent on it and teh exponent starts at 1"*; *"Are those two knobs?"*
  Yes: freedom the slope, the twins' say the level, of one line. Drawn (`knobs_sketch.py`).
- **2026-12-23, his corrections of the check-in.** The judge out (the set of twins reads); one bar every twin clears,
  while distinct, in place of "25 of 30"; no residual at zoomed views; one worry with its corrections in place of a
  list of weaknesses; the standing test set of 24 photographs, three trials of each.
  [The first real numbers](#the-first-real-numbers-2026-12-23): every one of the first four twins clears my bar; the
  best is not even. [What the target's move asks](#what-the-targets-move-asks-made-up-numbers), drawn.
  [The micro-batch fixed a size](#the-micro-batch-is-part-of-what-is-trained-2026-12-23-engineering); the copies'
  layers made again on the way back when the card runs out.
- **2026-12-23, the first real pictures.** His mosaic, four twins in, 2 x 2 out, on the 24 photographs:
  [what I see against the predictions](#the-first-real-pictures-2026-12-23). Inside the tiles: edges placed finer
  than an input pixel, and a faint lattice that is the network's own mark, which the 2 x 2 size cannot see. Predicted
  for 3 x 3: gone or much fainter. All 30 twins are taught; the layers made again measured (9.0 GB to 2.9 GB).
- **2026-12-23, his test run:** [the mosaic against the best](#his-test-the-mosaic-against-the-best-by-the-reinvoke-2026-12-23-run).
  Alike from afar, plainly different up close; the set reads the mosaic's slightly nearer; the best is learned by
  heart (0.082 on the trials learned from, 0.155 on new ones) and is not unbiased.
- **2026-12-23, the zoom run:** [stage 2, guard 8, the dial, his resolution check](#the-zoom-run-2026-12-23). The
  zoomed views' pictures are of their parts; stage 2 is the same as stage 1 by eye; the whole's picture, cut, agrees
  with the zoomed view on the coarse layout only. A pattern one twin alone draws is not carried into the picture
  under the mosaic (the hold ends at the middle of the four twins); the set hold is the correction, predicted
  [first](#the-set-hold-and-his-weave-against-the-mosaic-on-the-zoomed-sheets-2026-12-23) and moved ahead of 3 x 3
  with his weave. My idea of the resolution check as a hold: withdrawn. The zoomed sheets are a new page
  (`resolution_check_page.py`: each zoomed view large, with the view the twin was shown and its inputs).
