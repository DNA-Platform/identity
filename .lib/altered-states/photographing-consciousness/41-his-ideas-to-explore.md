# His ideas to explore, catalogued

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-21, after reading the captions of the papers' pictures: *"Please catalogue my ideas in photographing
hallucination so we can explore them"*.

Each entry holds **his words**, then my reading (marked mine), the precedent with its picture, what we already have,
the smallest step, and what needs his word. What has been started on his word is under *Where it stands*. Teaching any network needs his
word. The papers were read by background readers and by me from their figures, not opened in full; where I add a
paper from memory it is marked.

The pictures are in `src/analyses/the-remembered-impression/pages/precedents/`. The day's reading is in
[An upsampling that converts uncertainty into texture](../research-notes/11-uncertainty-into-texture.md).

## Where it stands

2026-12-21, later. Eleven ideas. He answered the first catalogue the same day; his answers are under each entry as
**His answer**. Started on his word: the twin that never saw the lemur and the pair's regular metamers (entry 10,
run-20261221-1550-new-and-seen), and a reader on the papers of entries 6 and 11. Approved and next: the MEIs by twin
and painter (entry 8). Not started: everything else.

| # | Idea | Teaching needed | Status |
|---|---|---|---|
| 1 | An upsampling that converts uncertainty into texture | - | the goal; researched |
| 2 | Twins at several scales, used attentionally | yes, several twins | "when ready" |
| 3 | Combining different paintings | no | open |
| 4 | A denoiser based on the twin | yes | one form built 12-20; others open |
| 5 | One small picture, several different enlargements | no | open |
| 6 | A pixel probability metamer | no for 6a; yes for 6b, 6c | open |
| 7 | Along the line from closest to most real-looking | no | open |
| 8 | Pictures by the twin and the painter together | no | approved 12-21; next |
| 9 | Reading the twin | no for 9a; yes for 9b | open |
| 10 | Scales with one twin, tiled on attention, combined | one twin, his word given | first step running |
| 11 | Probability amplitudes that generate metamers, and combine the scales | - | being read |

## 0. His working model (2026-12-21)

*"We study hallucination. I am loosly exploring a working model where hallucinations represent the amplification of
normal perceptual distortions at much finer scales"*. Said while the canonical denoiser was being made, with: *"I want
this to be like single interpretations. I see no analogue to averaging"* and *"[artifacts] are fine if they are a step
in the direction of biophysical meaning… We are taking a picture of an experience and building tools to help. We are
not restoring a picture"*.

**What it asks of every tool here:** the finest scales are where to look, so no tool may smooth them away; whatever a
tool leaves at a fine scale is judged by the twin, never by the photograph.

## 1. An upsampling that converts uncertainty into texture

**His words:** *"We are looking for a way of upsampling that converts uncertainty into texture ... I don't know why
we can't find a way of upsampling things like the VEIs but for our first impression in a way that requires some
interaction that has something like a textured diffraction pattern."*

This is the goal the other nine serve. The reading, the twin's architecture and the seven candidates are in the
[research notes](../research-notes/11-uncertainty-into-texture.md).

**Marked by him as relevant:** Gatys 2015
([picture](../../../src/analyses/the-remembered-impression/pages/precedents/2a-gatys-2015-figure-2.png)): *"Interesting.
It looks relevant"*. A network's channels, with products of pairs of channels summed over the picture, hold a
texture; a new picture is made from noise to match. The bottom row (Portilla & Simoncelli) we already make
([metamers.py](../../../src/analyses/textures/metamers.py)). The upper rows with our twin's core in place of VGG-19
have not been run. **Smallest step:** that figure with our core, on the airplane's first impression at 36 x 64.

## 2. Twins at several scales, used attentionally

**His words:** *"When ready, how about we train a bunch of twins at different scales, and we use different zooms of
the image. We can use them attentionally"*.

**What we have:** the photographs were on the screen at 144 x 256, so twins at 36 x 64, 72 x 128 and 144 x 256 can be
taught. **Needs his word:** each twin is a teaching. Idea 10 is his own alternative that teaches nothing.

## 3. Combining different paintings

**His words:** *"shouldn't we be able to generate those airplanes in lots of different ways, or for different seeds
of the denoiser, and combine different versions to create a more coherent pattern? Is there a way of combining
different paintings?"*

**Precedent** (from memory, not opened today): ways of combining pictures in which each keeps its own detail.
- Place by place, take the picture that is sharpest there: focus stacking; Agarwala et al. 2004, "Interactive digital
  photomontage".
- By scale, the coarse of one and the fine of another: Burt & Adelson 1983.
- By agreement where views overlap: ptychography, Sprint 31's route.
- Reading the set and not merging it: the directions the paintings differ along are the painter's uncertainty (Manor
  & Michaeli 2024, [picture](../../../src/analyses/the-remembered-impression/pages/precedents/03-manor-2024-figure-5.png)),
  and a picture can be stepped along the first of them.

**What we have:** four draws of the airplane's impression doubled four times, to 576 x 1024 (`doubled-impressions-steady-0` to
`-3`). **Smallest step:** those four, one a file, then one of the combinations above, his to choose.

## 4. A denoiser based on the twin

**His words:** *"I want to train a denoiser based on the twin. Let's think about that. We can show noisy pictures...
let's think about this"*. And on 2026-12-20: *"Build a denoiser out of the neural activity and now you have
something"*; *"Put noise in the twin, get the neural activity, somehow train a denoiser fro mthat... that would be
using the mouse. Denoise in neural activity space"*.

**What we have:** one form, built 12-20,
[cortex_denoiser.py](../../../src/analyses/the-remembered-impression/cortex_denoiser.py). A photograph and the same in
noise are both shown to the twin; a network takes the 1,074 answers to the noisy one and returns the answers to the
clean one. It never sees a picture; pictures are the metamers of the cleaned activity. The
[Sprint 31 chapter](../projection/31-sprint-31--wave-function-photography.md) records his *"I don't think that is a
great idea"* and that its pictures were never judged.

**Forms not built** (the sorting is mine):
- **a. The twin as the eye.** Noisy picture, the twin's answers, a network that returns the clean picture. What the
  twin cannot feel, the network has to fill in from what it learned.
- **b. The twin's core as the painter's first layers.** The painter we have starts from nothing; this one would see
  every picture through the twin's 64 channels.
- **c. The twin as the judge.** The output must get the clean picture's answers from the twin; the pixels are free.
  Precedent: a loss in a network's features (Johnson et al. 2016, from memory); the third panel of Blau's figure is
  made that way ([picture](../../../src/analyses/the-remembered-impression/pages/precedents/07-blau-2018-figure-10.png)).
- **d. The noise is the cells' own chance.** One drawn trial of activity in place of pixel noise.

**His to choose:** what goes in (pixels, answers, channels); which noise; what it is taught on (the impressions, the
photographs the mouse saw); who judges (pixels, the twin).

**His answer,** of form a: *"I like it would be cool and important to train this on the regular metamers. Is the
metamer a real metamer? I think we want the single trial metamer to be an exact metamer and we use that as a hard
constraint to express plausible experience. I like the idea that we express the metamer probabilistically if
possible. Convince me that the metamer calculation is right. What optima for a metamer is it using? Are there other
options? Is it supposed to simulate cognition in some way"*.

**The regular metamer as it runs** (read 12-21 from
[synthesis.py](../../../src/pipelines/metamer/synthesis.py), `cobos_batch`; Cobos et al. 2022's recipe): a blank grey
start; the error is the twin's answers against the trial's, squared, each cell in its spread; 1,000 steps of size 100
down the gradient blurred by 1 pixel; no noise; judged by whether the picture drives the cells as the trial did.
- **Not exact.** It stops at 1,000 steps. Even for a target the twin can reach exactly (its own answer to a
  photograph) the error left is 0.0005 to 0.0024, each cell off by 2 to 5% of its spread
  (`cortex-denoiser-seed-0.json`). A recorded trial has chance no picture produces, so zero cannot be reached:
  measured 12-21 on two recorded trials, the error left is 0.43 and 0.78 (`new-and-seen-seed-0.json`).
- **Not bounded by the screen.** Nothing keeps a pixel between the monitor's black and white: 14 and 16% of the two
  metamers' pixels lie outside it (the same run).
- **Smoothed.** The blurred gradient is a smoothing. For a linear model the recipe ends on the least error and, among
  pictures of the same error, the one nearest grey with fine waves counted as far (standard; roughly so for ours).
  What the twin does not feel stays grey.
- **Other options in print:** the start (grey, noise, the photograph) decides what fills what the twin does not feel;
  the error (squared, or the twin's Poisson likelihood); the stop (a count, or exact to a tolerance); a draw and not
  a climb.
- **Not a simulation of cognition.** It is an inversion. A draw has a published reading as cognition (from memory:
  perception as inference; activity as samples, Fiser et al. 2010); a climb has none.

**An exact metamer, my reading (mine, for him to correct):** two steps. The trial's nearest activity that the twin
can produce; then every picture that gives exactly that activity, his hard constraint. Sampling inside such a set is
in print (Bruna & Mallat 2019; Graham & Storkey 2017, from memory, being checked).

**My caution on teaching from regular metamers:** they are smooth and grey where the twin is silent, so the denoiser
would learn a smooth world. Exact metamers from noise starts would give it grain, and many a trial.

## 5. One small picture, several different enlargements

**His words,** of Bahat & Michaeli 2020
([picture](../../../src/analyses/the-remembered-impression/pages/precedents/04-bahat-2020-figure-1.png)): *"I would like
to see something like this"*.

**What we have:** the last step of theirs. Our enlarger
([doubling.py](../../../src/analyses/the-remembered-impression/doubling.py)) holds every 2 x 2 to the small picture
exactly and the painter fills what is free. **What we lack:** the steering. Candidates: the painter's own draw and
its share of fresh noise (idea 7); Manor's directions (idea 3); a feature of the twin turned up (idea 9); the twin's
push (idea 8). **Smallest step:** the airplane's impression and a row of enlargements that all shrink back to it,
steered one of those ways.

## 6. A pixel probability metamer

**His words,** of Dahl et al. 2017
([picture](../../../src/analyses/the-remembered-impression/pages/precedents/05-dahl-2017-figure-6.png)): *"I like this
idea. Can we build a pixel probability metamer? Or fine tune the network so it can? Explore options"*.

**Options** (the adaptations are mine; the published parts are named):
- **6a. From the twin as it is.** For one pixel, try every grey level and ask the twin how probable the trial's
  activity is at each (its own Poisson likelihood). That is a probability for the pixel. Draw from it, go to the next
  pixel. Published parts: drawing a picture one pixel at a time from each pixel's probability given the rest (Geman &
  Geman 1984); drawing pictures from a Poisson model of cells (Pillow, Ahmadian & Paninski 2011). A metamer that is
  drawn, not climbed, with Dahl's temperature as a knob. Nothing taught. 2,304 pixels by 256 levels a pass (my
  estimate: minutes on the box). Where the twin feels nothing the draw is flat, so expect grain there.
- **6b. A network that writes pixel by pixel,** taught on the mouse's impressions, given the twin's answers or the
  smaller picture (van den Oord et al. 2016; Dahl et al. 2017). Teaching.
- **6c. Fine-tune the twin.** A new head on the twin's core that gives a probability for a hidden pixel from its
  surroundings (Krull et al. 2019; Laine et al. 2019, from memory). Teaching. It is also a form of idea 4.

**His answer,** of 6a: *"let's think about this. And yeah, I want that grain, I think. We probably don't want
smoothing if we are tyying to minimize interpretation. We want the simplest algorithms. Remember correlations between
outcomes. This is important to get the most probable. Research how this might happen. It seems like it would be a
different kind of metamer and it might even be a wavefunction, and we solve for amplitudes."* (It continues in
entry 11.)

**Correlations between outcomes** (from memory, being checked): drawing each pixel given all the others gives the
joint probability with its correlations (Geman & Geman 1984). The jointly most probable picture is not each pixel's
most probable value; the same paper reaches it by cooling the draw slowly.

**His answer, 2026-12-21:** *"okay but the cooling is a free parameter. I am open to this as an alternative to the
complex probabilities, but I still want to know the best way for things to combine with the process of zooming in"*.
And: *"If you have most probable pixels and you don't have a most-probable image as a sample from those values, you
didn't really sample from the distribution exactly did you?"*

**What the papers say (read 12-21):**
- Geman & Geman 1984 name the cooling as their own weakness: "The major practical weakness… we cannot truly follow
  the schedule". Their Theorem A needs no cooling: sweeps of pixel draws converge to an exact sample. Cooling is only
  for the one most probable picture.
- Besag 1986: each pixel takes its most probable value given the rest, in turn, until nothing changes. No cooling. A
  most probable picture near the start, not the global one.
- Pillow, Ahmadian & Paninski 2011 do not sample; they find the most probable stimulus and a Gaussian around it. The
  samplers are in Ahmadian, Pillow & Paninski 2011, which warns that pixel-at-a-time draws move very slowly when
  pixels are strongly tied. Their guarantee needs a log-concave posterior, which a deep twin does not give.

## 7. Along the line from closest to most real-looking

**His words,** of Blau & Michaeli 2018
([picture](../../../src/analyses/the-remembered-impression/pages/precedents/07-blau-2018-figure-10.png)): *"I like this.
Let's see what we can build"*; *"is na enlarger a real term and how does it relate to a denoiser and can we run
one?"*

**The term.** "Enlarger" is my word, and the darkroom's. The papers' word is a super-resolution network: small
picture in, large picture out, taught on pairs. A denoiser is taught only to remove noise, and can enlarge without
being taught to (Kadkhodaie & Simoncelli 2021): start from noise, denoise step by step, and put the small picture's
values back at every step. That is what doubling.py does, so we run one already.

**What we have:** the knob for this line. At each step the enlarger keeps part of the old noise and adds fresh noise;
the share of fresh noise is `STIR`, 0.5 in every run so far. **Smallest step:** the airplane's impression enlarged at
several shares, each with its own noise, one a file, judged by the twin.

## 8. Pictures by the twin and the painter together

**His words,** of Pierzchlewicz et al. 2023
([Fig. 3](../../../src/analyses/the-remembered-impression/pages/precedents/08-pierzchlewicz-2023-figure-3.png),
[Fig. 6](../../../src/analyses/the-remembered-impression/pages/precedents/09-pierzchlewicz-2023-figure-6.png)): *"this
is interesting. Those MEIs are amazing. Why do they use MEIs. We don't. What can we do with this?"*

**Why MEIs.** An MEI is the picture one cell answers most to; labs use it to show what a cell wants and to test the
twin in the animal. The paper's point is the method: made by plain steps on the pixels, an MEI is noisy; made by a
painter with the twin pushing at every step, it looks natural and drives the cells a little more, also in a second
twin of another build (their "Cross" panels: 1.14 and 1.10 times).

**What we can do:**
- The same machine with our goal. Their Fig. 6 holds a whole population's answers to a photograph: a metamer made by
  painter and twin together. Sprint 32 ran this once and the twin's push moved the painting 3.6%; the strength of the
  push was never varied.
- An atlas: the MEIs of our 1,074 cells made by our twin and our painter. It would show the textures the two can
  draw. Their lower rows are lattices, grids and dotted hexagons.

**His answer:** *"I think we should run this experiment as a part of research, just to see what it is for science
reasons"*. Approved. Beside it, the paper's own control: plain steps on the pixels.

## 9. Reading the twin

**His words,** of Elhage et al. 2022
([picture](../../../src/analyses/the-remembered-impression/pages/precedents/11-elhage-2022-figure-1.png)):
*"interesting. What can we do with this? If we can read our twin, what can we do with it?"*

- **9a. Sort the cells by what they read.** Each cell is a direction in the 64 channels; cells alike in direction are
  one kind. The lab's own work sorts readouts into kinds this way (Ustyuzhaninov et al. 2022, from memory). Nothing
  taught. It joins his earlier idea of kind and place.
- **9b. Find the twin's features.** A dictionary taught on the core's channels over the photographs (Bricken et al.
  2023), each feature drawn as a picture: the twin's vocabulary of textures. Teaching, small. Not found in print for
  a twin of cortex.
- **9c. Steer by a feature.** Turn one feature up and remake the picture (Templeton et al. 2024). This is the
  steering idea 5 lacks, from the twin and not from a person.

**Against:** the paper expects the least of this packing in early vision.

## 10. Zooming with one twin, metamers stitched

**His words:** *"Okay I have an idea. Rather than training multiple networks, how about we synthesize neural activity
of the mouse reading the image in different sizes and then generate different metamers that we stitch together. I
don't think we would use a metamer from the image. I think we might use regular metamers, use them attentionally,
and then use a part of that to zoom in and we should a new crop in the dimensions of the twin. This would be an
upsampling technique of sorts"*.

**My reading (mine):**
1. The twin reads the image whole at 36 x 64, and reads parts of it enlarged to fill 36 x 64: the mouse nearer.
2. Each reading's activity gets a regular metamer at 36 x 64, started from the blank screen, not from the image.
3. The metamers are stitched into one larger picture.
4. Attention chooses a part; that part is enlarged to the twin's 36 x 64 and read again, for a new close-up.

**One question for him:** in step 4, is the part taken from the image at a larger size, or from the metamer just
made? The second can go on zooming without end; the first stops at the photograph's 144 x 256.

**What we have:** the twin reading 36 x 64 close-ups of an enlarged impression
([close_up_drafts.py](../../../src/analyses/the-remembered-impression/close_up_drafts.py), 12-19); places of attention
chosen by the twin ([where_it_attends.py](../../../src/analyses/the-remembered-impression/where_it_attends.py)); the
regular metamer recipe of the report. **New:** regular metamers in place of impressions, the stitching, and reading
a part again. The twin is only ever used at the size it was taught, which the bigger twin could not say.

**Precedent** (from memory): a picture built from glimpses at several zooms (Larochelle & Hinton 2010; Mnih et al.
2014); overlapping views joined by agreement (ptychography).

**Smallest step (mine, refused):** two levels, the airplane whole and its four quarters.

**His answer:** *"No I don't want the zoom at two levels. I would start with scales on my upsampler - but tile
centered on the attentional cloud in some way so that, for instance, the face of the lemur is covered at the next
scale, and do that recursively. But how do we combine them? How did the painter do it? What is the simplest way? It
probably involves the denoiser? Imaging we denoise each scale. The top level has the most cohesive view, but the
least detail. Things will be placed wrong but have the feel. The other scales will be more accurate, but less
cohesive, and presumably they will have some sort of seam. We would probably want a few scales ti get a big image.
At least 4 doublings. And we do want to use an image in the test. Ah we might even want to train a twin with all but
one of the test images, so they are all seen, yet the test image we use is new. Let's try that as the twin and use
the lemur. How do we choose which one we want to use? Maybe look at the neural activity for each test image, average
them, and just take the one closest to the average in Euclidean distance. Remember that we use the regular metamer
for this. Let's do new lemor and airplane. We'll have one trained that is new but past ones have been seen before.
And we'll have one where the literal activity has been seen before by the network. Good pair"*.

**The design as he gave it:**
- Scales on his upsampler, each next scale a tile centred on the attentional cloud, so the lemur's face is covered
  at the next scale; recursively; at least 4 doublings.
- A test image. A twin taught every test image but one: **floor-no-map-three-knobs-lemur-new**
  ([the_twin_lemur_new.py](../../../src/analyses/the-remembered-impression/the_twin_lemur_new.py)).
- The pair: the lemur's eye, new to that twin; the airplane, whose very trial it learned from.
- The lemur's trial: the one nearest the average of its trials (my reading of "which one": which trial).
- The regular metamer throughout.

**How the scales are combined: open, his question.** What I answered:
- How the painter did it: the coarse picture is held exactly, every 2 x 2 of the finer one has the coarse pixel as
  its mean, and the painter draws the rest in windows slid over the picture, so there are no seams.
- The simplest for tiles is the same rule with no painter: each tile adds only what is finer than the level above
  it, band by band across a seam (Burt & Adelson 1983, from memory, being checked).
- His own picture of it: denoise each scale; the top is cohesive with the least detail, the others more accurate
  with seams.

**My disagreement, said once:** an enlarged part is smooth and the regular recipe smooths again, so I expect real
detail for two doublings (the photograph is 144 x 256) and none in the last two. To be run as he says and looked at.

**First step, done 12-21** (run-20261221-1550-new-and-seen;
[new_and_seen.py](../../../src/analyses/the-remembered-impression/new_and_seen.py)): the twin taught on 11,584 trials,
the lemur's 10 trials in each recording never seen, validation correlation 0.4507. The lemur's trial used is 2653,
the nearest of its ten to their average. The six pictures, 576 x 1024, are in
`src/analyses/the-remembered-impression/pages/new-and-seen/`.

| | The lemur's eye, new | The airplane, seen |
|---|---|---|
| Error left by the regular metamer | 0.78 | 0.43 |
| Error of the photograph itself | 0.99 | 0.54 |
| Metamer's pixels beyond the screen's black or white | 16.0% | 13.8% |

The error is the mean over cells of the squared difference, each cell in its spread; 1 is a cell's whole spread.

**His answers, 2026-12-21.** Of my reading that "which one" meant which of the lemur's trials: *"correct"*. Of joining
tiles band by band (Burt & Adelson 1983): *"this wouldn't work. I expect the metamer to be very different because the
zoomed in page would have to be by retinotopy and the metamer can have a lot of distortion. It's not clear how to
stitch them. We have to think"*. Of the pair's metamers: *"we obviously will have to trust the higher resolution
metamers more. Have to think about that."* Of my prediction that the last two doublings would hold no detail: *"you
forever are trying to take a picture of the photo and not the experience… That nothing might literally be the thing I
want mixed in."* The prediction is withdrawn.

**A thought of mine, offered 12-21, not run:** never stitch finished pictures. One big picture; each view (the whole,
each tile at each scale) is one factor, the twin's probability of that view's activity. A finer view puts all 1,074
cells on a quarter of the area, so it says more there, with no weight chosen. This is the structure of Fourier
ptychography (Zheng, Horstmeyer & Yang 2013: one object solved so that every overlapping view agrees, about 65%
overlap; [picture](../../../src/analyses/the-remembered-impression/pages/precedents/3h-zheng-2013-figure-1.png)).
MultiDiffusion (Bar-Tal et al. 2023) reconciles overlapping views at every step of a denoiser.

## 11. Probability amplitudes that generate metamers, and combine the scales

**His words:** *"It seems like it would be a different kind of metamer and it might even be a wavefunction, and we
solve for amplitudes. Is there any research that might help us produce such a probability amplitude metamer? It's
interesting, The max probability would be related to the modulus and the phase would control the distribution and
then we can do a most probable with variations at the phase level"*. And: *"We have the exploration into probability
and probability ampltides that generate metamers. This can be a tool to combine images at different scales? So that
could relate the two projects. This will require research to find relevant results that might help us generate the
amplitudes. We need to feel like we are doing the right thing. It might help to solve for a probability metamer too,
because this might help us understand something in the middle. What is our form of phase? In my mind, diffraction
will end up being a texture, and this will be easy to upsample using microscopy techniques probably... Not sure"*.

**What I answered (from memory; a reader is checking each paper and fetching its picture):**
- Networks that hold a probability as a squared amplitude and draw pixel by pixel exist (Han et al. 2018; Sharir et
  al. 2020). Their phase is fitted and means nothing about cortex.
- **A form of phase that is ours (my proposal):** the phase of the picture's own waves. A cell that answers to a
  wave's strength and not its phase (Adelson & Bergen 1985) fixes the modulus and leaves the phase free. That is his
  sentence: the modulus holds what is most probable, the phase varies. Texture models are this (Portilla &
  Simoncelli 2000), and solving phases from moduli is microscopy's own problem (phase retrieval; ptychography joins
  overlapping views by solving phases until they agree), which is how it could combine the scales.
- **Unknown and first to measure:** how blind our 1,074 cells are to the phase of a wave.
- The middle step he names, a probability metamer, is entry 6a.

**The reading, done 12-21** (each paper opened; ten pictures saved as `3a` to `3j` in
`src/analyses/the-remembered-impression/pages/precedents/`):
- **Nothing found** that treats a metamer, or a stimulus posterior from an encoding model, as a probability amplitude.
- **Phase does nothing while the picture is read one way.** Cheng, Chen & Wang 2018: "phase information which is
  however irrelevant to probabilistic modeling of the dataset". Hibat-Allah et al. 2020: "sampling from the square of
  the amplitudes is unaffected". Han 2018's wavefunction is real. Glasser et al. 2019: complex numbers buy
  compactness. In the physics papers the phase is set by an operator that mixes configurations (my inference).
- **His sentence, 12-21:** *"Isn't phase just a way of keeping track or correlations between pixels with some kind of
  locality?"* The published local form: Portilla & Simoncelli 2000's cross-scale phase statistics, which "distinguish
  edges from lines" and carry shading
  ([figure 8](../../../src/analyses/the-remembered-impression/pages/precedents/3d-portilla-2000-figure-8.png));
  Zhang & Mallat 2021's phase covariances, which close the bubbles a modulus-only model leaves open. **So Portilla &
  Simoncelli do not leave phase wholly free** (a correction to what I wrote above): only the absolute phase is random.
- Mallat, Zhang & Rochette 2020: "a rectifier then acts as a filter on the phase". The twin's units are of that kind.
- Adelson & Bergen 1985 is motion energy in space-time, not still pictures. For mouse V1: Niell & Stryker 2008 find a
  bimodal F1/F0; Ding et al. 2026 place V1 cells between simple and complex.
- Nelson's form (1966, 1967): the score climbs the distribution, and the phase is the potential of a flow along it.
  Explicit for physical wavefunctions (Orlova et al. 2023); no paper found for a denoiser of pictures.
- Scale invariance (Field 1987; Ruderman & Bialek 1994) is shown for coarse-graining, which is stepping back. It is
  not a statement about an enlarged crop.

## 12. Noisy metamers, and a denoiser taught on them (2026-12-21)

**His words:** *"I like the idea of noise started metamers, almost as if starting from the noise one sees with eyes
closed, the grain might get removed in the denoise process. Noisy image to noisy metamer is a kind of interesting
denoising task. I wonder what happens. More of a curiouslity but I would like to see it"*. *"Perhaps you create noisy
metamers with different noise starts, you don't have something?"* *"Want to see noisy metamers. We need the simpler
algorithm."* *"The noisy metamer would be from blank, no smoothing. We can compare to ones with different amounts of
noise in all its form - different contrasts too"*.

**His denoiser:** *"What about this as our denoiser. Get neural activity for an image, and generate our noisy metamer
from blank with lots of steps. Does this produce a sensible noisy image? And do nots of starts from different abounts
of noise. Think of the blank as canonical noise. Train that denoiser. And then for a test trial, generate the blank
noisy metamer and run it through the denoiser. Does this correct something in an epiphenomenal way? It may seem weird
to run the noisy metamer through starting with blank, but the idea is that they are all noise, we chose a canonical
one. Something like that"*.

**His name for it, and what he expects:** *"I would call it canonical denoising. Choose one noisy thing as the
target, have a bunch of other versions of the noise, and see if it can accidentally learn the non-noise structure just
because the network can't generate the noise precisely"*. *"Do you see how I want the noise removal to be
epiphenomenal."* Later the same day: *"Is there a name for this noisy to noisy mapping? IT is more like a universal
generalizer. It finds the generalization across a universe of noisy examples, or at least that's what I expect it will
do. It is like a microscopy technique"*.

**The name in the literature:** Noise2Noise (Lehtinen et al. 2018), and in microscopy cryo-CARE (Buchholz et al. 2019)
and Topaz-Denoise (Bepler et al. 2020): cryo-EM movie frames split into even and odd halves, one half taught to become
the other. Topaz's is taught across thousands of micrographs from many microscopes, their "general" model, the
nearest to his "universal". Where his differs: their target is fresh noise each time; his is one fixed noisy picture,
the canonical. I found no name for that.

**Precedent:** gradient descent from white noise as a sampler of the pictures that satisfy a set of constraints
(Bruna & Mallat 2019,
[figure 5](../../../src/analyses/the-remembered-impression/pages/precedents/3c-bruna-2019-figure-5.png); Mallat,
Zhang & Rochette 2020: "a gradient descent… will reconstruct different signals for different Gaussian white noise
initializations"). Their warning: the draws land in the right set, not evenly over it.

**My reading of the denoiser (his to correct):** for each trained trial the canonical picture is the noisy metamer
from blank; the others are the same trial's metamers from noise starts. Taught: a noise start's metamer in, the
canonical out. At test, the canonical goes through.

**First step, run 12-21:**
[noisy_metamers.py](../../../src/analyses/the-remembered-impression/noisy_metamers.py): the regular recipe with its
smoothing off, from blank and from white, 1/f and binary noise at four contrasts, two draws, 1,000 and 10,000 steps,
on the new lemur and the seen airplane under floor-no-map-three-knobs-lemur-new. The forms and contrasts are mine.

**His system, said while it was being made:** *"Remember that the system we generate will take a train or test image
as input (that is the input) generate the blank metamer behind the scenes, run through the canonical denoiser and
ideally return something like a metamer of the input but with interesting features. It likely won't look real at
all! Let's innovate. It is an interesting metamer generation process"*.

**His next step for the zoom:** *"The zoom might just be the way to add more training to the canoncial denoiser to get
scales. Generate neural activity with the twin and then make more training images in the normal way, enlarging the
test set. We can try this in subsequent experiments"*.

**Taken up as Sprint 33, "Canonical Denoising"**, with a zoom enlarger inspired by the painter; his next sprint is
"probabilistic denoising". The work is in
[the sprint's chapter](../projection/33-sprint-33--canonical-denoising.md).

## 13. A long exposure of the blank screen, the twin fine-tuned as it proceeds (2026-12-21)

**His words:** *"A question to answer when you get a chance with some research. What does fine tuning mean? I am
interested in dynamic fine tuning of the twin as part of photographing experience. But I am not sure what cognitive
process it might represent. How does it different from just continuing training a network with a new dataset?"*
After my first answer: *"WE are taking a photo of one trial. It is not a photo otherwise. You didn't fix the training
set in your interpretations so your interpretations are meaningless. You can only interpret something relative to teh
data"*; *"And they are constrained by taking a photo"*; *"I'm talking about dynamic fine tuning within a photo"*; *"In
the process of capturing the picture. It might now have a use but it might"*. Then: *"No I don't think you have fine
tuning yet within a dataset. We'd probably have to do it with the spontaneous data, though a hypothetical photo with
the 10 test images might work. So maybe we can switch to a network that takes a picture of the blank screen. Since
the mouse is still for the whole thing, we are effectively collecting light for one continuous image. There can be
dynamic fine tuning of the twin as we proceed through that. Maybe we can find a way to use all the neural data, not
just the overlapping data"*.

**My reading (his to correct):** the spontaneous recording is many frames of one scene, the middle-grey screen. One
picture is solved so that it agrees with every moment at once (as ptychography's one object agrees with every view;
nothing averaged), while a small change of the twin for each moment drifts smoothly through the recording: the
picture is what is seen, the twin's change is the seer's state. The lemur's ten trials are the same shape, ten frames
of one scene, on data we have. A photo inside one recording needs only that recording's cells, not the matched ones;
a cell seen only with the grey screen has no readout learned from photographs, and whether the exposure can teach it
anything is to be tested.

**Relative to the data:** his third twin (DOI-, three-recording match) learned 100 spontaneous samples as the grey
screen, so an exposure through it takes those for granted.

**Precedent:** within a photo, the instrument recovered with the image: Ou, Zheng & Yang 2014 (Optics Express,
doi:10.1364/OE.22.004960),
[figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/4e-ou-2014-figure-1.png) and
[figure 3](../../../src/analyses/the-remembered-impression/pages/precedents/4f-ou-2014-figure-3.png): Fourier
ptychography solving for the sample and the microscope's own aberrations together. Within an exposure, frame by
frame: cryo-EM's movie mode, drift estimated per frame before the frames build one image (MotionCor2, Zheng et al.
2017; dose weighting, Grant & Grigorieff 2015; from memory, not yet opened).

**Order, his:** after Sprint 33's denoiser and his simulated scales.

## 14. Bigger inputs and outputs: the upsampling in the network, seeds as inputs, the N x M mosaic (2026-12-21, night)

**His framing:** *"We are creating more sophisticated networks with bigger inputs and outputs."*

**His words, in order:** *"Can you upsample the noisy metamer? That way we can make the target big!!! Maybe upsample with
noise! And then adding simulated zoom to the denoiser would be like making it scale invariant"*. *"I want the upsampling
to be in the denoiser. We are doing noisy to noisy so no reason we can't make bigger."* *"Can you find a modification of
Guth to upsampling? ... we might learn ways to get different types of artifacts"*. *"Knobs that make different types of
artifacts are intersting. Maybe, if it upsamples in powers of two, you can just add the actual pixels of the smaller
metamer as the target yer the thing learns to somehow upsample too. Is there such a thing as the target having a blank
that is read as empty, meaning not a value the network reproduces?"* *"A target identity, like zero. The existence of
the absence of value built into the architecture of the neural net, which necessarily would cause interpolation"*.
*"What about an upsampler which takes N inputs, one from each seed, and has one big target, the result from one held out
seed. Double one of the seeds so you can have a hold out. Have the inputs randomized so there's no correlation between
input and seed. Does this make a sensible denoiser"*. *"N x M input, with N * M seeds. And then the output as the size of
the concatenated size of all of them. And you can architect that as if they are independent in some way, or just treat
them as the input to the denoiser!"*

**What I make of them (his to correct):** each answers where a bigger picture's new pixels come from. From random noise
(the upsample with noise); from the network's architecture (the knobs, each way up its own artifact); from nothing (the
blank target: the network is never told, the interpolation is its own); from the other seeds' agreement (a held-out
seed the target: Noise2Noise across seeds, his consensus taught); and from every seed's own interpretation, each kept at
its own place (the mosaic). The mosaic is the only one with no averaging anywhere, and it meets his test for an
enlargement ([entry 1](#1-an-upsampling-that-converts-uncertainty-into-texture)): where the seeds agree it is flat, where
they disagree it has fine texture, so its detail changes with the twin's uncertainty and is the twin's (the spread of
independently taught networks as their uncertainty is standard: deep ensembles, Lakshminarayanan, Pritzel & Blundell
2017).

**Precedent:** Shi et al. 2016, the sub-pixel layer: r squared channels shuffled into a picture r times bigger
([figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/6g-shi-2016-figure-1.png)); Wronski et al. 2019, a burst of frames offset by fractions of a pixel merged
onto a finer grid ([figure 4](../../../src/analyses/the-remembered-impression/pages/precedents/6f-wronski-2019-figure-4.png)). Where his differs: our seeds sample the same places, so
the finer grid holds their disagreement, not finer sampling. The blank target: Noise2Void's loss at chosen pixels only
([figure 3](../../../src/analyses/the-remembered-impression/pages/precedents/6b-krull-2019-figure-3.png)); a transposed convolution is zero insertion
([Dumoulin & Visin, figure 4.5](../../../src/analyses/the-remembered-impression/pages/precedents/6a-dumoulin-2016-figure-4-5.png)).

**The next morning (2026-12-22):** *"We could chanhe how we choose the canonical. Find the one that looks most like the
average as the canonical. You only use the average."* *"If we have a lot of seeds, I would have randomness in the metamer
chosen as canonical, and not be afraid to reuse the same data with a different canonical, choosing based on distance from
the average as somehow related to a probability that favors being close to the average but also gives novely"*. *"What
about my N x M one to one big image that has the same dimensions. So I guess it would be a square number of seens. I like
that one for some reason. Doe sa denoiser care about order?"* *"I wonder how much pixel order matters in the input! But if
it does, what about a 3D input of options to a 2D input that has the same number of pixels as the 3D! That's a good second
option and maybe more honest"*.

**Taken up** in Sprint 33, parts 10 and 15 to 21 of [the sprint's chapter](../projection/33-sprint-33--canonical-denoising.md).

## 15. Perception as an upsampling that makes up texture: the null upsample, every seed in, one picture out (2026-12-22)

His words, in the order he said them, after the report on the first denoisers (all taught on one seed's set):

*"Basically everything in the report was wrong. This means you just trained the network badly. If we have to try again, try
close to the average of the neural activity as the canonical, with randomness as a function of distance for this first pass.
Replace what is in there with teh corresponding figures because I like the analysis, it just had no opportunity to
generalize across seeds"*.

*"yeah we want much bigger images, not doubled. Just upsample by turning eqch pixel into four equivalent ones. How did I
not think of this. That is the null upsample. You can square the size that way right?"*

*"YOU ARE NOT DENOISING!! WE ARE USING THAT AS A TECHNIQUE TO STUDY THE PERCEPTUAL ARTIFACTS WE MIGHT FIND! We know
that we won't get a perfect image. You do know that perception is like an upsampling procedure that tricks us into thinking
there is resolution where there is not. It makes up textures. What sorts of techniques might force the network to make up
textures?? Put some research into it"*.

*"Big needs to be bug guys. I want to see artifacts from different methds and I want to see images mostly made of them. No
smoothing. Smoothing is failure. Think of the painted airplane. Stare at it and see why I love it"*.

*"are you sure??? Make sure the edges of the blocks are not overlapping. You can make big images that are off by a lot. Make
that the upsampling."*; *"I gave you the null upsampling, just turn pixels into 2x2 blocks. But you can decide to do that
differently to get shifted pictures"*.

*"So read my last threemessages together, stare at the airplane, and give me a non-smoothing upsampled canonical denoiser. I
set you to Fable to get some innovation but please be clear about the goal. We are photographing experience not reality. And
experiences seem WAY more detailed than the reality of the photons. They have a whole extra dimension!"*

*"Also, we need to generalize across seeds. Why not take all the seeds as input and produce one output? Can we generalize
Guth for that?"*; *"No point in having a bunch of outputs. In the training, you can figure out the best thing to do. I would
say just choose the target using the method of choice and double one of the inputs"*; *"Need no bias on which seed is doubled
and where the doubles sit in the input"*.

**Taken up** in Sprint 33, parts 22 to 25 of [the sprint's chapter](../projection/33-sprint-33--canonical-denoising.md): the
canonical painter. The first big pictures made of the painter's own marks at every scale are the mountain and the lemur
held at 8 x 8 (`src/analyses/the-remembered-impression/pages/canonical-painter-held-8/`).

## 16. Twenty-five seeds woven, a zoom by coin toss, the honeycomb and the radial (2026-12-22, midday)

His words:

- **Twenty-five seeds, 5 x 5:** *"I would like to see more seeds. What about 25 seeds to create one image sxs bigger? What if
  you make one 5x5 input with all 25 seeds versus some sort of stack. Does the denoiser have any chance of working on the 5x5
  inpute? Could be like cortical regiones."* Of the stack, the square of whole pictures and the weave (each of the twin's
  pixels a 5 x 5 block of its 25 seeds' values): *"Let's try all of these a bit just to see what artifacts develop. I assume
  we will have 5x5 pixels woven"*.
- **Judging a big picture, without averaging:** *"maybe do that for all or sample of the 25 of the of the 5x5 pixels, to see
  if they are all metamers. That might be a fair assessment. I prefer something like that to averaging"*. Mine, the plain
  statement: unweave the picture into its 25 small pictures, one place of every block each, and ask the twin of each.
- **The zoom, by coin toss:** *"can we simulate zooming in 2 levels by choosing different scalles (random 1/4 of an image,
  random 1/4 of that) where the activity is simulated with the twin, metamers are generated from that"*; corrected:
  *"sometimes we go in one scale, sometimes 2 randomly, in some proportion (cointoss whether to run through the network or
  zoom maybe?) means we need bigger images so the zoom is detailed"*; *"we make it 0x, 1x or 2x bigger. With the coin toss
  algorithm, we can even keep going. Is there research on this?"* Before it: recorded activity beside simulated, *"for a
  little bit, to prove that we are getting something good"*; and not until stack, square or woven is agreed.
- **Radial, and the honeycomb:** *"Can we do a more radial rather than square network configuration?"*; of round spots for
  square blocks, *"I like this idea. It's not quite a null upsample with round. I can almost imaging a honeycomb upsample.
  Not sure how I feel because it's more subjective. If we do the radian organization, can you explain more how that works?
  I am very interested in this and it's visual cortex inspiration"*.

**Later the same day, his decisions:**

- **Radial is the route:** *"we are doing radial instead. I like that idea. Note the neuroscience inspiration in the
  report"*; *"Twins as cortical regions with the radial layout - based on visual ares"*. Stack, square and woven are set
  aside.
- **The honeycomb upsample:** *"okay let's do thsi"*.
- **The coin:** *"could be more depending on the coin toss. The coins naturally constrain this. You can do a biased coin or
  another curve for the probability if there is a natural solution to this that's better than mine"*.
- **A zoom as a shift on the cortex, and the mouse's finer region:** *"perhaps be inspired by this"*.
- **Seeds are selected:** *"When creating seeds, throw away ones that are worse somehow. Select for good seeds"*.
- **The reasons, in professional form:** *"Remember to express the visual processing inspiration of the canonical denoiser.
  The target is noisy too. That is essential. Experience feels high resolution compared to the input. That is the
  upsampling."*
- **The pictures to beat:** *"Show that mountain with its texture. The lemur with its eye (those were the one-seed ones that
  we have to beat)"*.

What we have: the photographs as shown, 144 x 256, two zooms of real detail (`as_shown.py`); five seeds; the at-once
network. The smallest steps, the expectations written before, the precedents to read and what needs his word:
[Sprint 34](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md).

## 17. The network he described: 25 seeds in, 5 times out in one step, the best metamer the target (2026-12-22, afternoon)

After rejecting the woven square (*"Woven is too pixelated to be a solution. Can you keep exploring for something that
doesn't look like simple artifacts?"*), his words:

*"Let's review what we want the network to have. I want it to have 25 seeds and I want there to be some sort of test of the
quality of a seed. I want the output to be 5x the individual inputs so there's the same number of pixels out and in. That
has to be good for some reason and you can explain to me why it might. In training, is there a way to test for the best
metamer? Reinvoke maybe? I don't like correlation with the input. No input should be known to the denoiserr. The natural
value is the one closest to replicating the neural activity I think but test that. That generates a unique metamer to use
as a target. I want you to test this. I want the one step jump to 5x zoom. I am interestedi in the textured artifact that
was developing witb the stack, but I want artifacts that we believe represent real texture or uncertainty in the
statistics. We like scale invariant patterns like fractals. I want different scales in the training. And I want you to run
studies. I want you to keep track of your experiments in a report becasue this is a complex space to explore"*.

*"Will scale invariance provide texture? Can we get rid of network structure artifacts? Is there research and existing
networks with insights to help? Are we always doing the simplest neuroscience inspited thing?"*

The ideas in it, each his:

- **As many pixels out as in:** 25 seeds of 36 x 64 in, one picture of 180 x 320 out.
- **The target is the best metamer:** the one closest to replicating the recorded neural activity, found by giving the
  metamers back to the twin; one a trial, never an input.
- **A test of the quality of a seed.**
- **Real texture or uncertainty, never a simple artifact;** scale-invariant patterns, like fractals; different scales in
  the training.
- **The simplest neuroscience-inspired thing,** asked as a question of everything we build.
- **Studies, tracked in a report,** because the space is complex.

**Later the same day, of the plan itself:** *"AM I asking for the best of the ideas? Does it feel simple? I like the radial structure as an idea. I also
like scale invariance so hopefully we can get that in training. Do we want different scales weighted evenly? Research and find papers / figures to see
what the literature says about all of this"*; *"Include that in the sprint and in the report"*.

- **He likes the radial structure as an idea,** and scale invariance, got in training. In the literature the two are one: laid out by direction and
  log distance from a centre, a zoom is a shift (Schwartz 1977; Esteves et al. 2018). In the mouse, many visual areas are ordered around one centre
  (Fahey et al. 2019, a preprint from the Tolias and Reimer labs).
- **His question of the weight of each scale:** the literature's even is one weight for each doubling; his fair coin halves it at each depth. Both to
  be trained and shown.
- **His two tests of a plan, to ask of every plan from here:** is it the best of the ideas, and does it feel simple.
- **The twin in training, his, that evening:** *"I thought we were both using this as a way of choosing targe and adding it as a part
  of training"*. The twin's reading chooses the target and is part of the loss: each small picture of the network's output, read by the twin,
  kept near the trial's recorded neural activity. It answers his *"Reinvoke maybe?"*.
- **The scales, his, later that evening:** *"We are doing the different scales. I think we should do the top scale from the neural activity and
  other scales simulated"*. The photograph whole is matched to the recorded neural activity; a zoomed view to the twin's prediction for it.
- **Where it ends, his:** *"Remember that ultimately we are going to take a picture of DOI+"*; *"But for now, we are just making it a great
  microscope for DOI-"*.
- **The report's name, his:** *"A Microscope for Metamers"*, with a subtitle that says why a noisy target is chosen and not a denoised one.
- **The code we agree on:** [twenty_five_seeds.py](../../../src/analyses/the-remembered-impression/twenty_five_seeds.py), written for him to read, never run.
- **Seeds equally good and different, his:** *"Is there a way to push the seeds to be equally good, but different from each other?"*; *"That's a way to have
  them capture different aspects of the image right? Almost like different visual areas. Some sort of simultaneous training of 25?"* All the seeds
  trained at once, agreeing on the recorded trials and pushed apart where the recordings are silent (Study 9 in the sprint).
  The visual areas are his analogy: *"No, an analogy ... Nothing here is really neuroscience. It is inspired like a convolutional neural net"*.
- **Pinned, his: each seed its own band by design** (*"put a pin in this but for now, we stick with seeds because that is the published version.
  I like it though"*).
- **That night, the texture his vision fills in, his:** *"When I see, I see that my vision interpolates with textures that have a texture metameric
  effect. They look like the thing and capture fractal properties especially as a way to express natural statistics, but they are not literal. I would
  expect the denoiser to fill in the less salient parts of the image (we found a way to see what the twin likes to attend to we think) with those sorts
  of textures if trained in a biologically inspired way. FIdn research on those kinds of textures and that type of interpolation. What cases it? I was
  hoping the zoom across scales would do it, and maybe the radial architecture"*; *"I was hoping that pushing the seeds to capture unique aspects of the
  image would mean texture is more prevalent in some"*.
- **Every seed the best sometimes, his:** *"We need to keep an eye out for all seeds being selected as the best sometimes. If not, our algorithm for
  selecting seeds is not choosing equivalently good ones. They each should be good for diffferent images"*.
- **The report's name, his, that night:** *"rename your report andtitle and anythign else to Metamer Microscopy"*.
- **The subtitle, his:** *"Denoising as a consensus mechanism can increase the resolution of a metamer"*.
- **Freedom, his:** *"ours are noisy though. You are using the noisy metamer generation to avoid arbitrary smoothing right?"*; *"I thought we use the
  SIMPLES metamer technique which starts blank but does no smoothing"*; *"Confirm that we agree on the generation technique and lets address these
  concerns. How do we give freedom?"*
- **The target among the inputs, his:** *"do we want to include the target in the source in a random place? Kind of odd but it is the most natural?
  It REALLY would show that the target is arbitrary. What effect might it have?"*
- **Then, of that answer, his:** *"I need it to generalize so this is a bad idea. Do we use the second best metamer as the duplicate? What choice makes
  sense. No doubling the target"*; of 24 in: *"Feels a bit odd though. How does it not care? Feels like averaging must be involved... I can't imagine it is
  good to train with less than are used"*.
- **A feed, his:** *"What about a recursive denoiser that can generate 25 noisy options that can be run through, like a feed"*.
- **Freedom until constraint is proved, his principle:** *"I like these ideas but we need an elegant self-evident algorithm. Freedom until constraint is
  proved is a principle"*; of freedom where seeds disagree: *"do we do this with weaving? Weaving would show which pixels naturally disagree"*; *"Is this
  all a part of the metamer algorithm? Come up with the simplest thing and present it to me. Let's see if we can make something nonparametric"*.
- **The ask, his:** *"Propose a really self-evident way of generating metamers that feels as non-paranetric as possible and uses the actual image
  nowhere. See if you can find one you truly like. Maybe it is based on microscopy. Maybe biologically inspired. But simple like my null upsampling. We
  can explore weaving, freedom etc... but it needs a principle that makes it unique"*. My answer builds on his idea 10 above (a part of the metamer,
  not of the image, zoomed again): [Sprint 34](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#look-from-afar-look-closer-assume-nothing-2026-12-22-night).
- **The old PDFs, his:** *"Delete the old pdfs we don't want to confuse people"*. Done.
- **Self-evident like 1/f, his, of my look from afar and look closer:** *"Not self evident. 1/f is. This is a ton of free variables ... fix this and
  anything else that is similar to this in your response by generalizing. The result is a non-parametric and self-evident recipe that solves our
  problem"*.
- **Quality into the network, his:** *"if this is a risk then organize all the images by quality. We can even pass the reinvoke in as an extra input if
  we want I suppose, or architect the network to take them in order ... We tell the network what we think good is, but still organie the network
  where possible to take from all of them. Putting the metric in gives the network a distance to work with"*.
- **The zoom with no resampling, and the anchor in distinction, his:** *"DO you have fine tuning of simulated zoom with training of full, with the fine
  tuning constrained and interleaved will full size again? (you can draw from 1/5 and use the normal if it is closer enough to the top. And use 1/f
  values that require no resampling of the image. Did we think constraining distinction with the pre-fine tuning result might be a useful way to keep
  changes reasonable for fine tuning"*. The zoom is in the code; the anchor is proposed:
  [Sprint 34](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#the-zoom-with-no-resampling-and-the-anchor-in-the-mouses-terms-2026-12-22-night).
- **The inputs in order, never the metric, his:** *"I'm note sure about distinctness calibration. Are we ording the results now by something - the
  reinvoke or whatever we use as a metric? I think that might be a good idea. I don't like passing in the metric. And then isn't it easier to know what
  matters for an image?"* In the code: best first by the reinvoke.
- **What is internal, his:** *"The twin is our canonical mouse for fine tuning. It is not weird to synthesize data, you are trained like that. The twin
  wouldn't need a microscope if it contained the image. The image has been input through the mouse. I am concerned that you don't know what internal
  is"*.
- **Freedom in the model, his:** *"We have that option, we have fixed seed, and we have random. Based on what you know, is any of these (or another
  self-evident one) more conducive? We have freedom as the default. Is there a freedome based option? Are we putting freedom in the model as needed?"*;
  of stopping metamers: *"Should metamers be stopped at max reinvoke or something? However they are graded, do we go up to 1000 and choose the best?"*.
  Answered in [chapter 42](42-metamer-microscopy-the-design.md#freedom-in-the-model).
- **The hold, the weave, no choice of target, his:** *"of course that's better. I was thinking that was what the null does. What does it mean to leave
  them free?"*; *"Another way to do the target - do a random weave. Take the 25 and associate them randomly. That will create a crazy upsample. Just an
  idea. For you to evaluate and explain the effect to me based on research. Is that a form of noise? That could be the upsample. All 25? That would be
  very elegant"*; *"I'm okay with the 5x5 hold or the no target random weave. They feel like two opposite sides. One has more freedom, the other has
  noise in place but is more self-evident in that there is no choice of target at all!"*; *"Ranking? I think we do away with that but maybe we can to
  tests where seeds are fixed versus random ... If they truly represent different kinds of features, maybe its good to knwo where they are"*; *"Where
  the network left off seems like the self-evident one?"*. In the code; evaluated in [chapter 42](42-metamer-microscopy-the-design.md#his-questions-of-2026-12-22-night-and-my-answers).
- **Fine-tuning that keeps the first result, his:** *"Where do fine tuning rates start. You can give it a synthetic discount, but I don't know a
  principles way to do that. You can also chekc to see if the resolution is being improved. What are heuristics for fine tuning where you don't want to
  lose the intiial result but want to... text it or color it etc..."*; *"Of if we do the random one, I would use the same trial over and over if you need
  lots of steps"*.
- **His mosaic, and the best if unbiased, his (late night):** *"the random pixel means it only sees 1/25th of each image. Assign those so its exactly
  1/25 of each, in the right position, with uniform distribution of a location being chosen per seed. THis is a very strong result> Self-evident. No
  need to choose a canoncial even. I worry that it is harder to generalize but itsn't it more free? We find denoising happens by accident. Might the
  lemur happen by accident in thic case? Or do we just want the best one? ... It's hard. Test both but my gut says 'best one' is best as long as it's
  unbiased"*; *"Do a last bit of research on these different choices to see if figures from papers can weigh in"*. The `mosaic` arm and the unbiased
  check, in the code; evaluated in [chapter 42](42-metamer-microscopy-the-design.md#his-questions-of-2026-12-22-late-night-and-my-answers).
- **Natural, the low frequencies from the real data, his:** *"remember tha twe want natural, so 1/f with the low frequencies driven by the real data and
  you can make that bin big"*.
- **The texture dial, his:** *"I really like the idea of a texture dial. But how do we know what the right one is? I like that dial a lot. Please
  explain it"*; of keeping the checkpoint by the real check, *"8 is good, I agree"*.
- **Uncertainty and pattern in duality, his ruling:** *"No! I want uncertainty / pattern dualoty. What is unknown is left free to be represented as pattern. Pattern and uncertainty are in duality. To interpolate with a lattice or a fractal is a way of resolving uncertainty. It has a blank average or a simple average at soem scale but at another scale, it say something about what is supposed to be there. Do you understand? And I want that information to come from what's in the twins. We chose our seeds to be different on purpose so if one is tmore of an outline accurate twin, or more of a single object placement twin, we want that information to be used. Hence twins might be like visual areas. But when there is no best, we want incertainty to be free to be drawn as a pattern, thus controlling the thing that averages away easily as a slightly higher spatial scale. I hope this finally makes sense. And we see from the other session that DOI encodes the creation of patterns. It is definitely in the twin for sure!"*; *"So with that said, how would that clarify your principles to make self-evident choices"*. Written as a ruling in
  [chapter 42](42-metamer-microscopy-the-design.md#uncertainty-and-pattern-in-duality-his-ruling-2026-12-22-late-night).
- **Pegging what is random, his:** *"Okay so where are we. Keep writing up the plan. What seems random that might need to be pegged so something (like
  1/f or best, or something else)"*.

What I heard, my answers to his questions, the studies in order and the four points I was not sure I understood:
[Sprint 34, the current plan](../projection/34-sprint-34--twenty-five-seeds-and-the-zoom.md#the-current-plan-the-network-he-described-2026-12-22-afternoon).

- **The set hold, explained as pictures, his (2026-12-23):** *"Explain. It isn't self-evident to me yet and I can't see it. Sorting sounds pretty
  scary but I bet it makes sense. You have to explain the end result as images and their compositon, the inputs and the target"*; of the papers:
  *"self-evident can be because we want to give freedom to invent textures based on literature"*.
- **Radial, his:** *"Are we still radial? That was important for scale invariance and texture + scale invariance = fractal as a hypothesis"*.
- **Freedom from blank, his:** *"Can we scale the freedom of every input based on how close it is to blank? Anywhere in the metamer. I'm not sure
  what the self-evident falloff should be. Can you find a way of pinning the freedom of a pixel to the blank that generates it and working that into
  the architecture? Like, there must be a way to kind of say the backdrop is free - this might help clouds even be in the sky because the sky behind
  is free"*; *"How about that? Freedom over constraint. Help me do it"*; *"I am okay with a lot of the inputs being free but it has to be a property of
  the input"*. Worked in: [Photographing Consciousness 42](42-metamer-microscopy-the-design.md#the-set-hold-drawn-and-freedom-from-blank-his-2026-12-23).
- **The set hold as freedom, his (2026-12-23):** *"Yes set the hold as freedom. Please predict what you think the effect will be. Do we need
  anything except the freedom we are now giving it? You used to think radial was important to texture"*.
- **Reduce, his (2026-12-23):** *"Okay wait why is the weakest left out? We have 25 twins... If we have 25, isn't this 25 in and 25 woven
  together? Why can't we have some sort of radial architecture imposed on this?"*; *"Look at decisions I have made. Even the weave, thre freedom,
  1/f... same pixels in and out. Everything is the simplest thing. DO you see? What is arbitrary in your choices and what can be reduced"*;
  *"And only 1/25th of the target is constrained so the rest is free? Is that true?"*
- **The analysis he asked for (2026-12-23):** *"Okay here's what we do. Write me a rather thoughtful analysis of what I mean by self-evident and
  how I express it in my decisions. You will have room to experiment with options. You should catalogue them and explore the things most relevant
  to the goals. Prove that you understand what the constraints are, and I can give you the freedom to explore"*. Written:
  [Photographing Consciousness 43](43-what-he-means-by-self-evident.md).
- **His anchors (2026-12-23):** *"But, the result needs to be anchored to the most elegant thing. Remember that the seeds should capture different
  aspects of the images, we pusehed them. They would be selected as best more or less evenly. 25 is square so we can easily join them to scale, the
  input and output pixels are the same, fien tuning represents the synthetic data so we can constraint it, and 1/f helps scale, use larger images to
  zoom no upsampling, let the real neural data be the top of the 1/f so that it is in fine tuning, mosaic so nothing even needs to be selected as
  target, and tons of freedom where justified in input and output. Texture as uncertainty and scale invariance are desirable, and we want this to
  be a projection of the plausible experience of the mouse and not a denoised actual image"*.
- **His go (2026-12-23):** *"Go! Do the work. Build the thing and make us an amazing microscope for metamers. This is metamer microscopy, and we
  are trying to zoom in and focus on an experience eventually"*; then *"You have the box entirely"*.
- **Knobs on the microscope, his (2026-12-23):** *"THere was supposed to be a texture based knob that you made up somewhere. I liked this a lot. I
  am not sure what it means, or how it should be set, but I really like knobs on the microscope as long as the setting 1 for pos or 0 for positive
  and negative is the self-evident thing, and the knob truly represents a free parameter"*. **His rule for a knob:** its resting setting is the
  self-evident one, and it stands for a number that is truly free.
- **The knob on freedom, his (2026-12-23):** *"You said freedom was proportional. What if we put a knob on freedom that goes from proportional to
  distane from blank. Put an exponent on it and teh exponent starts at 1. Surely that's a knob thta controls texture right? Is that a complement to
  the knob you are referring to?"*; *"Or maybe you knob handles that already"*; *"So might they be complementary? Are those two knobs?"* My
  answer, mine: two knobs of one line, his the slope and the twins' say the level
  ([chapter 42](42-metamer-microscopy-the-design.md#two-knobs-one-line)).
- **His question of my set hold (2026-12-23):** of my line that his mosaic is back as the default, *"so this isn't what you recommended? You said
  it was essentially that"*. It was not: the set hold holds all 25 numbers of a tile, his mosaic one.
- **The mosaic against the best, his (2026-12-23):** quoting my line *"your mosaic: each place one input's own value, each input 1/25 of the
  places, dealt anew each example"*, he wrote: *"please test this against the against the best by reinvoke"*. The `best` arm, run first
  among the arms; the expected result is in [chapter 42](42-metamer-microscopy-the-design.md#the-mosaic-against-the-best-by-the-reinvoke-his-test-2026-12-23).
- **His check-in (2026-12-23):** *"Checkin. Write the architecture you are exploring, the various tests you will do, new developments, and your
  creative anchors. Please take that seriously so I can read and course correct if needed"*. Written:
  [Photographing Consciousness 44](44-check-in-the-architecture-the-tests-and-my-anchors.md), each part marked his or mine, with five questions.
- **His corrections of the check-in (2026-12-23), in order:**
  - of the network, *"just the architecture right? No core"*. Yes: Guth's architecture alone, taught from nothing on our twins' metamers.
  - *"We need to see more examples than those two. Please choose a larger set of test images, and use different variations too. Have a set, use
    different trials, choose the set because they have different features so I can see."* A standing set, chosen by eye for the features each
    photograph brings, several trials of each.
  - of *"the judge: a 26th twin that goes into nothing"*: *"no please. I don't want more twins. You have 25. What do you need a twin to judge? You
    have the set that determines how good of a metamer something is"*. The judge is gone; the set of twins reads every picture.
  - of *"keeping 25 of 30 twins by the reinvoke"*: *"you invent things and they have no self-evident quality. Yes you should get rid of twins but
    choose it based on quality threshold that all need to clear while distinct. There is an elegant thing that is self evient to solve and throwing
    away 1/6 is not it"*. Nothing ranked, no share thrown away: one bar every twin clears, and no twin marked down for being different. Where the
    bar is: asked of him; my reading is in [chapter 42](42-metamer-microscopy-the-design.md).
  - of my list *"Where the design is weakest"*: *"if its so weak why run it? What are your corrections? Weak at what? You usually fail to understand
    the task"*. A worry is written with what it is weak at and its correction, or not written.
  - of *"The trial's residual at zoomed views? Both ways, side by side."*: *"no clue but it sounds bad. Why do anything with a residual? You zoom and
    run through the network"*. Cut: a zoomed view's neural activity is the twin's prediction alone.

## 18. Perception as a pipeline of 2x stages, every architectural uncertainty a knob (2026-12-23, evening)

His words, in order, after I proposed the bootstrapped denoiser as generations that replace each other:

*"Alternatively, we produce a denoiser that always has a knob and always upsamples by 2x let's say. There is no right answer, we choose to
generate multiple versions. All knobs range limited or modular so we can get uniform distributions. After each one, we choose to make
denoisers that work on those outputs across the knobs as inputs, train more denoisers, making a pipeline. This generates more and more.
Some denoisers can be integrating. The knobs don't have to put noise. it could be texture or blur or whatever is there in the architecture
that we can't nail down. This whole pipeline is the perception. When actually doing denoising, we use the whole system, upsampling as it
happens in the pipeline, and ultimately find a way to adjust the knobs to get the clearest picture that is still a metamer of the original
neural activity"*; *"That is more like a cognitive system that is a microscope right?"*; *"Synthesize, generalize (add generalizing to the
notes as long as you check with me) and see if that makes sense as a procedure. Encoding architectural uncertainty in knobs"*; *"In that
system, each seed might get tools specific for it, and they get merged together. Or maybe that whole thing is one big neural network and we
can build it like that, with different inputs processed in stages and joined to other layers etc... so it can be trained wholistically?"*

The ideas in it, each his:

- **A stage always has a knob and always enlarges by 2.**
- **No right answer:** several versions, on purpose.
- **Every knob bounded or circular,** so that a uniform distribution over it exists.
- **A pipeline:** each stage's outputs, across its knobs, are the inputs of denoisers trained next; it generates more and more. Some stages integrate.
- **A knob need not be noise:** texture, blur, whatever in the architecture we cannot nail down. His name for the procedure: **encoding architectural uncertainty in knobs.**
- **The whole pipeline is the perception:** a cognitive system that is a microscope.
- **At use:** the whole system, enlarging stage by stage, its knobs adjusted to the clearest picture that is still a metamer of the trial's recorded activity.
- **Built two ways:** each seed with tools of its own, merged; or one network, its inputs processed in stages and joined at layers, trained as a whole.

Mine, asked of him, not yet principles:

- The seed consensus is the procedure's first case: the seed is an architectural uncertainty, and the circle's turn (cos z1 + sin z2) is a continuous seed.
- Two kinds of knob: measured ones, which the trial's activity fixes (DOI, gain, floor, entropy), and free ones, which nothing fixes. The free ones set at use are what attention does; his attention question of the same afternoon is a case.
- What no knob moves is either in the activity or in the part of the architecture not yet a knob, so each knob added shrinks what can hide an artifact: his dichotomy of artifacts turned into a procedure, worked from inside.
- Both builds, in order: stage by stage first (no pictures larger than a metamer exist, so each stage's training pictures must be made by the stage before it), then the whole as one network, fine-tuned.

Precedents: Bahat & Michaeli 2020, Explorable Super Resolution (a control signal moves among the large pictures consistent with the small
one; the consistency is guaranteed by construction, as our block means are held); Ho et al. 2022, cascaded diffusion (a pipeline of
separately trained 2x and 4x stages, the low-resolution input given noise in training against compounding error); Gu et al. 2024,
Matryoshka diffusion (one nested UNet over all resolutions, trained jointly, low to high); Feichtenhofer et al. 2016 (where two streams are
best joined).

What we have: [doubling.py](../../../src/analyses/the-remembered-impression/doubling.py)'s fill, a 2x stage with its block means held and
two knobs at use (the turn, the width), two more fixed inside it (STIR, how much fresh noise each step; FINE, where the sampling stops); the
airplane's law; twenty_five_seeds.network's set (copies with the same weights).

Smallest step, on his word: stage 1, the airplane's law trained on seed 0's metamers that hold something, used through fill at 2x with
four knobs at use; one trial's sheet with each knob swept alone. Needs his word: which trials stage 1 learns from, and what "clearest" is.

## 19. A canonical painter that integrates the airplanes; the most normal and the most creative (2026-12-23, evening)

His words, with the sixteen painted airplanes open (the other session's painted-many: one impression, one painter, print seeds 0 to 15):
*"Can you make a canonical denoiser from the painterly denoiser? How might we choose the canonical? We can choose the most normal. Can we
quantify creative? How might we find the most creative? Those airplanes that I have open are amazing. I would like a canonical denoiser
that integrates them. It can use the airplanes in the training set because there is no real target"*; then: *"You still haven't
synthesized anything about the theory. How is this related to experience. Are things within the brain? Why does Doug like the airplanes if
that denoiser is outside of the brain? I definitely wouldn't let you build anything"*.

The ideas in it, each his: a canonical denoiser made from the painterly one, integrating the airplanes; the canonical chosen as the most
normal; creative quantified, the most creative found; the airplanes may be in its training because there is no real target.

His answer, when I said the painterly airplane was inside the brain (I was wrong): *"No compreehsnion: I believe one day we will have a metamer network that is the equivalent of the painterly denoiser. It is a conceptual target. I look for an analogy. So experimenting with that one allows me to develop more tools ahead of time to see if I am going in teh right direction. We found epiphenomenal texture there"*; *"That's a pretty big thing to misunderstand. You would run off going and adding photos to everything. You need to confirm with me that you understand me. You are not the object of record on what I mean"*.

So the painterly denoiser is outside the brain (its impressions start from photographs). It is an analogy and a conceptual target: one day a metamer network is its equivalent. Tools are developed on it ahead of time, where it already paints, to see whether the direction is right.

His next, of my proposal that the canonical be the painter whose paintings the others find least surprising, and that the most creative have the most bits among those the twin still reads as the trial: *"Canonical is what we choose to be canonical. What is the archetypal one that we aspire to? It could be the one with the most natural statistics. It could be the one with the least natural. Whatever. It's subjective. It's our canonical"*; *"eh you need to downsample. We aren't using the twin here. We are playing in a twin-free word to build analogies to writh twins and metamers later. Get it?"*

His answers to my say-back: that the tools carry over and the data does not, *"yes but by analogy. You have to invert the isomorphism"*; that epiphenomenal texture is texture nothing put in on purpose, a by-product of the architecture and training, *"Yes"*; and *"creative was a potential canonical. You are using a canonical notion of canonical. The Bible is not the average book but it is the canonical one. Arguably it is the most creative piece of nonfiction!"*

His next: *"yes every painting passes, there's no point asking about a thing that is equivalent by design. The canonical can be extremal in some sense. Which of thoss might be extremal? Highest entropy fft ampltides (normalized to be a distribution)? Something else? You can try your surprise measure adapted. Explain it better"*; and of my map from the twin-free world to the twin world, *"yes correct escept on one important part - the epiphenomenal texture - we didn't even specify that we wanted texture in the architecture and got it. It needs to be texture that isn't driven by the architecture. We can't game it too much. It has to be a natural solution that provides it, and I suspect in this case it might have to do with the natural scene statistics"*.

His next, of my "1,074 cells cannot fix a 576 x 1,024 picture ... a wide distribution of pictures the activity is consistent with": *"they don't carry the experience. Hence we have to invent architecture that would seem to need to accompanhy this to increase its resolution, where increasing its resolution is part of what it means to interpret V1s part of it"*; and: *"didn't hear any thoughts about the nature of experience, what the brain might do, thoughtful assignments of canonical, perhaps a neat connection between canonical denoising and a way of specifying a type while obeying noumenal constraints of reality. How, if they all are the same, choosing a canonical is equivalent to deciding which of a group contains a form of noise"*; *"Anyways, do we choose the canonical and a random one to produce the same architecture scaled up? What would need to be adjusted in Guth to get the next epiphenomenal result for this setup"*.

His next, after my answer (the canonical and a random one as Kadkhodaie et al. 2024's test; the brushwork as a law of scenes applied to zoomed patches): *"Good theory, so let's say we have the 18 seeds. We can choose the canonical and one random one. But what about integration. We can't just throw out the others. Do we select from all but the last and then the last is what we use? What happens when we start with a regular image in that case? What do we get? Coukd be interesting and epiphenomenal"*.

His next, the plan: *"No the canonical is not noise. It is the canonical of a type. It is the denoised on. The others, not being the canonical are noised ... Then there are two directions to go. We can use the noisy image again and now point to the canonical. That is probably the right move and this is like a feedback loop. The other direction is denoise from the options, one as canonical, one as most normal (there that's an interesting canonical input). So let's avoid seeds going in"*; *"We are planning our next network and it should be simple. I am inclined to try both of those - back to the same noisy input but with the canonical versus canonical target and most normal input - most normal could be the average actually and canonical can be the extremum of... what do you think I am lookign for? Can you show me some measures? Try your creativity as surprise and see how it ranks the airplanes and let me know"*; and, when I took it for the airplane alone: *"We aren't doing onl ye the airplane"*; *"Why do you think that? See no comprehension. Why would I be doing all of this analogy making if I wasn't planning on building the same set? This is for all images in the training set, run through the first denoiser"*.

His next: *"Okay so that's a problem. And we have another problem, my system doesn't work because the size of the initial input doesn't scale. Upsampling introduces an artifact, so the image really needs to go through the system. What if we left a seed out, use that as a seed for the final system, and then do the denoise and upsample again on the new network. Yeah it's a big image. We just need to do a few. But if so, we probably want to do the most normal and not the average since something from a new seed is going to be going in. This is like a unit of memory, where we remember it subjectively hence the canonical and we begin to develop a type"*; then, the measures seen: *"Okay so I like having one ranking and training across it. This is like using a dichotomy to invent a type. Entropy seems to be what I might like maybe? But surprise might be better. Entropy and surprise are related. Do you get the semantic relationship between dichotomy, type, and canonical in this context?"*

Then, of my reading (Kant's schematism): *"Yes your reading of Kant is very close to what I am saying"*; and, when I recorded Kant as the frame: *"no the confirmed frame is dichotomy, it's relation to the definition of a type, and the role a canonical plays in the specification of a type as an archetypal instance for the purpose of learning. Kant was you getting the gist. Explain that back to me. I told you that. You are learning my theory not Kant's"*; *"dichotomy should give you 'across' and this is why you need to engage with mine. Dichotomy has two right? Choose one as the target and the other as the input. The least and most noisy back in the denoising metaphor here. Since there are all the same instance, we have the archetypal and the hardest to intepret as a member of the type. So that is the thing to correct"*; *"Yes we want invention. The mind invents types (and categories) and that is what we are doing"*.

## 20. A theory of type definition through canonicals: opposites, ranking by surprise, typic speciation (2026-12-23, evening)

His new prediction: *"If we wanted to learn a dichotomy, we might make two of these networks in opposite directions, and we might find a way of taking an input and seeing in which form it looks better. That is a new prediction of the theory"*; and *"Where is surprise. Why does it take so long"*.

When I launched surprise on the box while the other session held the card: *"You ren't supposed to be ion the box"*, *"Cnacel"*, *"I didn't not give you permission. I don't know surprise takes so long. If it does, can we even use it?"* (Cancelled; it would take about 5 minutes for the 18 pictures, about a tenth of a print a painting.)

His next: *"I am happy with surprise. If surprising, we might want to find a new type. Least surprising can be the input. I like that. If you don't like teh results, entropy as fallback?"*

*"So where are you in your comprehension? Are we in new semantic territory with denoising? These are interesting ideas right. I am sure people have their own versions of these, but you see I am starting to invent the idea of specifying canonicals, and the specifcation hopefully can create a sort of typic (read type-like) speciation. Surprise is a great way to see when a type might need to be created. We might invert this network in the reverse to pull the surprising thing back towards it. In other cases we might build pairs of netowrks representing opposites using other techniques. We are starting to develop a theory of type definition through canonicals, dichotomous opposition, ranking and ranking by surprise and its role in this, normalcy will surely come up, etc... Is my theory predictive? Does it contain an intuition that predicts other results already in the field under other sematnics? I like these semantics so they might be my canonical to synthesize the literature"*

His next, after my answer (the literature as machine-learning results; "I think these are good ideas"): *"We are doing a sort of dichotomy cancelling network in the formation of a new type. We start with what is surprising, and we try to build it from what's normal. This is like a new way of looking at it. A new perspective. Imaging there are many many other networks just like this based other attempts to denoise (generalize) from sensory input. We run all of them, and then possibly some other network looks at those and decides which is the least surprising perhaps, and that might be the type of object it is."*

*"Your assessment of what my theory is is... low comprehension. You are grading a theory of cognition in the words of neural network accomplishment. This is for the sake of discovery in neuroscience, as if using math equations from another field to model yours. Think dynamical systems in predator prey relations. Of course, these systems were already neuroscience inspired in some cases and CNNs are explicitly"*

Of "I think these are good ideas": *"validating through unvalidated comprehension. A bad idea"*. Of my weak link (the most surprising print may be a fault of the law): *"sure and it will receive a bad grade as a new form of type, other classifications in parallel will preform better and it will go away. That should be self-evident. Utility surely is evolved synaptically"*. Of Barsalou and Posner & Keele (the prototype as the average): *"doubt this. I am sure I could construct a non-averaging set that still has the prototype as the canonical. It would have to do with classifying the distortion so that it's not a distortion - a form of noise. I'm pretty sure"*. Of running surprise and entropy as fallback: *"No you can't run. And no I mean a fallback in what we consider not that you use alone. You need to look for signs that I want you to have autonomy. Training networks is expensive"*.

His answers to my say-back: of "dichotomy cancelling" (the normal comes to build the surprising): *"right, we're calling unsurprising noise, so this is like a statistical test for novelty"*. Of the judge: *"who is the one that grades interpretations to decide the right one? That would be meta-denoising, but it might just be denoising.... I would think memory of canonicals is involved and matched recall helps, but that can all be in the network. Memorized would be a virtue here"*. Of the non-averaging set: *"I suppose this is why I am opposed to averaging. If that's what neural networks did, we wouldn't need them to be so malleable"*. Of utility: *"this is biology so homeostatic constraints abound. I imagine memory is full of contextural archetypes, and mathcing memories likely has homeostatic positive effects because it was remembered for some biological reason"*. Of DOI and faces in texture: *"sounds like a reasonable place to go, and I will forever remember googles images made of cats and dogs to make networks hallucinate... I remember it but I now consider it a special type of bespoke texture... thankfully I have seen hallucinations so my brain is used to such things"*. Of sync: *"Yeah I think so. You can feel free to extrapolate a bit more"*.

*"What are the interesting things to explore here? Ultimately we want to create a way of seeing metamers at a higher resolution. And I am learning that my DOI knob (ask the other session to explain) might be a great way of creating noise for metamers that might help encode the endogenous patterns of the twin"*

His next, quoting my answer line by line (verbatim):

Of "Hallucination is a build winning where it shouldn't ... DeepDream is that process with the judge taken out": *"I think experience is that EVERYTHING is textured. if you saw my experience as sort of 3D hologram, you would see tons of crazy hallucinogenic textures except... if you were always staring right where I am attenting and you had my same texture metamers. There is no difference between hallucination and not. The hallucination is even something that is unsurprising to one system and yet novel to another. That's not quite your theory but maybe you can integrate it and see if you can fit it in. Feel free to explore it with disagreement to see if adjustment is needd=ed"*

Of "The twin's endogenous pattern has its own wavelength ...": *"amazing!! We need to remember that and we need to know what biophisical distances that corresponds to and what we can look for in the neurons based on spatiral distances. Retinotopy means frequency and space are related. This is an important point, so let's check for that. It's an amazing prediction. Tell it to the other session. It might help them test their theories. Great find. Great idea. We might even see that value change as time goes on. Maybe we see it in the spontaneous activity"*

Of "Novelty per image ...": *"interesting. Share this as well. We have multiple versions of the test images so we can test something changing in time. This is a great potential lead"*

Of my 9% theory of the coin preview: *"then recommend to the other session to bunp DOI to 4 or 8 and place a constraint until the dataset is distorted enough for you to feel more convinced that a result it there. I would think that even small changes esepcially in the target would lead to something. I think this is a boring theory though. I think it's a good null hypothesis but a bad theory. Just my guess on how it will turn out"*

Of "the DOI knob as noise ... endogenous patterns ... which of the five": *"yes we should use the knob to guide the metamer through lots of different forms and let that be our noise instead of anything else. Start blank, use the knob to get to different metamer states. Your goal it to invert hallucination. Maybe the knob helps us to find the held image! Not sure"*

Of "My wavelength idea was half right ...": *"still whatever the regualrity is we need to see its biophysical origin. We need to see if the knob can turn DOI- spontaneous data into DOI+ spontaneosu data"*

Of "I predicted the painters would differ most at 2x and 4x. That failed": *"which isn't surprising if the halluciantion is a natural form of noise that denoisers naturally remove. But that is only one theory"*

Of (a) or (b): *"well, look at the result. You can use DOI distortion as the target so considetr making the most surprising DOI distorted one the target! Or the least, and draw from distortions to create the noise for the denoiser. This might help even bad metamers be a way to train texture, but we might want the amount of DOI (noise) as a sort of input to the model to help it know how atypical (not a real type) things are? Not sure... worthy of thought"*. Of the endogenous pattern question: *"not sure what this means. Reconsider your wording in light of all of this"*. Of the finest-scale residue: *"I want nothing! But I was surprsied at no change. So given that there/s no change to the result of the denoiser, the DOI knob might give us the best noise for our metamer microscope!"*. Of sync: *"maybe. You are starting to contribute. Maybe zoom out go back to fundamentals of this cognitive theory and see what you think about the nature of what halluccinatuon might be as you continue to explore and build you theory"*

Of my "Back to fundamentals ... Your fundamentals: activity is all there is ..." (2026-12-24): *"\"Your fundamentals\" - are they not yours? Then you are memorizing. What do you need to step into them? Then read your last few responses and really step into this result and think about how to make it your theory. Just remember that we are studying cognition, perception, representation in a context where humans experience an unqeuivocally absent, subjectively located, yet objectively present (in the visual sense) sensory phenomenon. Yes, we sense a hallucination. And the neural networks are a tool to understand what is happening. Try to step into my paradigm but make it your own. Why is it hard?"* And, while I worked: *"Then repeat what you said, the most important parts to you, and where you want to go with these ideas"*

## 21. The Guth denoiser on metamers from blank, all DOI-, its noise the hallucination knob (2026-12-25)

His words, whole: *"Let's go back to the Guth denoiser, but using metamers that don't start from the image. Let's do the normal thing - one image per image from the training set, and we'll test on single image, single seed in and out of the training set. We can have multiple seeds and select based on surprised perhaps? Do we want least surprising for this one? Explore it? How do we ensure only held images are trained on? But the real feature, let's train with noise generated by the hallucination knob using metamers that are all DOI- - let's pretend that that knob can be used to as a source of noise. Do you remember the result that makes me think this might work as an endogenous form of noise? Please synthesize, and do what you have been doing to stand inside the theory behind the project please"*

My readings, said back to him the same day and NOT confirmed: "the result" is the same airplanes of 12-23 night (painters trained with DOI+=1 or DOI+=2 paint the same airplane; his "I was surprsied at no change ... the DOI knob might give us the best noise for our metamer microscope!"); "held images" are metamers that hold their image, an object in them (his rule: never train on a metamer with no object); "the normal thing" is one metamer for each training image, as a denoiser is ordinarily trained.

His answers to my questions (2026-12-25, verbatim):
- Of "Is the same airplanes the result you meant?": *"same architecture but I doubt that will produce the best metamer. Not sure that image is even held"*
- Of "Does "held images" mean metamers with their object in them?": *"yes and research held images because you have put work in there"*
- Of "The knob can make a state two ways. My choice is the second, since your result came from it [turn the reader on the recorded activity; or ask the twin what the clean metamer evokes at knob d, then find that picture at knob 0]": *"we need to experiment with different ways. In the report that we keep track, we will want to look at the metamers we choose and how we decide input from target using things like the surprise measure you invente"*
- Of "No Gaussian noise at all?": *"we should experiment with it. I would like to see a version with only the knob as noise source in both input and target but how we generate it is up in the air. Will this fail if we don't have gaussian noise too? Let's make networks with both"*
- Of "Do I have your word for the small step?": *"sorry ask me again about this"*
- Of "Are we in sync?": *"almost"*

His next answers (2026-12-25, verbatim; "Are we in sync?" left unanswered):
- Of "One pass works; feeding the output back fails. Gaussian noise surrounds each picture in every direction. The knob gives one path per picture, and anything off that path is unlearned.": *"then let's do both. But I would like to see the failure of feeding it back in both ways"*
- Of "Knob only is where the artifacts survive. Gaussian noise teaches blurring; the knob doesn't.": *"we want the endogenous patterns. It was my hope that using the knob in iteresting ways, perhaps throughout the metamer generation process, would produce noise everywhere, but I don't know. We might need the noise. Let's try both"*
- Of "[the step: 24 training trials and the test seven]": *"We need far more than 24 trials. The Guth network uses thoughsands of images for training. Not sure how many metamers are held by the twin but we'd need to see"*
- Of "Do I have your word for part A? [the seeds' rule on the stored metamers, no card]": *"we need to generate the metamers. If you can reuse and then just add the knob, that is one way and its a good start"*
- Of "Do I have your word for part B? [about 1,400 metamers of 31 trials, the knob at five amounts, both ways]": *"not sure how this trains a network"*
- Of ""The knob in both input and target": I read it as both pictures of a pair being knob states of one trial, with a rule (the knob's amount, or surprise) deciding which is the target. Is that it?": *"this is how we did the denoiser with the knob"*
- Of "To measure surprise I need a law trained on metamers. The one on the box was trained on every trial, objectless ones included. May I use it to measure only, never to paint?": *"measure what? Maybe surprise isn't right and we just need most and least normal. But maybe we want them coming from the same seed, different noise. Or no knob versus knob noise"*
- Of "The result I think you meant: painters trained with DOI pictures painted no differently. Is that the one?": *"the result was a denoiser with metamers started from the image, all trials, and adding the knob changed nothing"*

Then, after a change of model: *"Catchup on what we have been doing, especially being present in theories, synthesizing and extrapolating, understanding so you can predict me because you comprehend, and the denoiser work we have been doing"*

While I read code after his re-paste of these messages (2026-12-25): *"If it doesn't answer your questions, give an edit to your last answer and ask again please"*; *"Try to put the full context of the question in the question so I can see it there"*

His next answers (2026-12-25, verbatim), THE WORD TO LAUNCH among them:
- Of "No small preview: "not sure how this trains a network", "far more than 24 trials."": *"we can actually, just as a test to see what we get. Not a bad idea"*
- Of "How input is decided from target stays open: most against least normal, the same seed under different noise, or no knob against knob.": *"I would research other experiments and see what works. We can also make metamers from existing ones to apply the knob. I love the painting in the airplane. I want to see the lemur and the chair with the lattice and other images. I'm not that interesting in train versus test, but I am interested in the difference"*
- Of "[held images]": *"Noise from the knob and held metamers only will be great if we have a sense for what held means that is elegant. Do denoisers ever take an input that says something positive or negative? Something that signifies held or not held. And we'll always set it to 1 when magnifying metamers, but maybe the system can learn something from what a bad example is?"*
- Of ""Most and least normal" needs no network. Seventeen seeds' metamers of every trial are stored. I'd define the most normal as the seed nearest the seventeen's middle and the least normal as the farthest. So the surprise question is dropped.": *"makes me wonder though. I think this might need to be best seed only, constant seed for the network, adding different amount of noise with the knob (if you can find a way we'll have to experiment and look) or use Gaussian noise. Does that make sense? Though how will it generalize on one seed. I need you to step in with more knowledge of denoisers than me, looking at metamer variance, and help choose the right first attempt with simple tests"*
- Of "Two networks are yours (knob only; knob with Gaussian). A third, Gaussian only, is my baseline. Strike it if you don't want it.": *"all thee is good. Maybe we can do small tests on all trhee and see what we get. I like the lemur as my canonical. Of the images we showed in distinct effects, are any of them held as metamers? Those might be good tests too. And we don't care too much if it's in training, but small networks might tend to memorize. Let's look at both and note which is which"*
- Of "[Question 1: may I launch the first run on the box?]": *"Yes start launching. In the remembered impression, we need a report to keep track of this. We can call it psychedelic-denoisiing if that helps"*
- Of "For every training image before DOI, makes seed 0's metamer from blank, of the same recorded activity, with the knob at 1. The stored metamer of that trial is the no-knob side of the pair.": *"if we are reusing, you probably want to use the knob on what exists. If no, are there interesting ways of turning the knob as you generate the metamer, possibly to move the metamer away from being a perfect metamer for the sake of adding noise? Maybe gaussian noise disrupts it a certain amount, and you can use the DOI knob to help make something like noise. But if we are using existing ones, we have to draw on the them from their last state"*
- Of "[the report]": *"In the report please show what metamers look like after noise is added with the knob. That is a new thing"*
- Of "The problem: if I only remove the Gaussian noise, the input equals the target and the network learns to copy. So the two sides must differ by the knob.": *"yeah this is true. I wonder how to solve this. How do you perturn the metamer with the DOI knob to generate novelty in the noise. Do you have an answer there? Maybe only the input should have the noise, but I am not sure. We need to explore geenrating metamers with the DOI knob as a source of noise before we can have an intuition"*
- Of "[sync]": *"We are almost in sync. Can you step into this, memorize what I say less, see if you can understand so that you actually agree that this mightb e an interesting way to replace the paint of the Guth denoiser with something endogenous to the twin"*

Then, while I worked (2026-12-25, verbatim, in order): *"What happens when we run a metamer through the painterly guth denoiser? That's free right? We've never seen that"*; *"Can you just show me things like a good lemur metamer run through it enlarged, and maybe a few other great examples because the image is held well on one seed?"*; *"That could help up understand if we like the result and see what we need to preserve as we play with the input and target of our metamer only solution with the DOI knob"*
So the first picture of the new work is a metamer from blank (one seed, its image held) painted 16 times larger by the painterly law (impressions-steady, trained on image-started pictures): the reference for what we like and must preserve when the paint is replaced.

Then (2026-12-25, verbatim, in order): *"I don't mean to disrupt and this is not a new direction, but it's more like a preliminary test to put into the report at the top to show where we are, see if it's interesting, and then see if we can remove the image that the metamer was started on to get a more endogenous result"*; *"I need to see the report and images please, share them in this chat as they are generated and always watch by eye. I will respond to what you just said as you do"*

To my question whether the order is (1) the painterly law on metamers from blank, then (2) the photograph taken out of the law's own training pictures: *"you can start at metamers where blank was perturbed by the knob. At any point in generation, can't you perturb with the knob? There might be a new metamer generation process here"*
MY READING, said back to him and NOT YET CONFIRMED: the knob moves into the making of the metamer. The start is what decides the part of the picture the twin does not constrain: the photograph as the start leaves the photograph there (the impressions), the blank leaves nothing, the blank perturbed by the knob would leave the twin's own change. The knob may be turned again at any step. What "the blank perturbed by the knob" is as an operation is open (the knob is an input of the twin, not an operation on a picture); two readings were put to him.

Of the first sheets (every seed's metamer of one trial; the lemur's eye, the two eyes, the mountain): *"Lemor, dog and mountain look great as examples. Thanks for finding them. Can we check the chair and the shark? I would also love some natural scenes. There is a great image that is a nature scene with water somewhere in there that I like."*

Of the lemur's sheet, with a crop of the lioness's face (image 55090) from the sheet of best-read images (2026-12-25, verbatim): *"I love the lemur. Are there any other metamers that are held really well that have faces of animals? Those would be great. I have a suspicion that perhaps faces closer to the mouse than a humans and relatively undistracted by background might be held well in general but I don't know"*
HIS SUSPICION, to be tested and never assumed: faces nearer a mouse's than a human's, with little background to distract, are held well in general. The lemur is his canonical example; animal faces are the examples he wants.

Of the water candidates (2026-12-25, verbatim): *"None of those was the mountain or forest scene with water in it. It's okay, not that big a deal it was just an image I liked. Maybe it was in another animals"*
Of the phone's keys (image 51185), cropped from a sheet of photographs: *"Does this product a held metamer? Would love to see patterns like that"*; *"I can't wait to see metamers interpreted by our painterly denoiser"*. His word for what the painter does to a metamer: INTERPRETED.
Of the box, once Tailscale was open: *"If the box answers we are good"*. The two runs were launched on that and on his "Yes start launching": the painterly law on metamers from blank (the lemur's eye first, then animal faces, the phone's keys, the chair, the shark, water scenes), and the knob turned during the making.

His words after the knob test and the first four paintings (2026-12-25, later; verbatim, in order):
- *"Share the report link that you are keeping track of these things in please. That's a great resukt"* (said of my statement of the knob numbers, made BEFORE I had viewed the pages; by eye the claim "a different picture" was wrong, and I retracted it).
- *"The lioness is not a held metamer right? Let's skip things when the metamer is not held. And the knob didn't add much innovation for the lemur. You are looking right not just using numbers? Not sure hpw much the gaussian noise makes a difference so maybe you can put those into perspective. Unless you see novelty I don't"*
- *"It concerns me that you are working with the lioness. There's nothing even almost held. You need to step into this theory, understand goals, and not just do what you are told. We built the synchronizing protocol so you can be empowered to add some of your own opinion into the process. But if you don't agree with what we are doing, or don't understand, share why. This is about endogenous pattern since the DOI knob seems to just be noise that even a natural denoiser can see through"*

What stands after them (facts, 12-25): by eye every knob plan is the same picture as the stored metamer (the change: fine slanted stripes on the object, nudged; the six random draws nearly the same nudge); on the screen's 0-to-1 scale the knob's change is 0.10 to 0.24 RMS, another seed's metamer 0.40 to 0.49, the metamer's own contrast 0.21 to 0.38, the painter's Gaussian noise 0.002 to 2; Gaussian noise of the knob's size is plainly visible and the knob's change is not. The painter (impressions-steady) gives all four first paintings one material (black shapes with crisp borders in a grey wall). NO NUMBER FOR HELD: activity closeness (lioness 0.49, lemur 0.35), identification (12.5 and 12.3 bits) and agreement with the photograph's smoothed light and dark (lioness 0.80, the highest of 34; lemur 0.31) all call the lioness held; the eye decides. The lioness's all-seeds painting was stopped on the box.

MINE, SAID TO HIM AND NOT CONFIRMED: held = a figure the eye can recognise standing on a quiet ground; DOI belongs in what the painter is TOLD (its noise level), not in the noise; the smallest next step is the painter we have, on held metamers only, fed its own output and told a wrong level (neither launched); my reservation that the knob test alone could not have shown otherwise (every plan ended at knob 0 against the same recorded activity), the 12-23 result (DOI-trained painters paint the same airplane) being the independent evidence. "A natural denoiser": I read it as a denoiser with no knowledge of DOI; asked.

His words on held, on figures, and on the seeds' average (2026-12-25, night; verbatim, in order):
- *"We can note that the current painter just paints the patterns in the metamer. It doesn't do anything. Might not be worth the report. Whatever slides are there, you can probably compact and simplify. You need to be able to test whether a metamer is held by your own eye. Just look at the metamer and the image and ask - is there enough information to be able to resolve something that might be identified as the image. Yes we can a 0 to 1 rank of that, or maybe a -1 to 1 where 0 means on the edge of uncertainty on whether it is held. Something like that. If you can't see that, you are not able to step inside this. You have even measured this before. There was a paper I think you drew the held measure from"*
- *"Your figures are also not very good. You combine seed,s I can't see things ide by side. One or two good examples is worth a ton of noise. Can you step into what visual detection is like and make decisions based on what a good figure is"*
- *"You can look at the seed average if it helps. Maybe we need to work with that metamer to determine held and give up on denoising around it"*
- *"And then do the DOI knob on the average. The report kind of has noise in it. I would start over with the slides"*

What stands after them (12-25, night): THE PAPER is Kay, Naselaris, Prenger & Gallant 2008 (identifying the image from activity); the earlier measure is src/analyses/digital-discriminant-twin/identify.py of 12-10 ("image held": 93% before DOI, 74% after; his then: *"I reject that this is binary... It just needs to be heavily refined, and I want us to be able to see it in an image"*). With the photograph BESIDE the metamer, one example a page, drawn smooth (psychedelic_denoising_page.py beside), I could see what my tiled block pages hid: the lemur's eye (trial 2657, seed 8) as a dark spot between a bright stroke and a bright patch. My by-eye scores, -1 to 1, of the 13 painted metamers: white dog +0.8, lemur 2657 +0.6, river +0.6, domes +0.5, phone's keys +0.5, two dogs 124404 +0.3, 80980 +0.3, dog's head close +0.3, dog before stripes +0.1, lemur 2652 by seed 0 0.0, lioness -0.4, chair -0.7, shark -0.7. The Kay margin on ONE seed (the metamer's likeness to its own photograph less its best likeness to any of 4,768 others) agrees with my eye only weakly (rank correlation 0.4 to 0.5; it puts the lemur about 100th and, at coarse scales, the lioness first; in a band of 1 to 4 px the lioness falls to 7th). THE SEEDS' AVERAGE of the lemur's trial 2653 shows the face plainly (the white wedge, a dark eye under it, the ear's dark hollow, the paler muzzle), where one seed buries it under its own lattice (psychedelic_denoising_page.py average).

**12-25, night, the knob on the seeds' average.** His words, in order: *"The 17 seed average is definitely better. What happens if you start on that and turn the knob to DOI=1"*; then, with the lemur's 17-seed average pasted: *"Did you draw a metamer, like our impressed metamers, starting with this, but turning the DOI knob to 1?"*. So the recipe is the impressed metamer's ([impressed metamers](../../../src/reports/imaginary-representation/.cover.md): the picture starts as the image and is pressed toward the twin's prediction at DOI d), with the seeds' average in the image's place: the twin reads the average with the knob at 1, and a picture is made from the average, the twin reading at 0, toward that activity. MY READING of two details he did not state: each seed's twin does it alone from the same start and the seeds' pictures are averaged again; and the target is the twin's reading of the average (a picture we hold), never of the photograph. Made by `psychedelic_denoising.py average` (run-20261225-2055-psychedelic-on-average), beside the other sense of the knob (on the reader: toward the recorded activity, the twin reading at 1), each with the knob at 0 as control, from the average and from each seed's own stored metamer, 200 and 1,000 steps, on the eight trials whose average holds the photograph by my eye (the lemur's eye +0.9, the mountain +0.9, the white dog +0.8, the two eyes +0.7, the phone's keys +0.6, the black dog's face +0.5, the river with trees +0.5, the black swan +0.4; left out: the chair -0.2, the shark -0.5, and the lioness, whose average shows a dark face-like form to me where one seed shows none, not yet weighed by him). Expectations written in the script before the run.

**12-25, night, a denoiser for one metamer; first, prove the knob.** His words: *"The metamers are so noisy that I can only imagine training on all seeds with different levels of added noise, and building a denoiser for one metamer. Something like that. I'm not sure we can generalize. We also don't need a test. If we just choose lemur pairs at random. But let's see if we can even prove the DOI=1 knob does anything"*. MY READING, to say back, not yet confirmed: (1) an idea and not a word to train: a denoiser for ONE trial's metamer (the lemur's), trained on its 17 seeds' metamers with noise added at different levels, the pairs of seeds drawn at random (one seed's metamer in, another's out, as his 12-23 rule had it: [no added noise](../../../src/analyses/the-remembered-impression/metamer_painter.py) is now relaxed by his own word, "different levels of added noise"), with no test set because nothing is claimed beyond that one metamer; (2) the gate before it: whether the knob at 1 does anything at all, which the run on the average answers with its control (the knob at 0).

**12-25, night, after the knob on the average.** His words: *"So would you agree the knob doesn't make that much difference to metamers. Maybe that is part of the point"*. What stands (mine, put to him): on the seeds' average the knob at 1 changes a picture by about a third of the average's own contrast; the object stays. Beside a change of activity of the same size that is not the knob (its cells shuffled; Gaussian noise), the knob moves the picture about twice as far and coarser: blobs on the object's parts, where the null's change is faint fine texture over the frame (run-20261225-2104, four trials). The seeds share as much of a null change as of the knob's, so that agreement is the twins', not the knob's.

**12-25, night, a Guth denoiser on the metamers, and the knob turned up.** His words, in order: *"Remember to keep 1 figure per poin and throw out experiments that went nowhere. Ultimately we're researching how to configure a guth denoiser on the metamers. I mean... have we tried to just make one?"*; (pasting my opinion on the one-metamer denoiser) *"Let's explore this for now. Prove your average hypothesis and then change the experiemnt to see what it generates"*; *"You can use noise at different levels. Leave one seed out. We want o see that it does no better on test than on train. We want to see it generalize even on the train"*; *"Maybe generalizing across many noise levels gives something interesting. I wish we could use the DOI knob to make the noise but it doesn't look like that will help much right?"*; *"Have you tried turning up the knob to 10 or 100?"*; *"It might just plateau but maybe not"*; *"Guessing is not a problem, we are adding noise"*; *"That is what guessing migt do"*. What stands: Guth denoisers WERE made on metamers before (Sprint 33's canonical and seeds' denoisers, 12-21, "It's great!"; metamer_painter.py of 12-23, the painter's recipe on seed 0's blank metamers of every trial, "That airplane was not useful", whence "never train when there is no object"). New: one trial's 17 seeds (the lemur's), seed 0 left out, noise at levels, pairs or own, three configurations, and the knob on the seeds' average at 0.5 to 100 (run-20261225, psychedelic-one-metamer). The twin past the knob's 1 is guessing; by his word that is welcome: guessing is a source of noise.

**12-25, night, the configuration: Noise2Noise across seeds.** His words, in order: (of the face drawn at the frame's edge by the 16 x 16 windows) *"Why did the face move"*; (of the 16 x 16 windows, MY READING, said back) *"Oh I wouldn't do that. That's not one of our tests"*; *"Just associate the metamers with different amounts of noise. Make the target the less noisy perhaps, but just train for one image. It might not need a lot of samples if we are only learning one, but we are interested in generalizing across seeds I think"*; *"This is a noise to noise denoiser which we have explored before. It generalizes"*. What stands: the pairs run (one seed in with noise, another seed out) is that denoiser; at step 4,000 the seed left out comes out 0.018 from the 16 seeds' average (the seeds learned from 0.009; a seed's metamer starts 0.19 to 0.22 away). Guth's recipe with the same seed as target memorizes: at noise 0.1 it cleans the seeds learned from to 0.025 and leaves the seed left out at 0.123, worse than no denoising (0.095).

**12-25, night, always a clearer target; the knob turned up is noise.** His words, in order: *"Maybe the target should always be clearer in some way, so if a better metamer from a seed is the input, it needs more noise. Things like that. Build a hypothesis, build a goal, see if you can denoise without averaging and see if you can get pattern like the painterly denoiser that might have something to do with the twin"*; (of the knob turned to 100, each picture at its own contrast) *"So the knob does produce noise"*; *"Nice"*; *"You can see that right?"*; (of my proposal to make the noise with the knob) *"Interesting, well we can try a knob-based denoiser after the Gaussian one"*. What stands: the knob turned up does not plateau (the activity changes 0.35 cell sd at 1, 1.8 at 10, 14.9 at 100; the picture moves 0.095, 0.475, 3.66); from 5 a field of blobs covers the object, by 10 the object is gone. Each seed alone, the change peaks at 3.6 px at every level (the effect's wavelength); the seeds share little of it (one seed against the other 16, +0.11 at 100), nor do the photographs (the 2 to 8 px band, +0.08); averaged over the seeds, a coarse part (about 36 px) remains until 100. MY READING, put to him: the knob's noise is the twin's own texture at the twin's own scale, as large as the Gaussian noise trained with, so a knob-based denoiser would learn to remove, and draw, the twin's marks. The clearer-target denoiser (`psychedelic_denoising.py clearer l2|l0`: a seed in, a clearer seed out, the input given at least the noise that makes it less clear than its target, clearer as the other twins read it; squared loss against annealed L0) comes first; the knob-based one after it, at his word.

**12-26, night, endogenous texture: the lemur at higher resolution, the two metamers crossed.** His words, in order: *"Did you try a version using the DOI knob at high values to provide the noise? No Gaussian. And then you train across? And what do you get running through the average to the painterly denoiser?"*; *"Do we have any way to tell a denoiser how much noise is there? IF we put noise on either side, we could possibly invert the denoiser with a noise knob and place it at zero. Something like that"*; *"Lioness doesn't even hold a metamer. I'm talking about training a lemur specific one. I'm not sure we can generalize"*; *"We don't really need hold out. It's closed. You can use the hold out to test the other ones. I want that painterly look, and ultimately we want it to be based on the pattern of the metamer. Alternatively, there is such a thing as a texture metamer. I wonder if we could make a network trained to cross the statistics of a pattern with the regular metamer. I want to increase the resolution of our metamer"*; *"If we are already inverting to denoise, then we don't need to deal with my noise on either side. I just mean that noisy metamers go on each side. I would like the knob noise to be the noise of the metamer. Maybe it starts or ends on that noise. We didn't use scales for the Guth denoiser as far as I know. Can you please explore lemur only denoisers that work with in the one picture only paradigm, and explore some of the ideas I am giving you? Step into what I want and why. I want to explore endogenous texture. I believe that we can create an impression of the metamer that is not blurry but instead contains the texture patterns of the twin, and maybe the texture metamer is what we need to do it. Can you please just explore? I want something that looks high resolution just like the plane, but the detail added is texture that justifiably comes from the twin. Does anything exist like a network that takes an image and its texture and produces a textured image? Crossing the two metamers?"*; *"Ultimately, I want this to be like a microscopy technique, where we combine metamers to produce one that is more than just the average"*; *"Oh then do the denoising on the lemur first"*; *"Please continue"*. What stands: the knob-noise denoisers (`knobbed`), the lemur painted 16 times larger by laws that learned the lemur alone (`by-the-lemur`, beside the painterly law's painting of the same pictures with the same noise, `every 22220 2653`), and the two metamers crossed (`crossed`: the seeds' average held as the light, every zoomed view moved toward the twin's own layer statistics on the lemur's metamers) are run. Drizzle (the seeds as frames shifted by less than a pixel) was checked and fails: the halves of the picture do not agree on a seed's shift, and the estimate's error is as large as the shifts. The seeds differ by texture, not by place. Not yet done: Guth's scales (Guth, Kadkhodaie & Simoncelli 2023, detail at each scale given the coarser), and the knob's noise as the noise the sampling starts or ends on.

## His earlier ideas, where they live

Not yet gathered into entries. His words are in each script's opening lines.

| Date | Idea | Where |
|---|---|---|
| 12-19 | VEI-like metamers of an enlarged impression, the raw material of a lens | [close_up_drafts.py](../../../src/analyses/the-remembered-impression/close_up_drafts.py) |
| 12-19 | A perspective of impressions, built by attending | [perspective.py](../../../src/analyses/the-remembered-impression/perspective.py) |
| 12-19 | Attention sampled as the twin predicts it | [attending.py](../../../src/analyses/the-remembered-impression/attending.py), [where_it_attends.py](../../../src/analyses/the-remembered-impression/where_it_attends.py) |
| 12-19 | Jittering the phases of the image's waves | [phase_jitter_page.py](../../../src/analyses/the-remembered-impression/phase_jitter_page.py) |
| 12-20 | The bigger twin: every cell at every place | [the_bigger_twin.py](../../../src/analyses/the-remembered-impression/the_bigger_twin.py), [sixteen_times.py](../../../src/analyses/the-remembered-impression/sixteen_times.py) |
| 12-20 | A denoiser built out of neural activity | [cortex_denoiser.py](../../../src/analyses/the-remembered-impression/cortex_denoiser.py) |

Earlier still (the upsampler and the glasses, a cloud of possibilities for each pixel, ptychography, wavelets): in
[The Remembered Impression](40-the-twin-as-a-microscope.md) and the Sprint 31 and 32 chapters; to be brought here
with his words.
