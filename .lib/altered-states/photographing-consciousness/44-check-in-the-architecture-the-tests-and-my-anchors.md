# Check-in: the architecture, the tests, what is new, my anchors

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

His, 2026-12-23: *"Checkin. Write the architecture you are exploring, the various tests you will do, new developments,
and your creative anchors. Please take that seriously so I can read and course correct if needed"*.

**How to read this.** Every part is marked **his** or **mine**. Mine is where to correct me first. The five questions I
most need answered are in [section 5](#5-questions-for-him-each-with-the-way-i-went), each with the way I went.

The design in full is [chapter 42](42-metamer-microscopy-the-design.md#the-design-anchored-2026-12-23). What I
understand by self-evident, and the catalogue of options, is [chapter 43](43-what-he-means-by-self-evident.md). The
order of the runs is [the sprint's plan](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#the-plan-to-run-live-edited-as-it-changes).

## Corrected by him (2026-12-23): read before the rest

He read this chapter and corrected it. The body below is as he read it. **Where it differs from this table, the table
holds.** His words are kept in [chapter 41](41-his-ideas-to-explore.md); what each correction changed is in
[chapter 42](42-metamer-microscopy-the-design.md#his-corrections-of-the-check-in-2026-12-23).

| The chapter says | His correction | What holds now |
|---|---|---|
| a judge: a 26th twin that goes into nothing (sections 1 and 4; question 4) | *"no please. I don't want more twins. You have 25. What do you need a twin to judge? You have the set that determines how good of a metamer something is"* | no judge. The set of twins that goes in is the reader |
| keeping 25 of 30 twins by the reinvoke (section 4; question 3) | *"you invent things and they have no self-evident quality. Yes you should get rid of twins but choose it based on qualitu threshold that all need to clear while distinct. There is an elegant thing that is self evient to solve and throwing away 1/6 is not it"* | one bar that every twin clears, while distinct. Nothing ranked, no fixed share thrown away. Where the bar sits is my reading, asked of him: the other twins read a twin's metamers at least as close to the trial's neural activity as they read the photograph |
| the trial's residual at the zoomed views, both ways (section 3; question 2) | *"no clue but it sounds bad. Why do anything with a residual? You zoom and run through the network"* | no residual. A zoomed view's neural activity is the twin's prediction alone |
| "where I think the design is weakest", a list of six (section 4) | *"if its so weak why run it? What are your corrections? Weak at what? You usually fail to understand the task"* | one worry: whether the picture has anything inside a tile. It is written with what it is weak at, its correction and where it stands ([chapter 42](42-metamer-microscopy-the-design.md#his-corrections-of-the-check-in-2026-12-23)). His own choices are not weaknesses |
| pictures of the mountain and the lemur (section 2) | *"We need to see more examples than those two. Please choose a larger set of test images, and use different variations too. Have a set, use different trials, choose the set because they have different features so I can see."* | a standing set: 24 photographs chosen by eye for different features, three trials of each, in every training and page ([the set](../../../src/analyses/the-remembered-impression/pages/test-set/the-test-set.png)) |
| his mosaic as the target (section 1) | *"please test this against the against the best by reinvoke"* | queued as his test: the default beside the `best` arm |
| the network: Guth's, one copy a twin (section 1) | *"just the architecture right? No core"* | yes: Guth's architecture alone, taught from nothing on our twins' metamers |

Of the five questions in [section 5](#5-questions-for-him-each-with-the-way-i-went): 2, 3 and 4 are settled by the
table. Still his to answer: **1** (radial: inside each tile, or across the picture), **5** (whether "the two forces
start equal" is the self-evident 1 for the twins' say), and the new one, **where the bar sits**.

## 1. The architecture I am exploring

### As images (his)

| | |
|---|---|
| **in** | 25 twins' metamers of one trial, 36 x 64 each. Every twin goes in |
| **order** | shuffled anew each example |
| **each made bigger** | 5 times: every pixel a 5 x 5 block, nothing blended |
| **out** | one picture, 180 x 320: as many pixels as went in |
| **target** | a 36 x 64 mosaic of the same 25 inputs: each place one input's own value, each input 1/25 of the places, dealt anew each example |
| **held** | each 5 x 5 tile's average, against its mosaic value: 1 number of 25. The other 24 are free |
| **how firmly** | as far as that value lies from blank (his freedom from blank) |

The photograph is nowhere in the training. It appears only on the pages, for his eyes.

### What fills the 24 free numbers (his idea, my wiring)

**The twins' reading.** The picture is unwoven into its 25 small pictures, 36 x 64 each: small picture k takes the
k-th pixel of every tile. Each small picture is read by one of the 25 twins, paired at random each example, and its
reading is held to the trial's neural activity. His: *"I thought we were both using this as a way of choosing targe
and adding it as a part of training"*.

So there are two forces and nothing else:

1. **the hold** pulls each tile's average toward what the inputs say there;
2. **the twins' reading** pulls every small picture toward one that gives the trial's neural activity.

**Mine:** the two start equal at the first step. That is the rest of my knob, the twins' say.

### The network (mine, from published parts)

- Guth's denoising network, as in Sprint 33.
- **One copy a twin, the same weights.** After each block every copy is told the strongest of every feature across the
  copies. Before the last block the copies are joined by the strongest of every feature, and that block makes the one
  picture. Never an average of twins. (Aittala & Durand 2018.)
- Because the copies are a set, the inputs' order cannot matter.
- **Arm:** the stack, all twins as the layers of one network. He has seen texture from it.

### Two stages (his, in my reading)

| stage | learns from | neural activity |
|---|---|---|
| 1 | the photograph whole | recorded |
| 2, fine-tuning | half of each batch whole, half a zoomed view | whole: recorded. Zoomed: the twins' prediction |

- Zooms of 4/3, 2 and 4 times, drawn evenly in log (his 1/f). Each is a crop of the screen's own pixels by
  whole-number means. Nothing is resampled.
- One schedule over both stages (his: *"Where the network left off"*).
- **Mine:** in stage 2 the whole pictures are held near stage 1's (Learning without Forgetting).
- After stage 2, **the dial**: the network's weights slid from stage 1 to stage 2. 0 is the real data alone.

### Sizes (the squares are mine)

| twins in | out | status |
|---|---|---|
| 4 | 2 x 2: 72 x 128 | running first, with the five twins there are |
| 9 | 3 x 3: 108 x 192 | in the code |
| 16 | 4 x 4: 144 x 256 | in the code |
| **25** | **5 x 5: 180 x 320** | **the microscope** |

His *"25 is square so we can easily join them to scale"*. I added 9 and 16 so the picture can be seen growing with the
twins.

### The twins and their metamers

- **The metamer** (his recipe): from blank grey, 1,000 steps, no smoothing, nothing clipped.
- **Five twins exist. Twenty-five more are being taught**, 30 in all.
- **Mine, his to change:** 25 are kept by the reinvoke (each twin's metamers read by the other twins against the
  recorded neural activity). The 26th is the judge: it goes into nothing and reads the pictures afterwards. Four are
  thrown away (his *"throw away ones that are worse somehow"*).
- **To say plainly:** the twins differ only by their random start. *"we pusehed them"* is not yet true. Pushing them
  apart is Study 9, pinned at his word, not built.

### The knobs (his rule: the rest is self-evident, the number truly free)

```
how firmly a value holds  =  (its distance from blank) ^ freedom  /  the twins' say
```

| knob | whose | at rest | turns |
|---|---|---|---|
| freedom | his | 1: proportional | where the picture is free |
| the twins' say | mine | 1: the two forces start equal | how loud the twins are, everywhere |
| the zoom | his | 1: the photograph whole | the magnification |
| the dial | his word, my proposal | 0: the real data alone | how much of what the zoom taught |

## 2. The tests

Each has its expected result written before it runs. The expected is not a finding.

| # | test | settles | expected, written first | status |
|---|---|---|---|---|
| 0 | the instrument: one path of making a metamer against another | whether the quick way makes his recipe | the same after one step; drifting with the steps | **done** |
| 1 | recorded against simulated neural activity, mountain and lemur | whether simulated views give less texture | less from simulated; as much with the trial's residual added | **done; pictures below** |
| 2 | the choice: every twin's metamers read by the others | his *"selected as best more or less evenly"*; whether the best is unbiased | not even (Sprint 33's counts were not) | next in the running chain |
| 3 | **the first microscope, 2 x 2, the default** | **inside the tiles: flat or patterned?** | some pattern where the twins disagree; plain where they agree | next in the running chain |
| 4 | the twins' say at 0, 1, 4 | whether the twins' reading is what draws the pattern | flat at 0, more at 4 | after 3 |
| 5 | freedom at 0, 1, 2 | whether freedom sets where texture can be | backdrop held at blank at 0; free at 1 and 2 | after 3 |
| 6 | the mosaic against the set hold, the best, the weave | which target; his *"Test both"* | the set hold patterned by construction; the mosaic cleaner | after 3 |
| 7 | the set against the stack | the wiring | open | after 3 |
| 8 | the inputs moved one pixel, the picture moved back | whether a pattern is the picture's or the network's own mark | a pattern of the picture moves with it | with every training |
| 9 | 3 x 3, 4 x 4, 5 x 5 | how the picture grows with the twins | more free numbers a tile, more room for pattern | as the twins arrive |
| 10 | fine-tuning with the zoom; his resolution check | whether the zoom adds resolution and keeps the whole | open | after 9 |
| 11 | the dial at 0, 1/4, 1/2, 3/4, 1 | how much of the zoom's teaching, by his eyes | open | after 10 |
| 12 | one input removed at a time | what matters for an image | open | code not written |

**The test that matters most is 3.** The hold is silent inside a tile. If the tiles come out flat, the microscope is
a denoiser, which is failure by his word. Then I turn, in this order: the twins' say up; the stack; the set hold.

## 3. New developments

### The first real pictures: recorded against simulated neural activity

[The mountain](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/mountain-labelled.png)
and [the lemur's eye](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/lemurs-eye-labelled.png).
Five twins, four kinds of neural activity, one metamer each.

- **From recorded activity:** the metamers run to full black and white and carry strong pattern. They stop far from
  their activity (error 0.43 to 0.47 on the mountain, 0.74 to 0.78 on the lemur): the twin has no picture that gives
  all of a trial's activity.
- **From the twins' prediction:** grey, low in contrast, the same layout. They reach their activity almost exactly
  (error 0.004 to 0.011).
- **With the trial's residual added to a zoomed view's prediction:** the contrast and the pattern are back.
- **The expected held.** What I had not written, seen on the big pictures:
  - **the pattern is the residual's.** On the mountain, seed 0 draws the same curls in the same places from the
    recorded whole
    ([picture](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/mountain-recorded-seed-0.png))
    and from the zoomed view plus the residual
    ([picture](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/mountain-zoomed-plus-seed-0.png)).
    They are absent from both simulated rows.
  - **the layout follows the view.** On the lemur the bright part moves to where the zoomed view has it
    ([whole](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/lemurs-eye-recorded-seed-0.png),
    [zoomed plus the residual](../../../src/analyses/the-remembered-impression/pages/simulated-noise-check/lemurs-eye-zoomed-plus-seed-0.png)).
  - each twin draws the pattern its own way.

**What it means (mine).** The contrast and the pattern of a recorded trial's metamer come from the part of the
activity that the twins' prediction does not hold: the trial's own part. The prediction gives the layout.

**The question it leaves for the zoom.** A zoomed view's training examples are either low in contrast (the
prediction alone, his plan as stated) or carry the whole's own pattern at the same places of the picture (with the
residual). Neither is plainly right. I will run stage 2 both ways and show both.

### The instrument

- With no smoothing, his recipe does not make the same pixels twice from one twin. Two makings end at the same error
  and are the same picture: correlation 0.999 or better.
- My first run stopped at my own gate, which tested the wrong thing. The gate is now the same step and the same final
  error.
- 0.10 s a metamer; about 10 minutes a twin alone on the card.

### On the box now

- Metamers of every trial: twins 0 and 1 made, 2 to 4 being made.
- Then, in the same chain: the choice, a 20-step smoke, the first 2 x 2 training. None of these has ever run, so I
  expect first-run faults.
- Twins 5 to 29 being taught. The first two: validation correlation 0.4515 and 0.4522, beside 0.444 to 0.455 for the
  five there were.

### In the code since his go

- His mosaic the default. A fault repaired: the hold by tile averages had lost a line and could not have run.
- Every kept twin in. The 26th seed and the drawn target cut.
- The knobs `twins=`, `freedom=`, `texture=`.
- The squares 3 x 3 and 4 x 4.
- The pages' scripts, tried on made-up numbers.
- The three stores moved inside the repository on the box.

### My own errors, corrected

- I made my set hold the default and called it "essentially" his mosaic. It holds all 25 numbers of a tile; his holds
  1. His is the default.
- "The weakest is left out" was a leftover of mine. Every kept twin goes in.

## 4. My creative anchors

### What I hold fixed (his)

1. **Only through the mouse.** The picture comes from neural activity through the twins. The photograph is nowhere.
2. **Nothing chosen.** No target twin, no ranking, no canonical seed: the mosaic, dealt anew.
3. **Nothing added, nothing lost.** As many pixels out as in; squares of twins; no resampling, no smoothing.
4. **Free unless proved.** 24 of 25 numbers a tile are free. Freedom is read off the input alone.
5. **Uncertainty and pattern in duality.** The twins' disagreement is one twin's knowledge, or uncertainty left free
   to be drawn as pattern. Never noise to cancel; never an average of twins.
6. **Real data at the top.** Recorded activity trains; simulated activity only fine-tunes.
7. **A power law wherever a scale would be chosen.** 1/f for the zoom; a power of the distance for the hold.
8. **A photograph of an experience, not a denoised image.** Right is what the twin says. Artifacts are wanted.
9. **A knob rests at its self-evident setting** and stands for a number that is truly free.

### The ideas I am steering by (his hypotheses)

- Texture + scale invariance = fractal.
- Twins as visual areas, each holding a different aspect (his likeness, not biology).
- The microscope: zoom, then focus, on an experience.

### Where I am inventing (mine; correct these first)

| mine | why I did it | what it costs |
|---|---|---|
| the twins' say, and "equal at the first step" as its 1 | the two forces need a level | a convention, not forced |
| the set wiring: copies told the strongest feature | no order of twins can matter; never an average | unpublished for this use |
| the judge, a twin that goes into nothing | a reader that never chose (Feather 2023) | one twin not used |
| keeping 25 of 30 by the reinvoke | his "throw away worse", his reinvoke | the measure is my pick |
| the hold's power sliding from 2 toward 0 over the two stages | Noise2Noise's way to aim at a mode, not a mean | engineering |
| stage 2 held near stage 1's whole pictures | so fine-tuning adjusts and does not discard | a third term, in stage 2 only |
| the zoom's places laid evenly, not by chance | his "no random draws" | none I see |
| the squares 9 and 16 | to see the picture grow | more runs |

### Waiting on his word

- A knob turned live: one network told the knob, so it turns while he watches.
- Radial: the tile's own rings, or regions growing from a centre.
- The backdrop begun from 1/f noise, not blank. This changes his recipe.
- The trial's residual at the zoomed views.
- Twins pushed apart (Study 9).

### Where I think the design is weakest

1. **Inside the tiles.** Only the twins' reading can put pattern there. Test 3 decides.
2. **The network's habit.** It is given flat blocks. It may return flat blocks, or one arrangement everywhere. Test 8
   tells the picture's pattern from the network's own mark.
3. **The twins are alike.** With random starts alone, "different aspects" and "best evenly" may not hold.
4. **The 2 x 2 understates the microscope.** It frees 3 numbers of 4 a tile. The 5 x 5 frees 24 of 25.
5. **Scale invariance is in the training, not in the layout.** Nothing radial is imposed.
6. **The zoom's examples,** as above.

## 5. Questions for him, each with the way I went

1. **Radial imposed: where?** Within each tile (a 5 x 5 tile is a centre, a ring of 8 and a ring of 16), or across the
   picture (detail held at a centre, freer outward)? *I went:* neither yet. The first needs a choice of which twin
   sits at the centre, which is a ranking he did away with. The second needs a centre.
2. **The trial's residual at the zoomed views?** *I went:* both ways in stage 2, shown side by side.
3. **Twins: plain random starts now, 25 kept of 30 by the reinvoke?** *I went:* yes. Study 9 stays pinned.
4. **The judge: is one twin held out acceptable,** when he said 25 twins, 25 in? *I went:* yes, a 26th, in nothing.
5. **Is "the two forces start equal" a self-evident 1 for the twins' say?** *I went:* yes, for now.

## Changes

- **2026-12-23.** Written at his check-in.
- **2026-12-23, later.** He read it and corrected it: the table at the top. The body is left as he read it.
