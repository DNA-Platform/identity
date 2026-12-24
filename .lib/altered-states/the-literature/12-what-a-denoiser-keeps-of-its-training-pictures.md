# What a denoiser keeps of its training pictures: what is published

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-23, for the last step of Sprint 35 (the invariants), as one of four literature reviews made side by side, each from a brief written before the measurements were finished. 36 entries, 39 papers: 21 read in full text, 16 as abstracts or records, 2 originals not opened. Every source is marked by how far it was opened: VERIFIED-FULLTEXT, VERIFIED-ABSTRACT or UNVERIFIED. Kept as written, less its temporary file paths.
- **the question, Doug's (2026-12-23):** *"In the neural network literature of denoisers and maybe for the Guth network architecture you use specifically, what perturbations can one do to the training images, both input and target, that preserve the properties of the denoiser? Is this a consequence of the twin and the denoiser having the same training dataset?"*
- **used in:** [What the four pictures share](../research-notes/12-what-the-four-pictures-share.md) and the reports [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf) (the theory, 2026-12-25) and [its data](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants-data.pdf) (which had the first name until then).

---

**How to read it, now that the measurements are in.**

- "The brief" is what the review was given (below). D1 to D6 are the review's own derivations.
- **One misreading to correct.** The review took the third training set as 14,409 pictures (π = 0.34, a ceiling of 1.6 bits). As built it holds 9,641: the 4,873 impressions and 4,768 DOI+=2 pictures (`doi_painter_doubled.py`). So π = 0.505 and the ceiling is 0.98 bit a picture, 0.00055 bits per pixel, for every painter with added pictures.
- **Its controls, and what was done.** The seed floor: trained again from another start, its print 0.013 from the first's (two print seeds: 0.076). The changes shuffled across photographs: a painter trained with unrelated changes added, 0.015, as for DOI's 0.015 and 0.016. Memorisation: the first painter's error on 240 pictures it never saw against 240 it was trained on, 0.0084 against 0.0085 at noise 0.01 and 0.107 against 0.109 at noise 0.5. Replace instead of add, and starting from one of DOI's pictures: not done.
- **Bits, as it proposed.** To the painter as it was, DOI+=1 costs 1.28 bits per pixel more than its image, an unrelated change 1.33, contrast alone 0.52. On images, the painters with added pictures cost 0.021 to 0.025 bits per pixel more than the first; a second training of the first, 0.009.
- The brief's early readings of the enlargements (the finest scale 6% and 11% up; a fourth denoiser with 522 photographs) are not in the report.

## The brief's statement of the situation

Written generic on purpose, so that no search carried a name or a project detail; "the lead scientist" is Doug. Its numbers are the early ones named above.

> We train an image denoiser of the kind used in diffusion models (the network of Guth, Kadkhodaie & Simoncelli 2025, trained by denoising score matching: a clean training picture plus Gaussian noise of a random level in, the same clean picture as the target, squared error divided by the noise variance; small 36 x 64 greyscale pictures, random crops and flips; about 4,900 to 9,600 training pictures; 10,000 steps). The denoiser is then used as a prior to enlarge a low-resolution picture 16 times by repeated doubling (the coarse block means are held; the fine detail comes from the prior).
>
> Observation: three denoisers, trained on (A) 4,873 pictures; (B) those plus 4,768 perturbed pictures; (C) those plus 4,768 more strongly perturbed pictures, produce almost exactly the same enlargement from the same starting picture and the same sampling noise. The perturbed pictures are natural photographs modified by gradient descent through a neural-network model of visual cortex (model metamers of a simulated psychedelic state): they differ from their photographs by an RMS of about 0.11 on a 0 to 1 scale, with an amplitude-spectrum gain peaking near x1.4 to x1.5 at 0.2 cycles/pixel, the change concentrated on the image's own edges and running along them. Measured on the enlargements, the three denoisers' outputs have the same spectrum within about 1% except at the finest scale (+6% and +11%, ordered by perturbation strength). A fourth denoiser, trained on a mix that included 522 unmodified photographs, DID change consistently.
>
> The lead scientist asks: "In the neural network literature of denoisers, and for the Guth network architecture specifically, what perturbations can one do to the training images, both input and target, that preserve the properties of the denoiser? Is this a consequence of the [cortex model] and the denoiser having the same training dataset?" We want theory that says WHICH changes to a training set leave the learned denoiser (score) unchanged, and published ways to QUANTIFY how far one image distribution is from another as a denoiser sees it.

## The review

## The short answer

- **The exact least-squares denoiser depends on the training pictures only through their noise-smoothed density** [1–4]. No change to the picture distribution is exactly invisible. A change is harmless only if it is a resampling, a symmetry, a known reparametrization, or a target-side change that keeps the conditional mean.
- The perturbation in the brief is none of these. A gain of x1.4 to 1.5 at 0.2 cycles per pixel changes the covariance, which the cited work says a denoiser learns first [21, 22].
- **The likeliest reason the enlargement did not change: the perturbed pictures were added, not swapped in.** For the exact minimizer, an added component costs at most log2(1/π) bits per picture on the original pictures (π is the photographs' share): 1.0 and 1.6 bits here. This is my derivation from Verdú's identity [29], not a published statement.
- **A shared training set is not a mechanism in the theory.** It could matter only through memorized shared photographs [16, 17].
- Bits come from the excess squared error of a mismatched denoiser, integrated over noise levels. The formula is in the last section.

## Corrections to the brief

1. Guth et al. train with dual score matching: the denoising term plus a time-score term. With the denoising term alone, "single score matching estimates energy values up to a mode-dependent additive constant" [26]. Take bits from denoising errors, not energy values.
2. That network is bias-free but not blind: the noise variance "is also an input". The published training is 1M steps at batch 128 with horizontal flips only; 10,000 steps is 1% of that.
3. Adding modified pictures is not neutral by default: "By definition, any augmentation that is applied to the training dataset will get inherited to the generated images" [15].
4. The spectral-bias result is Wang & Pehlevan [23]. Wang & Vastola's two papers [21] are on the Gaussian (linear) score.
5. Zhang et al.: the arXiv record's title is "The Emergence of Reproducibility and Generalizability in Diffusion Models" [17].
6. The set sizes (4,873 to 14,409) are below those at which [16] and [26] report training-set independence: about 10^5 pictures at 64 to 80 pixels, 20,000 at 32 x 32.

Confirmed as the brief states: title, authors and venue of Guth et al.; "squared error divided by noise variance" is that paper's weighting (its eq. 7).

## For this network specifically

| Change to the training pictures | What happens to the denoiser | Basis |
|---|---|---|
| Every picture times a > 0 | Same function at a shifted noise level: `D'(y,t) = a·D(y/a, t/a²)` | [26]; D4 |
| Input times λ at a fixed noise level | Output times λ, by construction (approximate with GeLU) | [26], [27] |
| Translations, random crops | Same as enlarging the set to its translation orbit; exact only away from borders | [19] |
| Flips | Not built in; neutral only if flips are already in the augmentation | [26], [34] |
| A constant added (brightness) | Not protected by the architecture; little effect on probability in practice | [26], [35] |
| White Gaussian noise of variance s² added to pictures | Same family shifted, `p'_t = p_(t+s²)`; levels below s² lost without the corrected loss | D4; [12] |
| Zero-mean noise on targets only | Minimizer unchanged; more variance | [7] |
| A second kind of picture added | Posterior-weighted blend of two denoisers; at most log2(1/π) bits on the first kind | [5], [6]; D1 |
| A second kind added, with a flag input | Kinds kept apart; the flag is set at use | [5] |
| Mean, covariance or local patches changed | The learned denoiser changes | [19]–[22] |

## Sources

arXiv papers were opened at `https://arxiv.org/abs/<id>` and `https://arxiv.org/html/<id>` unless another address is given.

**Item 1. What the optimal denoiser depends on**

1. Miyasawa (1961), "An empirical Bayes estimator of the mean of a normal population", Bull. Inst. Internat. Statist. 38:181–188. Robbins (1956), "An empirical Bayes approach to statistics", Proc. Third Berkeley Symp. Math. Statist. Probab. I:157–163. No URL opened.
   - Result, as restated in [16] eq. 3 and [26] eq. 2: `E[x|y] = y + σ² ∇ log p_σ(y)`, with p_σ the picture density convolved with Gaussian noise of variance σ².
   - Bearing: the denoiser is a function of p_σ alone. Two training distributions share a denoiser at level σ if and only if they share p_σ.
   - Status: UNVERIFIED (originals not opened; titles and pages from the reference list of [26]). The identity is verified through [2], [16], [26], [28].

2. Efron (2011), "Tweedie's Formula and Selection Bias", J. Am. Stat. Assoc. 106(496):1602–1614, doi 10.1198/jasa.2011.tm11181. Opened: https://pmc.ncbi.nlm.nih.gov/articles/PMC3325056/
   - Result: "Tweedie's formula, first reported by Robbins in 1956". "The crucial advantage of Tweedie's formula is that it works directly with the marginal density", "avoiding the difficulties of deconvolution involved in the estimation of" the prior.
   - Bearing: confirms the attribution, and that only the noisy marginal matters.
   - Status: VERIFIED-FULLTEXT (prose; the equations are images on that page).

3. Raphan & Simoncelli (2011), "Least squares estimation without priors or supervision", Neural Computation 23(2):374–420, doi 10.1162/NECO_a_00076. Opened: PubMed record 21105827 via NCBI E-utilities.
   - Result: the estimator "expresses the optimal least squares estimator in terms of the measurement density, with no explicit reference to the unknown (prior) density". It generalizes SURE and score matching.
   - Bearing: the same dependence for general measurement processes; the root of training without clean targets.
   - Status: VERIFIED-ABSTRACT.

4. Vincent (2011), "A connection between score matching and denoising autoencoders", Neural Computation 23(7):1661–1674, doi 10.1162/NECO_a_00142. Opened: PubMed record 21492012 via NCBI E-utilities.
   - Result: "a simple denoising autoencoder training criterion is equivalent to matching the score (with respect to the data) of a specific energy-based model to that of a nonparametric Parzen density estimator of the data."
   - Bearing: with a finite set, the training target is the score of the Gaussian-smoothed training set. That is what two sets must share.
   - Status: VERIFIED-ABSTRACT.

5. Karras, Aittala, Aila & Laine (2022), "Elucidating the Design Space of Diffusion-Based Generative Models", NeurIPS 2022, arXiv 2206.00364. Opened: https://ar5iv.labs.arxiv.org/html/2206.00364
   - Result: for a finite set, `D(x;σ) = Σ_i N(x; y_i, σ²I) y_i / Σ_i N(x; y_i, σ²I)` (eq. 57), "a closed-form solution for the ideal denoiser". On augmentation: "To prevent the augmentations from leaking to the generated images, we provide the augmentation parameters as a conditioning input"; they speculate "the denoising operation itself is similar for every choice of" those parameters.
   - Bearing: the exact minimizer is a posterior-weighted average of training pictures; added pictures enter with their posterior weight. A conditioning flag is the published way to add modified pictures without changing the unconditional prior.
   - Status: VERIFIED-FULLTEXT.

6. Skreta, Atanackovic, Bose, Tong & Neklyudov (2025), "The Superposition of Diffusion Models Using the Itô Density Estimator", ICLR 2025 (spotlight), arXiv 2412.17762.
   - Result: Prop. 3 (credited there to Liu 2022): the mixture Σ ω^i q_t^i is transported by `v_t(x) = Σ_i ω^i q_t^i(x) v_t^i(x) / Σ_j ω^j q_t^j(x)`. "The superposition principle straightforwardly extends to the marginal densities of SDEs."
   - Bearing: the citable mixture statement. Where one component dominates the posterior, the mixture's denoiser equals that component's.
   - Status: VERIFIED-FULLTEXT (Section 2 and its propositions).

**Item 2. Changes that keep the minimizer, and changes that carry over into what is made**

7. Lehtinen, Munkberg, Hasselgren, Laine, Karras, Aittala & Aila (2018), "Noise2Noise: Learning Image Restoration without Clean Data", ICML 2018, PMLR 80, arXiv 1803.04189.
   - Result: the optimal parameters "also remain unchanged, if input-conditioned target distributions" are "replaced with arbitrary distributions that have the same conditional expected values". One can "corrupt the training targets of a neural network with zero-mean noise without changing what the network learns." "For finite data, the variance is the average variance of the corruptions in the targets, divided by the number of training samples".
   - Bearing: the one proven target-side freedom. The perturbation here is deterministic and structured, not zero-mean given the input.
   - Status: VERIFIED-FULLTEXT.

8. Batson & Royer (2019), "Noise2Self: Blind Denoising by Self-Supervision", ICML 2019, PMLR 97, arXiv 1901.11365. Also opened: https://proceedings.mlr.press/v97/batson19a.html
   - Result (Prop. 1): if the noisy x is unbiased for the clean y, noise is independent across the partition given y, and f is J-invariant, then `E‖f(x) − x‖² = E‖f(x) − y‖² + E‖x − y‖²`. "By minimizing the self-supervised loss over a class of J-invariant functions, one may find the optimal denoiser for a given dataset."
   - Bearing: exact only for noise independent across pixel subsets. An edge-aligned change is the opposite case.
   - Status: VERIFIED-FULLTEXT.

9. Krull, Buchholz & Jug (2019), "Noise2Void - Learning Denoising from Single Noisy Images", CVPR 2019, pp. 2124–2132, doi 10.1109/CVPR.2019.00223 (Crossref), arXiv 1811.10980.
   - Result: assumes "the noise n is conditionally pixel-wise independent given the signal s" and "the noise to be zero-mean"; a blind-spot network then learns the clean signal from single noisy pictures.
   - Bearing: same limit as [8].
   - Status: VERIFIED-FULLTEXT (the CVF page refused automated access; venue from Crossref).

10. Soltanayev & Chun (2018), "Training Deep Learning Based Denoisers without Ground Truth Data", NeurIPS 2018, arXiv 1803.01314. Metzler, Mousavi, Heckel & Baraniuk (2018), "Unsupervised Learning with Stein's Unbiased Risk Estimator", arXiv 1805.10531 (preprint).
    - Result: training "based only on the use of noisy images in the training data"; "SURE can be used to estimate the mean-squared-error loss associated with an estimate of" the signal.
    - Bearing: the squared-error objective can be had without clean targets when the corruption is Gaussian noise of known level. No other corruption is covered.
    - Status: VERIFIED-ABSTRACT (both).

11. Daras, Shah, Dagan, Gollakota, Dimakis & Klivans (2023), "Ambient Diffusion: Learning Clean Distributions from Corrupted Data", NeurIPS 2023, arXiv 2305.19256.
    - Result (Thm 4.1): "If for all Ã in the support it holds that E_{A|Ã}[AᵀA] is full-rank, then the unique minimizer" is the conditional mean of the clean picture given the further-corrupted noisy input.
    - Bearing: a known linear corruption of training pictures can be undone in expectation if the loss is built for it. Training on corrupted pictures as if clean is not covered.
    - Status: VERIFIED-FULLTEXT (theorem and proof).

12. Daras, Dimakis & Daskalakis (2024), "Consistent Diffusion Meets Tweedie: Training Exact Ambient Diffusion Models with Noisy Data", ICML 2024, arXiv 2404.10177.
    - Result (Thm 3.1): given only `X_tn = X_0 + σ_tn Z`, the corrected objective has minimizer `h(x_t,t) = E[X_0 | X_t = x_t]` for all `t > t_n`.
    - Bearing: Gaussian noise on the pictures is exactly recoverable above its own level. This is the reparametrization class.
    - Status: VERIFIED-FULLTEXT (theorem and Section 3).

13. Daras, Rodriguez-Munoz, Klivans, Torralba & Daskalakis (2025), "Ambient Diffusion Omni: Training Good Models with Bad Data", arXiv 2506.10038 (preprint).
    - Result (Thm 4.2): `d_TV(P ⊛ N(0,σ²I), Q ⊛ N(0,σ²I)) ≤ d_TV(P,Q)·D/(2σ)`, D the support diameter. "If there are two distributions p_0 and p̃_0 that agree on their marginals (i.e. crops), they can be used interchangeably for low-diffusion times. Note that the distributions don't have to agree globally, they only have to agree on a local (patch) level." "The classifier of Section 3.1, if optimal, exactly tracks the distance" between the two noised distributions.
    - Bearing: the closest published treatment of training on a mix of two kinds of picture. Different kinds agree at high noise, and at low noise if their patches agree. A noise-conditional classifier is a published distance measure.
    - Status: VERIFIED-FULLTEXT (Sections 3 and 4; math decoded from garbled HTML).

14. Bora, Price & Dimakis (2018), "AmbientGAN: Generative models from lossy measurements", ICLR 2018. No DOI or arXiv id found. Opened: https://iclr.cc/virtual/2018/poster/231
    - Result: "We show that the true underlying distribution can be provably recovered even in the presence of per-sample information loss for a class of measurement models."
    - Bearing: recovery needs the measurement model to be known and built into training.
    - Status: VERIFIED-ABSTRACT.

15. Karras, Aittala, Hellsten, Laine, Lehtinen & Aila (2020), "Training Generative Adversarial Networks with Limited Data", NeurIPS 33, arXiv 2006.06676. Also opened: the NeurIPS proceedings page.
    - Result: "By definition, any augmentation that is applied to the training dataset will get inherited to the generated images". The augmentation stays out of what is generated "as long as the corruption process is represented by an invertible transformation of probability distributions over the data space". "as long as p remains below 0.8, leaks are unlikely to happen in practice."
    - Bearing: sets the default expectation that added modified pictures carry over into what is made. Their result that they need not is for augmenting what a GAN discriminator sees, not for a denoiser's training set.
    - Status: VERIFIED-FULLTEXT.

**Item 3. Generalization and reproducibility**

16. Kadkhodaie, Guth, Simoncelli & Mallat (2024), "Generalization in diffusion models arises from geometry-adaptive harmonic representations", ICLR 2024 (oral), arXiv 2310.02557.
    - Result: "two denoisers trained on sufficiently large non-overlapping sets converge to essentially the same denoising function"; "roughly 10^5 images suffices" (80 x 80 faces, 7.6M-parameter UNet). At N = 1000 samples resemble a training example: "This transitional regime". A 700k-parameter BF-CNN at 32 x 32 with N = 20,000: "The networks generate nearly identical samples". "The eigenvectors have oscillating patterns both along the contours and in uniformly regular regions and thus adapt to the geometry of the input image."
    - Also eq. 5: `D_KL(p‖p_θ) ≤ ∫ (MSE(f_θ,σ²) − MSE(f*,σ²)) σ⁻³ dσ`.
    - Bearing: sameness across training sets is established for disjoint samples of one distribution at large N, not for a changed distribution. "The minimum size of the training set" for the transition "depends on the architecture, image size and data distribution". They add: "We do not provide a formal mathematical definition of the class of GAHBs".
    - Status: VERIFIED-FULLTEXT (main text, Appendices A and B, parts of C and D).

17. Zhang, Zhou, Lu, Guo, Wang, Shen & Qu (2024), "The Emergence of Reproducibility and Generalizability in Diffusion Models", ICML 2024, arXiv 2310.05264.
    - Result: "given the same starting noise input and a deterministic sampler, different diffusion models often yield remarkably similar outputs". Two regimes: memorizing "the empirical multi-delta distribution of the training samples", or generalizing to "the underlying distribution of the data". The paper extends this to inverse-problem solving.
    - Bearing: same-seed sameness is the norm, with two different causes. Held-out starting pictures tell them apart.
    - Status: VERIFIED-FULLTEXT (abstract, introduction, Sections 2 and 3 read).

18. Yoon, Choi, Kwon & Ryu (2023), "Diffusion Probabilistic Models Generalize when They Fail to Memorize", ICML 2023 Workshop on Structured Probabilistic Inference & Generative Modeling. No DOI or arXiv id found. Opened: https://icml.cc/virtual/2023/28053
    - Result: a "memorization-generalization dichotomy": "generalization and memorization are mutually exclusive phenomena."
    - Bearing: supports the two-regime reading in [17].
    - Status: VERIFIED-ABSTRACT.

19. Kamb & Ganguli (2025), "An analytic theory of creativity in convolutional diffusion models", ICML 2025, PMLR 267:28795–28831, arXiv 2412.20292. Also opened: https://proceedings.mlr.press/v267/kamb25a.html
    - Result: "The MMSE equivariant approximation" to the ideal score "is identical in form to the ideal score, except the dataset D is augmented to the orbit of D under the equivariance group G". Local, equivariant machines build "locally consistent patch mosaics composed of different local training set image patches", with "median theory-experiment agreements of r² ∼ 0.94, 0.95, 0.94, 0.96".
    - Bearing: a small convolutional denoiser depends on the training set through its local patches at all positions. Perturbed pictures add new patches at edges; they are used only where the noisy patch is close to them.
    - Status: VERIFIED-FULLTEXT (main text; appendix proofs not read).

20. Niedoba, Zwartsenberg, Murphy & Wood (2025), "Towards a Mechanistic Explanation of Diffusion Model Generalization", ICML 2025 (spotlight), arXiv 2411.19339.
    - Result: the optimal denoiser is "a simple average over the images of the dataset D, weighted by their posterior probability". Network sensitivity is local and "the strength of the local inductive bias is inversely correlated with t". "PSPC and network denoisers are more similar to each other than to the optimal denoiser".
    - Bearing: at low noise the network sees only small patches. Small patches may not reveal which kind of picture they came from, so kinds are pooled there. That fits a carry-over at the finest scale.
    - Status: VERIFIED-FULLTEXT.

21. Wang & Vastola (2023), "The Hidden Linear Structure in Score-Based Models and its Application", NeurIPS 2023 Workshop on Diffusion Models, arXiv 2311.10892. Wang & Vastola (2024), "The Unreasonable Effectiveness of Gaussian Score Approximation for Diffusion Models and its Applications", TMLR, arXiv 2412.09726.
    - Result: "the learned score at a high noise scale is well approximated by the linear score of Gaussian"; "the learned neural score is dominated by its linear (Gaussian) approximation for moderate to high noise scales".
    - Bearing: at moderate to high noise the denoiser is set by mean and covariance. A spectral gain changes the covariance.
    - Status: VERIFIED-ABSTRACT (both).

22. Li, Dai & Qu (2024), "Understanding Generalizability of Diffusion Models Requires Rethinking the Hidden Gaussian Structure", NeurIPS 37, pp. 57499–57538, arXiv 2410.24060.
    - Result: linear counterparts of trained denoisers "are approximately the optimal denoisers for a multivariate Gaussian distribution characterized by the empirical mean and covariance of the training dataset". The bias "emerges during the initial training phases before the model fully memorizes its training data."
    - Bearing: early in training (10,000 steps is early) the pooled mean and covariance are what is learned.
    - Status: VERIFIED-ABSTRACT.

23. Wang & Pehlevan (2025), "An Analytical Theory of Spectral Bias in the Learning Dynamics of Diffusion Models", NeurIPS 2025 (spotlight), arXiv 2503.03206.
    - Result: "high-variance (coarse) structure is mastered orders of magnitude sooner than low-variance (fine) detail". Convolutional U-Nets "display rapid near-simultaneous emergence of many modes".
    - Bearing: fine detail is learned last, so short training is least settled at the finest scale, where the observed difference sits. The U-Net caveat weakens this.
    - Status: VERIFIED-ABSTRACT.

24. Bonnaire, Urfin, Biroli & Mézard (2025), "Why Diffusion Models Don't Memorize: The Role of Implicit Dynamical Regularization in Training", NeurIPS 2025 (oral), arXiv 2505.17638.
    - Result: the memorization time "increases linearly with the training set size n, while" the generalization time "remains constant".
    - Bearing: short training makes memorization less likely than set size alone suggests. The held-out control decides.
    - Status: VERIFIED-ABSTRACT.

25. Biroli, Bonnaire, de Bortoli & Mézard (2024), "Dynamical Regimes of Diffusion Models", Nature Communications 15, 9957, doi 10.1038/s41467-024-54281-3, arXiv 2402.18491.
    - Result: the backward process meets "a 'speciation' transition where the gross structure of data is unraveled"; "the speciation time can be found from a spectral analysis of the correlation matrix".
    - Bearing: in a mixture, the sampler commits to one kind at a definite noise level. Held coarse content biases that commitment.
    - Status: VERIFIED-ABSTRACT.

**Item 4. The network**

26. Guth, Kadkhodaie & Simoncelli (2025), "Learning normalized image densities via dual score matching", NeurIPS 2025, arXiv 2506.05310 (v3). Opened: https://arxiv.org/html/2506.05310v3
    - Architecture: energy `U(y,t) = ½⟨y, s(y,t)⟩`, whose gradient is the score if the score network "is both conservative and homogeneous". A UNet "composed of 3 encoder blocks, a middle block, and 3 decoder blocks", layers of "bias-free convolution, normalization, and non-linearity, for a total of 21 layers". GeLU makes it "only approximately quadratically homogeneous". Noise variance conditions each normalization layer "via gain control".
    - Objective: `ℓ_DSM(θ,t) = E‖∇_y U_θ(y,t) − (y − x)/t‖²` (eq. 3), log t uniform on [10⁻⁹, 10³], pictures in [0,1]. The weighted term "is invariant to simultaneous rescaling of the data and noise level." A time-score term (eq. 5) is added.
    - Generalization: models trained on non-overlapping halves "converge gradually and compute nearly the same values at" N = 10^5. The model-to-model error is about 0.1 "dB/dimension (as estimated from the generalization experiment in Figure 2)", about 0.033 bits per pixel by my conversion.
    - Invariances: "brightness has minimal effect on the probability, while higher-contrast images have lower probability"; "the distribution support is star-shaped".
    - Mixtures: "the relative energy levels between modes, to which score matching at t=0 is blind", "are encoded in the score at the time t when they merge".
    - Bearing: the paper tests invariance to brightness, contrast and disjoint resampling. It does not test a changed training distribution.
    - Status: VERIFIED-FULLTEXT (whole paper).

27. Mohan, Kadkhodaie, Simoncelli & Fernandez-Granda (2020), "Robust and interpretable blind image denoising via bias-free convolutional neural networks", ICLR 2020, arXiv 1906.05478.
    - Result: for a bias-free network, "rescaling the input by a constant value simply rescales the output by the same amount". Its action is `f(y) = A_y y`, an adaptive filter "averaging over homogeneous regions of the image without blurring across edges".
    - Bearing: contrast scaling is built in. The denoiser already treats a picture's own edges as signal.
    - Status: VERIFIED-FULLTEXT.

28. Kadkhodaie & Simoncelli (2021), "Stochastic Solutions for Linear Inverse Problems using the Prior Implicit in a Denoiser", NeurIPS 2021 (title confirmed on the proceedings list). arXiv 2007.13640, titled there "Solving Linear Inverse Problems Using the Prior Implicit in a Denoiser".
    - Result: "We rely on a statistical result due to Miyasawa (1961), who showed that the least-squares solution for removing additive Gaussian noise can be written directly in terms of the gradient of the log of the noisy signal density". In constrained sampling the gradient is "partitioned into two orthogonal components": the prior acts only outside the measured subspace.
    - Bearing: with block means held, a training-set change can show only in what the prior fills.
    - Status: VERIFIED-FULLTEXT (method sections).

**Item 5. Mismatch in bits**

29. Verdú (2010), "Mismatched Estimation and Relative Entropy", IEEE Trans. Inf. Theory 56(8):3712–3720, doi 10.1109/TIT.2010.2050800. Opened: the Crossref record and an index record with the abstract, https://search.isc.ac/inventory/49/1534225.htm
    - Result: "A random variable with distribution P is observed in Gaussian noise and is estimated by a mismatched minimum mean-square estimator that assumes that the distribution is Q, instead of P. This paper shows that the integral over all signal-to-noise ratios (SNRs) of the excess mean-square estimation error incurred by the mismatched estimator is twice the relative entropy D(P||Q) (in nats)."
    - Bearing: the exact identity asked for. Units are nats; divide by ln 2 for bits.
    - Status: VERIFIED-ABSTRACT (the publisher and the author's site refused automated access). Equation and condition verified through [30].

30. Venkat & Weissman (2012), "Pointwise Relations Between Information and Estimation in Gaussian Noise", IEEE Trans. Inf. Theory 58(10):6264–6281, doi 10.1109/TIT.2012.2206794, arXiv 1110.6654.
    - Result (eq. 11, 12): `D(P∗N(0,1/snr) ‖ Q∗N(0,1/snr)) = ½ ∫₀^snr [mse_{P,Q}(γ) − mse_{P,P}(γ)] dγ`, with `mse_{P,Q}(γ) = E_P[(X − E_Q[X|Y_γ])²]`, assuming "X has finite variance under both P and Q".
    - Bearing: gives the finite-range form. A truncated integral is the divergence between the two noise-smoothed distributions.
    - Status: VERIFIED-FULLTEXT (Section II).

31. Guo, Shamai & Verdú (2005), "Mutual Information and Minimum Mean-Square Error in Gaussian Channels", IEEE Trans. Inf. Theory 51(4):1261–1282, arXiv cs/0412108.
    - Result: the derivative of mutual information in nats with respect to SNR "is equal to half the MMSE, regardless of the input statistics."
    - Bearing: the matched-case identity behind [29]; fixes the factor ½.
    - Status: VERIFIED-ABSTRACT.

32. Kong, Brekelmans & Ver Steeg (2023), "Information-Theoretic Diffusion", ICLR 2023, arXiv 2302.03792.
    - Result (eq. 9): `−log p(x) = (d/2) log(2πe) − ½ ∫₀^∞ ( d/(1+γ) − mmse(x,γ) ) dγ`, in nats, for the channel `z = √γ x + ε`. "only the gap between MMSEs is important".
    - Bearing: gives bits for one picture. Subtracting the formula for two densities leaves half the integrated difference of their pointwise denoising errors.
    - Status: VERIFIED-FULLTEXT (Sections 2 and 3).

33. Song, Durkan, Murray & Ermon (2021), "Maximum Likelihood Training of Score-Based Diffusion Models", NeurIPS 2021 (spotlight), arXiv 2101.09258.
    - Result (Thm 2): for p, q with "continuous second-order derivatives and finite second moments", if the model score equals the score of q_t, then `D_KL(p‖p_θ) = J_SM(θ; g²) + D_KL(p_T‖π)`, where J_SM is half the time-integrated, g²-weighted squared score difference under p_t.
    - Bearing: the same quantity from the difference of two denoisers' outputs on shared noisy inputs.
    - Status: VERIFIED-FULLTEXT (theorems).

**Item 6. Symmetries**

34. Lu, Szabados & Yu (2025), "Diffusion Models under Group Transformations", AISTATS 2025, PMLR 258:3538–3546. arXiv 2402.19369, titled there "Structure Preserving Diffusion Models" (same abstract). Also opened: https://proceedings.mlr.press/v258/lu25a.html
    - Result: "p(x) is G-invariant if and only if s(κx) = κ∘s(x) for all κ∈G". The standard noising processes "are structure-preserving for any group composed of linear isometries". "achieving true group invariance (or equivariance) through data augmentation alone is impractical".
    - Bearing: adding transformed copies is exactly neutral only for a symmetry of the distribution. The perturbation is not a group action and not an isometry.
    - Status: VERIFIED-FULLTEXT (Section 3; arXiv text).

35. Herbreteau, Moebel & Kervrann (2023), "Normalization-Equivariant Neural Networks with Application to Image Denoising", NeurIPS 2023 (venue from the reference list of [26]), arXiv 2306.05037.
    - Result: deep networks "surprisingly do not guarantee such normalization-equivariance (scale + shift) property"; networks built for it give "much better generalization across noise levels."
    - Bearing: scale is built into bias-free networks; shift is not.
    - Status: VERIFIED-ABSTRACT.

**Extra. Pictures made through another network**

36. Feather, Leclerc, Mądry & McDermott (2023), "Model metamers reveal divergent invariances between biological and artificial neural networks", Nature Neuroscience 26(11):2017–2034, doi 10.1038/s41593-023-01442-0. Opened: PubMed record 37845543.
    - Result: "The human recognizability of a model's metamers was well predicted by their recognizability by other models, suggesting that models contain idiosyncratic invariances in addition to those required by the task."
    - Bearing: published evidence that networks sharing data and task do not thereby share invariances. It concerns recognition networks, not denoisers.
    - Status: VERIFIED-ABSTRACT.

## Derivations that are mine, not from a source

- **D1, mixture ceiling.** If M = πP + (1−π)Q then dP/dM ≤ 1/π, so D(P‖M) ≤ ln(1/π). With [29], the excess error of the mixture's denoiser on P-pictures, over all SNR, totals at most 2 ln(1/π) nats, that is log2(1/π) bits per picture.

  ```
  π = 4873/9641  = 0.505  ->  0.98 bits
  π = 4873/14409 = 0.338  ->  1.56 bits
  π = 0.10                ->  3.3 bits
  ```

  It says nothing about the other side: D(Q‖P) can be large.
- **D2, forms of the bits formula.** With t = 1/γ, [29] becomes `D = ½ ∫ ΔMSE(t) dt/t² = ∫ ΔMSE(σ) σ⁻³ dσ`, matching [16] eq. 5. By orthogonality, `ΔMSE(t) = E‖D_P(y,t) − D_Q(y,t)‖²`, which is [33]. Check: P = N(0,a²), Q = N(0,b²) gives ½[a²/b² − 1 + ln(b²/a²)], the known value.
- **D3, coupling ceiling.** If Q is P moved by δ(x), then `D(P_σ‖Q_σ) ≤ E‖δ‖²/(2σ²)`. For RMS 0.11 over 2,304 pixels: 13.9/σ² nats, or 20/σ² bits per picture.
- **D4, reparametrizations.** X' = aX gives `D'(y,t) = a·D(y/a, t/a²)`. X' = X + N(0,s²) gives `p'_t = p_(t+s²)`.
- **D5, pooled covariance.** If a network pools second-order statistics across kinds, its samples' amplitude gain at frequency f is `sqrt(Σ_c π_c g_c(f)²)`. With π = 0.505 and g = 1.45 this is 1.24 at 0.2 cycles per pixel in unconstrained samples. Inverted, +6% and +11% correspond to perturbation gains of about 1.12 and 1.20 in the band the prior fills. Pure pooling also predicts the same gain in every octave the prior fills.
- **D6, held band.** With 2 x 2 block means held, the prior fills mostly above 0.25 cycles per pixel of the doubled picture. A gain peak at 0.2 lies mostly in the held band. Approximate: block averaging is not an ideal low-pass filter.

## What I could not verify or could not tell

- Not opened: Miyasawa 1961 and Robbins 1956; the full texts of Verdú 2010 and Guo et al. 2005.
- Abstract or record only: [3], [4], [10], [14], [18], [21]–[25], [29], [31], [35], [36].
- OpenReview, DBLP, IEEE Xplore, Project Euclid and one university site refused automated access. I left them alone.
- The floor in [26] is for colour ImageNet at 64 x 64 and N = 10^5. The floor for the brief's setup is unknown.
- No source proves or tests "a perturbation made through a second network trained on the same pictures leaves a denoiser unchanged". I found none.
- The brief does not say four things that decide the reading:
  1. Whether the starting picture is photograph-like or of the perturbed kind.
  2. Whether the three denoisers shared a training seed.
  3. What the fourth denoiser's set held besides the 522 photographs.
  4. Whether the perturbed pictures were made from photographs in the training set.

## What the theory says about our observation

Classes that leave the denoiser unchanged.

Provable (exact minimizer):

1. Same noise-smoothed density: more samples of the same distribution [1–4].
2. A symmetry the distribution or network already has: translations, augmentation flips [19, 34].
3. Target-only corruption with zero conditional mean [7]; Gaussian-noised pictures with the corrected loss [12].
4. Global contrast scaling or added white noise: the same function at a shifted noise level [26, 27; D4].
5. An added mixture component: on the original pictures, the excess error over all noise levels totals at most log2(1/π) bits per picture [D1].

Empirical:

6. Other samples of the same distribution, once N is large enough [16, 17, 26].
7. Unchanged mean, covariance and local patches [19–22].

The perturbation is in none of 1 to 4 or 7: it changes the covariance. It most plausibly falls in class 5. The photographs stayed in all three sets (π = 0.51 and 0.34), so the ceiling is 1.0 and 1.6 bits; held coarse content, if photograph-like, selects the photograph component. The dose-ordered finest-scale rise is the expected carry-over [5, 15]. A shared dataset is not a mechanism in the theory; only memorized shared photographs would make it one [16].

Controls:

- Seed floor: retrain the first denoiser with another training seed.
- Replace, not add: perturbed pictures only (the fourth denoiser is this in part). Class 1 predicts no change; class 5 predicts change.
- Start from a perturbed picture's coarse means, or sample unconstrained. Class 5 predicts the denoisers now differ.
- Held-out starting pictures: memorization.
- Perturbation fields shuffled across photographs: edge alignment.

Bits per picture:

```
D(P‖Q) = 1/(2 ln 2) · ∫ E[ ‖x − D_Q(y,t)‖² − ‖x − D_P(y,t)‖² ] dt / t²
```

x held out from P; y = x + √t·n; t the noise variance; D_P matched, D_Q mismatched; errors summed over pixels [29, 30]. With log t uniform, it equals ln(t_max/t_min)/(2 ln 2) times the difference of the two mean "squared error over noise variance" losses. Exact for ideal denoisers, approximate for trained ones.
