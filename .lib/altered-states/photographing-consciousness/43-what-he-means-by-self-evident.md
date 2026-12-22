# What he means by self-evident, and how his decisions say it

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

His, 2026-12-23: *"Write me a rather thoughtful analysis of what I mean by self-evident and how I express it in my
decisions. You will have room to experiment with options. You should catalogue them and explore the things most
relevant to the goals. Prove that you understand what the constraints are, and I can give you the freedom to explore"*.

Then: *"the result needs to be anchored to the most elegant thing"*, and *"Go! Do the work. Build the thing and make us
an amazing microscope for metamers."*

**How to use it.** Sections 1 to 4 are my reading of him, to be corrected. Section 5 is the constraints, in his words.
Section 7 is the catalogue of options. Section 8 is the order I am exploring in. The design itself is
[chapter 42](42-metamer-microscopy-the-design.md); the runs are in
[Sprint 34](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#the-plan-to-run-live-edited-as-it-changes).

## 1. The answer, short

**A choice is self-evident when it is forced.** Say the need in a line, and nothing is left to choose. A person told
only the need would arrive at the same thing, and could find nothing in it that came from whoever built it.

It is not "obvious", and it is not "simple-looking". Sorting is simple. It was still not self-evident, because nothing
in the need asked for it.

## 2. His own definition

His, 2026-11-02: *"Self-evident is Eulers formula an Einsten's E=MC^2 and Goldbach's Conjecture's length as a
proposition, and the constraints that make entropy the unique solution."* And: *"the problem isn't right until the need
is self-evident. Humans don't read a lot."*

What his four examples share, as I read them:

| his example | what it shows |
|---|---|
| Goldbach's conjecture, *"length as a proposition"* | it fits in one line; a person can hold all of it |
| E = mc² | no fitted number: nothing in it was chosen |
| Euler's formula | every part is already known; nothing new is brought in to make it work |
| *"the constraints that make entropy the unique solution"* | you choose the needs, each obviously wanted; the form is then the only one |

The last is the method. **You do not pick the object. You state the need, and the object is what is left.**

## 3. How his decisions say it

Each decision below is his. Beside it: the need in a line, and what any other choice would have had to bring in.

| his decision | the need | what another choice would add |
|---|---|---|
| the null upsample: each pixel a block | bigger, adding nothing | a kernel: a shape and a width |
| metamers start at blank grey | start from nowhere | a starting picture |
| no smoothing in the recipe | the twin alone decides | a blur and its width |
| 25 in, 5 x 5 out, *"the same number of pixels out and in"* | nothing thrown away, nothing from nowhere | a ratio |
| every twin in; *"why is the weakest left out?"* | 25 twins, 25 in | a rule for who is left out |
| the shuffle | no twin is special | a ranking, a first place |
| the mosaic: *"No need to choose a canoncial even"* | no target is chosen; each twin an equal share | a canonical, a weight |
| held by its 5 x 5 means: *"of course that's better"* | hold only what is proved | 24 unproved numbers held in every tile |
| *"Freedom until constraint is proved"* | free is the default | a prior |
| freedom from blank: *"it has to be a property of the input"* | the input says where it is free | a mask, a threshold, a falloff |
| 1/f: *"1/f is continuos. No depth"* | no scale is special | a favourite scale, a count of depths |
| no resampling; *"use larger images to zoom"* | the zoom adds nothing | an interpolation |
| the real data at the top of the 1/f | what was recorded leads | a share picked by hand |
| *"Where the network left off seems like the self-evident one?"* | fine-tuning continues | a restart, a new rate |
| the twin in the loss; right is what the twin says | the mouse is the only judge | a metric of ours, the photograph |
| uncertainty and pattern in duality | the unknown is left free to be drawn | a preference for agreement |
| never average the twins' pictures | an average is no twin's picture | a picture nobody made |
| knobs: *"1 for pos or 0 for positive and negative is the self-evident thing"* | a free number is shown, not buried | a hidden constant |

**Every one is the do-nothing choice of its kind.** The enlargement that blends nothing. The start that is no picture.
The order that favours no one. The share that is equal. The scale that prefers no scale. The prior that is no prior.

## 4. The three laws I read in them

These are my words for his pattern, his to correct.

1. **No privilege.** What the experiment does not tell apart, the method does not tell apart either.
   - Twins: the shuffle, equal shares in the mosaic, no canonical, no ranking.
   - Scales: 1/f, every doubling as likely as every other.
   - Places and directions: the half-pixel move every way.
2. **Nothing added, nothing lost.**
   - The null upsample, no resampling, no smoothing, the same pixels in and out, every twin in, no averaged pictures.
3. **Free unless proved.**
   - Only what a metamer proves is held: one number of each tile's 25.
   - A value its twin never pushed from blank holds nothing.
   - What the twins do not settle is left free, to be drawn as pattern.

Three rules stand over them:

- **The source.** Every piece of information comes from the mouse, through the twin. *"uses the actual image
  nowhere"*; *"I don't like passing in the metric"*; *"it has to be a property of the input"*.
- **Sayable.** *"describe this in the form of what are the images that go in in what order, and what is the target"*.
  If it cannot be said that way, it is not there yet. *"Humans don't read a lot."*
- **Knobs.** Whatever is still free after all this is not buried as a constant. It is a knob, and its resting setting
  is the do-nothing one: 1 for a knob that multiplies, 0 for one that adds.

This is his entropy example at work. Among everything consistent with what is proved, take the one that assumes
least. The three laws are the needs; the design is what is left.

**A reason from the literature counts too.** His: *"self-evident can be because we want to give freedom to invent
textures based on literature"*. A published precedent can be the need.

## 5. The constraints, to prove I understand them

**What the picture is**

- *"a projection of the plausible experience of the mouse and not a denoised actual image"*.
- *"It is a photograph of the experience as expressed by the twin!"* Right is what the twin says.
- *"YOU ARE NOT DENOISING!!"*; *"No smoothing. Smoothing is failure."*; *"I WANT THE ARTIFACTS!!"*, as elements of
  experience: texture as uncertainty.
- No number compares a picture with its photograph. A picture is never judged by how much of the photograph it holds.

**What goes in**

- 25 twins' metamers of one trial. Every one goes in. The network never sees the photograph.
- Each made by the published recipe: from blank grey, 1,000 steps, no smoothing.
- The twins' disagreement is one twin's knowledge, or uncertainty. Never noise to cancel. Never select or weight
  toward agreement.
- Never average the twins' pictures.

**What comes out, and what holds it**

- One picture, 5 x 5 of the twin's, as many pixels as went in.
- No target is selected: the mosaic. Held by the tiles' means, each value as firmly as its twin pushed it from blank.
- The 25 twins read the picture's 25 small pictures against the trial's neural activity.

**Scale**

- 1/f, continuous, no depths. No resampling. Larger originals to zoom further.
- The real recorded data is the top of the 1/f, and stays in the fine-tuning.
- The zoomed views' activity is the twin's prediction. That is internal: the image went in through the mouse.

**Around it**

- It stays in the experiment: Guth's network as the painter, only our images. Inspired like a convolutional network,
  not a claim about biology.
- The seven test photographs, mountain and lemur first, never the airplane, kept out of every training.
- Before DOI is the lens. After DOI comes last.
- Everything inside the repository. Every run on the box's GPU, never here.
- Pictures shown big, one a file, each with its photograph.

## 6. Where I left the path, and why it read as scary

Each of these added something the need did not ask for. He caught each one.

| what I did | which law it broke | his words |
|---|---|---|
| kept a 26th twin out as the target | no privilege | *"why is the weakest left out? We have 25 twins..."* |
| made my set hold the default | free unless proved | *"only 1/25th of the target is constrained so the rest is free? Is that true?"* |
| explained it by sorting | sayable | *"Sorting sounds pretty scary"*; *"NOthing self-evident is there for me yet"* |
| a list of weights and guards | no hidden constants | *"Not self evident. 1/f is. This is a ton of free variables"* |
| the photograph's nearness as a worry | the source | *"I am concerned that you don't know what internal is"* |

**The one that matters most is the set hold.** His ruling was that the unknown is *"left free to be represented as
pattern"*. My set hold did not leave it free. It **forced** the twins' disagreement into every tile: all 25 numbers
held, only their places free. I applied *nothing lost* where he had asked for *free*. Sorting was the machinery that
forcing needed, and that is why it did not read as self-evident.

Under his mosaic the same disagreement is free. One number of a tile is held; the twins' reading decides the rest.

## 7. Where his laws pull against each other

His, 2026-12-22: *"I'm okay with the 5x5 hold or the no target random weave. They feel like two opposite sides. One
has more freedom, the other has noise in place but is more self-evident in that there is no choice of target at
all!"*

That is law 3 against laws 1 and 2. The four targets sit on that line:

| target | held in each tile | a target chosen? | which law leads |
|---|---|---|---|
| the weave (his) | all 25, each in a dealt place | no | nothing lost |
| the set hold (mine) | all 25, places free | no | nothing lost, places free |
| **the mosaic (his)** | **1: the tile's average** | **no** | **free, with no privilege** |
| the best (his test) | 1: the tile's average | yes, by the reinvoke | free, with a preference |

**The mosaic is the only one that is free and chooses nothing.** That is why it is the anchor.

Freedom from blank then moves along the same line by itself: where the twins pushed, the hold is firm; where they
left the picture blank, it is free. The input decides, tile by tile.

**What freedom does not promise.** Free can come out flat. Whether the twins' reading fills the 24 free numbers with
pattern, or leaves them smooth, is the first thing the pictures will say.

## 8. The catalogue of options

Each option: what it is, its do-nothing setting, and what it is for. Ordered by how much it bears on the goal, a
projection of the plausible experience, with texture as uncertainty, at any scale.

### A. The anchor, and the two things beside it

| option | as images | status |
|---|---|---|
| **the mosaic, with freedom** | in: every twin's metamer. Target: one input's value at each place, equal shares, tile means held | the default; running |
| the set hold | same inputs. Target: each tile holds its place's 25 values, anywhere | an arm, one word |
| freedom off | every value held alike, blank or not | an arm, one word |

### B. Knobs: what is truly free

His rule: *"the setting 1 for pos or 0 for positive and negative is the self-evident thing, and the knob truly
represents a free parameter"*.

| knob | what it turns | at rest | either side | status |
|---|---|---|---|---|
| **the twins' say** | how loud the twins' reading is against the hold | 1: they start equal | 0: the hold alone. Above 1: the twins write more | in the code |
| freedom | how sharply a value's hold falls toward blank | 1: in proportion to its twin's push | 0: all held alike. Above 1: only strong pushes hold | in the code |
| the zoom | the magnification of the view | 1: the photograph whole, recorded | up to 4 with the screen's pixels; further with larger originals | in the code |
| the dial | how far along what the zoom taught | 0: the real data alone | 1: one fine-tuning; beyond, exaggerated; below 0, taken away | to write, after stage 2 |
| texture (the set hold's) | how far a tile's handful stands from its own average | 1: the twins' disagreement as it is | 0: flat tiles | in the code |

**Freedom and the twins' say are the two numbers of one line.** His, after I showed him the first: *"Put an exponent
on it and teh exponent starts at 1 ... Is that a complement to the knob you are referring to?"*

```
how firmly a value holds  =  (its distance from blank) ^ freedom  /  the twins' say
```

- Freedom is the slope: **where** the picture is free. The twins' say is the level: **how loud** the twins are,
  everywhere at once. Neither can do the other's job.
- **Why only these two:** a power of the distance is the one form with no scale in it. His 1/f reason. A scale-free
  hold has a slope and a level, and nothing else to set.
- Predicted: freedom sets the extent of texture, the twins' say its strength.
- Drawn: [the line](../../../src/analyses/the-remembered-impression/pages/knobs-sketch/1-slope-and-level.png) and
  [where the picture is held](../../../src/analyses/the-remembered-impression/pages/knobs-sketch/2-where-it-holds.png).

**A knob turned while he looks.** Guth's network is already told one number at every layer. Tell it the knob there,
train across the knob's range drawn evenly in log, and one network holds every setting. Published as loss-conditional
training (Dosovitskiy & Djolonga 2020; from memory, to be read and its figure cut before it is leaned on). Not built.

### C. The twins

| option | what it is | status |
|---|---|---|
| 25 twins | 30 taught from other starts: 25 kept by the reinvoke, the 26th the judge, 4 thrown away | five exist; 25 more being taught (2026-12-23) |
| pushed apart | twins taught together to be equally good and different (Study 9) | not built |
| best evenly | his check: is each twin the best about as often? | recorded by the choice step |

**To say plainly:** the five we have differ only by their random start. *"we pusehed them"* is not yet true of them.

### D. The zoom

| option | what it is | status |
|---|---|---|
| fine-tuning with the zoom | half of every batch whole and recorded, half zoomed and simulated | written |
| his resolution check | the whole's picture cut to a zoomed part, beside the zoomed view's own picture | to write |
| larger originals | a fifth of the photograph needs originals of 180 rows or more | the lab's table to be asked |

### E. Scale invariance in the layout

His hypothesis: texture + scale invariance = fractal.

| option | what it is | the one choice it adds | status |
|---|---|---|---|
| growing regions | the region whose value is held doubles as distance doubles | the centre | proposed |
| the log-polar layout | a zoom becomes a slide | the centre | proposed (Study 8) |
| the honeycomb | his hexagonal null upsample | none | his *"okay let's do thsi"*; not coded |

Freedom from blank is already a falloff of this kind, measured from the twins' own pushes instead of imposed.

### F. Smaller questions

- **The wiring:** the set (no order can matter) against the stack (he has seen texture from it).
- **The inputs' order:** fixed and ranked, against the shuffle.
- **The backdrop's start:** blank, as now, or 1/f noise. This changes his recipe, so it is his decision.
- **What the instrument check found** (2026-12-23): with no smoothing, the recipe does not make the same pixels
  twice from one twin. Two makings end at the same error (0.6258) and are still the same picture: they correlate
  0.999 or better and lie 0.4% to 2% of the metamer's own spread apart, with a rare single pixel far off. So a
  small part of what looks like disagreement is free by the twin's own account. How it compares with the
  disagreement between twins is to be measured on the five.

## 9. The order I am exploring in

1. **The anchor's first pictures,** small: five twins, four in, 2 x 2 out. The seven test photographs, mountain and
   lemur first, each with its photograph and its inputs.
2. **The twins' say at 0, 1 and 4.** Does it turn texture?
3. **The set hold beside the mosaic,** and freedom off. One change each.
4. **25 twins,** then the whole microscope, 5 x 5.
5. **The zoom:** fine-tuning, then the dial.
6. **The knob turned while he looks,** if 2 shows it does something.
7. Radial and the honeycomb, with his word on which.

**What I will not do without his word:** change the metamer recipe; add a third term to the loss; select or weight
twins; smooth anything; put a number between a picture and its photograph.

## Changes

- **2026-12-23.** Written at his request, with the code anchored to his list: his mosaic the default, every twin in,
  the knobs. The first run on the box: the views made; the metamers held at the instrument check.
