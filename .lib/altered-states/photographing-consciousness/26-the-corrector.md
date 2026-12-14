# A network that inverts metamers: the lens, the eye, and a model of the drug

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug set the credit on 2026-12-11:

> *"Well please credit me. He mentioned the diffusion method and that they are trained by adding noise to images and
> then training the model to remove noise. And that it would be like a downstream system. Everything else, the specifc
> structure, the lens and eye metaphor, that is all mine FYI. I will be getting David's opinion on the results"*

- David's: the diffusion method, and that it would be like a downstream system. He is David Lipshutz, who works with
  Doug (the box is his lab's), not the team's teammate David. On 2026-12-14 he added three things (below): try a
  pretrained denoiser first, Toosi & Miller's Generative Inference, and Guth, Kadkhodaie & Simoncelli's denoiser
  trained on ImageNet.
- Doug's: everything else. The specific structure (a network trained to invert metamers at DOI- and run on DOI+, the
  model of the drug, the round trip on new images, context like captions), the lens and the eye, the art class, and
  the large dataset of round trips.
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

### The art class (2026-12-14)

Doug wrote to David on 2026-12-14, of the striped beetle's metamers from the 2-recording twin, before and after DOI,
read at DOI 0 ([the deck](../../../src/reports/two-recording-twin/two-recording-twin.pdf), slide 4):

> *"I asked him if he could see the effect of DOI when looking at the metamers. He said he could. He said that DOI+
> metamers 'held' the image much less often. DOI- metamers always hold the image. Holding the image means that the twin
> can classify it correctly from among its peers, and the result is significant. A twin trained with all data still has
> more trouble recognizing the images on DOI. That's a start*
>
> *But what I thought was most interesting is how self-evident it was to Claude that those two images represent an
> instance of the image not being held. I see the beetle in both images. But he pushed me to really look at the shape
> of each beetles carapace. In the DOI- case, the stripes run the right way. There is a sort of ridge and the stripes
> move over it. In the second image, when I take a moment to really ask myself what topology the carapace would have to
> have for this to be sensible, it's very hard to imagine. If I gave both of these as starting points to an art class,
> and asked the students to fill in the rest of the beetle, they will do pretty well starting with the DOI- metamer. The
> DOI+ one will probably help students produce something that looks a bit more like a Picasso (cubist).*
>
> *You suggested the idea of defining a network to represent a 'downstream' system capable of looking at this image. I
> think of it like an eye with a lens that is capable of optically correcting the metamer so that it looks like the
> original image. You mentioned that the diffusion networks frame that as a 'denoising' operation. That network would
> be performing the work of the student in my art class."*

The number under "holding" is [chapter 8](08-holding-the-image.md)'s, measured on the activity: a single test trial,
read by the twin at DOI-, picks its own image out of the 100 in 93% of 992 trials before DOI and 74% of 971 after
(chance 1%).

Then, the same thread:

> *"Do you think we could build a big training dataset of metamers and then training a diffusion network to denoise
> them? I'm very interested in building something like that"*

> *"I assume we'll need to find a way to compile a pretty large dataset of roundtrips through the twin before we can
> train a network to invert the transform"*

David's answers, in his words:

- *"Id recommend trying to find a pretrained denoiser online first just to see how that works"*;
- Toosi's [Generative Inference](https://toosi.github.io/research/generative-inference.html), quoting its page: it
  *"accounts for both perceptual experiences and neural signatures across a spectrum of previously disparate
  phenomena—from illusory contours to figure-ground segregation, brightness illusions, and even hallucination-like
  pattern formation—all within systems capable of rapid object recognition"*;
- he asked whether the mice saw ImageNet images. Doug: *"Yes, ImageNet images"*. The stimulus folders say so too
  (`33977-12-1-1-19-7-GrayImageNet-...`, `imagenet_v2_gray`): grey ImageNet photos;
- *"this repository has a denoiser trained on imagenet image"*:
  [DualScoreMatching](https://github.com/FlorentinGuth/DualScoreMatching).

My reading (mine): his new sentence places the lens in the eye, as what corrects the metamer, and makes the network
the student: given the metamer, it fills in the rest. The art class has many students, so the network's answer is
many drawings, not one. The diffusion method's sampling gives that: run from the same metamer with fresh noise, each
run is one drawing.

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

And 2026-12-14:

- *"an eye with a lens that is capable of optically correcting the metamer so that it looks like the
  original image"*; the network *"would be performing the work of the student in my art class"*.

My reading: parts 1 and 2 are the constant ones, and part 3 alone carries the drug. His sentence of 2026-12-14 puts
the lens in part 2, the network that corrects the metamer; I take that as the answer to my question of 2026-12-11
unless he says otherwise.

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

**Status:** to do, planned (2026-12-14)

His first of several: *"We will explore things, but here is a first one"* (2026-12-10). Nothing is built and nothing
has run. On 2026-12-14 Doug asked for a plan that starts from published systems and may then train our own; it is
under Next, in four stages, the first David's advice: a pretrained denoiser on our metamers before any training.
The first test is built and waiting for the box (2026-12-14, evening): `src/analyses/metamer-correction/round_trip.py`,
the canonical DOI- twin's round trip on 100 training, 100 validation and 100 test photos, read by re-evoke and the
deformation; its photo selection and the stretch's known ends checked here; not launched because another session
held the box and had uncommitted files in digital-discriminant-twin. Doug: *"pause for a but. I'll let you know when
the other session has the box free"*. On his word: commit, `--smoke` on the box, then the full run (about 5 minutes). What
there is to start from is under Results.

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
  [17-3](../../data/33977-suite2p/33977-17-3-1-19-7/meta/trials)). Recorded trials exist for these photos only.
- The photos are grey ImageNet photos, so any ImageNet photo cut the same way can be a training photo through the
  twin's prediction, with no recorded trial (mine). That is Doug's *"pretty large dataset of roundtrips through the
  twin"*: pairs without limit in photos as well as in how a metamer is made. `imagenet_v2_gray` is the lab's second
  ImageNet table, not ImageNetV2: the lab's code reads every photo from ILSVRC-2012's training set (checked
  2026-12-14, [chapter 29](29-fine-tuning-the-lens.md)), so an eye trained on ImageNet has seen our photos.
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
- Which twin makes the round trips: ruled 2026-12-14. *"Let's use canonical twins in the pipeline for exploring. We
  shouldn't get entangled with twin experiments"*; then *"I would use our best DOI+/- twin. It will probably be the
  twin that's training now actually - with gain and offset separate, sinenormed pattern, and then we can use those
  knobs to generate lots of metamers"*. So: the 2-recording twin with the sine-normed knobs
  ([pattern_doi_twin.py](../../../src/analyses/digital-discriminant-twin/pattern_doi_twin.py) `--knobs sine`),
  moved into its own analysis, [metamer-correction](../../../src/analyses/metamer-correction/.cover.md) (his name),
  by name and never tuned there. The network is taught only on round trips read at DOI -1.
- One twin does all the generation, and activity after DOI is read twice (Doug, 2026-12-14): *"We want one twin to do
  all generation. Hence the DOI+/- twin, and when we want to test DOI metamers, we can generate metamers with DOI = 1,
  which we expect inversion to work on because that gives the twin privildged access to correct any abberations
  itself. And then DOI -1, which is the metamer seen through the lens of a brain not knowing how ot change its
  representation to adapt to DOI"*. The same trial, the same eye, only the twin's DOI differs: at +1 the eye should
  return the photo; at -1 what it draws is the candidate. This replaces the 2026-12-10 line below that the twin's
  DOI input is never read with; that was said of an earlier twin's control.
- Images, and no DOI+ in training (Doug, 2026-12-14): *"No we want to use metamers. We want to work with images"*;
  *"training will see NO DOI+ data"*; *"We are simply trying to build a lens that can **see** the metamers for what
  they are"*. Metamers in, drawings out, both read as images; no sampling through the twin, no checks on activity,
  no separate model of the drug. (I had read the twin at DOI +1 as part 3, the model of the drug; he declined that
  wording.)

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

### Published systems to start from

David's advice is to see what a pretrained denoiser does with our metamers before training anything. What there is,
with what has been read (all through a fetch of the web pages on 2026-12-14; none is in the library yet):

- **Guth, Kadkhodaie & Simoncelli 2025**, "Learning normalized image densities via dual score matching", NeurIPS
  (arXiv 2506.05310); the repository David sent. Read: the README and the abstract. Pretrained on ImageNet at
  64 × 64, **grey** and colour, about 4 days on one H100 each. Given an image in [0, 1] and a noise variance t, it
  returns the energy, the image's negative log likelihood in nats, and on request its gradients (the "data score"
  and "noise score"). Checkpoints are in the repository; code BSD-3. Unread: the denoise call, the range of noise
  levels, the architecture, and whether it takes sizes other than 64 × 64.
- **Toosi & Miller 2025**, "Generative inference unifies feedback processing for learning and perception in natural
  and artificial vision", bioRxiv 10.1101/2025.10.21.683535; the page David sent. Read: the page, the abstract, part
  of the text, the README. A network trained to recognise ImageNet objects, made robust to adversarial noise, is run
  backwards: the input is moved by the gradient of a recognition objective plus noise, kept near the input, and
  iterated. They argue the gradient approximates the score of the images. Given random noise as input it makes
  hallucination-like patterns: finer textures with feedback to early layers, object parts from deeper ones. Code MIT
  ([Generative_Inference_Perception](https://github.com/toosi/Generative_Inference_Perception)), checkpoints on Google
  Drive. Unread: its image size and the settings of its hallucination experiment.
- **EGG's model** ([chapter 21](21-a-prior-on-the-developer.md)'s P5): an unconditional ImageNet diffusion model at
  256 × 256 in colour, installed, its checkpoint not downloaded. Far from our 36 × 64 grey.

How each serves his design (mine):

- A denoiser is a score. The classical result (Miyasawa 1961; the one Kadkhodaie & Simoncelli 2021, chapter 21's P6,
  build on; both unread here): at Gaussian noise of variance σ², the least-squares denoised image is
  `y + σ² ∇ log p(y)`, p the density of noisy images. Shown a metamer as if it were a noisy photo,
  Guth et al.'s model returns the average photo that could have given it at that noise: **the average student**. The
  noise level we pretend is a knob, how far the student may move from the metamer.
- Many students: noise the metamer to a chosen level and run a pretrained model's reverse steps from there, with
  fresh noise each run. That is SDEdit (Meng et al. 2022, ICLR; unread, title as best known); Kadkhodaie & Simoncelli's
  sampler does the same with any denoiser. No training of ours.
- Toosi & Miller's is a second eye of another kind: its pull on a metamer is toward what it recognises as an object,
  not toward what is probable as a photo. Their patterns from noise are a published neighbour of our spontaneous
  metamers ([chapter 16](16-spontaneous-metamers.md)).
- Guth et al.'s energy is also a feature of each picture on its own, from a published model: how probable it is as a
  grey ImageNet photo. The red box of Doing Science allows such features; whether this one may be read on metamers
  is his ruling.
- Our own eye, later: the published form of "a diffusion network that denoises toward the photo, given the metamer"
  is the conditional diffusion model for image-to-image tasks, where the network sees the noisy photo, the noise
  level and the conditioning image as an extra channel, trained by the usual denoising loss (Saharia et al. 2022,
  "Palette"; their SR3 for super-resolution, 2021; both unread, titles as best known). Sampling it is the art class
  taught on our round trips. It can start from Guth et al.'s grey weights if the architecture allows.

The fit: our metamers are 36 × 64 grey, the eye takes 64 × 64. How ImageNet's 64 × 64 set was cut, and how the
mouse's photos were cut from ImageNet, decide whether to pad (with the screen's grey) or resize; read, not guessed.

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
4. As images only (Doug, 2026-12-14: *"We want to work with images"*): no check on the activity. Whether a number
   may say how like its photo an output is, is his ruling.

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

### What David recommended on 2026-12-11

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

Read through a fetch of the web pages, 2026-12-14, not in the library: Guth, Kadkhodaie & Simoncelli 2025 (README,
abstract); Toosi & Miller 2025 (the project page, abstract, part of the text, README).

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
- the 2-recording twin, his design, with the seven test images' full metamers and every single repeat's metamer,
  before and after DOI, read at DOI- on one grey axis (2026-12-14,
  [the page](../../../src/analyses/digital-discriminant-twin/pages/33977-suite2p-baselined-vector-doi-gain-instantaneous.png));
  the striped beetle of the art class is on it and on the deck's slide 4;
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

## Next: the dataset exploration, in metamer-correction

Doug, 2026-12-14, the plan: *"I am imagining generating a small dataset for pre-training, then larger and larger and
seeing where we get. And then building our own diffusion model, and see if we can make a precise metamer
correction"*; its aim, *"a lens that can **see** the metamers for what they are"*; and of the data, *"we have to
explore what kind of dataset we need right?"*. It is built as its own analysis,
[metamer-correction](../../../src/analyses/metamer-correction/.cover.md), whose cover holds the estimates, the kinds,
the steps and his rulings. In brief:

- A training pair is a metamer and the photo it came from (*"We have a number of metamers and we have the actual
  images. That is it right?"*). The lens is trained to make the photo from the metamer. How well it does as the data
  grows is read by the deformation (*"one of those topological change measuers, where we find teh shortest path
  between metamer and image"*, 2026-12-14): [chapter 23](23-deformation-between-metamers.md)'s TV-L1 stretch of the
  drawing onto its photo, how far and what it leaves, beside the metamer's own stretch onto the photo.
- How much is meaningful, from published work: fine-tuning a pretrained model with a new input works from small
  datasets (ControlNet, *"robust with small (<50k) and large (>1m) datasets"*); a diffusion model from scratch stops
  copying its training photos at about 100,000 of them (Kadkhodaie et al. 2024). So: a few thousand pairs to see
  whether fine-tuning helps, about 10,000 a kind to compare kinds, about 100,000 distinct photos for our own model,
  which the 4,900 training photos cannot give; novel ImageNet photos can.
- The kinds, his list: every metamer of the recordings before DOI; across the gain and offset knobs (not DOI);
  non-noise starts; novel ImageNet photos through the twin.
- The steps: the pretrained lens as it is (zero pairs, its known ends first); one fine-tune per kind at the same
  size; the best mix at growing sizes; our own diffusion model; then after DOI, each activity as two metamers of the
  one twin, at DOI +1 and DOI -1.

Training sees no DOI+ data. Nothing after DOI is read before the known ends pass. All of it on the box (an RTX 5080),
by the run protocol.

Questions for Doug:

- May the lens's energy, how probable each metamer is as a grey ImageNet photo, be read as a feature of each metamer
  on its own?
