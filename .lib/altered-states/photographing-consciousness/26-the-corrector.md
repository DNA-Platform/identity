# A network that inverts metamers: the lens, the eye, and a model of the drug

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug set the credit on 2026-12-11:

> *"Well please credit me. He mentioned the diffusion method and that they are trained by adding noise to images and
> then training the model to remove noise. And that it would be like a downstream system. Everything else, the specifc
> structure, the lens and eye metaphor, that is all mine FYI. I will be getting David's opinion on the results"*

- David's: the diffusion method, and that it would be like a downstream system. He is a person Doug told about the
  project, not the team's teammate David.
- Doug's: everything else. The specific structure (a network trained to invert metamers at DOI- and run on DOI+, the
  model of the drug, the round trip on new images, context like captions), and the lens and the eye.
- Doug will be getting David's opinion on the results.

What is marked mine is mine. Nothing here is the team's design.

## The idea

Doug, 2026-12-10:

> *"Adding a chapter to the book, courtesy of David. I told him about us photographing hallucination, which he thinks
> is cool. He mentioned something about a diffusion model like the one that produces images, and how these are trained
> on images where noise is added and the model learns how to invert that. He thought that it might be really
> interesting to image such a system is downstream of V1. We will explore things, but here is a first one. We train it
> to invert tons of metamers. Metamers generated in all sorts of ways. The population, random subsets, the individual
> ones. Maybe we can even start the metamer generation at different states, and use those. We can generate a lot of
> data. Consider that all DOI- and we get that working until we are satisfied that the network can take our metamers
> and turn them back into something that looks like the original photo.*
>
> *Then run this on the DOI+ data. What do we get when we generate those metamers in the same ways using the DOI-
> twin, and then correct them? Do we see cerain characteristic abberations? That is a candidate for our halluciantion*
>
> *There are other ways to frame this too, but that is one idea"*

Doug, 2026-12-11:

> *"This is wonderful. I also want you to add to the same chapter that we need to train a model to build DOI neural
> activity (simulating the drug) from regular neural activity - it is going to 'remove' (add) the distortion that
> leads to the DOI representation of neural activity, so that we can create the metamer on the DOI- twin and use it.
> The twin will allow us to generate metamers for new images (test that as part of this paradigm - do we get
> reasonable metamers for novel images when doing a round trip forward and backward through the metamer algorithm?).
> Then we can ask if our system - which represents the eye that looks at the neurons we have recorded from - and we
> can see if our inversion principle works for new images. And then we can see if it works for new generated DOI
> images. If we could see better performance in unseen images and distortions in unseen DOI+ images, that would be
> amazong*
>
> *BTW, yes Davids idea to create the model, my particular instantiation of the idea FYI"*

The same day, taking a line of ours about another idea as about this network:

> *"I don't see that it is the same calculation as the maps. This is a whole new diffusion model right? A whole new
> thing where we train a new model to do this correction based on how diffusion models work to create the types of
> models like chatgpt. Maybe we can even build one where we can provide context one day like the captions in GPT early
> Dalle"*

And of our line that 'the network learns the instrument's own distortion at DOI-, so what remains after DOI is not
the lens':

> *"Yes that was my addition to this. But that is the lense. Just like a lens that has a certain shape that is specifc
> for seeing, and if someone warped it to create prismatic artifacts, you would see colors. But the way we model it,
> the lens is constant but the image is distorted by another system that changes neural activity which we will model.
> The hope is that we can see artifacts because the lens wasn't built for these images"*

My reading (mine): at DOI- the network learns what the passage through V1's activity and back does to a photo, and
undoes it. It is never shown DOI, so what it shows after DOI and not before is his candidate.

### The system, in his terms

Three parts are built:

1. the DOI- twin with the metamer recipe: neural activity in, a metamer out;
2. the network trained to turn metamers back into the photo, at DOI- only;
3. the model that builds DOI neural activity from regular neural activity.

His words, 2026-12-11:

- the lens is constant, with *"a certain shape that is specifc for seeing"*;
- the image is *"distorted by another system that changes neural activity which we will model"*: part 3;
- the hope: *"that we can see artifacts because the lens wasn't built for these images"*;
- *"our system - which represents the eye that looks at the neurons we have recorded from"*.

My reading: parts 1 and 2 are the constant ones, and part 3 alone carries the drug. His sentences do not say whether
the lens is part 1, part 2 or both, so I leave his lens and his eye unsplit and ask (Next).

### His paradigm, as steps

Each step is a test he named. Steps 1 and 6 are his words of 2026-12-10, the rest of 2026-12-11.

1. Train the network at DOI-, on metamers *"generated in all sorts of ways"*: *"The population, random subsets, the
   individual ones"*, and generation started *"at different states"*. Until *"the network can take our metamers and
   turn them back into something that looks like the original photo"*.
2. The round trip on novel images, the twin forward and the metamer algorithm backward: *"do we get reasonable
   metamers for novel images"*.
3. The inversion on new images: *"we can see if our inversion principle works for new images"*.
4. The model of the drug: *"a model to build DOI neural activity (simulating the drug) from regular neural
   activity"*.
5. New generated DOI images: a new photo, the twin forward, the model of the drug, the metamer on the DOI- twin, the
   network. *"And then we can see if it works for new generated DOI images."*
6. The recorded DOI+ data, the same way: *"Do we see cerain characteristic abberations? That is a candidate for our
   halluciantion"*.

The result he hopes for: *"better performance in unseen images and distortions in unseen DOI+ images"*. One day,
context: *"like the captions in GPT early Dalle"*.

## Where it stands

**Status:** to do

His first of several: *"We will explore things, but here is a first one"* (2026-12-10). Nothing is built and nothing
has run. What there is to start from is under Results.

## The account

### Two training rules

The first rule is David's part, read from the installed code: EGG's `guided_diffusion` (`q_sample`,
`training_losses`), a port of Ho et al.'s diffusion models by its own header. That paper is not in the library. The
second rule is Doug's. I found no paper in the library that trains a network on metamers, so it is labelled novel.

```
the diffusion method      x_t  =  √k_t · x  +  √(1 − k_t) · ε      the network is shown x_t and t, and learns ε
his instantiation         m    =  R(a)                              the network is shown m, and learns x

x     a photo
ε     Gaussian noise, drawn afresh each time
t     the noise level
k_t   the code's `alphas_cumprod` at level t: from 1 (the photo untouched) toward 0 (noise alone)
a     the neural activity for x that the recipe is given: the variants below
R     the metamer recipe on the DOI- twin: the image whose predicted activity matches a
m     the metamer
```

Its picture: in the diffusion method the damage is noise laid over the photo, at every strength. In his it is the
passage through V1's activity and back, and the network learns to undo it.

### The training pairs, at DOI-

A training pair is a photo and one metamer of it. The variants are mine.

- The repository has **5,100 photos**, one set shared by every dataset: 4,900 training, 100 validation, 100 test
  (counted 2026-12-11 in the trial tables, [12-1](../../data/33977-suite2p/33977-12-1-1-19-7/meta/trials) and
  [17-3](../../data/33977-suite2p/33977-17-3-1-19-7/meta/trials)). Training pairs are without limit in how a metamer
  is made, not in photos.
- The twin trained on the 4,900 ([chapter 22](22-the-training-pairs.md)). Only the 100 test and 100 validation
  photos are new to twin and network both (the validation photos only told the twin when to stop). The test photos
  are kept for looking.
- The activity given to the recipe: the twin's own prediction (no noise); a recorded trial (4,873 before DOI, one a
  photo); a draw from his noise model ([chapter 21](21-a-prior-on-the-developer.md), L3); or a Poisson draw, which
  needs a scale of ours, since the twin's units are not counts, and draws each cell alone.
- The population: only the test photos have recorded repeats. For a training photo it is the twin's prediction, or
  simulated draws averaged.
- *"random subsets"* I read two ways, both variants: of a photo's repeats, and of the cells. `cobos_batch` asks
  every cell ([synthesis.py](../../../src/pipelines/metamer/synthesis.py)); a subset needs glue of ours.
- *"different states"* I read as where generation starts: grey, noise, the photo, the population metamer before DOI
  ([chapter 9](09-the-edit-to-the-literal.md)). Each step on the way from a start is a state too. A start at the
  photo hands the network part of the answer: for a linear twin no step touches what the twin cannot see of the
  start (exact, chapter 9).

What each kind teaches (mine): by least squares the best output is the average of the photos that could have given
the metamer (exact for squared error).

- Taught on the twin's own predictions, the network learns the instrument's loss.
- Taught on the individual ones, it also learns to take out what is not locked to the photo.

He read the averaged metamers this way: *"halucinations might be independent of the image so they average out"*
(2026-12-10). The second network would be **taught to remove** that kind of thing, so the two are kept apart.

### His network, as variants

The variants are mine, and none is the choice (*"We explore everything!!"*, 2026-12-10).

- One pass, metamer to photo, by squared error.
- The diffusion method with the metamer as context. The installed code takes a class label (`UNetModel.forward`),
  not a caption or an image; that part would be ours.
- The diffusion method's steps with the recipe's damage in place of noise (named for Bansal et al. 2022, unread).
- Scored over the whole frame, or over the window the cells read: 680 of the frame's 2,304 pixels in the twin in use
  ([preview.json](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/preview.json)).
  Outside it a network can only draw what photos usually have.
- Which twin is the DOI- twin ([chapter 10](10-the-reader.md)). If the lens includes the twin, his *"the lens wasn't
  built for these images"* is exact only for a twin trained before DOI alone; the microscope's twin was trained on
  both recordings and is held at DOI 0.

A diffusion model as the developer itself is chapter 21's P5.

Published, read: [Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md)
compared decoders trained to return the photo from the responses. Their mice, natural images (Table 1):

```
                                 pixel correlation      r, V1's response to it against
                                 with the photo         V1's response to the photo
Deconv, trained on pixels        0.607                  0.505
their inversion, the recipe      0.549                  0.609
```

My reading: nearer the photo in pixels was not nearer in what V1 does. His network is taught on pixels too, so its
outputs get a check on the activity (below).

### His model of the drug, as variants

What the data have (counted 2026-12-11; chapter 22's table): 4,741 training photos shown once in each recording, 97
validation photos likewise, and the 100 test photos, 992 trials before DOI and 971 after. A photo's trial before DOI
and its trial after are 188 minutes apart.

The variants (mine), on the twin's 1,074 cells:

- a network from activity to activity, trained on the 4,741 photos' trials before and after;
- the twin's own DOI input: its prediction for any photo at DOI 1 (`AtDoi`,
  [preview.py](../../../src/analyses/digital-discriminant-twin/preview.py)), where DOI is one learned offset on each
  first-layer feature ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)). It
  makes activity at DOI+ and never reads with it (*"can you please not use this control"*, 2026-12-10); it waits on
  the ruling chapter 11 asks for;
- the twin trained on the recording after DOI alone
  ([identify.py](../../../src/analyses/digital-discriminant-twin/identify.py), reader iii): DOI in two twins;
- one that draws single trials: his noise model's moments after DOI, or a sampler trained by the diffusion method
  (ours, novel).

About the first (mine):

- its input is one noisy trial, and a fit against a noisy input comes out flattened (regression dilution; Garon et
  al. 2026, [Figure 1](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/10-fig1-conceptual-explanation.md));
- the two trials share only the photo and its place in the replayed sequence, so a model that returns one DOI
  activity for each regular activity can carry only what DOI does that is locked to the image. The rest can be
  drawn, not predicted, and his reading above is that hallucinations might be in that rest;
- it learns after against before, the 188 minutes included.

### How it is read

1. By eye first: *"looks like the original photo"* (2026-12-10) is his call.
2. The training loss sets the output against the photo: a number that drives a synthesis, not a finding.
3. Findings are features of each output on its own, by Portilla & Simoncelli's statistics and the report's LDA in
   bits, held out ([chapter 7](07-what-the-distortion-is.md)). *"We don't correlate the metamers themselves or with
   the image but you can find features that might be measureable."* (2026-12-10)
4. On the activity (mine): the twin's response to the metamer, to the output and to the photo, each against the
   trial's own activity. It says how much of the trial the output still carries.
5. Whether a number may say how like its photo an output is, is his ruling.

### The spontaneous recordings: its test, and where the hallucination is

Doug, 2026-12-11, seeing the spontaneous metamers taking shape (chapter [16](16-spontaneous-metamers.md)): *"Ah this
is a great test of our inversion algorithm. Remember training the network to invert the metamer back to the image?
However that works, the hallucination we expect is the thing on the OTHER side of that network"*.

So the spontaneous recordings give the network a test and a result (my reading of his words, marked mine):

- **The test.** The recording before DOI was made in front of the 127.5 grey screen. Whatever the network does, it
  must turn the metamers of that rest, its global metamer and its single samples, back into the blank screen. The
  twin's own metamer of the blank screen is the simplest case.
- **The result.** The after-DOI samples were made in front of the same blank screen. What the network turns their
  metamers into, on its output side, is the hallucination candidate. That is the photograph, not the metamer.
- **His trust check carries over** (*"The nature of hallucination is not that there would be a constant one"*): the
  network's output for the after-DOI full metamer should be blank, and its outputs for single samples should vary.
- **The known ends stay:** scrambled samples, and the test chart's planted patterns (chapter
  [11](11-the-test-chart.md)), passed through the same network.

### Where it runs, and its size

On the box, by [the run protocol](../../../src/.lib/the-skillset/01-03-als-remote--the-run.md). Nothing on the lab's
computers; `src/pipelines` imported, never edited.

The recipe's pace, from [the log](../../../runs/run-20261210-0004-hallucination-hunt/log.txt): 992 single trials in
12.2 minutes, at 1,000 steps through the five-seed twin. That is 0.74 s a metamer, or
**about 4,900 training pairs an hour**.

```
the round trip, the 100 test and 100 validation photos       200 metamers     about 2.5 minutes
one pass over the training photos                           4,900            about an hour
twenty passes (predictions, trials, draws, subsets)        98,000            about 20 hours
```

Extrapolated from that one pace. The network's training and the model of the drug are unmeasured.

### What David recommends we look into

Doug, 2026-12-11:

> *"David recommends that we look into this. Not sure if it is related to the idea I told you about or if it's a
> different thread:
> https://github.com/Bichidian/maxent-texture"*

The repository is the code of Zhao & Simoncelli, "Learning a Maximum Entropy Model for Visual Textures using
Diffusion" (arXiv 2606.17342). The paper is not in the library and I have not read it. The team read, on 2026-12-11
at his word, the README, the file list and the paper's abstract, nothing more. As passed to me:

- the abstract: earlier texture models use statistics that are hand-designed or taken from a network trained for
  another purpose. The paper learns a set of statistics, without supervision, that constrain a maximum entropy model
  of texture, using methods from diffusion models for training and sampling. The trained model has 512 statistics.
  Images made along a line between two textures' parameters change smoothly from one to the other;
- the README: a sampler that makes images matching a given image's statistics, on 128 × 128 colour images.

My reading (mine, of an abstract): it touches two threads.

- [Chapter 7](07-what-the-distortion-is.md): a learned set of texture statistics beside Portilla & Simoncelli's, to
  measure what DOI changes in a metamer. Our metamers are 36 × 64 grey images, so its 128 × 128 colour input is a
  mismatch to settle.
- This chapter: diffusion methods used to sample images that match a set of measurements, which is the shape of
  making an image that matches the twin's responses.

Which thread David meant is for Doug to ask him.

### Sources

Read, in the repository: Cobos et al. 2022 (the library's synopsis, methods and results; the PDF's p. 3 and Table 1);
Garon et al. 2026 (the library's abstract and Figure 1); synthesis.py; the docstrings of
[instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py),
[testchart.py](../../../src/analyses/digital-discriminant-twin/testchart.py) and
[discriminant_twin.py](../../../src/analyses/digital-discriminant-twin/discriminant_twin.py); EGG's
`gaussian_diffusion.py` and `unet.py`, installed at 357433e; chapters 9, 11, 15, 21 and 22.

Being fetched, unread: Bansal et al. 2022 (cold diffusion); Pierzchlewicz et al. 2023 (energy guided diffusion);
Kadkhodaie & Simoncelli 2021.

To fetch next, unread: Zhao & Simoncelli (above); Ho, Jain & Abbeel 2020, "Denoising diffusion probabilistic models"
(title as best known), the diffusion method the installed code ports.

## Potential, and what could break it

### What it could add

- The instrument's own distortion, learned at DOI-: his addition.
- A photo to read the after-DOI output against: the same network, the same photos' trials, his eye on what differs.
- Tests on unseen images, once the model of the drug can give any photo a DOI activity.

### What could break it

Ways it can fail, each with its guard:

1. It erases. A network taught to return photos treats what is not photo-like as damage, and could take the
   aberration out; his hope is the opposite. Guard: planted patterns ([chapter 11](11-the-test-chart.md)) must come
   out recognisable, above all the plant made fresh each trial. *"Convince ourselves that we could see patterns if
   they were encoded in there"* (2026-12-10).
2. It draws its own, outside the window and on inputs unlike its training. Guards: scrambled activity
   ([chapter 6](06-the-shutter-single-trial-metamers.md)); held-out trials before DOI.
3. It copies, where the start has the photo in it.
4. It was taught on the twin's own 4,900 training photos, and can hand them back. Guard: the 200 photos new to both.
5. A model fitted to DOI can undo DOI, so the twin and the network stay at DOI-: *"Consider that all DOI-"*
   (2026-12-10).

Confounded by design:

- DOI and time: one image recording each side of the injection, 188 minutes apart
  ([chapter 15](15-time-and-doi.md)); the model of the drug learns both. Guard inside DOI-: the network taught on
  photos from the early part of the recording before DOI and applied to its late part, beside photos held out at
  random. It guards the network only: the twin saw both parts.
- The light: ×0.82 from the image recording before DOI to the one after (each field's mean intensity; chapter 15).
- The gain, which is how DOI acts and stays in: after over before, the mean response ×0.83, the image-driven
  variance ×0.64, the trial-to-trial variance ×0.70 (the 931 matched cells as stored, the 100 test images; Research
  Notes, chapter 10). A quieter, noisier trial is unlike the network's training. Guards: chapter 11's gain alone and
  reliability alone.

## Results

None yet.

To start from:

- the DOI- twin with the recipe, and the twin's own DOI input ([chapter 1](01-the-microscope.md));
- the kept instantaneous metamers of the 100 test images, 992 trials before DOI and 971 after, both read at DOI-
  ([instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz));
- the round trip, run once on another twin (33977's twin before DOI, 548 cells, 2026-11-19): natural test images
  came back and white noise did not ([Sprint 21](../projection/21-sprint-21--literal-hallucination-and-patterns.md)).
  It was read by likeness then, so no number is carried.

## What it rules out, and what it does not

Nothing yet. Built, with its known ends, it could rule out:

- that the network makes any activity look like a photo, if scrambled activity does not;
- that it erases a planted pattern, at the sizes tried, if the planted ones come out recognisable;
- that the after-DOI aberrations are what it draws for any trial it never saw, if held-out trials before DOI come
  out as their photos.

It could not:

- tell DOI from the 188 minutes between the recordings;
- add what the trial does not carry about the photo (chapter 21's limit);
- show, through a model of the drug that returns one activity for each, what DOI does apart from the image;
- say which aberration is a hallucination: that is his to say.

## Next

In order of cost, none chosen over another:

1. The round trip on the 100 test and 100 validation photos: 200 metamers, about 2.5 minutes on the box. His eye
   first.
2. The training pairs at DOI-: each training photo's prediction and recorded trial, about an hour each; then draws,
   subsets and starts.
3. Two networks, one taught on the twin's own predictions and one on the individual ones, each through the known
   ends before any reading after DOI.
4. The recorded DOI+ trials of the 100 test photos through each: their 971 metamers are kept.
5. The model of the drug, then generated DOI activity for photos it never saw.

Questions for Doug:

- Should the model of the drug also draw what DOI does that is not locked to the image?
- May a number say how like its photo the network's output is?
- Is the lens the network, the DOI- twin with the metamer recipe, or the two together?
