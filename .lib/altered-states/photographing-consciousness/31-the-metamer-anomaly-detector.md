# The metamer anomaly detector

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug's, 2026-12-16, out of [chapter 26](26-the-corrector.md)'s lens: *"Yes, we are making an anomaly detector that can
restore the unanomalous thing almost perfectly"*. Its research and its tests of the metric are
[chapter 30](30-halfway.md); its engineering, [chapter 29](29-fine-tuning-the-lens.md). The analysis is
[metamer-anomaly-detection](../../../src/analyses/metamer-anomaly-detection/.cover.md), its reports
[reports/metamer-anomaly-detection](../../../src/reports/metamer-anomaly-detection/.cover.md).

## Where it stands

- **Done**: the metric proved as a ruler (chapter 30: halfway pictures placed halfway; each metamer's own photo first
  among 100 for 40-62% of 992 single trials, chance 1%); the core's probability passes its own test and cannot judge
  "looks right" for metamers.
- **Next**, report 1's preparatory tests: each seed's metamer alone; a space of metamers for the lemur and the
  sunglasses. Waiting on Doug: which twin (below).
- **Then**: the lemur's 100,000 metamers (the box), the detector, the DOI+ maps, the lens.

## What we are trying to do

Doug: *"Ultimately the coupled system takes neural activity and generates an image, and this is just a part of the
metamer microscope. But I know that if I want to see the sort of patterns that I expect to see, there is going to have
to be a very precise sort of frequency domain, wavelet shared, corrections that works specifically for this twin. It
needs to be really good. At the edje of memorization ability. But if it doesn't generalize, it won't have those basis
shapes that it uses to correct the little details"*; *"The better this works for only metamers for only one twin but
works really really really well for those generally, the beter"*; on the present: *"'The normal is restored loosely, so
the anomaly drowns in normal error.' - this is our situation now"*.

So: a detector that knows how one twin turns one photo's activity into DOI− metamers so exactly that what DOI adds
stands out. Its literature is anomaly detection by reconstruction (chapter 30): trained on the normal only, it
restores the normal, and the anomaly is what the restoration had to change; it fails by passing the anomaly through or
by restoring the normal loosely.

## The design, his rulings

- **One photo at a time** (*"Just do the lemur"*); the sunglasses beside it (*"DO a space for the sunglasses too"*).
- **The twin**: *"We should have one twin trained across both DOI- and DOI+ with DOI as a knob. And then we generate
  metamers for DOI+ with DOI set to no, to simulate the representation of DOI- - I think this is more fair"*.
- **The data**: *"Add 4 zeros to get 100K photos, train with 90K, save the 10K from one of the trials. We want the
  network to work flawlessly not just on test but on trained too"*: the photo's 10 trials before DOI × 10,000
  metamers; nine trials trained, one held out (mine: the last before DOI, nearest in time to the DOI+ trials).
- **The test that counts**: *"the real test is on the metamers that were generated starting from noise right? Those
  are going to be the only ones we care about. The rest were training tools"*.
- **Memory is wanted**: *"Don't we want it to memorize photos a little? ... Don't you want your tumor detector to
  memorize what the prostate looks like so that when it inverts one with the tumor you are sure to get an artifact in
  an othersise crisp picture?"* (MemAE's title is *Memorizing Normality to Detect Anomaly*).
- **Seeds alone, never averaged**: *"I see those as 5 different metamers, and I see little reason to average them"*;
  *"I don't think we want averaging at all"*. Every activity pattern its own target.
- **Real intermediaries, not invented**: *"what if we did recursive metamers, starting some on noise, some on the
  actual image, and then starting others on the results of those, hybridizing them into a space"*; the gradient lines
  his to draw (*"I want to control the gradient lines for intermediaries I think"*).
- **A robust anomaly**: *"we want to see that we get a robust anamoly as a function of neural activity"*: within a
  trial the maps agree across starts and seeds; between trials they differ as the activity does (the intraclass
  correlation, Shrout & Fleiss 1979). The held-out DOI− trial is the null.
- **The detector up front**: *"We should develop, up front, an anomaly detector (for hallucinations) and prove that our
  interpolation serves to make them go down uniformly"*.

## The technology

Diffusion (David Lipshutz's direction): Guth, Kadkhodaie & Simoncelli 2025's grey ImageNet64 energy model, adapted.
Made to measure the probability of a photo, not to restore (chapter 30, *What Guth's model was made for*); kept for its
grey ImageNet prior at our size with a generalising denoiser's bases (Kadkhodaie et al. 2024: the wavelet-like shapes
Doug's corrections need appear only when a denoiser generalises), its probability, and its lineage (Simoncelli's lab:
Freeman & Simoncelli 2011's metamers; the denoiser as a prior). Adapted in two fine-tunes:

1. **The detector**: its own objective on the normal metamers alone. Its energy says how anomalous a DOI+ metamer is
   (z-scored against the held-out trial, DDPM-OOD's calibration); its gradient says where and which way; its denoiser
   restores a DOI+ metamer to the nearest normal one and the difference is the map (AnoDDPM; DDAD's steering).
2. **The lens**: the metamer as an input, trained as a diffusion bridge from metamer to photo (I²SB, DDBM), its path
   ours (the dissolve, then his morph).

Control: a per-position Gaussian of the normal metamers (PaDiM, Defard et al. 2020), no network.

## The twin

The pipeline's new family (`pipelines/digital_twin/three_knobs`, 2026-12-15) holds five three-knob twins for 33977
(DOI− and DOI+ all-cells, DOI− and DOI+ matched, the DOI− three-match): floored data r = max(x − m, 0), inputs image,
gain, floor and entropy, **no DOI input**, each cell over its own recording's standard deviation, seeds averaged as
the pipeline reads every twin; none of their seeds on this machine yet. The twin with DOI as a knob is the analysis's
floor-no-map-three-knobs (1,074 matched cells, DOI 0/1, the same three knobs, validation 0.446). His ruling,
2026-12-16: *"there should be a twin that trains on both DOI- and DOI+ and that's the one we want"*: the joint twin,
floor-no-map-three-knobs (trained on both recordings, run-20261215-0239), on which the spaces are made. It is not yet
in the pipeline's family; adding it as a sixth design is the next step for the pipeline (its package is the other
session's, uncommitted).

**Simple DOI features, trained in to rule them out** (Doug, 2026-12-16: *"We can actually use the knobs to add
innovation. We can simulate some simple features that DOI could add and train with them. It might help to rule them out
as causes of the anomalies if anyone asks"*). What DOI does to the knobs, before to after (the stored table, medians,
1,074 cells): gain 385 to 325 (× 0.84), floor 516 to 428 (× 0.83), entropy 9.04 to 9.04 bits (× 0.999). Mine, to his
yes:

- **In the state**: each before-DOI trial's metamers also made with its knobs moved where DOI moves them (gain × 0.84,
  floor × 0.83), and across the after-DOI trials' knob range: what the change of state alone does to the drawing.
- **In the activity**: each before-DOI trial's activity given DOI's simplest effect, a gain on every cell (× 0.84),
  and per cell (each matched cell's own after-over-before ratio, the heterogeneous gain the literature expects), with
  the knobs measured on the changed activity.
- **Two detectors**: one trained on the normal alone, one also on these. The held-out trial with the features added
  must read normal on the second; on the real DOI+ trials, what the second still flags is not a gain, a floor or a
  sparseness change, and the difference between the two says how much of the anomaly those features explain.
- **The range is DOI's own**, the after-DOI knobs, so the second detector is not taught to forgive more than DOI's
  simple features.

**The 100,000: the plan** (Doug, 2026-12-16: *"We also need a plan to get to 100K images, 90K train and 10K test. WE
have each seed. We have each trial."*). Mine, to his yes. One photo (the lemur, then the sunglasses); its 10 trials
before DOI × the twin's 5 seeds, each alone = 50 (trial, seed) cells; 2,000 metamers in each = 100,000. Within a cell,
made in order, each generation's starts from the one before:

| kind | a cell | 100,000 | why |
|---|---|---|---|
| noise starts (generation 0) | 600 | 30,000 | the kind the DOI+ test is made of: the test that counts |
| photo start, grey start | 2 | 100 | the near end and Cobos's own start |
| hybrids, generation 1: each noise metamer with the photo metamer, ¼, ½, ¾ in turn | 600 | 30,000 | real metamers between |
| hybrids, generation 2: generation 1's in pairs, half and half | 398 | 19,900 | the space filled further |
| hybrids, generation 3: noise metamers in pairs, half and half | 400 | 20,000 | between noise metamers |

- **Train 90,000, test 10,000**: nine trials trained; the last trial before DOI held out whole (all five seeds, every
  kind), nearest in time to the DOI+ trials. Of its 10,000, the 3,000 noise-start metamers are the test that counts.
- **Nothing drawn at random**: noise starts are numpy default_rng(index) by their index; hybrid fractions in turn by
  index.
- **Every metamer kept with its context** (his 12-14 wish): photo, trial, seed, kind, generation, its parents and
  fraction, its knobs, its final error and re-evoke. None dropped; any that did not converge is flagged, not removed.
- **The simple DOI features** (above) are a second set of 20,000 beside the 100,000, for the second detector, not in it.
- **Where**: the box. On the quick path a single-seed metamer is about 0.07 s (0.35 s measured for five seeds, divided
  by five, an estimate), so 100,000 is about two hours; this computer's CPU would take days. Made on the canonical twin
  when the pipeline's floor-no-map-three-knobs lands with its seeds (his: *"when this twin is built, you can use it
  from the pipteline"*); the generator tested here first on the analysis seeds, small.
- **Size on disk**: 100,000 × 36 × 64 floats is 0.9 GB a photo, with its records: brought home over the wire, not
  through GitHub.

**The 100,000 in units of ten** (Doug, 2026-12-16, on the plan above: *"It's a start. Can you try to think a bit more
in units of 10? We can create a version of the twin in the analysis that has 10 seeds. We probably want our own"*;
*"What about using the knobs. We have DOI set to 0, but we can vary the floor, the entropy and the gain. Perhaps we can
even, what, correct the DOI+ trials in the right way, and add in some samples from those settings when generating
metamers? Not sure what the fair sampling would be"*; *"I'm not sure we want generations complete. We might want more
continuity at the expens e of incompleteness"*; *"you need to do the test and create the space"*). Mine, to his yes:

    10 trials before DOI  x  10 seeds (our own ten-seed twin)  x  10 knob settings  x  10 chains  x  10 steps
    = 100,000;  9 trials trained (90,000),  the last before DOI held out (10,000)

- **Our own ten-seed twin**: floor-no-map-three-knobs in this analysis, its five seeds and five more trained on the
  same build (about a minute and a quarter a seed on the box).
- **Ten knob settings, the same ten crossed with every trial**: five from the photo's trials before DOI and five from
  its trials after DOI (every other, by index), each three numbers in the twin's plane units, which already put both
  recordings on one scale. Crossed, the knobs carry nothing about which trial a metamer came from, and both states are
  seen equally, so a change of gain, floor or entropy cannot be the anomaly. The activity is before DOI only; the five
  after-DOI settings are three numbers a trial from DOI+, which the 2026-12-14 ruling (*"training will see NO DOI+
  data"*) did not foresee: his to rule.
- **Chains, not complete generations, pure to neural activity** (Doug: *"Test is a little weird then... When we
  hybridize, I think we have to stay pure to neural activity"*; *"That way, there isn't a bleeding of activity"*; and,
  correcting my reading that no start may hold the photo: *"I mean don't bleed different neural activity vectors"*,
  *"The two ends are still noise and photo for one activity vector"*): a hybrid never mixes metamers of two different
  activity vectors (two trials). A chain belongs to one activity vector and walks from its noise-start metamer to its
  photo-start metamer in ten links, each started from the one before blended a step toward the photo-start metamer:
  continuous, incomplete by design. The chain's first link is a noise-start metamer, the test that counts: 1,000 of the
  held-out trial's 10,000.
- **Tested first in the space**: chains beside the generations, for the lemur and the sunglasses, to see whether they
  draw continuous paths from noise to photo in the ruler's layout.

**How pictures are read**: as seen (each picture's own 1st-99th percentile stretch, then z-scored), not through the
floor-twins report's focus (Doug, 2026-12-16: *"no everything we've done is an improvement"*).

## Report 1: the preparatory tests

- **The metric as a ruler**: chapter 30's halfway test, his page by eye at each picture's own contrast.
- **Each seed alone**: one trial's metamer through each of the five seeds beside the five together (his check of
  2026-12-15: *"I see those as 5 different metamers"*).
- **A space of metamers** (*"build a space of metamers, using the 5 cores, starting at noise and at the image and the
  building intermediaries, and organize them in a space approximately according to our distance metric, which should
  be documented in the report"*): for one trial of the lemur and of the sunglasses, each seed alone; generation 0
  from noise and from the photo, later generations from hybrids of earlier metamers; every metamer laid out by
  multidimensional scaling of the ruler's distances, the distance and the scaling's fidelity stated on the page.
