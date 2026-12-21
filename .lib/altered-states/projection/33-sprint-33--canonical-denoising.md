# Sprint 33 — Canonical Denoising

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Before every step:** [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy), then [Sprint 31's anchors](31-sprint-31--wave-function-photography.md#the-anchors-2026-12-19-late-read-before-every-step). And his correction of 2026-12-21: *"Seriously stop trying to recover an image. We are generating an experience. The problem is how to get the truth from the twin. If it was the truth, the experience of the airplane could look like a banana and it would be correct."* *"A creative version of the truth though where added details correspond to something like microscopy and photography techniques"*.

**Again, that evening, "Write this down":** *"no they are fine if they are a step in the direction of biophysical meaning. I just said before that if the airplane looks like a banana that is the right answer if we prove that it is the twins proof. I asked you if you finally understand. Write this down/ We are taking a picture of an experience and building tools to help. We are not restoring a picture"*. And: *"I want this to be like single interpretations. I see no analogue to averaging"*. His working model: *"We study hallucination. I am loosly exploring a working model where hallucinations represent the amplification of normal perceptual distortions at much finer scales"*.

- **An artifact is judged by one thing:** is it a step toward biophysical meaning, proven by the twin? Never by how it looks, or by the photograph.
- **Nothing averages.** Each output is one interpretation.
- **The fine scales may be the subject.** A tool that smooths them away fails.

## The goal (Doug, 2026-12-21)

*"What about this as our denoiser. Get neural activity for an image, and generate our noisy metamer from blank with lots of steps. Does this produce a sensible noisy image? And do nots of starts from different abounts of noise. Think of the blank as canonical noise. Train that denoiser. And then for a test trial, generate the blank noisy metamer and run it through the denoiser. Does this correct something in an epiphenomenal way? It may seem weird to run the noisy metamer through starting with blank, but the idea is that they are all noise, we chose a canonical one."*

*"The noisy metamer would be from blank, no smoothing. We can compare to ones with different amounts of noise in all its form - different contrasts too"*.

*"If we train our denoiser, maybe we can just make a ton of noisy metamers, try to get the canoncial one, and it will look like something interesting. We can even use more images, simulate neural activity through the twin, and create more examples for our metamer. I'm not sure what building a noise to noise denoiser will be like. I would use that Guth architecture. But I like it. I would call it canonical denoising. Choose one noisy thing as the target, have a bunch of other versions of the noise, and see if it can accidentally learn the non-noise structure just because the network can't generate the noise precisely"*.

*"Do you see how I want the noise removal to be epiphenomenal. That the noise of the canonical is too hard to reconstruct so we might get something without it?"*

## The sprint's two parts, and the one after (Doug, 2026-12-21)

*"Let's do a sprint with the canonical denoiser and some sort of zoom enlarger inspired by the painter. And then we do probabilistic denoising next sprint"*.

1. **The canonical denoiser.** Below.
2. **A zoom enlarger inspired by the painter.** [The painter](32-sprint-32--impressionistic-holography.md#the-painting-he-loves) only ever saw 36 x 64, so on a larger picture it took a piece for a whole scene, and he loved that. The same act with the canonical denoiser in the painter's place. My first form, his to change: double the picture (each pixel to 2 x 2), slide the denoiser's window over it as the painter's was slid, repeat four times to 576 x 1024. The blocks of the doubling are the noise nobody tells it about. A second form brings the twin into every doubling: the twin reads each window, that activity's canonical is made, and the denoiser takes that.
3. **Next sprint: probabilistic denoising.** The pixel probability metamer and the amplitudes ([chapter 41](../photographing-consciousness/41-his-ideas-to-explore.md), entries 6 and 11).

## Each thing, named once

| Name | What it is |
|---|---|
| the activity | one trial's 1,074 answers, recorded; or the twin's answers to any picture, simulated |
| a noisy metamer | the regular recipe (Cobos et al. 2022) with its smoothing off and nothing else changed: plain steps down the error between the twin's answers and the activity |
| the canonical | the noisy metamer from blank grey |
| the others | the same activity's noisy metamers from starts of noise, in several forms and contrasts |
| the denoiser | Guth, Kadkhodaie & Simoncelli 2025's network. In: one of the others. Out: the canonical |
| epiphenomenal | nothing tells the network what noise is. Whatever of the canonical it cannot produce from its input is what goes missing |

## Precedent

- **Noise taught to noise.** Lehtinen et al. 2018, Noise2Noise (ICML, PMLR 80; the PDF opened 12-21). A network taught to turn one noisy version of a picture into another. Their words: "Clearly, every training example asks for the impossible: there is no way the network could succeed in transforming one instance of the noise to another." Their condition: the target, given the input, has the clean picture as its expectation.
- **The loss decides what comes out where it cannot predict.** Same paper: the squared error "is found at the arithmetic mean of the observations"; the absolute error "has its optimum at the median"; and their annealed "L0 loss" seeks "the mode of the distribution". [Figure 4](../../../src/analyses/the-remembered-impression/pages/precedents/4a-lehtinen-2018-figure-4.png): two noisy training pairs, then one test picture restored under each loss. The squared and absolute errors give a grey, washed picture; the mode-seeking loss gives nearly what clean targets give (28.43 against 28.86 dB).
- **A network takes up structure before noise.** Ulyanov, Vedaldi & Lempitsky 2018, Deep Image Prior (CVPR): "the parametrization offers high impedance to noise and low impedance to signal. Therefore for most applications, we restrict the number of iterations". [Figure 2](../../../src/analyses/the-remembered-impression/pages/precedents/4b-ulyanov-2018-figure-2.png): one network fitted to a picture, the picture plus noise, the picture scrambled, and noise. The picture is fitted within about a hundred steps; the noise only after thousands.
- **What the papers do not cover.** Noise2Noise says nothing of one fixed noisy target reused for many inputs. The nearest case in it: one fixed noisy pair a picture, 860 pictures, where a gap to clean targets remained.
- **Noise starts as draws.** Bruna & Mallat 2019; Mallat, Zhang & Rochette 2020: "a gradient descent… will reconstruct different signals for different Gaussian white noise initializations".
- **It is a microscopy technique.** Bepler, Kelley, Noble & Berger 2020, Topaz-Denoise (Nature Communications 11, 5208; opened 12-21): cryo-EM movie frames split into even and odd, each half summed into a micrograph, the network taught to turn one half into the other; "each movie frame is an independent sample of the same signal". Taught on thousands of micrographs from many microscopes, it is their "general" model. [Figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/4c-bepler-2020-figure-1.png): the scheme (a); a micrograph raw, low-passed and denoised (b); particles that are hard to see raw stand out, and the background between them goes flat.
- **When the pair differs in more than noise, it blurs.** Buchholz, Jordan, Pigino & Jug 2019, Cryo-CARE (ISBI; arXiv:1810.05420, opened 12-21). Taught on neighbouring tilt angles, two pictures that differ by a small shift of the structure as well as noise: "restored images that appear blurry". [Figure 1](../../../src/analyses/the-remembered-impression/pages/precedents/4d-buchholz-2019-figure-1.png): (c) is that blur; (d) and (e) are taught on true noise pairs. Our others differ from the canonical in more than the start's grain, so this is the case to watch.
- **Where ours differs.** In Noise2Noise the target's noise is drawn fresh every time, so it is impossible to predict. Our canonical is a fixed function of the activity: hard to predict, not impossible. A network that sees few trials many times can remember each canonical whole. Many trials, and more pictures through the twin, are what keep it from that. Both are in his words above.

## The first pictures (run 2026-12-21)

[noisy_metamers.py](../../../src/analyses/the-remembered-impression/noisy_metamers.py), on the box, 1.4 minutes for 100 pictures. Twin floor-no-map-three-knobs-lemur-new, seed 0. The lemur's eye (new to the twin, trial 2653) and the airplane (seen, trial 1149), both before DOI. Starts: blank; white, 1/f and binary noise at contrasts 0.25, 0.5, 1 and 2, two draws each. The forms and contrasts are my choice. Sheets and single pictures are in `src/analyses/the-remembered-impression/pages/noisy-metamers/`.

| From blank | Lemur, 1,000 steps | Lemur, 10,000 | Airplane, 1,000 | Airplane, 10,000 |
|---|---|---|---|---|
| Error left | 0.779 | 0.764 | 0.416 | 0.395 |
| Spread over the pixels | 1.04 | 2.29 | 1.38 | 2.78 |
| Pixels beyond the screen's black or white | 19% | 50% | 17% | 42% |

- **Every start reaches the same error:** 0.76 to 0.77 for the lemur and 0.39 to 0.40 for the airplane at 10,000 steps.
- **The same form comes from every start.** The lemur: a bright triangle, fine horizontal stripes under it, a dark mass around. The airplane: a large white field, a dark band crossed by fine light lines, arcs at the left.
- **The start's noise stays.** At contrast 0.25 and 0.5 it lies as grain over the form. At 2 it nearly covers it.
- **More steps do not settle it.** From 1,000 to 10,000 steps the error hardly moves, the spread doubles, and the picture fills with fine stripes and ripples.

## My guess, which he asked for

1. **The start's grain goes first, all of it.** It lies where the twin is blind and it is in no target.
2. **The form passes through.** It is the same from every start.
3. **The canonical's own fine stripes have two fates.** Where the larger form fixes them, the network can read them off its input and keeps them. Where they change from start to start, it cannot, and with the squared-error loss of a denoiser that place comes out smooth.
4. **On trials it learned from,** it may give back the canonical nearly whole, from memory. The epiphenomenal effect shows on a new trial, the lemur.
5. **What could make it more than a smoothing:** having seen thousands of this mouse's canonicals, it fills what it cannot read with what they usually hold there.

## What I took, so the work could start (each his to overrule)

- **Different steps are checked, both kinds.** His words, 12-21: *"On the denoiser, I guess keep out the lemur all trials? You have to check different steps. Not sure how. Get the stpint written and get started. What makes sense to you for the denoiser"*.
  - *How many steps make the metamer:* one descent, kept at 300, 1,000 (the recipe's count), 3,000 and 10,000 (his "lots of steps"). The steps have no memory, so going on from a kept stage is the same descent. A denoiser a stage.
  - *How long the network is taught:* the lemur's canonical through the network at 250, 500, 1,000, 2,500, 5,000 and 10,000 steps of teaching.
- **The lemur is out, all ten trials,** and the twin never saw it.
- **Four others a trial:** white noise at contrasts 0.25 and 1, 1/f noise at 0.5 and 2, each trial with its own pictures of noise. Begun with eight (both forms at all four contrasts); at eight the set needed two and a half hours of the card, so it was cut on 12-21, keeping the 1,176 trials already made. The other four can be added later from the same noise.
- **One network, one loss: the most probable value** (Noise2Noise's annealed L0). The squared error was taught too until his words that evening, *"I would prefer to use the blank as the canonical and not average"*, *"I want this to be like single interpretations. I see no analogue to averaging"*: its answer, where the network cannot tell, is the mean. Out with it: the painter's running mean of the weights, and the blend of overlapping windows. A whole picture goes through in one pass, two rows mirrored onto top and bottom (the network's three halvings need sides divisible by 8) and cut off after.
- **The network is not told how much noise a picture began from.** Guth's takes a noise level; every picture is given the same one. Told a level, a canonical at level 0 would pass through unchanged by the network's own scaling.
- **Taught as the painter was,** but never mirrored left to right: windows of 32 x 56, 10,000 steps of 128. A mirrored metamer is not one the twin said. Every 20th trial kept out and watched (never the airplane's). The lemur's ten trials are in no teaching.
- **Recorded trials only, for now.** More pictures through the twin come after the first look.

## Open, his to decide

- **Which picture is the canonical.** It depends on when the steps stop. One way with no number to choose: keep the picture between the screen's black and white, as the lab's MEI recipe does, and run until it stops changing. Not tried.
- **Which twin.** floor-no-map-three-knobs-lemur-new, so the lemur is new to the twin and to the denoiser.
- **How many others a trial,** in which forms and contrasts.
- **Whether the network is told the start's contrast.** Guth's takes a noise level.
- **The loss.** Squared error returns the mean where the network cannot predict; Noise2Noise's mode-seeking loss returns the most probable value. Guth's network is taught with squared error as published.
- **How long it is taught.** Deep Image Prior: a network fits structure first and noise later, so the length of teaching is itself a setting.
- **Recorded trials only, or more pictures through the twin.** Simulated activity is something the twin can always reach exactly; a recorded trial is not (error left 0.40 and 0.76 above).

## Steps

1. Make the set: [canonical_set.py](../../../src/analyses/the-remembered-impression/canonical_set.py). For every trial before DOI the twin learned from, a canonical and four others; the lemur's ten trials apart.
2. Teach the network and pass pictures through it: [canonical_denoiser.py](../../../src/analyses/the-remembered-impression/canonical_denoiser.py). The airplane's trial, the lemur's ten, eight kept out, eight learned from. Drawn by [canonical_denoiser_page.py](../../../src/analyses/the-remembered-impression/canonical_denoiser_page.py).
3. Look, and show him.
4. **The metamer process**, his system: *"the system we generate will take a train or test image as input (that is the input) generate the blank metamer behind the scenes, run through the canonical denoiser and ideally return something like a metamer of the input but with interesting features. It likely won't look real at all! Let's innovate. It is an interesting metamer generation process"*. [canonical_metamers.py](../../../src/analyses/the-remembered-impression/canonical_metamers.py): the twin's proof of the denoiser's output (the recipe's own error at the trial's moment, the canonical's error the mark), and OURS, rounds of the denoiser and steps back toward the activity (after plug-and-play priors, Venkatakrishnan, Bouman & Wohlberg 2013; regularization by denoising, Romano, Elad & Milanfar 2017; Kadkhodaie & Simoncelli 2021).
5. The zoom enlarger, the painter's act without a blend: [canonical_zoom.py](../../../src/analyses/the-remembered-impression/canonical_zoom.py), drawn by [canonical_zoom_page.py](../../../src/analyses/the-remembered-impression/canonical_zoom_page.py). Each pixel to 2 x 2, the whole picture through the denoiser once, four times. The twin in every doubling waits for his choice of a way without a blend.
6. Look, and show him.

**For later experiments, his:** *"The zoom might just be the way to add more training to the canoncial denoiser to get scales. Generate neural activity with the twin and then make more training images in the normal way, enlarging the test set. We can try this in subsequent experiments"*. My reading, his to correct: pieces of photographs at several zooms, their activity from the twin, each one's canonical and others made the normal way, and the denoiser taught on them too, so it learns what canonicals hold at finer scales.

## Where things stand

- **2026-12-21.** The sprint is open. The first pictures are made and shown. He gave the sprint its two parts and named the next one. The set and the denoiser are written; nothing is taught yet.
- **2026-12-21, evening.** The set is being made again at four others a trial, taken up from the 1,176 trials made at eight (`run-20261221-1759-canonical-set`). A run waits on the box for it and then teaches the denoisers for the 1,000- and 300-step stages (`run-20261221-1805-canonical-denoiser`).
- **A check, before the teaching (by hand, not a repo script).** The denoiser taught for 600 steps a loss on the 1,176 trials already made, its rate halved every 60 steps. Kept-out trials, rms from the canonical in screen units (0 black, 1 white): an other as it is 0.335; the canonical's own flat grey 0.329; an other under the best blur (sigma 1 pixel) 0.251; an other through the network 0.226 under either loss; the mean of a trial's four others 0.218. A canonical through the network moves 0.133 (squared error) and 0.107 (most-probable value) from itself. Kept-out and learned-from are equal (0.226, 0.225): nothing remembered yet. The others carry about twice the canonical's power at the finest waves (0.3 to 0.7 cycles a pixel) and 1.2 to 1.4 times at every coarser scale. In the pictures the start's grain goes at contrasts 0.25 and 0.5 and mostly at 1 and 2; the form passes; the canonical's own ripples at its left edge come out fainter; no seams where the windows meet. Sheets: `C:/Users/dougl/AppData/Local/Temp/claude/s/242830318907/scratchpad/check-pages/`.
- **The changed denoiser, checked again (300 steps, the same data):** runs clean, every value finite. An edge effect of the technique, not the twin's: the network smooths the outermost three rows more than the middle (row-to-row change out against in: 0.22 at the top row, 0.41 in the middle; the canonicals going in are already smoother at the edges, 0.24 against 0.345). Partly the mirrored rows, partly the network at any border.
- **Waiting on the box:** `run-20261221-1813-canonical-denoiser` teaches, as soon as the set is kept, the 1,000-step stage and then the 300-step stage. The run of 18:05 was stopped before it taught, for these changes.
- **A side line, 2026-12-21 (Doug):** does DOI do less, or something predictable, on patterned or blank pictures - the analysis [doi-conditional-effects](../../../src/analyses/doi-conditional-effects/.cover.md): the 33977 training images ranked and checked; metamers at DOI 0 and 1 next, at his go.
