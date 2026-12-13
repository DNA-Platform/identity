# Activity levels across recordings and across a drug: what is published

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **made:** 2026-12-13, Sprint 28, as a workflow of five literature sweeps (baselines and bleaching; calibrated spike inference; before-and-after drug designs; normalisation and relative coding; photon calibration), each citation checked against its primary source by a second reader, then one synthesis from the confirmed sources. The source list with every verdict and location is [07-levels-across-recordings--sources.json](07-levels-across-recordings--sources.json).
- **asked by Doug:** *"We need a solution here. Don't forget to review the literature"*, after the audit showed every across-DOI level depends on which recording's map it is read on ([Sprint 28](../projection/28-sprint-28--normalised-to-the-recording.md)).
- **names:** the four recordings are the images before DOI, the spontaneous before DOI, the spontaneous after DOI and the images after DOI; where the text below says 12-1, 12-2, 17-1 or 17-3 it means those, in that order.

---

I think the solution is to **ask the question inside each image recording**, where rest and images share one light. For anything that depends on level, we should stop reading one recording on another recording's map.

- Nothing in the checked literature can separate a change in the microscope's light from DOI's own action on the baseline, in a one-channel green-indicator recording like ours. It takes either a saline session on the same schedule (for time) or an activity-independent channel (for optics and blood). We have neither.
- The literature does have a design that needs no calibration: blank periods inside the stimulus recording. Each of our image recordings has nine pauses of about 61 s, which our Doing Science book records as a blank screen.

My guess: read that way, rest after DOI sits only a little closer to images than rest before DOI. That is far less than the session reading's 4/5 suggests. Because:

1. With the light divided out, images barely change across DOI and rest rises about 4%, if events scale with the light:
   ```
   images   0.82 / 0.818 = 1.00
   rest     0.95 / 0.914 = 1.04
   ```
2. By the lab's photon counts, the noise floor over the light rises 4 to 5% from rest before DOI to rest after. That is the size of rest's rise. (My arithmetic, from the square-root law in Mao 2008.)
3. Spike recordings, which carry no light problem, found V1's spontaneous rate unchanged after DOI (Michaiel 2019*; Skyberg 2025, a preprint, in darkness).

I'd say we have nothing if, with the noise floors matched, the pauses sit as far from images after DOI as before, within the spread over the nine pauses.

How the sources are marked:
- Every source here was marked CONFIRMED or PARTLY by the citation checks.
- A star (*) marks one that at least one check marked PARTLY. I use those only for what was confirmed.
- There were no new searches. Details, verdicts and locations are at the end.

## 1. The published standards

### The same cells across recordings

1. Divide each cell by its own baseline in each recording. This is ΔF/F: the change in fluorescence over that baseline.
   - The baseline is a running median or low percentile over minutes, so it follows slow drift.
   - de Vries 2020* uses a 180 s median. Giovannucci 2019 uses a running percentile and detrends against bleaching.
2. Grienberger 2022 names this, or a z-score against a baseline, as the way to compare within and across sessions. It calls both imperfect.
3. Suite2P's developers:
   - They treat deconvolved amplitudes as arbitrary units.
   - For absolute rates, they divide each cell's events by its baseline fluorescence (F0), for example the mean F before neuropil subtraction.
   - They add that little weight can rest on this (Suite2P documentation).
   - Suite2P's code subtracts its baseline and never divides (dcnv.py).
   - Siegle 2021 ran Suite2P's deconvolution on ΔF/F traces.
4. The detector's zero and the background come off before dividing (Rupprecht 2025, a web article; Cichon 2023*).
5. The sources split on whether F0 is taken before or after neuropil subtraction.
   - Before: Suite2P documentation; Keemink 2018.
   - After: de Vries 2020*; Huang 2021*; Brockett 2024.
   - The neuropil step alone moved a locomotion effect from 0.29 to 0.16, 0.04 or 0.09 (Keemink 2018).
6. Quality limits in the Allen survey (de Vries 2020*):
   - gain and laser power were set per session;
   - a session failed if its baseline light fell more than 20%;
   - focus drift over 10 µm was excluded.
7. Physical units: relative scales hide a loss of signal. Lees 2025 asks for detected photons, from the photon transfer curve of the raw frames.
8. Absolute calcium needs a ratiometric indicator (Grienberger 2022).
   - With one green indicator, the baseline depends on how saturated the indicator is at resting calcium (Hires 2008).
   - The one single-wavelength route needs fluorescence near saturation in the same experiment. It was shown for a synthetic dye in slices (Maravall 2000, abstract).

### Across a drug

1. The same cells are imaged before and after in one sitting, each period over its own baseline (Ali 2020; Shao 2025; Cichon 2023*; Zirkel 2025, a preprint).
2. A saline group runs the same schedule, and the drug's change is judged against saline's.
   - Michaiel 2019*; Ali 2020; Shao 2025; Cichon 2023*; De Filippo 2026 and Momi 2026, preprints.
   - Not universal: Brockett 2024 tests each group on its own.
3. Saline alone moves the measures:
   - event rates rise 5 to 37% (Shao 2025) and 9 to 13% (Ali 2020);
   - evoked ΔF/F falls within each 20-minute block in both groups (Michaiel 2019*, Fig. S1B, read by eye);
   - firing rises over the session (Momi 2026).
4. Michaiel's DOI study replayed its stimuli in reverse order after the injection, much as our order flips. Its saline group on the same schedule is what controlled for time.
5. A single reference for both periods (the pre-drug statistics) appears in the spike studies (De Filippo 2026; Shao 2025's electrophysiology). The imaging studies in living mice take each period's own baseline.
6. Vessels:
   - In two-photon imaging, blood changes the measured fluorescence with no activity, in many cases comparably to activity. That study measured fast changes and filtered out slow drift (Yogesh 2025*).
   - The control is an activity-independent signal. It is hard to record at the same time in two-photon imaging (Yogesh 2025*).
   - A widefield DOI study corrected for haemoglobin and removed slow light trends. It tested that correction on mice whose fluorophore reports no activity, and added a 5-HT2A antagonist arm (Padawer-Curry 2025*).
   - DOI widened resting surface vessels in widefield imaging (Zirkel 2025). Against that, 5-HT2A activation is described as constricting vessels (Padawer-Curry 2025*, Discussion).

### Relative scales

1. No checked source compares levels after a rank transform per recording.
2. Quantile normalisation per sample is valid only if differences in the whole distribution are technical. Otherwise it wipes out global changes of interest, and raw data cannot tell the two apart (Hicks & Irizarry 2015).
3. Normalise within a condition and let conditions differ (Hicks 2018, summary). When a treatment can move everything, use an outside reference (Lovén 2012).
4. Under psilocybin, global normalisation showed perfusion rising in some regions, while absolute perfusion fell across all four lobes (Lewis 2017, abstract).
5. Digital twins:
   - They standardise each neuron per recording (Lurz 2021; Willeke 2022; the Sinz lab's NeuroNormalizer, which our no-map twin uses).
   - Lurz adds a scale and bias for each neuron in each scan.
   - They score by correlation (Lurz 2021; Wang 2025).
   - No checked twin paper compares levels across recordings.
6. Under a condition that changes gain, Franke 2022*:
   - measured relative quantities within each state;
   - called absolute amplitudes across states hard to interpret;
   - compared MEI structure and colour tuning across conditions.

## 2. Candidate solutions

The table is my reading of what each candidate removes, from the sources in its entry.

| | Light drift | Bleaching | Electronic gain | Cells dimming unevenly (focus) | Lab's rescale of each movie | DOI on the baseline (calcium, vessels) | Noise level |
|---|---|---|---|---|---|---|---|
| A. Pauses, each on its own map | yes | yes | yes | yes | yes | shared inside the recording | no |
| B. Each cell over its own baseline | yes | yes | yes | yes | yes, once the offset is read | no | no |
| C. Field light ruler (built) | yes | the field's share | yes | no | no | no | no |
| D. Photon transfer curve (in hand) | tells photons from gain | no | measures it | no | no | no | gives the photons |
| E. Saline session | the recurring part | the recurring part | the recurring part | the recurring part | no | no | the recurring part |
| F. Activity-independent channel | yes | partly | yes | yes | unknown | vessels, not calcium | no |
| G. CASCADE spike rates | through B | through B | through B | through B | through B | no | yes |

A cell's own indicator expression cancels whenever the cell is compared with itself. It matters only between cells, where the spike-to-fluorescence transform differs (Wei 2020).

### A. Rest inside each image recording: the pauses

- **Published.** Blank periods interleaved with the stimuli put ongoing and evoked activity in one recording:
  - grey screens after every 150 stimuli, with responses z-scored against them (Stringer 2019, for a control analysis);
  - blank and grating conditions interleaved, with the evoked response taken against the blank of the same condition (Azimi 2020);
  - spontaneous rates from the grey blank and the gaps between stimuli, in spikes (Michaiel 2019*).
- **Why it needs no calibration (my reading).** A recording's own map is unchanged by any increasing transform of a cell's values that holds over the recording. The pauses and images share the light, gain and rescale, so these drop out. Ince 2017 ranks per participant for the same reason.
- **Cannot remove:**
  - which side moved: DOI reduced visual response gain in V1 without changing basic tuning (Michaiel 2019*), so images can move toward rest;
  - what hours on the rig do to activity (the saline results above);
  - the noise, because 17-3 is dimmer than 12-1;
  - any difference between a 61 s pause and a 20-minute rest recording.
- **Data:**
  - The pauses are in the scans' full traces, which the deconvolution reads on the box. They are not in our exports (Doing Science cover; deconvolve.py).
  - That is about 9 minutes per image recording, about 1,100 half-second samples.
  - Erin's answer to the question drafted 2026-12-10 will confirm what was on the screen.
- **Our pipeline:**
  - no new twin; training and normalisation unchanged;
  - one new reading, with the measures we already use: rest against images within 12-1 on 12-1's map, and within 17-3 on 17-3's map, after the light ruler takes out each recording's drift;
  - then the two are compared.

### B. Each cell over its own baseline

- **Published.** This is the standard in section 1 (Suite2P documentation; de Vries 2020*; Siegle 2021).
- **Cannot remove:**
  - a change of the baseline itself caused by DOI, because a single-wavelength baseline depends on resting calcium (Hires 2008);
  - the neuropil choice (Keemink 2018);
  - the noise, which rises as photons fall. Signal-to-noise goes with the square root of collected photons (Mao 2008), and CASCADE's noise level builds on that law (Rupprecht 2021*).
- **Data.** Each cell's F is not stored. The stored trace is a scale times (F − 0.7 Fneu), plus an offset. Both were read only for 12-1 field 1 (scale 3.854) and 12-2's four fields (Photographing Consciousness, chapter 3; Sprint 27). Two routes:
  1. After neuropil subtraction, from the stored trace, once the scale and offset are read for every field of all four recordings (as in de Vries 2020*, Huang 2021* and Brockett 2024).
     - For dim cells, F − 0.7 Fneu can sit near zero (Suite2P documentation; Huang 2021*).
     - de Vries keeps the baseline from falling below the noise.
  2. Before neuropil subtraction, from the raw movies with Suite2P's masks (Suite2P documentation; Keemink 2018). This is a lab run, at your approval.
- **Our pipeline:**
  - Normalisation: one constant per cell per recording leaves each recording's own map unchanged. One map and no map do change, since they put recordings on one scale.
  - Training: unchanged for a twin of one recording. The taught blank samples change if they are read on 12-1's map. A running baseline reorders values in time.
  - Readings: every reading across recordings moves.

### C. The field light ruler (built 2026-12-09)

- **Published basis.** Suite2P's division by F0. Each field's light above the detector's zero, frame by frame, stands in for each cell's F0, because F is not stored (light_ruler.py).
- **Cannot remove:**
  - the lab's rescale of each movie. Where read, it runs 3.854 to 3.986, within about 3.5%. It is unread for 17-1 and 17-3 (Sprint 27), and it is the size of rest's 4% rise;
  - cells that dim more or less than their field. By the lab's registration to its stack, each field moved 1 to 5 µm in depth over the day (lab.json). suite2p-in-depth rescales each cell to a reference depth by its own profile (Baruchin 2026, a preprint, abstract).
- **Data and pipeline.** In hand: 33977-suite2p-baselined-light and its twins (Sprint 27).

### D. Photons: the photon transfer curve

- **Published.** Lees 2025, Procedure 7: from raw frames, the slope (in grey levels per photon) and the zero.
- **Data.** In hand. The lab stores each field's quantal size and zero level for every recording (lab.json). The quantal size moved 2 to 4% over the day while the light fell 18%. So the fall is lost photons, not electronics.
- **Our pipeline.** Nothing new. It gives the zero the light ruler uses, and the photon counts the noise check needs.

### E. A saline session on the same schedule

- **Published.** The time control of the drug studies in section 1.
- **Cannot remove.** It cannot separate an optical change caused by DOI from a neural one.
- **Data.** None in our data (Photographing Consciousness, chapter 15). See the questions below.
- **Our pipeline.** The same twins and readings on the saline day, with DOI's change judged against saline's.

### F. An activity-independent channel

- **Published.** GFP or an isosbestic signal (Yogesh 2025*). A co-expressed red protein was proposed for ratio normalisation but not tested (Gee 2014).
- **Data.** Probably none. See the questions below.
- **Our pipeline.** A second trace per cell, divided out before the map.

### G. Spike rates: CASCADE

- **Published:**
  - ΔF/F and each neuron's noise level go into a model trained at that noise; spikes per second come out.
  - On the Allen data, the bias is 0.27 ± 1.00 and the error 0.70 ± 0.96 across neurons (Rupprecht 2021*).
  - Absolute rates need roughly correct ΔF/F, or the output is in arbitrary units (CASCADE documentation).
  - A one-frame timing error in some models was fixed on 2026-10-27 (CASCADE documentation).
- **Cannot remove.** A change DOI makes to resting calcium, or to how spikes become fluorescence. The paper only suggests such factors matter (Rupprecht 2021*, p.14).
- **Data:**
  - B comes first;
  - the frame rate, 9.42 Hz, is in hand;
  - the indicator is unresolved: GCaMP6s in the lab's tables, GCaMP8m in Erin's deck.
- **Our pipeline.** A new representation for every twin. Your ruling is amplitude at fixed gain, so this is your call.
- **MLspike** is the other published route to spikes. Across sessions it kept one amplitude per spike and one decay, and fitted only each session's noise (Deneux 2016*).

### H. Report the spread over processing

- **Published:**
  - test how a conclusion depends on the processing (Siegle 2021);
  - use forward models (Wei 2020);
  - in slices, the event-detection method, baseline included, decided whether cocaine lowered or raised transient amplitude (Neugornet 2021).
- **Our pipeline.** One table covering raw, field light and per-cell baseline, each with its own map, one map and no map. Sprint 27 has most of it.

## 3. What needs no calibration

- Rest against images inside one recording, compared across DOI (A; Azimi 2020; Stringer 2019).
- MEIs, metamers and spontaneous metamers, by their structure. Franke 2022* built a model per condition and compared MEI structure and colour tuning.
- Tuning shape and selectivity: DOI lowered gain without changing basic tuning (Michaiel 2019*).
- Correlations and binary events, across days (Deitch 2021).
- Ranks per participant for dependence measures, whose copula ignores each variable's own distribution (Ince 2017).
- A response over its own spread, compared across sessions (Brockett 2024).
- The twin's explained variance and correlation scores (Lurz 2021; Wang 2025).

Two things are not answerable without calibration and a time control: whether rest itself became more active, and which end of the grant's axis moved.

A fall in activity would be hard to see at all. The events cannot go below zero, and OASIS, Suite2P's deconvolution, did poorly on inhibited neurons in a simulation (Vanwalleghem 2021*).

On "maybe that is what the brain operates in": neurons divide their responses by a pool's activity (Carandini & Heeger 2012), yet hold an absolute target rate over hours (Turrigiano 2008). Neither says which scale DOI acts on within an hour.

## 4. Recommendation, ranked (interpretation)

The Allen survey failed a session whose light fell more than 20% (de Vries 2020*).
- Each of our recordings stays under that. 12-1 lost about 14%, almost all in its first hour.
- The day as a whole does not: about 25%, field by field, from 12-1's first tenth to 17-3's last.
- So comparisons inside a recording sit within that standard, and comparisons across the day do not.

1. **The pauses** (A). It is the published design, it needs no calibration, and the sine map is used only inside the recording it was made from. My guess is in the lead.
2. **The noise check**, on the box, with no lab needed. Take each cell's noise level ν (Rupprecht 2021*) in each recording, over the light. The photon counts predict:
   ```
   rest after / rest before       noise x1.04 to x1.05
   images after / images before   noise x1.11 to x1.17
   ```
   - If ν follows, compare rest using only events above a multiple of each cell's own noise, over a range of multiples as Siegle 2021 did. For reference, Cichon 2023* counts transients above 3 times the noise, and de Vries 2020* tunes against events under 2.
   - If rest's 4% rise goes away, it was the noise. The same holds for Sprint 27's rest test over the light.
   - The check guards A too, since 17-3 is noisier than 12-1.
3. Read the lab's rescale and offset for every field of 12-1, 17-1 and 17-3. This is a small lab read, at your approval.
   - It closes the last unit gap the light ruler leaves, which is the size of rest's rise, and it makes B possible.
   - Then compare per-cell and field division cell by cell. If they agree, the light is the field's; if they differ in a way that follows depth, it is focus.
4. A saline session (E) before any claim that rest's level changed.
5. Not now: CASCADE (G), a second channel (F), or per-cell depth correction (Baruchin 2026). Each needs data we lack, or a ruling.

On the grant's axis: both readings of 17-1 put one recording on another recording's map, so both carry the light and the order flip. The pauses replace both.

### Open questions for the data owners

These go in one message to Erin, beside the three drafted 2026-12-10 (tau, the pauses' screen, the code).

1. Is there a saline, or any DOI-free, day for this mouse or another, with the same four-recording order?
2. What happened in the 34 minutes between 12-2 and 17-1 (13:24 to 13:58)? Was the laser on or shuttered, the water topped up, the mouse handled for the injection?
   - The light had no trend inside either rest recording, then stepped down 8 to 9% in every field across the gap (lab.json).
   - Bleaching is driven by the laser's power (Patterson & Piston 2000, abstract), so a step with the laser off would not be bleaching.
   - In 17-3 the light then fell about 9% and came back about 5%.
3. Was the laser power at the sample logged?
   - Lees 2025 treats a change of more than 5% in a day as a fault to trace, and suggests opening the shutters 30 to 60 minutes before measuring.
   - Since fluorescence goes with the power squared (Lees 2025), 12-1's 14% would be about 7% of the power.
4. Was a second channel recorded?

## Sources

A star (*) means PARTLY in at least one check, used only for what was confirmed. All others were CONFIRMED in every check that read them. Full author lists and every point with its location are in sources.json.

- Ali F, Gerhard DM, Sweasy K, et al. 2020. Ketamine disinhibits dendrites and enhances calcium signals in prefrontal dendritic spines. Nature Communications 11:72. doi:10.1038/s41467-019-13809-8. Open. CONFIRMED. Methods, "Analysis of calcium imaging data"; Results; Fig. 1f, 1j legends.
- Azimi Z, Barzan R, Spoida K, et al. 2020. Separable gain control of ongoing and evoked activity in the visual cortex by serotonergic input. eLife 9:e53552. doi:10.7554/eLife.53552. Open. CONFIRMED. Methods, "Visual stimuli and DRN photostimulation" and "Data analysis"; Results, "Suppression of visually evoked activity". Not a DOI study.
- Baruchin LJ, Cozan M, Mikhniak A, Stringer C, Schröder S. 2026. Correcting axial-motion artifacts in two-photon calcium imaging with suite2p-in-depth. bioRxiv preprint, doi:10.64898/2026.09.25.754364. Open. CONFIRMED, abstract only.
- Brockett AT, Francis NA. 2024. Psilocybin decreases neural responsiveness and increases functional connectivity while preserving pure-tone frequency selectivity in mouse auditory cortex. Journal of Neurophysiology 132:45–53. doi:10.1152/jn.00124.2024. Open. CONFIRMED. Methods, "Two-Photon Imaging"; Results.
- Carandini M, Heeger DJ. 2012. Normalization as a canonical neural computation. Nature Reviews Neuroscience 13:51–62. doi:10.1038/nrn3136. Author manuscript free. CONFIRMED. Opening section.
- CASCADE documentation (HelmchenLabSoftware), README and FAQ, github.com/HelmchenLabSoftware/Cascade, read 2026-12-13. Open (GPL-3.0). CONFIRMED. FAQ on endoscopic data; README update of 2026-10-27.
- Cichon J, Wasilczuk AZ, Looger LL, et al. 2023. Ketamine triggers a switch in excitatory neuronal activity across neocortex. Nature Neuroscience 26:39–52. doi:10.1038/s41593-022-01203-5. Author manuscript free. PARTLY in one check, CONFIRMED in one.* Methods, "Surgical preparation before in vivo imaging" and "Analysis of KET effects on the number of calcium transients".
- de Vries SEJ, Lecoq JA, Buice MA, et al. 2020. A large-scale standardized physiological survey reveals functional organization of the mouse visual cortex. Nature Neuroscience 23:138–151. doi:10.1038/s41593-019-0550-9. Author manuscript free. CONFIRMED in three checks; PARTLY in one (its event rule is a tuning target, not a cut).* Manuscript pp.14–15; p.18–19, "ΔF/F"; pp.19–20, "L0 penalized event detection".
- De Filippo R, Gillis R, Wyrick D, et al. 2026. Psilocybin collapses visual change detection and drives cortical dynamics toward a state of surprise. bioRxiv preprint, doi:10.64898/2026.08.21.745777. Open. CONFIRMED. Methods p.12; pp.16–17.
- Deitch D, Rubin A, Ziv Y. 2021. Representational drift in the mouse visual cortex. Current Biology 31:4327–4339. doi:10.1016/j.cub.2021.07.062. Accepted manuscript open. CONFIRMED. Manuscript pp.24–26.
- Deneux T, Kaszas A, Szalay G, et al. 2016. Accurate spike estimation from noisy calcium signals for ultrafast three-dimensional imaging of large neuronal populations in vivo. Nature Communications 7:12190. doi:10.1038/ncomms12190. Open. PARTLY.* Methods, "Real data".
- Franke K, Willeke KF, Ponder K, et al. 2022. State-dependent pupil dilation rapidly shifts visual feature selectivity. Nature 610:128–134. doi:10.1038/s41586-022-05270-3. Author manuscript free. PARTLY.* Methods, "Spectral contrast"; Results, "Pupil dilation shifts neural tuning".
- Gee JM, Smith NA, Fernandez FR, et al. 2014. Imaging activity in neurons and glia with a Polr2a-based and Cre-dependent GCaMP5G-IRES-tdTomato reporter mouse. Neuron 83:1058–1072. doi:10.1016/j.neuron.2014.07.024. Author manuscript free. CONFIRMED. Discussion.
- Giovannucci A, Friedrich J, Gunn P, et al. 2019. CaImAn an open source tool for scalable calcium imaging data analysis. eLife 8:e38173. doi:10.7554/eLife.38173. Open. CONFIRMED. Methods, "Extraction of ΔF/F" and "Deconvolution".
- Grienberger C, Giovannucci A, Zeiger W, Portera-Cailliau C. 2022. Two-photon calcium imaging of neuronal activity. Nature Reviews Methods Primers 2:67. doi:10.1038/s43586-022-00147-1. Author manuscript free. CONFIRMED. Manuscript p.14, "Fluorescence signal extraction"; p.6, "Selecting a calcium indicator".
- Hicks SC, Irizarry RA. 2015. quantro: a data-driven approach to guide the choice of an appropriate normalization method. Genome Biology 16:117. doi:10.1186/s13059-015-0679-0. Open. CONFIRMED. Background; Fig. 2c legend.
- Hicks SC, Okrah K, Paulson JN, et al. 2018. Smooth quantile normalization. Biostatistics 19:185–198. doi:10.1093/biostatistics/kxx028. Free in PubMed Central. CONFIRMED, summary only.
- Hires SA, Tian L, Looger LL. 2008. Reporting neural activity with genetically encoded calcium indicators. Brain Cell Biology 36:69–86. doi:10.1007/s11068-008-9029-4. Author manuscript free. CONFIRMED. "GECI expression levels"; "Theoretical improvements", with Eq. 9.
- Huang L, Ledochowitsch P, Knoblich U, et al. 2021. Relationship between simultaneously recorded spiking activity and fluorescence signal in GCaMP6 transgenic mice. eLife 10:e51675. doi:10.7554/eLife.51675. Open. CONFIRMED in one check; PARTLY in one, on a point not used here.* Methods, "Neuropil subtraction"; Fig. 2 legend.
- Ince RAA, Giordano BL, Kayser C, et al. 2017. A statistical framework for neuroimaging data analysis based on mutual information estimated via a gaussian copula. Human Brain Mapping 38:1541–1573. doi:10.1002/hbm.23471. Open. CONFIRMED. "Conditional mutual information"; the Gaussian-copula estimation section.
- Keemink SW, Lowe SC, Pakan JMP, et al. 2018. FISSA: A neuropil decontamination toolbox for calcium imaging signals. Scientific Reports 8:3493. doi:10.1038/s41598-018-21640-2. Open. CONFIRMED. Results, "FISSA performance on in vivo calcium imaging data"; Methods, "Baseline".
- Lees RM, Bianco IH, Campbell RAA, et al. 2025. Standardized measurements for monitoring and comparing multiphoton microscope systems. Nature Protocols 20:2171–2208. doi:10.1038/s41596-024-01120-w. Open. CONFIRMED. Introduction, "Estimating absolute magnitudes of fluorescence signals" (p.8) and "Laser power at the sample" (p.3); Procedure 7; Table 1, Procedure 1 step 4 (p.27).
- Lewis CR, Preller KH, Kraehenmann R, et al. 2017. Two dose investigation of the 5-HT-agonist psilocybin on relative and global cerebral blood flow. NeuroImage 159:70–78. doi:10.1016/j.neuroimage.2017.07.020. Not open. CONFIRMED, abstract only.
- Lovén J, Orlando DA, Sigova AA, et al. 2012. Revisiting global gene expression analysis. Cell 151:476–482. doi:10.1016/j.cell.2012.10.012. Author manuscript free. CONFIRMED. "Assumptions and Interpretation"; "Implications".
- Lurz K-K, Bashiri M, Willeke K, et al. 2021. Generalization in data-driven models of primary visual cortex. ICLR 2021; bioRxiv doi:10.1101/2020.10.05.326256. Open. CONFIRMED. Section 2.1, p.3; p.5.
- Mao T, O'Connor DH, Scheuss V, Nakai J, Svoboda K. 2008. Characterization and subcellular targeting of GCaMP-type genetically-encoded calcium indicators. PLoS ONE 3:e1796. doi:10.1371/journal.pone.0001796. Open. CONFIRMED. Results, "GECI brightness" (p.6).
- Maravall M, Mainen ZF, Sabatini BL, Svoboda K. 2000. Estimating intracellular calcium concentrations and buffering without wavelength ratioing. Biophysical Journal 78:2655–2667. doi:10.1016/S0006-3495(00)76809-3. Free in PubMed Central. CONFIRMED, abstract only.
- Michaiel AM, Parker PRL, Niell CM. 2019. A hallucinogenic serotonin-2A receptor agonist reduces visual response gain and alters temporal dynamics in mouse V1. Cell Reports 26:3475–3483. doi:10.1016/j.celrep.2019.02.104. Open. CONFIRMED in two checks; PARTLY in one (its baseline is per pixel).* Results pp.3476 and 3479, Fig. 3E–F; STAR Methods pp.e2–e3; Fig. S1B; Discussion p.3479.
- Momi D, Nahas Y, Wyrick D, et al. 2026. Brain-wide reconfiguration of burst firing by psilocybin reveals 5-HT2A-dependent circuit dynamics. bioRxiv preprint, doi:10.64898/2026.08.14.744865. Open. CONFIRMED. pp.5, 9.
- Neugornet A, O'Donovan B, Ortinski PI. 2021. Comparative effects of event detection methods on the analysis and interpretation of Ca2+ imaging data. Frontiers in Neuroscience 15:620869. doi:10.3389/fnins.2021.620869. Open. CONFIRMED. Discussion, "Consequences for the Interpretation of Experimental Data".
- NeuroNormalizer (Sinz lab), neuralpredictors/data/transforms.py, github.com/sinzlab/neuralpredictors, read 2026-12-13. Public code. CONFIRMED. Class docstring and `__init__`.
- Padawer-Curry JA, Krentzman OJ, Kuo CC, et al. 2025. Psychedelic 5-HT2A receptor agonism alters neurovascular coupling and differentially affects neuronal and hemodynamic measures of brain function. Nature Neuroscience 28:2330–2343. doi:10.1038/s41593-025-02069-z. Free in PubMed Central. PARTLY in one check; CONFIRMED from the abstract in one.* Methods 2, 4 and 8.2; Results 2.2; Discussion 3.4.
- Patterson GH, Piston DW. 2000. Photobleaching in two-photon excitation microscopy. Biophysical Journal 78:2159–2162. doi:10.1016/S0006-3495(00)76762-2. Free in PubMed Central. CONFIRMED, abstract only.
- Rupprecht P. 2025. How to compute ΔF/F from calcium imaging data. Scientifica Learning Zone, web article, not peer reviewed. Open. CONFIRMED. "F0 may be confounded by background".
- Rupprecht P, Carta S, Hoffmann A, et al. 2021. A database and deep learning toolbox for noise-optimized, generalized spike inference from calcium imaging. Nature Neuroscience 24:1324–1337. doi:10.1038/s41593-021-00895-5. Author manuscript free. CONFIRMED in two checks; PARTLY in one (p.14 is hedged).* Manuscript p.12; p.14; p.22, "Computation of noise levels".
- Shao LX, Liao C, Davoudian PA, et al. 2025. Psilocybin's lasting action requires pyramidal cell types and 5-HT2A receptors. Nature 642:411–420. doi:10.1038/s41586-025-08813-6. Author manuscript free. CONFIRMED. Methods, "Analysis of the imaging data"; Results, "Effects on dendritic Ca2+ signals"; Fig. 3; Fig. 4g legend.
- Siegle JH, Ledochowitsch P, Jia X, et al. 2021. Reconciling functional differences in populations of neurons recorded with two-photon imaging and electrophysiology. eLife 10:e69068. doi:10.7554/eLife.69068. Open. CONFIRMED. Methods, "NND"; Results, "Impact of event detection on functional metrics"; Discussion.
- Skyberg RJ, Fields CW, Martins DM, Niell CM. 2025. The impact of the serotonergic psychedelic DOI on active vision in freely moving mice. bioRxiv preprint, doi:10.1101/2025.10.14.682230. Open. CONFIRMED on version 1. p.14.
- Stringer C, Michaelos M, Pachitariu M. 2019. High precision coding in visual cortex. bioRxiv 679324 v2, doi:10.1101/679324. Published in Cell 184:2767–2778 (2021), doi:10.1016/j.cell.2021.03.042. Preprint open. CONFIRMED. Preprint p.14, "Removal of ongoing activity dimensions".
- Suite2P documentation and code (Pachitariu M, Stringer C, et al., MouseLand): FAQ "Deconvolution means what?" at suite2p.readthedocs.io/en/latest/FAQ/, and suite2p/extraction/dcnv.py. Open. CONFIRMED. Software documentation, not peer reviewed.
- Turrigiano GG. 2008. The self-tuning neuron: synaptic scaling of excitatory synapses. Cell 135:422–435. doi:10.1016/j.cell.2008.10.008. Author manuscript free. CONFIRMED. "Synaptic Scaling: the Phenomenon".
- Vanwalleghem G, Constantin L, Scott EK. 2021. Calcium imaging and the curse of negativity. Frontiers in Neural Circuits 14:607391. doi:10.3389/fncir.2020.607391. Open. PARTLY in two checks; CONFIRMED in one.* Results, "Spike Inference From Simulated Calcium Traces".
- Wang EY, Fahey PG, Ding Z, et al. 2025. Foundation model of neural activity predicts response to new stimulus types. Nature 640:470–477. doi:10.1038/s41586-025-08829-y. Open. CONFIRMED. Methods, "Readout module" and "Model testing".
- Wei Z, Lin B-J, Chen T-W, et al. 2020. A comparison of neuronal population dynamics measured with calcium imaging and electrophysiology. PLoS Computational Biology 16:e1008198. doi:10.1371/journal.pcbi.1008198. Open. CONFIRMED. Results, on spike-to-fluorescence transformations; Discussion, "Going forward".
- Willeke KF, Fahey PG, Bashiri M, et al. 2022. The Sensorium competition on predicting large-scale mouse primary visual cortex activity. arXiv:2206.08666. Open. CONFIRMED. "Model training", p.10.
- Yogesh B, Heindorf M, Jordan R, Keller GB. 2025. Quantification of the effect of hemodynamic occlusion in two-photon imaging of mouse cortex. eLife 14:RP104914. doi:10.7554/eLife.104914. Open. CONFIRMED in two checks; PARTLY in one (two figure locations).* Abstract; Introduction; Discussion, "How to mitigate the problem"; Methods, "Extraction of neuronal and GRAB activity".
- Zirkel RT, Isaacson M, Liao C, et al. 2025. Psilocybin prolongs the neurovascular coupling response in mouse visual cortex. bioRxiv preprint (version of 2026-03-25), doi:10.1101/2025.07.25.666803. Open. CONFIRMED. pp.5, 8, 30–31; Fig. 5b.

Repository facts, read only:
- c:\Source\dna-platform\altered-states\src\analyses\recording-quality\artifacts\33977-suite2p\lab.json (times, quantal sizes, zero levels, photons, light by tenth, depths)
- c:\Source\dna-platform\altered-states\src\analyses\digital-discriminant-twin\light_ruler.py
- c:\Source\dna-platform\altered-states\src\analyses\corrections\lab-pull\deconvolve.py
- c:\Source\dna-platform\altered-states\library\.lib\photographing-consciousness\03-the-literatures-correction.md
- c:\Source\dna-platform\altered-states\library\.lib\photographing-consciousness\15-time-and-doi.md
- c:\Source\dna-platform\altered-states\library\.lib\projection\27-sprint-27--one-map-and-the-whole-recording.md
- c:\Source\dna-platform\altered-states\library\.lib\doing-science-on-altered-states\.cover.md
- c:\Source\dna-platform\altered-states\library\.lib\datasets\01-the-two-scans.md

Files are in (the session scratchpad)
- notes.md
- sources.json
- light-numbers.txt
- verdicts-dump.txt
- scripts\light_numbers.py
- scripts\dump_verdicts.py
