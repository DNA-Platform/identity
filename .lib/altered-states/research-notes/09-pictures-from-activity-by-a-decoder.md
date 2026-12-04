# Pictures from activity by a decoder, and what it reads in spontaneous activity

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-04: *"IF you can find SOME combindation rule that gives something like a metamer for the image evoked -
anything recognizable at all, that would be amazing"*. Then, of the first pictures: *"Great!! Describe that algorhtim.
Use the six images that we have been using canonically, and you can check for other great examples but examples have
to be checked by eye not by correlation. You SEE the similarity. And then show some examples of the DOI ones and what
you can reconstruct and compute sum summary statistics of what one might look for if trying to find something like the
textures of a hallucination"*; *"You have to show lots of examples for spontaneous but pre- and post- by eye and to see
if you can make out any patterns. And then use statistical tools"*; *"Remember optimized code that runs on the box if
long running"*.

**My reading (mine until he says).** A rule that turns one sample of the 548 neurons' activity into a picture of the
screen, judged on held-out images; the seven reference images and other examples chosen by eye; the same rule on
pre-DOI and post-DOI spontaneous activity, many samples of each, looked at; then statistics of the pictures that a
hallucination's texture would move. **The instrument is a linear decoder fitted to data, not the twin** (the lesson of
[Solutions 1](../solutions/01-the-decoder-that-replaced-the-twin.md)); the twin's own way from activity to a picture
is the metamer.

## Where it stands

*(edited, never appended; last edited 2026-12-04)*

- **Code:** [`src/analyses/naive-bayes/reconstruction.py`](../../../src/analyses/naive-bayes/reconstruction.py), every
  figure in its `artifacts/33977-suite2p/`. One fit takes 10 s on a CPU (one eigendecomposition for all 25 penalties;
  it was 70 s and gave the same numbers).
- **The MEI decoder gives recognizable pictures of image-evoked activity:** the coarse layout of light and dark, not
  objects. 32 of 100 held-out test images identified (chance 1), median r 0.56 (entry 1). Of the seven reference
  images, mountain, moon, white dog and clock read by eye; lemur's eye and sunglasses in part; the striped beetle not
  (entry 2).
- **Spontaneous activity, before and after DOI, gives cloudy pictures with no geometric or periodic pattern** by my eye
  and by two blind viewers, who could not tell either recording from Gaussian samples of its own mean and covariance
  (entry 3).
- **Statistics:** pre-DOI and post-DOI differ in amount (median root mean square 13.0 against 14.8 grey levels), not in
  spatial scale or spectral concentration; every group matches its rotation surrogate, image-evoked included, so these
  statistics through this decoder cannot see anything beyond the covariance (entry 4).
- **Published names** (entry 5): the decoder is Garasto, Bharath and Schultz 2018's linear reconstruction of mouse V1
  exactly; the MEI decoder has Miyawaki et al. 2008's form with the MEIs as the bases (ours); the weighted MEIs have a
  population vector's form (ours in detail). A hallucination's published signature is a periodic pattern at one
  characteristic wavelength; no one has computed spectra of hallucination images.
- **Five probes, a null** (entry 6): through this decoder DOI is a level and a variance on spontaneous pictures, both
  mostly the session map's (on the pre-DOI map the mean picture moves 2.9 grey levels, the variance ×1.10, against
  21.5 and ×1.31 on its own map); the variance rises alike along every picture pattern; no events (every pattern's
  amplitude Gaussian across samples), no change in persistence, no more like any shown image than the surrogates, no
  periodic pictures among the most concentrated. The wall: a linear decoder's pictures carry the mean and covariance
  of the activity, and those are where the session map acts.
- **Not done:** Portilla and Simoncelli's statistics of these pictures (the box is offline since 2026-12-02 19:45 UTC).

## Entries

### 1. Three combination rules (2026-12-04)

*Done.* Fitted on the 4,873 training trials of the pre-DOI image recording (screens.npz `trials`, each neuron in
standard units over them), a setting chosen on the 100 validation images, judged on the 100 test images (about 10
repeats each). The MEIs: exciting.npz, each less its own median pixel (its departure).

- weighted MEIs: picture = mean image + s Σᵢ zᵢ (MEIᵢ − its median), one scale s by least squares;
- decoder: ridge regression from the 548 standardized neurons to the 2,304 pixels, penalty by the validation images'
  mean r among 25 from 10^0 to 10^6 (chosen 10^3.75; the MEI decoder's 10^3.5);
- MEI decoder: the same with the targets projected onto the span of the 548 departures first, so every picture is a
  sum of MEI departures, picture = mean image + Σⱼ cⱼ(z) (MEIⱼ − its median), with c = A z learned. The weighted MEIs
  are the special case A = s I: each neuron weights only its own MEI.

*Seen* (repeat means): identified 16, 29 and 32 of 100; median r 0.36, 0.55 and 0.56; r with the other 99 images about
0. Single samples: median r 0.28, 0.44 and 0.44. `reconstruction.json`, `reconstruction.png`.

*What it shows:* the MEIs are enough building blocks (the MEI decoder equals the unrestricted one); the weighted MEIs
lack the mixing, and paint only where the receptive fields are.

### 2. The reference images, and examples by eye (2026-12-04)

*Done.* `reconstruction.py reference` draws the seven in his order; `sheets FOLDER` draws all 100 test images beside
their three pictures (scratch, for looking). I looked at all 100.

*Seen,* `reconstruction-reference.png`: mountain (r 0.94, rank 1 of 100) sky over dark ground; moon (0.75, 10) light
left, dark edge; white dog (0.65, 28) bright body in the middle; clock (0.70, 18) the bright face right of centre;
sunglasses (0.50, 65) the dark lens and the light chin; lemur's eye (0.38, 88) the lit head only; striped beetle (0.39,
83) nothing. `reconstruction-examples.png`, chosen by eye: a lit face in the dark (rank 7), a camera (11), a person in a
black balaclava against a light wall (15), a lighthouse (22), a dark dog lying on a light floor (29), a black bird (46),
two ducks (55), a lit camera screen in the dark (58). Recognizable pictures run down to rank 58 of 100: the eye and the
correlation do not rank alike.

### 3. Spontaneous activity, by eye, and two blind viewers (2026-12-04)

*Done.* `reconstruction.py spontaneous`: the MEI decoder on every sample of windows_pre and windows_pst (each on its own
map, the canonical processing), 60 of each drawn every 40th in recording order on one grey scale (black 42, white 190,
the image-evoked pictures' 1st and 99th percentiles): `spontaneous-pre.png`, `spontaneous-post.png`; 30 single
image-evoked test samples under their images, `spontaneous-evoked.png`; random activity (standard normal, each neuron
independent) through the same decoder, `spontaneous-random.png`.

*Seen, by me:* both recordings give cloudy pictures with fine mottle, a dark band along the top over a lighter middle;
post-DOI darker and of more contrast; single image-evoked samples smoother, with a coarse layout. No stripes, lattices,
checkerboards, spirals or rings.

*Blind:* `reconstruction.py blind FOLDER KEY`, five sets lettered at random: pre-DOI, post-DOI, each one's rotation
surrogate (mean + Q (X − mean), Q random orthogonal over samples: the same mean and covariance, each sample Gaussian;
The Altered Cortex, chapter 7), and random activity. Two viewers, each alone, grouped {post-DOI, its surrogate},
{pre-DOI, its surrogate}, {random}, at medium to high confidence; neither saw geometric or periodic structure. So by eye
pre-DOI and post-DOI differ, and each is the same as Gaussian samples with its mean and covariance.

### 4. Statistics, against the surrogates (2026-12-04)

*Done.* On each picture's own part (the picture less its group's mean picture): root mean square (grey levels); spatial
scale and the entropy of the amplitude spectrum by the metameric moments' `describe.pattern` on the whole frame (the
amplitude normalized to sum 1, not the power, so not the published spectral entropy of entry 5); pixel kurtosis.
`spontaneous.json`, `spontaneous.npz`; `reconstruction.py statistics` draws `spontaneous-statistics.png` from them.

*Seen* (medians): root mean square pre 13.0, post 14.8, image-evoked 19.3, random 14.4; scale (log2 cycles across the
width) 1.26, 1.25, 1.02, 1.28; spectral entropy (bits) 9.32, 9.31, 8.97, 9.34; kurtosis 2.80, 2.83, 2.73, 2.81. Each
group against its surrogate: within 0.2 grey levels, 0.003 log2 cycles, 0.011 bits, 0.04 kurtosis. The group's mean
picture departs from the decoder's mean image by 17.1 (pre) and 19.8 (post) grey levels.

*What it rules out, and what not.* The image-evoked pictures, which hold their images, also match their surrogate: these
statistics of a linear decoder's pictures do not see structure beyond the covariance even where it is there, so they
cannot test for event-like texture (clause 3 of chapter 7). What they can say is second order: after DOI the pictures
carry more of the same picture, not a finer, coarser or more periodic one, and spontaneous pictures are finer and less
concentrated than image-evoked ones. The amount is read on each recording's own map; the gain between recordings is
Doug's.

### 5. The reading (2026-12-04)

*Read for this work by a research agent on my questions; what each read is marked; the extracted texts were in the
session's scratchpad.*

**The rules.**
- Garasto, Bharath and Schultz 2018, bioRxiv 10.1101/300392 (Methods, from the PDF): *"We use a multi-input,
  multi-output linear estimator to decode the stimulus from the neural responses"*, Ŝ = RK, responses *"normalised so
  that each column ... has 0 mean and unit variance"*, K̂ = (RᵀR + λI)⁻¹RᵀS, *"A 5-fold cross validation was used to
  find the optimal value of λ"*; 103 neurons, 31 × 31 images, median ρ 0.283. Our decoder is this, with λ by held-out
  validation images.
- Yoshida and Ohki 2020, Nat Commun 11:872 (Methods): Gabor features regressed on single-trial activity, F_j = H_j R +
  c_j, λ by Bayesian linear regression with EM; mouse V1 but not pixels.
- Stanley, Li and Dan 1999, J Neurosci 19:8036 (Methods): linear reverse filters minimizing mean-square error, cat LGN,
  no regularization.
- Miyawaki et al. 2008, Neuron 60:915 (Results, Discussion): *"we modeled a reconstruction image Î(x|r) by a linear
  combination of local image bases (elements) φm(x)"*, Î(x|r) = Σ_m λ_m C_m(r) φ_m(x); fixed rectangular bases, weights
  by sparse logistic regression. The MEI decoder has this form with the MEI departures as φ and C linear; no published
  decoder into a basis of MEIs or receptive fields was found.
- Georgopoulos, Schwartz and Kettner 1986, Science 233:1416 (abstract): the population vector; Wikipedia's page gives
  F = Σ_j m_j F_j / Σ_j m_j, F_j the preferred input. The weighted MEIs have this form with MEIs as preferred inputs;
  z-scores and one fitted scale in place of the normalization are ours.
- Thirion et al. 2006, NeuroImage 33:1104 (abstract only): inverse retinotopy, the formula not reached.
- Kay, Naselaris, Prenger and Gallant 2008, Nature 452:352: identification, the image whose prediction correlates most
  with the measurement; *"chance performance is just 0.8% (1/120)"*.

**What a hallucination looks like, published.**
- Bressloff et al. 2001, Phil Trans R Soc B 356:299 (abstract): form constants are *"combinations of plane waves, the
  wavelengths of which are integral multiples of the width of a human Hubel-Wiesel hypercolumn"*. The companion,
  Bressloff et al. 2002, Neural Comput 14:473 (full): planforms of *"rhombic, square, or hexagonal symmetry"*, square
  ones giving way to rolls; *"about 30 to 36 stripes ... corresponding to a wavelength of about 2.4 to 3.2 mm in human
  V1"*.
- Billock and Tsou 2012, Psychol Bull 138:744 (abstract and searched passages): *"a characteristic spatial scale
  (roughly 2 mm on cortex) for drug hallucinations, estimated by comparing the visual cortex's dimensions to the number
  of illusory periodic features"*: a count, not a spectrum.
- Rule, Stoffregen and Ermentrout 2011, PLoS Comput Biol (80%): the wavenumber from stability analysis, pattern type by
  eye. Pearson et al. 2016, eLife (full): flicker hallucinations' strength and speed, not geometry.
- So what one would look for: one characteristic spatial frequency (a peak in the spectrum) and few orientations (one
  for stripes, two for squares, three for hexagons). Spectral flatness (Wikipedia) and spectral entropy (MathWorks
  `pentropy`, the power spectrum as a distribution, Shannon entropy) measure that concentration; no study computed them
  on hallucination images.

### 6. Five probes for something DOI does to the pictures (2026-12-04)

*Asked:* *"You can use more intellgence to keep probing until you find something interesting"*; *"Create figures with
the stastics"*.

*Done.* `reconstruction.py probes` (2.5 min on his CPU with the box down, most of it a rotation of 5,965 samples it no
longer draws) and `probe-checks` (seconds), into `probes.json` and `probes.npz`; `probe-figures` draws them.

*Seen.*
1. Mean pictures (`probe-mean-pictures.png`): pre-DOI's mean luminance 124.2 grey levels (the screen was 127.5; the
   decoder never saw a grey screen, its mean image is 115.5); post-DOI's 102.7 on its own map, 21.5 darker than pre
   all over (root mean square 23.0); on the pre-DOI map 127.0, within 2.9 of pre (root mean square 5.0).
2. Variance after over before along the first 60 principal components of the pooled own parts
   (`probe-variance-by-pattern.png`): 1.11 to 1.42, median 1.28, against 1.31 for all; most bands cross the 1.31 line.
   On the pre-DOI map, all: 1.10. So the rise is spread over every pattern, as a gain is, and mostly the map.
3. Persistence (`probe-persistence.png`): r between pictures 0.5 s apart −0.12 (pre) and −0.15 (post), then 0.09 and
   0.08 at 1 s, falling to about 0.03 at 20 s, the same before and after; random activity 0. The anticorrelation of
   neighbours is in the activity itself (−0.18 and −0.22 over neurons), not made by the decoder; not chased.
4. The nearest of the 5,073 shown images (`probe-nearest-image.png`, `probe-nearest-examples.png`): median r 0.67
   (pre), 0.68 (post), 0.67 and 0.68 their surrogates, 0.66 random; single image-evoked test trials 0.72, the nearest
   the image shown in 24 of 992 (chance about 0.2). Pre-DOI's nearest images run to bright lower halves (one airplane
   over clouds three times in ten), post-DOI's to dark scenes with a lit middle: the mean pictures' layouts.
5. The 20 most concentrated own parts of each group (`probe-concentrated.png`): like the rest; no stripes, lattices or
   rings.
6. Events: across samples, the kurtosis of PC 1 to 20's amplitudes is within a Gaussian's 95% range at 2,423 samples
   (2.82 to 3.21) for both recordings and image-evoked, but PC 1 (the whole picture lighter or darker) before DOI 3.65,
   after 3.24, on the pre-DOI map 3.90.

*What it rules out, and what not.* Through this decoder nothing pattern-specific, event-like or image-like is added by
DOI to spontaneous activity; what changes is the level and the variance, which the session map largely sets, and the
gain between recordings is Doug's. It does not rule out structure the decoder cannot express (anything beyond the
activity's mean and covariance in its 548 directions); the twin's metamers of spontaneous activity are the instrument
for that.
