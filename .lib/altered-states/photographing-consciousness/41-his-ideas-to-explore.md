# His ideas to explore, catalogued

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-21, after reading the captions of the papers' pictures: *"Please catalogue my ideas in photographing
hallucination so we can explore them"*.

Each entry holds **his words**, then my reading (marked mine), the precedent with its picture, what we already have,
the smallest step, and what needs his word. Nothing here has been run on his say yet. Teaching any network needs his
word. The papers were read by background readers and by me from their figures, not opened in full; where I add a
paper from memory it is marked.

The pictures are in `src/analyses/the-remembered-impression/pages/precedents/`. The day's reading is in
[An upsampling that converts uncertainty into texture](../research-notes/11-uncertainty-into-texture.md).

## Where it stands

2026-12-21. Ten ideas catalogued, none started. His to pick. My two to start with, both with nothing taught:
[6a](#6-a-pixel-probability-metamer) and [10](#10-zooming-with-one-twin-metamers-stitched).

| # | Idea | Teaching needed | Status |
|---|---|---|---|
| 1 | An upsampling that converts uncertainty into texture | - | the goal; researched |
| 2 | Twins at several scales, used attentionally | yes, several twins | "when ready" |
| 3 | Combining different paintings | no | open |
| 4 | A denoiser based on the twin | yes | one form built 12-20; others open |
| 5 | One small picture, several different enlargements | no | open |
| 6 | A pixel probability metamer | no for 6a; yes for 6b, 6c | open |
| 7 | Along the line from closest to most real-looking | no | open |
| 8 | Pictures by the twin and the painter together | no | one run in Sprint 32 |
| 9 | Reading the twin | no for 9a; yes for 9b | open |
| 10 | Zooming with one twin, metamers stitched | no | parts built 12-19 |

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

**Smallest step:** two levels. The airplane whole and its four quarters, each quarter enlarged to 36 x 64 and read;
five regular metamers; the four close-ups stitched to 72 x 128 and shown at 16 times. Nothing taught.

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
