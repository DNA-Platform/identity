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

**2026-12-22, night.** Written, never run. Waiting on the other session to finish on the box (his: *"We are finishing
something up first in the other session"*), then his word to run. Five seeds of the twin exist; 30 are planned.
Decisions open to him are [at the end](#open-his-to-decide).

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
- The line I must draw is the one already in memory: what came through the activity, against what I put there (the
  start, a prior, the network).

## Features, in order

1. **Seeds.** The twin `floor-no-map-three-knobs-lemur-new`, 1,074 cells, taught with 30 seeds (his number to set; 5
   exist). Each seed is tested by how well the other seeds' twins read its metamers as the recorded neural activity. The
   best 26 are kept: 25 go in and 1 is the target. The next best is the judge. The rest are thrown away (his: *"Select
   for good seeds"*).
2. **Views.** Every trial has two:
   - **The whole photograph,** with its recorded neural activity.
   - **One zoomed view,** with its neural activity simulated by the twin, all seeds' predictions together.
   - **The zoom needs no resampling** (his): a crop of k x 36 by k x 64 of the screen's 144 x 256, with k x k means,
     so m = 1, 4/3, 2 or 4. A magnification is drawn by 1/f and the nearest of the four is taken: about 10%, 25%, 40%
     and 25%.
   - **Drawn nearest the top, the view is the normal one:** the whole photograph and its recorded activity (his).
   - Laid out by the R3 sequence; nothing is drawn by chance.
3. **Metamers.** Every kept seed's twin makes its metamer of every view by his simplest technique: from blank grey, no
   smoothing, 1,000 steps (`cobos_batch`). It runs on the quick path, checked against the plain path first.
4. **The reinvoke (his word).** Every metamer is read back by the other kept seeds' twins at the trial's moment. Its
   error from the view's neural activity is measured by the error the metamers are made with. The best of a view is the
   target. The other 25 go in **best first** (his: ordered, the metric never passed in).
5. **The network.** Its input is the 25 metamers, each null-upsampled 5 times (every pixel a 5 x 5 block, nothing
   blended). Its output is one 180 x 320 picture in one pass: as many pixels out as in.
6. **The loss.** Two parts, equal at the first step:
   - **Toward the target:** the best metamer's blocks, moved -2 to 2 pixels every way (his half pixel). The error is
     squared at first and turns toward the most probable value by the end (Noise2Noise's annealed L0).
   - **The twin's part:** the picture is unwoven into its 25 small pictures. Each is read by a different input seed's
     twin at the trial's moment, and compared with the view's neural activity.
7. **Two stages** (his: *"decide that the train is all real data and you fine tune the other scales"*):
   - **Stage 1, the training:** from nothing, the whole photograph alone, recorded activity.
   - **Stage 2, the fine-tuning:** from stage 1, with half of every batch whole and the rest zoomed. The frozen stage-1
     network is beside it, and every whole picture is held near what stage 1 made (the anchor).
8. **Looked at by eye.** The rubric:
   - At 0, 5, 10, 25, 50 and 100% of each stage, the pictures of the seven test photographs are saved, mountain and
     lemur first.
   - Each is saved again with its inputs moved one pixel. What stays on the pixels' grid is the network's own mark.
9. **Judged afterwards** by the judge, a twin kept out of everything (Feather et al. 2023).
10. **Kept out of training:** the seven test photographs, every 20th trial, and the lemur's ten trials.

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
  one that can use an order.

Cost, estimated from Sprint 33's rate and not yet measured, 10,000 steps:

| run | time |
|---|---|
| small stack | about 13 minutes |
| small set | about 45 minutes |
| whole stack | about 80 minutes |
| whole set | about 28 hours a stage |

## What is good

- The network never sees the photograph. Its target is a metamer, and the twins judge (right is what the twin says).
- No picture is ever averaged: one target, the strongest feature as the join, a loss that ends at the most probable
  value.
- **As many pixels out as in:** 25 x 36 x 64 = 180 x 320.
- Real neural activity first, then the zoom, interleaved with the whole, without resampling.
- One measure, the reinvoke, picks the target and orders the inputs. Proposed: it also guards the fine-tuning.
- Checks are built in: the rubric, the moved inputs, the judge, and his check that every seed is the best sometimes.

## Concerns (mine)

1. **Nothing has run.** Each part is published; the combination is new.
2. **The target is blocks.** Every pixel of the picture is held to the target's 5 x 5 blocks. Detail finer than the
   twin's pixel comes only from the twin's part of the loss and the zoom, so the pictures may come out smooth or blocky.
   A fix is proposed [below](#freedom-in-the-model).
3. **Copying.** In order, the second best sits first and is the input nearest the target; the stack may learn to copy
   it. Proposed: random order as the default ([below](#freedom-in-the-model)).
4. **The output is finer than the screen.** 180 rows against the screen's 144, and the zoom stops at the screen's own
   pixel. The finest detail comes from the network's one rule, never from a training view.
5. **Simulated neural activity is the twin's mean answer,** without the trial-to-trial variability that recorded
   activity has. Whether that changes the metamers' texture is test 1. *(This is not a concern about the photograph:
   see [what is internal](#what-is-internal-his-ruling-2026-12-22-night).)*
6. **The choice can be biased.** A seed whose own twin is the harshest reader is never read by it, and wins too often.
   His check watches for this; ranks within each reader would remove it.
7. **The pixel anchor resists new texture.** Proposed: the anchor through the twin ([below](#freedom-in-the-model)).

## His questions of 2026-12-22, night, and my answers

**Should metamers stop at the best reinvoke, not at 1,000 steps?**
- I do not know how the other twins' reading of a metamer moves over its 1,000 steps. Its own twin's error keeps
  falling. The others' might flatten, or turn up as the metamer takes on its own twin's quirks.
- **It is cheap to find out:** save each metamer at a few steps (100, 200, 400, 700, 1,000) and have the other twins
  read them. Reading costs little beside making.
- If the others read it best before 1,000, stopping there is self-evident: stop where the twins that did not make it
  read it best. The readers are then used twice (to stop and to choose), so the judge stays out of both.
- Until the curve is seen, 1,000 steps stays: his simplest technique.

**Is the reinvoke right? How should a metamer be ranked?**
- Yes in kind: a metamer is ranked by how well twins that did not make it read it as the trial's recorded neural
  activity, by the error the metamers are made with. Feather et al. 2023 judge a model's metamers by other models.
- **One fix:** rank within each reader first, then combine the ranks. Readers differ in how harsh they are, and each
  has its own misfit to the recording. Within one reader both are the same for every candidate, so ranks remove them.
  It is computed already (`best_by_rank`) and steers nothing yet.
- **No calibration is needed for ranking.** Under the twin's law (every cell alone, variance 1 in these units) this
  error is the twin's distinction, squared and uncalibrated, so the order is the same. Bits are only for the report.

**Isn't one stage fine-tuning?** Yes:
- Stage 1 is the training, from nothing, on the whole alone.
- Stage 2 is the fine-tuning, from stage 1's weights, the zoom interleaved with the whole.
- One difference from the usual sense: fine-tuning usually starts at a smaller learning rate. Ours starts stage 2 at
  stage 1's rate, and only the anchor keeps it gentle. Starting where stage 1's rate ended is the usual gentler choice;
  his to say.

**Is the simulated zoom using the photograph?** No. I had it wrong: [what is internal](#what-is-internal-his-ruling-2026-12-22-night).

**Copying: ordered, fixed seed, or random? Is there a freedom-based option?** See the next section.

**How does the anchor stop resisting new texture?** See the next section.

## Freedom in the model

His: *"We have freedom as the default. Is there a freedome based option? Are we putting freedom in the model as needed?"*
The principle, his: *"Freedom until constraint is proved"*.

**Where freedom already is:**
- the strongest of every feature as the join, never an average;
- the loss ending at the most probable value;
- the twin's part, where any texture that reads the same is equally right;
- the target moved by up to half a pixel.

**Where it is missing, and the freedom-based option for each (proposed, not in the code):**

1. **The order of the inputs.** Nothing is proved about which place an input sits in, so freedom says a fresh random
   order every example. That is the default the stack had before tonight.
   - Ordered is a constraint, kept only if it proves itself.
   - Fixed seed ties a place to a seed's identity, so the network would learn seeds' quirks, and the target seed's
     place would be empty in turn.
   - Random loses nothing for *"what matters for an image"*: the remove-a-rank test removes the input of each reinvoke
     rank wherever it sits.
   - **Recommended:** random as the default; ordered as the arm that must prove itself (test 4).
2. **The target's pixels.** The target holds 2,304 numbers (36 x 64), but every one of the picture's 57,600 pixels is
   held to its block.
   - **Freedom:** hold only the picture's 5 x 5 means to the target, at the same -2 to 2 moves. The other 24 numbers of
     every block are then free, and only the twin's part decides them.
   - It holds what the target proves and nothing more, and it removes concern 2.
3. **The anchor.** Today it is ANCHOR times the squared difference of the pixels between the tuned network's whole
   pictures and stage 1's, so every pixel is held, texture the twin cannot see included.
   - **Through the twin:** unweave both pictures into their 25 small pictures and have the input seeds' twins read
     both, at the trial's moment. Stage 1's are read without gradients. The anchor is the reinvoke's own error between
     the two readings:

     ```
     anchor = mean over cells of ((twin(tuned) - twin(stage 1)) / cell spread)^2
     ```

   - Texture the twin cannot tell apart costs nothing; a change in what the twin reads costs.
   - **With freedom:** no cost up to the spread between two kept seeds' metamers of the same view, which the twin
     already calls the same view; only the excess costs.

## Predictions, written first

- **In training:**
  - smooth at first, while the loss is still squared error;
  - then the 5-pixel blocks fade;
  - at the end, texture 1 to 5 pixels across that follows the photograph's edges and differs by trial.
- **The twin's share of the loss matters more than the wiring** (texture in enlargers came from a second loss in a
  network's features: Ledig et al. 2017; Johnson et al. 2016; named from memory).
- **Ordered, the stack leans on the first few ranks;** how far back it reaches tells copying from consensus.
- **Seeds will not win equally often.** In Sprint 33 the nearest-to-average counts were 2,152 / 449 / 896 / 1,344 /
  1,014 of 5,855.
- **Less salient parts stay plainer,** against his hope, because metamers from blank leave unread parts grey. The
  zoom gives every part its turn and may change that.
- **In stage 2,** the whole pictures barely move, and zoomed views show the same kind of texture.
- **The judge** reads the small pictures a little worse than the seeds' own metamers.

## The tests, and what each settles

| # | test | settles |
|---|---|---|
| 0 | smoke: one step of every part | memory and time; the quick path against the plain |
| 1 | `simulated_noise_check.py` | whether simulated neural activity gives metamers less texture than recorded; sets `RESIDUAL` |
| 1b | metamers saved at several steps, read by the other twins | whether to stop at the best reinvoke |
| 2 | `choose small` and its pages | whether the best is one his eyes would pick; every seed best sometimes; two halves of the readers agree |
| 3 | `train small`: set, stack in random order, stack in order; with and without the twin; best or drawn target | where texture comes from; whether order helps or copies |
| 4 | remove a rank (his: *"isn't it easier to know what matters for an image?"*) | per image, how much the picture changes without each rank |
| 5 | the twin's share of the loss, several values | the knob I expect matters most |
| 6 | `tune`: the anchor on and off; pixels or through the twin | whether fine-tuning keeps the whole and what the zoom adds |
| 7 | 9 seeds in, 3 x 3 out | where the wiring is chosen |
| 8 | the whole: 25 in, 5 x 5 out, one arm | the microscope |

## Open, his to decide

- Random order as the default, ordered as an arm (recommended), or ordered as the default.
- The target held only by its 5 x 5 means (recommended), or by every pixel.
- The anchor through the twin, with the seeds' spread free (recommended), or pixels.
- The choice by ranks within each reader (recommended), or by raw errors.
- Stage 2's starting rate: stage 1's, or where stage 1 ended.
- `REAL_SHARE`: half of every batch whole beside the draw (55% whole), or the draw alone (10%).
- Stopping metamers at the best reinvoke, after test 1b.
- How many seeds are taught (`TRAINED`).

## Changes

- **2026-12-22, night.** Written. The same night, already in the code:
  - the zoom without resampling, the normal view nearest the top (his);
  - the inputs best first by the reinvoke (his);
  - his ruling on what is internal, which withdrew my concern that the zoom used the photograph.
