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

*(edited, never appended; last edited 2026-12-03)*

- **The method.** plenoptic 2.1.0 (current 2.1.2, which needs pyrtools 1.1.1 or later; we have 1.0.10).
  `po.models.PortillaSimoncelli` and `po.Metamer`, with the package's own recipe for this model: the loss
  `po.loss.portilla_simoncelli_loss_factory`, L-BFGS, 100 outer iterations. It reproduces Portilla and Simoncelli's
  figures 12 to 16 (the package's `ps_examples`), so remaking one of them on our install is the first check, as the MEI
  pipeline first remakes stored MEIs.
- **The frame.** The twin's frame, 36 × 64, takes 2 of the published 4 scales. Resampling makes 3 or 4 legal and adds
  no detail; a third scale with content needs 40 rows (padded) and a correlation width of 5 (entry 2).
- **Asked, not answered:** the published model unchanged on the frame resampled ×4, or a real third scale by padding to
  40 rows with the correlation width at 5. Also not set: texture metamers of which images (the seven pictures, the
  trials' instantaneous metamers, or both).
- **Not published, found by search:** a texture metamer of recorded activity, or one made through a model fitted to
  neurons (entry 1).
- **Running** (entry 4, 2026-12-03; his choices: *"Trials' texture metamers"*, and of the version, *"go on the
  published model"*): texture metamers of the 7 pictures and the 139 trials' instantaneous metamers, the published
  model on the frame resampled ×4, here on the CPU (`src/analyses/textures/`, [its cover](../../../src/analyses/textures/.cover.md)).
  The pictures' own metamers, the reference for what the recipe puts into a texture, wait for the box: it is offline
  (Tailscale: last seen 20 hours before), and the twin refuses to run without a GPU (his rule, 2026-09-26).
- **A first look** (entry 3): our install remakes plenoptic's reptile-skin texture metamer; texture metamers of the
  seven pictures both ways lose the objects, as published for non-textures, with losses 3 to 16 times the check's.
  Nothing about neural activity yet; his aim, *"I want to find hallucinations in this"*.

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
