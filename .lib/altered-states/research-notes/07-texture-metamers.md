# Texture metamers

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-03: *"Have you researchjed texture metamers. These sound important. Do literary research and let's try
to compute them"*. Then: *"We want something like the standard texture metamer solution, preverably using something
inm a package we have or can get, using the same closeness to established methods as we have in the current MEI and
metamer code in the pipeline. We should be using existing codebases"*. Earlier, of the per-trial metamer (2026-12-02,
[chapter 6, entry 8](06-compositions-by-mei-techniques.md)): *"If you research it, it's a thing"*; *"We might need
something like texture metamers"*.

**My reading (mine until he says).** The standard texture metamer is an image with the same Portilla–Simoncelli
statistics as a source image, synthesized from noise. The existing codebase is plenoptic, the Simoncelli lab's
released code, already in our root `.venv` and already used by the project. It stands to Portilla and Simoncelli 2000
as `nnvision`'s composed regularizers stand to Walker 2019 in the MEI pipeline, and `sinzlab/reconstruction` to Cobos
2022 in the metamer pipeline. Which images we take texture metamers of is not set.

## Where it stands

*(edited, never appended; last edited 2026-12-04)*

- **The method.** plenoptic 2.1.0's `PortillaSimoncelli` and `Metamer` with the package's own recipe, the published
  model on the twin's 36 × 64 frame resampled ×4 by its spectrum (his choice, *"go on the published model"*). Our
  install remakes plenoptic's reptile-skin check (loss 0.0063). **plenoptic 2.1.0 mixes the images of a batch** in its
  pyramid reconstruction (fixed in 2.1.1): everything is computed one image at a time (entry 10).
- **The trials' instantaneous metamers are not clipped** (−8.2 to 7.6 against the screen's −1.82 to 2.22), which broke
  8 of the mountain's 20 syntheses under the clip-range map (entry 5). The run is stopped. One map for all, or clipping
  to the screen, both converge every test image (entry 10); each image by its own range is the third way. Not chosen.
- **Made with the pre-DOI twin**, checked: before and after trials alike (entry 5).
- **Population statistics** (entries 6 to 10): Bolaños et al. 2024's set geometry on plenoptic's statistics, permutation
  tests. Before DOI the trials' textures carry their picture in every group. **After DOI the pictures' trial textures
  sit closer together in the linear cross-correlation statistics** (distance × 0.57, p 0.0049, Šidák over four groups
  0.019); not tighter within a picture once contrast is equalized; the edge statistics (energy group) null. Which way
  they gathered is not yet read.
- **Asked, not built:** his layout, a population texture metamer (Portilla and Simoncelli's mixture: the trials pasted
  into one 3 × 3 grid) beside the grid, before at the left and after at the right, the images close (entry 5).
- **Not published, found by search:** a texture metamer of recorded activity or through a twin (entry 1); texture
  statistics of hallucinated or psychedelic images (entry 6). His word: *"Welcome to this research."*

## Entries

### 1. The reading (2026-12-02 and 2026-12-03)

*Read 2026-12-02* (chapter 6, entry 8): Portilla and Simoncelli 2000; Freeman and Simoncelli 2011; Gatys, Ecker and
Bethge 2015; Wallis et al. 2019; Broderick et al. 2023; Feather et al. 2019 and 2023. A texture metamer is a member of
a Julesz ensemble, T = {x : φ_k(x) = c_k for all k}, every φ_k a statistic averaged over positions. Feather's model
metamers match every activation of a stage, neuron by neuron, which is Cobos's form, not a texture.

*Read 2026-12-03 by research agents on my questions; what each read is marked.*

**Neural data and twins.** No published texture metamer of recorded activity; no summary-statistic synthesis through
a model fitted to neurons; no synthesis matching statistics pooled over a recorded population. The nearest:
- Ding, Tran, …, Tolias, *Nat Neurosci* 2026, https://doi.org/10.1038/s41593-026-02213-3 (bioRxiv v2 read to about
  73%): texture-like images for a mouse V1 twin by maximizing activation, *"We generated the texture T following
  Cadena et al. (2018) by maximizing the average activation of randomly sampled crops from T"*; no Julesz ensemble.
- Cadena, Weis, Gatys, Bethge and Ecker, ECCV 2018, https://arxiv.org/abs/1807.10589 (full): the same, on VGG-19 and
  ResNet-50 units.
- Bian, Wang, Tang and Lee 2025, arXiv 2511.22050 (about 84%): Portilla–Simoncelli scrambles of photographs fed
  forward through a macaque V4 twin, *"we generated “scrambled” images using a refined Portilla–Simoncelli (P–S)
  texture synthesis framework"*, the twin's responses compared by MI = (R_obj − R_T)/(R_obj + R_T).
- Cobos et al. 2022 (full) and Bashivan, Kar and DiCarlo 2019 (main text): neuron-by-neuron matching and population
  control; no texture statistics.

**Mouse V1 and texture statistics.**
- Bolaños et al., *Nat Commun* 15:2466 (2024), https://pmc.ncbi.nlm.nih.gov/articles/PMC10951403/ (to the Methods):
  textures made with VGG16 against phase-randomized scrambles; *"LM is the area with the most significant selectivity
  to higher-order texture statistics"*; single-cell d′ 0.24 in V1, 0.54 in LM; V1 prefers textures significantly.
- Yu, Stirman, Dorsett and Smith, *Curr Biol* 32 (2022), https://pmc.ncbi.nlm.nih.gov/articles/PMC9283294/ (most):
  drifting Portilla–Simoncelli textures, no spectrally matched noise; which texture was shown, not sensitivity to
  higher-order statistics.
- Macaque, for contrast: Freeman et al., *Nat Neurosci* 16 (2013) (full), the V1 modulation index *"near zero for most
  of the response time course"*; Ziemba et al., *PNAS* 113 (2016) (full), V1 better at telling samples apart, V2 at
  telling families apart; Okazawa, Tajima and Komatsu, *PNAS* 112 (2015) (full), V4 weights beyond the spectral
  statistics in 72 of 83 neurons.
- The mouse and macaque stimuli were made differently (VGG against Portilla–Simoncelli), so they are not compared
  like for like.

**Texture and psychedelics.** No published link found. Bressloff et al. 2001 (abstract only): Klüver's form
constants, *"gratings, lattices, fretworks, filigrees, honeycombs and chequer-boards"*, as patterns of V1 dynamics
*"unstable under the presumed action of hallucinogens or flickering lights"*: periodic patterns, not summary
statistics. Suzuki, Roseboom, Schwartzman and Seth, *Sci Rep* 7 (2017) (full), the Hallucination Machine:
*"Deep Dream works by clamping the activity of nodes at a user-defined layer in the DCNN and then inverting the
information flow"*; the word "texture" does not occur.

**A different network as the feature space.** Ustyuzhaninov, Brendel, Gatys and Bethge, arXiv 1606.00021 (full; the
ICLR 2017 version unread): one random convolutional layer gives textures, *"completely random filters perform on par
or better then filters that have been trained"*, with G_ij = (1/M) Σ_m F_im F_jm over rectified features. So the
twin's core could in principle serve as a texture feature space; no one has done it, and *"only the reference image
can exactly reproduce all the summary statistics"*.

**Methods, to computing.**
- plenoptic (docs source in the 2.1.2 package; site https://docs.plenoptic.org/docs/tags/2.1.2/):
  `PortillaSimoncelli(image_shape, n_scales=4, n_orientations=4, spatial_corr_width=7)`, 710 statistics at the
  defaults; each side divisible by 2^n_scales, and the coarsest band at least `spatial_corr_width` (at the defaults
  128 px works, 112 fails); one channel for grayscale. `Metamer(image, model, loss_function, penalty_function=
  penalize_range, penalty_lambda=0.1)`, the range penalty quadratic outside (0, 1), so our pixel units need mapping or
  the range set. The recipe for this model: `portilla_simoncelli_loss_factory` (min and max statistics zeroed, the
  highpass variance weighted ×100, then L2), `torch.optim.LBFGS` with max_iter 10, max_eval 10, history_size 100,
  strong Wolfe, lr 1, then `synthesize(max_iter=100)`; about 4 minutes on a laptop CPU at 256 × 256. Where it departs
  from the MATLAB original is listed in `ps_matlab_differences` (correlations for covariances, no redundant
  statistics, joint optimization).
- Gatys, Ecker and Bethge 2015 (full): G^l_ij = Σ_k F^l_ik F^l_jk; E_l = 1/(4 N_l² M_l²) Σ_ij (G^l_ij − Ĝ^l_ij)²;
  L = Σ_l w_l E_l, w_l = 1 up to the top layer; VGG-19 with average pooling; L-BFGS from white noise. Reference code
  `github.com/leongatys/DeepTextures` (Caffe); no PyTorch code from the lab.
- Freeman and Simoncelli 2011 pooling windows (online methods): separable in polar angle and log eccentricity, raised
  cosine profile, t = 1/2. Implementation `github.com/plenoptic-org/fenestration` (not on PyPI; Gaussian windows by
  default, `"cosine"` for the paper's), usable as a plenoptic model.

### 2. The frame and the scales (2026-12-03)

*Asked:* why not 4 scales on the twin's frame; *"You can't use resampling to achieve that?"*; *"The constraint is in
the dimensions in the twin? If so, can we do a three scale version?"*

*Done.* The seven pictures (`compositions/artifacts/instantaneous.npz`, `stimuli`, 36 × 64, mean removed) through
plenoptic's pyramid as its Portilla–Simoncelli model builds it (`po.process.SteerablePyramidFreq`, order 3, complex),
each band's share of the summed energy; upsampling by zero-padding the spectrum (nothing added above the frame's own
Nyquist) and by bicubic interpolation, which agreed to 0.001. Then `PortillaSimoncelli` built at each size.

```
native 36 x 64,   2 scales    1.2%   7.5%                    lowpass 91.1%
x2 to 72 x 128,   3 scales    0.1%   1.2%   7.5%             lowpass 91.2%
x4 to 144 x 256,  4 scales    0.0%   0.1%   1.2%   7.5%      lowpass 91.2%
```

(each row finest scale to coarsest; the highpass residual 0.3% native, 0.0% resampled)

*Seen.*
- The constraint is the frame's 36 rows: they halve to 18 and 9, and 9 does not halve. plenoptic refuses 4 and 3
  scales at 36 × 64 and takes 2 (348 statistics).
- Resampling moves every band together: the scales it adds sit above the frame's finest detail and are nearly empty,
  and the lowpass cutoff stays put. On the ×4 frame the published model runs unchanged (4 scales, width 7) and all 710
  statistics are finite, measuring the same detail as 2 scales native.
- A third scale with content is coarser, below the cutoff that holds 91% of the energy, and needs rows divisible by 8.
  Padded to 40 × 64 (2 grey rows top and bottom): 3 scales with correlation width 5 (337 statistics; width 7 refused);
  the new scale holds about 11%. Cropped to 32 × 64: 3 scales only with width 3 (209 statistics).

*Leads to* the choice asked in *Where it stands*.

### 3. A first look: texture metamers of the seven pictures, both ways (2026-12-03)

*Asked:* *"What's stopping you from generating some as a test and showing me pictures. What do we expect to see in a
texture metamer"*; then *"Let's see what we get. I want to find hallucinations in this"*. Also checked on GitHub:
plenoptic 2.1.1 and 2.1.2 change neither the Portilla–Simoncelli model nor metamer synthesis (multi-channel pyramid
reconstruction, penalty bookkeeping under L-BFGS, pyrtools compatibility, documentation), so 2.1.0 makes the same
metamers.

*Expected, from the published work, before the run:* of a texture, *"a natural image that belongs to the same texture
class as the target, which is not identical to the original image"*; of a non-texture, the object is lost (*"there is
no recognizable face or clothes in the synthesized metamer"*, of a portrait), and *"it is difficult to predict what a
Portilla-Simoncelli metamer will look like for a non-texture target image"*, so the loss must be low before reading
anything into one (plenoptic, `ps_limitations`). The same page lists cropping, padding and upsampling as the remedies
for the size rule.

*Done* (scratch, to move into `src/analyses/` when a version is chosen: `texture_test.py`, `texture_figures.py`; 2,372
s on this machine's CPU, 4 threads). The docs' recipe unchanged (`portilla_simoncelli_loss_factory`, L-BFGS max_iter
10, max_eval 10, history 100, strong Wolfe, lr 1, 100 iterations), one seed a picture. Pixels mapped from the twin's
clip range (−1.819, 2.222) to [0, 1] so plenoptic's noise start and range penalty hold, and back after.
1. The check, plenoptic's reptile skin at 256 × 256 with the published settings: loss 0.0054; by eye the same scales,
   their size and contrast, rearranged. Our install makes the published texture metamer.
2. The seven pictures, (a) the published model on the frame resampled ×4 by its spectrum, brought back by cropping the
   spectrum; (b) 3 scales, padded to 40 rows with the screen's grey, width 5, cropped back. Losses:

```
                 mountain  lemur's eye  moon   striped beetle  white dog  clock  sunglasses
x4, published    0.057     0.038        0.065  0.026           0.043      0.041  0.032
40 rows          0.020     0.062        0.085  0.024           0.049      0.021  0.014
```

   (the reptile check 0.0054). Every picture's loss is 3 to 16 times the check's.

*Seen* (`scratchpad/texture_test/pictures-texture-metamers.png`). The objects are gone in both versions, as published
for non-textures; each picture's range of grey and its dominant orientations remain (the mountain's horizontal bands,
the clock's diagonals). Two marks of the instrument, not of the pictures: the padded version carries the padding's
horizontal edges into some metamers (a dark band along the moon's top); the ×4 version shows a grid of straight lines
in the moon. The ×4 round trip (up and back by the spectrum) is not exact: 0.023 of the range at most; the upsampled
targets ring past [0, 1] (−0.06 to 1.14), which plenoptic warns about.

*Not yet:* convergence (the losses are above the check's; more iterations or seeds would say whether they fall);
anything about neural activity.

*His reading:* *"Woah those are awesome!!"*; *"These are very very cool"*.

### 4. Texture metamers of every trial's instantaneous metamer (2026-12-03, running)

*Asked:* his choice of my proposal, texture metamers of the 139 trials' instantaneous metamers (70 before DOI, 69
after), the pictures' own metamers as the reference, before and after compared as two populations of texture
statistics, never trial against trial; the published model on the frame resampled ×4.

*Built* (`src/analyses/textures/metamers.py`): plenoptic's recipe unchanged, float32, one seed an image from its label;
each image's 710 statistics and its texture metamer's, the loss; resumable. The distance between two images' texture
statistics is the synthesis' own loss. The reference (`metamers references`): each picture's metamer by the trials'
recipe (Cobos's, the metamer pipeline's blur and fast path) aimed at the twin's activity for the picture, after checking
that the twin gives back the stored metamers' and pictures' activity. The spectrum round trip ×4 and back moves a pixel
by at most 0.012 of the clip range.

*Where it stops:* the figures, before and after as two unaligned rows per picture, each ordered by its distance from
the reference (until the reference exists, from the picture's own texture statistics); then the statistic comparing
the two populations, proposed after he has seen them.

*Written before the result.* What would make the trials' texture metamers worth reading: (1) the check remade (the
reptile skin's loss near 0.005); (2) the trials' losses no higher than the pictures' (the synthesis reaches them as
well); (3) the trials' textures differ from the reference's by more than the reference's own synthesis loss, or they
say nothing beyond what the recipe puts in.

### 5. The mountain's trials: the second condition fails, and why (2026-12-03)

*Done:* the run of entry 4, picture by picture; the mountain's 20 trials finished first. Figure:
`src/analyses/textures/artifacts/figures/textures-mountain.png`. The losses (`scratchpad/texture_losses.py` split each
into plenoptic's two parts, the statistics loss from the stored statistics with the same loss factory, and 0.1 × the
range penalty, `metamer.py` line 533):

```
the check, reptile skin:     0.0063              condition (1) holds
the mountain picture:        0.038
mountain, before DOI:        5.11 3.86 0.64 0.07 0.06 0.03 0.41 0.62 0.06 0.16
mountain, after DOI:         0.07 1.18 0.79 0.04 2.22 0.21 0.54 0.24 0.07 0.02
```

Condition (2) fails: 8 of the 20 are above 0.4, up to 130 times the picture's. Their loss is in the statistics, not
the penalty, and in the marginals: kurtosis and skew of the coarse-scale reconstructions and the pixel moments carry
most of it.

*Why, measured on the 20:* the trials' instantaneous metamers sit at the clip range's ends far more than the picture
(5 to 16% of pixels at a bound, against 2.9%) and carry fine detail; upsampling by the spectrum overshoots, so the
target leaves the display range (before DOI trial 0: −1.68 to 2.17 on the range scaled 0 to 1). plenoptic holds the
metamer to 0 to 1, so no metamer in range can match such a target. The overshoot beyond the range orders the losses:
above about 0.35 every synthesis fails, below about 0.3 every one converges.

*A wrong turn, then the cause.* I first blamed the upsampling and tested the plenoptic docs' resize,
`torch.nn.functional.interpolate`, bilinear, which cannot leave its input's range (`scratchpad/upsample_test.py`). The
targets still reached −1.53 to 2.06, and the losses stayed high (4.17, 3.54, 1.62 against 5.11, 3.86, 2.22). So the
images themselves were out of range: **the trials' instantaneous metamers are not clipped.** Cobos's recipe bounds the
image's norm (`ChangeNormConditional(25)`), not its pixels (`src/pipelines/synthesis-recipe.md`, note 4: the paper does
not clip in the loop), and the 139 reach −8.20 to 7.62 against the scan's clip range −1.82 to 2.22 (5.8% of pixels
below it, 1.9% above). My "pixels at a clip bound" counted only pixels near a bound, never beyond it. Bilinear also
takes energy from the finest kept scale (lowpass 95.9% against the spectrum's 91.2%), so the spectrum stays.

*The choice this leaves*, under test on the worst three, one that converged and the picture
(`scratchpad/range_test.py`): one affine map for every image from the range of all of them, so the texture model sees
what the twin was shown; or each image clipped to the scan's range first, what a screen could show. The run was
stopped at the lemur's trials, since both ways remake every image.

*The twin, checked at his question* (*"Can we confirm that they are made using the pre-DOI twin?"*): yes.
`instantaneous.json` records `33977-suite2p-pre/B/pre-post`, the pre twin of the pair on the 931 pre-post cells;
the after-DOI trials come from `33977-suite2p-pst` and pass through the same pre twin. The texture metamers use no twin.

*His reading and his next asks:* *"This is very cool"*. Then: *"Can we try to group them more? Can we get summary
statistics so we have numbers to compare pre-DOI and post-DOI that are computed on the population (check the
literature for what people do with such things while thinking about hallucination)?"* And, asked what grouping:
*"I want to see the population metamet separately, for pre-DOI and then maybe a 3x3 grid of 9 of the emtamers (throw
one away) and then do that same thin on the right for post? So I can see the patterns by eye. Make it so that the
images are clustered close so I can easily see. And then come up with some sort of population statuistics that you can
run over each of these, but also run over all 6 examples"*.

*The published population texture:* Portilla and Simoncelli 2000, figure 20, the mixture of two textures: the target
statistics are computed on one image pasted together from both (plenoptic's `ps_extensions`, *Texture Mixtures*,
which since 1.4 does as the paper did instead of averaging the two representations). For a population, the image is
the trials' images pasted into one grid, and the population texture metamer is synthesized at the grid's size.

### 6. Population statistics: the reading (2026-12-03)

*Asked:* *"some sort of population statuistics that you can run over each of these, but also run over all 6
examples"*, and *"check the literature for what people do with such things while thinking about hallucination"*.

*Found by search, each read at its address:*

- **Nothing published computes texture or Portilla–Simoncelli statistics on hallucinated or psychedelic images**, and
  nothing applies a two-sample distance to Portilla–Simoncelli statistics.
- **Hallucination work measures images rarely.**
  - Bressloff et al. 2002 define a planform by its period (critical wavenumber), contoured or not, and its lattice; a
    model, with no drug comparison (smf.emath.fr, *What geometric visual hallucinations tell us*).
  - Billock and Tsou 2012, Pearson et al. 2016 (eLife 17072) and Suzuki et al. 2017 compute nothing on images:
    report categories, psychophysics, questionnaires.
  - Per-image numbers compared between conditions: box-counting fractal dimension (Chatterjee 2019, Bridges, one
    artist's self-portraits on LSD; abstract only) and, with pixel standard deviation as contrast, Brilman 2024, a
    master's thesis on psilocybin pareidolia (fse.studenttheses.ub.rug.nl/34473), the design closest to ours.
- **Portilla–Simoncelli statistics as a set.**
  - Freeman et al. 2013 (cns.nyu.edu/pub/eero/freeman13-aol.pdf): the signed square root of correlations, each
    statistic z-scored across images, PCA within 7 groups.
  - Ziemba et al. 2016 (cns.nyu.edu/pub/lcv/ziemba15-earlyReprint.pdf): a nested ANOVA, across family against across
    samples within family, and the variance ratio between them (geometric mean 0.4 in V1, 0.63 in V2), on responses.
    Our data have that nesting: 7 pictures, about 10 trials each.
  - Okazawa et al. 2015: a discriminant subspace over 8 classes and 4,400 images; ours has 139 images against 710
    statistics.
- **Two-sample distances.**
  - Energy distance (Székely and Rizzo 2013), with a permutation test, and its K-sample form DISCO.
  - MMD (Gretton et al. 2012, tested at N = 25 in thousands of dimensions) and its unbiased KID form (Bińkowski et
    al. 2018).
  - FID is biased at small N (Bińkowski 2018; Chong and Forsyth 2020, at least 5,000 points), and with 70 images in
    710 statistics each covariance has rank at most 69: it does not fit.
  - In high dimension with few samples these tests mostly detect differences of means and variances (Zhu and Shao,
    arXiv 1902.07279; Ramdas et al., arXiv 1406.2083).

### 7. How texture metamers are characterized: the reading (2026-12-04)

*Asked:* *"But what sorts of ways to people use to characterize texture metamers in the first place? We can invent our
own. Measures of spatial frequency etc... but best to use things from the literature"*. And of the finding that none
is published on hallucinated images: *"of course they haven't. Welcome to this research."*

*Found, each read at its address:*

- **By the model's own statistic groups**, each shown by deleting it and watching the synthesis fail (Portilla and
  Simoncelli 2000, replicated in plenoptic's `ps_understand_stats`): marginals carry the histogram; autocorrelations,
  periodic structure and long lines; magnitude correlations, contrast organized into edges; cross-scale phase, shading
  and relief. Balas 2005 scored such "lesioned" syntheses by an oddity task.
- **Spectral against higher-order** (Freeman et al. 2013; Movshon and Simoncelli 2015, cns.nyu.edu/pub/lcv/
  movshon15a-corrected.pdf): spectral statistics are the average energy in each band (4 orientations, 4 scales), kept
  by spectrally matched noise (the phase randomized); higher-order statistics are the rest, and make a texture natural.
  In plenoptic, the band energies are the magnitude means.
- **In mouse** (Bolaños et al. 2024, Nature Communications, s41467-024-45919-3): Portilla–Simoncelli statistics
  z-scored, PCA within each group, then 2-D; a set's radius r = (σx + σy)/2; **the distance between two sets
  ‖μA − μB‖ / mean(rA, rB)**. The one published two-set statistic on these statistics. Their scrambles keep mean
  luminance, RMS contrast, average spatial frequency and orientation content.
- **Spatial frequency and orientation of images** (aesthetics and natural-image work, not metamer work): the slope of
  the radially averaged amplitude spectrum on log-log axes (Field 1987, about −1; three published fits disagree, r 0.67
  to 0.88, Redies et al. 2024, arXiv 2408.10616; Mather's, which trims the lowest and highest frequency quartiles, fits
  our 18 by 32 cycles per image); gradient anisotropy and edge-orientation entropy (same toolbox).
- **Classical texture features**: Tamura 1978 (coarseness, contrast σ/kurtosis^¼, directionality, regularity,
  roughness), used on texture metamers once, rewritten on a steerable pyramid (Brown et al. 2021, arXiv 2107.11505: no
  main effect on detecting a metamer); Haralick's co-occurrence features, not found in metamer or V1 work.
- **Local image statistics with a perceptual link** (Hermundstad et al. 2014, eLife 03722; Teşileanu et al. 2020,
  eLife 54347): 10 coordinates from 2 × 2 windows of a whitened image binarized at its median; the spread of each
  across natural patches predicts human sensitivity, and rats rank them the same way (Caramellino et al. 2021). Needs
  32-pixel patches after block-averaging by 2, which our 36 × 64 frame does not hold.
- **What a metamer kept or lost** is scored as a distance to its original: in the model's own statistics or in a CNN's
  (Wallis et al. 2019, VGG conv5 error; Gatys 2015; Ustyuzhaninov 2016).
- **Mouse texture stimuli** are also described by global contrast (σ/mean), edge density and difference-of-Gaussians
  entropy (Yu et al. 2022, bioRxiv 2021.12.05.471337).

### 8. Population statistics: the plan, written before running (2026-12-04)

*Asked:* *"I'm going to let you explore, and let you look for significance. Don't do a battery. Choose published
versions and choose thoughtfully based on the domain. We might expect that hallucination would produce more elaborate
or repreodicble or ... (what might we find??)... textures and you can detect that with established measures or
variants. Download and install code. Best to use code associated with the package we use to compute them"*.

*The measure: Bolaños et al. 2024's set geometry*, the one published two-set statistic on Portilla–Simoncelli
statistics, from mouse texture work (Methods, read verbatim by search). Their repository
(github.com/CBS-NCB/mouseTextures) holds only figure data, no code; plenoptic and textureSynth ship nothing that
compares sets. So the statistics are plenoptic's (the package we synthesize with) and the geometry is rebuilt from
their text:

- **Groups.** Theirs: marginal (pixel skewness and kurtosis, 2, not reduced), spectral, linear cross-correlation,
  energy cross-correlation; pixel mean, standard deviation, minimum and maximum dropped. plenoptic's statistics into
  them (ours): spectral = `magnitude_std` (the energy of each of the 16 bands), `std_reconstructed`,
  `var_highpass_residual`; linear = `auto_correlation_reconstructed`, `cross_scale_correlation_real`; energy =
  `auto_correlation_magnitude`, `cross_orientation_correlation_magnitude`, `cross_scale_correlation_magnitude`. The
  coarse-scale skew and kurtosis (`skew_reconstructed`, `kurtosis_reconstructed`) are marginals in Portilla and
  Simoncelli but not in their 2: left out, as theirs.
- **Space.** Each statistic z-scored across the 139 trials, both recordings together; PCA within each group, at most 8
  components and at least 70% of the variance; z-scored again; the first two components.
- **Radius** of a set r = (σx + σy)/2; **distance** between two sets ‖μA − μB‖ / ((rA + rB)/2).
- **Images:** the 139 trials' instantaneous metamers, unclipped, one affine map for all (what the twin was shown), the
  published model on the frame resampled ×4. No synthesis: a texture metamer is made to match these statistics.

*Significance (ours: their bootstrap is not described):* permutation, the recording labels shuffled within each
picture, 10,000 times; the PCA space does not depend on the labels, so it is fit once. Šidák across the four groups.

*The parts, in order:*

0. **The instrument.** Before DOI, do the trials' textures carry their picture? The mean distance between the seven
   pictures' sets, against the picture labels shuffled within the recording. If not, nothing after it can be read as
   a texture of the picture.
1. **Where the textures moved.** Before against after, the distance for each picture and group, and its mean over
   the pictures. A move in the energy or linear groups with none in the spectral group is more elaborate structure,
   not only a change of contrast or spatial frequency.
2. **More reproducible.** Each set's radius, after against before: the mean over pictures of log(r after / r before).
3. **Less tied to the picture, or one texture for all.** The mean distance between pictures' sets, after against
   before.

*What would mean hallucination-like texture,* stated before the result: after DOI, smaller radii (part 2) and
pictures closer together (part 3), with the move in a higher-order group (part 1). Part 1 alone is a change, not yet
a kind.

*Where it stops:* the four parts, one figure, shown to him. Minutes on this machine.

### 9. Population statistics: the first run (2026-12-04)

*Done:* `python -m analyses.textures.populations` (`src/analyses/textures/populations.py`, the plan of entry 8 as
written), 139 trials (about 10 a picture and recording), 10,000 permutations, 292 s;
`src/analyses/textures/artifacts/populations.json`. Group sizes in plenoptic's statistics: marginal 2, spectral 22
(4 components, 77%), linear 216 (8, 68%), energy 456 (8, 63%). Permutation p, uncorrected (Šidák over the four groups
in the json):

```
part                              marginal         spectral          linear            energy
0 between pictures, before        1.28  p 0.0001   1.07  p 0.0010    2.08  p 0.0001    1.04  p 0.0012
1 moved, mean over pictures       0.81  p 0.053    1.20  p 0.0001    0.97  p 0.0052    0.55  p 0.58
2 log r after / before            +0.37 p 0.055    −0.31 p 0.0083    −0.03 p 0.80      +0.02 p 0.80
3 log between, after / before     −0.67 p 0.20     −0.12 p 0.64      −0.15 p 0.44      −0.39 p 0.13
```

- **0, the instrument, holds:** before DOI the trials' textures carry their picture in every group.
- **1:** the spectral group moved, in 5 of 7 pictures alone (p < 0.05: mountain, lemur's eye, striped beetle, white
  dog, clock; not the moon or the sunglasses). The linear group moved, mostly the striped beetle (2.69) and the white
  dog (1.20). The energy group did not move.
- **2:** the spectral sets are tighter after DOI in all 7 pictures (radius × 0.73). No other group changes.
- **3:** no group's pictures come closer after DOI.

*Against what was written before:* tighter only in the spectral group, pictures not closer, and the move in the
spectral group first. Not the hallucination-like pattern as stated; a change, and in the spectral group a more
reproducible one.

*The instrument again, before reading the spectral group:* after DOI the trials' metamers have less contrast for every
picture (pixel standard deviation, median 0.99 before, 0.88 after; mountain 1.15 to 1.01, lemur's eye 0.93 to 0.79,
white dog 1.07 to 0.89), and their mean is nearer the middle for every picture. Contrast scales every band's energy
together. Bolaños's stimuli had equal mean and standard deviation by design, so the published version equalizes them;
that version (`... populations equalized`) leaves every group but the spectral one unchanged, and says whether the
spectral move is more than contrast.

### 10. A bug in plenoptic 2.1.0, the corrected run, and the range test (2026-12-04)

*The bug.* Equalizing each image's contrast changed the linear group, which should be invariant to it. One image's
statistics alone were invariant to its scale and offset (largest change 3.6e-8 at float64), but **in a batch of 8 its
statistics from the lowpass reconstructions changed with the other images** (standard deviation, skew, kurtosis and
autocorrelation of the reconstructions; up to 0.23 in an autocorrelation). plenoptic 2.1.2's pyramid reconstruction
differs from ours in one line, `fft.fftshift(lodft)` against `fft.fftshift(lodft, dim=(-2, -1))`: 2.1.0 shifts over the
batch too, so a batch's images mix. With one image the extra shift is over a dimension of size 1, so it is right.
Unaffected: every texture metamer (one image a synthesis) and `analyses/spontaneous/analysis/texture.py` (one image a
call, and a cross-scale statistic). `populations.py` now computes one image at a time. Entry 9's spectral and linear
rows were wrong; its marginal and energy rows stand.

*The corrected run* (both versions, 10,000 permutations; `artifacts/populations.json`, `populations-equalized.json`).
The marginal, linear and energy groups are now identical in the two versions, as they must be; only the spectral group
differs. Permutation p, uncorrected:

```
part                              marginal        spectral, raw    spectral, equalized   linear           energy
0 between pictures, before        1.28 p 0.0001   1.23 p 0.0001    1.98 p 0.0001         3.25 p 0.0001    1.04 p 0.0012
1 moved, mean over pictures       0.81 p 0.053    1.09 p 0.0004    0.86 p 0.020          0.84 p 0.036     0.55 p 0.58
2 log r after / before            +0.37 p 0.055   −0.29 p 0.031    +0.06 p 0.71          +0.16 p 0.31     +0.02 p 0.80
3 log between, after / before     −0.67 p 0.20    +0.12 p 0.58     −0.49 p 0.025         −0.57 p 0.0049   −0.39 p 0.13
```

- **After DOI the pictures' trial textures sit closer together in the linear cross-correlation statistics**: the mean
  distance between the seven pictures' sets falls from 3.25 to 1.84 (× 0.57), p 0.0049, Šidák over the four groups
  0.019 (over the twelve tests of parts 1 to 3, 0.057). The mountain stays apart; the other six gather. The spectral
  shape (equalized) leans the same way (× 0.61, p 0.025, Šidák 0.096); so do the marginal and energy groups, not
  significantly. Figure: `src/analyses/textures/artifacts/figures/population-linear-cross-correlation.png`.
- **Where the trials moved:** the linear group (p 0.036; mostly the striped beetle, 1.85, p 0.002, and the white dog,
  1.34, p 0.03), and the spectral group, which is mostly contrast (1.09 raw, 0.86 equalized).
- **Not more reproducible:** no group's sets are tighter after DOI once contrast is equalized. The raw spectral sets
  are tighter (× 0.75, p 0.031): the trials' contrast is more alike after DOI, not their texture.
- **The energy group** (magnitude correlations: contrast organized into edges and contours) did not move: null.

*Against what was written before (entry 8):* pictures closer, yes, in the linear group (autocorrelations of the
lowpass images, which carry periodic structure and long lines, and cross-scale phase, which carries shading and
relief); smaller radii, no; the move in a higher-order group, yes but weakly. The trials' textures become less tied to
their picture without becoming more alike among themselves. Not yet read: which way the six gathered, toward what
texture. A candidate to test, not assumed: the texture of activity without a picture (after DOI, image-driven activity
falls toward spontaneous, by the session maps).

*The range test* (`scratchpad/range_test.py`, the worst three mountain trials, one that had converged, the picture;
spectral ×4, the run's seeds). Both ways converge every one:

```
                      one map for all images (−8.59 to 7.90)   clipped to the screen first
mountain picture      0.068                                    0.0385   (run 0.038)
before DOI trial 0    0.043                                    0.043    (run 5.11)
before DOI trial 1    0.048                                    0.044    (run 3.86)
after DOI trial 4     0.074                                    0.041    (run 2.22)
before DOI trial 5    0.046                                    0.032    (run 0.032)
```

One map for all squeezes each picture into a quarter of the range (the mountain 0.41 to 0.67), and its losses run
higher. A third way keeps what the twin was shown and the full range: each image mapped by its own range and mapped
back after, under which every statistic but the spectral ones is unchanged, and the spectral ones are matched anyway.

### 11. The map chosen, and his layout running (2026-12-04)

*Asked which map:* *"I don't know. You were handling this one."* So mine, by the tests of entry 10: **each image by
its own range**, mapped back after (`metamers.into_unit`). Nothing is clipped, every image has the full range, and
the map changes no statistic but contrast, which the synthesis matches anyway. The run of every image's texture
metamer starts again under it (`python -m analyses.textures.metamers`; the clip-range run's 28 images are superseded).

*His layout* (entry 5): `python -m analyses.textures.metamers mixtures`. For each picture and recording, the trials in
repeat order, one left out by a draw seeded by the picture and recording when there are ten, the nine targets (×4)
pasted into a 3 × 3 grid, 432 × 768, and Portilla and Simoncelli's mixture synthesized at that size, the recipe
unchanged (the four scales hold: 27 × 48 at the coarsest). The figure (`python -m analyses.textures.figures
mixtures`): before at the left and after at the right, each the grid of instantaneous metamers beside its population
texture metamer, on the screen's range. Fourteen syntheses, nine times the pixels of one.
