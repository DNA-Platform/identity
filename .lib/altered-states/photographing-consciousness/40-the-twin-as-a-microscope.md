# The Remembered Impression: the twin as a microscope

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The analogy

Read this first, and often. Doug, 2026-12-19: *"What does remembered mean? What is impression? Memory is that the image was in the training. Impresion means
it is a metamer starting with the object of attention (which is the subject matter of the photograph). Say that back to me and explain it in five
paragraphs so you internalzie and then write that down in photographing consciousness in the chaper for this, and read it frequently."* What I said back:

**The subject.** A photograph has a subject, and ours is the airplane. The mouse is looking at it. It is in front of the animal now, light is coming off it,
and it is the object of attention. What we want to photograph is not the airplane, and not the cortex, but the seeing of the airplane.

**Remembered.** The airplane was in the training. The twin learned this animal's answers to it, along with thousands of other pictures, so the one who is
looking already knows it. "Remembered" does not mean the plane is gone and being called back to mind. It describes the looker: this is familiar. That is why
everything that takes part in the seeing, the twin and the diffusion network alike, has to have learned the airplane too.

**Impression.** An impression is a metamer that starts from the airplane itself. Starting there is what makes it an impression *of* the airplane: the thing
presses, and it leaves a mark. The mark is not the thing. It is a different picture that the cells answer the way they did in that one moment, made while the
airplane stays in view. Start from a blank instead and you get eyes closed, which is something else.

**The remembered impression, and the experience.** Put together, it is something familiar, met now. Light and memory work at once: the light holds the scene,
and what was learned fills in what the light cannot carry. Then attention moves. Each look gives another impression, sharp where it attended and soft
elsewhere, and together they are a perspective. They become one coherent picture with more in it than any single look brought. That picture is the
experience, and it has to be large because its detail is finer than any one look.

**Where I kept going wrong.** I treated the airplane as an answer to be hidden and then guessed at. That is how you test a model. In a photograph, hiding the
subject is leaving the lens cap on, and leaving the airplane out of the network turns something familiar into a stranger. *"What do you need to do to stop
treating this as an experiment and start seeing it as a photograph."* So before each step I ask: what is the mouse looking at, and does it know it?

**What is right** (Doug, 2026-12-19, late). *"Right is what the twin says. We are photographing a high resolution experience of reality, not reality itself."* *"We are trying to photograph what seeing
like this mouse looks like, and the 'twin' is literally the mouses twin."* The airplane on the screen is where every look starts; it is not the answer sheet. A texture the twin adds that the screen never had is
not an error: it is what the photograph is for. The only thing that can be wrong is our reading of the twin. His anchor for the instrument: *"Valid microscopy under an interpretation of the twin that is
isomorphic."* What I take faithful and isomorphic to mean is in [Sprint 31's anchors](../projection/31-sprint-31--wave-function-photography.md). I had written, as a worry, that agreement between two techniques
*"doesn't make the twin right"*. *"Nancy, you kill me."*

**A new experience, later.** *"Keep the other network so we can do a new experience too. Let's ultimately do both and compare."* The network taught the airplane
is `familiar`; the one that never saw it is `as-shown-longer`.

## Whose idea

Doug's, 2026-12-18. *"Hyperacuity from small eye movements - this was the intuition that occured to me"*; *"I want to see
interpolated patterns when I zoom in. That is the idea"*; *"There should be phase. In opposite directions things cancel
completely at that distance creating a frequenct no? And at angles, they are something else"*; *"Yes this is a real and
precise analogy"*; *"I want it to be from microscopy. That is a given. We are building a camera right? We are zooming in.
It is a microscope. So the cryo-EM works"*; *"We don't want you writing it. We want you getting code from academic
publications"*; *"you can't choose it without knowing the solution to the unknown. If we can't know, how can we say its
the right one"*; *"Come up with a proposal with all unknowns solved"*; *"Remember Guth correction as a last step"*;
*"imagine that a photo is composed of a basis set. Think wavelets while picturing MEIs ... Are we, can you agree,
jittering the phase of those components? ... But I'm not sure the 3D reconstruction is the right enpoint"*.

**The name** is his: *The Remembered Impression*, after Edelman's *The Remembered Present: A Biological Theory of
Consciousness* (1989). **The remembered impression** is a trained trial's metamer at DOI 0, started from the image the
trial showed, read by one seed: *"memorized in training, and the impression involves experience because it starts from
the image as if in front of the viewer"*. The analysis: [the-remembered-impression](../../../src/analyses/the-remembered-impression/.cover.md);
its reports: [reports/the-remembered-impression](../../../src/reports/the-remembered-impression/.cover.md).

## Where it stands

**Status, 2026-12-19:** building. The process is modelled, its premises are measured on the twin, and the first
print that holds together as a photograph is made ([the lens](#the-lens-that-makes-the-print-2026-12-19) below). The
theory paper is [The Remembered Impression](../../theory/the-remembered-impression/main.tex). What is below in this
section is the state of the evening before, kept for RELION, which is parked.

**2026-12-18, the evening:** RELION 5.0.1 installed on the box (2026-12-18, evening: CPU, 123 programs, after two
stops for missing headers, libtiff's and libpng's, both then built in place; cmake from Kitware's release because the
box's Python cannot make an environment). Checked for it: the box (RTX 5080, 16 GB; 24 cores,
60 GB; gcc 13; no CUDA toolkit, cmake, MPI or FFTW; TIFF and PNG without headers; Docker closed to our user), so RELION
5.0.1 is built for the CPU under `.tools/relion` with everything it lacks built in place
([install_relion.sh](../../../src/analyses/the-remembered-impression/install_relion.sh)); the VEI paper's code, read
(`cajal/microns-vei-2025` at add59cca9a3e, MIT); the unit of the radius, one single trial's misfit before DOI (the
metamer error, median 0.68, quartiles 0.50 to 1.00, 140 trials). Before it: the fly's-eye control at DOI 0, back
projection alone, the twin's say a tenth of the algorithm's (`mri.py --upsample 0`).

## The lens that makes the print (2026-12-19)

His, 2026-12-19: *"Did you capture how to compute the VEI-like metamers from image (impressions) so we can actually build
this form of lens to focus something in much higher resolution due to the upsampling powers of memory?"*; *"we need the
actual computation to build this image. I want very very high res photos. Think nature submission. WE will start by just
getting a high res photo and see what's filled in"*; *"it needs a careful use of sampling impressions. weighting them
appropriately and adapting ... a very large number of them to the wave equation ... careful to be formal"*.

**What it does.** One impression is the light. Each doubling of it keeps the light exactly (every small pixel stays the
mean of the 2 x 2 it covers) and leaves only the detail open. *(Corrected 2026-12-19, late: this section marks its prints against the photograph on the screen and calls that "the true detail". That is the wrong standard. See [What is right](#the-analogy). The numbers are kept as a record of what that network does, not as a score of an experience.)* What fills the detail is a law learned from the
photographs as they stood on the animal's screen, 144 x 256, of which the twin's 36 x 64 frames are the exact block
means. So the first two doublings have a true answer, and any print can be marked against it.

**How the many drafts come in.** Miyasawa's identity: the slope of the log of the summed, spread-out drafts is their
weighted mean less the place it is taken from. A network taught by squared error returns that mean, so one pass weighs
every draft there is, each by its own probability. That is his very large number of impressions, weighted, in the wave
equation's own form (the slope of log psi), without drawing them one at a time.

**What it earns**, on 48 photographs kept out of the teaching, against the true detail:

| | r with the true detail | strength of the detail |
|---|---|---|
| smooth enlargement, to 72 x 128 | .56 | .57 |
| the lens before it | .52 | .89 |
| **this lens** | **.59** | **.98** |

The airplane, never shown to it, holds together: body, nose, wings, tail. Its engines and wheels are the network's own. *(This network had
not been taught the airplane, so it is not the familiar experience; see [the analogy](#the-analogy).)*

**Whether the activity has a say.** The same photograph was held and only the activity changed. To the eye the trial's own
activity leaves the airplane as it was, and a trial recorded at another photograph darkens or bleaches it. The detail hardly
changes: it is filled in from the photographs the animal was shown, **not from the twin**. (Percentages once stood here that
compared metamers pixel by pixel. Withdrawn 2026-12-19: never correlate a metamer.)

**So this is not yet his lens.** It upsamples one remembered impression. The drafts are not in it, and his rule is that the
twin is the source of what is filled in. It is an upsampled impression, not a photograph of a familiar experience.

**Open, and his to rule on:** whether a network taught on the world's photographs may shape the detail, or the animal's
own 4,629 alone; whether one settled print is the experience, or what all the prints share. Past 144 x 256 the light gives nothing, so the detail is whatever fills it in; the law is reused there on the assumption that photographs look alike
across scale.

Code and every attempt before it: [the-remembered-impression](../../../src/analyses/the-remembered-impression/.cover.md),
*The lens*.

## The angle of a push (Doug, 2026-12-19; supersedes the VEIs below)

*"the VEI should be chosen to be perturbations - and the change in the activity can represent a probability that might be
able to be interpreted as a distance that would correspond to an angle"*. It answers his own question of the evening
before (*"But we don't have angles"*; *"you can't choose it without knowing the solution to the unknown"*).

- **Why pushes and not strict VEIs:** a VEI keeps the twin's answer, so its distance is zero and it has no angle. A push
  the twin notices is a new measurement and has one.
- **The chain:** answers f to the picture and g to the pushed one; the overlap of the two single-trial activities (the
  Bhattacharyya coefficient); angle = arccos(overlap). With bell-shaped scatter and d the change in units of it,
  p = exp(-d^2/2), overlap = exp(-d^2/8) = p^(1/4), angle near d/2 when small. For quantum states the statistical
  distance is the Hilbert-space angle (Wootters 1981, abstract read): the published link between his probability,
  his distance and his superposition.
- **What I added:** a probability cannot tell a push from its opposite; the direction of the change in activity must be
  kept with it. So a view has two angles, how far (the tilt) and which way (around the photo).
- **In microscopy already:** Coifman, Shkolnisky, Sigworth & Singer 2008 (read): views at unknown angles, the distances
  between them made into probability-like weights, each view's angle read from the weights' first two eigenvectors, then
  the standard reconstruction. Their distance is between pictures; his is in the twin's answer. `relion_reconstruct`
  takes pictures with their angles (a STAR file) and can weight each (`--fom_weighting`), so the twin supplies what
  RELION would have had to guess.
- **Measured on our twin:** [angle_of_a_push.py](../../../src/analyses/the-remembered-impression/angle_of_a_push.py);
  the numbers and the page are in
  [the thread of Doug's insights](../../../src/analyses/the-remembered-impression/the-thread-of-dougs-insights.md).
- **Untested, and everything rests on it:** that an angle in the activity acts as a view's angle in the picture. First
  picture proposed: the ring (the remembered impression in the middle, eight pushes at one angle around it, opposite
  ones opposite, one seed a page); something should slide as the eye goes round.

### The idea, and why each part of it follows (Doug, 2026-12-19)

*"we're trying to get something to hallucinate normally ... Filling in textures and patterns from prior knowledge and the
source of that is the twin"*; *"the higher resolution the image, the more we can zoom in and see those patterns"*.

Seeing is already filling in: the eye supplies little and what the animal has learned supplies the rest. The twin, given a
photo, is to do the same, and whatever is added must come from it. I had written his reasons down as eleven fixed
constraints; he corrected that (*"Do you see that you are not trying to comprehend?"*). What each one is:

- **A picture** is not a rule of ours. Nothing here has stereo vision, so anything but a picture *"is not to represnt what
  an animal is experiencing"*. A solid map was never a candidate.
- **The size** has a reason: at 36 x 64 there is no room for anything filled in to show.
- **Patterns are the hypothesis**, not a requirement on the method. Size is what lets it be tested; a method that stops at
  2x makes the test impossible.
- **The standard** is *"inspired by what the brain does something analogous to"*. Microscopy serves that.
- **Averaging** *"only when justified by the math, and we are in deeply nonlinear territory"*.
- **Phase, opposites cancelling**, was *"a suggestion for how to comprehend it"*, an analogy to what the VEIs represent.

**A correction (Doug, 2026-12-19).** I wrote that a microscope only recovers detail in its views, and that here the detail
is in no view. *"no! The VEIs are in fact pictures, impressions, from different angles"*. He is right: a VEI is the twin's own
picture, so what it holds beyond the photo is what the twin supplies, and recovering it from the views is microscopy.

**The hard constraint (Doug, 2026-12-19).** The picture is to be a candidate for Nature's photograph of the year, and
*"they will need this to be a real photograph from a microscope"*; a wave reconstruction is *"a quantum processing step, a
digital computation which is also fine"*. What follows (mine):

- The light is real: a two-photon microscope filmed these cells. So one trial's **recorded** activity has to be the
  exposure; a picture made from the twin's expected answer alone holds no light.
- The caption says what it is: reconstructed computationally from a two-photon recording.
- **Guth's denoiser stays out of this picture.** It is a network trained on photos, from the work on diffusion models;
  Nature said in 2023 it would not run photographs made wholly or partly with generative AI (search summary; its policy
  pages are behind a sign-in, unread). Springer Nature's guidance (read): non-generative tools that *"manipulate, combine or
  enhance existing images"* are disclosed in the caption and reviewed case by case. Ask the editors before relying on it.
- Showing the views to the animal under the microscope, as the paper showed its VEIs, would make every view an exposure.

**The older drawings of hallucinations** ([The Altered Cortex 6](../the-altered-cortex/06-generating-the-hallucination.md))
are not to be used for this (Doug, 2026-12-19: *"I wouldn't use my old experiments drawing hallucinations"*).

### The wavefunction, derived (2026-12-19; the idea his, the derivation mine from published parts, untested on the twin)

Doug: *"the VEIs are in fact phase shifted approximately. This is a reall metaphor"*; *"use the fourier transform to figure
out how the MEI changed the picture on average and what vector it, approximately changed. It might be in 2D + contrast
space"*; *"an image telling another image what values are likely at other pixels, weighted by how different the
[evoked response] is from the original impression"*.

**The views, adapted from the paper.** Ding et al. start twenty copies at one cell's MEI and push them apart while that cell
keeps 85% of its answer. Ours start at the remembered impression x0, the whole population answers, and each view y_j may
change the answer by a chosen angle.

**Step 1. Probability gives a vector.** P(r | y) is the twin's law of one trial's activity r for a picture y. Its square root
has length 1 (the squares sum to 1), so every picture is a direction:

    <x0|y> = sum_r sqrt( P(r|x0) P(r|y) ) = cos(angle)

That is his weight, how different the evoked response is. Published: Bhattacharyya; Brody & Hughston 1997 (gr-qc/9701051,
*"By taking a square root we can map each density function to a point on the unit sphere"*). It is real and never negative:
nothing can cancel yet.

**Step 2. Small pushes have a geometry.** For pushes d and e of the picture, (d, e) = (1/4) d' F e, with F the twin's Fisher
information about the picture, and the angle of a push is sqrt((d, d)).

**Step 3. His phase shift makes it complex.** Let J turn every wave in a push by a quarter cycle; J J = -1. If the twin
answers a push and its quarter turn alike, (Jd, Je) = (d, e), then

    <d|e> = (d, e) - i (d, Je)

is a complex inner product, J is the i, and opposite views can cancel. Brody & Hughston, section 1: *"The specialisation to
quantum theory requires an extra ingredient, namely, a complex structure"*; section 8, the same two conditions. So the
premise of the whole construction is the one he read off the paper. There: a few cells' VEIs are the MEI at other phases; in
many more, part of the field takes shifted crops of one texture and the rest is fixed. A shift by s turns a wave k by k.s,
so a crop is a phase turn at every frequency. The fixed part does not turn: it is the reference a hologram needs.

**Step 4. The vector of each view.** In a window, the ratio of Fourier transforms:

    Y_j(k) / X0(k) = (1 + c_j) exp( i (phi_j - k.s_j) )

The slope of the phase is the shift s_j (2D), the size is the contrast c_j: his three numbers. The phase at k = 0 is a fourth,
phi_j: a turn without a move. Published code, in our .venv: scikit-image's `phase_cross_correlation` (subpixel).

**Step 5. The wavefunction.**

    psi(v) = sum_j <v|y_j> <y_j|x0>

<v|y_j> is what view j says the value at place v is, its move and turn undone; <y_j|x0> is how near its evoked response is to
the impression's. His sentence, term by term; in quantum mechanics, the impression written in a set of other states. Two
opposite views of equal weight multiply each wave by 2 cos(k.s): waves four shifts long cancel, which is his *"In opposite
directions things cancel completely at that distance creating a frequenct"*.

**It is ptychography.** "Ptychography of pure quantum states" (Scientific Reports 2019, read,
https://doi.org/10.1038/s41598-019-52415-y) rebuilds a wavefunction with the microscope's algorithm. Thibault & Menzel 2013
(Nature 494, 68; abstract) is the mixed-state version.

| ptychography | here |
|---|---|
| the probe moved over the sample in overlapping places | the views, each at its shift s_j |
| the detector keeps each wave's size and loses its phase | the cells: a phase-blind cell's activity is the squared size |
| keep the estimate's phase, take the detector's size, go to the next place, repeat | the same loop |
| the object, with amplitude and phase, wider and finer than one view | psi, the big picture |

Code: PtyLab (academic, non-commercial), PtyPy (carries a patent notice); neither installed.

**Already measured (the airplane, five seeds).** A wave packet slid by s overlaps itself by exp(-sigma^2 s^2 / 2). Taking
sigma from the quarter-pixel slide alone (0.51 radians a pixel, one wave in about 12 pixels):

| slide, pixels | 0.25 | 0.5 | 1 | 2 | 4 |
|---|---|---|---|---|---|
| measured angle | 7.2 | 14.6 | 27.7 | 50.6 | 78.1 |
| packet's | (7.2) | 14.4 | 28.4 | 53.2 | 82.6 |

The small slides would agree for any smooth overlap; only 2 and 4 pixels say anything, and they are near.

**Not nailed down.** (1) Step 3's premise on our twin: push, quarter-turned push, same angle and 90 degrees apart? Forward
passes only, not run. (2) Step 5 uses two rulers, pixels in <v|y_j> and activity in <y_j|x0>. They are one only through F, and
the views must cover the space (their projectors sum to 1); the ptychographic loop solves for this instead of assuming it.
(3) Whether one impression's views fit one larger picture: rebuild from all but one and predict the one left out.

## The technique, in plain words

1. **The views.** Many VEIs of the remembered impression: pictures that the twin reads as the impression (each within
   a radius of its answer), pushed as far apart as that allows. Each is a different state the twin accepts.
2. **The microscope.** A published reconstruction treats the VEIs as a microscope's views of one object at unknown
   placements: every view keeps a probability over all placements, the object is rebuilt from every view at every
   placement weighted by that probability, and iterating concentrates each view on its place. Before the object is
   known each view is spread over all placements at once; iterating collapses it (his wavefunction and collapse).
3. **The check.** The views split into two halves, each rebuilt alone: what both halves agree on is supported, the rest
   is not (the Fourier shell correlation at 0.143). And first, a known object through the same pipeline must come back.
4. **The last step.** Guth's denoiser on the result, shown with and without.

**A correction (2026-12-18, mine).** Step 2's weights are probabilities: never negative, and they only add. Nothing
cancels there. Waves with phase, which do cancel, enter only in the hologram below. I had told Doug the two were one
thing; they are two steps.

## After the map: the hologram (proposed)

Doug, 2026-12-18: *"Don't I want to see the 2D interpretation of this 3D image? Might we need a hologram? Not
inspiration - literally might the math of holograms be the next processing step?"* Yes, literally. A hologram is the
flat record of a solid object: the object's wave O on a plane, recorded against a reference wave R,
`H = |O + R|^2 = |O|^2 + |R|^2 + 2 |O| |R| cos(phase of O - phase of R)`. One flat picture; each angle gives back a
view; magnified, it is fringes (Gabor 1948; the tilted reference, Leith & Upatnieks 1962).

- **Ours or the twin's:** the wavelength, the distance and the reference's tilt are our choices, and they set the
  fringes' spacing. Only how the fringes bend comes from the map. Shown always beside the same hologram of a featureless
  object, so that our fringes are not read as the twin's.
- **It adds no information** to the map, and it inherits the map's failure if 3D fails.
- **Without the solid object:** the steerable pyramid already gives a flat picture with an amplitude and a phase for
  every pattern, none of it from an optical choice. The fallback, and the first to run.
- **Code:** odak (Aksit, Kavakli and colleagues, UCL; pip; angular-spectrum propagation); OpenHolo's Python package
  (point clouds). Neither installed.

## An experience, and how its impressions are sampled (2026-12-18; supersedes the VEI recipe in the plan's table)

Doug: *"I wanted to use VEIs by inspiration, not literally. Maybe we want to give them a slight push, but we should be
choosing images to use in the EM microscopy technique based on how the experiment samples"*; *"we are building an
experience not a memory. The semantics of memory are because we are using an image in the training. We can repeat this
on a test image to generate a new experience versus a familiar or a repreat experience"*; *"We fill in almost all
detail ... We are building a familiar expreience - from a memory with many impressions over time, all assembled into
one image that has a lot more detail than the light collected by our retina"*.

- **The big image is an experience**, familiar (a training photo), new (a test photo the twin never trained on) or
  repeated. The mouse's own history differs: it saw each test photo ten times before DOI and ten after.
- **How cryo-EM samples:** many copies land at random, each is photographed once and faintly, nobody poses them, and how
  often a view turns up is data.
- **REFUTED the same evening** (Doug: *"But we only have one trial per image"*; and a departure lent from another photo
  is not this trial's own pattern). Kept so that it is not proposed again: **the trials are the particles (mine).** On every trial the mouse's activity departed from what the twin
  expected. The photo's expected answer with one recorded departure is one impression, made into a picture from the
  photo: 4,873 departures before DOI, 4,768 after, none invented and none pushed. It assumes a departure recorded on one
  photo could have happened on another. The check is a test photo's own ten trials, which need no borrowing.
- **The slight push** is the microscopist's tilt of the stage, used when every particle lands the same way up (Tan et
  al. 2017): added only if the impressions leave directions unvisited.
- **Open:** departures give many impressions, not finer detail. That comes from other photos the twin has learned, seen
  closer, and from Guth.

## Where the stack comes from, and how it folds into one big image (2026-12-18, researched, not built)

Doug: the 3D map *"lacks a unique interpretation ... They represent lots of different interpretations aggregated into a
single hypothesis ... Doesn't a hologram solve the problem of providing a unified 2D interpretation of a coherent set
of 3D images?"*; *"we could construct many images by going down the stack in many different angles and they all give you
different images ... How do we fold that up into one BIG image?"*. A slice or a projection of the map, which is what
this chapter had planned to show, is not an image of anything.

**The stack's height is how freely a pattern slides.** RELION never sees height; it gives each view a turn. Turned by
an angle f, a point at height z lands at `x' = x cos f - z sin f` (Abookasis & Rosen 2003, their Eq. 1). So a pattern
that slides more as the view turns is placed higher, and a locked pattern stays in the middle plane. In the bipartite
field the fixed subfield would lie flat and the texture would stand off it (my inference). I had told Doug there was
nothing in 3D here and the height would be made up; withdrawn, with a condition:

- **The condition:** the patterns must slide together, two turns a view accounting for all of them. If each slides on
  its own, the height is made up.
- **The test, before RELION:** the table of slides, views by patterns, and how few numbers a view it needs (the rank
  argument of Tomasi & Kanade 1992). On a made-up stack one number a view explains 86% of the slides; the same slides
  shuffled pattern by pattern, 8%; and slide per turn gives back each pattern's height (r 0.998).
- **The limit:** from small unknown turns a height is known only up to a stretch (Belhumeur, Kriegman & Yuille 1999,
  the bas-relief ambiguity).

**Three published folds:**

| fold | a place in the big image holds | seen whole |
|---|---|---|
| integral photograph (Lippmann 1908) | a small tile of every view of that place | the impression, in facets; no waves |
| overlap-add stereogram, OLAS (Padmanaban, Peng & Wetzstein 2019) | every view of that place as a fringe, its direction and spacing the view's angle (`u = sin(angle) / wavelength`) | the impression; fringes close up |
| Fourier hologram (Abookasis & Rosen 2003) | one whole view, as one complex number | not a picture until it is lit |

**Chosen to propose: OLAS.** It is the inverse of the short-time Fourier transform, the local patterns-with-phase
picture of this chapter. Views alone do not fix the fringes' phase (the paper calls the inversion ill-posed); the height
does (`exp(i k z (1 - cos angle))` in the authors' code). **That is what RELION is for here:** it supplies the height, and
`relion_project` makes the evenly spaced views. Code: github.com/computational-imaging/olas, MATLAB, academic use. The
big image's size, the range of angles and the wavelength are ours to set.

## Seeds against VEIs (proposed change to the plan)

Doug, 2026-12-18: *"I'm also wondering if we want more seeds. Don't they provide a lot of novelty? Might they not be
better than many VEIs? Not sure how to compose them"*. They are two kinds of novelty: VEIs show how far one seed's
tolerance reaches; seeds show which tolerances are the data's and which are one network's accident.

- **The one-seed plan has a flaw (mine).** Split one seed's VEIs into two halves and both halves share its blind spots,
  so they agree on its accidents and the resolution curve passes them as supported.
- **The repair: halves split by seed.** Seeds 0 and 1 against 2 and 3, or every such split of the five. RELION takes a
  given split (`rlnRandomSubset` in the particle file; `exp_model.cpp`, `divideParticlesInRandomHalves`, draws its own
  only when none is given).
- **Three ways to compose them:** *pool* (each seed makes its own VEIs, all go in as views, the split by seed);
  *agree* (one VEI must satisfy every seed: the intersection, fewer and safer); *together* (the seeds' activity
  averaged, as the VEI paper's ensemble and our metamers do). Never an average of pictures.
- **What we have seen:** at DOI 1, in all seven images, the ten metamers grouped by the trial and not by the seed. Seeds
  differ, but less than the trial's state does. How far their blind directions differ is not measured.

## The reading: the photo as patterns with phase

A photo can be written as a sum of patterns, each at a scale, an orientation and a place, each with an amplitude and a
phase (a complex wavelet basis: the steerable pyramid, Simoncelli & Freeman 1995; Portilla & Simoncelli 2000). A
pattern's phase is where its stripes sit inside it; shifting the phase by an angle slides the pattern sideways by that
fraction of its wavelength (the Fourier shift theorem, locally). Units that respond to a pattern's energy and not its
phase let it slide (the energy model of complex cells, Adelson & Bergen 1985). The VEIs found a bipartite field (Ding
et al. 2026): a fixed, low-frequency subfield and a shift-tolerant, high-frequency texture subfield. In this reading
**the VEIs jitter the phases of the fine patterns and leave the coarse ones locked**: his "jittering the phase of those
components", with the qualification that the jitter is selective by scale and place. Sliding each pattern its own amount
is not a rigid object turning, which is why a 3D reconstruction may not be the right end point.

## The plan, every unknown given a value

| step | value | why |
|---|---|---|
| seed | seed 0 alone | his "one seed" |
| photo | the airplane, image 23105, trained trial 1149 before DOI | the canonical figure's photo |
| views | VEIs of the remembered impression, made at 2x (72 x 128) | the detector's super-resolution mode, the field's one 2x |
| what a VEI satisfies | each of its four half-pixel views (EPFL LCAV's blur and subsampling, as in `--upsample`) read by the seed at DOI 0 within radius rho of the impression's own view's answer | the twin in charge |
| radius rho | 0.68: one single trial's misfit | a view as consistent with the impression as a real trial |
| VEI code | `deis_reconfigured.py`: hinge (no reward inside rho), featurevis `Similarity` (negative Euclidean, pixels) on the set and the impression, `gradient_ascent`, blurred gradient | the paper's objective, the MEI replaced by the impression |
| diversity weight | swept on the first batch, the largest keeping every view inside rho, then fixed | the paper's rule (`DEIGoodRun`, "largest_weight") |
| start | the impression enlarged 2x (cubic) plus a little noise, seeded per batch | the paper starts from the MEI plus noise |
| count | 5,000 views, batches of 100 | cryo-EM works from thousands |
| box | 160 x 160, the picture centred, surround the screen's grey | the whole rectangle fits inside a 150-pixel mask |
| pixel size | 1.0 (arbitrary) | resolution reads in pixels of the 2x grid |
| microscope blur | none (no CTF) | the twin's blur is in each view |
| noise | Gaussian, signal-to-noise 1 per pixel | RELION's normalisation needs a noisy background |
| reconstruction | 2D classification first; 3D initial model and auto-refine (C1, split halves) after | 2D is cryo-EM's own intermediate step |
| last step | Guth's denoiser, with and without | his |
| known answer | a known object's views at hidden placements through the same pipeline | if it fails, nothing about the VEIs counts |

## Options

1. **Build.** (a) *Chosen:* CPU, in place, no system change. (b) Sudo and a CUDA toolkit: faster, changes the box,
   untested on the 5080. (c) ASPIRE (pip): no build, a different algorithm (common lines).
2. **The end point.** (a) **2D classification** (RELION): each view aligned by one rotation and one shift, then grouped;
   classes on the 2x grid and every view's shift. One shift for the whole picture is one phase shift for all patterns
   together. (b) **A phase map** (steerable pyramid, plenoptic): for every pattern, its amplitude and phase across the
   views; which patterns are locked (the fixed subfield) and which slide (the texture), and how far each may slide in
   pixels. A measurement, in his reading exactly. (c) **Zoom by phase:** one finer scale of the pyramid built from the
   coarser ones, its phases consistent across scales (local phase coherence, Wang & Simoncelli 2004) and with the views'
   phase spread, then the picture rebuilt at 2x. (d) **3D** (RELION initial model and auto-refine). Used as a test: if
   the views differ by patterns sliding, 3D must fail in a known way (all views at one orientation, the map smeared in
   depth, resolution unequal by direction: 3DFSC, Tan et al. 2017); if it succeeds with agreeing halves, the twin's
   tolerance has the structure of a turning object, which would be a finding.
3. **Radius** 0.68 (chosen), 0.2 or 0.07. **Noise** signal-to-noise 1 (chosen), the surround only, or 0.1. **Count**
   5,000 (chosen), 2,000 or 10,000.

## What it can and cannot say

- 2D and phase: where each pattern of the impression may slide, and a 2x picture whose fine patterns carry the twin's
  allowed phases.
- 3D: an object of one more dimension whose views are the VEIs, at the 2x grid; or, by failing, evidence that the views
  are slides, not turns.
- Not a 10x flat picture: cryo-EM's resolution stops at two pixels of its grid.
- The reconstructions place each view at its place weighted by probability: a combination of views, each in its own
  place.

## The catalogue

### Papers, by what they are for here

**Seeing more than the sampling allows**
- Irani & Peleg 1991, *Improving resolution by image registration* (CVGIP 53:231): iterated back projection, many
  shifted low-resolution views into one higher-resolution image. Ported for the control.
- Vandewalle, Süsstrunk & Vetterli (EPFL LCAV, 2003-2007): the *superresolution* package, `iteratedbackprojection.m`
  (read in the mirror github.com/AlgorithmHub/example_sr, GPL v2). Ported line for line.
- Juusola et al. 2017, *Microsaccadic sampling of moving image information provides Drosophila hyperacute vision*
  (eLife 6:e26117): flies see over four times finer than their photoreceptor spacing. His intuition.
- Ratnam et al. 2017 (J. Vision); Anderson, Ratnam, Roorda & Olshausen 2020, *High-acuity vision from retinal image
  motion* (J. Vision 20(7):34): human fixational drift and finer acuity.
- Gustafsson 2000 (J. Microscopy): structured illumination microscopy, 2x beyond the diffraction limit from shifted
  patterns.
- Betzig et al. 2006 (Science); Rust, Bates & Zhuang 2006 (Nature Methods): localisation microscopy, 10x and more with a
  sparsity prior.
- Tipping & Bishop 2003 (NIPS 15); Pickup, Capel, Roberts & Zisserman 2006 (NIPS 19) and 2007, *Overcoming registration
  uncertainty in image super-resolution: maximize or marginalize?* (EURASIP JASP): super-resolution with unknown shifts;
  integrating over them wins. No code found.

**Phase, holograms and many views of one object**
- Gabor 1948 (Nature): holography, phase stored as fringes.
- Gerchberg & Saxton 1972 (Optik): phase retrieval by alternating projections.
- Wetzstein, Lanman, Hirsch & Raskar 2012 (SIGGRAPH), tensor displays: one surface showing a different image to each
  angle.
- Zheng, Horstmeyer & Yang 2013, *Wide-field, high-resolution Fourier ptychographic microscopy* (Nature Photonics
  7:739); Ou, Horstmeyer, Yang & Zheng 2013 (Optics Letters): low-resolution images at known angles stitched into one
  high-resolution image with phase. Needs the angles; we have none.
- Maiden & Rodenburg 2009 (Ultramicroscopy): ePIE, ptychography's iterative engine.
- Loetgering et al. 2023, *PtyLab.m/py/jl* (Optics Express 31:13763; github.com/PtyLab, academic licence): ptychography
  code.
- Scheres 2012, *RELION: Implementation of a Bayesian approach to cryo-EM structure determination* (J. Struct. Biol.
  180:519), and Scheres 2012 (J. Mol. Biol.): orientations integrated over, split halves, Fourier shell correlation.
  **The algorithm chosen.**
- Loh & Elser 2009 (Phys. Rev. E 80:026705): EMC, expand-maximize-compress, single molecules at unknown orientations;
  Ayyer, Lan, Elser & Loh 2016 (J. Appl. Cryst. 49:1320), Dragonfly; AyyerLab's CuPADMAN (GPU).
- Tan et al. 2017 (Nature Methods): 3DFSC, resolution by direction.
- Singer and colleagues, ASPIRE (Princeton): common-lines reconstruction in Python.
- Hradil 1997 (Phys. Rev. A); Řeháček, Hradil & Ježek 2000; Řeháček et al. 2007; Lvovsky 2004: quantum state
  tomography by maximum likelihood, one state from measurements in many bases.

**The twin's own geometry**
- Ding et al. 2026, *Functional bipartite invariance in mouse primary visual cortex receptive fields* (Nature
  Neuroscience): VEIs; code github.com/cajal/microns-vei-2025 (MIT), `staticnet_invariance/deis_reconfigured.py`.
- Cobos et al. 2022 (bioRxiv): the twin inverted to its own resolution, the metamer recipe we use.
- Walker et al. 2019 (Nature Neuroscience): the inception loop, the only measurement that can pick among metamers.
- Berardino, Ballé, Laparra & Simoncelli 2017 (NIPS): eigen-distortions, a model's most and least noticeable changes
  (its Fisher information).
- Adelson & Bergen 1985 (JOSA A): the energy model; amplitude without phase.
- Simoncelli & Freeman 1995 (ICIP); Portilla & Simoncelli 2000 (IJCV): the steerable pyramid, patterns with phase.
- Wang & Simoncelli 2004 (NIPS): local phase coherence across scales and the perception of sharpness.
- Wadhwa, Rubinstein, Durand & Freeman 2013 (SIGGRAPH); Meyer et al. 2015 (CVPR): moving content by shifting the
  pyramid's phases.

**Priors, inference and memory**
- Guth, Kadkhodaie & Simoncelli 2025 (arXiv 2506.05310): the grey ImageNet64 denoiser, the last step.
- Kadkhodaie & Simoncelli 2021 (NeurIPS): sampling from a denoiser's prior.
- Blau & Michaeli 2018 (CVPR): the perception-distortion trade-off.
- Hinton 2002 (Neural Computation): products of experts, the seeds combined.
- Krige 1951; Matheron 1963: kriging, interpolation from a measured covariance.
- Helmholtz; Rao & Ballard 1999 (Nature Neuroscience); Kersten, Mamassian & Yuille 2004 (Annual Review of
  Psychology): perception as inference.
- Hopfield 1982 (PNAS): recall as pattern completion.
- Edelman 1989, *The Remembered Present*: the name.
- Babcock 1953; Liang, Williams & Miller 1997 (JOSA A): adaptive optics and the guide star (the glasses, paused).

**The lens: a photograph's law, scale by scale**
- Miyasawa 1961 (Bull. Inst. Internat. Statist. 38:181); Kadkhodaie & Simoncelli 2020 (arXiv 2007.13640, eq. 3): the
  best denoised estimate is the noisy picture plus the variance times the slope of the log density.
- Guth, Coste, De Bortoli & Mallat 2022, *Wavelet score-based generative modeling* (arXiv 2208.05003): the law of a
  picture written as the law of its details given the next coarser picture, scale after scale. **The form used.**
- Kadkhodaie, Guth, Mallat & Simoncelli 2023 (ICLR, arXiv 2303.02984): the same with a network per scale given the
  clean coarse picture, its details local; super-resolution shown.
- Karras, Aittala, Aila & Laine 2022 (NeurIPS): the network's scalings by noise level, and settling with a little new
  noise at each step.
- Zdeborova & Krzakala 2016 (Advances in Physics, arXiv 1511.02476): the Nishimori condition; when the law is right,
  two prints from one light agree with each other as much as each agrees with the truth.
- Prusky, West & Douglas 2000 (Vision Research 40:2201): a C57BL/6 mouse sees to about 0.5 cycles a degree, what
  72 x 128 pixels on this screen can hold.

**Found on the way, for the patterned images and the LDA**
- Lin, Wang & Yang 1997 (Pattern Recognition Letters 18:433); Chetverikov 2000 (Image and Vision Computing 18:975):
  regularity from the autocorrelation.
- Belhumeur, Hespanha & Kriegman 1997 (IEEE PAMI): Fisherfaces, LDA for few samples.
- Koles 1991: common spatial patterns.

**The stack and the fold** (the first two read in part; the rest from search or memory)
- Padmanaban, Peng & Wetzstein 2019, *Holographic near-eye displays based on overlap-add stereograms* (ACM TOG
  38(6):214).
- Abookasis & Rosen 2003, *Computer-generated holograms of three-dimensional objects synthesized from their multiple
  angular viewpoints* (JOSA A 20:1537).
- Lippmann 1908: integral photography.
- Tomasi & Kanade 1992 (IJCV 9:137): shape and motion from the rank of the slides.
- Belhumeur, Kriegman & Yuille 1999 (IJCV 35:33): the bas-relief ambiguity.
- Punjani & Fleet 2021: 3D variability analysis, for views that are not one rigid object (in cryoSPARC, not open).
- Powell & Stetson 1965 (JOSA): holographic interferometry, a thing recorded against its own earlier state.
- Longuet-Higgins 1968 (Nature); Gabor 1969 (IBM J. Res. Dev.): holograms as a model of recall.

**Added with the hologram and the seeds** (the first three from memory, to be read before use)
- Leith & Upatnieks 1962 (JOSA): the tilted reference wave.
- Lakshminarayanan, Pritzel & Blundell 2017 (NIPS): deep ensembles, separately started networks as a measure of what
  the data leave open.
- Fort, Hu & Lakshminarayanan 2019: separately started networks differ more than perturbations around one of them.
- odak (github.com/kaanaksit/odak); OpenHolo for Python (github.com/robin9804/openholo_py, a mirror).

### Packages

- **RELION 5.0.1** (github.com/3dem/relion, GPL-2.0): the reconstruction; built for the CPU under `.tools/relion`.
- Its build needs: cmake (from pip), OpenMPI 5.0.6, libtiff 4.7.0 (both built in place), FFTW and TBB (RELION's own).
- **featurevis** (`nnvision.legacy.featurevis`, from github.com/cajal/featurevis): `gradient_ascent`, `Similarity`,
  `GaussianBlur`; the VEI and metamer machinery.
- **The VEI code** (github.com/cajal/microns-vei-2025, MIT): the objective, read; its pieces are featurevis's.
- **Guth's DualScoreMatching** (github.com/FlorentinGuth/DualScoreMatching, commit c84182f): the denoiser.
- **plenoptic** (Simoncelli lab): the steerable pyramid, for the phase map.
- **SciPy** (`ndimage.zoom`, `correlate`, `gaussian_filter`), **NumPy**, **scikit-learn 1.9.0**, **Matplotlib**.
- Read and not used: anupbagale/iterative-sr (MIT; needs OpenCV, absent), PtyLab (academic licence).
