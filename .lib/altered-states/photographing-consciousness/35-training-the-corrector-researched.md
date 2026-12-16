# Training the corrector across photos, researched

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose question

Doug, 2026-12-16, 15:30, as the set across photos generated (chapter 31): *"How long will a fresh network take to
train? You need to rigorously research training this network. We have to get it right"*; *"Did simoncelli et all,
whomeever made the network, report on any tricks? Remember we are making an anomaly detector. Does that have any
tricks?"*. Three readers worked from papers and released code, each claim cited, inferences marked: paired restoration
recipes; the Guth / Kadkhodaie / Simoncelli lineage and memorisation; restoration-based anomaly detectors. Nothing was
run.

## The answer, short

- **Fine-tune; do not train fresh.** From scratch is about 1,000,000 steps at batch 128 (Guth et al.), 40 hours or more
  on the box's card, and at about 5,000 photos it lands in the memorisation-to-generalisation transition (Kadkhodaie
  et al. 2024; Guth et al. 2025: disjoint halves agree only near 100,000 images). A pretrained start beats scratch, and
  by more as data shrinks (PITI: FID 16.2 against 24.0 at 5,000 images).
- **Budget**: the lineage's from-scratch ceiling of 1,000 passes over the photos is about 76,000 steps at batch 64,
  38,000 at batch 128; fine-tunes run from thousands to a few hundred thousand steps.
- **Stop on held-out DOI-**, by Doug's ruling (*"if DOI- has anomalies we aren't done training"*): train while the unseen
  DOI- photos keep coming closer. Watch the gap between training and held-out error (Bonnaire et al. 2025: the time at
  which they part grows with the number of images), and own photo first among the hundred (the nearest-photo test of
  memorisation, Gu et al.).
- **Recipe adopted** (corrector_across.py): the whole network; Adam 2e-5 after 200 warm-up steps; batch 128; EMA 0.999,
  every read through it; the gradient clipped to 1; the one call as the read; the set on the card.

## 1. How paired restorers are trained (the first reader)

- **How the degraded picture enters.** InDI and Cold Diffusion: as the start only. I2SB: the start, a channel optional
  (*"beneficial when the priors have large information loss"*, no numbers). DDBM and ResShift: the start and a channel
  at every step. Palette, SR3: a channel, starting from noise. ControlNet: a trainable encoder copy joined by
  zero-initialised 1 x 1 convolutions.
- **Settings.** From scratch: Adam or AdamW at 1e-4, batch 256-1,024, 500,000-1,000,000 steps, EMA 0.9999. Fine-tuning:
  ControlNet 1e-5 (2e-6 with the base unlocked), PITI 3e-5 to 3.5e-5, I2SB from ADM 5e-5 with EMA 0.99, ResShift EMA
  0.999 and validation with the EMA weights. EMA of decay b averages about 1/(1 - b) steps: 0.999 is about 1,000,
  right for a run of tens of thousands.
- **Small data.** Every few-thousand-pair recipe trains from scratch on crops of large frames (InDI on 3,214 GoPro
  pairs, 500,000 x 256; IR-SDE on 1,800 pairs, 500,000 x 16), so each pair gives many views; ours give one. No recipe at
  about 5,000 whole photos, 64 x 64, grey.
- **Deterministic paths.** They work where the degraded picture fixes the answer (deblurring: InDI's noise 0) and blur
  where it does not (super-resolution and JPEG: InDI's noise 0.015 and 0.06; Cold Diffusion's FID 97 to 49 with noise
  of 0.002). A metamer is many-to-one (the reader's inference): **expect the one call to regress toward the mean of the
  photos a metamer could be** - high fidelity, some blur. The one step gives the best PSNR (InDI; DvSR).
- **The metamer as a channel** is the next lever if the validation shows the start alone is not enough (I2SB, DDBM,
  ResShift); added at zero so step 0 is the pretrained model.

## 2. The makers' own line (the second reader)

- **DualScoreMatching's training.** 1M steps, batch 128, Adam 5e-4 halved every 100,000 (the generalisation runs at
  2e-4); log t uniform from 1e-9 to 1e3; horizontal flips (never ours: the twin's cells read fixed places); the loss
  E_t[(t/d) l_DSM + (t/d)^2 l_TSM], no trade-off weight tuned. Time: 120 h on an A100 for the energy against 32 h for a
  plain score network (v3 main text), "about 5 days" on an H100 (v3 appendix); the HTML's "55 days" is a rendering
  artefact. The energy costs about 3.75 x a step and denoises the same (Table 1); it buys the log-probability.
- **No grey plain denoiser is released** (only colour), so switching from the energy means training one. Kept.
- **Memorisation by size.** Kadkhodaie et al. 2024 (80 x 80 faces, batch 512, 1,000 epochs): N = 1 and 10 memorise,
  N = 1,000 is the transition, at N = 100,000 train and test PSNR match. Bonnaire et al. 2025 (32 x 32 grey faces, SGD):
  the time to good samples is about 100,000 steps whatever n; memorisation begins near 300 steps per training image, so
  its onset grows with n; the train / held-out gap at small noise opens just before it; with Adam the same phases come
  "after much fewer steps". Gu et al. 2025: the largest set still memorised is about 1,000 at 32 x 32 and over 4,000 at
  16 x 16. Our 4,873 photos sit in the transition: **expect the training photos half-memorised** - why the test photos
  must be new.
- **Tricks of the line.** Bias-free (Mohan et al. 2020): it changes its input, cannot paint from nothing. GainTuning
  (Mohan et al. 2021): tuning only one gain a channel (0.1% of the weights) does not overfit where tuning all
  parameters often does - the fallback if the full fine-tune drifts. Zilberstein, Segarra, Simoncelli & Guth 2026: the
  measurement as the noisy image, a per-pixel map of where the noise is as the condition - for us, the metamer as the
  photo plus noise where the twin is blind (chapter 29); a bigger build, later. Conditional networks in this line take
  the condition as input channels, bias-free (Kadkhodaie et al. 2023).

## 3. Anomaly detectors that restore (the third reader)

- **How they stop.** A schedule fixed in advance (AnoDDPM, DiAD, UniAD, THOR's config) or the lowest held-out normal
  reconstruction loss (Behrendt et al., Baur et al., THOR's code). Several tune the restoration strength on labelled
  anomalies, often the test set (AnoDDPM, DDAD, DiffusionAD's public code) - never ours.
- **Budgets.** From scratch on hundreds to a few thousand images: 1,000-3,000 epochs. Fine-tuned: DiAD, 1,000 epochs at
  1e-5 on 3,629 images.
- **The "identical shortcut".** UniAD, Meissen, Baur, Behrendt and Bercea report detectors whose lower normal error went
  with worse detection: they restored the anomaly too. **Doug's ruling sets it aside for us** (*"if an anomaly can be
  generalized from DOI- it is not an anomaly we want to detect. We are only using images the model has never seen"*):
  whatever DOI- can teach the corrector to undo was never the drug's, and unseen DOI- that keeps anomalies means training
  is not done. The planted disc stays on the curve as a description of the instrument.
- **Brain decoding's image stage** (MindEye2, Brain-Diffuser): the generator trained on large generic data and frozen;
  the scarce paired data trains a small map; development on one held-out slice, the others untouched until the end -
  our DOI+ kept shut until the DOI- test is restored.

## What the corrector does now, and what waits

- Now: the recipe above, the pool on the card, a DOI- read every 4,000 steps (500 training metamers, 100 validation,
  992 test before DOI), each checkpoint's EMA weights kept; DOI+ read once, at the checkpoint the validation photos
  choose, as a first look in his three hours.
- Waits, in order of what the validation shows: more steps while DOI- still falls (to about 38,000 at batch 128, the
  lineage's ceiling, or beyond while it falls); the metamer as a zero-initialised channel if the start alone plateaus
  high; noise on the path (InDI's 0.015-0.06) if the restorations are blurred; GainTuning beside the full fine-tune if
  the train / held-out gap opens; the per-pixel blindness map (Zilberstein et al.); upsampling (Doug: later).

## Sources

- Delbracio & Milanfar 2023, InDI: https://arxiv.org/abs/2303.11435
- Liu et al. 2023, I2SB: https://arxiv.org/abs/2302.05872 ; code https://github.com/NVlabs/I2SB
- Zhou et al. 2023, DDBM: https://arxiv.org/abs/2309.16948
- Saharia et al. 2022, Palette: https://arxiv.org/abs/2111.05826 ; Saharia et al., SR3: https://arxiv.org/abs/2104.07636
- Yue et al. 2023, ResShift: https://arxiv.org/abs/2307.12348
- Bansal et al. 2022, Cold Diffusion: https://arxiv.org/abs/2208.09392
- Whang et al. 2022, DvSR: https://arxiv.org/abs/2112.02475
- Zhang, Rao & Agrawala 2023, ControlNet: https://arxiv.org/abs/2302.05543
- Luo et al. 2023, IR-SDE: https://arxiv.org/abs/2301.11699
- Wang et al. 2022, PITI: https://arxiv.org/abs/2205.12952
- Guth, Kadkhodaie & Simoncelli 2025: https://arxiv.org/abs/2506.05310 ; https://github.com/FlorentinGuth/DualScoreMatching
- Kadkhodaie, Guth, Simoncelli & Mallat 2024: https://arxiv.org/abs/2310.02557
- Bonnaire, Urfin, Biroli & Mézard 2025: https://arxiv.org/abs/2505.17638
- Gu et al. 2025, On Memorization in Diffusion Models: https://arxiv.org/abs/2310.02664
- Somepalli et al. 2023: https://arxiv.org/abs/2212.03860
- Mohan et al. 2021, GainTuning: https://arxiv.org/abs/2107.12815 ; Xie et al. 2023, DiffFit: https://arxiv.org/abs/2304.06648
- Kadkhodaie & Simoncelli 2021: https://arxiv.org/abs/2007.13640 ; Kadkhodaie, Guth, Mallat & Simoncelli 2023:
  https://arxiv.org/abs/2303.02984
- Wyatt et al. 2022, AnoDDPM: https://github.com/Julian-Wyatt/AnoDDPM ; Mousakhan et al. 2023, DDAD:
  https://arxiv.org/abs/2305.15956 ; Zhang et al. 2023, DiffusionAD: https://arxiv.org/abs/2303.08730 ; He et al. 2024,
  DiAD: https://arxiv.org/abs/2312.06607
- Pinaya et al. 2022: https://arxiv.org/abs/2206.03461 ; Wolleb et al. 2022: https://arxiv.org/abs/2203.04306 ; Behrendt
  et al. 2023: https://arxiv.org/abs/2303.03758 ; Bercea et al. 2024, THOR: https://arxiv.org/abs/2403.08464
- You et al. 2022, UniAD: https://arxiv.org/abs/2206.03687 ; Meissen et al. 2022: https://arxiv.org/abs/2202.03826 ;
  Baur et al. 2021: https://arxiv.org/abs/2004.03271 ; Bercea et al. 2025:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC11825664/ ; Fung et al.: https://arxiv.org/abs/2310.10461
- Scotti et al. 2024, MindEye2: https://arxiv.org/abs/2403.11207 ; Ozcelik & VanRullen 2023, Brain-Diffuser:
  https://arxiv.org/abs/2303.05334
