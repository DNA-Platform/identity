# A prior on the developer: posterior sampling

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

Doug, 2026-12-10, of varied metamers:

> *"No, I want the VEI route. We have agreed on our route and we are happy."*

His words answered an offer of mine from the same day: a prior on the developer. Sample many images consistent with a
trial, using the twin's likelihood together with a natural-image prior. Kadkhodaie & Simoncelli 2021 is the published
route. That gives varied metamers on principle and a sharper development.

His ruling took the first half. Varied metamers go by the VEI route
([chapter 12](12-veis-and-the-misinterpretation-metric.md)).

What is left, offered for his consent (mine):

1. A natural-image prior in the developer, to sharpen and naturalize the development of a single trial: **one
   photograph a trial, never a set**.
2. The same prior as a measure of how natural a single-trial metamer is, for the naturalness column of
   [chapter 17](17-quantifying-the-microscope.md).

What reading the library changed in my offer (mine):

- "The published route" said too much. Kadkhodaie & Simoncelli 2021 is not in the library, and I have not read it.
  Its title names linear inverse problems, and the twin is not linear: its core puts an ELU after its layers
  (neuralpredictors' `conv2d.py`, installed). It is one route among several, to fetch.
- The prior already has a place in his own formalism. In his note
  [Interpretation as the chance of mistaking](../../theory/interpretation-as-mistakes/interpretation-as-mistakes.tex),
  the interpretation of an activity is Bayes' rule over a class of pictures (Definition 2.1, Proposition 2.2). A
  natural-image prior is his class of images, generalized from its members (his section 5).
- The recipe's own paper offers it. Cobos et al. 2022 (methods, p. 8): the inversion can optimize a generative
  model's latent instead of the pixels, and "this adds a heavy natural bias on the type of reconstructions we are able
  to produce". The lab's driver, which our recipe runs on, has a slot for a "natural prior".
- In the library the weight of evidence is thin, and so far it does not favour a prior on a neural test
  (The account).

## Where it stands

**Status:** idea

Offered 2026-12-10. His ruling sent varied metamers to the VEI route; the prior half waits for his consent. Nothing is
built or run.

Toward it the repository has Wainwright & Simoncelli's model of natural images (read), Cobos's two tests of a prior
(read), the lab's diffusion-prior code EGG (installed, its checkpoint not downloaded), and a driver with a slot for a
prior. It has no paper on a denoiser's prior.

## The account

### Today's developer, read as a posterior

Bayes' rule, as his note writes it (Proposition 2.2):

```
p(x | a)  ∝  π(x) · exp(−d(a ‖ f(x)))

x          a picture on the twin's 36 × 64 frame
a          one trial's activity: the 1,074 cells in one half-second
f(x)       the twin's predicted activity for x
d          his mistake exponent (Definition 1.3); exp(−d) is the twin's Poisson likelihood, up to a factor
           of a alone (Lemma 1.4)
π(x)       a class: a probability law on pictures (Definition 1.2). His class of images, P, is the
           pictures the twin was trained on (Definition 4.3)
p(x | a)   the interpretation: the law of the pictures the twin reads a as (Definition 2.1)
```

The recipe as it runs ([synthesis.py](../../../src/pipelines/metamer/synthesis.py), `cobos_batch`), read in that form.
The facts are from the code; the reading is mine.

- Its likelihood is not the twin's Poisson one. It lowers the trial's squared error over the cells, each cell in its
  standard deviation over the twin's training responses (`error`, `cell_std`). As a likelihood that is a Gaussian
  whose width is each cell's whole spread, image-driven and trial-to-trial together, not its noise.
- It has no π. A blank start at the images' mean grey, a 1 px blur on each step's gradient and a stop at 1,000 steps
  stand in for one. Exact: from a blank start with plain steps, each metamer is the blur of the sum of its steps
  ([chapter 18](18-the-algorithm.md)). Where no step reaches, the picture stays grey.
- Where the twin is blind, the likelihood is flat. Exact: at most 1,074 directions of the 2,304-pixel frame move the
  twin's prediction to first order, so at least 1,230 do not ([chapter 12](12-veis-and-the-misinterpretation-metric.md)).
  There the recipe leaves grey and what the blurred steps spread. A prior would put natural structure there.
- His word on the stand-in, 2026-09-19 (synthesis.py): *"keep smoothing very low because blurring is not that
  useful."* The 1 px used since 2026-10-29 was chosen by the twins themselves ([chapter 18](18-the-algorithm.md)).

### What the library has, read

[Cobos et al. 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md) tested two
priors beside their inversion:

- A generator's latent. A VAE pre-trained on MNIST digits: "we optimize on the 20-dimensional latent space of the
  autoencoder via gradient descent without any gaussian blurring". On digits, against the inversion without it: pixel
  correlation 0.888 against 0.779, a digit classifier's accuracy 0.993 against 0.980 (their Table 2, averaged across
  scans; both scores set the reconstruction against the shown digit). Its neural test was not run: "We skipped
  testing the neuronal correlation for the 'Ours + VAE' reconstructions". It was not tried on natural images.
- A bank of natural images, AHP, after Nishimoto et al. 2011: "Pass many natural images through the encoding model and
  average the images that produce a closer predicted response to the target neural response". 125,000 images; the
  likeness of responses by correlation or by the Poisson log-likelihood.
- Shown to the mice, the bank's reconstructions drove V1 less like the original images did than the inversion's.
  The correlation of V1's response to a reconstruction with its response to the original:

```
                     AHP      the inversion    two sets of repeats of one image
natural images       0.468    0.609            0.908      (their Table 1, averaged across scans)
digits               0.539    0.764            0.944      (their Table 2)
```

So in the paper our recipe follows, the natural-image bank lost to the inversion with no prior in the mice, and the
generator was never shown to a mouse.

[Wainwright & Simoncelli 1999](../../papers/simoncelli--wainwright~~scale-mixtures-of-gaussians-and-natural-image-statistics-1999/.cover.md):

- Their frame: in image processing "many techniques rely (either implicitly or explicitly) on a prior density"
  (introduction).
- In a multiscale oriented basis (theirs the steerable pyramid), natural images' coefficients are heavy-tailed, and
  their spreads scale together. One construction gives both: a neighbourhood of coefficients is a Gaussian vector
  times a hidden positive multiplier.
- Fitted image by image to one subband of four natural images: relative entropy 0.00079 to 0.0076 of the histogram's
  entropy (Fig. 1). The tail parameter differs between the images, 0.45 to 0.97.
- Divided by the multiplier, estimated over 11 coefficients (4 positions, 5 orientations, 2 scales), the coefficients
  are nearly Gaussian: 0.00035 to 0.00043 (Fig. 2).
- Their limit: "the simple GSM model is inadequate for global modeling of coefficients" (§2.3). For a whole picture
  they link the multipliers on a tree.

[van Bergen & Jehee 2018](../../papers/jehee--van-bergen~~correlated-noise-is-necessary-to-decode-uncertainty-2018/.cover.md):

- A posterior over stimuli, decoded through a generative model of the responses, "By applying Bayes rule with a flat
  stimulus prior" (methods 2.6).
- In their simulated voxels, a decoder that takes the noise as independent gives a posterior "concentrating
  probability in a narrow region"; one with shared noise of arbitrary structure is "similarly overconfident"
  (Fig. 1B, one example trial).

His note of 2026-11-13, sections 1 to 5:

- The twin's sense of fit is its Poisson loss (Assumption 1.1).
- The members' class gives each training image 1/K (Definition 5.2), and it becomes the class as K grows
  (Proposition 5.3).
- *"We generalize the trained class from its members, and test the generalization against the images the twin never
  saw."* The test is Definition 5.5. The note records it as not yet run on the members' class.

### What our records say (ours, not read papers)

- [synthesis-recipe.md](../../../src/pipelines/synthesis-recipe.md), Decision C: EGG (Pierzchlewicz et al. 2023, the
  lab's energy-guided diffusion) was called the best metamer, then withdrawn on 2026-10-28. MEIcoder (Sobotka, Baroni
  & Antolík 2025, unread) was recorded as finding pixel inversion ahead of EGG on Cobos's own 36 × 64 data, by
  image-similarity scores.
- The same record, and synthesis.py's docstring, say Cobos's text calls pixel-space inversion "the underdetermined
  baseline" and a generative prior "the fix". Those words are not in the paper's text as I read it. Its sentence on
  generative models is the one quoted above.
- [comparison.md](../../../src/analyses/most-exciting-image/comparison.md) and the Garon book's
  [deep dive 18](../../papers/williams--garon~~tracking-representation-fidelity-with-error-in-variables-2026/18-deep-dive-inference-and-the-dimensionality-wall.md)
  kept generative priors out of the measurement path. A prior "sharpens pre and post toward naturalness and can mask
  the very pre/post change being measured" (deep dive 18); its sharpness is "invented, not read from the neurons"
  (comparison.md).
- [The Altered Cortex, chapter 6](../the-altered-cortex/06-generating-the-hallucination.md), mine, earlier: "A
  prior is not contamination; it is the only thing that produces coherent form", its output labelled "a posterior
  sample, not a measurement". Its plan's generative-prior build (item 5) was never made: no source file imports EGG.
- Doug, 2026-09-19, of EGG (synthesis.py): *"Don't you dare rule out because we don't have a package."*

### The variants

Every variant is to be built and scored; none is the choice (Doug, 2026-12-10: *"We explore everything!!"*).

Each develops the same single trials as today ([chapter 6](06-the-shutter-single-trial-metamers.md)), with the twin
held at DOI 0, the literal ([chapter 1](01-the-microscope.md)), for both recordings. None needs the DOI+ reader, which
is off the pages at his word (*"can you please not use this control"*, 2026-12-10).

The prior, π:

- P0, none. The recipe as it runs. Every other variant is shown beside it.
- P1, the members. His members' class (Definition 5.2): the training images, 4,873 shown before DOI and 4,768 after,
  4,741 in both, so 4,900 in all ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)).
  - The trial's interpretation over them, shown as its leading members side by side: a law over pictures, as he
    defines it. AHP's average of them is another object, named, not built.
  - The test images are held out of training, so a trial's own image is never a member.
  - Code: the twin's predictions and Poisson log-likelihood over candidates in
    [identify.py](../../../src/analyses/digital-discriminant-twin/identify.py) (`predict`, `scores`); the sums over
    the museum in [reinterpretation.py](../../../src/analyses/spontaneity-and-emptiness/emptiness/reinterpretation.py),
    written for the old twin.
- P2, made by hand. Total variation and an α-norm, the natural-image prior of Mahendran & Vedaldi 2015 (named in
  [Research Notes, chapter 6](../research-notes/06-compositions-by-mei-techniques.md); unread).
  - The lab's ops `TotalVariation` and `LpNorm` (nnvision's `legacy/featurevis/ops.py`, installed) go in the driver's
    `regularization`.
  - Read in the installed source: `TotalVariation` takes each row against the last row, not against its neighbour
    (line 27, `x[:, :, 1:] - x[:, :, -1:]`). As installed, its vertical term is not total variation. A corrected copy
    in our glue would be ours.
- P3, Wainwright & Simoncelli's model.
  - Plenoptic's `SteerablePyramidFreq` (installed) for the coefficients; the multiplier model fitted on the training
    images at our frame; its log-density by their integral over the multiplier (§1); in the driver's
    `regularization`.
  - As a whole-picture prior: overlapping neighbourhoods multiplied together (ours, a composite), or their tree over
    the multipliers (§2.3; ours to build). One set of parameters for all natural images is ours; theirs are fitted per
    image.
- P4, a generator's latent. Cobos's VAE route, in the driver's `transform` slot ("e.g., an image generator", its
  docstring). No generator of natural images at 36 × 64 is installed; one would be trained on the box or fetched.
- P5, EGG, the lab's learned prior. Installed from sinzlab/energy-guided-diffusion at 357433e. Read in its code:
  - an unconditional diffusion model at 256 × 256 in colour (ImageNet, as synthesis-recipe.md records), 50 denoising
    steps by default (`diffusion.py`);
  - at each step the energy is taken on the model's estimate of the noise-free picture; its gradient, scaled to unit
    length by default and multiplied by `energy_scale`, is subtracted from the sample (`p_sample_loop_progressive` in
    its `gaussian_diffusion.py`);
  - it keeps a model to guide ("train") apart from models to judge ("val", "cross-val") (`models/__init__.py`);
  - constructing `EGG` downloads its checkpoint when the file is missing (`diffusion.py`, lines 50 to 66). That is a
    network action, so at his word only. synthesis.py records the file as 2.1 GB.
  - Our energy would be the twin's loss on the trial, after cropping and shrinking the picture to the twin's 36 × 64
    grey. The seam is ours; synthesis-recipe.md records EGG's own example shrinking and averaging the colours.
- P6, the prior implicit in a denoiser: Kadkhodaie & Simoncelli 2021, to fetch. A denoiser trained on natural images
  at our frame, on the box. How its sampler would take a nonlinear twin is for when the paper is read; until then,
  unwritten.

The likelihood, q:

- L1. The recipe's error (`error`, `cell_std` in synthesis.py).
- L2. The twin's own Poisson loss, his sense of fit (Assumption 1.1): `PoissonLoss` from neuralpredictors'
  `measures/modules.py`, the loss the twin was trained by ([train.py](../../../src/pipelines/digital_twin/twin/train.py)).
  Made into a posterior over the 100 test images it saturates: a median of 6.64 bits, which is log₂ 100, the most 100
  candidates allow; "past about 10 nats the true image is certain" (identify.py).
- L3. His noise model: a recording of picture p has E[r | p] = f(p) + m and Cov[r | p] = C
  ([Research Notes, chapter 5](../research-notes/05-rulers-from-pairs-of-references-and-misinterpretation-as-a-distance.md)),
  with the Gaussian of most entropy that has them, as [chapter 13](13-mistakability-maps.md) builds it.
  - Three estimators of C exist in
    [imaginarity.py](../../../src/analyses/spontaneity-and-emptiness/emptiness/imaginarity.py), written for the old
    twin: Ledoit-Wolf, the diagonal, factor analysis.
  - C from the recording before DOI, for both recordings: the literal. Each recording's own C would let the reader
    learn DOI's noise, the same question as the DOI+ reader, so it waits on his ruling.

The output, one photograph a trial (his ruling):

- the maximum of the posterior, through the recipe's own driver (P2, P3, P4);
- one draw at one fixed seed for every trial (P5, P6), as the recipe starts every trial from one blank;
- the leading members (P1).

The weights:

- Where π and q are both proper densities (P3 with L3), Bayes' rule leaves no weight to choose (my reading).
- Elsewhere the prior's weight, EGG's `energy_scale` and the likelihood's weight can change the result. Each is swept
  as a dial from zero and justified where its photographs are shown.
- Each prior both in place of the blur and beside it; Cobos's VAE ran without the blur.

### Naturalness, for chapter 17

Chapter 17's naturalness column (its variant 2) already takes Wainwright & Simoncelli's features of each metamer:
each band's kurtosis, before and after dividing by the multiplier. A prior adds more. Each is a feature of each
metamer on its own, read by the report's LDA in bits, held out, each image taken out, as
[chapter 7](07-what-the-distortion-is.md) reads its statistics:

- N1. P3's log-density of each metamer's coefficients, a band at a time: how probable under natural images, not only
  how heavy-tailed. It runs on the 1,963 single-trial metamers already kept
  ([instantaneous.npz](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-floor/instantaneous.npz),
  992 before DOI and 971 after); no new synthesis.
- N2. His own measure of any picture (Definition 5.6): how readily the twin takes the metamer's predicted activity
  for an image's, against a class D, from the members' class of P1. It is the twin's sense of natural, not ours.
  - D is his to choose. His note's open list names the screen that was on, the uniform screens of every grey, or
    every picture that is not an image.
  - Whether it counts as a descriptor is his to rule.
- N3. A learned prior's score (P5, P6), once the papers are read.

On the activity, as the reinvoke is: the price of naturalness, the twin's loss on the trial at the prior's
photograph less its loss at the recipe's metamer, in the likelihood's units. A number on the activity; whether it
is a finding is his to rule.

Adjacent, one line: the same members' class is what his how image-like and how imaginary need (Definitions 4.3 and
4.5, which his note records as not yet measured); imaginarity.py and howimaginary.py code relatives of them for the
old twin.

### Code to reuse, and where it runs

Released code first, by Doing Science's first red rule ([its cover](../doing-science/.cover.md)):

- The driver: nnvision's `legacy/featurevis/core.py` `gradient_ascent` (installed), as `cobos_batch` calls it. Its
  docstring: the objective is "f(transform(x)) - regularization(transform(x))", the regularization "e.g., natural
  prior, total variation". `cobos_batch` exposes neither slot, so the glue calls the driver with the recipe's
  settings plus the prior.
- The glue is ours, beside [instantaneous.py](../../../src/analyses/digital-discriminant-twin/instantaneous.py) in the
  analysis folder; src/pipelines is imported, never edited.
- The reading: [features.py](../../../src/analyses/digital-discriminant-twin/features.py)'s crop and standardization,
  [investigate.py](../../../src/analyses/digital-discriminant-twin/investigate.py)'s held-out LDA.

The sizes are extrapolated from two rates measured on the box: 0.74 ms an image a step for the recipe through the
five-seed twin (run-20261210-0004), and 0.0028 s a forward and backward pass of 20 images (preview.json), both as
chapter 12 gives them.

```
variant                                         trials     steps      about
P1, N2: the twin on the 4,900 training images,  -          -          under a second of the twin; the sums seconds
  every trial against every one
P2 or P3, one weight, the seven images            139      1,000      2 min, plus the prior's own cost
P2 or P3, one weight, the 100 images            1,963      1,000      24 min, plus the prior's own cost
the cells scrambled, the seven images             139      1,000      2 min
N1: the model fitted on the training images,    1,963      -          minutes, as features.py took
  then the kept metamers scored
P5, the seven images' first repeats, one draw      14      50         unmeasured; and the download
P6, a denoiser trained at 36 × 64                   -      -          unmeasured; after the paper
```

The prior's own cost per step (the pyramid's, for P3) is unmeasured.

All heavy work on David's box; here, only reading and pages made from kept files. Whether the box is up was not
checked. Nothing touches the lab's computers.

### Sources

Read for this chapter, all in the repository:

- Wainwright & Simoncelli 1999: the whole PDF, seven pages; the library's three chapters on it.
- Cobos et al. 2022: the PDF's abstract, main text (pp. 1-5), methods (pp. 7-9), supplementary A.1 to A.5 with
  Tables 1 and 2 (pp. 13-16).
- van Bergen & Jehee 2018: the abstract, introduction, methods 2.5 to 2.7 and the first result (pp. 1-7).
- His note, *Interpretation as the chance of mistaking*: sections 1 to 7 (the tex; the PDF for the numbering).
- Our records: synthesis-recipe.md (the three engines, Decision C, the 2026-10-28 reading); comparison.md (decoders
  and priors); The Altered Cortex, chapter 6; the Garon book's deep dive 18; Research Notes, chapters 5, 6 and 10
  (the passages linked); the error-in-variables derivation
  [05-the-model.md](../../../src/analyses/error-in-variables/derivations/05-the-model.md), sections 4 to 6; Doing
  Science's cover and [chapter 2](../doing-science/02-no-bad-science.md); this book's chapters 1, 7, 12, 13, 17 and
  18.
- Our code: synthesis.py, whole; identify.py's docstring and `scores`; the openings of reinterpretation.py,
  imaginarity.py and howimaginary.py; train.py's opening; the kept instantaneous.npz's keys.
- Installed code: nnvision's featurevis `gradient_ascent` (signature and docstring) and `ops.py` (`TotalVariation`,
  `LpNorm`); egg's `diffusion.py`, whole, its `p_sample_loop_progressive`, `models/__init__.py` and install record;
  plenoptic 2.1.0's `regularize.py`; neuralpredictors' core nonlinearity (`conv2d.py`) and `PoissonLoss`.

Found while reading, for their authors to correct, since P3 rests on the paper:

- The library's chapter on the paper's model reads Table 1's first row as a symmetrized-Gamma multiplier giving a
  Student marginal; derivation 05 says a Gamma multiplier gives the generalized Laplacian. In the paper's Table 1 the
  multiplier √Z(γ) gives their "symmetrized Gamma", 1/√Z(β − ½) gives the Student, and the generalized Laplacian's
  multiplier has "No explicit form".
- Derivation 05's quotation, "modulates the local variance of the coefficients in the neighborhood", is not in the
  paper's text.

Named only, not in the library, unread by me:

- Kadkhodaie & Simoncelli 2021; Pierzchlewicz et al. 2023 (its code read, not its paper).
- Sobotka, Baroni & Antolík 2025 (through synthesis-recipe.md).
- Nishimoto et al. 2011 (through Cobos's methods); Naselaris et al. 2009 (Cobos's reference 14).
- Mahendran & Vedaldi 2015 (through Research Notes, chapter 6).
- Portilla, Strela, Wainwright & Simoncelli 2003 (through derivation 05).
- Chung et al. 2023 and Deng et al. 2026 (through The Altered Cortex, chapter 6); Ulyanov, Vedaldi & Lempitsky 2018
  (through comparison.md).
- Cover & Thomas 2006, for the data-processing inequality.

Held in the library, searched, not used: Deveau et al. 2025 and Shin et al. 2025 are, by their covers' summaries,
about V1's own use of natural statistics and its own filling-in, not about a prior for reading activity.

### To fetch, at Doug's word

Each not in the library, unread:

- Kadkhodaie, Z. & Simoncelli, E. P. 2021, "Solving linear inverse problems using the prior implicit in a denoiser",
  NeurIPS: P6, the route my offer named.
- Pierzchlewicz, P. A. et al. 2023, "Energy guided diffusion for generating neurally exciting images", NeurIPS: P5;
  and its checkpoint, `256x256_diffusion_uncond.pt`, a download.
- Portilla, J., Strela, V., Wainwright, M. J. & Simoncelli, E. P. 2003, "Image denoising using scale mixtures of
  Gaussians in the wavelet domain", IEEE Transactions on Image Processing: the model as a prior for estimating a
  picture, behind P3.
- Mahendran, A. & Vedaldi, A. 2015, "Understanding deep image representations by inverting them", CVPR: P2.
- Nishimoto, S. et al. 2011, "Reconstructing visual experiences from brain activity evoked by natural movies",
  Current Biology: AHP, beside P1.
- Naselaris, T. et al. 2009, "Bayesian reconstruction of natural images from human brain activity", Neuron: an
  encoding model with a natural-image prior.
- Sobotka, Baroni & Antolík 2025, MEIcoder, NeurIPS (title not recorded here): EGG against pixel inversion on Cobos's
  data.
- Chung, H. et al. 2023, "Diffusion posterior sampling for general noisy inverse problems", ICLR: named in our record
  as a sampler for a nonlinear forward model.
- Deng et al. 2026, Sensorium-Viz, Advanced Science: named in our record as a mouse-V1 diffusion model; whether its
  prior can be used apart from its decoder is unread.
- Ulyanov, D., Vedaldi, A. & Lempitsky, V. 2018, "Deep image prior": an untrained network's structure as the prior.

## Potential, and what could break it

### What it could add

- A photograph that reads as a picture (P2 to P6, mine). Where the twin is blind, the recipe leaves grey; a prior
  draws what natural images put there. His eye is the first judge ([chapter 1](01-the-microscope.md)), and his frame
  asks for *"a lens on that camera that is as high resolution as possible"* (2026-12-10).
- A test of the distortion (mine). After DOI the single-trial metamers draw longer, more regular strokes and fewer
  corners ([chapter 7](07-what-the-distortion-is.md)). Under a prior that favours natural images, a form the trial
  carries has to win against the prior's pull. Along the dial of the prior's weight, where a form fades says how
  firmly the trial carries it: seen by eye, read by chapter 7's LDA at each weight.
- Images that are not there (P1, mine). For a test trial no member is the shown image, so every member of its
  interpretation is an image that was not on the screen. Doug, 2026-11-10
  ([imaginarity.py](../../../src/analyses/spontaneity-and-emptiness/emptiness/imaginarity.py)): *"an image that
  isn't there is a great definition of imaginary"*. What the leading members look like after DOI, beside before, is
  a photograph in his own terms, read by eye. Their breadth (his Definition 5.4), how many members a reading rests
  on, is a number on the activity.
- Naturalness for chapter 17 (N1 to N3): a published model's sense of natural, or the twin's, a number for each
  metamer, read in bits.
- The class generalized (P3 to P6). His note leaves open how the trained class is generalized from its members, with
  its test (Definition 5.5) not yet run. Each learned prior is such a generalization, and his test applies to it as
  written.

The limit, exact: no developer, with a prior or without, says more about the shown picture than the trial does. The
photograph is made from the trial and a prior fixed in advance, so by the data-processing inequality it carries no
more about what was shown than the activity carries. A prior changes how the photograph renders what the trial
leaves open, not what the trial resolves (my reading).

### The skeptic's case

Confounds:

- DOI and time are confounded by design: one image recording on each side of the injection, started 3 hours 8
  minutes apart ([chapter 15](15-time-and-doi.md)). Time alone is read only within the recording before DOI.
- The microscope's light falls ×0.82 from the image recording before DOI to the one after (each field's mean
  intensity; chapter 15).
- The gain, which stays in (it is his). After DOI the responses are smaller and less reliable. On the 931 matched
  cells as stored (deconvolved amplitude, no map, not floor-subtracted), the lab's oracle per cell has a median of
  0.460 before DOI and 0.428 after, and the mean response falls ×0.83
  ([Research Notes, chapter 10](../research-notes/10-the-digital-discriminant-twin.md)).
- Exact for a pure gain k on every prediction: the twin's Poisson Fisher information, F = Jᵀ diag(1/f) J (chapter 12),
  becomes k·F; under the recipe's error, k²·F. The twin at DOI 0 fits a quieter trial with quieter predictions, so
  after DOI the likelihood binds the picture less and the same prior pulls further toward nature (my reading; how
  near the fits are to a pure gain is not measured). The pull is read in each recording on its own, by the price of
  naturalness, and the dial is judged by eye in both.

Ways the instrument can fail:

- The prior's own taste. Cobos: "a heavy natural bias". A hallucination need not be natural in kind, and a prior can
  draw a natural picture over an unnatural form the trial carries. Our records called this masking the change. In
  the grammar I keep now, it is how well this instrument reads an unnatural change, measured along the dial, never a
  rival cause of the change.
- Painting where the twin cannot see. Outside the window the cells read, the likelihood barely constrains the
  picture, and a prior fills all of it. Exact in kind: what the likelihood does not fix, only the prior sets. Pages
  show the window; features use chapter 7's crop.
- A prior can make **no image look like an image**. Under the recipe the scrambled trial, each trial's values
  shuffled across the cells, develops into tangled strokes ([chapter 6](06-the-shutter-single-trial-metamers.md)).
  Under a prior it may develop into a natural-looking picture. That picture is the prior's floor, shown beside every
  photograph.
- The literal. Doug, 2026-12-08: *"A subjective thing can only appear relatively"*; *"without the comparison to
  non-DOI, if a hallucination is lossless, it can be removed by the model"*. A prior is a model too, and one fitted
  to anything after DOI could learn to remove what DOI adds. So the prior is fitted on images only, the same for both
  recordings (mine).
- Overconfidence. The twin's Poisson law takes the cells as independent (Assumption 1.1). van Bergen & Jehee found
  independent-noise posteriors too narrow in their simulations; ours saturates over the 100 test images
  (identify.py). An overconfident likelihood leaves the prior only the directions the twin cannot see. L3 is the
  answer the library supports; a weight on the likelihood would be ours.
- Memorizing. A prior learned from about 4,900 small pictures may hand them back. His test of the generalization
  guards it: the 100 test images, never trained on, must be as natural to the prior as the training images.
- The seam (P5). EGG's model draws 256 × 256 in colour; the twin sees 36 × 64 in grey. Exact: everything finer than
  the twin's frame is the prior's alone.
- Exploiting the twin. A photograph can fit the seeds that made it and not another. A held-out seed judges it, as the
  [metamer-recipes analysis](../../../src/analyses/metamer-recipes/.cover.md) does, and as EGG's own code keeps a
  model to guide apart from models to judge.
- Settings. The prior's weight, EGG's `energy_scale`, the likelihood's weight, the seam and the sharing of the
  model's parameters can each change the result. Doug, 2026-11-03: *"when there is a parameter that you choose that
  could really change the result, without justification you are in danger of overfitting"*
  ([Doing Science, chapter 2](../doing-science/02-no-bad-science.md)).
- Numbers on metamers. N1 to N3 are features of each metamer on its own, read in bits, held out, which Doing Science
  allows. Nothing that sets a photograph with a prior against one without, or against the image, is a finding; those
  are looked at.
- The weight of evidence. No source in the library shows a prior improving a neural test in mouse V1. Cobos's bank
  lost to the inversion in the mice, and his generator was not shown to them. Our record adds MEIcoder's EGG result,
  unread.

The known ends and controls, each able to change the conclusion:

1. The prior's weight at zero: the recipe's metamer, pixel for pixel. The code's check.
2. The likelihood's weight at zero: the prior's own pictures, which must not differ between the recordings, since no
   activity enters.
3. The scrambled trials, at every setting.
4. His test of the generalization (Definition 5.5), for every learned prior.
5. The held-out seed: the photograph's reinvoke on a seed that did not make it.
6. Time alone: the recording before DOI, its first half against its second, through chapter 7's LDA, beside before
   against after.
7. His eye, which stands over mine.

## Results

None yet. Nothing of this idea is built or run.

Read today in the installed code, toward it:

- EGG is installed (sinzlab/energy-guided-diffusion at 357433e). Its checkpoint is not in the repository, and
  constructing `EGG` would download it.
- The lab's `TotalVariation` op takes each row against the last row (`ops.py`, line 27).
- The driver our recipe runs on takes a prior in its `regularization` slot and a generator in its `transform` slot;
  `cobos_batch` uses neither.

## What it rules out, and what it does not

Nothing yet: nothing has run.

Built, it could show:

- whether chapter 7's after-DOI forms stay in the photograph under a natural prior, by his eye along the dial and by
  the LDA at each weight;
- whether the single-trial metamers after DOI are less natural than before, in a published model's terms or the
  twin's, in bits (chapter 17);
- which training images a trial is read as, before DOI and after (P1).

It could not:

- add anything about the shown picture that the trial does not carry (exact, above);
- tell DOI from the three hours between the recordings;
- tell a form the trial carries from one the prior prefers, where the two agree. The dial and the scrambled floor
  narrow this; they do not remove it;
- reach past one twin and one dataset: the no-map DOI-neuron twin on 33977's floor-subtracted Suite2P data.

## Next

1. His word on the prior half.
2. In order of cost, none chosen over another, on David's box:
   - P1 and N2: the twin on the training images, every trial against them; pages of the leading members for the
     seven reference images, by eye first;
   - N1: the model fitted on the training images, the 1,963 kept metamers scored, read by chapter 7's LDA beside time
     alone;
   - P2 and P3 at a dial of weights on the seven images' single trials, with their scrambled trials; pages by eye;
     then the 100 images and the LDA;
   - at his word, the papers fetched and EGG's checkpoint downloaded; then P5 and P6.
3. Adjacent, one line: the VEI route's sets ([chapter 12](12-veis-and-the-misinterpretation-metric.md)) could carry
   a prior as a term. That route is his to rule.

Questions for Doug:

- May we try a natural-image prior in the developer, always shown beside the photographs without it?
- May we fetch Kadkhodaie & Simoncelli 2021 and Pierzchlewicz et al. 2023, and download EGG's checkpoint?
- Should the prior learn only from the images the twin was trained on?
- Should a metamer's naturalness be read against the screen, every grey screen, or every picture that is not an image?
