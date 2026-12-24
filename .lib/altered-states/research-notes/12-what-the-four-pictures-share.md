# What the four pictures share: the invariant of DOI's metamers

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-23, after the painters trained with DOI's pictures painted the same airplane: *"Last step. FInd the
invariant between all the metamers. Start with the image, then look at the DOI+=0,1,2 - those are four things. And
figure out the invariant. Remember that we already did an ampltiude swap that almost entirely reverted the effect. But
that might be an approximation? What if it only applies to 1/f natural scenes? What published result might help us
understand, characterize, quantify this matheamtically? In the neural network literature of denoisers and maybe for the
Guth network architecture you use specifically, what perturbations can one do to the training images, both input and
target, that preserve the properties of the denoiser? Is this a consequence of the twin and the denoiser having the
same training dataset? Work hard an characterize this. Do a literature review. Explore the data. Search for related
theories - of hallucination (like Cowan and Ermentrout etc... but many others) or other ways invariants like this crop
up. We might be able to make a simple theory of what property a hallucination might be invariant too. MEIs are
invariant between DOI-=0 and DOI+=1, so that is a hint, and that suggests to me that whatever this means it probably
goes beyond the training dataset being constant but maybe not"*; his examples: *"What if hallucinations are all changes
in the tails or in an exponent of 1/f / What if there are a general change that preserves phase in the frequency
domain / What if a metamer of a nervous system represents a much more general change to a neural network?"*

Then: *"Please explore freely, taking notes. Make a report in the-remembered-impression called
psychedelic-metametic-invariants"*; *"Have you replicated my swap of the amplitude of DOI+=0 with DOI+=1 with the chair
lattice? It restored the chair? There is a dog that gets a third nose. If you can invert that too, you have a really
really convincing beginning of something"*; of the DOI+=2 swap page, *"Wow! Please put this in the report. It's
important"*; *"Now, is it the invaraince across how images change? Or is it more general? Is there a class? Is it
something as simple as phase invariance?"*; of the cell-ordering graph, *"Great result! Please capture this in the
report"*; and for the report: *"explain it in math and in clear natural language to a computational neuroscientist who
would read it aloud verbatim to other computational scientists of arbitrary field"*.

**My reading (mine, not confirmed).** He holds that a hallucination is a lawful change, so something must stay fixed
across the image and its metamers, and naming it would be a first theory of what a hallucination keeps. His three
candidates are a summary statistic (exponent, tails), Fourier phase, and a general property of how a change inside a
network shows at its input. The painter question is the same question from the other side: which changes to pictures
leave a model of pictures as it was. I read "metametic" as "metameric"; to confirm.

**The report.** [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf),
125 slides since the compact build of 2026-12-24 (the fourth): a body of 31 pages, mostly pictures, then three
appendices that keep every formalism (A, the formalism; B, the first build's pages, for the record; C, published
work). Entry 15 says what is where. The analyses:
[doi_invariants.py](../../../src/analyses/doi-conditional-effects/doi_invariants.py) (the knob's pictures),
[doi_algorithm.py](../../../src/analyses/doi-conditional-effects/doi_algorithm.py) (the algorithm on the image; the
recordings alone), its pages drawn by
[doi_algorithm_pages.py](../../../src/analyses/doi-conditional-effects/doi_algorithm_pages.py), and
[doi_whole_state.py](../../../src/analyses/doi-conditional-effects/doi_whole_state.py) (the box; not run). Records
are in `src/analyses/doi-conditional-effects/artifacts/33977-suite2p-floor/invariants/` and `.../algorithm/`, pages
in `src/analyses/doi-conditional-effects/pages/invariants/` and `.../algorithm/`.

## Where it stands

2026-12-24, night. Two kinds of statement, kept apart since `sessions`: what the RECORDINGS show with no twin, and
what the twin's KNOB shows. Every DOI+=1 picture so far compares the twin at DOI 1 with the twin at DOI 0 **at an
after-DOI trial's knobs**, a setting no trial had (the floor knob separates the two recordings: 0.5% of trials after
DOI lie inside the middle 98% of trials before). So every number about those pictures is a number about the knob
against that reference, until the whole-state run (`doi_whole_state.py`, the box, about 30 minutes, **awaiting Doug's
yes**). Why I keep saying it: the control twin with the DOI plane shuffled predicts held-out trials as well (0.4445
against 0.4436), so the data do not fix what the plane alone does.

**From the recordings alone** (1,074 matched neurons, the same images before and after DOI, two sessions, one mouse).

- **Activity falls.** Sum of the neurons' means, after over before: 0.876 over all trials (12% less; earlier
  messages of mine said 0.87 and 13%). With both trials still 0.80; matched on running and pupil 0.82 [0.80, 0.85]
  (249 images). The mouse moved more after DOI (running on 2.9% of trials before, 7.8% after), and running
  multiplies a trial's summed response by 1.26 before and 1.51 after, so the all-trial number understates the fall
  at rest. At rest it is 0.75 to 0.85 in every tenth of the session.
- **Alike for every kind of neuron.** Fifths by mean drive, preferred period, orientation, screen row: 0.87 to 0.88.
  One gradient, across the screen's columns: 0.81, 0.85, 0.88, 0.93, 0.91.
- **The tuning's gain is 0.66** (the slope of the image-specific response after DOI on the same before, the halves as
  each other's instruments); before on after 1.07; amplitudes in the ratio 0.78; the tuning correlates 0.84 across
  DOI. By state: 0.55 over still trials, 0.68 at matched state (49 trials), 0.84 with the trials after DOI kept to
  running ones.
- **Each neuron keeps its ordering of images** (0.86 pooled, 0.88 median, corrected for attenuation; early to late
  within one recording 0.84 and 0.97) **and its field** (zero lag between the recordings' fields). This answers
  what was open on 12-23: recorded activity keeps the ordering as the twin's prediction does.
- **The neurons fluctuate together more.** Noise correlation 0.028 to 0.052; at rest 0.028 to 0.042; the wider-pupil
  half after DOI 0.045. A trial's pattern across the cortex: a broadband rise with no peak (1.08 from 60 to 800
  micrometres, 1.26 at 900 and more), which stays with the animal's state and the eye's place taken out. No standing
  wave inside the field; a planted wave carrying 0.5% of a neuron's variance would read 1.28.
- **Images are harder to tell apart.** Which of 100 images: 89% before; after DOI 57% for a reader calibrated before,
  66% with each neuron recalibrated on its own recording, 71% for a reader calibrated after.

**The knob's pictures** (the twin's prediction; the reference caveat on every line).

- The amplitude swap is the nearest picture with the image's Fourier amplitudes; of a small unrelated change it must
  leave about half; it leaves 48% of DOI+=1's and 46 to 49% of four other kinds. DOI's change is inside that class;
  what is its own is where it sits (on edges, 2.7 times more than on plain parts, against 1.2 for the others).
- As an algorithm on the image, held out: one fixed picture 7% of the energy; one filter 27%; a filter of its own at
  each place 47%; any linear operator 47%. By eye the linear algorithm shades where the twin draws blobs, arcs and
  ripples: 47% of the energy is not the picture.
- Each neuron's gain and shift (64% of the knob's change in activity) make a picture like DOI+=1 (cosine 0.69).
- The knob against the recordings: knob 1 with recorded-after r 0.97; knob 0 with recorded-before r 0.40; the knob
  raises the weakest third (1.30) where every recorded third falls (0.88, 0.87, 0.87); the knob's fields at 0 sit 2
  to 3 pixels from the recorded fields.
- Still standing from 12-23, as statements about the knob: not phase invariance (the swap removes the amplitude part
  of any change); not the exponent (−1.28, −1.29, −1.27); not local phase (38% amplitude, 40% phase, 21%
  orientation); the change follows the image's contours (0.66 against 0.02); a picture reaches 37% of the knob's
  change in activity; the twin with shuffled labels moves pictures 27 times less; the same airplane does not single
  out DOI (a painter trained with unrelated changes paints it too).

**The theory as it stands (my formulation; not confirmed by him).** A hallucination picture is H(x) = R_0(f(x; s_1);
x): the picture that evokes in the reference state what the image evokes in the DOI state. What stays is what each
neuron prefers; what changes is how strongly each answers; so the picture is a re-weighting seen through fields that
have not moved (analysis by the fields, a multiplier, synthesis: a frame multiplier). Undoing it means three things:
a picture to show (the antidote, the two states exchanged), a picture to restore, a reader to recalibrate (each neuron
less its mean over its spread: no knowledge of DOI; it closes two thirds of a reader's gap in the recordings). From
the recordings alone the simplest antidote is the image at contrast times 1.07, and no contrast returns more than 70%
(the slopes multiply to the tuning's squared correlation); by state the slope after on before is 0.55 at rest and
0.84 when the mouse runs after DOI, so the contrast that stands for DOI depends on what the animal is doing. Cowan
and Ermentrout's patterns are the closed-loop limit of the same kind of operator; ours is open loop, the image
distorted and not replaced.

**Not established.** What the whole-state picture and the antidote picture look like (the run). Whether the antidote
works in an animal (the inception-loop experiment). Anything within a trial (one number a trial). DOI against the day:
two sessions; the animal's running and pupil are now separated from the rest, the rest is not. A second mouse. From
12-23 and still open: whether the fixed shift is what DOI does to activity with no image shown; whether the effect's
wavelength (period 4 to 5 pixels) is the tuning's or DOI's, and now also whether it belongs to the untrained
reference; what a painter trained on DOI's pictures alone paints.

**Not confirmed by him.** The names (the hallucination picture, the plane's picture and the whole-state picture, the
antidote picture, the frame multiplier, open loop and closed loop); my reading of his sentence about the denoiser
("the invariant must be statable on images alone"); that the whole-state picture is the version he named on 12-16;
that the canonical whole-state and antidote pictures should be those of pairs with both trials still (my proposal,
the seventh expectation in `doi_whole_state.py`).

**Next, at his word.** The box run. Longer: a twin given the eye's place, the second mouse, a vehicle pair of
sessions, traces at the frame rate.

## Entries

### 1. The swap, replicated and measured (2026-12-23)

**Asked.** Whether the amplitude swap restores the chair, and the dog; whether it is an approximation.

**Done.** `doi_invariants.py swap`, `swap-pages`, `swap-big`, `swap-controls`, `swap-one` on all 4,768 DOI+ trials'
pictures (the report's recipe, uncut). The control for every image: the next image's change, scaled to the same RMS
in the window the twin reads. Records `swap.json`, `swap.npz`.

**Seen.** By eye: the chair's lattice comes back from DOI+=1 and from DOI+=2
([swap-pictures-doi-plus-2.png](../../../src/analyses/doi-conditional-effects/pages/invariants/swap-pictures-doi-plus-2.png)),
and also from another image's change, from noise with DOI's spectrum, and from a second photograph
([swap-controls-doi-plus-1.png](../../../src/analyses/doi-conditional-effects/pages/invariants/swap-controls-doi-plus-1.png)).
The dog's stripes and spots fade and stay
([swap-big-6502-doi-plus-1.png](../../../src/analyses/doi-conditional-effects/pages/invariants/swap-big-6502-doi-plus-1.png)).
Numbers (median over images, share of the change's energy left): DOI+=1 47.9% [40.1, 56.1]; another image's change
46.6%; from size alone 50.8%; DOI+=2 44.9% against 44.0%. In-phase share 48.0% (control 50.2%). By ring, the change
over the image (root energy) runs 0.34, 0.32, 0.50, 0.62 ... 0.78, 0.51, 0.13 from coarse to fine; the in-phase share
departs from 50% only at the second coarsest ring (62%), where 85% of it is an increase of the image's own contrast.

**The mathematics.** At one grating, image X, metamer M = X + T: |T|² = (|M| − |X|)² + 2|M||X|(1 − cos Δφ). After the
swap what is left is |R|² = 2|X|²(1 − cos Δφ). Hsiao, Ip & Millane 2003 (equation 7) is its expectation. With
T = bA·exp(i(φ + θ)) the share left is ρ = 2(1 − cos ψ)/b², ψ the angle of 1 + b·exp(iθ): for small b, sin²θ (mean ½);
for large b, mean 2/b² (the curve is ours, checked numerically).

**Rules out.** That the swap's success is evidence about DOI. That DOI keeps Fourier phase.
**Does not rule out.** A relation to the image at the coarsest scales (the 62% and the 83 to 85%).
**"Only 1/f scenes?"** The identity holds for any picture. With a flat spectrum of the same energy the size rule
gives 34% left, not 51% (a prediction from the measured change, not a picture that was made).

### 2. Exponent and tails (2026-12-23)

**Done.** `tails`: slope of the radially averaged amplitude (1/32 to 1/2 a cycle a pixel), kurtosis of the pixels and
of five octave bands, each picture against its own image. Record `tails.json`.

**Seen.** Slope −1.282 / −1.295 / −1.270; paired change −0.013 [−0.058, +0.030]; the images' own middle half spans
0.25. Another image's change: −0.018. Band kurtosis over the image's at 0.25 and 0.125 cycles per pixel: DOI+=1 1.05
and 1.10, DOI+=2 1.11 and 1.12, the control 0.89 and 0.94. The metamer's amplitude over the image's is above 1 at
every ring and peaks at 1.33 near 0.24 cycles per pixel (DOI+=2: 1.45 at 0.18).

**Rules out.** A change of exponent as what a hallucination is. **Leads to.** The bump at one scale (the effect's
wavelength), whose origin is open.

### 3. Asked locally (2026-12-23)

**Why.** A gain that varies smoothly over the picture moves Fourier phase without moving local phase (Bedrosian
1963), so the swap's 48% could still have been a local gain.

**Done.** `local`, `local-pages`: the monogenic signal (Felsberg & Sommer 2001) in five octave bands that rebuild the
picture exactly; the change split along local amplitude, phase and orientation. Checks: a uniform gain gives 100%
amplitude; a one-pixel shift gives mostly phase. Record `local.json`.

**Seen.** DOI+=1: 38.4% amplitude, 39.8% phase, 21.2% orientation. Another image's change: 36.1 / 39.0 / 24.6.
DOI+=2: 41.5 / 37.1 / 21.2. By eye the amplitude half is the object in place with more contrast and the phase half
is the object with its lines doubled and displaced
([local-67637.png](../../../src/analyses/doi-conditional-effects/pages/invariants/local-67637.png),
[local-6502.png](../../../src/analyses/doi-conditional-effects/pages/invariants/local-6502.png)).

**Rules out.** That the effect is a gain on what the image already has, even locally.

### 4. The image's contours (2026-12-23)

**Done.** `contours`: the structure tensor (Bigun & Granlund 1987), the change's orientation against the image's
under it, on 4,768 images. Record `contours.json`.

**Seen.** DOI+=1 0.66 [0.50, 0.78], above zero in 98.7% of images; another image's change 0.016; DOI+=2 0.52. The
change's mean square on the image's edges over its plain parts: 2.88 (control 1.05).

**A caution.** Any change of activity made into a picture at the image follows its contours somewhat (random change
0.27; the shuffled twin's small change 0.44): that part is the twin's sensitivity at the image, not DOI.

### 5. The neurons (2026-12-23)

**Done.** `remap`, `gains` on 1,054 images: the twin's prediction at knob 0 and 1, the other knobs held. Records
`remap.json`, `gains.json`.

**Seen.** A neuron's ordering of the images, knob 0 with knob 1: Spearman 0.906 [0.867, 0.933]; with another
neuron's: 0.376. For 47.6% of neurons the most driving image is the same image. Held-out share of the squared change:
a fixed shift 53.7%, a gain and an offset 64.1%, any monotone remap 63.6%. By thirds of mean response: ×1.284, 1.074,
0.898 (sorted on the mean of the two conditions, so not regression to the mean). The population's mean response
×1.049; spread over images up in 82.6% of neurons.

**Against the literature.** According to PubMed, Michaiel, Parker & Niell 2019
([DOI](https://doi.org/10.1016/j.celrep.2019.02.104)) report in awake mouse V1 under DOI "a net reduction in visual
response amplitude and surround suppression ... However, basic retinotopic organization, tuning properties, and
receptive field structure remain intact." According to PubMed, Watakabe et al. 2009
([DOI](https://doi.org/10.1093/cercor/bhn219)) report in macaque V1 that the 5-HT1B agonist "tended to be
facilitative for neurons with a high firing rate, and suppressive for those with a low firing rate. The 5-HT2A agonist
showed opposite effects." So the twin's knob agrees on tuning kept and on weak up, strong down; its net change is a
small increase where the mouse recordings report a decrease. **A correction of mine:** a draft cited both papers for
"weak up, strong down"; only Watakabe's abstract says it.

### 6. What a picture can carry (2026-12-23, the box)

**Done.** Run `run-20261223-2228-invariant-controls` (`controls`, read by `controls-read`, `control-pages`, `alike`):
100 images, each asked change of activity made into a picture by the same recipe; each neuron's gradient at knob 0
and 1; the dose from 0 to 2 in steps of 0.1. Records `controls.json`, `controls-read.json`, `alike.json`.

**Seen.** Gradient cosine, knob 0 with knob 1: 0.891; another neuron's 0.002; size ×1.31. Share of the asked change
the picture reaches: the image's own part 52%, a gain 42%, DOI+=1 36% (1,054 images: 37%), sign turned 30%, DOI+=2
26%, another image's 23%, the fixed shift 18%, cells shuffled 10%, random 9%. Cosine of each picture's change with
DOI+=1's: own part 0.74, DOI+=2 0.70, fixed shift 0.59, another image's 0.41, random 0.03, shuffled 0.00, a gain
−0.09, opposite −0.59; DOI+=1 with the sum of the fixed shift's and the own part's pictures 0.906 (size ratio 1.01).
Edges over plain parts: fixed shift 1.64, own part 3.32, a gain 1.62. 48% of the asked change lies in the 200
directions of activity that pictures move most (random: 19%); 85% of the picture's change lies in them. Along the
dose the picture's distance grows to knob 1 and then nearly stops, and its direction turns steadily (cosine with
knob 1's: about 0.7 at 0.1 and at 2).

**The mathematics.** δx = J⁺δr reproduces JJ⁺δr: the part of an internal change some picture could cause. The
method is old (equivalent input noise, Pelli 1981; microstimulation in units of the stimulus, Newsome et al. 1990;
attention as effective contrast, Reynolds et al. 2000; perceptography, Shahbazi et al. 2024).

**What I expected and was wrong about.** One gain on all neurons. Its picture is nothing like DOI's.

### 7. The control twin (2026-12-23)

**Expected, written first (in `shuffled()`'s docstring):** a knob trained on shuffled labels asks for nothing, so its
pictures do not move. **Done.** `shuffled` on the 1,054 images both twins have. Record `shuffled.json`.

**Seen.** As expected: asked change 6.4e-05 against 0.070 (mean square); picture change RMS 0.0054 against 0.148;
contrast ×1.002 against ×1.38; largest ring gain 1.003 against 1.335; cell ordering 0.9997; cosine between the two
twins' picture changes −0.07. The control could have changed the reading (an effect of the recipe) and did not.

### 8. The painters (2026-12-23, the box)

**Asked.** What "the same airplane" shows; which changes to training pictures preserve a denoiser; whether a shared
training set matters.

**Done.** Run `run-20261223-2230-invariant-painters`: two more painters trained (the first again from seed 1; one
with 4,768 pictures added that carry another image's DOI+=1 change), the airplane printed by each (print seeds 0 to
3), and every painter's squared error at 11 noise levels on 234 images the first painter never saw, in seven kinds
(`painters`, `painters-read`, `painters-pages`). Records `painters-kept-out.npz`, `painters-kept-out-read.json`,
`painters-airplanes.json`.

**The mathematics.** D(y) = E[x|y] = y + σ²∇log p_σ(y) (Miyasawa 1961; Raphan & Simoncelli 2011): the training
pictures matter only through their density. Unchanged by zero-mean noise in the targets (Lehtinen et al. 2018), by a
change of contrast with the noise level renamed (exact for the ideal denoiser; Mohan et al. 2020 for networks without
additive constants), by a change of basis (ours as stated), by more pictures of the same kind (Kadkhodaie et al.
2024). A mixture p′ = πp + (1 − π)q has D′ = wD_p + (1 − w)D_q and charges any picture at most log2(1/π) bits more
(ours as stated; the average is Verdú 2010's relative entropy): 0.98 bit a picture here. A picture's cost:
−log2 p(x) = (1/ln 2)∫e(x,σ)/σ² d ln σ + c (Kong, Brekelmans & Ver Steeg 2023); the painter's training loss is this
integrand.

**Seen.** Prints: RMS distance from the first painter's print 0.013 (trained again), 0.015 (DOI+=1 added), 0.016
(DOI+=2 added), 0.015 (unrelated changes added); two print seeds 0.076. Bits per pixel over the image's, where the
twin reads, painter as it was: contrast alone 0.52, swapped 0.62, DOI+=1 1.28, another image's change 1.33, DOI+=2
1.42, noise of DOI's spectrum 1.72. Paired, DOI+=1 less the unrelated change: −0.05 ± 0.03 (cheaper in 50% of
images). Trained with DOI+=1: 0.54 against 0.79 (−0.26 ± 0.02, 94%). Trained with unrelated changes: 0.62 against
0.72 (−0.10 ± 0.01, 65%). On images each painter with added pictures costs 0.021 to 0.025 bits per pixel more than
the first; the second training 0.009; the ideal bound is 0.0006.

**Rules out.** That the same airplane shows DOI's pictures keep natural statistics (any second kind leaves it).
**Shows instead.** DOI's pictures are a second kind to the painter, as improbable as an unrelated change of their
size; learnable at almost no cost to images; and tied to their image (cheaper than an unrelated change once such
changes are known).
**Caveats.** The airplane's impression is in every painter's training set (never kept out). The painters with added
pictures saw these 234 images' own added pictures; the DOI+=2 painter never saw a DOI+=1 picture and still gives
0.56. One second training only. The integral stops at the smallest trained noise, so costs are underestimates. A
painter trained on DOI's pictures alone was not made.

### 9. Sources, and how far each was read

Opened by a review agent (full text unless marked): Hsiao, Ip & Millane 2003 (IVCNZ, 175-180); Millane & Hsiao 2009
(Opt Lett 34:2607); Wichmann, Braun & Gegenfurtner 2006 (Vision Res 46:1520); Oppenheim & Lim 1981 (Proc IEEE 69:529,
abstract only); Felsberg & Sommer 2001 (IEEE Trans Signal Process 49:3136); Field 1987 (J Opt Soc Am A 4:2379);
Seillier et al. 2017 (J Neurosci 37:11390); Ermentrout & Cowan 1979 (Biol Cybern 34:137); Bressloff et al. 2001
(Phil Trans R Soc B 356:299, abstract); Tamekue, Prandi & Chitour 2024 (arXiv 2311.07338); Lehtinen et al. 2018
(ICML); Mohan et al. 2020 (ICLR); Kadkhodaie et al. 2024 (ICLR); Verdú 2010 (IEEE Trans Inf Theory 56:3712); Venkat
& Weissman 2012 (58:6264); Kong, Brekelmans & Ver Steeg 2023 (ICLR); Cobos et al. 2022 (bioRxiv
10.1101/2022.12.09.519708); Guth, Kadkhodaie & Simoncelli 2025 (arXiv 2506.05310).

Abstracts read by me in PubMed: Michaiel, Parker & Niell 2019 ([DOI](https://doi.org/10.1016/j.celrep.2019.02.104));
Watakabe et al. 2009 ([DOI](https://doi.org/10.1093/cercor/bhn219)); Billock & Tsou 2007
([DOI](https://doi.org/10.1073/pnas.0610813104)): flicker-induced hallucinations "are biased by the presentation of
adjacent geometrical stimuli"; Suzuki, Roseboom, Schwartzman & Seth 2017
([DOI](https://doi.org/10.1038/s41598-017-16316-2)): Deep Dream on panoramic video "induces visual phenomenology
qualitatively similar to classical psychedelics".

Cited from standard knowledge, not opened here: Bedrosian 1963; Bigun & Granlund 1987; Pelli 1981; Newsome et al.
1990; Reynolds, Pasternak & Desimone 2000; Shahbazi et al. 2024; Berardino et al. 2017; Miyasawa 1961; Raphan &
Simoncelli 2011; Guo, Shamai & Verdú 2005.

**Not found.** A published metamer of a change of state made through a model of recorded cortex. A published
analysis of psychedelic imagery by spatial frequency, spectral exponent or kurtosis (the 1/f results for
psychedelics concern spectra over time).

**My reading of one source, marked.** That the pattern-forming equations, below their instability, act on an image
as a filter that keeps Fourier phase is my reading of the linear steady state with symmetric connections (each
grating times a real, positive number); Tamekue et al. study that regime, and I have not checked that they state it
this way.

### 10. The effect as an algorithm on the image (2026-12-24)

His words: *"You focus too much on neurons ... To understand a halluciantion is to provide an algorithm that one can
do to an image to simulate it's effects ... What if you solved the linear system, which has the receptive fields.
What does hallucination mean in that context? Does it have a linear form?"* Code:
[doi_algorithm.py](../../../src/analyses/doi-conditional-effects/doi_algorithm.py), pages in `pages/algorithm/`.

- **The linear system.** With the twin made linear near the mean image, f(x; s) ≈ b_s + J_s (x − μ), the effect is
  T(x) = J_0^+ (J_1 − J_0)(x − μ) + J_0^+ (b_1 − b_0): an operator M on the image and one fixed picture c. It lives in
  the span of the reference fields (P = J_0^+ J_0): what the neurons do not see is left alone.
- **Fitted and held out (3,809 images fitted, 959 scored; DOI+=1 / DOI+=2).** One fixed picture 7% / 19%; one gain 9%;
  one displacement 13%; a gain at each place 14% / 26%; one 9 x 9 filter 27% / 25%; a filter of its own at each place
  47% / 42% (13 x 13); any linear operator 47% / 42%. Wavelet gains: Haar 15%, Daubechies 13%, cosines 11%.
- **By eye it is not the effect.** On the chair, the dog and the airplane the algorithm shades the image mildly in the
  right places; the twin's pictures have blobs, arcs and ripples it does not draw. Lesson kept in Doing Science: look
  at the algorithm's picture before quoting its share.
- **Frequency account.** Amplitude ratio peaks at 1.88 near 1/4 cycle a pixel; coherence falls from 0.56 to 0.08 from
  coarse to fine; 63% of the operator's energy stays in its ring, 23% moves coarse to fine, 14% fine to coarse.
- **Undoing at the picture.** A fitted restorer leaves 29% of the effect's energy, the operator inverted 44% (condition
  number of I + M 5.29), one fixed-point step 64%, the swap 36%; the restorer on another image's change leaves 70%.
- **Plain stimuli.** On 48 stimuli no mouse was shown (gratings, a disc, a bar, a checkerboard, dots) the algorithm's
  change has cosine 0.57 with the twin's (the control 0.12).
- **Closed loop.** The largest |1 + eigenvalue| is 1.62; applied 16 times, five images end as maze-like blotches. An
  extrapolation of the knob's operator, an illustration only.

### 11. The knob's reference against the recordings (2026-12-24)

`sessions`. The reference of every DOI picture, DOI 0 at an after-DOI trial's knobs, was never trained (floor knob
medians 516 before, 428 after) and the recordings contradict it: per-neuron means, knob 0 with recorded-before r 0.40
(knob 1 with recorded-after 0.97); recorded gain by thirds 0.88, 0.87, 0.87 against the knob's 1.30, 1.07, 0.89; the
knob's own tuning slope 1.06 where the recorded is 0.66 (the plane's picture raises contrast where the recordings
predict a fall). The correction is written, not run: `doi_whole_state.py` (W, the whole-state picture, both sides
trained states; A, the antidote; through the essential twin and the control). Its expectations are in its docstring,
written before any run, the seventh from the animal's state.

How this sits with his anchor ("Right is what the twin says"): the twin's prediction is not in question. What was
wrong is my recipe's reading of it: I asked the twin about a state it was never shown and called the answer "before
DOI". On 12-16 he named the version that avoids it (a DOI− state of its own, DOI+ projected onto it); the whole-state
picture is that version with the DOI− state taken as the same image's own trial before DOI, and no best-blank
calibration. Whether that is what he meant is his to say.

### 12. The recordings alone: sorted, on the cortex, the readers (2026-12-24)

`cortex-recorded`, `readers-recorded`. His words: *"You can project the neurons onto space with data. What about the
neural activity vector. Can you describe hallucination as transform on that vector? Maybe it needs to be sorted in some
way"*. Sorted five ways the transform is one contraction toward a lower mean (r_after = m_after + 0.66 (r_before −
m_before) + a part not shared, 30% of the variance), with one smooth gradient across the screen's columns. The wave
test (the classical periodogram of a trial's pattern at the neurons' places, after over before, against the labels
shuffled; a planted wave as the instrument's check): my written expectation that it would stay inside the family's
bound failed; the ratio is above 1 at every wavelength with no peak. The readers are in "Where it stands"; my guess
that taking the shared part off would help a reader failed (64%).

### 13. The animal's state (2026-12-24, night)

`state-recorded`, page `state-recorded.png`. The worry was mine: less activity, weaker tuning and more shared
fluctuation are also what a quiet mouse with a small pupil shows against a running one (Niell & Stryker 2010; Reimer
et al. 2014; Vinck et al. 2015), and the pupil after DOI is smaller in its trace's units (median 20 against 34). The
correction: the same 4,741 images, each shown once in each recording at the same place in the session, compared at
matched state. Written first and then read:

- Running raises a trial's summed response in both recordings: held (×1.26 before, ×1.51 after).
- At rest the fall would be 0.84 to 0.88: the direction held, the size did not; it is **0.80**.
- At matched running and pupil it would stay under 0.93: held, **0.82** [0.80, 0.85]; over fifths of the pupil after
  DOI 0.78, 0.79, 0.79, 0.84, 0.82.
- Noise correlation would stay above 0.028 at rest after DOI: held, 0.042 (the wider-pupil half 0.045).
- The tuning's gain at matched state 0.60 to 0.72: held on few trials, 0.68 [0.60, 0.77].
- Not expected: after DOI the animal's state moves the neurons more. The tuning's gain is 0.55 over still trials and
  0.84 with the trials after DOI kept to running ones; with the after trial running, the summed response is 1.21 of
  the level before.

The states themselves: before DOI the mouse is still on 95.7% of trials and running on 2.9%; after DOI still on 61.4%
and running on 7.8%. Images were shown in the same order in both sessions, so a drift over a session cancels in the
pairs.

Published, according to PubMed, for the same agonist ([Michaiel, Parker & Niell 2019](https://doi.org/10.1016/j.celrep.2019.02.104)):
"neither pupil size nor fraction of time running was different following drug administration", where ours differ; "a
dramatic reduction in responses to grating patches in visual areas after DOI, but not saline, administration during
stationary periods", which agrees with our fall at rest; and DOI "also reduced" responses "during running bouts in
trained, but not naive animals". What ours does not settle: DOI against whatever else differed between two days.

### 14. Sources checked on 12-24, and what was corrected

Kept in the scratchpad's `lit/more.md` (25 items) beside `signal.md` and `neuro.md`; the report's Appendix C lists
them. The scratchpad does not outlive a reboot, so what changed a sentence of mine is written here:

- The slope with halves as instruments is **not Wald 1940** (his is a grouping estimator with no second measurement):
  instrumental variables with a second independent measurement as the instrument, in this form Ashenfelter & Krueger
  1994 (read as NBER working paper 4143); the method is credited to Reiersøl 1945 (not opened). Durbin 1954's
  instrument is the ranks of x, so Durbin is cited for the method and never for the replicate.
- The interval of a median (Campbell & Gardner 1988): ranks r = n/2 − 1.96 √n / 2 and s = 1 + n/2 + 1.96 √n / 2. The
  code already had the "1 +".
- Our wave statistic is the **classical periodogram**. The word is Schuster's (1898, opened: his ordinate is the
  amplitude of a continuous record); the form for samples at arbitrary places is Deeming 1975 and Scargle 1982
  (his equation 3), not the Lomb-Scargle one. Those papers write one variable; its use at points scattered in two
  dimensions is ours; its null is by permutation (Nichols & Holmes 2002).
- Reimer et al. 2014: "dilation" is the pupil dilating, and the 9% gain is at the preferred direction only. McGinley
  et al. 2015 is auditory cortex.
- The amplitude swap as a projection: Gerchberg & Saxton 1972 and Fienup 1982 (the step of error reduction);
  Bauschke, Combettes & Luke 2002 for the projection onto a set that is not convex.
- Behrmann et al. 2019, Algorithm 1: x^(i+1) := y − g(x^(i)) from x^(0) := y; a Lipschitz constant under 1 is
  sufficient, "not necessary".
- Horton & Hoyt 1991 was read as an abstract only; the formula M = 17.3 / (E + 0.75) mm a degree is confirmed as
  quoted in Adams, Sincich & Horton 2007. Ermentrout & Cowan 1979 give no wavelength in millimetres; Bressloff et al.
  2001 take a hypercolumn as about 1.33 to 2 mm and the pattern's wavelength as 2.4 to 3.2 mm. By my arithmetic from
  those numbers one period is about 1 degree at 5 degrees from the fovea and 3 to 4 at 20; the effect's period in our
  mouse is 6.7 degrees.
- According to PubMed, [Michaiel, Parker & Niell 2019](https://doi.org/10.1016/j.celrep.2019.02.104): "We also found
  no change in the distribution of spatial frequency preference for responsive cells", which agrees with each of our
  neurons keeping its preferred period.
- No published wavelength on the cortex at which a psychedelic changes V1's responses was found. Nearest, according to
  PubMed: [White et al. 2026](https://doi.org/10.1038/s42003-025-09492-9) (main text and supplement opened): awake
  mice on a treadmill, widefield voltage imaging, DOI or TCB-2 at 10 mg/kg under the skin; 5-Hz bouts in V1 more
  frequent. Its limits: the two agonists pooled with no test for DOI alone, no vehicle-injected control, pupil and
  running not measured. By my arithmetic from its lag (about 18 ms over 1.5 to 3.2 mm) the wave is centimetres long,
  far longer than our field.

### 15. The compact report (2026-12-24, night)

His words: *"it's time to compact. First, I need things like swap more formally defined and named. I need you to
distill the essence of those figures to the canonical and most illustrative examples. When compacting, take that as an
instruction to come up with novelty in the form of analyses, names, references, derivations."*; *"Please have appendix
slides. As you compact, formalisms are important and I don't want to lose them"*; *"please solve the inversion
problem. What does it mean to undo a hallucination? What does on need to solve for that from the twin at least? ...
What neural computation inverts the knob in a general fashion without knowing it exists? Imagine the inception loop
experiment"*.

**The build** (the fourth; 125 slides). Body, slides 2 to 32: the answer on one page; the pictures; the amplitude
swap, defined; the painter; the algorithm on the image; undoing it; against the recordings; the theory. Appendix A
(33 to 58): the formalism, every equation kept. Appendix B (59 to 119): the first build's pages, for the record; four
of its summary pages were dropped and are named on slide 59. Appendix C (120 to 125): published work, with how far
each source was read.

**Named and defined there (the names are mine until he confirms).** The amplitude swap, S_x(y) = F⁻¹[|F x| e^{iφ(y)}];
the hallucination picture H(x) = R_0(f(x; s_1); x) and the effect T = H − x; the plane's picture (only the DOI input
changed) and the whole-state picture (every input at its recorded value); the antidote picture A(x) = R_1(f(x; s_0);
x); the frame multiplier; open loop and closed loop; the one-contrast antidote.

**What the compacting added.** The linear system's closed form and its null space; the frequency account; three
meanings of undoing (at the stimulus, at the picture, at the reader) and what each needs from the twin; the
inception-loop experiment written as a protocol; the one-contrast antidote from the recordings alone (c* = C(a,b) /
C(a,a) = 1.07; the hallucination's contrast C(a,b) / C(b,b) = 0.66; their product the tuning's squared correlation,
0.70, which bounds what any contrast returns); the scale arithmetic for mouse and human; the recordings-only pages
and the animal's-state check.

**Checked.** Every page laid out before the build (none over); the PDF has no one-bit masks; all 125 pages looked
at, the body and Appendices A and C at full size, Appendix B by contact sheet.
