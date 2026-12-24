# An internal change referred to the input: what is published

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-23, for the last step of Sprint 35 (the invariants), as one of four literature reviews made side by side, each from a brief written before the measurements were finished. 64 sources: 29 read in full text, 34 as abstracts, 1 not verified. Every source is marked by how far it was opened: VERIFIED-FULLTEXT, VERIFIED-ABSTRACT or UNVERIFIED. Kept as written, less its temporary file paths.
- **the question, Doug's (2026-12-23):** *"What if a metamer of a nervous system represents a much more general change to a neural network?"*
- **used in:** [What the four pictures share](../research-notes/12-what-the-four-pictures-share.md) and the reports [Psychedelic metameric invariants](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants.pdf) (the theory, 2026-12-25) and [its data](../../../src/reports/the-remembered-impression/psychedelic-metameric-invariants-data.pdf) (which had the first name until then).

---

**How to read it, now that the measurements are in.**

- "The brief" is what the review was given (below). Formula (i) is the pull-back: to first order the metamer is the image plus J⁺ times the knob's change of activity, J the Jacobian of the twin's cells with respect to the picture. Formula (ii) is the special case of one gain on all cells of a network homogeneous in its input: the pull-back is then a change of contrast of the part of the picture the cells see.
- **What the twin gave.** A picture reaches 37% of the knob's change (1,054 images). 48% of the asked change lies in the 200 directions of activity that pictures move most (a random change: 19%).
- **Formula (ii)'s premise does not describe the knob.** One gain for all neurons accounts for 0.1% of the knob's change, and its picture is nothing like DOI's (cosine −0.09). Each neuron's own gain accounts for 62% (held out), a shift alone 54%, both 64%. That is the review's own caution (its entries 16 to 19): a state that is not one uniform gain has no single contrast equivalent.
- Its prediction 1 (a second, picture-specific component) is what the report finds as the part that depends on the image: 36% of the change, drawn on the object along its contours.

## The brief's statement of the situation

Written generic on purpose, so that no search carried a name or a project detail; "the lead scientist" is Doug. Its numbers are the early ones named above.

> A model of visual cortex f(x; s) maps a picture x and an internal state s (for example the dose of a serotonergic psychedelic) to predicted neural activity. A "metamer of the state change" is the picture m that satisfies f(m; s0) = f(x; s1): the picture which, seen in the ordinary state, evokes the activity that x evokes in the changed state. The lead scientist asks: "What if a metamer of a nervous system represents a much more general change to a neural network?" In other words: when can a change INSIDE a network (a gain, an offset, a changed weight, a neuromodulator) be re-expressed exactly or approximately as a change of its INPUT, and which internal changes map to input changes that keep the input's natural statistics?
>
> Two pieces of mathematics we have, to check against the literature:
> (i) To first order, m = x + J^+ (f(x; s1) - f(x; s0)), with J the Jacobian of f with respect to the picture: the internal change is pulled back through the pseudo-inverse of the Jacobian, so the picture change is a weighted sum of the cells' gradients (their local receptive fields at x).
> (ii) If f is positively homogeneous of degree p in the picture (f(a x) = a^p f(x), as for a bias-free rectifier network), Euler's theorem gives J x = p f(x), so a uniform gain change of all cells by a factor (1 + g) pulls back to m = x + (g/p) P x, with P the projection onto the row space of J: a pure contrast change of the visible part of the picture. And the first gradient step of a gain metamer is the DeepDream direction (the gradient of the squared norm of the activity).
> Is (i) or (ii), or an equivalent, published? Under what names?

## The review

## The answer first

- **Formula (i) is a known result under other names.** It is the minimum-norm solution of the linearised matching problem. I did not find it applied to a state change of a model of cortex.
- **Formula (ii) is published in pieces, not as a whole.** J(x)x = f(x) for bias-free rectifier networks is in print (entries 47, 48), and "gain equals contrast" is the contrast-gain regime of the normalization model of attention (entry 3). I did not find the pull-back (g/p)Px itself. The DeepDream claim is confirmed from the released code (entry 28).
- **No published metamer of a state change turned up**, in the strict sense f(m; s0) = f(x; s1), in four targeted searches. That is absence in my searches, not proof of absence. The nearest are entries 10, 19, 33 and 38.
- The sharpest caution for a serotonergic state knob: the one direct test of "is the serotonin effect a contrast reduction?" in V1 said no for most cells (entry 16).
- Six points in the brief did not match the sources; they are listed after the source list.

There are 64 sources: 29 read in full text, 34 at abstract level, 1 not verified.

## How to read the entries

- According to PubMed: every entry with a PMID was read in its PubMed record (title, abstract, identifiers) through the PubMed connector. The PMID links to that record and the DOI link sits beside it.
- "PMC" means the open full text in PubMed Central, read through the same connector, because the PMC web pages refused direct fetches.
- Text in quotation marks was extracted from the source text by keyword search, not recalled. Formulas whose symbols were lost in PDF extraction are written outside the quotation marks.
- "Found" is what the source shows. "Bears" is my reading of why it matters here.

## 1. An internal change measured as an equivalent stimulus

1. Carrasco, Ling & Read (2004). Attention alters appearance. Nature Neuroscience 7(3):308–313. PMID [14966522](https://pubmed.ncbi.nlm.nih.gov/14966522/), DOI [10.1038/nn1194](https://doi.org/10.1038/nn1194). Also opened: https://www.cns.nyu.edu/csh/csh06/PDFs/CarrascoLingRead-04.pdf
   - Found: the internal change is transient covert attention and the equivalent is more contrast. Observers reported the orientation of the Gabor that "appeared higher in contrast", and the match point moved: "a 3.5% contrast, 4 cpd cued test stimulus appeared to the observers to be 6% contrast"; "a 16% contrast, 4 cpd cued test stimulus appeared to the observers to be 22% contrast". Controls were a neutral cue, a lengthened cue interval (effect gone) and a reversed instruction.
   - Bears: this is a behavioural match of two different pictures across two internal states, along a natural axis. The factor falls from about 1.7 to about 1.4 as contrast rises (my arithmetic), so it is not one constant gain.
   - Status: VERIFIED-FULLTEXT

2. Reynolds, Pasternak & Desimone (2000). Attention increases sensitivity of V4 neurons. Neuron 26(3):703–714. PMID [10896165](https://pubmed.ncbi.nlm.nih.gov/10896165/), DOI [10.1016/s0896-6273(00)81206-4](https://doi.org/10.1016/s0896-6273(00)81206-4).
   - Found: the paper sets the two accounts against each other: "a multiplicative increase in firing rate or… an increase in the effective strength of the stimulus". Result: "Attention caused greater increases in response at low contrast than at high contrast, consistent with an increase in effective stimulus strength. On average, attention increased the effective contrast of the attended stimulus by a factor of 1.51".
   - Bears: this is the neural version of entry 1, and the template for testing whether a state is a stimulus change or an output gain.
   - Status: VERIFIED-ABSTRACT

3. Reynolds & Heeger (2009). The normalization model of attention. Neuron 61(2):168–185. PMID [19186161](https://pubmed.ncbi.nlm.nih.gov/19186161/), [PMC2752446](https://pmc.ncbi.nlm.nih.gov/articles/PMC2752446/), DOI [10.1016/j.neuron.2009.01.002](https://doi.org/10.1016/j.neuron.2009.01.002).
   - Found: with a small stimulus and a large attention field, "the effect of attention is simply to multiply the stimulus drive by a constant, which predicts a pure change in contrast gain by a factor of γ." Otherwise "the effect of attention should systematically shift from response gain to contrast gain by appropriate manipulations of the stimulus size and attention field size." Only neurons "with responses that saturated at high contrasts" could tell the two apart.
   - Bears: it gives the published condition for "internal gain equals stimulus change". The gain must act on the drive, uniformly over the normalization pool, before saturation.
   - Status: VERIFIED-FULLTEXT

4. Martínez-Trujillo & Treue (2002). Attentional modulation strength in cortical area MT depends on stimulus contrast. Neuron 35(2):365–370. PMID [12160753](https://pubmed.ncbi.nlm.nih.gov/12160753/), DOI [10.1016/s0896-6273(02)00778-x](https://doi.org/10.1016/s0896-6273(02)00778-x).
   - Found: attention is "an effect reminiscent of the bottom-up effect of changes in stimulus contrast"; "stimulus and attentional effects share a nonlinearity", with "higher response gain for both contrast and attentional changes for intermediate contrast stimuli and smaller gain for low- and high-contrast stimuli."
   - Bears: if a state is a contrast change, its effect on activity follows the slope of the contrast response. Prediction 2 uses this signature.
   - Status: VERIFIED-ABSTRACT

5. McAdams & Maunsell (1999). Effects of attention on orientation-tuning functions of single neurons in macaque cortical area V4. J Neurosci 19(1):431–441. PMID [9870971](https://pubmed.ncbi.nlm.nih.gov/9870971/), DOI [10.1523/JNEUROSCI.19-01-00431.1999](https://doi.org/10.1523/JNEUROSCI.19-01-00431.1999).
   - Found: "The effects of attention were consistent with a multiplicative scaling of the driven response to all orientations. We also found that attention did not cause systematic changes in the undriven activity". The median increase was 26% in V4 and 8% in V1.
   - Bears: gain on the driven response with the pattern kept is the favourable case for formula (ii).
   - Status: VERIFIED-ABSTRACT

6. Salzman, Britten & Newsome (1990). Cortical microstimulation influences perceptual judgements of motion direction. Nature 346:174–177. PMID [2366872](https://pubmed.ncbi.nlm.nih.gov/2366872/), DOI [10.1038/346174a0](https://doi.org/10.1038/346174a0). Also opened: https://www.nature.com/articles/346174a0 (abstract).
   - Found: "Microstimulation biased the animals' judgements towards the direction of motion encoded by the stimulated neurons."
   - Bears: the internal change is current injected into an MT direction column. The equivalence measure is in entry 7.
   - Status: VERIFIED-ABSTRACT

7. Newsome, Britten, Salzman & Movshon (1990). Neuronal mechanisms of motion perception. Cold Spring Harbor Symposia on Quantitative Biology 55:697–705. DOI [10.1101/SQB.1990.055.01.065](https://doi.org/10.1101/SQB.1990.055.01.065). Opened: https://www.cns.nyu.edu/~tony/Publications/newsome-britten-salzman-movshon-1990.pdf
   - Found: "The magnitude of the leftward shift, expressed in the percentage of correlated dots, provides a measure of the microstimulation effect in units of the visual stimulus." One site was "equivalent to the addition of 7.7% correlated dots to the visual stimulus", another 20.1%. A figure axis reads "Equivalent Visual Stimulus (% Correlated Dots)", over 62 experiments in three monkeys.
   - Bears: this is the classic "internal change in units of the stimulus", read off the horizontal shift of a psychometric function. It is where I could verify the phrase.
   - Status: VERIFIED-FULLTEXT

8. Salzman, Murasugi, Britten & Newsome (1992). Microstimulation in visual area MT: effects on direction discrimination performance. J Neurosci 12(6):2331–2355. PMID [1607944](https://pubmed.ncbi.nlm.nih.gov/1607944/), DOI [10.1523/JNEUROSCI.12-06-02331.1992](https://doi.org/10.1523/JNEUROSCI.12-06-02331.1992). With Murasugi, Salzman & Newsome (1993). Microstimulation in visual area MT: effects of varying pulse amplitude and frequency. J Neurosci 13(4):1719–1729. PMID [8463847](https://pubmed.ncbi.nlm.nih.gov/8463847/), DOI [10.1523/JNEUROSCI.13-04-01719.1993](https://doi.org/10.1523/JNEUROSCI.13-04-01719.1993).
   - Found: in 1992, effects were significant in 89 of 139 experiments, 86 of them toward the preferred direction. In 1993, at 80 µA "the directional bias in the monkeys' choices was reduced or eliminated" and the pulses "introduced 'noise' into the neural circuitry encoding motion direction".
   - Bears: a weak, local internal change has a stimulus equivalent; a strong, spread one becomes noise with none.
   - Status: VERIFIED-ABSTRACT (both). I did not read the 1992 paper's own equivalence numbers.

9. Nichols & Newsome (2002). Middle temporal visual area microstimulation influences veridical judgments of motion direction. J Neurosci 22(21):9530–9540. PMID [12417677](https://pubmed.ncbi.nlm.nih.gov/12417677/), DOI [10.1523/JNEUROSCI.22-21-09530.2002](https://doi.org/10.1523/JNEUROSCI.22-21-09530.2002).
   - Found: neurons "with widely disparate preferred directions can cooperate to shape direction estimates… consistent with a distributed coding scheme like vector averaging, whereas neurons with nearly opposite preferred directions seem to compete in a manner consistent with the winner-take-all hypothesis".
   - Bears: the stimulus equivalent of an internal change depends on the stimulus it is paired with.
   - Status: VERIFIED-ABSTRACT

10. Shahbazi, Ma, Pernuš, Scheirer & Afraz (2024). Perceptography unveils the causal contribution of inferior temporal cortex to visual perception. Nature Communications 15(1):3347. PMID [38637553](https://pubmed.ncbi.nlm.nih.gov/38637553/), [PMC11026389](https://pmc.ncbi.nlm.nih.gov/articles/PMC11026389/), DOI [10.1038/s41467-024-47356-8](https://doi.org/10.1038/s41467-024-47356-8).
    - Found: monkeys detected a brief optogenetic impulse in inferior temporal cortex while a seed image was swapped for a perturbed one for 150 ms. A generator ("DaVinci") and a feature model ("Ahab") evolved the perturbations that raised false alarms. "The image that scored highest within a winning family was named a perceptogram, as viewing it was hard for the animal to distinguish from the perceptual state induced by brain stimulation." Perceptograms drew a mean false-alarm rate of 70.2%, against 2.8 to 6.1% at baseline.
    - What they look like: "their structure strongly depends on the seed image"; "most of the perceptograms show image changes that are off the manifold of natural objects" (3 of 20 scored as natural images); "the amount of feature warping in the winning perceptograms was remarkably higher when higher cortical illumination was applied".
    - Bears: this is the nearest published thing to a state-change metamer, established by behaviour and not through an encoding model. The equivalent picture change depends on the picture, and a local change deep in the hierarchy mostly leaves natural statistics.
    - Status: VERIFIED-FULLTEXT

11. Pelli (1981). Effects of visual noise. PhD thesis, University of Cambridge. Opened: https://denispelli.com/pubs/pelli1981thesis.pdf (scan, read as OCR text).
    - Found: "The linearity of electronic amplifiers guarantees that all the noise in an amplifier may be referred to its input." For noise that is not additive or arises after a nonlinearity: "In general such noise could not be referred to the visual field; there may be no equivalent input noise." Also: "the existence of an equivalent input noise for each channel does not imply the existence of an equivalent input noise for the ensemble."
    - Bears: this is the oldest clear statement of the general idea and its limits. "Referring to the input" is the name, linearity is the condition, and the ensemble caveat is the population-level remainder.
    - Status: VERIFIED-FULLTEXT

12. Pelli & Farell (1999). Why use noise? JOSA A 16(3):647–653. PMID [10069051](https://pubmed.ncbi.nlm.nih.gov/10069051/), DOI [10.1364/josaa.16.000647](https://doi.org/10.1364/josaa.16.000647).
    - Found: "visual sensitivity is a product of two factors that are each invariant with respect to many properties of the stimulus and task"; the paper shows "how to do the factoring of sensitivity into efficiency and equivalent noise".
    - Bears: it is the standard recipe for expressing an internal limit as an input quantity.
    - Status: VERIFIED-ABSTRACT

13. Lu & Dosher (1998). External noise distinguishes attention mechanisms. Vision Research 38(9):1183–1198. PMID [9666987](https://pubmed.ncbi.nlm.nih.gov/9666987/), DOI [10.1016/s0042-6989(97)00273-3](https://doi.org/10.1016/s0042-6989(97)00273-3). With Lu & Dosher (1999), Characterizing human perceptual inefficiencies with equivalent internal noise, JOSA A 16(3):764, full text opened at https://sites.socsci.uci.edu/~maplab/webdocs/JOSA99.pdf; and Lu & Dosher (2008), Psychol Rev 115(1):44–82, PMID [18211184](https://pubmed.ncbi.nlm.nih.gov/18211184/), DOI [10.1037/0033-295X.115.1.44](https://doi.org/10.1037/0033-295X.115.1.44).
    - Found: attention acts as "signal enhancement, distractor exclusion, or internal noise suppression", each with a signature under added external noise. The data "are characteristic of a signal enhancement, or equivalently, an internal additive noise reduction mechanism of attention." 2008: "The perceptual template model provided the best account of all the empirical data in the visual domain."
    - Bears: it classifies a state change by which input manipulation it equals. That is a ready taxonomy of kinds of equivalent input change.
    - Status: VERIFIED-ABSTRACT (1998, 2008); the 1999 paper VERIFIED-FULLTEXT

14. Levi & Klein (1990). Equivalent intrinsic blur in spatial vision. Vision Research 30(12):1971–1993. PMID [2288101](https://pubmed.ncbi.nlm.nih.gov/2288101/), DOI [10.1016/0042-6989(90)90016-e](https://doi.org/10.1016/0042-6989(90)90016-e).
    - Found: stimulus blur has little effect until it exceeds a critical value: "We operationally define this transition point as the equivalent intrinsic blur or Bi."
    - Bears: an internal limit is expressed as an equivalent picture operation (blur) that keeps natural statistics.
    - Status: VERIFIED-ABSTRACT

15. Ohzawa, Sclar & Freeman (1982). Contrast gain control in the cat visual cortex. Nature 298:266–268. PMID [7088176](https://pubmed.ncbi.nlm.nih.gov/7088176/), DOI [10.1038/298266a0](https://doi.org/10.1038/298266a0). And (1985). Contrast gain control in the cat's visual system. J Neurophysiol 54(3):651–667. PMID [4045542](https://pubmed.ncbi.nlm.nih.gov/4045542/), DOI [10.1152/jn.1985.54.3.651](https://doi.org/10.1152/jn.1985.54.3.651).
    - Found: after adaptation, "contrast-response functions shift laterally along a log-contrast axis"; "We define this process as contrast gain control." "The degree to which this contrast adjustment occurs varies considerably from cell to cell."
    - Bears: a lateral shift on a log-contrast axis is a multiplicative change of effective contrast, cell by cell. The spread across cells means no single picture contrast matches the whole population.
    - Status: VERIFIED-ABSTRACT

16. Seillier, Lorenz, Kawaguchi, Ott, Nieder, Pourriahi & Nienborg (2017). Serotonin decreases the gain of visual responses in awake macaque V1. J Neurosci 37(47):11390–11405. PMID [29042433](https://pubmed.ncbi.nlm.nih.gov/29042433/), [PMC5700422](https://pmc.ncbi.nlm.nih.gov/articles/PMC5700422/), DOI [10.1523/JNEUROSCI.1339-17.2017](https://doi.org/10.1523/JNEUROSCI.1339-17.2017).
    - Found: they asked "whether the serotonin-induced changes mimic a reduction in contrast". "The modulation by serotonin has qualitative similarities with that for a decrease in stimulus contrast, but differs quantitatively from decreasing contrast." "While the contrast-gain model provided a better fit to the data for a small number of cells…, the activity-gain model performed substantially better in most cases". "A simple subtractive change of a threshold-linear spiking nonlinearity can therefore capture the serotonin-induced modulation".
    - Bears: this is the direct published test of whether a serotonergic state change is a picture-contrast change, and for most cells it is not. The best description is a threshold shift, which is neither proportional to the response nor a contrast change.
    - Status: VERIFIED-FULLTEXT

17. Michaiel, Parker & Niell (2019). A hallucinogenic serotonin-2A receptor agonist reduces visual response gain and alters temporal dynamics in mouse V1. Cell Reports 26(13):3475–3483.e4. PMID [30917304](https://pubmed.ncbi.nlm.nih.gov/30917304/), [PMC6559379](https://pmc.ncbi.nlm.nih.gov/articles/PMC6559379/), DOI [10.1016/j.celrep.2019.02.104](https://doi.org/10.1016/j.celrep.2019.02.104).
    - Found: with DOI at 10 mg/kg in awake mouse V1, "We found reductions in response gain and surround suppression and altered temporal dynamics but no changes in basic tuning properties." "inhibitory neurons did not change their peak evoked firing rate". Mean responses fell in layers 2/3 and 5, "consistent with more neurons being suppressed than enhanced". A figure title reads "DOI Disrupts Temporal Dynamics in a Layer-Specific Manner but Maintains Tuning Properties".
    - Bears: the measured change is mostly a gain reduction with tuning kept, which pulls back toward a contrast change. It is not uniform, though: inhibitory cells are unchanged, some cells are enhanced, and timing differs by layer. A contrast change cannot express that part.
    - Status: VERIFIED-FULLTEXT

18. Disney, Aoki & Hawken (2007). Gain modulation by nicotine in macaque V1. Neuron 56(4):701–713. PMID [18031686](https://pubmed.ncbi.nlm.nih.gov/18031686/), DOI [10.1016/j.neuron.2007.09.034](https://doi.org/10.1016/j.neuron.2007.09.034).
    - Found: "nicotine increases responsiveness and lowers contrast threshold in layer 4c neurons"; "nicotine suppresses visual responses outside layer 4c."
    - Bears: a neuromodulator acts as a layer-specific gain, like more contrast in one layer and less in others. No single picture does both.
    - Status: VERIFIED-ABSTRACT

19. Cone, Scantlen, Histed & Maunsell (2019). Different inhibitory interneuron cell classes make distinct contributions to visual contrast perception. eNeuro 6(1):ENEURO.0337-18.2019. PMID [30868104](https://pubmed.ncbi.nlm.nih.gov/30868104/), [PMC6414440](https://pmc.ncbi.nlm.nih.gov/articles/PMC6414440/), DOI [10.1523/ENEURO.0337-18.2019](https://doi.org/10.1523/ENEURO.0337-18.2019).
    - Found: mice detected contrast increments while PV, SST or VIP interneurons in V1 were activated. "We first tested a contrast gain model in which ChR2 stimulation causes a multiplicative change in the contrast of the stimulus", against a contrast-addition model and a response-probability model. PV thresholds were "median 13.6% vs 6.0%". "For PV mice, the log-likelihood ratio favored the contrast gain model over the contrast addition model in 100% (47/47) of sessions"; SST "100% (39/39)". For VIP neither model was favoured, and "mice learned to reliably detect VIP activation in the absence of any natural visual stimulus."
    - Bears: this mouse V1 precedent has the exact logic of the question: an internal change fitted as an equivalent stimulus change, with model comparison. Two interneuron classes map to a division of contrast; the third maps to no contrast change cleanly.
    - Status: VERIFIED-FULLTEXT

20. Servan-Schreiber, Printz & Cohen (1990). A network model of catecholamine effects: gain, signal-to-noise ratio, and behavior. Science 249(4971):892–895. PMID [2392679](https://pubmed.ncbi.nlm.nih.gov/2392679/), DOI [10.1126/science.2392679](https://doi.org/10.1126/science.2392679).
    - Found: "(i) changes in the responsivity of individual elements do not affect their ability to detect a signal and ignore noise but (ii) the same changes in cell responsivity in a network of such elements do improve the signal detection performance of the network as a whole."
    - Bears: this is the origin, in modelling, of "a neuromodulator is a gain knob on a network". Uniform gain on one unit loses nothing and adds nothing; the network effect is what matters.
    - Status: VERIFIED-ABSTRACT

## 2. Metamers and input-space images of a network

Two answers to the brief's questions here:

- A population code is blind to image changes in the null space of J. The sources name these the least-noticeable eigen-distortions (25), the invariances revealed by inversion (26) and the metamer classes (21 to 24, 31).
- A metamer of a state change: none found. Entries 32 and 33 are the nearest through a model of mouse V1.

21. Freeman & Simoncelli (2011). Metamers of the ventral stream. Nature Neuroscience 14(9):1195–1201. PMID [21841776](https://pubmed.ncbi.nlm.nih.gov/21841776/), DOI [10.1038/nn.2889](https://doi.org/10.1038/nn.2889). Also opened: https://www.nature.com/articles/nn.2889 (abstract).
    - Found: "We developed a population model for mid-ventral processing, in which nonlinear combinations of V1 responses are averaged in receptive fields that grow with eccentricity. To test the model, we generated novel forms of visual metamers, stimuli that differ physically but look the same." Human data implicated V2.
    - Bears: it defines a model metamer. The code is blind to everything its pooled statistics leave free. These are metamers of a stimulus, not of a state.
    - Status: VERIFIED-ABSTRACT

22. Portilla & Simoncelli (2000). A parametric texture model based on joint statistics of complex wavelet coefficients. International Journal of Computer Vision 40:49–70. DOI [10.1023/A:1026553619983](https://doi.org/10.1023/A:1026553619983). Opened: https://link.springer.com/article/10.1023/A:1026553619983 (abstract).
    - Found: synthesis "by iteratively projecting onto the set of images satisfying each constraint".
    - Bears: this is the synthesis-by-matching method behind metamers.
    - Status: VERIFIED-ABSTRACT

23. Feather, Durango, Gonzalez & McDermott (2019). Metamers of neural networks reveal divergence from human perceptual systems. NeurIPS 32. Opened: https://proceedings.neurips.cc/paper_files/paper/2019/file/ac27b77292582bc293a51055bfc994ee-Paper.pdf
    - Found: metamers are made by gradient descent on a noise signal to match a layer's activations. "Although model metamers from early network layers were recognizable to humans, those from deeper layers were not."
    - Bears: matching deep activity from an unconstrained start gives non-natural inputs.
    - Status: VERIFIED-ABSTRACT (read in the paper's PDF)

24. Feather, Leclerc, Mądry & McDermott (2023). Model metamers reveal divergent invariances between biological and artificial neural networks. Nature Neuroscience 26:2017–2034. DOI [10.1038/s41593-023-01442-0](https://doi.org/10.1038/s41593-023-01442-0). Opened: https://www.nature.com/articles/s41593-023-01442-0
    - Found: "Metamers for state-of-the-art supervised and unsupervised neural network models of vision and audition were often completely unrecognizable to humans when generated from late model stages"; "models contain idiosyncratic invariances".
    - Bears: a model's null space is partly its own. A state-change metamer from one model may contain changes another model, or the animal, would see, so it should be checked across independently trained models.
    - Status: VERIFIED-FULLTEXT

25. Berardino, Laparra, Ballé & Simoncelli (2017). Eigen-distortions of hierarchical representations. NeurIPS 30. arXiv [1710.02266](https://arxiv.org/pdf/1710.02266).
    - Found: "the Fisher information matrix induces a locally adaptive Euclidean metric on the space of images, as specified by the Jacobian matrix, ∂f/∂x". Its extreme eigenvectors are the most and least noticeable distortions, tested on human observers.
    - Bears: it gives JᵀJ its published name and meaning. The row space of J is what the population sees at x and the null space is what it is blind to. The pull-back J⁺δr lives in the row space.
    - Status: VERIFIED-FULLTEXT

26. Mahendran & Vedaldi (2015). Understanding deep image representations by inverting them. CVPR. arXiv [1412.0035](https://arxiv.org/pdf/1412.0035).
    - Found: the inversion is x* = argmin ℓ(Φ(x), Φ0) + λR(x), with R "a regulariser capturing a natural image prior". "sampling the space of possible reconstructions can be used to characterise the space of images that the representation deems to be equivalent, revealing its invariances."
    - Bears: this is the optimisation form of formula (i) with a natural-image prior. Put the changed activity f(x; s1) in place of Φ0 and it is a state-change metamer.
    - Status: VERIFIED-FULLTEXT

27. Olah, Mordvintsev & Schubert (2017). Feature visualization. Distill 2:e7. DOI [10.23915/distill.00007](https://doi.org/10.23915/distill.00007). Opened: https://distill.pub/2017/feature-visualization/
    - Found: "Without any constraints on images, we end up with adversarial examples." "If you want to get useful visualizations, you need to impose a more natural structure using some kind of prior, regularizer, or constraint."
    - Bears: the unconstrained pull-back of an internal target is not natural. Naturalness has to come from a prior, or from the internal change itself.
    - Status: VERIFIED-FULLTEXT

28. Mordvintsev, Olah & Tyka (2015). Inceptionism: going deeper into neural networks. Google Research blog. Opened: https://research.google/blog/inceptionism-going-deeper-into-neural-networks/ and the released notebook https://raw.githubusercontent.com/google/deepdream/master/dream.ipynb
    - Found: "We then pick a layer and ask the network to enhance whatever it detected." The notebook says: "Essentially it is just a gradient ascent process that tries to maximize the L2 norm of activations of a particular DNN layer." Its objective is `dst.diff[:] = dst.data`, so the gradient with respect to the activations is the activations.
    - Bears: this confirms the brief. DeepDream ascends ½‖f‖², whose image gradient is Jᵀf, the first gradient step of a gain metamer. The notebook also rescales each step, jitters the image and works over octaves, so only the direction of the first step coincides.
    - Status: VERIFIED-FULLTEXT

29. Walker, Sinz, Cobos, Muhammad, Froudarakis, Fahey, Ecker, Reimer, Pitkow & Tolias (2019). Inception loops discover what excites neurons most using deep predictive models. Nature Neuroscience 22:2060–2065. DOI [10.1038/s41593-019-0517-x](https://doi.org/10.1038/s41593-019-0517-x). Opened: https://www.nature.com/articles/s41593-019-0517-x (abstract).
    - Found: "We developed 'inception loops', a closed-loop experimental paradigm combining in vivo recordings from thousands of neurons with in silico nonlinear response modeling." The model "was used to synthesize optimal stimuli—most exciting inputs (MEIs)", which "exhibited complex spatial features that occurred frequently in natural scenes".
    - Bears: it is an input-space image of single-cell selectivity through a model. The closed loop is the template for checking a state-change metamer in vivo.
    - Status: VERIFIED-ABSTRACT

30. Bashivan, Kar & DiCarlo (2019). Neural population control via deep image synthesis. Science 364(6439):eaav9436. PMID [31048462](https://pubmed.ncbi.nlm.nih.gov/31048462/), DOI [10.1126/science.aav9436](https://doi.org/10.1126/science.aav9436).
    - Found: synthesised images "predictably push the spiking activity of targeted V4 neural sites beyond naturally occurring levels"; the models "might be used to noninvasively set desired internal brain states at neuron-level resolution".
    - Bears: it sets a target population pattern by picture. That is the machinery of a state-change metamer, with the target chosen by the experimenter instead of produced by a state.
    - Status: VERIFIED-ABSTRACT

31. Ding, Tran, Ponder, Cobos, … Tolias (2023). Bipartite invariance in mouse primary visual cortex. bioRxiv. DOI [10.1101/2023.03.15.532836](https://doi.org/10.1101/2023.03.15.532836). Opened: the bioRxiv record (abstract).
    - Found: sets of diverse exciting inputs for single V1 neurons show one part of the receptive field tolerant to shifts of a high-frequency texture and the other fixed to a low-frequency pattern.
    - Bears: it maps what single cells are blind to by synthesis through a model. This is stimulus invariance, not state.
    - Status: VERIFIED-ABSTRACT. The title differs from the brief's wording, and the record lists no journal version.

32. Cobos, Muhammad, Fahey, Ding, Ding, Reimer, Sinz & Tolias (2022). It takes neurons to understand neurons: digital twins of visual cortex synthesize neural metamers. bioRxiv. DOI [10.1101/2022.12.09.519708](https://doi.org/10.1101/2022.12.09.519708). Opened: the bioRxiv full-text page.
    - Found: "an initially blank image was optimized via gradient descent to produce predicted responses that matched the in vivo recorded responses while softly smoothing the image after each iteration to avoid unrealistic high-frequency details". The model takes running, eye position and pupil as inputs.
    - Bears: this is the published method closest to what a state-change metamer needs. Its metamers are of stimuli; the state inputs are held and never traded against the picture.
    - Status: VERIFIED-FULLTEXT

33. Franke, Willeke, Ponder, Galdamez, Zhou, Muhammad, Patel, Froudarakis, Reimer, Sinz & Tolias (2022). State-dependent pupil dilation rapidly shifts visual feature selectivity. Nature 610:128–134. PMID [36171291](https://pubmed.ncbi.nlm.nih.gov/36171291/), [PMC10635574](https://pmc.ncbi.nlm.nih.gov/articles/PMC10635574/), DOI [10.1038/s41586-022-05270-3](https://doi.org/10.1038/s41586-022-05270-3).
    - Found: "For each neuron and distinct behavioral state, we optimized an MEI". "Notably, the spatial structure of the MEIs was largely unchanged across behavioral states", while colour preference shifted. "This was exclusively caused by pupil dilation, resulting in a dynamic switch from rod to cone photoreceptors".
    - Bears: state-conditional most exciting images are the closest published input-space image of a state change through a model. This state change is literally an input change (more light on the retina), so it has an exact, natural picture equivalent.
    - Status: VERIFIED-FULLTEXT

34. Goldin, Lefebvre, Virgili, Pham Van Cang, Ecker, Mora, Ferrari & Marre (2022). Context-dependent selectivity to natural images in the retina. Nature Communications 13:5556. PMID [36138007](https://pubmed.ncbi.nlm.nih.gov/36138007/), DOI [10.1038/s41467-022-33242-8](https://doi.org/10.1038/s41467-022-33242-8).
    - Found: selectivity was measured by perturbing natural images. "The ON-OFF selectivity strongly depended on the specific image. A single ganglion cell can signal luminance increase for one image, and luminance decrease for another."
    - Bears: the local receptive field (a row of J) changes with the picture, so one fixed internal change pulls back to a different picture change for each picture.
    - Status: VERIFIED-ABSTRACT

35. Suzuki, Roseboom, Schwartzman & Seth (2017). A Deep-Dream virtual reality platform for studying altered perceptual phenomenology. Scientific Reports 7:15982. PMID [29167538](https://pubmed.ncbi.nlm.nih.gov/29167538/), DOI [10.1038/s41598-017-16316-2](https://doi.org/10.1038/s41598-017-16316-2).
    - Found: "the system induces visual phenomenology qualitatively similar to classical psychedelics"; a technique "for simulating altered phenomenology without directly altering the underlying neurophysiology."
    - Bears: this is the published use of the DeepDream direction as a stand-in for a psychedelic state. An input change is offered in place of an internal one, with no encoding model of cortex or measured state change behind it.
    - Status: VERIFIED-ABSTRACT

36. Schartner & Timmermann (2020). Neural network models for DMT-induced visual hallucinations. Neuroscience of Consciousness 2020(1):niaa024. PMID [33343929](https://pubmed.ncbi.nlm.nih.gov/33343929/), DOI [10.1093/nc/niaa024](https://doi.org/10.1093/nc/niaa024).
    - Found: "Using two generative deep neural networks as examples, we discuss how such models have the potential to be… an important medium to illustrate phenomenological visual effects of psychedelics" and to conceptualise "gating the influence of exogenous and endogenous information on visual perception."
    - Bears: internal changes of generative networks are shown as images. It is illustration, with no matching through a model of recorded cortex.
    - Status: VERIFIED-ABSTRACT

37. Bredenberg, Normandin, Richards & Lajoie (2026). Modeling the hallucinatory effects of classical psychedelics in terms of replay-dependent plasticity mechanisms. eLife 14. PMID [42011872](https://pubmed.ncbi.nlm.nih.gov/42011872/), [PMC13099140](https://pmc.ncbi.nlm.nih.gov/articles/PMC13099140/), DOI [10.7554/eLife.105968](https://doi.org/10.7554/eLife.105968).
    - Found: "We model the effects of classical psychedelics by progressively increasing α from 0 to 1", moving units from bottom-up to top-down drive. "We visualize the effects of psychedelics on the network representation by inspecting the stimulus layer s."
    - Bears: this is a model with a psychedelic state knob whose effect is shown as images. The images are read from the network's own stimulus layer; they are not solved as the picture that reproduces the changed activity under the unchanged state.
    - Status: VERIFIED-FULLTEXT (targeted passages)

## 3. Trading a parameter change for an input change

38. Bouthillier, Konda, Vincent & Memisevic (2015). Dropout as data augmentation. arXiv [1506.08700](https://arxiv.org/pdf/1506.08700).
    - Found: "We present an approach to projecting the dropout noise within a network back into the input space". They assume an input exists whose clean activations equal the masked activations of x (their equation 4) and find it "by minimizing the squared error L using stochastic gradient descent". "one is unlikely to find a single x*… that significantly reduces L" for all layers at once. "Figure 5 shows well how close [they] are from the natural input space".
    - Bears: this is the nearest machine-learning precedent of a state-change metamer. An internal multiplicative mask is re-expressed as an input found by matching activity in the unmasked network. It is the same equation as f(m; s0) = f(x; s1), with the same caveat about matching several layers at once.
    - Status: VERIFIED-FULLTEXT

39. Sabour, Cao, Faghri & Fleet (2016). Adversarial manipulation of deep representations. ICLR. arXiv [1511.05122](https://arxiv.org/pdf/1511.05122).
    - Found: "we find small perturbations to the source image that produce an internal representation that is remarkably similar to that of the guide image".
    - Bears: small input changes can reach distant internal targets in a deep network. Existence is rarely the obstacle; naturalness is.
    - Status: VERIFIED-FULLTEXT

40. Moosavi-Dezfooli, Fawzi & Frossard (2016). DeepFool: a simple and accurate method to fool deep neural networks. CVPR. arXiv [1511.04599](https://arxiv.org/pdf/1511.04599).
    - Found: "f is linearized around the current point x_i and the minimal perturbation of the linearized classifier is computed". The closed form in the affine case is r = −f(x0) w/‖w‖².
    - Bears: this is formula (i) for one output. The many-output version is J⁺δr.
    - Status: VERIFIED-FULLTEXT

41. Wu, Xia & Wang (2020). Adversarial weight perturbation helps robust generalization. NeurIPS 33. arXiv [2004.05884](https://arxiv.org/pdf/2004.05884).
    - Found: "a double-perturbation mechanism… that adversarially perturbs both inputs and weights". An input perturbation is "an example-wise 'local' worst-case that does not consider the overall effect on multiple examples". "Weight perturbations can serve as a good complement for input perturbations."
    - Bears: it claims no equivalence; it is about the difference. One internal change is a single change for all inputs, while its input equivalent must be found input by input.
    - Status: VERIFIED-FULLTEXT. It contradicts the brief's implied reading.

42. Trinh, Heinonen, Acerbi & Kaski (2024). Improving robustness to corruptions with multiplicative weight perturbations. NeurIPS 2024. arXiv [2406.16540](https://arxiv.org/pdf/2406.16540).
    - Found: "input perturbations can be mimicked by multiplicative perturbations in the weight space"; "one can always find an equivalent MWP". For a first-layer unit, wᵀ(x + ε) = (w ∘ ξ)ᵀx with ξ = 1 + ε/x.
    - Bears: this is the exact first-layer statement asked for. An input change equals a multiplicative weight change, and the factor depends on the input.
    - Status: VERIFIED-FULLTEXT

43. Elsayed, Goodfellow & Sohl-Dickstein (2018). Adversarial reprogramming of neural networks. ICLR 2019. arXiv [1806.11146](https://arxiv.org/pdf/1806.11146).
    - Found: "the adversarial program is equivalent simply to a first layer bias"; it "adapts the effective biases… but cannot adapt the weights applied to the input".
    - Bears: an additive input change equals a first-layer offset and nothing more.
    - Status: VERIFIED-FULLTEXT

44. Dherin, Munn, Mazzawi, Wunder & Gonzalvo (2025). Learning without training: the implicit dynamics of in-context learning. arXiv [2507.16003](https://arxiv.org/pdf/2507.16003).
    - Found: "a standard forward pass with context is mathematically equivalent to a forward pass without context but with the MLP weights updated by a minimal low-rank update". The update is "a unique, Frobenius-norm minimizing, rank-1 matrix update" and "is inherently dependent on the specific query token".
    - Bears: it is the mirror of formula (i). An input change is converted into the minimum-norm weight change, exactly but input by input.
    - Status: VERIFIED-FULLTEXT (preprint)

45. Mishra, Khashabi & Liu (2026). Steered LLM activations are non-surjective. arXiv [2604.09839](https://arxiv.org/pdf/2604.09839).
    - Found: "we prove that activation steering pushes the residual stream off the manifold of states reachable from discrete prompts. Almost surely, no prompt can reproduce the same internal behavior induced by steering."
    - Bears: this is a formal case of an internal change with no input equivalent. There the input is discrete; for pictures the analogous limits are rank, rectification and saturation.
    - Status: VERIFIED-FULLTEXT (preprint)

46. Venkatesh & Kurapath (2026). On the non-identifiability of steering vectors in large language models. arXiv [2602.06801](https://arxiv.org/pdf/2602.06801). With Heyman & Vandeputte (2026), Steer like the LLM: activation steering that mimics prompting, arXiv [2605.03907](https://arxiv.org/pdf/2605.03907) (abstract only).
    - Found: "the Jacobian mapping activations to output logits has a large null space… any direction in this null space can be added to a steering vector without altering any observable output". Heyman & Vandeputte formulate "prompt steering as a form of activation steering".
    - Bears: it is the same null-space logic as the pull-back. The equivalent change is defined only up to what the downstream map is blind to.
    - Status: VERIFIED-FULLTEXT (preprint)

47. Mohan, Kadkhodaie, Simoncelli & Fernandez-Granda (2020). Robust and interpretable blind image denoising via bias-free convolutional neural networks. ICLR. arXiv [1906.05478](https://arxiv.org/pdf/1906.05478).
    - Found: a bias-free network's "net action can be expressed as" f(y) = A_y y, "where Ay is the Jacobian of fBF(·) evaluated at y." "rescaling the input by a constant value simply rescales the output by the same amount"; "a rescaled image is still an image."
    - Bears: it is the premise of formula (ii) in print. Bias-free rectifier networks are positively homogeneous of degree 1, with f(x) = J(x)x. It also says why the contrast direction keeps natural statistics.
    - Status: VERIFIED-FULLTEXT

48. Srinivas & Fleuret (2019). Full-gradient representation for neural network visualization. NeurIPS 32. arXiv [1905.00780](https://arxiv.org/pdf/1905.00780).
    - Found: the proposition for "a ReLU neural network without bias parameters" is f(x) = ∇ₓf(x)ᵀx, proved from "the positive homogeneity property of ReLU". With biases, f(x; b) = ∇ₓfᵀx + ∇_b fᵀb.
    - Bears: it states Euler's identity as a proposition, with the correction term when biases exist.
    - Status: VERIFIED-FULLTEXT. Two neighbours were checked by search inside their PDFs: Lyu & Li (2020), arXiv 1906.05890, names "Euler's theorem for homogeneous functions" with respect to parameters; Ancona et al. (2018), arXiv 1711.06104, covers gradient × input for bias-free rectifier networks.

49. Lenc & Vedaldi (2019). Understanding image representations by measuring their equivariance and equivalence. International Journal of Computer Vision 127(5):456–476. PMID [31148885](https://pubmed.ncbi.nlm.nih.gov/31148885/), DOI [10.1007/s11263-018-1098-y](https://doi.org/10.1007/s11263-018-1098-y).
    - Found: "Equivariance studies how transformations of the input image are encoded by the representation, invariance being a special case where a transformation has no effect."
    - Bears: this is the general frame, an input transformation matched by an internal map. Homogeneity is the case where the input transformation is scaling and the internal map is a gain.
    - Status: VERIFIED-ABSTRACT

50. She, Fang, Ohyama, Hashimoto & Wu (2008). Improving disturbance-rejection performance based on an equivalent-input-disturbance approach. IEEE Transactions on Industrial Electronics 55(1):380–389. DOI [10.1109/TIE.2007.905976](https://doi.org/10.1109/TIE.2007.905976). Opened: the OpenAlex record (abstract). With Ouyang, She, Wu & Hashimoto (2012), full text at https://www.scitepress.org/Papers/2012/40337/40337.pdf
    - Found: 2008: "First, the concept of EID is defined." 2012: the method "is based on the idea of an equivalent input disturbance (EID), which was first presented by She et al."; the estimate uses B⁺ = (BᵀB)⁻¹Bᵀ, the pseudo-inverse of the input matrix.
    - Bears: this is control theory's name for the general idea, with the pseudo-inverse of the input map as the pull-back. It is the linear ancestor of formula (i).
    - Status: VERIFIED-ABSTRACT (2008); the 2012 paper VERIFIED-FULLTEXT. I did not read the 2008 definition sentence itself.

51. Lindsay & Miller (2018). How biological attention mechanisms improve task performance in a large-scale visual system model. eLife 7:e38105. PMID [30272560](https://pubmed.ncbi.nlm.nih.gov/30272560/), DOI [10.7554/eLife.38105](https://doi.org/10.7554/eLife.38105).
    - Found: "at earlier layers, attention applied according to tuning does not successfully propagate through the network".
    - Bears: a gain inserted at one layer is transformed by the layers above. Where the state acts decides what it does.
    - Status: VERIFIED-ABSTRACT

52. Salinas & Sejnowski (2001). Gain modulation in the central nervous system: where behavior, neurophysiology, and computation meet. Neuroscientist 7(5):430–440. PMID [11597102](https://pubmed.ncbi.nlm.nih.gov/11597102/), DOI [10.1177/107385840100700512](https://doi.org/10.1177/107385840100700512).
    - Found: "Gain modulation is revealed when one input, the modulatory one, affects the gain or the sensitivity of the neuron to the other input, without modifying its selectivity or receptive field properties." Gain-modulated neurons "may serve as a basis for a general class of computations, namely, coordinate transformations and the generation of invariant responses".
    - Bears: gain is a general computation, and the definition already contains the invariant (selectivity kept).
    - Status: VERIFIED-ABSTRACT

53. Salinas & Thier (2000). Gain modulation: a major computational principle of the central nervous system. Neuron 27(1):15–21. PMID [10939327](https://pubmed.ncbi.nlm.nih.gov/10939327/), DOI [10.1016/s0896-6273(00)00004-0](https://doi.org/10.1016/s0896-6273(00)00004-0).
    - Found: nothing read. PubMed holds no abstract and the publisher pages refused the fetch.
    - Status: UNVERIFIED (bibliographic record only)

54. Ferguson & Cardin (2020). Mechanisms underlying gain modulation in the cortex. Nature Reviews Neuroscience 21(2):80–92. PMID [31911627](https://pubmed.ncbi.nlm.nih.gov/31911627/), DOI [10.1038/s41583-019-0253-y](https://doi.org/10.1038/s41583-019-0253-y).
    - Found: "Neural gain is modulated by internal and external influences, including attentional and arousal states, motor activity and neuromodulatory input. These influences converge to a common set of mechanisms for gain modulation"; interneurons are "targets of neuromodulatory input and mediators of state-dependent gain modulation."
    - Bears: many internal states are one kind of change, gain. The interneuron route is also why that gain is cell-type-specific.
    - Status: VERIFIED-ABSTRACT

55. Stroud, Porter, Hennequin & Vogels (2018). Motor primitives in space and time via targeted gain modulation in cortical networks. Nature Neuroscience 21(12):1774–1783. PMID [30482949](https://pubmed.ncbi.nlm.nih.gov/30482949/), DOI [10.1038/s41593-018-0276-0](https://doi.org/10.1038/s41593-018-0276-0).
    - Found: "modulation of neuronal input-output gains in recurrent neuronal-network models with a fixed architecture can dramatically reorganize neuronal activity".
    - Bears: non-uniform gain in a recurrent network is nearly as expressive as changing weights. That is a "much more general change", with no reason to equal a contrast change.
    - Status: VERIFIED-ABSTRACT

## 4. Invariants under gain changes

56. Sclar & Freeman (1982). Orientation selectivity in the cat's striate cortex is invariant with stimulus contrast. Experimental Brain Research 46(3):457–461. PMID [7095050](https://pubmed.ncbi.nlm.nih.gov/7095050/), DOI [10.1007/BF00238641](https://doi.org/10.1007/BF00238641). Opened: the Springer page (PubMed holds no abstract).
    - Found: "For all these cells, orientation tuning characteristics were independent of contrast." (45 cells)
    - Bears: the pattern across orientation is the invariant under a contrast change.
    - Status: VERIFIED-ABSTRACT

57. Skottun, Bradley, Sclar, Ohzawa & Freeman (1987). The effects of contrast on visual orientation and spatial frequency discrimination: a comparison of single cells and behavior. J Neurophysiol 57(3):773–786. PMID [3559701](https://pubmed.ncbi.nlm.nih.gov/3559701/), DOI [10.1152/jn.1987.57.3.773](https://doi.org/10.1152/jn.1987.57.3.773).
    - Found: "Orientation and spatial frequency selectivity vary little with contrast. Also, the ratio of response variance to response mean is unaffected by contrast." But "some cells show complete or partial saturation of response amplitude at medium contrasts."
    - Bears: there are two invariants (tuning shape, variance-to-mean ratio) and one exception that breaks formula (ii), saturation.
    - Status: VERIFIED-ABSTRACT

58. Finn, Priebe & Ferster (2007). The emergence of contrast-invariant orientation tuning in simple cells of cat visual cortex. Neuron 54(1):137–152. PMID [17408583](https://pubmed.ncbi.nlm.nih.gov/17408583/), DOI [10.1016/j.neuron.2007.02.029](https://doi.org/10.1016/j.neuron.2007.02.029).
    - Found: contrast invariance is explained without lateral inhibition, in part because "Visual stimuli evoke contrast-dependent changes in trial-to-trial variability, which lead to contrast-dependent changes in the relationship between membrane potential and spike rate."
    - Bears: contrast invariance is not built into the neuron; it emerges from threshold plus variability. Homogeneity of a real population is a property to measure, not to assume.
    - Status: VERIFIED-ABSTRACT

59. Busse, Wade & Carandini (2009). Representation of concurrent stimuli by population activity in visual cortex. Neuron 64(6):931–942. PMID [20064398](https://pubmed.ncbi.nlm.nih.gov/20064398/), [PMC2807406](https://pmc.ncbi.nlm.nih.gov/articles/PMC2807406/), DOI [10.1016/j.neuron.2009.11.004](https://doi.org/10.1016/j.neuron.2009.11.004).
    - Found: "population responses are contrast-invariant: contrast scales the population response profiles without changing their shape." For two superimposed gratings, "The weights depended strongly on the relative contrasts", from equal summation to winner-take-all, explained by normalization.
    - Bears: this is the population form of formula (ii)'s premise, activity as pattern times magnitude. It holds for one grating; for sums of components the pattern itself moves with relative contrast.
    - Status: VERIFIED-FULLTEXT

60. Niell & Stryker (2010). Modulation of visual responses by behavioral state in mouse visual cortex. Neuron 65(4):472–479. PMID [20188652](https://pubmed.ncbi.nlm.nih.gov/20188652/), DOI [10.1016/j.neuron.2010.01.033](https://doi.org/10.1016/j.neuron.2010.01.033).
    - Found: "Most neurons showed more than a doubling of visually evoked firing rate as the animal transitioned from standing still to running, without changes in spontaneous firing or stimulus selectivity." "Response magnitude in the lateral geniculate nucleus did not increase with locomotion". "some narrow-spiking cells were spontaneously active during running but suppressed by visual stimuli."
    - Bears: a state acts as gain on the evoked response with selectivity kept, arising in cortex and not at the eye, with a cell-type exception.
    - Status: VERIFIED-ABSTRACT

61. McGinley, David & McCormick (2015). Cortical membrane potential signature of optimal states for sensory signal detection. Neuron 87(1):179–192. PMID [26074005](https://pubmed.ncbi.nlm.nih.gov/26074005/), DOI [10.1016/j.neuron.2015.05.038](https://doi.org/10.1016/j.neuron.2015.05.038). With the review McGinley, Vinck, Reimer, Batista-Brito, Zagha, Cadwell, Tolias, Cardin & McCormick (2015). Waking state: rapid variations modulate neural and behavioral responses. Neuron 87(6):1143–1161. PMID [26402600](https://pubmed.ncbi.nlm.nih.gov/26402600/), DOI [10.1016/j.neuron.2015.09.012](https://doi.org/10.1016/j.neuron.2015.09.012).
    - Found: in auditory cortex during tone-in-noise detection, "Optimal signal detection behavior and sound-evoked responses… occurred at intermediate arousal" (the "inverted-U relationship"). Review: state fluctuations "impact both the 'signal' (sensory evoked response) and the 'noise' (spontaneous activity) of cortical responses."
    - Bears: arousal is not a monotonic gain. A state knob can raise and then lower evoked responses, and it moves spontaneous activity, which has no contrast equivalent.
    - Status: VERIFIED-ABSTRACT (both). It is not a visual-cortex gain result.

62. Stringer, Pachitariu, Steinmetz, Reddy, Carandini & Harris (2019). Spontaneous behaviors drive multidimensional, brainwide activity. Science 364(6437):255. PMID [31000656](https://pubmed.ncbi.nlm.nih.gov/31000656/), [PMC6525101](https://pmc.ncbi.nlm.nih.gov/articles/PMC6525101/), DOI [10.1126/science.aav7893](https://doi.org/10.1126/science.aav7893).
    - Found: "The subspaces encoding sensory and behavior information overlapped in only one dimension". "Trial-to-trial variability… reflected a combination of multiplicative modulation in the stimulus-space, and additive modulation in orthogonal dimensions." The multiplicative model accounted "for 89% ± 0.1% SE of the variance in the stimulus subspace".
    - Bears: this is the measured anatomy of a state change in mouse V1. A gain along the stimulus pattern has a picture equivalent; activity in dimensions stimuli do not reach has none. It is the split JJ⁺δr versus the remainder, found in data.
    - Status: VERIFIED-FULLTEXT

63. Goris, Movshon & Simoncelli (2014). Partitioning neuronal variability. Nature Neuroscience 17(6):858–865. PMID [24777419](https://pubmed.ncbi.nlm.nih.gov/24777419/), DOI [10.1038/nn.3711](https://doi.org/10.1038/nn.3711).
    - Found: spikes come from "a Poisson process whose rate is the product of a drive that is sensory in origin and a gain summarizing stimulus-independent modulatory influences on excitability."
    - Bears: it is the statistical model of "pattern from the stimulus, magnitude from the state".
    - Status: VERIFIED-ABSTRACT

64. Carandini & Heeger (2012). Normalization as a canonical neural computation. Nature Reviews Neuroscience 13(1):51–62. PMID [22108672](https://pubmed.ncbi.nlm.nih.gov/22108672/), DOI [10.1038/nrn3136](https://doi.org/10.1038/nrn3136).
    - Found: in normalization "the responses of neurons are divided by a common factor that typically includes the summed activity of a pool of neurons"; it may underlie "the modulatory effects of visual attention".
    - Bears: division by pooled activity flattens the contrast response at high contrast. That is my reading of why the homogeneity premise fails there; the abstract does not say it.
    - Status: VERIFIED-ABSTRACT

## Where the brief and the sources disagree

1. **McGinley, David & McCormick 2015** is auditory cortex and an inverted U, not a visual gain result (entry 61). The visual gain citations are entry 60 and the review in entry 61.
2. **Wu, Xia & Wang 2020** does not trade a weight perturbation for an input perturbation. It treats them as complements and stresses the difference (entry 41). The exact trades are entries 42, 43 and 44.
3. **Ding et al.** is titled "Bipartite invariance in mouse primary visual cortex" and is a preprint in the record I read (entry 31).
4. **Microstimulation as an equivalent visual signal**: I could verify the phrase and the numbers only in the 1990 symposium paper (entry 7). The papers usually cited for it (entries 6, 8, 9) were readable at abstract level only.
5. **Neuromodulator as an equivalent contrast change** holds for adaptation (15) and, behaviourally, for PV and SST activation (19). For serotonin it was tested and rejected for most cells (16).
6. **Formula (ii) joins two different vectors.** The first gradient step is (g/p)JᵀJx and the pseudo-inverse step is (g/p)Px. Both statements are right, but they are not the same picture change (check 3 below).

## Checks on the two formulas

These are my algebra, not taken from a source. "Minimum-norm solution" and "Gauss–Newton step" are textbook terms I did not look up.

1. Formula (i) is the minimum-norm least-squares solution of Jδx = δr. It reproduces JJ⁺δr and misses (I − JJ⁺)δr. Its price is

       ‖δx‖² = δrᵀ (JJᵀ)⁺ δr

   With fewer cells than pixels and J of full row rank, the miss is zero to first order. The question then is price and naturalness, not existence. In practice the inverse needs a ridge, which is entry 26's regularised inversion in linear form.

2. Formula (ii) holds as written. There is also an exact solution for any g:

       m = (1+g)^(1/p) x

   The minimum-norm metamer scales only the part of the picture the population sees. The two differ only in the blind part.

3. The first gradient step of ½‖f(m) − (1+g)f(x)‖² at m = x is

       g Jᵀf(x) = (g/p) JᵀJ x

   This is the picture passed through its own Fisher matrix (entry 25), which favours the features the population is most sensitive to. Plain gradient descent on the linearised loss starts there and ends at (g/p)Px, because it never leaves x plus the row space of J.

4. "Contrast" requires x to be measured from the picture that gives zero drive (the blank). If zero is black, scaling x also scales mean luminance.

5. With biases, entry 48 gives f = Jx + f_b, with f_b the bias-attributed part. Uniform gain on the whole response then pulls back to

       δx = g Px + g J⁺ f_b

   This is a contrast change plus a second pattern that is not one. The contrast-only result needs the gain to act on Jx alone.

6. For a separable contrast response f(c·x̂) = φ(c)G(x̂), Jx = p(c) f with p(c) the local log–log slope of φ. The contrast change that mimics gain g is g/p(c). It grows without bound as the response saturates, and a gain increase past the ceiling has no contrast equivalent. Contrast gain and response gain coincide at all contrasts only for a power law. Entries 2, 3, 4 and 16 are the published support.

7. Two cheap diagnostics follow, neither needing the full Jacobian:
   - p = ⟨f, Jx⟩/‖f‖² and the cosine between Jx and f, from one Jacobian-vector product.
   - The contrast-match test: the best κ in ‖f(κx; s0) − f(x; s1)‖. Its residual is the part of the state change that is not a contrast change.

## Not verified

- Salinas & Thier 2000: content not read (entry 53).
- Salzman et al. 1992 and Nichols & Newsome 2002: full texts refused; abstracts only.
- She et al. 2008: the definition sentence of the equivalent input disturbance was not read.
- Barlow & Sparrock 1964, Science 144:1309 (equivalent background): record only, so I left it out of the list.
- Ma, Beck, Latham & Pouget 2006 (PMID [17057707](https://pubmed.ncbi.nlm.nih.gov/17057707/), DOI [10.1038/nn1790](https://doi.org/10.1038/nn1790)): the abstract does not state that gain encodes certainty, so I left it out.
- Treue & Martínez-Trujillo 1999 and Williford & Maunsell 2006: seen only as citations inside entry 3.
- A 2025 Tübingen dissertation on behaviour-conditioned most exciting images, and an eLife reviewed preprint on macaque V1 and V4 features: search snippets only.
- Entries 21, 29 and 30 were read at abstract level, so I quote none of their synthesis procedures.

## The general statement

### Statement

An internal change of a network can be referred to its input when some input can produce the changed activity. To first order the smallest such input change is

    δx = J⁺ δr,   δr = f(x; s1) − f(x; s0)

It reproduces JJ⁺δr; the remainder of δr has no input equivalent. Published names: referring to the input (11), equivalent input disturbance (50), effective contrast (2), equivalent visual stimulus (7).

### Which internal changes keep natural statistics

- Keep them: changes that copy an input transformation the network is equivariant to (49). Gain on the stimulus drive of a contrast-invariant population is a contrast change (3, 47, 59). First-layer weight or offset changes are input changes (42, 43). A state that changes the optics is an input change (33).
- Lose them, or have no equivalent: gain after saturation or a threshold shift (16), cell-type- or layer-specific gain (17, 18, 19), activity outside the stimulus subspace (62), changes deep in a hierarchy (10, 24, 45).

### Are the formulas known

- (i): yes, as the minimum-norm linearised solution (40 for one output; 26, 38, 39 by optimisation). Not found for a state change of a model of cortex.
- (ii): J(x)x = f(x) is published for bias-free rectifier networks (47, 48). The pull-back (g/p)Px was not found. The DeepDream link is confirmed (28), though that step is (g/p)JᵀJx, not (g/p)Px.

### Two predictions

1. If the state acts as gain on the stimulus drive, the picture at another contrast is itself a metamer; the minimum-norm metamer differs from it only in the blind part, and JJ⁺δr carries nearly all of δr. Measured non-uniformity (17) predicts a second, picture-specific component growing with dose and leaving natural statistics, like perceptograms (10).
2. The contrast change that mimics the state is g/p, with p = ⟨f, Jx⟩/‖f‖². Under contrast gain it is constant across picture contrast; under response gain or a threshold shift (16) its size grows toward saturation and no single factor fits all cells. Metamers of one picture at several contrasts decide.
