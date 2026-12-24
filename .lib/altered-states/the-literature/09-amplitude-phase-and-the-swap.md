# Amplitude, phase and the swap: the published mathematics

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-23, for the last step of Sprint 35 (the invariants), as one of four literature reviews made side by side, each from a brief written before the measurements were finished. 48 numbered entries, about half read in full text. Every source is marked by how far it was opened: VERIFIED-FULLTEXT, VERIFIED-ABSTRACT or UNVERIFIED. Kept as written, less its temporary file paths.
- **the question, Doug's (2026-12-23):** *"Remember that we already did an ampltiude swap that almost entirely reverted the effect. But that might be an approximation? What if it only applies to 1/f natural scenes? What published result might help us understand, characterize, quantify this matheamtically?"*
- **used in:** [What the four pictures share](../research-notes/12-what-the-four-pictures-share.md) and the reports [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf) (the theory, 2026-12-25) and [its data](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants-data.pdf) (which had the first name until then).

---

**How to read it, now that the measurements are in.**

- "The brief" is what the review was given (below). Its hypotheses: (a) the swap may be an approximation that holds only for 1/f natural scenes; (b) the change may be one that keeps phase in the frequency domain; (c) it may be a change in the tails or in the 1/f exponent. "m" is the metamer, "x" the image, "the model" the twin.
- **The brief's numbers were early ones.** It gave a gain by ring of 1.14 to 1.4, a change 55% in phase with the image, 17% more contrast. The report's measurements, on all 4,768 trials: the gain peaks at 1.33 near 0.24 cycles per pixel; the change is 48.0% in phase (another image's change: 50.2%); **the swap leaves 47.9% of DOI+=1's change**, and 46.6% of another image's change put on the same image.
- **So the review's central prediction held.** At these sizes it expected the swap to leave about half of an unrelated change (0.45 to 0.53 in its table), and DOI's change behaves as one. Its closing mixture (a zero-phase gain, a displacement and an incoherent remainder) was written for 55% in phase; at 48% it is not needed.
- The curve f(b) is the review's own derivation, not found in print.

## The brief's statement of the situation

Written generic on purpose, so that no search carried a name or a project detail; "the lead scientist" is Doug. Its numbers are the early ones named above.

> We have pairs of small greyscale pictures (36 x 64 pixels): a natural photograph x, and a modified picture m that a neural-network model of mouse primary visual cortex "sees" the way it sees x under a simulated dose of a serotonergic psychedelic (m is a model metamer: found by gradient descent on the picture, starting from x). Facts already measured:
> - Replacing m's Fourier AMPLITUDE with x's amplitude while keeping m's Fourier PHASE gives back a picture that looks almost exactly like x ("the amplitude swap undoes the effect").
> - m's amplitude spectrum relative to x's is a smooth gain: about x1.14 at the coarsest scales, peaking near x1.4 at about 0.2 cycles/pixel, returning to x1.0 at the finest scale. The spectral slope (1/f exponent) barely changes on average; the kurtosis of fine band-pass detail rises a little; contrast rises by about 17%.
> - Measured with a local quadrature (log-Gabor) filter bank, the change (m - x) sits where the image has structure (edges more than flats), runs along the image's own lines, is only weakly in phase with the image's local pattern (55% of its energy in phase against 50% for an unrelated change), and includes a small coherent displacement (under 1 pixel) at coarse scales.
> - An image denoiser (a diffusion-model-style network) trained on such modified pictures behaves almost identically to one trained without them.
>
> We want published results that help us understand and QUANTIFY this mathematically. The lead scientist's hypotheses to evaluate: (a) the amplitude swap working may be an approximation that only holds for 1/f natural scenes; (b) the hallucination-like change may be "a general change that preserves phase in the frequency domain"; (c) it may be "a change in the tails" of the image's statistics or in the 1/f exponent.
>
> One mathematical observation of ours to check against the literature: at one spatial frequency, if the original coefficient has amplitude A0 and the change T has relative size b = |T|/A0 at a random angle, the amplitude swap leaves an expected fraction of the change's energy that is 1/2 for small b and falls like 2/b^2 for large b. So for images whose amplitude falls as 1/f, any added mid-frequency energy that exceeds the image's own is removed by the swap whatever its phase. Is this or an equivalent statement published (e.g. in analyses of why phase dominates, phase-only reconstruction, or amplitude/phase hybrid images)?

## The review

The published math says the amplitude swap is exact, not a 1/f approximation, and at the gains in the brief it cannot do what the brief's observation credits it with.

- **The swap is an exact projection.** Per Fourier coefficient the change splits into an amplitude part and a phase part; the swap deletes the first and keeps the second. "The swap gives back x" is therefore a claim about phase agreement, and it needs a number.
- **The "large added energy" regime is never reached.** An unrelated change that produces gains of 1.14 to 1.4 has b ≤ 1, and there the swap leaves 45 to 73% of it, not almost none.
- **Two facts in the brief pull apart.** A zero-phase gain makes the swap exact but predicts a change almost wholly in phase with the image's local pattern. A change 55% in phase predicts the swap leaves a third to a half of it.
- Hypothesis (c) is not supported as the carrier: a mid-band bump is not an exponent change, and the tails are carried by phase or by a local multiplier.

Of 48 numbered entries, about half were read in full text, the rest as abstracts, and one is unverified. The model numbers below are my own derivations, checked numerically; I did not find them in print.

## The brief's mathematical observation, checked

Setup as in the brief: one coefficient of amplitude A0, a change of relative size b at a uniform random angle. The share of the change's energy left after the swap is

```
f(b) = 2 (1 − E[cos Δφ]) / b²
E[cos Δφ] = [ (1 + b) E(k) + (1 − b) K(k) ] / π ,   k = 2√b / (1 + b)
```

K and E are the complete elliptic integrals. The closed form agrees with direct numerical integration to six decimals.

- Both limits in the brief are right: f → 1/2 as b → 0, and f → 2/b² as b → ∞.
- The middle is not monotonic: f is 0.727 (= 2 − 4/π) at b = 1, peaks at 0.779 near b = 1.07, then falls as (2/b²)(1 − 1/(2b)).
- Over a ring (all coefficients at one radial frequency) with Rayleigh image amplitudes, the peak flattens, but the level stays near one half up to b = 1.

| b | 0.1 | 0.55 | 1.0 | 1.5 | 2 | 3 | 5 | 10 |
|---|---|---|---|---|---|---|---|---|
| one coefficient, f(b) | 0.501 | 0.533 | 0.727 | 0.573 | 0.371 | 0.185 | 0.072 | 0.019 |
| ring, Rayleigh amplitudes | 0.507 | 0.529 | 0.445 | 0.331 | 0.244 | 0.141 | 0.061 | 0.018 |
| 2/b² | 200 | 6.61 | 2.00 | 0.889 | 0.500 | 0.222 | 0.080 | 0.020 |

- Removing 90% of an unrelated change needs b near 4, an added energy about 16 times the image's own in that band.
- An unrelated change giving a gain of 1.4 has b = 0.98; a gain of 1.14 has b = 0.55.

So "any added mid-frequency energy exceeding the image's own is removed by the swap whatever its phase" holds only for energy many times the image's own. It does not apply here.

I did not find the curve f(b) published. The nearest published results are entries 12 and 13 (the mean-square-error split), 15 (correlation from phase errors) and 17 (signal plus noise).

## What each reading predicts at one ring

The exact identity per coefficient (elementary; entry 12's Eq. 7 is its expectation under zero-mean, independent errors):

```
|M − X|² = (|M| − |X|)² + 2|M||X|(1 − cos Δφ)
after the swap:  |M′ − X|² = 2|X|²(1 − cos Δφ)
```

Model: the change is T = αX + N, with α a zero-phase gain and N unrelated with relative size n. Then

```
gain² = (1 + α)² + n²          FRC = (1 + α) / gain
in-phase share of the change = (α² + n²/2) / (α² + n²)
```

| Model | gain | FRC of m with x | swapped picture's correlation with x | share of the change the swap leaves | in-phase share |
|---|---|---|---|---|---|
| zero-phase gain | 1.40 | 1.000 | 1.000 | 0.00 | 1.00 |
| gain plus unrelated (α 0.226, n 0.677) | 1.40 | 0.875 | 0.919 | 0.32 | 0.55 |
| unrelated only (n 0.98) | 1.40 | 0.714 | 0.784 | 0.45 | 0.50 |
| zero-phase gain | 1.14 | 1.000 | 1.000 | 0.00 | 1.00 |
| gain plus unrelated (α 0.10, n 0.30) | 1.14 | 0.965 | 0.980 | 0.39 | 0.55 |
| unrelated only (n 0.547) | 1.14 | 0.877 | 0.921 | 0.53 | 0.50 |

These are from my simulation with Gaussian ring coefficients, 2,000,000 draws.

- A displacement is a pure phase change: amplitude part 0, the swap leaves all of it, and it sits in quadrature with the local pattern (in-phase share 0).
- So 55% in phase can mean "mostly unrelated" or "gain plus displacement". The complex coherence per channel separates them: its real part is gain, its imaginary part is displacement, and 1 − |γ|² is the incoherent share.
- By my estimate, a smooth zero-phase gain with the brief's profile gives an in-phase share above 0.85 in every channel, and near 1.00 in all but the finest.

## Sources

Entries marked PubMed: according to PubMed, retrieved through the PubMed tool, with the DOI link where PubMed returned one. "OpenAlex" means the publisher abstract as indexed at `api.openalex.org/works/doi:<DOI>`.

### 1. Phase versus amplitude

1. Oppenheim & Lim (1981). The importance of phase in signals. Proc. IEEE 69(5):529–541. [10.1109/PROC.1981.12022](https://doi.org/10.1109/PROC.1981.12022). Opened: OpenAlex. IEEE blocked the full text and three mirrors were dead.
   - Result: "in some situations many of the important features of a signal are preserved if only the phase is retained. Furthermore, under a variety of conditions, such as when a signal is of finite length, phase information alone is sufficient to completely reconstruct a signal to within a scale factor."
   - Bearing: (b) the classical basis. The scale factor is the only freedom strict phase preservation leaves.
   - Status: VERIFIED-ABSTRACT

2. Oppenheim, Lim, Kopec & Pohlig (1979). Phase in speech and pictures. Proc. ICASSP 1979, 632–637. Opened: [scan at MIT](https://dsp-group.mit.edu/wp-content/uploads/2024/11/Proc_Phase_1979.pdf), pages 632–633 read as images.
   - Result: phase-only reconstruction is whitening, "filtering with a frequency response H(u,v) = 1/|F(u,v)|". Section II: "if a signal has been filtered with a zero phase filter whose spectral characteristics are otherwise unknown, reconstruction from the phase only may be preferable to the degraded signal", better still with "a magnitude characteristic which is generally representative of the class of signals".
   - Limits: a zero-phase image's phase-only version is "a single impulse"; a steady vowel loses its features.
   - Bearing: the published form of "the swap undoes the effect"; it is what one expects if the effect is a zero-phase filter (b). The "representative magnitude" is the 1/f argument of (a), needed only when x's own amplitude is unknown.
   - Status: VERIFIED-FULLTEXT (pages 1–2 of 6)

3. Piotrowski & Campbell (1982). A demonstration of the visual importance and flexibility of spatial-frequency amplitude and phase. Perception 11(3):337–346. PMID 7167342, [10.1068/p110337](https://doi.org/10.1068/p110337). PubMed.
   - Result: "it is not only possible, but also quite efficient, for a (biological) visual system to exist with very few phase relationships among the component spatial frequencies"; yet "certain phase relationships can hinder, or completely eliminate, the recognition of visual scenes."
   - Bearing: (b) phase carries identity, but coarse phase suffices, so the eye tolerates moderate phase error.
   - Status: VERIFIED-ABSTRACT

4. Tadmor & Tolhurst (1993). Both the phase and the amplitude spectrum may determine the appearance of natural images. Vision Res 33(1):141–145. PMID 8451839, [10.1016/0042-6989(93)90067-7](https://doi.org/10.1016/0042-6989(93)90067-7). PubMed.
   - Result: "we show several cases where the global amplitude spectrum is also essential for specifying the particular content of natural images"; a realistic description "must also incorporate the particular way in which the energy is distributed across different orientations."
   - Bearing: limit on (a). Amplitude matters when oriented energy differs; a radial gain leaves that alone.
   - Status: VERIFIED-ABSTRACT

5. Morgan, Ross & Hayes (1991). The relative importance of local phase and local amplitude in patchwise image reconstruction. Biol Cybern 65:113–119. [10.1007/BF00202386](https://doi.org/10.1007/BF00202386). Opened: Springer abstract page.
   - Result: with the swap done patch by patch, large patches resemble the phase donor; with small patches "the appearance of reconstructed images was dominated by amplitude rather than phase". Low-pass filtering first strengthens amplitude dominance.
   - Bearing: limit on (b) for a 36 × 64 picture. Phase dominance is a large-field property.
   - Status: VERIFIED-ABSTRACT

6. Thomson (1999). Visual coding and the phase structure of natural scenes. Network 10(2):123–132. PMID 10378188 (PubMed returned no DOI). Also Thomson (1999), Higher-order structure in natural scenes, JOSA A 16(7):1549–1553, [10.1364/JOSAA.16.001549](https://doi.org/10.1364/JOSAA.16.001549) (OpenAlex), and Thomson (2001), Beats, kurtosis and visual coding, Network 12(3):271–287, PMID 11563530 (PubMed).
   - Result: statistics "modified so that they are sensitive to image phase structure only"; natural images "do have consistent higher-order statistical properties which distinguish them from random-phase images with the same power spectra", from "the ubiquity of edge structures". 2001: the phase-only second spectrum "can account for the observed sparseness of bandpass-filtered natural scenes".
   - Bearing: (c) the tails of band-pass statistics ride on phase, not on the power spectrum. Phase-only kurtosis is the published test.
   - Status: VERIFIED-ABSTRACT

7. Wichmann, Braun & Gegenfurtner (2006). Phase noise and the classification of natural images. Vision Res 46(8–9):1520–1529. PMID 16384589, [10.1016/j.visres.2005.11.008](https://doi.org/10.1016/j.visres.2005.11.008). PubMed; full text [here](https://www.allpsych.uni-giessen.de/karl/pdf/52.phase.pdf).
   - Result: "Even with ±120° phase noise subjects were still performing at 75% correct." "The proportion of correct answers closely followed the correlation between original and the phase noise-distorted images." Hybrids resemble the phase donor because "most natural images have similar amplitude spectra". With random phase "performance is just barely above chance".
   - Bearing: (a) names 1/f as the reason hybrids of two different images work. Observers accept large phase error, so agreement by eye is a weak test of (b).
   - Status: VERIFIED-FULLTEXT

8. Hansen & Hess (2007). Structural sparseness and spatial phase alignment in natural scenes. JOSA A 24(7):1873–1885. PMID 17728809, [10.1364/JOSAA.24.001873](https://doi.org/10.1364/JOSAA.24.001873). PubMed.
   - Result: the phase alignment needed to match structure "depends on structural sparseness, with a bias for matching structures at 6 cpd".
   - Bearing: (b), (c): how much a phase error matters depends on band and on the image's sparseness.
   - Status: VERIFIED-ABSTRACT

9. Field (1987). Relations between the statistics of natural images and the response properties of cortical cells. JOSA A 4(12):2379–2394. PMID 3430225, [10.1364/JOSAA.4.002379](https://doi.org/10.1364/JOSAA.4.002379). PubMed; full text [here](https://inc.ucsd.edu/mplab/~marni/Igert/Field_1987.pdf).
   - Result: six images; "amplitude falls off quickly by a factor of roughly 1/f (i.e., the power falls at 1/f²)", so "roughly equal energy in any given octave". "there are certainly scenes that do not show this property".
   - Bearing: (a) sets the weights. The octave around 0.2 cycles/pixel holds about a fifth of a 36 × 64 picture's energy at slope −1 (my arithmetic), so it is not negligible.
   - Status: VERIFIED-FULLTEXT

10. Tolhurst, Tadmor & Chao (1992). Amplitude spectra of natural images. Ophthalmic Physiol Opt 12(2):229–232. PMID 1408179, [10.1111/j.1475-1313.1992.tb00296.x](https://doi.org/10.1111/j.1475-1313.1992.tb00296.x). PubMed.
    - Result: 135 photographs; "relatively few images conform exactly"; "About 25% of the images… show significant curvature"; "slopes that range from −0.8 to −1.5; the average slope is −1.2".
    - Bearing: (c) a slope change must be read against this spread, and curvature is common.
    - Status: VERIFIED-ABSTRACT

11. Torralba & Oliva (2003). Statistics of natural image categories. Network 14(3):391–412. PMID 12938764 (PubMed returned no DOI). Full text [here](http://web.mit.edu/torralba/www/ne3302.pdf).
    - Result: E[|I(f,θ)|²] ≈ A_s(θ)/f^α_s(θ). Natural scenes: α = 1.98 (s.d. 0.58) horizontal, 2.02 (0.53) oblique, 2.22 (0.55) vertical, fit over 0.02–0.35 cycles/pixel. Second-order statistics alone classify scene categories at about 80%.
    - Bearing: (c) the per-image exponent varies by about ±0.5. Limit on (a): amplitude does carry category.
    - Status: VERIFIED-FULLTEXT
    - Companion: Field & Brady (1997), Vision Res 37(23):3367–3383, [10.1016/S0042-6989(97)00181-8](https://doi.org/10.1016/S0042-6989(97)00181-8): falloffs "often steeper or shallower than 1/f", "due to differences in the sparseness of local structure at different scales". VERIFIED-ABSTRACT (OpenAlex).

When amplitude does matter, collected: small patches (5), oriented energy (4), scene category (11), symmetric or zero-phase objects (2, 14), spectral resonances (2), network classifiers (41), and swaps beyond the lowest frequencies (39).

### 2. The amplitude and phase error math

12. Hsiao, Ip & Millane (2003). Effects of spectral amplitude and phase errors on interpretability of images. Proc. Image and Vision Computing New Zealand, 175–180. Opened: Wayback copy of `www-ist.massey.ac.nz/dbailey/sprg/IVCNZ/Proceedings/IVCNZ_32.pdf`.
    - Result: with σ_a² the normalised variance of the amplitude errors, Eq. (7): ⟨e²⟩ = 2[1 − ⟨cos Δφ⟩] + σ_a². "Note that the mse is the sum of two terms, one which depends only on the phase errors and the other which depends only on the amplitude errors." Energy-scaled, Eq. (12): ⟨e_s²⟩ = 2[1 − ⟨cos Δφ⟩/√(1 + σ_a²)].
    - Also: "the maximum value of e² is 4 for phase errors only, but is unbounded for large amplitude errors". Swapping in another image's amplitude "(which has a similar overall distribution of spectral amplitudes, and a similar distribution with spatial frequency) does not introduce errors that are as severe" as random amplitudes.
    - Bearing: the formula to use. Their account of hybrids is (a). They list as open the case where the "amplitudes track the overall distribution of amplitudes with spatial frequency", which is this case.
    - Status: VERIFIED-FULLTEXT

13. Millane & Hsiao (2009). The basis of phase dominance. Opt Lett 34(17):2607–2609. PMID 19724506, [10.1364/OL.34.002607](https://doi.org/10.1364/OL.34.002607). PubMed and publisher page.
    - Result: "phase dominance, in terms of exchanging the spectral amplitude and phase of two images, is simply explained by the expected mean square error." The publisher page lists a degree of phase dominance R′ = E′a/E′p of 1.78 to 2.15 for four images.
    - Bearing: (a), (b): phase dominance is a mean-square-error fact, and only a factor of about two.
    - Status: VERIFIED-ABSTRACT (the letter's equations are behind the paywall)
    - Companion: Hsiao & Millane (2007), Effects of Fourier-plane amplitude and phase errors on image reconstruction. I. Small amplitude errors, JOSA A 24(10):3180–3188, [10.1364/JOSAA.24.003180](https://doi.org/10.1364/JOSAA.24.003180): the relation "is derived for small amplitude errors and arbitrarily large phase errors". VERIFIED-ABSTRACT (OpenAlex).
    - Companion: Millane & Hsiao (2003), On apparent counterexamples to phase dominance, JOSA A 20(4):753–756, PMID 12683503, [10.1364/josaa.20.000753](https://doi.org/10.1364/josaa.20.000753) (PubMed): they "are not in fact counterexamples since the phase functions used are not independent of the true phase function". VERIFIED-ABSTRACT. Bearing: m's phase is not independent of x's, so the classical statements do not apply directly.

14. Lohmann, Mendlovic & Shabtay (1997). Significance of phase and amplitude in the Fourier domain. JOSA A 14(11):2901–2904. [10.1364/JOSAA.14.002901](https://doi.org/10.1364/JOSAA.14.002901). Opened: Optica abstract page.
    - Result: "very similar objects react radically differently" to losing phase or flattening amplitude; "great influence of symmetry".
    - Bearing: limit on any general claim, (a) and (b) alike.
    - Status: VERIFIED-ABSTRACT

15. Lunin & Woolfson (1993). Mean phase error and the map-correlation coefficient. Acta Cryst D49:530–533. PMID 15299489, [10.1107/S0907444993005852](https://doi.org/10.1107/S0907444993005852). PubMed.
    - Result: the two "are directly related and that given the individual phase errors the map correlation coefficient may be found without the need to calculate a map".
    - Bearing: the crystallographic statement that an amplitude-restored picture correlates with the original as the amplitude-weighted mean of cos Δφ.
    - Status: VERIFIED-ABSTRACT

16. Koho, Tortarolo, Castello, Deguchi, Diaspro & Vicidomini (2019). Fourier ring correlation simplifies image restoration in fluorescence microscopy. Nat Commun 10:3103. PMID 31308370, PMC6629685, [10.1038/s41467-019-11024-z](https://doi.org/10.1038/s41467-019-11024-z). PubMed full text.
    - Result: Eq. (1): FRC₁₂(r_i) = Σ F₁(r)·F₂(r)* / √(Σ F₁²(r) · Σ F₂²(r)), sums over the ring r ∈ r_i.
    - Bearing: the per-ring measurement that separates a zero-phase gain from an unrelated change.
    - Status: VERIFIED-FULLTEXT
    - Origins, abstracts only (PubMed): van Heel & Schatz (2005), PMID 16125414, [10.1016/j.jsb.2005.05.009](https://doi.org/10.1016/j.jsb.2005.05.009); Banterle et al. (2013), PMID 23684965, [10.1016/j.jsb.2013.05.004](https://doi.org/10.1016/j.jsb.2013.05.004).

17. Gudbjartsson & Patz (1995). The Rician distribution of noisy MRI data. Magn Reson Med 34(6):910–914. PMID 8598820, [10.1002/mrm.1910340618](https://doi.org/10.1002/mrm.1910340618). PubMed.
    - Result: "The noise characteristics in phase images are also studied and shown to be very different from those of the magnitude images"; both are "nearly Gaussian for SNR larger than two".
    - Bearing: the nearest published statement of the small-b limit, where a small added change splits into a magnitude part and a phase part. The split itself (phase s.d. near σ/A) is from memory; the full text was blocked.
    - Status: VERIFIED-ABSTRACT

### 3. Reconstruction and uniqueness

18. Hayes, Lim & Oppenheim (1980). Signal reconstruction from phase or magnitude. IEEE Trans ASSP 28(6):672–680. [10.1109/TASSP.1980.1163463](https://doi.org/10.1109/TASSP.1980.1163463). Full text [here](https://dsp-group.mit.edu/wp-content/uploads/2024/11/signrecons_1980.pdf).
    - Result: "Theorem 1: Let x[n] and y[n] be two finite length sequences whose z-transforms have no zeros in reciprocal pairs or on the unit circle. If θx(ω) = θy(ω) for all ω, then x[n] = βy[n] for some positive constant β."
    - Bearing: (b) read literally allows only a contrast scaling.
    - Status: VERIFIED-FULLTEXT

19. Hayes (1982). The reconstruction of a multidimensional sequence from the phase or magnitude of its Fourier transform. IEEE Trans ASSP 30(2):140–154. [10.1109/TASSP.1982.1163863](https://doi.org/10.1109/TASSP.1982.1163863). Opened: OpenAlex, plus Hayes's 1981 MIT thesis [here](https://dsp-group.mit.edu/wp-content/uploads/2024/11/MHayes1981.pdf), Theorems 4.5 and 4.6.
    - Result: abstract: "a large class of sequences are shown to be recoverable from their phase or magnitude". Thesis Theorem 4.6, paraphrased from a rough scan: a multidimensional sequence of support N with no non-trivial symmetric factors is fixed to within a positive scale factor by the phase of its M-point DFT when M ≥ 2N − 1.
    - Bearing: (b) needs its grid stated. On the picture's own grid any circular zero-phase filter keeps the phase. On a grid padded to 2N − 1 only βx does. A non-trivial phase-preserving change can only be approximate.
    - Status: VERIFIED-ABSTRACT (paper), VERIFIED-FULLTEXT (thesis theorems)

20. Logan (1977). Information in the zero crossings of bandpass signals. Bell Syst Tech J 56(4):487–510. [10.1002/j.1538-7305.1977.tb00522.x](https://doi.org/10.1002/j.1538-7305.1977.tb00522.x). Opened: OpenAlex.
    - Result: "the zero crossings of h determine h within a multiplicative constant"; "It is then sufficient that the band be less than an octave in width"; yet recovery "appears to be very difficult and impractical."
    - Bearing: (b) in local form. Within one octave the sign pattern fixes the band up to a constant, and a positive smooth multiplier keeps every zero crossing.
    - Status: VERIFIED-ABSTRACT

21. Curtis, Oppenheim & Lim (1985). Signal reconstruction from Fourier transform sign information. IEEE Trans ASSP 33(3):643–657. [10.1109/TASSP.1985.1164589](https://doi.org/10.1109/TASSP.1985.1164589). Opened: OpenAlex, plus the 1984 ICASSP paper in full [here](https://dsp-group.mit.edu/wp-content/uploads/2024/11/SignalRecon_1984.pdf).
    - Result: 2-D signals are "uniquely specified to within a scale factor" by the sign of the real part of the transform under stated conditions; "most two-dimensional signals can in fact be reconstructed to within a scale factor from only one bit of FT phase".
    - Bearing: (b) one bit of phase fixes the picture; the amplitude freedom is one scale.
    - Status: VERIFIED-ABSTRACT (journal), VERIFIED-FULLTEXT (1984 paper)

22. Mallat (1991). Zero-crossings of a wavelet transform. IEEE Trans Inf Theory 37(4):1019–1033. [10.1109/18.86995](https://doi.org/10.1109/18.86995). Opened: OpenAlex.
    - Result: the representation is "stabilized by keeping the value of the wavelet transform integral between each pair of consecutive zero-crossings".
    - Bearing: zero crossings plus the amplitude between them is the stable code. A positive multiplier changes only the second part, which is the freedom (b) leaves.
    - Status: VERIFIED-ABSTRACT

23. Marr & Hildreth (1980). Theory of edge detection. Proc R Soc Lond B 207:187–217. PMID 6102765, [10.1098/rspb.1980.0020](https://doi.org/10.1098/rspb.1980.0020). PubMed.
    - Result: zero crossings of ∇²G*I at several scales; "evidence is given that this representation is complete."
    - Bearing: as Logan; the completeness claim is qualified by entry 22.
    - Status: VERIFIED-ABSTRACT

### 4. Local phase and features

24. Morrone & Owens (1987). Feature detection from local energy. Pattern Recognit Lett 6(5):303–313. [10.1016/0167-8655(87)90013-4](https://doi.org/10.1016/0167-8655(87)90013-4).
    - Only the bibliographic record resolved; the publisher page refused and the index holds no abstract.
    - Status: UNVERIFIED

25. Morrone & Burr (1988). Feature detection in human vision: a phase-dependent energy model. Proc R Soc Lond B 235:221–245. [10.1098/rspb.1988.0073](https://doi.org/10.1098/rspb.1988.0073). Opened: OpenAlex.
    - Result: features are "the points where the Fourier components of the waveform come into phase with each other. At these points 'local energy' is maximal"; even filters mark lines, odd filters edges.
    - Bearing: (b) feature position and type are set by phase alignment, which a positive zero-phase gain keeps.
    - Status: VERIFIED-ABSTRACT

26. Kovesi (1999). Image features from phase congruency. Videre 1(3). Opened: Wayback copy of `www.cs.rochester.edu/~brown/Videre/001/articles/v1n3001.pdf`. Also Kovesi (1999), Phase preserving denoising of images, DICTA'99, [here](https://www.peterkovesi.com/papers/denoise.pdf).
    - Result: phase congruency is "a dimensionless quantity that is invariant to changes in image brightness or contrast". The denoiser works by "shrinking the magnitudes of the filter response vectors appropriately, while leaving the phase unchanged".
    - Bearing: answers what survives a change of local amplitude with local phase kept: feature location and type. Under (b), the phase congruency maps of x and m agree.
    - Status: VERIFIED-FULLTEXT (both)

27. Felsberg & Sommer (2001). The monogenic signal. IEEE Trans Signal Process 49(12):3136–3144. [10.1109/78.969520](https://doi.org/10.1109/78.969520). Full text [here](https://math.ucdavis.edu/~saito/data/phase2/monogenic.pdf).
    - Result: "the local phase is invariant with respect to the local energy of the signal but changes if the local structure varies. The local amplitude is invariant with respect to the local structure but represents the local energy."
    - Bearing: (b) in local form, amplitude as energy and phase as structure; an isotropic alternative to the log-Gabor bank.
    - Status: VERIFIED-FULLTEXT

28. Fleet & Jepson (1990). Computation of component image velocity from local phase information. IJCV 5(1):77–104. [10.1007/BF00056772](https://doi.org/10.1007/BF00056772). Opened: [author abstract page](https://www.cs.toronto.edu/~fleet/research/Papers/ijcv90.html). Also Fleet & Jepson (1993), Stability of phase information, IEEE PAMI 15(12):1253–1268, [10.1109/34.250844](https://doi.org/10.1109/34.250844), full text [here](https://www.cs.toronto.edu/~fleet/research/Papers/stability.pdf).
    - Result: displacement is read from "the local first-order behavior of surfaces of constant phase"; "because phase is amplitude invariant, the measurements are robust with respect to smooth shading and lighting variations".
    - Bearing: the sub-pixel displacement in the brief is a pure phase change. The swap cannot touch it, and it lowers the in-phase share without being unrelated.
    - Status: VERIFIED-ABSTRACT (1990), VERIFIED-FULLTEXT (1993)

29. Wang & Simoncelli (2004). Local phase coherence and the perception of blur. NIPS 16. Full text [here](https://www.cns.nyu.edu/pub/eero/wang03a.pdf).
    - Result: "when an image is blurred through convolution with a symmetric linear filter, the phase information in the (global) Fourier transform domain does not change at all. But we show that this is not true for local phase information."
    - Bearing: caution for (b). A zero-phase gain keeps global phase exactly yet shifts local phase relations near features, so the global and local tests are different tests.
    - Status: VERIFIED-FULLTEXT

30. Wang & Simoncelli (2005). Translation insensitive image similarity in complex wavelet domain. Proc. ICASSP 2005, II:573–576. [10.1109/ICASSP.2005.1415469](https://doi.org/10.1109/ICASSP.2005.1415469). Full text [here](https://www.cns.nyu.edu/pub/lcv/wang05b.pdf).
    - Result: Eq. (5) factors the index into a magnitude term and a phase term:
      ```
      [2Σ|c_x||c_y| + K] / [Σ|c_x|² + Σ|c_y|² + K]  ×  [2|Σ c_x c_y*| + K] / [2Σ|c_x c_y*| + K]
      ```
      "The first component is completely determined by the magnitudes of the coefficients"; the second "is fully determined by the consistency of phase changes". "Consistent phase shift of all coefficients does not change the structure of the local image feature." A 10% magnitude gain lowers the index "from 1 to 0.9955".
    - Bearing: a published local formula for amplitude against phase. Its second factor separates a coherent displacement (factor 1) from scrambled phase (below 1).
    - Status: VERIFIED-FULLTEXT
    - Companion: Wang, Bovik, Sheikh & Simoncelli (2004), IEEE TIP 13(4):600–612, [10.1109/TIP.2003.819861](https://doi.org/10.1109/TIP.2003.819861), [reprint](https://www.cns.nyu.edu/pub/eero/wang03-reprint.pdf): structure is defined "independent of the average luminance and contrast". VERIFIED-FULLTEXT, though the equations were lost in text extraction.

### 5. Scale mixtures and marginal statistics

31. Wainwright & Simoncelli (2000). Scale mixtures of Gaussians and the statistics of natural images. NIPS 12:855–861. Full text [here](https://proceedings.neurips.cc/paper/1999/file/6a5dfac4be1502501489fc0f5a24b667-Paper.pdf).
    - Result: "A random vector Y is a Gaussian scale mixture (GSM) if Y =d zU"; "the normalized variable Y/z formed by component-wise division is Gaussian-distributed"; "the histograms of normalized coefficients are nearly Gaussian".
    - Bearing: (c) a positive smooth multiplier field s gives (zs)U, the same family. The normalised signal U is untouched; only the multiplier's distribution, hence the tails, moves.
    - Status: VERIFIED-FULLTEXT. The text gives no kurtosis formula; kurtosis = 3E[z²]/E[z]² for a variance multiplier z is my derivation.

32. Portilla, Strela, Wainwright & Simoncelli (2003). Image denoising using scale mixtures of Gaussians in the wavelet domain. IEEE TIP 12(11):1338–1351. [10.1109/TIP.2003.818640](https://doi.org/10.1109/TIP.2003.818640). Full text [here](https://www.cns.nyu.edu/pub/lcv/portilla03-preprint-corrected.pdf).
    - Result: "x =d √z u"; "the density of the log coefficient magnitude, log|x|, may be written as a convolution of the densities of log|u| and log z".
    - Bearing: (c) a testable signature. Under a multiplier field, the log-magnitude histogram of each band of m is that of x convolved with the density of log s.
    - Status: VERIFIED-FULLTEXT

33. Schwartz & Simoncelli (2001). Natural signal statistics and sensory gain control. Nat Neurosci 4(8):819–825. [10.1038/90526](https://doi.org/10.1038/90526). Full text [here](https://www.cns.nyu.edu/pub/lcv/schwartz01-reprint.pdf).
    - Result: var(L1|L2) = wL2² + σ² (Eq. 1); dividing, R1 = L1²/(wL2² + σ²) (Eq. 2), removes the dependency; "no such dependency is observed when the input consists of white noise".
    - Bearing: (c) ties the tails to a local gain, and says the normalised signal is what a gain-controlled cell keeps.
    - Status: VERIFIED-FULLTEXT

34. Ruderman & Bialek (1994). Statistics of natural images: scaling in the woods. Phys Rev Lett 73(6):814–817. [10.1103/PhysRevLett.73.814](https://doi.org/10.1103/PhysRevLett.73.814). Opened: [scan](https://www.princeton.edu/~wbialek/our_papers/ruderman+bialek_94.pdf), pages read as images.
    - Result: spectrum A/k^(2−η), η = 0.19 ± 0.01. "The power spectrum by itself does not tell us very much about the statistics of natural images". After division by the local standard deviation "the histogram of pixel values has Gaussian tails"; "maps of the local variance reveal 'ghosts' of objects."
    - Bearing: (c) the tails come from the local-variance field, not from the exponent.
    - Status: VERIFIED-FULLTEXT

35. Mallat (1989). A theory for multiresolution signal decomposition: the wavelet representation. IEEE PAMI 11(7):674–693. [10.1109/34.192463](https://doi.org/10.1109/34.192463). Full text [here](https://www.di.ens.fr/~mallat/papiers/MallatTheory89.pdf).
    - Result: detail histograms follow h(u) = K e^(−(|u|/α)^β) (Eq. 44), from seven images at four resolutions.
    - Bearing: (c) fit the two parameters to x and m. A pure gain moves the scale α only; a tail change moves the shape β.
    - Status: VERIFIED-FULLTEXT

36. Field (1994). What is the goal of sensory coding? Neural Comput 6(4):559–601. [10.1162/neco.1994.6.4.559](https://doi.org/10.1162/neco.1994.6.4.559). Opened: OpenAlex.
    - Result: "the signature for a sparse code is found in the fourth moment of the response distribution (i.e., the kurtosis)"; "the structure of the image that allows sparse coding is found in the phase spectrum of the image."
    - Bearing: ties (c) to (b). Kurtosis is phase-borne, so a phase-preserving change should move it little.
    - Status: VERIFIED-ABSTRACT

37. Simoncelli & Adelson (1996). Noise removal via Bayesian wavelet coring. Proc. ICIP 1996, I:379–382. [10.1109/ICIP.1996.559512](https://doi.org/10.1109/ICIP.1996.559512). Full text [here](https://www.cns.nyu.edu/pub/eero/simoncelli96c.pdf).
    - Result: subbands are "significantly non-Gaussian"; an example band has kurtosis 9.8 against 2.9 for Gaussian noise.
    - Bearing: (c) a "small rise" in kurtosis should be read against values near 10.
    - Status: VERIFIED-FULLTEXT (skimmed)
    - Companion: Baddeley (1996), Network 7(2):409–421, [10.1088/0954-898X_7_2_021](https://doi.org/10.1088/0954-898X_7_2_021): kurtotic outputs arise "simply because natural images have variable local intensity variance". VERIFIED-ABSTRACT (OpenAlex).

38. Portilla & Simoncelli (2000). A parametric texture model based on joint statistics of complex wavelet coefficients. IJCV 40(1):49–70. [10.1023/A:1026553619983](https://doi.org/10.1023/A:1026553619983). Full text [here](https://www.cns.nyu.edu/pub/eero/portilla99-reprint.pdf).
    - Result: four groups, 710 parameters:
      1. Marginal statistics: pixel mean, variance, skew, kurtosis and range; skew and kurtosis of the low-pass bands.
      2. Raw coefficient correlations: "the salient spatial frequencies and the regularity".
      3. Coefficient magnitude correlations: "structures in images (e.g., edges, bars, corners), and 'second order' textures".
      4. Cross-scale phase statistics, which "distinguish edges from lines".
    - Also: "removal of any one group of parameters leads to synthesis failures for some textures."
    - Bearing: a ready four-way ledger. Tails are group 1, the spectral gain and exponent group 2, the local-amplitude field group 3, phase group 4. Hypothesis (b) predicts group 4 unchanged once normalised by the magnitudes.
    - Status: VERIFIED-FULLTEXT

### 6. Deep networks

39. Yang & Soatto (2020). FDA: Fourier domain adaptation for semantic segmentation. CVPR 2020. [arXiv:2004.05498](https://arxiv.org/abs/2004.05498).
    - Result: "the low-level spectrum (amplitude) can vary significantly without affecting the perception of high-level semantics". Only a low-frequency window is swapped: "as β increases to 1.0, the image x_{s→t} approaches the target image x_t, but also exhibits visible artifacts… We set β ≤ 0.15".
    - Bearing: limit on (a). A full amplitude swap from another image is not benign; only the lowest frequencies are.
    - Status: VERIFIED-FULLTEXT

40. Xu, Zhang, Zhang, Wang & Tian (2021). A Fourier-based framework for domain generalization. CVPR 2021. [arXiv:2105.11120](https://arxiv.org/abs/2105.11120).
    - Result: "the Fourier phase information contains high-level semantics and is not easily affected by domain shifts"; augmentation by "amplitude mix which linearly interpolates between the amplitude spectrums of two images".
    - Bearing: (b) as a working assumption: an amplitude-only change is a change of domain, not of content.
    - Status: VERIFIED-ABSTRACT (full text downloaded, searched only)

41. Chen, Peng, Ma, Li, Du & Tian (2021). Amplitude-phase recombination: rethinking robustness of convolutional neural networks in frequency domain. ICCV 2021. [arXiv:2108.08487](https://arxiv.org/abs/2108.08487).
    - Result: after exchanging amplitude spectra "the prediction of CNN is also transformed with the label of the amplitude spectrum", while "humans could still observe the object structure".
    - Bearing: a network can be far more amplitude-sensitive than an observer, so a model's indifference is not automatic.
    - Status: VERIFIED-FULLTEXT (introduction and method)

42. Baradad, Wulff, Wang, Isola & Torralba (2021). Learning to see by looking at noise. NeurIPS 2021. [arXiv:2106.05963](https://arxiv.org/abs/2106.05963).
    - Result: pictures built from a 1/f-type spectrum plus wavelet marginals train weak features: ImageNet linear transfer 35.28 against 67.50 for real images. "while an exponent α ∈ [1.4, 1.7] seems to benefit performance, the correlation is weak".
    - Bearing: (c) the exponent and the marginals carry little of what matters.
    - Status: VERIFIED-FULLTEXT

43. Kadkhodaie, Guth, Simoncelli & Mallat (2024). Generalization in diffusion models arises from geometry-adaptive harmonic representations. ICLR 2024. [arXiv:2310.02557](https://arxiv.org/abs/2310.02557).
    - Result: two denoisers "trained on non-overlapping subsets of a dataset learn nearly the same score function" when the set is large enough; the bias holds "even when trained on image classes where that basis is suboptimal".
    - Bearing: the denoiser's indifference in the brief is the expected outcome for a modest change of training set. It cannot separate (a), (b) and (c).
    - Status: VERIFIED-ABSTRACT

44. Mohan, Kadkhodaie, Simoncelli & Fernandez-Granda (2020). Robust and interpretable blind image denoising via bias-free convolutional neural networks. ICLR 2020. [arXiv:1906.05478](https://arxiv.org/abs/1906.05478).
    - Result: a bias-free network "is locally homogeneous, and consequently invariant to scaling: rescaling the input by a constant value simply rescales the output by the same amount".
    - Bearing: if the denoiser is bias-free, the 17% contrast rise is invisible to it by construction.
    - Status: VERIFIED-FULLTEXT (passage)

### 7. Serotonergic psychedelics, briefly

45. Michaiel, Parker & Niell (2019). A hallucinogenic serotonin-2A receptor agonist reduces visual response gain and alters temporal dynamics in mouse V1. Cell Rep 26(13):3475–3483.e4. PMID 30917304, PMC6559379, [10.1016/j.celrep.2019.02.104](https://doi.org/10.1016/j.celrep.2019.02.104). PubMed full text.
    - Result: DOI "leads to a net reduction in visual response amplitude and surround suppression in primary visual cortex, as well as disrupted temporal dynamics. However, basic retinotopic organization, tuning properties, and receptive field structure remain intact." Also "no change in the distribution of spatial frequency preference for responsive cells".
    - Bearing: in mouse V1 the measured change is gain and surround, not tuning or position. That is closer to (b) than to an image-independent pattern.
    - Status: VERIFIED-FULLTEXT

46. Swanson, Jungers, Varghese, Cullen, Evans, Nielson & Schallmo (2024). Enhanced visual contrast suppression during peak psilocybin effects. J Vis 24(12):5. PMID 39499526, [10.1167/jov.24.12.5](https://doi.org/10.1167/jov.24.12.5). PubMed.
    - Result: 25 mg psilocybin, n = 6: participants "reported stronger surround suppression of perceived contrast compared to placebo".
    - Bearing: opposite in sign to entry 45, with no spatial-frequency breakdown. Not decisive.
    - Status: VERIFIED-ABSTRACT

47. Bressloff, Cowan, Golubitsky, Thomas & Wiener (2001). Geometric visual hallucinations, Euclidean symmetry and the functional architecture of striate cortex. Phil Trans R Soc B 356:299–330. PMID 11316482, [10.1098/rstb.2000.0769](https://doi.org/10.1098/rstb.2000.0769). PubMed.
    - Result: form constants "essentially correspond to combinations of plane waves" in V1 coordinates, at multiples of a hypercolumn width.
    - Bearing: the image-independent pole. A narrow-band pattern unrelated to the image predicts FRC = 1/gain in its band, the opposite of (b).
    - Status: VERIFIED-ABSTRACT

48. Suzuki, Roseboom, Schwartzman & Seth (2017). A Deep-Dream virtual reality platform for studying altered perceptual phenomenology. Sci Rep 7:15982. PMID 29167538, [10.1038/s41598-017-16316-2](https://doi.org/10.1038/s41598-017-16316-2). PubMed.
    - Result: network-altered natural video gives "visual phenomenology qualitatively similar to classical psychedelics".
    - Bearing: the abstract reports no spectral or phase analysis.
    - Status: VERIFIED-ABSTRACT

I found no published analysis of simulated hallucinations by amplitude spectrum, phase or image statistics. A PubMed search for psilocybin, LSD or hallucinogen with "spatial frequency" returned five records, none on the question.

## Where the brief and the literature disagree

1. **The observation's use.** Its limits are right, but the curve peaks near b = 1, and a gain of 1.4 caps an unrelated change at b ≈ 1. The swap then leaves about half.
2. **Swap against 55%.** "The swap undoes the effect" and "55% in phase" cannot both hold under one mechanism. The table above gives the numbers each implies.
3. **(b) read literally.** By Hayes, the same phase at all frequencies means βx. The useful form is a zero-phase filter on the picture's own grid, held approximately.
4. **Agreement by eye.** Observers still classify at 75% with ±120° of phase noise (entry 7), so "almost exactly like x" by eye does not bound the phase part.
5. **Dependence on the start.** Phase-dominance results assume independent phases (entry 13). A descent started at x inherits x's phase wherever the model is indifferent. A metamer from another start is the control.
6. **Slope.** "Slope barely changes" says little about (c). The gain is a bump, not a power law, and slopes vary from −0.8 to −1.5 between images.
7. **The denoiser.** Its indifference is the published expectation (entries 43, 44), not evidence for a hypothesis.

## What the literature predicts for our case

The published math makes the swap an exact projection (entry 12, Eq. 7; entry 15). It deletes the amplitude part of m − x and keeps the phase part. No 1/f assumption enters.

- (a) Not supported in the brief's form. At gains of 1.14 to 1.4 an unrelated change has b ≤ 1, where the swap leaves about half of it. A weaker (a) is supported: agreement by eye is a poor test, because observers accept large phase error.
- (b) Supported only as an approximation. Read literally it allows a contrast scaling (Hayes) or a zero-phase filter (Oppenheim 1979). A zero-phase filter predicts a change almost wholly in phase with the local pattern; the reported 55% contradicts that.
- (c) Not supported as the carrier. A mid-band bump is not an exponent change, and tails are phase-borne (Thomson; Field 1994) or multiplier-borne (scale mixtures).

The consistent reading is a mixture: a zero-phase gain, a displacement, and an incoherent remainder.

The discriminating measurement, per frequency ring:

```
FRC(f) = Re Σ M X* / sqrt( Σ|M|² · Σ|X|² )
```

- zero-phase gain: 1.00 in every ring
- unrelated change: 1/gain, so 0.88 at the coarsest scale and 0.71 at the peak
- the 55% mixture: 0.965 and 0.875

The formula for amplitude against phase, exact, the two parts summing to the whole change:

```
Σ|M − X|² = Σ(|M| − |X|)² + Σ 2|M||X|(1 − cos Δφ)
```

Locally, use the two factors of CW-SSIM Eq. (5), or the complex coherence per channel. For (c), compare band kurtosis of x with that of the swapped picture.

Unverified: the f(b) curve and the model numbers are my own derivations, checked numerically but not found in print.

## Not verified

- **Morrone & Owens 1987:** content not read.
- **Oppenheim & Lim 1981:** abstract only. The 1979 precursor stands in for the argument.
- **Millane & Hsiao 2009:** equations not read; the R′ values come from the publisher's page.
- **From memory, never opened:**
  - Sim 1959 and 1960 (Acta Cryst), on the phase of a known plus a random structure factor.
  - Ramachandran & Srinivasan 1961 (Nature), the crystallographic swap.
  - Rice 1948, sine wave plus noise.
  - The σ/A phase noise in entry 17.
  - The SSIM equations.
- **Indexed abstracts, not publisher pages:** entries 1, 19–22, 25, 36 and the OpenAlex companions.
- **Ni & Huo 2007** (Stat Probab Lett 77:447–454, [10.1016/j.spl.2006.08.025](https://doi.org/10.1016/j.spl.2006.08.025)): abstract only partly captured, so I left it out of the argument.
- **My own, numerically checked only:** the exact identity as used, f(b), the ring averages, the in-phase share formula, the three-model table, the kurtosis formula for a scale mixture, and the 0.85 estimate for a zero-phase gain.

## The numeric checks

Three standalone scripts, no project data, run with the repository's Python. They are kept beside this chapter:

- [one coefficient](09-amplitude-phase-and-the-swap--one-coefficient.py): f(b) by the midpoint rule, its two series, the peak near b = 1.07
- [a ring, three models](09-amplitude-phase-and-the-swap--a-ring.py): Gaussian ring coefficients, 2,000,000 draws (seed 0; the draw is the method), the amplitude and phase parts summing to one
- [the closed form](09-amplitude-phase-and-the-swap--closed-form.py): the elliptic-integral form against direct integration
