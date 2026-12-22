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

## Features, in order

1. **Seeds.** The twin `floor-no-map-three-knobs-lemur-new`, 1,074 cells, taught with 30 seeds (his number to set; 5
   exist).
   - Each seed is tested by how well the other seeds' twins read its metamers as the recorded neural activity.
   - The best 26 are kept, the next best is the judge, and the rest are thrown away (his: *"Select for good seeds"*).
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
   smoothing, 1,000 steps (`cobos_batch`). It runs on the quick path, checked against the plain path first.
4. **The reinvoke (his word).** Every metamer is read back by the other kept seeds' twins at the trial's moment, and its
   error from the view's neural activity is measured by the error the metamers are made with. It selects the seeds and
   picks the view's best for the `best` arm; by default it chooses nothing in training (his: *"Ranking? I think we do
   away with that"*).
5. **The network.** Its input is 25 metamers, each null-upsampled 5 times (every pixel a 5 x 5 block, nothing blended),
   in a fresh random order each example (his shuffle). Its output is one 180 x 320 picture in one pass: as many pixels
   out as in.
6. **The loss.** Two parts, equal at the first step:
   - **Toward the target, held by its means:**
     - The target is one kept seed's metamer, drawn at random each example; the other 25 go in. No target is chosen.
     - Each of its 36 x 64 pixels is compared with the mean of the picture's 5 x 5 pixels over it, moved -2 to 2 pixels
       every way (his half pixel).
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
   - At 0, 5, 10, 25, 50 and 100% of each stage, the pictures of the seven test photographs are saved, mountain and
     lemur first.
   - Each is saved again with its inputs moved one pixel; what stays on the pixels' grid is the network's own mark.
   - At these checks the 25 best seeds go in, the weakest kept one out (the view's best out for the `best` arm).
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

## Freedom in the model

His: *"We have freedom as the default. Is there a freedome based option? Are we putting freedom in the model as needed?"*
The principle, his: *"Freedom until constraint is proved"*.

**Where freedom is, now in the code:**
- **the inputs' order:** the shuffle (his);
- **the target:** none chosen; one drawn at random each example;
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

- **In training:** smooth at first, while the loss is still squared error. Then texture of 1 to 5 pixels inside the
  blocks, from the twin's part, following the photograph's edges and differing by trial. With the hold, no blocks to
  fade.
- **The twin's share of the loss matters more than the wiring** (texture in enlargers came from a second loss in a
  network's features: Ledig et al. 2017; Johnson et al. 2016; named from memory).
- **The weave arm comes out as blocks of what the seeds share,** smoother inside the blocks than the hold (Noise2Noise).
- **The best arm is sharper at the twin's scale than drawn,** one seed's picture rather than what the seeds share.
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
| 2 | `choose small` and its pages | the seeds kept; every seed best sometimes; two halves of the readers agree |
| 3 | `train small`, one change at a time from the default (set, shuffle, drawn, with the twin): the stack; the stack `fixed`; the stack `ranked`; `best`; `weave`; `no-twin` | where texture comes from; what order and target do |
| 4 | remove one input at a time (his: *"isn't it easier to know what matters for an image?"*): by rank, and under `fixed` by seed | what matters for an image; where each seed's features go |
| 5 | the twin's share of the loss, several values | the knob I expect matters most |
| 6 | `tune`: the anchor on and off; pixels or through the twin | whether fine-tuning keeps the whole and what the zoom adds |
| 6b | his resolution check (*"You can also chekc to see if the resolution is being improved"*): on watched trials zoomed 2 or 4 times, the whole's 5 times picture cut to the zoomed view's part, beside the zoomed view's own 5 times picture made 2 or 4 times smaller by its means (no resampling), after stage 1 and after stage 2 | whether the big picture, looked at closer, agrees with what the network makes of the closer view: resolution gained, by eye and by the difference of the network's own two pictures |
| 7 | 9 seeds in, 3 x 3 out | where the wiring is chosen |
| 8 | the whole: 25 in, 5 x 5 out, one arm | the microscope |

## Open, his to decide

- The anchor through the twin, with the seeds' spread free (recommended), or pixels.
- Seed selection by ranks within each reader (recommended), or by raw errors.
- `REAL_SHARE`: half of every batch whole beside the draw (55% whole), or the draw alone (10%).
- Stopping metamers at the best reinvoke, after test 1b.
- How many seeds are taught (`TRAINED`).
- Fine-tuning's guards beyond the anchor: the coarse scales frozen (5), the dial (7), the best checkpoint by the real
  check (8). My picks; none in the code.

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
