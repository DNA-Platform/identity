# Sprint 32 — Impressionistic Holography

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Before every step:** [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy), then [Sprint 31's anchors](31-sprint-31--wave-function-photography.md#the-anchors-2026-12-19-late-read-before-every-step), which still hold.

## The goal (Doug, 2026-12-20)

*"If hologram is your favorite, let's do it ... Let's call it 'impressionistic holography'. Fun right? We are doing serious work but we are also producing art in this photography session using a camera whose meaning is inspired by my theory of consciousness"*.
And: *"Remember that this is a microscope that we are building!"*

One large picture of what seeing the airplane is like for this mouse, made from many different looks of the twin, combined as a hologram is.

## What I commit to

He asked me to sort out my ontology: *"You have boundaries here that I do not understand"*; *"What is the boundary between the mouse and the images? A lot!"*

- **What there is:** one experience, the mouse's. The airplane is what it is of. Not two things, a photograph and what the mouse adds to it.
- **How we know it:** through neural activity, here the twin's. Detail that comes through the activity is in the mouse, the photograph's own detail included.
- **The only line I draw:** between what came through the activity and what I put there (the smooth start, the assumption about how much detail photographs have, any network).
- **How far apart two pictures are** is for the twin to say: how often it would mistake one for the other. Never pixels alone.

## His ideas, and where each goes

| His words | What it becomes |
|---|---|
| *"You point at the tool and keep your technique of reading the twin constant"* | The reading changes too: other directions, another ruler |
| *"what if we fall in the next orthogonal direction to it?"* | The principal components of the gradient, one at a time |
| *"you need to measure the distance of the fall. Use similarity to the reference in neural space"* | Every push as far from the start as the twin finds the airplane itself |
| *"tiny differences on the two retinas lead to all of stereoscopic vision!"* | Two looks on one plate: a small shift is a phase, read as fringes (interferometry) |
| *"the lines look like the twin hallucinating lines everywhere in the direction of the tail"* | Measured: which way the lines run, away from the tail |
| *"Are you sure the whole image is falling together? You probably want the change to be local"* | It falls together. Done both ways: whole, and held to the tail |
| *"you discovered something about attention, and that will have to factor in"* | Which places get looks, and how near. After the first hologram |
| *"every time we generate an impression, maybe we should fine tune the network with the neutal activity that generated it"* | On the shelf. Networks taught on their own pictures degrade without fresh real data (Bertrand et al., arXiv 2310.00429), so recorded activity is the anchor |
| *"the idea of putting many of these together"* (the painted airplanes) | On the shelf: many paintings from different starts |

## The hologram, each thing named once

| Holography | Here |
|---|---|
| the reference beam | the impression, always in view |
| four exposures, the reference turned a quarter cycle each time | a faint wave over the impression, at four phases |
| the brightness recorded | how likely the twin finds this look with the wave there |
| the object wave | what the look asks of the picture, at that place and wave |
| the library | pyDHM 1.0.5, `phaseShifting.PS4`, as it is |

**Not new numbers.** To first order this is Sprint 31's wavelet reading with four phases. What the form brings is two exposures on one plate, where a very small difference shows as fringes.

## The painting he loves

*"right but it was a genious stroke"*; *"let's savor this because it's amazing and it's art"*. His account to David: the network only ever saw 36 x 64, so *"at larger sizes it treats a piece of the fuselage like a whole scene"*; *"'Locality' and scale inveriance. You stumbled onto something. The recursion is fascinating"*.

- **Agrees with it:** Kamb & Ganguli 2025 (ICML; arXiv 2412.20292, abstract read): networks of this kind make new pictures as a *patch mosaic*, local pieces reused at other places and scales.
- **Agrees with it:** taught on plain photographs, the same network paints nearly the same picture, so the metamers are not the reason.
- **Not shown:** the less painterly network has one network a scale, but differs in other ways too.

He showed a painting of his from college, *Ruminations on 150ug of Acid*, which he calls psychedelic impressionism: *"literaqlly an impressionistic painting of an exotic perceptual mode of being"*. *"So, I was going there, but you made the painting"*.

## The steps, each shown before the next

1. **The ruler and the directions** ([one_direction_at_a_time.py](../../../src/analyses/the-remembered-impression/one_direction_at_a_time.py)), and **the first hologram** ([hologram.py](../../../src/analyses/the-remembered-impression/hologram.py)), checked against the whole gradient, with a wrong reference beam as the control.
2. **Two exposures on one plate:** two looks from slightly different places, their difference read as phase.
3. **Many,** placed by attention, into one picture of the tail.
4. The large picture. Doug's word first.

**It stops** after each step, or when a check fails. **The report:** ptychography and holography go together in one, *Wave Function Photography*, in `src/reports/the-remembered-impression/`.

## Who decides what (2026-12-20; proposed, waiting for Doug)

*"'I moved the eye to three places,' - doesn't sound like the twin! Maybe it is but you need to formalize decision better"*

The twin has no eye: a picture goes in, activity comes out (`shifter=None`). The eye's moves in steps 1b to 1d were mine; the twin set only their length. Most of the rules were already in our own note, [Attending to a place](../../theory/attending-to-a-place/main.tex), and I did not use them.

| Decision | Steps 1b to 1d | The rule |
|---|---|---|
| What makes a version | I moved the eye, or added noise | The twin's other moment: r ~ Poisson(f(x0)) |
| Which way | Evenly round a circle I chose | That moment's push: the gradient of log P(r given x) at x0 |
| How far | The chance of a mistake, P | The same, kept: go along the push until the twin mistakes the two P of the time |
| How many | Three, because I allowed two directions | Until new moments bring no new direction: many more than 1 / tr(rho^2), 29.3 for the airplane |
| Where (attention) | Nowhere | Doug: where the picture lights up as it falls (step 1e). No window and no peak to choose. I had proposed the highest peak of the moment's answers (after Li 2002) |
| How they go together | Angles I set, then angles from the mistakes | The table of mistakes gives the map; each pixel listens to the versions that attended there |

**Left to us, and to be said each time:** P itself; the attention window; which picture to take when many give the same activity (the push takes the least change; memory should decide); and anything finer than 36 x 64, which the twin cannot decide because it cannot see it.

**Step 1d repeated a known result.** The note's section *Micro-steps* already had it: at the tail, likeness to the airplane's finer detail 0.23 enlarged, 0.38 after 4,096 looks with quarter-pixel steps, 0.22 to 0.24 without them. New in 1d: the steps' size set by mistakes, and the stock.

## Where things stand

**Step 1 is done (2026-12-20; halted for Doug).** Seed 0. Run `run-20261220-0711-impressionistic-holography`, under a minute. Pictures `pages/holography/`; the report's first version is [wave-function-photography.pdf](../../../src/reports/the-remembered-impression/wave-function-photography.pdf).

The ruler: d' of one look, 2 |sqrt f(a) - sqrt f(b)| over all the cells, from 32 views no fall was made from. The smooth start and the airplane are 1.08 apart.

| Question | Answer |
|---|---|
| How far has a fall come toward the airplane? | Moving, 30,000 looks: 78% of the way for the twin, 6% in pixels. 3,000 looks: 62%. 300: 31%. Head still, 30,000: none (10% further off). |
| Is that fair to the still head? | Only partly: the judging views tilt and come near, as the moving falls' did. What it shows is that a still head does not learn how the airplane looks from elsewhere. |
| How different are two falls? | 0.46 at 300 looks, 0.34 at 3,000, 0.23 at 30,000. In pixels the order is the reverse (0.7, 1.0, 1.4%). At 300 looks two falls differ by 71% of a fall's own distance from the start: the few-look falls hold the variety. |
| Can the twin feel what two eyes would differ by? | Yes: the airplane moved a quarter of the twin's pixel is 0.67; half a pixel, 1.24, more than all the fine detail. |
| How big is a push along one principal component, as far for the twin as the airplane? | 0.5 to 0.8% of the range. The airplane's fine detail is 6.6%. |
| Added up, do the components give the airplane? | Only partly: 400 of them, read once at the start, leave 72 to 74% of the distance. Falling, which reads the gradient again at every step, leaves 22%. So after each direction the gradient has to be read again. |
| Whole or held to the tail? | The first directions look alike near the tail either way. Held to it, 50 directions hold 76% of what is felt; whole, 68%. |
| Do the falls draw lines the tail's way? | Beside it, yes by eye: the strongest directions are copies of the tail's edge set next to it, and level bars. Farther into the sky, no: the lines there run mostly level, as the photograph's do. |
| Does the hologram read a look? | Yes: 4% off the whole gradient, 0.03 to 0.04 radians. Wrong reference beam: 1.7 radians. pyDHM's own check rejected 87 of 187 places as on-axis holograms for a thousand looks (3 for one look); there its formula was applied by us. |

**Corrected the same day, after Doug:** *"you don't seem to question how you sample and interpret this"*; *"You're not working within the cognitive metaphor"*.

- 64 falls are too few to show how many ways falls can differ: in pixels the count still grows with every fall added (7, 14, 28, 52 directions for 8, 16, 32, 64 falls).
- Every view was aimed at the tail by me. Near it lies 13% of the photograph's fine detail, 28% of the still falls' change, 49% of the moving falls'. Only the first step up can be the twin's.
- The falls started from a blurred airplane and were scored on getting the real one back. That is a test, not an impression.
- *78%* was judged with views of the same kind as the falls' own.

**My reading:** the falls were never too alike or too close to the photograph; I was measuring in pixels. The slope is true only very near the start (12% off for a small step), which is why adding directions up fails and falling works.

**Step 1b is done (2026-12-20; halted for Doug): microsaccades.** His words: *"I would take the worlds tiniest steps. One step ... Generate 1000 samples, uniform noise or whatever. Put them together, What do you get? What is there matheamtical structure. How does one assemble a bunch of images that differ in this way? What distance are they from the first impression? ... we need to sample based on uniform minimal similarity. Microsaccade before you walk around looking"*.

[microsaccades.py](../../../src/analyses/the-remembered-impression/microsaccades.py), run `run-20261220-1227-microsaccades`, half a minute, seed 0, 36 x 64, one step each from the first impression, every one at d' = 0.1.

| Question | Answer |
|---|---|
| How near is that to the twin? | It tells a step from the impression 52% of the time in one look (4 million drawn looks: 52.0%). Three times in four would take 182 looks. |
| How big is such a step? | Noise: about 0.4% of the range. The eye: 0.024 of the twin's pixel up or down, 0.051 sideways. |
| Put together plainly? | They cancel: their mean is the impression, 0.004 away. |
| What structure? | In pixels, every step is at right angles to every other and the count of directions keeps growing (671 at 1,000). In activity it levels off near 30 (the slope's own: 29), though 70 patterns are needed for 90% of it. Eye moves: two directions, and an ellipse. |
| How are they assembled? | Each weighted by how the twin felt it. The sum is then the twin's gradient, got without differentiating: likeness 0.53 to the slope's own with 1,000 steps, 0.98 with 64,000. |
| Are the steps small enough to be straight? | Not quite: the slope is 18% off for noise and 8% for the eye. Twice the step is 18% off from twice the answer; eight times, 98%. |

**What it says of the hologram:** the weight is the part that matters, as the reference beam is. **Not known:** whether the ellipse is the mouse's or the airplane's, whose lines are mostly level; another photograph would say.

**Dropped by Doug:** pairing each step with its opposite. *"Why the opposite? Why isn't this as similar as the things are different versions of an image in a space"*.

**Step 1c is done (2026-12-20; halted for Doug): versions of one impression, placed by the twin's mistakes.** One seed, the impression from the same seed (*"we can assemble seeds later"*). Runs `run-20261220-1301-smallest-set`, `run-20261220-1304-unspecified-angles`, half a minute each.

His measure: *"the probability that the twin could mistake one for the other"*. One half means it cannot tell them apart.

| Question | Answer |
|---|---|
| What sets how near a version is? | The chance of a mistake, alone. No noise: each version is solved for. At 48% the eye moves 0.03 to 0.05 of the twin's pixel, at 30% 0.4 to 0.8. All look like the airplane. |
| The smallest set, angles specified? | The eye: three, 120 degrees apart for the twin. All taken for the first 48.0% of the time, for each other 46.5 to 46.6%. n directions: n + 1. |
| How do three combine? | Three-step phase shifting, pyDHM's `PS3` unmodified: one planar complex picture, 4% off the one by differentiation at 48%, 46% off at 30%. |
| **Unspecified angles?** (*"Wasn't there a technique that takes angles that are unspecified? And we'd get a planar image?"*) | **Yes.** From the table of mistakes alone the versions fall on a plane (99% of the map in two directions, not told to) and the angles come out 0.5 to 1 degree off at 48 and 45%, 2 to 3 at 40%. The combined picture: likeness 0.98 to 1.00. |
| With the table counted from looks? | 45%, 24 versions: 1,000 looks a version, 9 degrees off; 10,000, 4 degrees. At 48%, 21 and 9. |
| ~~Is attention the gradient?~~ Withdrawn, see step 1d. Weighing by probability | For 73 directions (90% of what it feels), 74 versions, each weighted by the probability that a look was of it, give that look's gradient: likeness 0.995. 74 of uniform noise: 0.16. |

**The technique:** Coifman, Shkolnisky, Sigworth & Singer 2008 (*Graph Laplacian tomography from unknown random projections*; abstract read again): unknown angles from the first eigenvectors of the likeness between views, then the planar object. Ours is the flat case: Torgerson's scaling of the distances, then least squares. Their own operator is for views spread all the way round, where the map curves.

**Limits:** a map can be turned or mirrored whole, so it says where versions lie from each other and not which way is up. The 74 versions were built with the twin's gradient, so giving it back checks the combining and is no discovery. Larger sets failed to solve beyond 48% (74) and 40% (12). At angles given wrongly the picture still scores about 0.87, so that score is a weak test; the degrees are the strong one.

**Not yet:** nothing here is finer than 36 x 64. The versions are one impression moved, so together they hold its edges and no new detail.

**Step 1d is done (2026-12-20; halted for Doug): what tiny steps add.** His words: *"that doesn't convince me. You had attention based movies and figures. Is this that? We want to show that tiny tiny tiny equidistant steps from the twins perspective might add anything to the image, even as a stock of possibilities"*.

- **Attention: no, this is not that.** In Sprint 30's movies attention is a place: one moment's answers peak somewhere and the picture changes there. A weighted sum that equals the gradient has no place in it. The claim is withdrawn.
- **The stock:** every 144 x 256 picture whose 36 x 64 block means are the first impression's. Run `run-20261220-1310-what-tiny-steps-add`, [what_tiny_steps_add.py](../../../src/analyses/the-remembered-impression/what_tiny_steps_add.py), one seed, the eye at three places 120 degrees apart for the twin.

| Each step mistaken for the first | The airplane's finer detail: d' a look (how often missed) | Distance to it left after 10,000 looks | Stock's spread gone round the tail | Bits |
|---|---|---|---|---|
| eye still | 0.0006, rounding (50.0%) | all | none | 0 |
| 48% | 0.07 (48.6%) | 73% | 0.6% | 11 |
| 45% | 0.18 (46.4%) | 48% | 2.0% | 50 |
| 40% | 0.33 (43.5%) | 37% | 4.0% | 123 |
| 30% | 0.55 (39.2%) | 39% | 5.6% | 205 |

Distance is judged with the twin's real answers from twelve other places on the same ring. "After 10,000 looks" is the answer heard without noise, held by the prior as 10,000 looks would allow.

**What it says:** tiny steps do add: they let finer detail through that a still eye cannot. What they add is small for one look, and it settles a few of the possibilities and leaves nearly all of them open. **By eye** 10,000 looks change the tail hardly at all, and a million thin it a little and leave faint ripples. The twin is moved much more than the eye is.

**The weak part:** the stock looks like film grain. It is my assumption of how much detail photographs have at each wave, with nothing of what things look like. No memory is in it. The slope check is poor at 48% (63% off), near the limit of the arithmetic; the judging from other places does not rest on it.

**Next, for Doug:** fill the stock from what the mouse has learned and let the steps choose among those; or first let each version be its own impression.

**Step 1e is done (2026-12-20; halted for Doug): where the picture lights up as it falls.** His words: *"Are you sure? As you change the gradient, how much does the image change? Where does it change as you step? As it falls, don't parts of the image light up? Isn't that what it attends to?"* I had said the twin does not attend because it has no eye. That does not follow: attention can move with the eye still.

[where_it_lights_up.py](../../../src/analyses/the-remembered-impression/where_it_lights_up.py), run `run-20261220-1328-where-it-lights-up`, seed 0, 64 moments, 40 steps each, every step mistaken for the one before it 48% of the time. No window, no place, no prior.

| Question | Answer |
|---|---|
| How much does the picture change? | One step 0.05% of the range; 5 steps 0.25% (taken for the first impression 40%); 10 steps 0.5% (31%); 40 steps 2.7% (4%). |
| Do parts light up? | Yes. Half of a step's change is in 10% of the screen. |
| Do they move? | Yes. The brightest place is 7 pixels from where it began after 20 steps and 11 after 40; about three places a fall. |
| Does each moment light its own? | Partly. Two moments' brightest places are 7 pixels apart; their maps share 72%. |
| Is it the airplane, or where the recorded cells look? | Mostly the cells: 92% of a photograph's map is any photograph's (two halves of its own moments share 95%). What is left is real: over the usual, the airplane's ground and underside are lit up to 1.5 times, its open sky down to 0.6, and two halves of the moments agree (r = 0.85). |
| Does it follow contrast? | Not seen: rank 53 +- 5, the next photograph's 50 +- 5. |
| Is it where the moment's answers are highest (Li)? | Barely: 56 against 51 for another moment's place, 26 pictures, standard error 0.9. They are two different things. |

**My reading:** this is the best candidate for attention so far, because nothing about place is put in. Seen through these cells it is confined to the part of the screen they look at.

**Weak part:** a moment is drawn with every cell varying by itself. Real cells vary together, and that could light larger or fewer places.

**Next, for Doug:** use the mouse's own recorded moments in place of drawn ones, and see where they light the picture.

## The plan from here (2026-12-20; set aside by Doug the same day)

**Step 1 is ruled out:** *"No we need the match. Because we will be using DOI as soon as we get this."* The twin stays at 1,074 matched cells. Steps 2 and 3 are on the shelf. What he asked for instead is below, *Getting to know it*.

*"I want to hear something biologically precise with well chosen techniques. If we really can't get resolution of our the twin we can start exploring other interpretations to get something out. I know the details are in there. We just haven't found them yet"*.

**What I had not used.** The twin of steps 1 to 1e reads the 1,074 cells matched across DOI. This sprint has no DOI in it, so nothing needs the match. `floor-no-map-three-knobs-DOI−-all-cells` reads 2,456 cells, is trained (five seeds, on disk), and Doug said of its metamers *"It's clearly sharper to me"* ([The Twins](../the-twins/.cover.md)).

**Where detail can be lost, in the order light meets it:**

| Place | What we know |
|---|---|
| The mouse's eye | Most mice fail gratings finer than about 0.5 cycles a degree (Prusky et al. 2000, abstract read) |
| The eye moving | Head-fixed mice make saccades (King et al. 2023, abstract read). Our twin takes the eye as still, so it learns a smear. 33977's pupil record is suspect |
| The twin's frame | 36 x 64 holds nothing finer than about 0.27 cycles a degree: half of what the mouse can see |
| The cells read | 1,074 of the 2,456 reliable ones |

**A lead, not a proof:** the cells' receptive fields, measured from the recording at 72 x 128, stay at about twice the shuffled power from 0.27 to 0.53 cycles a degree ([figure](../../../src/pipelines/.analyses/digital-twin/resolution/33977-pre-2x-spatial-frequency.png)). The ratio hardly changes over that whole range, which is also what strong coarse power spilling into fine waves would do (no window was used), and edges in photographs tie fine to coarse.

**The steps, one seed, each shown before the next:**

1. **Every reliable cell.** The same airplane, the same fall, 2,456 cells beside 1,074. Nothing to train.
2. **Where the mouse's eye was.** McFarland, Bondy, Cumming & Butts 2014 (*High-resolution eye tracking using V1 neuron activity*; abstract read): each trial's eye position from the activity itself, through a model of the cells. Slide each trial's photograph under the twin, keep the place where the activity is most likely. **It can fail:** find the place with half the cells, and ask whether it makes the other half's activity more likely; against the places found on other trials. If it does not, the eye is dropped.
3. **A finer frame, 72 x 128,** taught on those cells with the photographs moved to where the eye was. Needs Doug's word: it trains a twin. **It can fail:** the photograph's own fine detail against another photograph's, under the same coarse picture; the recorded activity on held-out trials must prefer its own. The 2x twins of September did not seem to learn it, on other data (CaImAn, matched cells, the eye taken as still).

**If 2 and 3 both fail: another reading.** The detail may be held as texture (what kind of detail is here) and not as lines in their places. The technique is Portilla & Simoncelli's statistics, already used here through plenoptic; the same held-out test, with the photograph's fine detail replaced by its own texture. If the activity cannot tell those two apart and can tell another photograph's texture, the detail is in there as texture. Mouse area LM carries texture with higher fidelity than AL (Yu et al. 2022, abstract read); ours is V1, so this is open.

## Getting to know it (Doug, 2026-12-20)

*"What if we fine tune the network as we look. What might that mean? ... We are collecting more information, but maybe we want it run through Guth. Then what might we do with that. Okay we see it. The mouse does. Then it decides to make a decision on what to attend to next. That gets upsampled - with the network that made the painting looking airplane. Can you build the concrete metaphor to use this form of looking? We still use the impression, still use the gradient, but the thing we collect get upsampled and maybe... in a dynamic way that restarts every time, can we dynamically finte tune? What is the thing I am looking for."*

**The key is his own definition:** *"Memory is that the image was in the training."* So a look that the painter is taught at once is a look remembered at once.

| In the looking | In the microscope |
|---|---|
| What the mouse has lived through | The painter's weights: Guth's network, taught only on one session's impressions (`impressions-steady`) |
| Taking in the scene | The first impression, 36 x 64. Every painting holds it exactly |
| Imagining the rest | The painter paints it large |
| Something catches its eye | A moment lights the picture up as it falls; the brightest place is next (step 1e) |
| Leaning in | The twin reads that place twice as near, then four times |
| What it gets there | A close impression: a new moment, the gradient, the same recipe as the first |
| Getting to know it | A copy of the painter is taught that impression, with the lifetime's beside it so nothing is forgotten |
| Seeing it better | The whole airplane is painted again |
| The next thing | The copy is thrown away. It starts over |

**What he is looking for has published names** (abstracts or summaries read, not the papers):

- **Episodic test-time adaptation:** adapt to the one thing in front of you, then reset the weights (MEMO: Zhang, Levine & Finn, arXiv 2110.09506). That is *"dynamic ... restarts every time"*.
- **Adapting a diffusion network while it reconstructs,** from the measurement alone: Barbano et al., *Steerable Conditional Diffusion*, arXiv 2308.14409; Chung & Ye 2024, *Deep Diffusion Image Prior*, arXiv 2407.10641.
- **Learning one subject from three to five pictures** without forgetting the rest: Ruiz et al. 2023, *DreamBooth*, arXiv 2208.12242. Its way of not forgetting is the one used here.
- **Fast weights:** Ba, Hinton et al. 2016, arXiv 1610.06258: synapses that change quickly and fade, beside the slow ones. The closest to a claim about brains.
- **Choosing where to look from what is already known:** Yang, Lengyel & Wolpert 2016, eLife (doi 10.7554/eLife.12215), in people.

**Two forms of it.** (1) Teach the painter the close impressions, as it was first taught: run first, because it is his definition. (2) Let the moment itself teach it: the painter's weights follow the gradient of how likely the moment is, as in Barbano. Not run.

**What is fixed before the result.** Four sittings, the same noise: never learning; this airplane; the same looks with the mouse's moment left out (what differs is the mouse's own); another photograph, not started over. Judged by the twin at close views, kept apart by how much of each had been looked at. If learning helps only where it looked, it copied. If it also helps where it did not look, it got to know the airplane.

**Where it bends the metaphor:** the close impressions start from the photograph itself, as his definition of an impression says. What the twin does not feel there stays the photograph's, so a sharper painting alone does not show that detail came through the cells. The third sitting measures that.

### The first sitting (2026-12-20; halted for Doug)

[getting_to_know_it.py](../../../src/analyses/the-remembered-impression/getting_to_know_it.py), run `run-20261220-1715-getting-to-know-it`, 8 minutes, seed 0. Eight looks, two close impressions each, 150 teaching steps a look. Pictures: [getting-to-know-it](../../../src/analyses/the-remembered-impression/pages/getting-to-know-it/).

**By eye:** before it looks closer, the rubble we love. After two looks the body is round and smooth and the wing has an engine; after eight it is an airplane, still painted in places (the tail's tip, the far engines, the wheels, the ground).

| Sitting | d' from the photograph, close views it had looked at (17) | Taken for the photograph |
|---|---|---|
| Never learning | 5.73 | 0.2% |
| This airplane, after 1, 2, 4, 8 looks | 4.94, 4.25, 3.29, 3.08 | 6% at the end |
| The same looks, the mouse's moment left out | 2.87 | 8% |
| Another photograph, not started over | 5.76 | 0.2% |

- **Learning while looking works,** and it has to be this airplane: the other photograph's looks do not help.
- **Starting over is cheap:** the lifetime's unseen pictures are restored 1% worse after a sitting.
- **The sharpness is the light's, not the moment's.** Left out, the moment changes little that can be seen, and the twin is no farther from the photograph. The close impressions start from the photograph, and a moment bends them by only 2 to 10% of the range.
- **Whether it knows the airplane or copied it is not settled.** At the 11 close views it never looked at, even twice as near, d' goes from 0.83 to 0.80. Little was there to improve: a smooth enlargement is already at 0.82. The far left wing, never looked at, was drawn on as a thin line to the edge of the picture; in the photograph it ends before that.
- **Where it looks does not yet depend on what it has learned.** The eight places come from eight moments of the first impression.

**Next, for Doug:** start each close impression from the painting (what the mouse has in mind) and let only the moment's gradient change it. Then everything the painter learns has come through the activity. It will be slower and may be much less sharp.

## Focus stacking (2026-12-20; halted for Doug)

Doug, on the sitting above: *"this doesn't look like the painting. Why didn't we use that algorithm. Ultimately we're going to want this to be huge. Does it downsample to being the same? If not, downsample, if so just use the initial impression, and maybe let that fall through to get that attentional effect, and then upsample with the painterly Guth. Combine those two using a clever microscopty technique, downsample and let that fall - we need some innovation. Combin the three. Repeat. What does that sequence lead to"*.

**It does downsample to the same:** the painting's 16 x 16 block means are the first impression to 3 parts in 100,000. So the sequence starts from the impression. The painter is never taught, has the same noise every time, and no photograph is used.

**A round:** shrink the picture to 36 x 64; let it fall (one moment, 40 tiny steps); paint what it became; fuse that painting with those before it. [focus_stacking.py](../../../src/analyses/the-remembered-impression/focus_stacking.py), seed 0, 16 rounds, run `run-20261220-1804-focus-stacking`, 14 minutes. Pictures: [focus-stacking](../../../src/analyses/the-remembered-impression/pages/focus-stacking/).

**The fusion** is a microscope's extended depth of field by complex wavelets (Forster, Van De Ville, Berent, Sage & Unser 2004, doi 10.1002/jemt.20092; found through PubMed, abstract read). Each place and scale comes from one slice, never an average. Ours: a slice is in focus where its fall lit the picture most. Theirs: where the coefficient is strongest. We use a complex steerable pyramid, and leave out any check that neighbours agree.

| Sequence | d' from the first impression, round 1 to 16 | Fine detail in the part that was lit (first painting 8.2% of the range) | By eye |
|---|---|---|---|
| In focus by attention, the airplane still there | 3.4 to 2.6 | 8.5% | Settles. The tail and the right wingtip dissolve; soft ripples in the sky |
| In focus by sharpness, the same moments' recipe | 3.0 to 5.0 | 13.7% | Never settles: more contrast every round, 6.6% of it at black or white. The boldest painting |
| In focus by attention, eyes closed | 3.4 to 6.0 | 8.7% | Drifts from the airplane within five rounds, then stays about as far |

- **It leads to a still picture, not a more detailed one.** By attention, the picture changes 3.8% of the range in round 1 and 0.4% in round 16.
- **Looking holds it.** With the airplane gone, the same algorithm ends more than twice as far away for the twin.
- **Our fusion decides where, and the fall also changed what.** One fall moves the small picture by 2 to 3% of the range, and the painter paints those ripples as if they were cloud and smoke. That is what dissolves the tail.
- **Over many rounds, where it lights is where the cells look.** The places ever lit cover 42% of the screen looking and 43% with eyes closed, nearly the same places (94% overlap). One fall still lights its own part.
- The rise in contrast under the sharpest rule is what taking the largest of many does; it is not detail found.

**Next, for Doug:** use the fall only for *where*, and lean in there. Take the lit place of the painting, not of the photograph, and put it on the twin's whole screen; let it fall there; paint it larger; put it back holding the impression it came from. Each lean adds a scale, which is also how it gets huge.

## The bigger twin (2026-12-20; halted for Doug)

Doug: *"I like the idea that neurons with the same MEI are distributed throughout the cortex. We might imagine that every cell is in the same location as every other cell. We then 'upsample' by trying to somehow interpolate the other neurons ... You'd end up simulating the same neuron at other places in the visual field, and in that way, every neuron is a mirror into something much richer ... We would end up with a much bigger twin ... And then, once we have that does our impression process work differently"*.

**The known solution, and we own it.** The canonical twin (`floor-no-map-three-knobs`, probed on the box) is a convolutional core (one 9 x 9 layer without padding, three 13 x 13 with) and, for each cell, a place on the core's map, 64 feature weights and a bias. That is the published what and where (Klindt et al. 2017, arXiv 1711.02653; Lurz et al. 2021, bioRxiv 10.1101/2020.10.05.326256). A cell's what read at every place is one line, nothing fitted; we first did it on 2026-11-06 (`emptiness/painting.py`: Field), and one type at every place tiles (notes 16.8). The core has no fixed size: it reads 288 x 512 as readily as 36 x 64, which is the mouse nearer with its cells unchanged. DOI stays an input.

[the_bigger_twin.py](../../../src/analyses/the-remembered-impression/the_bigger_twin.py), run `run-20261220-2007-the-bigger-twin`, 2 minutes, seed 0. Pictures: [the-bigger-twin](../../../src/analyses/the-remembered-impression/pages/the-bigger-twin/).

| Step | Result |
|---|---|
| 1 The proof | The cells read this way at their own places are the twin's own answers: largest difference 0.0 |
| 2 The ruler | A change of 1% of the range at every pixel: d' 0.25 for the 1,074 cells, 10.7 for every cell at every place (42 times). The cells' share of the screen, as if spread evenly: 13%; every cell at every place: 40%, strongest where the picture has structure |
| 3 Nearer (answers interpolated between places, the picture that gets them, twice the size, three times) | **Art** (I first wrote "failed, by my reading"; Doug, the same evening: *"Please claim your art as art, and do not call it a failure ... Don't count this out. Something is happening there"*). Black and white, patterned at the pixel, with frames at the border. The picture moved 30 to 35% of the range and left it; 2 x 2 means broke by up to half the range. Answers like the interpolated ones: r 0.73 to 0.86. Two starts end alike (r 0.86) |
| 4 Leaning in on the tail (the step approved before) | The fall (d' 3.3) changed the close view by 2.3% of the range. It added blocky ripples in the sky about the tail, no detail: fine detail 3.54% for the painter alone, 3.53% after the fall |

- **A place of the map looks from 5.5 pixels down and 8.3 right of itself** (measured at three places). So at 36 x 64 the left 8 columns and the top 5 rows are felt by no cell. At larger sizes that margin stays 8 pixels.
- **How step 3's pictures came about:** explained, with its checks, in *Sixteen times* below. They are kept and continued there.
- **Denser than cortex:** 1,074 cells at 1,568 places is 1.68 million cells; mouse V1 has about 476,000 neurons a hemisphere (Herculano-Houzel et al. 2013, doi 10.3389/fnana.2013.00035, read). Cortex cannot hold every recorded cell at every place of this map.

**What the published work says** (a literature check by an agent; each read as marked there, abstracts mostly):
- Types apart from place: published. Ustyuzhaninov et al. 2022 (bioRxiv 10.1101/2022.02.10.479884): a continuum with about 30 modes, no discrete types; no retinotopy analysis found in it.
- Reading recorded cells at every place to enlarge the population: **no published instance found.**
- Mouse V1 is not uniform across the visual field: resolution (van Beest et al. 2021, doi 10.1038/s41467-021-24311-5), spatial frequency with elevation (Zhang et al. 2015, doi 10.1038/srep07734), colour (Rhim et al. 2017, doi 10.1152/jn.00849.2016), motion (Sit & Goard 2020, doi 10.1038/s41467-020-17283-5). So "every type at every place" is assumed, and strong.
- A twin's gradient under a denoiser: energy guidance (Pierzchlewicz et al. 2023, bioRxiv 10.1101/2023.05.18.541176, macaque V4, from predicted responses); posterior sampling (Chung et al. 2023, arXiv 2209.14687).
- Eye position and state in a twin: the foundation model's perspective and modulation modules (Wang et al. 2025, doi 10.1038/s41586-025-08829-y). Spatial attention in mice: shown only in trained, cued tasks.
- Movie reconstruction through a twin at 36 x 64 is about 3.4 degrees a pixel (Bauer et al., doi 10.7554/eLife.105081); mouse acuity is about 0.5 cycles a degree (Prusky et al. 2000). Our rig's degrees a pixel: not checked.

**Next, for Doug (mine, his to pick):**
1. The bigger twin inside the painter: at each of the painter's steps every cell at every place reads the estimate and pushes it (the `look` place in `fill`). One painting with the push, beside the same noise without.
2. The test of his idea on recorded cells: another cell's what, read at this cell's place, against this cell's held-out answers.
3. The same twin taught on the photographs at 72 x 128, if the rig's degrees a pixel leave room.

## Sixteen times (2026-12-20; halted for Doug)

Doug, of the black and white pictures: *"Please claim your art as art, and do not call it a failure ... there is a wisp of the sort of patterns that I have been expecting to crop up somewhere in here. They seem to be in a digital form that is aestehtically beautiful and perplexing. Don't count this out. Something is happening there"*; *"PLEASE always enlarge 16x or 32x. We are trying to make a high resolution photo. Experience is infinitely detailed by its nature"*; *"is there no way to interpolate the twin directly? There's as gradient in there somewhere. What does it look like to upsample it to 16x. What does the remembered first impression look like?"*; *"if we do add the cells, I want there to be actual neural activity vectors generated. I want to know that there is a hypothetical representation"*; *"Yes build your next idea aftre addressing my ideas ... I want BIG images, with interesting details filled in. I want to see the artifact textures"*.

[sixteen_times.py](../../../src/analyses/the-remembered-impression/sixteen_times.py), run `run-20261220-2238-sixteen-times`, 10 minutes, seed 0, the box's GPU (16 GB, so the bigger twin is read a part at a time). Pictures, one a file at 576 x 1024: [sixteen-times](../../../src/analyses/the-remembered-impression/pages/sixteen-times/).

**Two ways the bigger twin reads a picture 16 times the size.**
- **The mouse nearer:** the cells as they are, on the bigger picture; each sees a sixteenth as far across the scene. 1,074 x 568 x 1,016 = 620 million answers. This is the way the art was made.
- **The twin interpolated** (his question): the picture the same size on the eye, each cell at 16 x 16 places for every place it had. A cell part of a pixel along reads the picture's 16 x 16 means taken that much along. Every answer is the twin's own answer to a 36 x 64 picture; nothing of the twin is resampled. 1,074 x 448 x 896 = 431 million answers. A transform made to answer at every shift is the undecimated one (the algorithme a trous: Holschneider et al. 1989; Shensa 1992; named from memory, not read today). At no shift it is the twin: largest difference 7e-7.

**The activity generated** (his "actual neural activity vectors"): the first impression -> every cell at every place (1,684,032 numbers, computed, saved in the artifact) -> each cell interpolated between places onto the finer map (ASSUMED: between two places a cell answers in between). Every picture below was asked to give this vector; each was then read by both ways.

| Picture, 576 x 1024 | Like the generated activity (r): the mouse nearer | The twin interpolated (r; d') | Detail finer than 2 x 2, % of range | At black or white |
|---|---|---|---|---|
| The impression only enlarged | 0.38 | 0.9971; 650 | 0.4 | 0.1% |
| The art, continued (the mouse nearer, twin alone) | 0.39 | 0.902; 3,716 | 27.0 | 51% |
| The twin interpolated, falling (twin alone) | 0.40 | 0.9990; 406 | 2.0 | 3% |
| The twin interpolated, the art's recipe | 0.40 | 0.9990; 407 | 1.5 | 2% |
| The painter alone | 0.41 | 0.9973; 633 | 2.3 | 0.2% |
| The painter, the mouse nearer inside | 0.49 | 0.9915; 1,120 | 8.7 | 10% |
| The painter, the twin interpolated inside | 0.43 | 0.9985; 482 | 3.0 | 0.4% |

My readings of the pictures (tentative; his eye stands):
- **The twin interpolated, alone:** the airplane stays, with more contrast, under a plaid of thin level and upright lines one impression pixel apart, and frames at the border. The plaid is the recipe's: a step at every block edge (each 16 x 16 is held to the impression) and a line at every place, where the in-between rule bends (measured: the change is 2.5 times stronger on one row of every 16). It adds almost nothing finer than 2 x 2. Its push is smooth, blobs two to three impression pixels wide in a chequer along the airplane.
- **The painter with the mouse nearer inside:** a new picture. Long level hatching across the sky, the tail a column of upright streaks, the fuselage a band of black and white brickwork, stipple on the ground. 13% of the range from the painter alone.
- **The painter with the twin interpolated inside:** the painter's painting, moved 3.6% of the range, with a few thin level lines in the sky.
- No picture, seen 16 times nearer, makes the cells answer as they did to the first impression (r 0.49 at most).

**How the art came about** (checked where marked):
1. It was asked that every cell at every place answer to the picture twice the size as it did to the picture before. A plain enlargement is too smooth for that (r 0.54 to 0.73), so contrast has to be put back at the new pixel: the same demand at every doubling.
2. Every 2 x 2 was held to the picture before, so only three patterns could be added in a 2 x 2: upright stripes, level stripes, checker. These are Haar's three wavelets. Each doubling writes one band of them and the twin chose every one. Measured in the 288 x 512 picture: 18.5, 18.8 and 13.8% of the range; 45% of its contrast is in waves shorter than 2.8 pixels.
3. Adam moved every pixel as far as every other whatever its push, 300 times, so a pixel shows which way it was pushed and not how hard: half the pixels end at black or white. CHECKED at 72 x 128: the same climb in proportion to the push gives the same frames and stripes in greys (16% at black or white against 31%; detail alike r 0.57; answers r 0.81 against 0.86). The pattern is the twin's; the black and white is the recipe's.
4. Two different starts ended alike (r 0.86): the answers decide the pattern, not the start.
5. Where the picture before is already black or white the hold breaks (the 576 x 1024 picture's 2 x 2 means differ from the 288 x 512 one by 15% of the range, rms).
6. Not explained: why the stipple lines up along curves that sweep across the sky.

**His two questions.**
- *How do you generate plausible values?* On the twin's own screen it is a reading, not a guess: the core gives 64 features at every place and a cell's what read there is its answer. Finer than the screen it needs a rule; I used "in between", and its bends show in the picture. A network taught on generated values learns the rule that generated them, nothing of the mouse.
- *How hard is it to train?* The photographs stood on the screen at 144 x 256 and we hold them (as_shown.py). A three-knob twin is 2.3 minutes a seed at 36 x 64 (Sprint 29); by pixels, about 10 minutes at 72 x 128 and 40 at 144 x 256 (estimate). The work is the design: the same kernels would cover a quarter as much of the scene. Nothing finer than 144 x 256 was shown; a mouse's acuity (about 0.5 cycles a degree) is about what 72 x 128 holds here.

**Next, for Doug (mine, his to pick):**
1. The same at 32 times (1,152 x 2,048); about four times the run.
2. A smooth in-between rule (cubic) for the generated activity, to see the plaid's lines at every place go and what stays.
3. The twin taught on the photographs at 72 x 128 or 144 x 256, then every cell at every place of that: the only step here that brings new detail from the mouse.
4. Why the stipple flows: the same climb from two more starts at 576 x 1024, and its direction field drawn.

## New and seen (2026-12-21; shown to Doug)

**Asked.** Doug, of scales tiled on attention: *"we might even want to train a twin with all but one of the test images, so they are all seen, yet the test image we use is new. Let's try that as the twin and use the lemur"*; *"Remember that we use the regular metamer for this. Let's do new lemor and airplane"*; of the lemur's trials, *"take the one closest to the average in Euclidean distance"*. His whole design and his other ideas of the day are in [His ideas to explore](../photographing-consciousness/41-his-ideas-to-explore.md), entry 10.

**Done.** Run `run-20261221-1550-new-and-seen`, three minutes. Pictures `pages/new-and-seen/`, six, 576 x 1024, one a file.
- **The twin** floor-no-map-three-knobs-lemur-new, seed 0 ([the_twin_lemur_new.py](../../../src/analyses/the-remembered-impression/the_twin_lemur_new.py)): floor-no-map-three-knobs in everything, and it also learns from every trial of 99 test photographs; the lemur's eye (10 trials a recording) it never sees. 11,584 trials learned from; validation correlation 0.451 (floor-no-map-three-knobs seed 0: 0.447).
- **The trials.** The lemur's eye before DOI: trial 2653, the nearest of its ten to their average (distance in the twin's units, mine). The airplane before DOI: trial 1149, learned from.
- **The regular metamer** of each, the report's recipe unchanged ([new_and_seen.py](../../../src/analyses/the-remembered-impression/new_and_seen.py)).

| | The lemur's eye, new | The airplane, seen |
|---|---|---|
| Error left by the regular metamer | 0.78 | 0.43 |
| Error of the photograph itself | 0.99 | 0.54 |
| Metamer's pixels beyond the screen's black or white | 16.0% | 13.8% |

**Read.** The regular metamer of a recorded trial is not exact (1 is a cell's whole spread), and nothing in the recipe keeps a pixel on the screen. Both bear on his *"I think we want the single trial metamer to be an exact metamer and we use that as a hard constraint"*.

**Next, his:** the rule that combines the scales (his question; my answer is in entry 10). **Approved by him, next:** the MEIs by twin and painter (entry 8).
