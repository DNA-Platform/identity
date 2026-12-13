# Relative activity and perceived contrast: the standing of the invariance hypothesis

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-13, Sprint 28, as a workflow of five literature sweeps (contrast invariance and normalisation; gain and perceived contrast; population codes; mouse V1 and the twins; psychedelics, gain and vividness), each citation checked against its primary source, then one synthesis from the confirmed sources (97 usable). The source list is [08-relative-activity-and-perceived-contrast--sources.json](08-relative-activity-and-perceived-contrast--sources.json).
- **the hypothesis, Doug's (2026-12-13):** *"maybe there is evidence for an invariance in the brain ... it is the relative neural activity that determines what we see, and ... magnitude is more like perceptual contrast"*.

---

The standing of the hypothesis, from the five sweeps and their citation checks. Only sources a check marked CONFIRMED or PARTLY are used; PARTLY sources carry the flag at each use with what was off. Files: `(the session scratchpad)` (this text) and `(the session scratchpad)` (97 usable sources with identifiers, every check's verdict, system, section used in; 8 excluded items with reasons; bibliographic fields taken from the checks' own records).

## Standing in short

- **Consequence (a)** stands as a first-order description with measured residuals. Pattern times shared gain is the published model of V1 variability and of state changes (locomotion, attention, serotonin), and pooled population profiles keep their shape across contrast in cat, macaque and mouse. It does not hold at single-cell resolution for contrast in mouse layer 2/3, where per-cell gains differ and the code moves; state components are partly additive and multidimensional; at least one state variable moves tuning.
- **Consequence (b)** stands for attention and adaptation in humans (apparent contrast moves, hue does not) and in the informational reading (the norm carries contrast). It fails as stated for psychedelics: V1 evoked gain falls under DOI and serotonin while people report intensification, and the apparent contrast of an isolated target does not change. The one mouse perceptual test found detection tracking pattern heterogeneity, not mean magnitude.
- Nobody has decoded identity from per-trial normalised population vectors across a gain state in V1. Nearest published operations: one gain and one offset per trial (Lin 2015), one multiplicative factor per trial in the stimulus subspace (Stringer 2019 Science), distance from the uniform-scaling diagonal (Montijn 2015), separable fits (Busse 2009; Kraynyukova 2022), the norm itself (Ringach 2010; Tring 2024).
- Interpretation: DOI is most likely a heterogeneous gain, because the two single-unit DOI datasets found rate-dependent (Watakabe 2009) or bidirectional (Michaiel 2019) change. A normalised population vector should therefore turn under DOI; the question is how far, compared with the turn across contrast within a condition and across arousal states.

## 1. Consequence (a): the pattern carries identity, invariant to a shared gain

### For

Single neurons, contrast as the gain
- Cat V1, electrophysiology: orientation tuning independent of contrast in 45 cells (Sclar and Freeman 1982); orientation and spatial frequency selectivity "vary little with contrast", variance-to-mean ratio unaffected (Skottun 1987); membrane potential and spike tuning both invariant (Anderson 2000); selectivity invariant although the contrast-response function saturates (Geisler and Albrecht 1992; Albrecht and Geisler 1991).
- Mechanism without lateral inhibition: contrast-dependent variability at threshold (Finn 2007, cat); a model circuit that lets cortex "distinguish stimulus intensity from stimulus form" (Troyer 1998).
- Mouse V1, electrophysiology: contrast-invariant tuning present, varying with layer and cell type (Niell and Stryker 2008, anesthetized).
- The model: divisive normalisation gives a response separable into tuning times a contrast function (Heeger 1992, cat; Carandini, Heeger and Movshon 1997, macaque, fitting better than an output compression; Carandini and Heeger 2012, review: "orientation tuning is invariant with contrast").

Single neurons, state as the gain
- Mouse V1, locomotion: "a multiplicative increase in firing rate across the tuning curve", 2.9 to 8.2 spikes per second, no change in selectivity or width, lateral geniculate nucleus unchanged (Niell and Stryker 2010); selectivity unchanged, responses stronger, noise correlations lower, three- to fivefold faster encoding (Dadarlat and Stryker 2017).
- Macaque, attention: multiplicative scaling in area V4 (median 26%) and V1 (8%), width unchanged (McAdams and Maunsell 1999); middle-temporal direction tuning gain raised "without narrowing" (Treue and Martinez Trujillo 1999); proportional scaling (Williford and Maunsell 2006); attention equals a 1.51-fold rise in effective contrast (Reynolds, Pasternak and Desimone 2000); in the model attention multiplies the stimulus drive before normalisation, "equivalent to increasing its contrast", leaving "a multiplicatively scaled copy of the orientation tuning curve" (Reynolds and Heeger 2009, theory).
- Awake macaque V1, serotonin: "a mainly multiplicative decrease of the visual responses"; selectivity, variability and noise correlations unchanged (Seillier 2017).
- Awake mouse V1, DOI 10 mg/kg: evoked amplitude down; orientation selectivity index unchanged (p = 0.214, n = 91), preferred orientation and receptive-field structure unchanged (Michaiel 2019). Failed rejections, not equivalence tests; no population analysis in the paper.

Populations
- Cat orientation maps invariant to contrast (Carandini and Sengpiel 2004, imaging). Cat arrays: contrast "scales the population response profiles without changing their shape"; a separable model explains 98.5% of the variance in 9 data sets (Busse 2009). Awake macaque, voltage-sensitive dye: profile width contrast-invariant (2.1 and 1.8 mm, p > 0.1), amplitude a Naka-Rushton function, r squared 0.98 (Sit 2009). Awake mouse, extracellular: 91% of V1 neurons contrast-invariant (160 of 174); pooled population tuning separable, first singular-value component 99.9% (Kraynyukova 2022).
- Geometry: under normalisation the high-contrast population response lies on a sphere; the norm varies about 10% across orientation in macaque arrays (Ringach 2010). The mouse V1 population norm is a separable power law in contrast and stimulus probability (Tring 2024).
- Shared variability: rate = drive times gain (Goris 2014, macaque; PARTLY: "most" of pairwise correlation from gain overstates the paper's "a substantial portion"; one check also mislabelled it paywalled). One multiplicative gain per trial scaling every unit's drive, plus one additive offset, fits awake mouse and anesthetized cat V1 better than either alone (Lin 2015). Shared multiplicative modulators in area V4 whose variance attention reduces (Rabinowitz 2015). Macaque V1 tuning scales with total population activity (median factor 1.28 for a 35% rise), preference and width unchanged (Arandia-Romero 2016). Mouse V1 two-photon, about 10,000 neurons: a trial-dependent multiplicative factor captures 89% of stimulus-subspace variance; the only dimension stimulus and behaviour share is the population mean rate (85% positive weights); identity decodes from the stimulus subspace at 10.1% error against 53 to 57% from the behavioural subspaces (Stringer 2019 Science).
- Theory: hill position is the stimulus, hill height the certainty, gain proportional to one over the variance, contrast acting through the gain (Ma 2006).
- Other senses: locust antennal lobe, concentration-specific patterns cluster by odour identity (Stopfer 2003, abstract); mouse piriform cortex, identity ensembles concentration-invariant through recurrent inhibition, peak amplitude rising with concentration, invariance lost when the recurrence is removed (Bolding and Franks 2018).

### Against or qualifying

Contrast is not a homogeneous gain at single-cell resolution
- Mouse layer 2/3, two-photon: contrast gains differ across cells; decoders trained at one contrast fail at another (p < 1e-9 at 100%, p < 2e-3 at 40%); only a 25% chance the same cell is most informative at both contrasts; internal gain fluctuations are homogeneous and preserve the code (Lee 2019, PARTLY: 18 of 28 fields of view sedated with fentanyl and dexmedetomidine; the awake-only replication is Figure 14, not Figure 10).
- Mouse: heterogeneous contrast response functions "impl[y] that the direction of population responses will likely change with contrast" (Tring 2024, Discussion, citing earlier work not checked here). Mouse layer 4: selectivity sharpens with contrast (Li 2012, abstract); a model of it (Dai 2018).
- Cat: contrast adaptation shifts the contrast-response curve along log contrast by an amount that "varies considerably from cell to cell", time constant about 6 s (Ohzawa 1985; Ohzawa 1982): a sensitivity change, not a fixed multiplication.
- Pooled invariance is not automatic: a sum of invariant neurons "will not itself be separable" in general; it holds in cat because tuning width and semisaturation contrast are independently distributed (Busse 2009, Appendix and Figure 2); "an average of contrast-invariant neurons does not guarantee contrast invariance of the population" (Kraynyukova 2022).

State changes carry components that are not a shared scale
- Additive: the offset in Lin 2015 "affects different neurons to different degrees"; additively shifted macaque neurons lose information as population activity rises (Arandia-Romero 2016); locomotion has "nonmultiplicative effects" (Erisken 2014, abstract); arousal suppresses spontaneous firing while locomotion raises rates, encoding quality following arousal (Vinck 2015); the attentional appearance boost fits "an increased input baseline" (Cutrone 2014).
- Multidimensional: the behavioural component is high-dimensional and orthogonal to the stimulus, with one shared dimension (Stringer 2019 Science); uninstructed movements explain 38.3% of single-trial variance against 17.6% for task variables (Musall 2019, PARTLY: one Results quotation is in the Introduction); a generative twin's shared latent is three-dimensional and pushes areas in opposite directions (Bashiri 2021); a global mode orthogonal to sensory modes (Ebrahimi 2022, abstract).
- Per neuron, not shared: the slow part of the gain is private (Goris 2014); modulators enter each neuron with its own weight (Rabinowitz 2015); in the twins behaviour is a per-neuron multiplicative gain (Sinz 2018) or an input to the feature computation (Franke 2022; Wang 2025, removing the modulation module costs 2.8%).

Some gains change the pattern itself
- Locomotion gain depends on cell class and stimulus size and "changed the relative response to large and small stimuli" (Dipoppa 2018, mouse two-photon). Pupil dilation alone shifts colour selectivity towards ultraviolet, separate from the locomotion gain (Franke 2022).
- Feature-based attention scales each middle-temporal neuron by about 12% yet raises population selectivity (Martinez-Trujillo and Treue 2004); a narrow attention field sharpens tuning in the model (Reynolds and Heeger 2009).
- DOI in anesthetized macaque V1 suppresses high-firing and facilitates low-firing neurons (Watakabe 2009, 44 neurons). DOI in awake mouse: single-unit peak rates move both ways about an unchanged mean (p = 0.181, n = 187); surround suppression (both normalisation coefficients) and the onset transient fall (Michaiel 2019). Psilocybin in human V1 to V3 leaves activation unchanged and reduces surround suppression (Aqil 2025, 7 tesla fMRI, n = 12).
- Serotonin's gain is "activity gain", not "contrast gain": the activity-gain model wins (p < 1e-6, n = 99), so the neurons are not in the state a lower-contrast stimulus would produce (Seillier 2017).
- A normalisation pool learned from macaque V1 is feature-specific, not the whole population (Burg 2021, PARTLY: two location labels wrong, substance confirmed).
- One psychedelic dose with no gain change: psilocybin 1 mg/kg in mouse layer 2/3, "no consistent changes in the stimulus-induced neural response" (Zirkel 2025, preprint, not peer reviewed).

Summary of (a): a shared gain that leaves tuning alone is the published first-order description for locomotion, attention and serotonin, and pooled profiles are contrast-invariant in cat, macaque and mouse. At single-cell resolution in mouse, contrast is a heterogeneous gain that moves the code, state has additive and multidimensional parts, and some state variables move tuning. For DOI, single-neuron tuning summaries are unchanged and the rate changes are bidirectional.

## 2. Consequence (b): magnitude reads as perceived contrast or vividness

### For
- Attention, human psychophysics: a 3.5% cued grating looked like 6% (Carrasco, Ling and Read 2004); a cued 29% and an uncued 36% both matched 32% (Liu 2009); early cortical enhancement correlated with reports of higher contrast (Störmer 2009, electroencephalography). Attention raises apparent saturation and leaves hue alone (Fuller and Carrasco 2006): the intensity dimension moves, the identity dimension does not; the strongest single fact for (b). Saturation and contrast are "prothetic", hue "metathetic" (Carrasco and Barbot 2019, review, PARTLY: its re-weighting explanation covers spatial frequency, flicker and speed only).
- Attention, macaque physiology: the gain is a contrast equivalent (Reynolds, Pasternak and Desimone 2000; Reynolds and Heeger 2009); attention and contrast "share a nonlinearity" (Martinez-Trujillo and Treue 2002).
- Adaptation, human: perceived contrast falls (Georgeson 1985); thresholds rise fivefold, channel-specifically (Blakemore and Campbell 1969); the neural counterpart is contrast gain control (Ohzawa 1985, cat).
- Human V1 amplitude as the currency of contrast: an increment is detected when the fMRI response rises by a criterion amount (Boynton 1999); activity follows the percept, false alarms above misses (Ress and Heeger 2003; Ress, Backus and Heeger 2000).
- Informational reading: gain is certainty (Ma 2006); "a change in multiplicative gain can affect population activity in a very similar way to a change in stimulus contrast", gain fluctuations cutting contrast discriminability fivefold (Lin 2015); normalisation "discards information about contrast to encode image pattern" (Carandini and Heeger 2012, PARTLY: a Box 2 rationale, not a reviewed V1 finding); the norm is a power law in contrast (Tring 2024); in olfaction amplitude carries concentration (Bolding and Franks 2018).
- Psychedelic phenomenology: "colors as more saturated, with increased brightness and contrast" (Kometer and Vollenweider 2018, review abstract); brightness, acuity and intensity items load on the Hallucinogen Rating Scale's Vision factor, rising with dose (Calder 2024); low-dose LSD raised reported saturation by 2.63 [0.38, 6.13] (Jaeckel 2026, n = 30); 12 of 15 subjects preferred less brightness at the psilocybin peak (Fischer 1969, PARTLY: the quoted p value belongs to another table).

### Against or qualifying
- The sign problem. In V1 the drugs lower evoked gain: DOI in awake mouse (Michaiel 2019), serotonin in awake macaque (Seillier 2017), raphe stimulation in mouse where serotonin 2A receptors act divisively on evoked gain (-0.38 plus or minus 0.01) and serotonin 1A receptors on spontaneous activity (Azimi 2020). People report intensification. Direct measurements show no global change in apparent contrast: an isolated grating unchanged under 25 mg psilocybin (-0.63%; only surround suppression of apparent contrast grew, -7.48% and -5.34%, n = 6) (Swanson 2024); grating contrast sensitivity unchanged (Carter 2004, n = 9); low-dose LSD left surround suppression untouched (Bayes factor 0.005) while saturation reports rose (Jaeckel 2026); LSD raises the absolute threshold, photopic more than scotopic (Carlson 1958, 9 subjects); hue discrimination worsens while after-image colour reports increase (Hartman and Hollister 1963, 20 subjects); the after-image threshold rises and tracks reported alterations, rank correlation 0.88 (Keeler 1965). What changes is contextual, temporal and generative: surround interactions (Swanson 2024; Aqil 2025, Ebbinghaus illusion up 38% and 59%), rivalry slowing with more mixed percepts, not blocked by ketanserin (Carter 2005; Carter 2007), the N170 potential falling in step with hallucination ratings (r = 0.73), blocked by ketanserin (Kometer 2013; Kometer 2011).
- The one mouse perceptual test: detection and reaction time tracked population heterogeneity, not the mean; "not a general gain increase in population activity, but rather more complex changes in response strengths within a population determine the behavioral accuracy"; the mean rose with physical contrast but did not predict reaction time (Montijn 2015, mouse V1 two-photon, about 100 neurons).
- Magnitude is read after normalisation: perceived contrast is equalised across channels of very different sensitivity (Georgeson and Sullivan 1975); adaptation subtracts a third of the adapting contrast, which "rules out a simple gain-reduction hypothesis" (Georgeson 1985).
- Gain and contrast dissociate in the neurons: serotonin's gain change "differs quantitatively from decreasing contrast" (Seillier 2017); locomotion's rate increase and arousal's encoding enhancement separate (Vinck 2015).
- Gain-like manipulations also move what-like dimensions: apparent spatial frequency and gap size (Gobell and Carrasco 2005), size by 4 to 12% (Anton-Erxleben 2007); channel re-weighting explains spatial frequency, flicker and speed (Carrasco and Barbot 2019, PARTLY: not offered for size or gap); a dissent attributes the effects to sensory interaction (Schneider 2006).
- Gain noise is not harmless to content: it also hurts coarse orientation discrimination (Lin 2015).
- No study measures perceived contrast or vividness in a mouse; no psychedelic study measures the population pattern.

A version of (b) that survives (interpretation): the vividness belongs to whichever signal dominates, internal or stimulus-driven, not to the evoked gain. "Stimulus-driven cortical excitation is overwhelmed by spontaneous neuronal excitation" (Kometer 2013); separable gains on spontaneous and evoked activity (Azimi 2020); lower sensory gain shifting "the balance toward the internally generated signals" (Seillier 2017, Discussion). A different claim, needing a recording that separates the two components.

## 3. Published analyses that normalise each population vector across neurons

None decodes identity from unit-length or cosine-compared per-trial vectors across a gain state in V1; two sweeps searched for it. What exists:

- One gain and one offset per trial, fitted to all units, tested on held-out counts (Lin 2015). Affine beats additive-only (p < 1e-12) and multiplicative-only (p < 1e-16); the gain is shared, the offset enters each unit through its own coupling; contrast discriminability drops fivefold as the gain's coefficient of variation goes from 0 to 0.5.
- One multiplicative factor per trial inside the stimulus subspace after z-scoring each neuron (Stringer 2019 Science): 89% of that variance, predicted from face motion (r = 0.61). Related: z-scoring on spontaneous activity and projecting out 32 spontaneous principal components (Stringer 2019 Nature); a shared single-trial gain in a decoder changed orientation error only from 2.31 to 2.20 degrees, and subtracting spontaneous patterns did not matter (Stringer 2021, PARTLY: preprint numbers; the published paper reports different counts and thresholds).
- Heterogeneity as distance of the z-scored vector from the uniform-scaling diagonal, "the gradient along which the mean changes, as well as the axis where heterogeneity is zero" (Montijn 2015): detection follows heterogeneity, not the mean. The nearest published split of a population vector into a gain axis and a pattern remainder.
- Trials split by total population activity, tuning regressed between halves (Arandia-Romero 2016): multiplicative neurons gain information with population activity, additive ones lose it, the total barely moves.
- A gain per neuron per trial, gamma-distributed with mean 1 (Goris 2014); latent shared modulators with per-neuron weights (Rabinowitz 2015).
- Separability of pooled profiles: circular Gaussian times contrast function, 98.5% (Busse 2009); singular value decomposition, 99.9% (Kraynyukova 2022).
- The norm as the quantity: about 10% variation across orientation at high contrast (Ringach 2010); a power law in contrast and probability, direction not analysed (Tring 2024).
- Whitening by the covariance: variability confined to non-coding directions, half of single-neuron noise predictable (Montijn 2016).
- Euclidean-distance classification of raw counts, leave-one-out; invariance delivered by the circuit, not the analysis (Bolding and Franks 2018).
- Rank order coding: strongly driven cells fire first, order is the code, 1 to 2% of cells identify an object; invariant to a common monotonic rescaling by construction, contrast invariance argued not demonstrated in the text read (Thorpe 2001; Van Rullen and Thorpe 2001, abstract only).
- Divisive normalisation as a fitted model: both coefficients reduced by DOI (Michaiel 2019); serotonin 2A activation accounts for normalisation across contrasts (Azimi 2020); in human population-receptive-field models only the activation constant moved under psilocybin (Aqil 2025); a learned pool is feature-specific (Burg 2021, PARTLY).
- Digital twins: every model divides each neuron by its training-set standard deviation (Lurz 2021; Walker 2019, PARTLY: preprint only, with mean subtraction there), a per-neuron scale leaving the across-neuron pattern and the per-trial shared gain untouched; behaviour enters as a per-neuron multiplicative gain (Sinz 2018) or as input features (Franke 2022; Wang 2025); none normalises per trial.

Known costs of normalising each population vector
- It throws away the norm, where contrast lives (Tring 2024; Lin 2015; Ma 2006; Carandini and Heeger 2012 Box 2, PARTLY). Every contrast-like or vividness-like claim goes with it.
- It does not remove a heterogeneous gain: dividing by a scalar leaves per-cell gain differences in the direction, so a turned unit vector can be a heterogeneous gain rather than a change of content (Lee 2019, PARTLY; Tring 2024; Watakabe 2009; Michaiel 2019).
- Cosine removes scale only; correlation across neurons removes scale and the across-neuron mean. Neither removes a structured additive offset (Lin 2015) or a change of spontaneous rate (Azimi 2020; Vinck 2015), both of which rotate the vector.
- A common rate change alone creates apparent overlap between stimulus and behaviour subspaces, because both move the population mean (Stringer 2019 Science). Since that mean is the one dimension they share, removing it removes the shared part: the one case where normalising is exactly right.
- Low norm, noisy direction: the sphere holds for high-contrast responses (Ringach 2010); low gain is a wide posterior (Ma 2006). Cosine similarity between quiet moments is mostly noise similarity.
- Additive versus multiplicative needs a zero: distinguishable within a recording, where the offset is independent of drive across stimuli (Lin 2015), not across recordings without a shared scale.

## 4. What this implies for a study that can only trust activity relative to each recording (interpretation)

Answerable from patterns alone
- Whether the drug changes what is encoded: decoder trained in one condition, tested in the other (Lee 2019's design, PARTLY; Stringer 2019 Science). A homogeneous gain leaves it intact; a heterogeneous gain breaks it.
- Whether the gain is homogeneous: the per-cell distribution of post-to-pre ratios (Lee 2019; Michaiel 2019; Watakabe 2009). The spread is the result, not the mean.
- Whether the response is separable, tuning times condition factor (Busse 2009; Kraynyukova 2022).
- How much pattern change remains after the best shared scale and offset are fitted per moment (Lin 2015; Montijn 2015). This is the quantity the hypothesis puts at stake.
- Whether the shared component is one-dimensional: variance along the population-mean axis against the orthogonal remainder (Stringer 2019 Science).
- Single-neuron tuning and receptive-field summaries, surround and context ratios (Michaiel 2019; Aqil 2025); the stimulus-driven to spontaneous ratio within a recording (Kometer 2013; Azimi 2020).

Needing magnitude
- "Gain down" (Michaiel 2019) is itself a magnitude claim, trustworthy only where pre and post share a scale: same cells, same imaging gain, same indicator state, one continuous session. Across recordings a magnitude difference is a claim about the scale, not the brain.
- Contrast-like versus activity-like (Seillier 2017's two models) needs several contrasts within each condition; with natural images at one contrast it cannot be asked.
- Consequence (b) as perception is not answerable from neural data; no mouse appearance measure exists. From patterns and norms one can say only whether the drug moves activity along the gain axis or along the pattern. Montijn 2015 is the warning: detection followed the pattern, not the mean.

How magnitude should be reported
- As a scalar relative to a within-recording reference (the pre-drug arm, or a reference stimulus shown in both arms), as the published gains are normalised to a mean of 1 (Goris 2014; Lin 2015), or as the norm in units of that reference (Ringach 2010; Tring 2024).
- Always beside its heterogeneity, the per-cell ratio distribution (Lee 2019; Michaiel 2019). A single scalar hides bidirectional change.
- Separately for evoked and spontaneous activity (Azimi 2020; Michaiel 2019; Vinck 2015), because a per-moment normalisation mixes them and the hypothesis's "magnitude" is the evoked gain.
- With the fraction of variance a single shared factor explains (Stringer 2019 Science's 89%).
- Never as a perceptual claim.

Position (interpretation). I think we have (a) as a usable first-order model with a residual to fit rather than assume away, and (b) only in its informational form. I'd guess DOI is a heterogeneous gain, because the two DOI datasets with single units found rate-dependent or bidirectional change (Watakabe 2009; Michaiel 2019). I'd try the affine fit per moment (Lin 2015) on each recording, report the pattern change left after the best shared scale and offset, and compare it with the pattern change across contrast within a condition (Lee 2019) and across arousal states (Niell and Stryker 2010; Stringer 2019 Science); then cross-condition decoding. The norm goes in its own figure, in units of the pre-drug arm, with the per-cell ratio histogram beside it.

## 5. Open questions and unverified sources

Open
1. Is DOI's gain homogeneous across cells in awake mouse V1? Michaiel 2019 has bidirectional rates and no population analysis; Watakabe 2009 is anesthetized macaque. No cross-condition decoding exists for any psychedelic.
2. Does identity survive, in the normalised pattern, across a drug state in V1? No published test.
3. Is contrast a shared gain in awake mouse layer 2/3? Lee 2019 is mostly sedated; the awake replication is one figure.
4. Which magnitude, if any, maps to vividness under psychedelics, given the sign problem? Spontaneous against evoked (Azimi 2020) and internal against stimulus-driven (Kometer 2013) are the candidates.
5. Perceived contrast has never been measured in a mouse; detection tracked heterogeneity (Montijn 2015).
6. Is the normalisation pool the whole population or feature-specific (Burg 2021, PARTLY, macaque)? This decides which "relative activity" the brain computes.
7. Dose and drug: psilocybin 1 mg/kg produced no evoked change in mouse V1 (Zirkel 2025, preprint); DOI 10 mg/kg did (Michaiel 2019).
8. How the direction of the population vector moves with contrast (Tring 2024 defers it to earlier work not checked here).
9. "Invariance" in the twin literature means image transformations preserving a single neuron's response magnitude (Ding 2026), not this hypothesis's population-scale sense.

Not usable, excluded from everything above
- Albrecht and Hamilton 1982: UNVERIFIABLE; no sentence readable. Everything it was cited for also rests on confirmed sources.
- Blakemore, Muncey and Ridley 1973: UNVERIFIABLE.
- Tring and Ringach 2018: cited inside Tring 2024, never checked.
- Van Rullen and Thorpe 2001's contrast-invariance claim: abstract only.
- Walker 2019's published Methods, and the statement that behaviour was frozen at its mean for MEI synthesis: the preprint says it only for the oracle computation (Sinz 2018 has no MEIs; Cobos 2022's text covers training only).
- Stringer 2021's decoding numbers: preprint only.
- Stringer 2019 Science's normalisation method: unreachable supplement; findings confirmed.
- Hollister and Hartman 1962: read only as Keeler 1965's paraphrase.
- Any 5D-ASC item worded as brighter colours: item texts not printed (Dittrich 1998; Studerus 2010).
- Carrasco and Barbot 2019's re-weighting explanation for size and gap size; Goris 2014's "most" of pairwise correlation; Fischer 1969's p value: each overstated by a sweep, corrected above.
