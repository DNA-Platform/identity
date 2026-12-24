# Theories of hallucination, serotonin in visual cortex, and image statistics: what is published

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-23, for the last step of Sprint 35 (the invariants), as one of four literature reviews made side by side, each from a brief written before the measurements were finished. 75 sources opened. Every source is marked by how far it was opened: VERIFIED-FULLTEXT, VERIFIED-ABSTRACT or UNVERIFIED. Kept as written, less its temporary file paths.
- **the question, Doug's (2026-12-23):** *"Search for related theories - of hallucination (like Cowan and Ermentrout etc... but many others) or other ways invariants like this crop up. We might be able to make a simple theory of what property a hallucination might be invariant too."*
- **used in:** [What the four pictures share](../research-notes/12-what-the-four-pictures-share.md) and the reports [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf) (the theory, 2026-12-25) and [its data](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants-data.pdf) (which had the first name until then).

---

**How to read it, now that the measurements are in.**

- "The brief" is what the review was given (below). H1, H2, H3 are his three examples: tails or the exponent; a change that keeps phase; a metamer as a more general change to a network. "The model" is the twin.
- **The brief's numbers were early ones.** ×1.37 and ×0.85 were fifths sorted on the response at knob 0, which regression to the mean also favours. Sorted on the mean of the two conditions, by thirds: ×1.28, ×1.07, ×0.90. The population's mean response rises ×1.05. The gain by ring peaks at 1.33.
- **Its three worries, and what was done.** Regression to the mean: the symmetric sort, as it asked. The swap as a lenient test: the phase part was measured directly (the swap leaves 47.9% of the change; another image's change 46.6%). The denoiser fact: a control painter was trained with unrelated changes added, and it paints the same airplane too.
- **H2's linear form is not what the twin's pictures show.** A filter with a real, positive gain keeps Fourier phase, so the swap would undo it completely; about half of the change is left. H1's exponent is kept, but an unrelated change keeps it too. For H3 the controls were made: the cells' fixed shift gives a picture like DOI's (cosine 0.59), the same change with the cells shuffled does not (0.00).
- **Two sources read again in full by me** (PubMed Central): Michaiel et al. 2019 and Watakabe et al. 2009; the chapter of the notes quotes them. Azimi et al. 2020 and Barzan et al. 2024 I read as abstracts in PubMed.

## The brief's statement of the situation

Written generic on purpose, so that no search carried a name or a project detail; "the lead scientist" is Doug. Its numbers are the early ones named above.

> A neural-network model of mouse primary visual cortex (V1), trained on two-photon recordings made before and after the 5-HT2A agonist DOI, has an input "knob" for DOI. Facts measured on the model:
> - Turning the knob from 0 to 1 changes each cell's predicted response mostly in magnitude: weakly driven cells gain (about x1.37 in the least driven fifth), strongly driven cells lose (about x0.85 in the most driven fifth); within a cell the response to its best images grows most; most cells keep their preferred orientation, spatial period and position; the most exciting image of a cell is the same at knob 0 and 1. About half of the knob's change in activity is the same for every image (a fixed per-cell shift).
> - The model metamer of that change (the picture that, seen at knob 0, evokes the activity the photograph evokes at knob 1) is the photograph with added fine texture where the photograph has its edges, running along its lines, plus a small coherent displacement, and about 17% more contrast. Its amplitude spectrum is the photograph's times a smooth gain peaking near x1.4 at one band of spatial frequency. The slope of the 1/f spectrum is unchanged on average; the kurtosis of fine detail rises a little. Putting the photograph's Fourier amplitude back while keeping the metamer's phase gives back the photograph. An image-denoising network trained on these pictures behaves like one trained without them.
>
> The lead scientist wants "a simple theory of what property a hallucination might be invariant to", and offers examples to evaluate: "What if hallucinations are all changes in the tails or in an exponent of 1/f? What if there is a general change that preserves phase in the frequency domain? What if a metamer of a nervous system represents a much more general change to a neural network?" Search for related theories of hallucination and other places where invariants like these appear.

## The review

## The answer first

- **Below the instability with a stimulus: yes, the linear gain is published.** A neural field returns the input times `1/(1 − μ·ω̂(ξ))`. For an even kernel that is a real, positive, band-pass gain, so Fourier phase is kept (that last step is my inference). The explicit statement is Tamekue, Prandi & Chitour (2024), entry 1.12, not the classic papers.
- The same paper gives the linear response to a step edge: a damped oscillation parallel to the edge. That is the model's "texture where the photograph has edges, running along its lines".
- "Gain changes, tuning stays" is the established picture in awake animals. Three qualifications: the net change in recordings is a fall, the sign depends on firing rate in three sources, and older LSD work under anaesthesia reports tuning changes in some cells.
- **No published analysis of psychedelic percepts by spatial frequency, 1/f slope or kurtosis exists that I could find.** The nearest is one short paper on one artist's drawings (3.8).
- Every "1/f exponent" result under psychedelics is a temporal spectrum of EEG, MEG or fMRI, or a connectome-harmonic spectrum. None is connected to image statistics of percepts.
- The computational models split cleanly on what they keep of the input (section 4). The ones meant for psychedelics transform the image that is there.

## Where the brief and the sources disagree

1. **Timmermann 2019 and 2023 report no change of the aperiodic exponent.** 2019 reports less power in the fractal component below 30 Hz. 2023 uses the decomposition only to remove the 1/f part. The LSD exponent numbers are in 5.1 and 5.7.
2. "Evans" in the older LSD list is probably Evarts (1955). That paper and Fox & Dray (1979) have no abstracts, so their content is unverified.
3. "Tuning stays" has exceptions: anaesthetised cat under LSD (2.8), and larger peripheral receptive fields under DMT in human fMRI (3.6).
4. Sign. Awake recordings report a net fall in evoked amplitude (2.1, 2.2, 2.4). The model's picture change is a rise in contrast. Human reports side with the rise (3.1). The model's population mean from knob 0 to 1 should be stated beside the +17%.
5. The classic pattern-formation papers do not treat a stimulus below the instability. Ermentrout & Cowan mention external stimuli in one sentence of their discussion.
6. Published stimulus-biased hallucinations are orthogonal to the stimulus (1.9, 1.11). The model's texture runs along the lines, which is the linear regime's signature, not the near-threshold one.
7. Surround suppression falls in cortex (2.1, 3.4), rises in perception (3.5), and is unchanged at low LSD dose (3.5). Unresolved.

## Three worries, each with its correction

- **Regression to the mean.** "Weak gain, strong lose" is what sorting cells on the before-measure produces by itself.
  - Correction: sort on the mean of the knob at 0 and at 1, or on held-out images, then recompute ×1.37 and ×0.85.
  - Where it stands: the phrase appears nowhere in the full texts of 2.1, 2.3 or 2.4. For the model I cannot tell from the brief.
- **The amplitude swap is a lenient test.** Recognition survives with "very few phase relationships" (6.3), so a recognisable photograph does not show exact phase.
  - Correction: measure the phase difference per frequency directly, and the narrow-band kurtosis after the swap (kurtosis within one band narrow in frequency and orientation).
- **The denoiser fact is the expected outcome.** Two denoisers trained on different large sets learn nearly the same function anyway (6.11).
  - Correction: train on a control set with the same added band energy but shuffled phase. If that denoiser also behaves the same, the test cannot see the difference.

## How to read the entries

- `VERIFIED-FULLTEXT`: I had the full text and read the passages quoted, found by search. I did not read every paper end to end.
- `VERIFIED-ABSTRACT`: I read the abstract in the record named.
- `UNVERIFIED`: bibliographic record only, or not opened.
- Quotation marks hold only text I read. Entries with a PMID or PMC link are according to PubMed and PMC records; each carries its DOI link.
- H1, H2, H3 are Doug's three example hypotheses. Inferences marked "mine" are not in the source.

## 1. Pattern-formation theories of geometric hallucinations

Mechanism: excitability raised, or inhibition lowered, past a Turing instability. Symmetry: the Euclidean group E(2), with a shift-twist action once orientation is included. Wavelength: the shortest wave vectors at the instability, multiples of the hypercolumn width in human V1.

1.1 Ermentrout & Cowan (1979). *A mathematical theory of visual hallucination patterns.* Biol Cybern 34:137–150. PMID 486593 · [doi](https://doi.org/10.1007/BF00336965) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/486593/) and a PDF copy held by the session · `VERIFIED-FULLTEXT`
- Says: "Neuronal activity in a two-dimensional net is analyzed in the neighborhood of an instability." In the text: "We assert that an increase in cortical excitability is necessary for the onset of hallucinosis." Stimuli appear once: "external stimuli and initial conditions will play an important role in pattern selection".
- Bears on H2: no treatment of a stimulus below the instability.

1.2 Bressloff, Cowan, Golubitsky, Thomas & Wiener (2001). *Geometric visual hallucinations, Euclidean symmetry and the functional architecture of striate cortex.* Phil Trans R Soc Lond B 356:299–330. PMID 11316482 · [doi](https://doi.org/10.1098/rstb.2000.0769) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/11316482/) · `VERIFIED-ABSTRACT`
- Says: form constants are "combinations of plane waves, the wavelengths of which are integral multiples of the width of a human Hubel-Wiesel hypercolumn, ca. 1.33-2 mm". Connectivity is "invariant under the action of the planar Euclidean group E(2)" with "shift-twist invariance". Planforms emerge "when our model V1 dynamics become unstable under the presumed action of hallucinogens or flickering lights".
- Bears on H2: the abstract covers only the unstable regime. Mouse V1 has no orientation columns (background, not checked here), so the hypercolumn wavelength does not carry over as it stands.

1.3 Bressloff, Cowan, Golubitsky, Thomas & Wiener (2002). *What geometric visual hallucinations tell us about the visual cortex.* Neural Comput 14:473–491. PMID 11860679 · [doi](https://doi.org/10.1162/089976602317250861) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/11860679/) · `VERIFIED-ABSTRACT`
- Says: Klüver's groups are "(I) tunnels and funnels, (II) spirals, (III) lattices, including honeycombs and triangles, and (IV) cobwebs". Patterns "spontaneously emerge when V1's spatially uniform resting state becomes unstable".
- Bears on H2: spontaneous regime only.

1.4 Bressloff & Cowan (2002). *An amplitude equation approach to contextual effects in visual cortex.* Neural Comput 14:493–525. PMID 11860680 · [doi](https://doi.org/10.1162/089976602317250870) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/11860680/) · `VERIFIED-ABSTRACT`
- Says: amplitude equations "describe how mutual interactions between hypercolumns via lateral connections modify the response of each hypercolumn to modulated inputs from the lateral geniculate nucleus", with lateral interactions "linear in the amplitudes".
- Bears on H2: the classic-era theory nearest a driven gain. I did not open the full text, so I cannot say whether the `1/(1 − μW)` form appears.

1.5 Tass (1995). *Cortical pattern formation during visual hallucinations.* J Biol Phys 21:177–210 · [doi](https://doi.org/10.1007/BF00712345). Tass (1997). *Oscillatory cortical activity during visual hallucinations.* J Biol Phys 23:21–66 · [doi](https://doi.org/10.1023/A:1004990707739) · opened the Springer pages · `VERIFIED-ABSTRACT` (both)
- Says (1995): "we decrease the influence of the inhibitor on the activator. This causes spontaneous pattern formation due to a bifurcation." The context is epileptic activity. (1997): an oscillatory instability gives "travelling waves and 'blinking rolls'".
- Bears on H2: lowered inhibition is the control parameter, the direction in which DOI and psilocybin move surround suppression (2.1, 3.4).

1.6 Golubitsky, Shiau & Török (2003). *Bifurcation on the visual cortex with weakly anisotropic lateral coupling.* SIAM J Appl Dyn Syst 2:97–143 · [doi](https://doi.org/10.1137/S1111111102409882) · opened the [Crossref record](https://api.crossref.org/works/10.1137/S1111111102409882) · `VERIFIED-ABSTRACT`
- Says: the models "all have planar Euclidean E(2)-symmetry"; "patterns are formed by symmetry-breaking bifurcations (corresponding to wave vectors of shortest length) from a spatially uniform state". "The Ermentrout–Cowan model produces spirals and funnels, whereas the Bressloff et al. model produces in addition thin line images including honeycombs and cobwebs."
- Bears on H2: spontaneous regime only.

1.7 Rule, Stoffregen & Ermentrout (2011). *A model for the origin and properties of flicker-induced geometric phosphenes.* PLoS Comput Biol 7:e1002158. PMID 21980269 · [doi](https://doi.org/10.1371/journal.pcbi.1002158) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/21980269/) · `VERIFIED-ABSTRACT`
- Says: phosphenes result "from interaction of cortical lateral inhibition with resonant periodic stimuli"; "low frequency flicker should produce hexagonal patterns while high frequency produces pinwheels, targets, and spirals".
- Bears on H2: a driven instability, but the drive is uniform flicker, not a spatial stimulus.

1.8 Butler, Benayoun, Wallace, van Drongelen, Goldenfeld & Cowan (2012). *Evolutionary constraints on visual cortex architecture from the dynamics of hallucinations.* PNAS 109:606–609. PMID 22203969 · [doi](https://doi.org/10.1073/pnas.1118672109) · opened [PMC3258647](https://pmc.ncbi.nlm.nih.gov/articles/PMC3258647/) · `VERIFIED-FULLTEXT`. With Butler & Goldenfeld (2011). *Fluctuation-driven Turing patterns.* Phys Rev E 84:011112. PMID 21867118 · [doi](https://doi.org/10.1103/PhysRevE.84.011112) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/21867118/) · `VERIFIED-ABSTRACT`
- Says: "normal vision corresponds to a stable homogeneous steady state". With extensive lattice-scale inhibitory coupling, "fluctuation-induced 'quasi-patterns' incompatible with normal visual function are generated". The 2011 paper: intrinsic noise "leads to the formation of 'quasipatterns' that form in generic regions of parameter space".
- Bears on H2: the published alternative. Noise amplified at the critical wavelength gives band-limited texture whose phase is not the stimulus's.

1.9 Billock & Tsou (2007). *Neural interactions between flicker-induced self-organized visual hallucinations and physical stimuli.* PNAS 104:8490–8495. PMID 17470794 · [doi](https://doi.org/10.1073/pnas.0610813104) · opened [PMC1895977](https://pmc.ncbi.nlm.nih.gov/articles/PMC1895977/) · `VERIFIED-FULLTEXT`
- Says: "The induced shapes are orthogonal in inferred neural activity to the cortical mapping of the physical stimulus". With filtered noise, "the noise contrast required for pattern formation dropped dramatically as the spatial exponent was increased from 0 to ≈1.0–1.4 … these exponents are typical of the statistics of natural images". "Similar tuning for temporal frequency exponents is not evident".
- Bears on H1: the one verified link between a spatial 1/f exponent and hallucination, and it is the stimulus's exponent, not the percept's. Bears on H2: near threshold the induced form is orthogonal to the stimulus.

1.10 Billock & Tsou (2012). *Elementary visual hallucinations and their relationships to neural pattern-forming mechanisms.* Psychol Bull 138:744–774. PMID 22448914 · [doi](https://doi.org/10.1037/a0027580) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/22448914/) · `VERIFIED-ABSTRACT`
- Says: "Understanding the interaction of these intrinsic patterns with stimulus-driven cortical activity is an important problem in neuroscience." "Elementary hallucinations arise from familiar mechanisms stimulated in unusual ways."
- Bears on H3: hallucination as ordinary machinery in an unusual regime.

1.11 Nicks, Cocks, Avitabile, Johnston & Coombes (2021). *Understanding sensory induced hallucinations: from neural fields to amplitude equations.* SIAM J Appl Dyn Syst 20:1683–1714 · [doi](https://doi.org/10.1137/20M1366885) · opened the [Crossref record](https://api.crossref.org/works/10.1137/20M1366885) · `VERIFIED-ABSTRACT`
- Says: "cortical forcing by spatially periodic input can excite orthogonal modes of neural activity". This "occurs most robustly when the spatial forcing has a 2:1 resonance with modes that would otherwise be excited by a Turing instability".
- Bears on H2: the nonlinear driven regime does not keep the stimulus's phase or orientation.

1.12 Tamekue, Prandi & Chitour (2024). *A mathematical model of the visual MacKay effect.* SIAM J Appl Dyn Syst 23:2138–2178 · [doi](https://doi.org/10.1137/23M1616686) · opened [arXiv:2311.07338v5](https://arxiv.org/abs/2311.07338) · `VERIFIED-FULLTEXT` (arXiv version; the journal page refused the fetch)
- Says: "We assume that μ is smaller than the threshold μ_c", where `μ_c := 1/(f′(0)·max ω̂(ξ))` is "the value of μ where cortical patterns spontaneously emerge in V1".
- Says, Theorem 5.1: for a linear response, input `cos(2π⟨ξ0,·⟩)` and `μ < μ0 := ‖ω‖₁⁻¹`, activity tends to `I(·)/(1 − μ·ω̂(ξ0))`.
- Says, Proposition 5.12: for a step input, `e^{πx√(2π/3)}·b(x) = (√3/π)·cos(π/3 + πx√(2π/3)) + O(1/x)`, a damped oscillation with countably many zeros. The input-output map is E(2)-equivariant.
- Mine, from their kernel: `ω̂` is real, so the multiplier is real and positive up to `μ_c`, peaks at the critical wave number and leaves the mean alone (`ω̂(0) = 0`). In their worked case the peak gain is 1.33 and the edge response falls by `e^{−2π}` per period: one overshoot beside the edge, not a fringe train. Their `μ = 1` is a convenience, so its nearness to ×1.4 is not evidence.
- Bears on H2: this is the published form. The reach of the texture from an edge should equal the reciprocal of the gain bump's bandwidth.
- Companions, both `VERIFIED-ABSTRACT`: [arXiv:2212.04827](https://arxiv.org/abs/2212.04827) · [doi](https://doi.org/10.1016/j.ifacol.2023.10.1613): "the MacKay effect is essentially a linear phenomenon", while Billock and Tsou's phenomena "are wholly nonlinear". [arXiv:2207.03901](https://arxiv.org/abs/2207.03901) · [doi](https://doi.org/10.1109/ICIP46576.2022.9898022), ICIP 2022.

1.13 Baker & Cowan (2009). *Spontaneous pattern formation and pinning in the primary visual cortex.* J Physiol Paris 103:52–68. PMID 19523514 · [doi](https://doi.org/10.1016/j.jphysparis.2009.05.011) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/19523514/) · `VERIFIED-ABSTRACT`
- Says: the Turing pattern "can be pinned to the geometric layout of various feature preferences".
- Bears on H2: a mechanism that fixes a pattern's position, in an orientation map mouse V1 lacks.

1.14 Pearson, Chiou, Rogers, Wicken, Heitmann & Ermentrout (2016). *Sensory dynamics of visual hallucinations in the normal population.* eLife 5:e17072. PMID 27726845 · [doi](https://doi.org/10.7554/eLife.17072) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/27726845/) · `VERIFIED-ABSTRACT`
- Says: "Hallucination strength peaked at ~11 Hz flicker"; hallucinations "share multiple mechanisms with sensory perception".
- Bears on H3: hallucinated and stimulus-driven content pass through the same machinery.

1.15 Recurrent amplification below instability, all `VERIFIED-ABSTRACT`:
- Douglas, Koch, Mahowald, Martin & Suarez (1995). *Recurrent excitation in neocortical circuits.* Science 269:981–985. PMID 7638624 · [doi](https://doi.org/10.1126/science.7638624) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/7638624/). Feedback is used "to amplify their feedforward input signals" while discharge stays "proportional to stimulus strength".
- Ben-Yishai, Bar-Or & Sompolinsky (1995). *Theory of orientation tuning in visual cortex.* PNAS 92:3844–3848. PMID 7731993 · [doi](https://doi.org/10.1073/pnas.92.9.3844) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/7731993/). "The tuning width is relatively independent of the contrast".
- Murphy & Miller (2009). *Balanced amplification: a new mechanism of selective amplification of neural activity patterns.* Neuron 61:635–648. PMID 19249282 · [doi](https://doi.org/10.1016/j.neuron.2009.02.005) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/19249282/). "selective amplification without elongation of lifetime".
- Bears on H2: an independent literature for V1 below instability as a selective amplifier of its input's own patterns.

1.16 Klüver, *Mescal and Mechanisms of Hallucinations* (1966). Not opened · `UNVERIFIED`. The form constants above come from 1.1 to 1.3 and 3.1.

## 2. Serotonergic psychedelics and early visual cortex

2.1 Michaiel, Parker & Niell (2019). *A hallucinogenic serotonin-2A receptor agonist reduces visual response gain and alters temporal dynamics in mouse V1.* Cell Rep 26:3475–3483. PMID 30917304 · [doi](https://doi.org/10.1016/j.celrep.2019.02.104) · opened [PMC6559379](https://pmc.ncbi.nlm.nih.gov/articles/PMC6559379/) · `VERIFIED-FULLTEXT`
- Says: DOI "leads to a net reduction in visual response amplitude and surround suppression in primary visual cortex… However, basic retinotopic organization, tuning properties, and receptive field structure remain intact."
- Says: "neurons with initially low firing rates were facilitated, and neurons with initially high firing rates were suppressed (Figure 3C)". "we found no change for the preferred grating orientation following DOI administration".
- Says: the dose was 10 mg/kg; a 2 mg/kg test "saw no significant change in response amplitude".
- Bears on: matches the model's weak-gain, strong-lose pattern and its kept tuning. The net sign is a fall.

2.2 Skyberg, Fields, Martins & Niell (2025). *The impact of the serotonergic psychedelic DOI on active vision in freely moving mice.* bioRxiv. PMID 41279879 · [doi](https://doi.org/10.1101/2025.10.14.682230) · opened [PMC12632800](https://pmc.ncbi.nlm.nih.gov/articles/PMC12632800/) · `VERIFIED-FULLTEXT` (preprint, not peer reviewed)
- Says: DOI "significantly attenuated the baseline firing rate of gaze responsive neurons from an average of 10.67 (± 0.64) spikes per second before to 7.82 (± 0.51)". "DOI did not dramatically alter low-level tuning properties (SF and TF) of gaze shift responsive neurons in V1, but had diverse effects on the amplitude".
- Bears on: tuning kept, amplitude changed, in the most natural viewing condition recorded.

2.3 Watakabe et al. (2009). *Enriched expression of serotonin 1B and 2A receptor genes in macaque visual cortex and their bidirectional modulatory effects on neuronal responses.* Cereb Cortex 19:1915–1928. PMID 19056862 · [doi](https://doi.org/10.1093/cercor/bhn219) · opened [PMC2705701](https://pmc.ncbi.nlm.nih.gov/articles/PMC2705701/) · `VERIFIED-FULLTEXT`
- Says: of 44 neurons, facilitation in 12, mostly below 25 spikes/s; suppression in 9, more often above it (Fisher P < 0.01). "DOI facilitates visual responses of neurons with a low firing rate but suppresses those of neurons with a high firing rate."
- Bears on: the precedent for ×1.37 and ×0.85. Anaesthetised macaque, iontophoresis; 23 of 44 cells did not change.

2.4 Seillier, Lorenz, Kawaguchi, Ott, Nieder, Pourriahi & Nienborg (2017). *Serotonin decreases the gain of visual responses in awake macaque V1.* J Neurosci 37:11390–11405. PMID 29042433 · [doi](https://doi.org/10.1523/JNEUROSCI.1339-17.2017) · opened [PMC5700422](https://pmc.ncbi.nlm.nih.gov/articles/PMC5700422/) · `VERIFIED-FULLTEXT`
- Says: "serotonin predominantly decreases the gain of the visual responses, with little change to the tuning properties. A simple additive change to a threshold-linear spiking nonlinearity can account for the observed modulation".
- Says: "For orientation tuning curves, the median gain decreased to 74% after serotonin application" (saline 103%). Restricted to responses above zero, relative gain is 0.82, 0.82, 0.84 and 0.87 for orientation, spatial frequency, contrast and size.
- Bears on: the model's "half the change is a fixed per-cell shift". A fixed shift under a threshold lifts weakly driven cells into firing, which in a picture means new activity where the photograph already drives cells a little, at its edges (mine). Serotonin, not a 5-HT2A-selective agonist.

2.5 Azimi, Barzan, Spoida, Surdin, Wollenweber, Mark, Herlitze & Jancke (2020). *Separable gain control of ongoing and evoked activity in the visual cortex by serotonergic input.* eLife 9:e53552. PMID 32252889 · [doi](https://doi.org/10.7554/eLife.53552) · opened [PMC7138610](https://pmc.ncbi.nlm.nih.gov/articles/PMC7138610/) · `VERIFIED-FULLTEXT`
- Says: "5-HT1A receptors promote divisive suppression of spontaneous activity, while 5-HT2A receptors act divisively on visual response gain and largely account for normalization of population responses over a range of visual contrasts". Orientation tuning is not analysed anywhere in the text.
- Bears on: gain and baseline are separable components, as in the model.

2.6 Barzan et al. (2024). *Gain control of sensory input across polysynaptic circuitries in mouse visual cortex by a single G protein-coupled receptor type (5-HT2A).* Nat Commun 15:8078. PMID 39277631 · [doi](https://doi.org/10.1038/s41467-024-51861-1) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/39277631/) · `VERIFIED-ABSTRACT`
- Says: "a conductance-driven polysynaptic mechanism that controls the gain of visual input without affecting ongoing baseline levels".
- Bears on: 5-HT2A as a gain control. It disagrees with the model's fixed shift.

2.7 Shimegi et al. (2016). *Cholinergic and serotonergic modulation of visual information processing in monkey V1.* J Physiol Paris 110:44–51. PMID 27619519 · [doi](https://doi.org/10.1016/j.jphysparis.2016.09.001) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/27619519/) · `VERIFIED-ABSTRACT` (review)
- Says: 5-HT1B and 5-HT2A give "bi-directional response gain control, where the sign (facilitation/suppression) is switched according to the firing rate".
- Bears on: the rate-dependent sign, from the same group as 2.3.

2.8 Older LSD single-unit work, anaesthetised cat:
- Rose & Horn (1977). *Effects of LSD on the response of single units in cat visual cortex.* Exp Brain Res 27:71–80. PMID 832690 · [doi](https://doi.org/10.1007/BF00234826) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/832690/) · `VERIFIED-ABSTRACT`. "Changes in spontaneous activity, direction selectivity and orientational properties were found in some cells." Small doses tended to enhance, large to depress.
- Dray, Fox, Hilmy & Somjen (1980). *The effects of LSD and some analogues on the responses of single cortical neurons of the cat to optical stimulation.* Brain Res 200:105–121. PMID 6106524 · [doi](https://doi.org/10.1016/0006-8993%2880%2991098-7) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/6106524/) · `VERIFIED-ABSTRACT`. "enhancement or depression of evoked activity, the former being common with low, the latter with high doses; (b) changes in directional selectivity".
- Connors, Dray, Fox, Hilmy & Somjen (1979). *LSD's effect on neuron populations in visual cortex gauged by transient responses of extracellular potassium evoked by optical stimuli.* Neurosci Lett 13:147–150. PMID 530463 · [doi](https://doi.org/10.1016/0304-3940%2879%2990032-6) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/530463/) · `VERIFIED-ABSTRACT`. "a deterioration in their directional selectivity".
- Fox & Dray (1979), Brain Res 161:167–172, PMID 758967 · [doi](https://doi.org/10.1016/0006-8993%2879%2990205-1); Evarts, Landau, Freygang & Marshall (1955), Am J Physiol 182:594–598, PMID 13258860 · [doi](https://doi.org/10.1152/ajplegacy.1955.182.3.594). Records without abstracts · `UNVERIFIED` content.
- Bears on: the exception to "tuning stays". LSD is not 5-HT2A-selective, and the animals were anaesthetised.

2.9 Tuning kept elsewhere, both `VERIFIED-ABSTRACT`:
- Rostami, Asgharzadeh Alvar, Ghaderi, Dargahi & Safari (2023). *Investigating the serotonergic modulation of orientation tuning of neurons in primary visual cortex of anesthetized mice.* Basic Clin Neurosci 14:419–430. PMID 38077170 · [doi](https://doi.org/10.32598/bcn.2021.3180.1) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38077170/). Raphe stimulation changed "gain and baseline response" and "left the preferred orientation and sensitivity of neurons unchanged".
- Brockett & Francis (2024). *Psilocybin decreases neural responsiveness and increases functional connectivity while preserving pure-tone frequency selectivity in mouse auditory cortex.* J Neurophysiol 132:45–53. PMID 38810366 · [doi](https://doi.org/10.1152/jn.00124.2024) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38810366/). Psilocybin "initially increased the amplitude of neural responses to sound"; thirty minutes on, amplitudes fell; "neuronal stimulus selectivity remained stable".
- Bears on: the rule holds outside vision, and the sign of the amplitude change depends on time since dosing.

2.10 Dearnley, Jones, Dervinis & Okun (2023). *Brain state transitions primarily impact the spontaneous rate of slow-firing neurons.* Cell Rep 42:113185. PMID 37773749 · [doi](https://doi.org/10.1016/j.celrep.2023.113185) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/37773749/) · `VERIFIED-ABSTRACT`. Preprint: [doi](https://doi.org/10.1101/2021.08.22.457198), abstract read from the bioRxiv record · `VERIFIED-ABSTRACT`
- Says: "a long left tail of malleable slow-firing neurons". The preprint: the 5-HT2A agonist TCB-2 "significantly stretched the distribution of log firing rates" in mouse prefrontal cortex.
- Bears on H1: the published "tails" effect is in spontaneous rates, in prefrontal cortex. A search summary said it is absent in V1; I could not confirm that.

## 3. Human psychophysics and phenomenology

3.1 Kometer & Vollenweider (2018, online 2016). *Serotonergic hallucinogen-induced visual perceptual alterations.* Curr Top Behav Neurosci 36:257–282. PMID 27900674 · [doi](https://doi.org/10.1007/7854_2016_461) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900674/) and a text copy held by the session · `VERIFIED-FULLTEXT`
- Says: "the perception of elementary visual features such as the brightness, the local contrast and the saturation of colors is subjectively increased by hallucinogens". "objects may rhythmically move or vibrate along their edges". "one single neuropsychopharmacological mechanism is unlikely to explain such vast phenomenological diversity."
- Bears on: the direction of the model's +17% contrast agrees with reports. The words "spatial frequency" do not occur in the chapter.

3.2 Kometer, Schmidt, Jäncke & Vollenweider (2013). *Activation of serotonin 2A receptors underlies the psilocybin-induced effects on α oscillations, N170 visual-evoked potentials, and visual hallucinations.* J Neurosci 33:10544–10551. PMID 23785166 · [doi](https://doi.org/10.1523/JNEUROSCI.3007-12.2013) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23785166/) · `VERIFIED-ABSTRACT`. With Kometer, Cahn, Andel, Carter & Vollenweider (2011). *The 5-HT2A/1A agonist psilocybin disrupts modal object completion associated with visual hallucinations.* Biol Psychiatry 69:399–406. PMID 21126732 · [doi](https://doi.org/10.1016/j.biopsych.2010.10.002) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/21126732/) · `VERIFIED-ABSTRACT`
- Says: psilocybin "strongly decreased prestimulus parieto-occipital α power" and the N170, both "blocked by pretreatment with the 5-HT2A antagonist ketanserin". The 2011 paper: it "slightly enhanced the P1 component".
- Bears on: an early component up and a later one down. Nothing on image statistics.

3.3 Carter, Pettigrew, Burr, Alais, Hasler & Vollenweider (2004). *Psilocybin impairs high-level but not low-level motion perception.* Neuroreport 15:1947–1951. PMID 15305143 · [doi](https://doi.org/10.1097/00001756-200408260-00023) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/15305143/) · `VERIFIED-ABSTRACT`
- Says: psilocybin "selectively impairs coherence sensitivity for random dot patterns … but not contrast sensitivity for drifting gratings". Nine volunteers.
- Bears on: threshold sensitivity unchanged while contrast above threshold is reported raised (3.1). That is a gain above threshold, not a sensitivity change.

3.4 Aqil, de Hollander, Vreugdenhil, Knapen & Dumoulin (2025). *Psilocybin alters visual contextual computations.* Nat Commun 16:10271. PMID 41271688 · [doi](https://doi.org/10.1038/s41467-025-65150-y) · opened [PMC12639093](https://pmc.ncbi.nlm.nih.gov/articles/PMC12639093/) · `VERIFIED-FULLTEXT`
- Says: "Psilocybin increased the Ebbinghaus illusion by 39% (5 mg), and 59% (10 mg) relative to placebo". V1 to V3 "showed significant reduction of surround suppression while activation was not significantly altered".
- Says: "we found no alterations in model variance explained, activation pRF size, normalization pRF size, and normalization constant in V1". The effect is a decrease in one constant of a divisive-normalization model. fMRI n = 12.
- Bears on H2: maps and sizes stay, and here amplitude stays too. The change is contextual, which favours a gain that depends on surround and magnitude over a plain linear filter.

3.5 Swanson, Jungers, Varghese, Cullen, Evans, Nielson & Schallmo (2024). *Enhanced visual contrast suppression during peak psilocybin effects.* J Vis 24(12):5. PMID 39499526 · [doi](https://doi.org/10.1167/jov.24.12.5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39499526/) · `VERIFIED-ABSTRACT`. With Jaeckel et al. (2026). *Low-dose lysergic acid diethylamide alters subjective visual perception but not visual contrast surround suppression.* Neurosci Conscious 2026:niag050. PMID 42626628 · [doi](https://doi.org/10.1093/nc/niag050) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42626628/) · `VERIFIED-ABSTRACT`
- Says: Swanson, 25 mg, n = 6: "stronger surround suppression of perceived contrast compared to placebo". Jaeckel, 10 and 20 μg, N = 30: "LSD did not measurably influence contrast surround suppression", with vision reported "blurrier, more saturated, and more dynamical".
- Bears on: the perceptual direction is opposite to the cortical one in 2.1 and 3.4. Aqil's authors say they "did not hypothesize opposite directions a priori".

3.6 Pais, Teixeira, Soares, Lima, Rijo, Cabral & Castelo-Branco (2024). *Rapid effects of tryptamine psychedelics on perceptual distortions and early visual cortical population receptive fields.* NeuroImage 297:120718. PMID 38964563 · [doi](https://doi.org/10.1016/j.neuroimage.2024.120718) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/38964563/) · `VERIFIED-ABSTRACT`
- Says: under inhaled DMT "the mean pRF sizes in V1 significantly increase in the peripheral visual field".
- Bears on: conflicts with 3.4's unchanged sizes. Different compound, dose and receptive-field model.

3.7 Roseman et al. (2016). *LSD alters eyes-closed functional connectivity within the early visual cortex in a retinotopic fashion.* Hum Brain Mapp 37:3031–3040. PMID 27125770 · [doi](https://doi.org/10.1002/hbm.23224) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/27125770/) · `VERIFIED-ABSTRACT`
- Says: "under LSD, with eyes-closed, the early visual system behaves as if it were seeing spatially localized visual inputs". Ten subjects.
- Bears on H3: the retinotopic layout is kept even with no input.

3.8 Chatterjee (2019). *Fractal analysis of a sequence of LSD-influenced self-portraits.* Proc Bridges 2019, pp. 481–484 · opened the [archive page](https://archive.bridgesmathart.org/2019/bridges2019-481.html) · `VERIFIED-ABSTRACT` (read through a summarising fetch, so no quotes)
- Says: the box-counting dimension of one artist's drawings over about ten hours rose, levelled and fell with the amount of hallucinatory imagery.
- Bears on H1: the only quantitative image-statistics analysis of psychedelic imagery I found. One artist, drawings not percepts, a short conference paper.

3.9 Aday, Wood, Bloesch & Davoli (2021). *Psychedelic drugs and perception: a narrative review of the first era of research.* Rev Neurosci 32:559–571. PMID 33550787 · [doi](https://doi.org/10.1515/revneuro-2020-0094) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33550787/) · `VERIFIED-ABSTRACT`, a pointer only. Dubois & VanRullen (2011), PLoS Biol 9:e1001056, PMID 21572989 · [doi](https://doi.org/10.1371/journal.pbio.1001056): no abstract · `UNVERIFIED` content.

## 4. Computational models of hallucination as a network change

4.1 Mordvintsev, Olah & Tyka (2015). *Inceptionism: going deeper into neural networks.* Google Research blog, 18 June 2015 · opened the [blog page](https://research.google/blog/inceptionism-going-deeper-into-neural-networks/) · `VERIFIED-FULLTEXT` (through a summarising fetch)
- Says: "Whatever you see there, I want more of it!" Lower layers give strokes and ornament-like patterns.
- Changed: the image, by raising a chosen layer's activity. Kept: the input image as the start, and the network.
- Bears on H3: the picture equivalent of turning up a layer is more of what is already there.

4.2 Suzuki, Roseboom, Schwartzman & Seth (2017). *A Deep-Dream virtual reality platform for studying altered perceptual phenomenology.* Sci Rep 7:15982. PMID 29167538 · [doi](https://doi.org/10.1038/s41598-017-16316-2) · opened [PMC5700081](https://pmc.ncbi.nlm.nih.gov/articles/PMC5700081/) · `VERIFIED-FULLTEXT`
- Says: "Fixing higher layers tends to produce output similar to more complex hallucinations … while fixing lower layers tends create output images better resembling simpler geometric hallucinations".
- Bears on H3: the depth at which the network is changed sets the kind of picture change.

4.3 Suzuki, Seth & Schwartzman (2024). *Modelling phenomenological differences in aetiologically distinct visual hallucinations using deep neural networks.* Front Hum Neurosci 17:1159821 · [doi](https://doi.org/10.3389/fnhum.2023.1159821) · opened [PMC10791985](https://pmc.ncbi.nlm.nih.gov/articles/PMC10791985/) · `VERIFIED-FULLTEXT`
- Says: three settings, "the inclusion or omission of the natural image prior", the error function, and the level reached. Psychedelic hallucinations are modelled as "often appearing to be transformations of existing information within a visual scene".
- Bears on H3: a published claim that the psychedelic case transforms the input and is not generated from nothing.

4.4 Schartner & Timmermann (2020). *Neural network models for DMT-induced visual hallucinations.* Neurosci Conscious 2020:niaa024. PMID 33343929 · [doi](https://doi.org/10.1093/nc/niaa024) · opened [PMC7734438](https://pmc.ncbi.nlm.nih.gov/articles/PMC7734438/) · `VERIFIED-FULLTEXT`
- Says: with a generator's noise input removed, "the face appears smoother, in line with frequent reports of DMT experiences about 'cleaned-up' scenes". Noise at 40 times on the first five layers "distorts the image dramatically".
- Changed: the random detail fed to chosen layers. Kept: the content vector.

4.5 Reichert, Seriès & Storkey (2013). *Charles Bonnet syndrome: evidence for a generative model in the cortex?* PLoS Comput Biol 9:e1003134. PMID 23874177 · [doi](https://doi.org/10.1371/journal.pcbi.1003134) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/23874177/) · `VERIFIED-ABSTRACT`
- Says: homeostasis can "overcompensate in the case of CBS, leading to hallucinations".
- Changed: unit excitability after loss of input. Kept: nothing of the input. Not a model of psychedelics.

4.6 Carhart-Harris & Friston (2019). *REBUS and the anarchic brain: toward a unified model of the brain action of psychedelics.* Pharmacol Rev 71:316–344. PMID 31221820 · [doi](https://doi.org/10.1124/pr.118.017160) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/31221820/) · `VERIFIED-ABSTRACT`
- Says: psychedelics "relax the precision of high-level priors or beliefs, thereby liberating bottom-up information flow".
- Changed: the weight of high-level priors. The abstract says nothing about image statistics.

4.7 Powers, Mathys & Corlett (2017). *Pavlovian conditioning–induced hallucinations result from overweighting of perceptual priors.* Science 357:596–600. PMID 28798131 · [doi](https://doi.org/10.1126/science.aan3458) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28798131/) · `VERIFIED-ABSTRACT`. Corlett, Horga, Fletcher, Alderson-Day, Schmack & Powers (2019). *Hallucinations and strong priors.* Trends Cogn Sci 23:114–127. PMID 30583945 · [doi](https://doi.org/10.1016/j.tics.2018.12.001) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/30583945/) · `VERIFIED-ABSTRACT`
- Says: "strong, overly precise priors can engender hallucinations in healthy subjects".
- Bears on: the opposite sign from 4.6, for hallucinations with no stimulus. Neither addresses a picture that is present.

4.8 Deco, Cruzat, Cabral, Knudsen, Carhart-Harris, Whybrow, Logothetis & Kringelbach (2018). *Whole-brain multimodal neuroimaging model using serotonin receptor maps explains non-linear functional effects of LSD.* Curr Biol 28:3065–3074. PMID 30270185 · [doi](https://doi.org/10.1016/j.cub.2018.07.083) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/30270185/) · `VERIFIED-ABSTRACT`
- Says: "the neuronal gain function of the model is modulated by the 5-HT2A_R density".
- Bears on H3: the standard large-scale model of LSD is a gain change scaled by receptor density.

## 5. "Tails or 1/f exponent" in the psychedelic literature

All seven are temporal spectra of EEG, MEG or fMRI, or connectome spectra. None is an image statistic, and none connects its exponent to image statistics of percepts.

5.1 Muthukumaraswamy & Liley (2018). *1/f electrophysiological spectra in resting and drug-induced states can be explained by the dynamics of multiple oscillatory relaxation processes.* NeuroImage 179:582–595. PMID 29959047 · [doi](https://doi.org/10.1016/j.neuroimage.2018.06.068) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/29959047/) · `VERIFIED-ABSTRACT`. Preprint, different title: [doi](https://doi.org/10.1101/203786), bioRxiv full text · `VERIFIED-FULLTEXT`
- Says, in the preprint: "LSD showed decreases in β_hf (placebo mean=1.25, range=0.94-1.45; LSD mean=0.92, range=0.51-1.10) and increases in β_lf values (placebo mean=0.74, range=0.66-0.94; LSD mean=0.95, range=0.86-1.05) across the cortex." MEG, 5 to 100 Hz and 0.1 to 2.5 Hz.
- Bears on H1: an exponent change exists, in time, flatter at high frequencies and steeper at low.

5.2 Timmermann et al. (2019). *Neural correlates of the DMT experience assessed with multivariate EEG.* Sci Rep 9:16324. PMID 31745107 · [doi](https://doi.org/10.1038/s41598-019-51974-4) · opened [PMC6864083](https://pmc.ncbi.nlm.nih.gov/articles/PMC6864083/) · `VERIFIED-FULLTEXT`
- Says: "the fractal component showed significantly reduced power within all frequency bands < 30 Hz". The word "exponent" does not occur.
- Bears on H1: a power change, not an exponent change.

5.3 Timmermann et al. (2023). *Human brain effects of DMT assessed via EEG-fMRI.* PNAS 120:e2218949120. PMID 36940333 · [doi](https://doi.org/10.1073/pnas.2218949120) · opened [PMC10068756](https://pmc.ncbi.nlm.nih.gov/articles/PMC10068756/) · `VERIFIED-FULLTEXT`
- Says: the decomposition served "to isolate the specific contribution of oscillatory components to spectral power (isolated from 1/f activity)". No exponent result.

5.4 Atasoy, Roseman, Kaelen, Kringelbach, Deco & Carhart-Harris (2017). *Connectome-harmonic decomposition of human brain activity reveals dynamical repertoire re-organization under LSD.* Sci Rep 7:17661. PMID 29247209 · [doi](https://doi.org/10.1038/s41598-017-17546-0) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/29247209/) · `VERIFIED-ABSTRACT`
- Says: "the frequency distribution of the active repertoire of brain states under LSD closely follows power-laws".
- Bears on H1: harmonics of the structural connectome in fMRI, not of an image.

5.5 Tagliazucchi, Carhart-Harris, Leech, Nutt & Chialvo (2014). *Enhanced repertoire of brain dynamical states during the psychedelic experience.* Hum Brain Mapp 35:5442–5456. PMID 24989126 · [doi](https://doi.org/10.1002/hbm.22562) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/24989126/) · `VERIFIED-ABSTRACT`
- Says: "Changes in BOLD signal spectral behavior (including spectral scaling exponents) affected exclusively higher brain systems such as the default mode, executive control, and dorsal attention networks."
- Bears on H1: here the temporal exponent changes outside visual cortex.

5.6 Varley, Carhart-Harris, Roseman, Menon & Stamatakis (2020). *Serotonergic psychedelics LSD & psilocybin increase the fractal dimension of cortical brain activity in spatial and temporal domains.* NeuroImage 220:117049. PMID 32619708 · [doi](https://doi.org/10.1016/j.neuroimage.2020.117049) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/32619708/) · `VERIFIED-ABSTRACT`
- Says: fractal dimension of connectivity networks rose for both compounds and of BOLD series for LSD, localised "to brain areas assigned to the dorsal-attenion network".
- Bears on H1: "spatial" here means network topology, not image space.

5.7 Subramani et al. (2026). *LSD reconfigures cortical dynamics through faster brain rhythms and increased fractal dimension.* Commun Biol 9:1244. PMID 42844315 · [doi](https://doi.org/10.1038/s42003-026-10629-7) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/42844315/) · `VERIFIED-ABSTRACT`
- Says: "LSD is associated with flattening of the aperiodic 1/f spectral slope and increased neural signal fractality and complexity, preferentially affecting sensory, language, emotion, and imagery-related networks while sparing motor cortex."
- Bears on H1: the newest result, and the one temporal flattening that reaches sensory cortex.

## 6. Image statistics, metamers and stimulus equivalents

6.1 Thomson (1999). *Visual coding and the phase structure of natural scenes.* Network 10:123–132. PMID 10378188 · [doi](https://doi.org/10.1088/0954-898X_10_2_302) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/10378188/) · `VERIFIED-ABSTRACT`. Thomson (2001). *Beats, kurtosis and visual coding.* Network 12:271–287. PMID 11563530 · [doi](https://doi.org/10.1088/0954-898X/12/3/303) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/11563530/) · `VERIFIED-ABSTRACT`
- Says: "it appears to be the image phase spectra which carry the majority of the image-intrinsic information". Phase-only statistics "can account for the observed sparseness of bandpass-filtered natural scenes".
- Bears on H1 and H2 together: the tails are set by phase. A change that keeps phase exactly cannot change narrow-band kurtosis (mine).

6.2 Morrone & Burr (1988). *Feature detection in human vision: a phase-dependent energy model.* Proc R Soc Lond B 235:221–245 · [doi](https://doi.org/10.1098/rspb.1988.0073) · opened the [Crossref record](https://api.crossref.org/works/10.1098/rspb.1988.0073) · `VERIFIED-ABSTRACT`
- Says: lines and edges are "the points where the Fourier components of the waveform come into phase with each other".
- Bears on H2: keep phase and every edge stays where it is.

6.3 Piotrowski & Campbell (1982). *A demonstration of the visual importance and flexibility of spatial-frequency amplitude and phase.* Perception 11:337–346. PMID 7167342 · [doi](https://doi.org/10.1068/p110337) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/7167342/) · `VERIFIED-ABSTRACT`. Tadmor & Tolhurst (1993). *Both the phase and the amplitude spectrum may determine the appearance of natural images.* Vision Res 33:141–145. PMID 8451839 · [doi](https://doi.org/10.1016/0042-6989%2893%2990067-7) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/8451839/) · `VERIFIED-ABSTRACT`
- Says: a visual system can work "with very few phase relationships among the component spatial frequencies". And: "we show several cases where the global amplitude spectrum is also essential", notably how energy "is distributed across different orientations".
- Bears on H2: the amplitude swap returning the photograph is the expected outcome and a lenient one. An oriented gain would be the informative case.

6.4 Tadmor & Tolhurst (1994). *Discrimination of changes in the second-order statistics of natural and synthetic images.* Vision Res 34:541–554. PMID 8303837 · [doi](https://doi.org/10.1016/0042-6989%2894%2990167-8) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/8303837/) · `VERIFIED-ABSTRACT`
- Says: discriminating a slope change "can be modelled as the discrimination of changes in local contrast within restricted spatial frequency bands and is similar to the discrimination of blur".
- Bears on H1: to an observer an exponent change and a band contrast change are close. The spectrum tells them apart, as a tilt against a bump.

6.5 Atick & Redlich (1992). *What does the retina know about natural scenes?* Neural Comput 4:196–210 · [doi](https://doi.org/10.1162/neco.1992.4.2.196) · opened the [Crossref record](https://api.crossref.org/works/10.1162/neco.1992.4.2.196) · `VERIFIED-ABSTRACT`. Field (1987). *Relations between the statistics of natural images and the response properties of cortical cells.* JOSA A 4:2379–2394. PMID 3430225 · [doi](https://doi.org/10.1364/JOSAA.4.002379) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/3430225/) · `VERIFIED-ABSTRACT` (the 1/f statement itself is not in the abstract)
- Says: whitening of the input "is limited, however, by the need to suppress input noise".
- Bears on H1 and H2: a precedent for a change of internal state as a change of band-pass gain at fixed image statistics.

6.6 Carrasco, Ling & Read (2004). *Attention alters appearance.* Nat Neurosci 7:308–313. PMID 14966522 · [doi](https://doi.org/10.1038/nn1194) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/14966522/) · `VERIFIED-ABSTRACT`. Webster, Georgeson & Webster (2002). *Neural adjustments to image blur.* Nat Neurosci 5:839–840. PMID 12195427 · [doi](https://doi.org/10.1038/nn906) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/12195427/) · `VERIFIED-ABSTRACT`
- Says: attention "boosts the apparent stimulus contrast". Adaptation "can also profoundly affect the actual perception of image focus".
- Bears on H3: two internal changes with measured stimulus equivalents, both in the contrast and band-gain family.

6.7 Feather, Leclerc, Mądry & McDermott (2023). *Model metamers reveal divergent invariances between biological and artificial neural networks.* Nat Neurosci 26:2017–2034. PMID 37845543 · [doi](https://doi.org/10.1038/s41593-023-01442-0) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/37845543/) · `VERIFIED-ABSTRACT`. Freeman & Simoncelli (2011). *Metamers of the ventral stream.* Nat Neurosci 14:1195–1201. PMID 21841776 · [doi](https://doi.org/10.1038/nn.2889) · `VERIFIED-ABSTRACT`, a pointer only
- Says: metamers from late stages "were often completely unrecognizable to humans"; "models contain idiosyncratic invariances in addition to those required by the task".
- Bears on H3: the caution. A metamer shows its reader's invariances as well as the change.

6.8 Cobos, Muhammad, Fahey, Ding, Ding, Reimer, Sinz & Tolias (2022). *It takes neurons to understand neurons: digital twins of visual cortex synthesize neural metamers.* bioRxiv · [doi](https://doi.org/10.1101/2022.12.09.519708) · abstract read from the bioRxiv record · `VERIFIED-ABSTRACT` (preprint)
- Says: metamers made "by inverting a deep encoding model" reproduced the activity "even when tested in a different animal".
- Bears on H3: the method precedent, checked in the animal.

6.9 Golan, Raju & Kriegeskorte (2020). *Controversial stimuli: pitting neural networks against each other as models of human cognition.* PNAS 117:29330–29337. PMID 33229549 · [doi](https://doi.org/10.1073/pnas.1912334117) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/33229549/) · `VERIFIED-ABSTRACT`
- Says: "controversial stimuli: images for which different models produce distinct responses", which "reveal the models' inductive biases".
- Bears on H3: the general method of reading the difference between two networks in a picture. The knob at 0 and at 1 are two such networks.

6.10 Berardino, Ballé, Laparra & Simoncelli (2017). *Eigen-distortions of hierarchical representations.* [arXiv:1710.02266](https://arxiv.org/abs/1710.02266) · abstract read from the arXiv record · `VERIFIED-ABSTRACT`
- Says: models "incorporating one or more stages of local gain control" predict human sensitivity to distortions better than the deep networks tested.
- Bears on H3: which picture changes a network registers is set by its gain control.

6.11 Kadkhodaie, Guth, Simoncelli & Mallat (2024). *Generalization in diffusion models arises from geometry-adaptive harmonic representations.* ICLR 2024 · [arXiv:2310.02557](https://arxiv.org/abs/2310.02557) · abstract read from the arXiv record · `VERIFIED-ABSTRACT`
- Says: "two DNNs trained on non-overlapping subsets of a dataset learn nearly the same score function". The learned bases show "oscillating harmonic structures along contours and in homogeneous regions".
- Bears on the denoiser fact: it is expected whenever the training sets are large and alike. The denoiser's own basis also oscillates along contours, like the metamer's texture.

6.12 Franke et al. (2022). *State-dependent pupil dilation rapidly shifts visual feature selectivity.* Nature 610:128–134. PMID 36171291 · [doi](https://doi.org/10.1038/s41586-022-05270-3) · opened [PubMed](https://pubmed.ncbi.nlm.nih.gov/36171291/) · `VERIFIED-ABSTRACT`
- Says: active states "enhance sensory responses, but typically leave the preferred stimuli of neurons unchanged". Yet they found "a rapid shift in colour selectivity towards ultraviolet stimuli during an active behavioural state", using deep network modelling.
- Bears on H3: the general rule, and a clean exception where a state change is not a gain change.

6.13 Oppenheim & Lim (1981). *The importance of phase in signals.* Proc IEEE 69:529–541 · [doi](https://doi.org/10.1109/PROC.1981.12022). Billock (2000). *Neural acclimation to 1/f spatial frequency spectra in natural images transduced by the human visual system.* Physica D 137:379–391 · [doi](https://doi.org/10.1016/S0167-2789%2899%2900197-9). Bibliographic records only · `UNVERIFIED` content.

## Not verified, in one place

- Klüver's book (1.16); Oppenheim & Lim and Billock 2000 (6.13).
- Fox & Dray 1979 and Evarts et al. 1955 (2.8); Dubois & VanRullen 2011 (3.9). No abstracts.
- The journal version of 1.12, and the full texts of 1.2 to 1.7, 1.10, 1.11, 1.13 to 1.15. Abstracts only.
- A Groningen student thesis on psilocybin and drawings surfaced in one search. I did not open it.
- Whether the log-rate stretching of 2.10 is absent in V1.
- The gap in section 3 rests on two web searches and two PubMed searches. A paper indexed under other words could exist.

## Candidate theories of the invariant

My reading of H3, to be checked with Doug and not recorded as his: the picture change stands for the network change, and one small family of picture changes may stand for many network changes.

### H1, tails or the 1/f exponent

- Against: every published exponent change is in EEG, MEG or fMRI time series (5.1, 5.5, 5.7); the model's own slope does not move.
- For the tails: band-pass tails are carried by phase (6.1).
- Prediction: log gain against log spatial frequency is a bump with zero tilt at every knob; an exponent needs a tilt growing with the knob. Tails: give DOI+=1 the photograph's amplitude spectrum; if narrow-band kurtosis stays above the photograph's, the tails changed.

### H2, a change that keeps phase

- For: below the instability a neural field returns input × `1/(1 − μω̂)`, and an edge gets damped fringes parallel to itself (1.12); reduced surround suppression (2.1, 3.4) raises this gain (1.5).
- Against: near the instability the response turns orthogonal to the stimulus (1.9, 1.11); noise gives free-phase quasi-patterns (1.8).
- Prediction: the photograph filtered by the measured gain `R_1(k)` at zero phase reproduces DOI+=1, fringes included, in the same place in every seed; the remainder has no band peak. If the knob scales the coupling linearly (an assumption; knob 2 is extrapolation):

  `R_d(k) = 1 / (1 − d·(1 − 1/R_1(k)))`

  A peak of 1.4 becomes 2.33 at knob 2, at the same frequency. Additive growth gives 1.8, geometric 1.96.

### H3, the metamer as a more general network change

- For: attention and adaptation have stimulus equivalents in this family (6.6); DeepDream-type models amplify what is present (4.1–4.3).
- Against: a metamer also carries its reader's invariances (6.7); a state change can move preference, not gain (6.12).
- Prediction: per-cell gain and shift alone, fitted to the knob, reproduce `R_1(k)` and the texture along the lines; the same values permuted across cells do not. If they do, the texture belongs to the reader, not to DOI.

Where it stands: H2's linear form fits the spectrum, the amplitude swap and the texture along the lines, not the displacement or the rate-dependent sign. H1's exponent is contradicted by the model's own slope. H3 rests on the permuted control.
