# An upsampling that converts uncertainty into texture

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-21, of the two readings doubled by the denoiser (Sprint 31's last step): *"You didn't accomplish
anything. We are looking for a way of upsampling that converts uncertainty into texture. Can you research that? I
don't know why we can't find a way of upsampling things like the VEIs but for our first impression in a way that
requires some interaction that has something like a textured diffraction pattern. Look at the twins architecture,
research for anything related to this from the standard literature"*.

The same day: *"Everything looked like an image I had seen before ... You didn't even use novelty from the denoiser.
You once showed me many different forms. Yet your airplane is the same over and over again"*; *"You spent your time
characterizing nothing instead of adjusting to find something"*; *"how many times have I said not to take averages
because we are in nonlinear territory"*; of speckle, *"is this like QM probability distributions as amplitudes of
complex numbers?"*; and the rule for what follows: *"I want most of what we do from now on to have precedent in the
literature. We need to see a similar phenomoenon and use a technique. I want to see pictures of papers or see
comparable results if from slightly different architectures. Are LLMs close enough so that techniques might
translate?"*

**My reading (mine).** Three things are asked. Read the twin's architecture for where uncertainty and interaction
live. Find, in the standard literature, the phenomenon "what a measurement leaves open shows up as texture when a
picture is enlarged", with the technique that produced it. Show the papers' own pictures. Nothing is to be run until
he has seen them.

## Where it stands

2026-12-21. Six readings are done (entries 1 to 5 and 7), each by a background reader with its read-status marked; I
have not opened the papers myself. One task is running:
[precedents.py](../../../src/analyses/the-remembered-impression/precedents.py), which fetches the papers' own figures
into `pages/precedents/`.

**Read, at the strength read:**
- **No published instance** of an enlargement whose fine detail is attributed to a predictive model of visual cortex.
  The nearest: a twin of macaque V4 steering a diffusion model at 256 x 256 while reading at 100 x 100 (Pierzchlewicz
  et al. 2023), the detail the diffusion model's; and a retina model with a denoiser as the prior (Wu et al. 2022).
- **In print, uncertainty sets where the texture goes and how much; a memory sets which texture.** Where a
  measurement is silent the answer is the prior's, given what was measured (Pillow et al. 2011; Wang et al. 2022).
  The sources of fine detail found in print are four: a network taught on pictures; the picture's own coarser scales;
  a network's own filters run on a finer grid; a generator's architecture.
- **The twin** has no part that multiplies two signals; it bends five times (ELU). A place of its last map reaches
  45 pixels, more than the picture's 36 rows. Its first layer was taught to be nearly blind to the finest waves. Its
  cells' places are clouds of about a fifth of a pixel, used in teaching and switched off when it is read.
- **A fitted network's least-felt directions look like fine noise** in the published pictures and differ between
  seeds (Feather et al. 2023; Azeglio et al. 2026; Bauer et al. 2026).
- **In optics the gains are 2 to 4 times**, the grain is the instrument's smallest spot, and the randomness must
  multiply the specimen.

**Not established:** which candidate below shows anything on this twin. None has been run.

**Next:** the papers' pictures in front of Doug; then his pick.

## The candidates, each with its precedent

| | Technique, as published | The phenomenon in the paper | Uncertainty / interaction | What would be adapted |
|---|---|---|---|---|
| A | Eigen-distortions (Berardino et al. 2017; plenoptic `Eigendistortion`) | For networks fitted to macaque V1 and V4, the least-felt directions "resembled high-frequency noise"; smoothed over stimulus noise, V1's become "spatially localized and edge-like" (Azeglio et al. 2026) | The directions of the picture the twin feels least and most / none | The Poisson weight (output 2 sqrt f; algebra, not found written). At 36 x 64 only |
| B | Texture from a network's feature statistics (Gatys et al. 2015), at every octave (Snelgrove 2017), coarse to fine to 3,000 px (Gatys et al. 2017), in local windows (Freeman & Simoncelli 2011; Wallis et al. 2019) | Position is left open and returns as texture; any canvas size | Where inside a window / products of pairs of features, summed over the window | The twin's core in place of VGG (no published instance); fine octaves' targets taken from the impression's own coarser octave (SinGAN's assumption) |
| C | DeepDream's octaves (Mordvintsev et al. 2015) with jitter, scale and rotation at every step (Olah et al. 2017) | The network's own motifs at several sizes; pixel-locked patterns cancel under jitter | The shifted looks / one picture must satisfy all of them at once | The objective (a trial's activity most probable); how the readout reads a larger map |
| D | A resolution-free generator with a ring for a latent (Baroni et al. 2023; Bashiri et al. 2025) | One cell's whole family of near-most-exciting pictures, "Gabor-like, phase sliding" round the ring | The ring / a contrastive term | The whole population, a trial's likelihood, drawing above the model's size. The fine detail is the generator's |
| E | Draws of the stimulus from an encoding model's posterior (Ahmadian et al. 2011; Laplace form in Pillow et al. 2011) | Each draw a different stimulus the activity allows | The posterior / none | A picture through a deep network instead of a time series through a linear filter. At 36 x 64 only |
| F | Mixed states in ptychography (Thibault & Menzel 2013; PtyPy `num_object_modes`) | A few specimens with weights from one set of strengths | Partial coherence / an incoherent sum of coherent products | None for what we hold. It adds no finer detail |
| G | Random patterns multiplying the specimen, read by the variance of the looks (Mangeat et al. 2021) or by one number a look (Bromberg et al. 2009) | 2 times finer; the mean of the looks is the plain picture | The unknown pattern / multiplication, then a second-order statistic | The look must be a linear blur of the product: for a twin this can only be measured |

## What contradicts the idea, in print

- **What is left open stays as the start.** Metamers of a pooled-luminance model "inherit the high frequency
  information of their initialization image" (Broderick et al. 2023). A model makes texture only at scales where it
  holds statistics.
- **Under a block-mean reading, everything finer than a twin pixel is silent** (Wang et al. 2022), so it is the
  prior's. "Source is the twin" at 16 times can only come through its filters on a finer grid (C) or its feature
  statistics assumed alike across scale (B).
- **A draw costs twice the error of the mean** and its added detail is, by definition, hallucination (Blau & Michaeli
  2018; Cohen et al. 2024). No single draw is privileged (Ohayon et al. 2023).
- **A gradient adds picture-like detail only in adversarially robust networks** (Santurkar et al. 2019; Feather et
  al. 2023). Nobody was found measuring this for a mouse or monkey V1 twin.
- **Small uncertainty gives faint texture.** Full speckle needs phases spread over a whole turn; our impressions
  differ from the photograph by about 4% of the range.
- **Texture from few looks is called an artefact** in random illumination microscopy (Mangeat et al. 2021).
- **The last layer's reach (45 px) is larger than the picture (36 rows)**, so deep-layer feature statistics may hold
  nearly the whole impression (Ustyuzhaninov et al. 2017: "only the reference image can exactly reproduce all the
  summary statistics").

## Entries

### 1. The twin's architecture, read from the lab's code and the pinned seed 0 (2026-12-21)

**Asked:** where uncertainty lives in the twin, where interaction lives, and what is switched off when it is read.
**Done:** the lab's installed source read with line numbers (neuralpredictors `layers/cores/conv2d.py`,
`layers/readouts/gaussian.py`, `regularizers.py`; sensorium `models/models.py`, `training/trainers.py`), our
[the_twin.py](../../../src/analyses/the-remembered-impression/the_twin.py), and the pinned weights
`src/analyses/metamer-anomaly-detection/artifacts/twins/floor-no-map-three-knobs-run-20261215-0239/seed0.pt` (sha256
matches), tensors only, 3 seconds, no forward pass.

**The forward pass**, 5 planes of 36 x 64 in:

| Step | Operation | Out |
|---|---|---|
| layer 0 | 9 x 9 convolution, 5 to 64, no padding, no bias; batch norm; ELU | 64 x 28 x 56 |
| layers 1 to 3 | 1 x 1 (64 to 64); 13 x 13 inside each channel, zero padding 6; 1 x 1 (64 to 64); batch norm; ELU | 64 x 28 x 56 |
| readout | for each cell: one point of layer 3's map (bilinear, so a 2 x 2), 64 signed weights, a bias | 1,074 |
| last step | ELU(y) + 1: exp(y) below zero, 1 + y above | 1,074, all above 0 |

No pooling, stride, dilation, skip or dropout. Reach of one place of the last map: 9 + 3 x 12 = **45 x 45 pixels**.
At 36 x 64 every place has padded zeros inside its reach (inferred).

**Where uncertainty lives:**
- **The likelihood.** Poisson, the answer its mean, nothing else. The twin returns a mean and never a draw.
- **Each cell's place.** In teaching the place is drawn for every cell and picture from a Gaussian
  (`gaussian.py:444-459`); in eval the mean only. `sample=True` "overrides the model_state" and turns the draw back
  on; no script of ours passes it. Learned spread, seed 0, in pixels: long axis median **0.18** (quartiles 0.13 and
  0.25, largest 0.71); 10 of 1,074 cells above half a pixel, none above one.
- **The seed** (starting weights and batch order). Seed 0 taught again answers alike at median r 0.998.
- **Batch norm:** batch statistics in teaching, stored ones when read (the lab's momentum 0.9; the lab's constant).
- **Nowhere else:** no noise input, nothing shared between cells' chance; the loss is a plain sum over cells.

**Where interaction lives:**
- No operation multiplies two signals. Every nonlinearity is a pointwise ELU, five in all. Below zero ELU is
  exp(x) - 1, the only product-like regime (a product of one factor an input; inferred).
- Pixels meet through the 9 x 9 and 13 x 13 sums; channels through the 1 x 1 convolutions and the readout's weights;
  cells only through the shared core. A cell reads about 40 of the 64 channels; 54% of its weights are negative.

**What the first layer was taught to ignore.** The penalty on layer 0 (`gamma_input` 6.38) is the power of the
kernels after a Laplace filter over their power. Read from the weights, the image kernels hold **3.8%** of their
power above 0.4 cycles a pixel and 28.7% above 0.25; a kernel with no preference holds 49.8% and 80.5%. The hidden
13 x 13 kernels are smooth too, with no penalty on them (20 to 30% above 0.25).

**Switched off when the twin is read:** the draw of place; batch statistics; any Poisson draw; both penalties;
disagreement between seeds (`impressions.py` takes five seeds' answers together; the bigger twin reads seed 0 alone);
each cell's own place, in the bigger twin.

**On a larger picture:** the core is size-free; the readout's grid stretches over whatever map arrives. Interior
places of a large picture see no padded zeros, which no place at 36 x 64 does (inferred): the twin was never taught a
place free of the border. The kernels are off-centre (1.6 px down, 4.1 right, summed over the layers), which with the
geometric 4 px is the bigger twin's measured (5.50, 8.26).

**Arithmetic that bears on the question:** one seed's 1,074 cells can fix at most 1,074 of the picture's 2,304
directions to first order, so at least 1,230 are unfelt.

### 2. The statistics of drawing (2026-12-21)

- Blau & Michaeli 2018 (arXiv 1711.06077; read in full): a draw from the posterior has the distribution of real
  pictures at exactly twice the least error; the mean is "blurry".
- Wang, Yu & Zhang 2022 (arXiv 2212.00490; full): x = A+ y + (I - A+ A) x0. For enlarging, A is the block mean; "data
  consistency is only related to the range-space contents". Bahat & Michaeli 2020 (arXiv 1912.01839; full): the same
  split, a person steering the free part.
- Manor & Michaeli 2024 (arXiv 2309.13598; full): the posterior covariance of a denoiser is sigma^2 times its
  Jacobian; the top directions are local and semantic ("changes in the tiger's stripes").
- Kadkhodaie, Guth, Simoncelli & Mallat 2024 (arXiv 2310.02557; full): "The eigenvectors have oscillating patterns
  both along the contours and in uniformly regular regions"; for denoisers that generalise (10^5 pictures at 80 x 80);
  small training sets memorise.
- Pillow, Ahmadian & Paninski 2011 (doi 10.1162/NECO_a_00058; pp. 9-15): the Laplace form for a Poisson model; the
  eigenvalues "saturate at 1, which is also the stimulus prior variance" where "the response carries no information".
  Ahmadian, Pillow & Paninski 2011 (doi 10.1162/NECO_a_00059; full): the stimulus drawn from the posterior by hybrid
  Monte Carlo; temporal traces, not pictures.
- Pierzchlewicz et al. 2023 (bioRxiv 10.1101/2023.05.18.541176; full): diffusion at 256 x 256, reduced bilinearly to
  100 x 100 for the predictive model inside the energy; macaque V4. Sobotka, Baroni & Antolik 2025 (arXiv 2510.20762;
  full): on mouse data it "often contained spurious features". Wu et al. 2022 (bioRxiv 10.1101/2022.05.19.492737;
  full): retina, Poisson likelihood and a denoiser prior, the most probable picture only.
- deepinv 0.5.0 ships DDRM, DiffPIR, DPS, ULA, SKRock; no DDNM, no covariance tool.
- **Not found:** pictures drawn from a deep V1 model's Poisson posterior; any work that generates above the model's
  input and attributes the added detail to the neural model.

### 3. Texture from pooled statistics (2026-12-21)

- Portilla & Simoncelli 2000 (full): each group of statistics shown necessary by removing it; magnitude correlations
  give "edges, bars, corners", cross-scale phase tells edges from lines. Enlargement named only as a possible
  extension.
- Broderick, Rufo, Winawer & Simoncelli 2023 (doi 10.7554/eLife.90554.1; in part): see *What contradicts*.
- Gatys et al. 2015 (arXiv 1505.07376) and Ustyuzhaninov et al. 2017 (arXiv 1606.00021; full): Gram matrices give
  textures; one random layer works with 8 filter sizes from 3 to 55 px; the lowest layer alone is "not far from
  spectrally matched noise". Snelgrove 2017 (doi 10.1145/3145749.3149449; full): Gram matrices matched at every
  octave. Gatys et al. 2017 (arXiv 1611.07865; section): a coarse pass, enlarged, as the start of the full pass, to
  3,000 x 3,000.
- Shaham et al. 2019 (arXiv 1905.01164): enlargement taught on the small picture alone; "small structures tend to
  recur across scales".
- Berardino et al. 2017 (arXiv 1710.02266) and plenoptic 2.1.0's source: the Fisher matrix J^T J under white Gaussian
  noise; `exact`, `power`, `randomized_svd`. Poisson is not covered as published ("can easily be generalized").
- Azeglio et al. 2026 (arXiv 2605.06304; first 80%): the Fisher eigenvectors of a network fitted to macaque V1 and
  V4; see candidate A. It calls the fine ones "model-dependent artifacts".
- Cadena et al. 2018 (arXiv 1807.10589; sections): a canvas twice a unit's field, the activation taken over all
  windowed crops; a periodic pattern. One unit.
- **Not found:** texture synthesis whose statistics are a neuron-fitted model's features; an eigen-distortion with a
  Poisson Fisher matrix; a mouse V1 twin's picture drawn above its input size.

### 4. Enlarging through the network itself (2026-12-21)

- Olah, Mordvintsev & Schubert 2017 (doi 10.23915/distill.00007; full): of high-frequency patterns, "We don't fully
  understand why"; "an important part seems to be strided convolutions and pooling". Neither it nor Odena et al. 2016
  treats a network with no stride and no pooling, which is ours. The remedy is many looks in one optimisation: pad
  16, jitter up to 16 px, scale 0.95 to 1.05, rotate -5 to 5 degrees, jitter up to 8. "decorrelated space reduces
  high frequencies, while using L-infinity increases them".
- Mordvintsev, Olah & Tyka 2015 (github.com/google/deepdream; code read): shrink by 1/1.4 three times; at each size
  the picture is the base plus the enlarged detail; 10 steps, each with a random roll up to 32 px and a step of
  1.5 g / mean|g|; the detail is carried up.
- Baroni et al. 2023 (PMLR 197:301-326; full) and Bashiri et al. 2025 (ICLR): see candidate D. Rendered only at the
  model's size; one cell at a time.
- Santurkar et al. 2019 (arXiv 1906.09453; full): enlargement by a classifier's gradient inside a ball round the
  nearest-neighbour enlargement, 7 and 8 times; "This property is unique to robust classifiers".
- Bauer, Margrie & Clopath 2026 (doi 10.7554/eLife.105081; full): "Individual models produced reconstructions with
  high-frequency noise"; seven instances' gradients taken together and blurred at 0.5 px. Ding et al.'s Extended Data
  Fig. 4c: 0.56 across seeds. So the fine detail exists, each seed alone, and is the twin's.
- **Why the bigger twin's art is black and white stripes and checker, by the published account** (the reader's
  reasoning and mine, not from a paper): no jitter, so patterns locked to the pixel never cancelled; Adam's
  equal-size steps resemble the L-infinity steps Olah says raise high frequencies; and the hold on every 2 x 2 leaves
  only Haar's three patterns free.
- **In our own library:** [Generating the hallucination](../the-altered-cortex/06-generating-the-hallucination.md)
  records a DeepDream run on the twin at 4 times with octaves, jitter and gradient smoothing ("coherent flowing
  organic form, no checkerboard"). Doug's ruling of 2026-12-19 keeps those old drawings out of this work; it is noted
  here only as the fact that the three regularisers change the picture.
- **Not found:** an enlarger on a cortical predictive model (two web searches and one PubMed search, 0 results); most
  exciting images above the model's input; a point readout run on a larger picture or tiled.

### 5. Optics: randomness with an interaction (2026-12-21)

- Goodman 1976 (doi 10.1364/JOSA.66.001145; abstract): a coherent sum with random phases has contrast 1; M patterns
  added by strength lose contrast as 1/sqrt M. The grain is the resolution cell.
- Labeyrie 1970 (A&A 6:85) and Lohmann, Weigelt & Wirnitzer 1983 (doi 10.1364/AO.22.004028), equations from Saha 2002
  (arXiv astro-ph/0202115): the power spectrum or the bispectrum is taken over the short exposures, never the
  exposures themselves. Not a fit: each look must be the same picture under a random shift or blur, and a shift we
  impose is a shift we know (Irani & Peleg, already run).
- Dertinger et al. 2009 (doi 10.1073/pnas.0907866106): the nth cumulant over frames, sqrt n finer; needs places that
  fluctuate independently, which our impressions do not.
- Mangeat et al. 2021 (doi 10.1016/j.crmeth.2021.100009; full) and Bromberg, Katz & Silberberg 2009 (arXiv
  0812.2633): see candidate G.
- Thibault & Menzel 2013 (doi 10.1038/nature11806) and Enders & Thibault 2016 (doi 10.1098/rspa.2016.0640; full):
  I_j = sum over m, n of |D{p_m o_n(x - y_j)}|^2. **A correction to Sprint 31:** "the software takes one specimen,
  not a mixture" holds for Pty-Chi (mixed probe states only) and deepinv; PtyPy takes object states too.
- Stockmar et al. 2013 (doi 10.1038/srep01927; full): a diffuser in the probe is "the very source of diversity".
- **Not found:** any fluctuation or speckle method applied to pictures made by a model of cortex.

### 6. His questions of the day, as I answered them (2026-12-21)

- **Is speckle like QM amplitudes?** Yes, the same mathematics: I = |sum a_k e^{i phi_k}|^2 = sum a_k^2 + sum over
  j != k of a_j a_k cos(phi_j - phi_k). The first sum is adding probabilities; the second, the cross terms, is there
  only when amplitudes add before the square, which is the Born rule. For the twin: it has no multiplying part and its
  answers are real, so its only interaction is that its answer to two patterns together is not the sum of its answers
  to each.
- **"Uncertainty we turn off":** the places' clouds, the scatter of the counts, the five seeds, and (found today)
  the first layer's near blindness to the finest waves.
- **LLMs** (my view, from memory, the reading pending): close for the painter, which draws, not for the twin, which
  never draws. Our impressions are the single most probable picture, the case that in text comes out flat (Holtzman
  et al. 2020). Corrected in two places by entry 7.

### 7. Are LLMs close enough that techniques translate? (2026-12-21)

**Asked** by Doug: *"Are LLMs close enough so that techniques might translate?"* **Done:** a background reading, each
source's read-status marked. **Seen:** close in three places, and in each an image paper shows the same thing.

- **Drawing against the most probable answer.** Holtzman et al. 2020 (arXiv 1904.09751; full): maximising gives
  "bland, incoherent, or ... repetitive loops"; pure sampling is "incoherent"; the result is drawing with the
  unreliable tail cut. Dahl, Norouzi & Shlens 2017 (arXiv 1702.00783; full): 8 x 8 to 32 x 32 drawn pixel by pixel;
  "Greedy decoding (tau = 0) results in poor quality samples that are overly smooth"; temperature 1.0 gives "undesired
  high frequency content", 0.8 to 0.9 is best. Blau & Michaeli 2018 is the theorem.
- **Hallucination, the word.** Baker & Kanade 2000 (doi 10.1109/AFGR.2000.840616, and "Limits on super-resolution
  and how to break them", CVPR 2000; both read in full): "The additional pixels are, in effect, hallucinated"; "No
  new information has been added"; "beyond a magnification of around 8-16 (in each direction), the reconstruction
  constraints barely provide any new information". Ji et al. 2023 (arXiv 2202.03629; first third), footnote 2: the
  term "first appeared in Computer Vision (CV) in Baker and Kanade (2000) and carried more positive meanings".
- **Features as overlapping directions.** Elhage et al. 2022 (arXiv 2209.10652; full): "more features than
  dimensions"; interference "requires nonlinear filtering"; early InceptionV1 units are mostly one feature each.
  Gorton 2024 (arXiv 2406.03662; full): sparse autoencoders on a convolutional early-vision network. Klindt et al.
  2023 (arXiv 2310.11431; full): mixed directions of recorded cells, macaque IT.
- **Coarse to fine by drawing.** Tian et al. 2024 (arXiv 2404.02905), Esser et al. 2021 (arXiv 2012.09841): every
  instance learned its fine scales from large pictures.
- **Cortex models that draw:** only Neuroformer (Antoniades et al. 2023, arXiv 2311.00136), which draws spikes, not
  pictures.

**Not close:** temperature and top-p need a categorical output, which neither our painter (a Gaussian denoiser) nor
the twin has; superposition's interference is the overlap of real directions, with no phase, and nothing found in
print connects it to diffraction.

**Corrections to what I told him:** a plain draw is not what gives texture, a draw with the tail cut is; and the
paper expects the least superposition in early vision layers, so it is not an evident way to read the core's 64
channels (the readout, 1,074 cells on 64 channels, has that geometry by the paper's definition: the reader's
inference, unpublished).

**Not found:** a paper joining Holtzman's result to Blau & Michaeli's; a sparse autoencoder on a twin of visual
cortex; steering applied to recordings or a twin; next-scale drawing conditioned on cortex activity; a paper arguing
that language techniques fail for early vision (nearest: Joseph et al. 2025, arXiv 2504.19475).

**What it leads to:** Pierzchlewicz et al. 2023 is the precedent for Sprint 32's painter with the twin inside (the
twin's gradient added at each of the painter's steps); they show 2.56 times, with predicted, not recorded,
responses. Baker & Kanade's limit says where the detail comes from at 16 and 32 times: a memory.
