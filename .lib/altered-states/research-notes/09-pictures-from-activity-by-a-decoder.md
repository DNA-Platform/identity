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

Doug, later the same day: *"You have lost what you were doing. The goal was to tie an image to our simple model. No
one cares if it is optimal"*; *"Is it even a Bayes model? It's even more simply than that, with an independence
assumption everywhere. We were trying to give David a very simple interpretation of that"*; *"But do you even know what
you are looking for? Write an essay and don't think the essay is optional. You have to specify what you are trying to
achieve before you can achieve it"*.

## What the picture is for (the essay, written before anything more is built)

**Where it comes from.** The LDA of the feature-spaces-lda deck is trained on pre-DOI spontaneous activity (the grey
screen, blank) against image-evoked activity, and reads post-DOI spontaneous activity, on its own map, as image. David
needs a simple interpretation of that result. The simple model is the same discriminant with every correlation between
neurons set to zero: each neuron alone votes blank or image, by how far its activity is from the midpoint of its two
means, weighted by how well it separates the two by itself, and the votes add,

    evidence (bits) = sum_i w_i (r_i - m_i) / ln 2,   w_i = (image mean_i - blank mean_i) / spread_i^2.

Bayes' rule is only its name: with every neuron independent and Gaussian with one spread, Bayes' rule is this sum and
nothing more. It places the samples where the LDA does (r = 0.90 over 10,811 samples; post-DOI spontaneous read as image
in 2,409 of 2,423). For David it is one sentence: each neuron decides alone, and the population's answer is the sum of
their decisions, each weighted by how well that neuron decides alone.

**What the picture is for.** The evidence is a sum over neurons, and each neuron has an image of its own, its MEI. So
the evidence can be drawn: each neuron's MEI weighted by its vote. That picture is what the model counts as image, in
the screen's terms, and it is what lets a reader look at a sample read as image and see why. The sentence it should let
us say to David: post-DOI spontaneous activity reads as image because its neurons vote as they do for this, and this
looks like that.

**What the picture must be.**
1. Independent everywhere, as the model is: a neuron's contribution is its own MEI times a number made only from its
   own activity and its own weight; no neuron's contribution depends on another's; nothing is fitted for the picture.
   (The decoders of entries 1 to 6 break this: every neuron weights every MEI. They are not the model.)
2. The model's own numbers: the votes, so that the picture is the evidence drawn, term by term.
3. Defined for every sample the model reads: image-evoked, pre-DOI and post-DOI spontaneous, the MEIs' own activity.
4. Checked where the answer is known: for image-evoked samples it should look like something of the image shown, by eye,
   on the seven reference images. It does not have to be the best picture; it has to mean something.

**What the model can show, by its arithmetic.** Each vote splits into two terms,

    w_i (r_i - m_i) = w_i (r_i - image mean_i) + w_i (image mean_i - blank mean_i) / 2.

The second is the same for every sample: summed, it is the evidence of the average image-evoked sample, and drawn, it is
one picture, the MEIs of the 453 neurons that fire more for images than for the blank, each weighted by how much more:
the model's picture of an image in general. The first is a sample's departure from the average image-evoked sample, and
only it can say which image. The model was built to tell blank from image, not one image from another, so its picture of
any image is mostly the shared one; that is the model, not a fault of the drawing. Seen so far (`by-neuron-reference.png`):
his rule as said, and the signed votes, give the same picture for all seven images (2 and 3 of 100 identified); the
departure term alone gives pictures that differ by image, recognizable only in parts (the white dog's bright middle, the
moon's dark edge; 23 of 100).

**What follows for the result.** For a post-DOI spontaneous sample read as image the picture separates two answers. Its
evidence may be the shared term: its neurons sit where they sit for an average image, all together, and its departure
from the average image draws little or nothing; it reads as image in general, with no particular content. Or its
departure draws something, as an image-evoked sample's does: particular neurons carry it, and their MEIs show what. The
two numbers are the departure's size against image-evoked samples' departures, and its picture. On its own map
post-DOI spontaneous activity sits at the level of image-evoked activity (the level effect, entry 6), which bears on the
first; that is a reason to measure it, not the answer.

**What I lost.** I replaced the model with decoders fitted to images, judged them by identification, and then probed
the decoder on spontaneous activity. None of that answers the question above, because none of it is the model.

**What I do not know, to ask.** Whether the picture he wants for a sample is its whole evidence (mostly the shared
picture) or its departure only, or both side by side; whether the neurons that predict blank (95 of 548) draw the grey
screen, as in his rule, or nothing, as in the split; whether for David the picture is the explanation or its check.

**The specification, if the answers are the simplest.** For every sample: the shared picture (once, the same for all),
and the sample's own picture, grey + sum over the image-predicting neurons of w_i (r_i - image mean_i) / ln 2 times the
neuron's MEI less its median pixel, with the two parts of its evidence in bits. Checked on the seven reference images
by eye; then drawn for post-DOI and pre-DOI spontaneous samples, and the size of their departures set against the
image-evoked samples'.

## Where it stands

*(edited, never appended; last edited 2026-12-04)*

- **The picture of our model, built to the essay** (entry 7, `naive_bayes.py both`): every sample's evidence is the
  shared +184 bits (the average image-evoked sample's) plus its own departure. Post-DOI spontaneous, on its own map:
  departure median −51 bits, its own picture about as large as an image-evoked sample's (root mean square 474 against
  563 bit × grey levels) and of the same kind by eye; pre-DOI spontaneous: −374 bits, its own picture the shared one
  turned over (1,407). So in the model post-DOI reads as image because its neurons sit, all together, where they sit for
  an average image, and draw about as much of their own as an image's sample does. On the pre-DOI map post-DOI's
  departure is −367 bits, as pre-DOI's. The check on the seven reference images is weak: each image's own picture
  differs, recognizable only in parts. **The blobs are the construction** (Doug: *"Blight clustery blobs"*): where an
  own picture has its marks follows the MEIs' footprint at r 0.95 (image-evoked, post-DOI) and 0.98 (random votes), and
  random votes draw the same blobs; so the picture shows how much, not what. **Shared and remainder** (entry 8): each
  own picture = a × the shared picture + a remainder. Pre-DOI's own pictures are 98% the shared picture (a −2.03 at
  the median; −2 for its mean is exact, the midpoint's arithmetic), and their remainder is the faintest of all (220);
  post-DOI on its own map a −0.33, remainder 354; image-evoked a 0, 400; random votes 296; post-DOI on the pre-DOI map
  a −2.09, remainder 257. Every remainder, recorded or random, is the same kind of blob on one colour axis.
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

### 7. The picture of our model: the shared part and each sample's own (2026-12-04)

*Asked:* the essay above; then, choosing between the whole evidence, its departure, or both: *"Both, side by side"*.

*Done.* `naive_bayes.py reference` (his rule as said, the signed votes, and the votes less the average image's, on
the seven: `by-neuron-reference.png`; 2, 3 and 23 of 100 identified); `naive_bayes.py both` (`by-neuron-split.json`,
`.npz`; `by-neuron-split-reference.png`, `-samples.png`, `-sizes.png`). The model fitted on all of pre-DOI spontaneous
against all image-evoked; pictures from the 453 image-predicting neurons, each adding its MEI less its median pixel
times its term, so a picture is in bit × grey levels about the grey screen; bits from all 548.

*Seen.* The shared part: +184 bits, its picture a dark centre with the MEIs' marks around it. The seven images' own
parts (repeat means): −81 to +50 bits, pictures fainter than the shared one on one scale and each different; on its own
scale, the white dog's bright middle, the moon's dark band, the clock's ring, the rest hard to read. Single samples at
the deciles of their departure: image-evoked −167 to +159 bits, faint varied pictures; pre-DOI −446 to −277, every one
the shared picture turned over (it reads blank because its neurons sit below the image level all together); post-DOI
−144 to +72, faint varied pictures like the image-evoked ones. Own picture's root mean square, medians: image-evoked
563, post-DOI 474, pre-DOI 1,407. Post-DOI on the pre-DOI map: departure median −367 bits, size 1,455, as pre-DOI.

*What it says, and does not.* In the model, on each recording's own map, post-DOI spontaneous reads as image because it
sits at the average image, all its neurons together, and its own departures are about as large as a single image-evoked
sample's. Whether those departures are content or the trial-to-trial variation every sample has is not told by size;
an image-evoked sample's own picture holds both too. The reading turns on the map, whose gain is Doug's.

*Then, Doug of the samples page:* *"You invented galaxies"*; *"Galaxy was a joke. Blight clustery blobs"*; and of the
sizes, *"How is this? I don't see that in your galaxies"*. `naive_bayes.py construction`: the MEIs' footprint (mean
|MEI part| over the 453 image-predicting neurons) sits in the middle of the screen; each group's own pictures' mean
|value| follows it at r 0.955 (image-evoked), 0.949 (post-DOI), 0.980 (random votes, each neuron independent with its
image-evoked departures' spread), and random votes draw the same clustery blobs (size 323 against 474 and 563, smaller
because independent votes cancel where the recorded ones move together). So the size is the blob's strength and
nothing of its form: pre-DOI's blob is strong because every neuron votes below the image level at once. The picture of
the model shows how much, never what; criterion 4 of the essay fails. I showed the pages without drawing the
construction with random input first, though chapter 7 of The Altered Cortex says the instrument goes in the null.

### 8. Shared and remainder, on one colour axis (2026-12-04)

*Asked:* *"Then you need to show contrast in your galaxies by being on the same color axis it sunds"*; then *"Or
decompose into shared and remainer"*. (The samples page was on one axis already; the check I drew for the
construction was not, a scale per tile.)

*Done.* `naive_bayes.py remainder` (`by-neuron-remainder.json`, `.npz`; `by-neuron-remainder-samples.png`,
`-sizes.png`). Each own picture o, less the grey screen, against the shared picture s:

```
o = a s + e,    a = <o, s> / <s, s>,    <e, s> = 0,    |o|^2 = a^2 |s|^2 + |e|^2
```

least squares on one regressor, so a is how much of the shared picture, in units of it, and the remainder e is what is
left. The samples drawn are the samples page's (deciles of each group's departure), every tile and the shared picture
on one colour axis (± 1,462 bit × grey levels); random votes are construction's.

*Seen.* Medians [5th, 95th percentile]:

| group | a | share of the squares along s | remainder, root mean square |
|---|---|---|---|
| pre-DOI image-evoked | −0.01 [−1.10, 1.10] | 0.40 | 400 |
| pre-DOI spontaneous | −2.03 [−2.48, −1.45] | 0.98 | 220 |
| post-DOI spontaneous | −0.33 [−0.93, 0.54] | 0.37 | 354 |
| post-DOI spontaneous on the pre-DOI map | −2.09 [−2.52, −1.20] | 0.97 | 257 |
| random votes | −0.01 [−0.33, 0.33] | 0.09 | 296 |

By eye, every remainder, recorded or random, is the same kind of blob in the MEIs' footprint; the rows differ in
strength, image-evoked and post-DOI the strongest, pre-DOI the faintest.

*What it says, and does not.* Pre-DOI's 1,407 was the shared picture: the midpoint puts the blank mean's votes at
exactly minus the image mean's, so pre-DOI's mean own picture is −2 s and its whole picture −s, exact arithmetic, not a
finding. Taken out, pre-DOI draws the least of its own. Post-DOI on its own map sits a sixth of the way from the
average image towards the blank mean (a −0.33 of −2) and draws a remainder near an image-evoked sample's; on the pre-DOI map it sits as pre-DOI
does (a −2.09 against −2.03) with a slightly larger remainder (257 against 220). Recorded remainders are larger than
random votes' (400 and 354 against 296), as votes that move together add where independent ones cancel. The
remainder's form is still the construction's blob, so the decomposition separates how much into two numbers, a and the
remainder's size, and finds no what.
