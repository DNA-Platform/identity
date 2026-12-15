# Halfway: the metric proved, and whether the lens needs intermediaries

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug's, 2026-12-15: *"I personally am not willing to do this until we test that our metric works. Meaning, we have to
generate images half way and prove to ourselves that we have generated something halfway between metamer and image. So
I will ask you to work on that anyways. We need to solve that problem first. We won't have enough data to make a really
really amazing system. We need to make sure halfway looks right"*; and his order, *"I'm happy doing the test where we do
nothing, see what we get. Then just train metamer to image. And then add intermediaries - except that we need to make
more metamers which are probably more expensive than deformation intermediaries. But you have to prove our metric and I
don't know how other than to prove that it truly does measure the space of metamer to image"*. On the first pictures,
2026-12-16: *"Halfway proved is right! ... Every image can always be viewed in a contrast normalized way optimal for
viewing - and that can inform how we do the calculation. That was amazing, and if it's that easy, maybe we don't need
to provide those examples? But I'd like to research this thoroughly"*. The lens is [chapter 26](26-the-corrector.md)'s;
its engineering [chapter 29](29-fine-tuning-the-lens.md).

## Where it stands

- **The metric, as a ruler: proved** on 70 single-trial metamers (below). As a judge of whether a halfway picture looks
  right: **not yet**, and no distance can be (below); the core's own probability is the published test, to run.
- **Whether the lens needs intermediaries: researched** (below). No paper needed them; the best small-data design walks
  a path from the metamer with noise, and his morph would be an untried path for it.

## The metric, proved as a ruler

`src/analyses/metamer-correction/halfway.py`, on this machine's CPU in 3 minutes: floor-no-map's single-trial metamers
before DOI of the seven test images (70, read at DOI 0, instantaneous's run-20261210-0004), in the window the twin's
cells read, against the scan's photos. Four checks, each with a known answer:

| check | the known answer | read (as z-scored / as seen) |
|---|---|---|
| a picture carried onto itself | 0 | 0 for every measure |
| own photo first among the 100 test photos (chance 1%) | well above chance | how far 47% / 51%; what it leaves 60% / 61%; plain difference 70% / 69%; 1 − SSIM 69% / 70% |
| how far on a known warp, read over true | 1 | zoom and turn 0.86 / 0.85; 2 px ripple 0.66 / 0.67 |
| where a picture made at ¼, ½, ¾ is placed (median) | ¼, ½, ¾ | every measure, every way of making it, within 0.22-0.30, 0.47-0.53, 0.65-0.80 |

On every test image's 992 single trials (`--all --seen`, 14 minutes): own photo first of 100 for 49% (how far), 40%
(what it leaves), 62% (plain difference), 62% (1 − SSIM), chance 1%; the halfway places hold (medians 0.20-0.30,
0.46-0.52, 0.65-0.81).

The halfway pictures are made three ways: a morph (Beier & Neely 1992's warp and dissolve on dense flow, exact at both
ends) with the metric's own TV-L1 flow, the same with Lucas-Kanade's flow, which the metric did not make, and the
straight blend. The metric places the Lucas-Kanade morph as well as its own: it reads a place it did not build. "As
seen" is his idea carried into the calculation: each picture's 1st-99th percentile stretch, clipped, before it is
measured or built between; it changes nothing but how far's pairing (+4 points), so it is a free default. How far reads
fine warps low: TV-L1 at its defaults smooths them; calibrated against the known warps before it is leaned on.

By eye (`pages/halfway-for-the-eye.png`, each picture at its own contrast, his redraw): the morphs read as
transitions (the ridge settles, the lemur's eye arrives, the edge is clean at ¾, the stripes form); the blend reads as
the metamer's strokes lying over the photo.

## What a distance cannot tell

Every measure places the blend, a double exposure, as well as the morphs, and the blend sits on the straight path where
the morphs bend off it (1.1 to 1.4). So the measures read where along the way a picture is, never whether it is a
picture. The published record agrees:

- **Smoothness scores favour the dissolve.** DiffMorpher's Table 1 (Zhang et al. 2024): warp and blend beats their
  diffusion morph on perceptual path length (14.27 against 21.10) and uniformity (3.67 against 21.42), *"due to the
  smooth and linear nature of the warping and blending operation which is prone to ghosting artifacts"*; only FID went
  the other way (67.57 against 54.69). Path length (Karras et al. 2019) measures smoothness, not quality. Liao et al.
  2014 judge ghosting by eye: *"if this image has no visible ghosting near corresponding object boundaries"*.
- **The core's probability is the published double-exposure test.** Guth, Kadkhodaie & Simoncelli 2025, Appendix D.3,
  blend two images and compare the log probability with the straight line between the ends': for medium- and
  high-probability images *"a sharp decrease in probability even for α close to 0 or 1: the superposition of two
  natural images is not a natural image"*. Their caveat: for low-probability dense textures a blend rises slightly,
  *"another densely textured image but with slightly lower contrast"*, and *"Higher-contrast images have lower
  probability"*. Likelihood's known bias toward simple images (Nalisnick et al. 2019; Serrà et al. 2020) is theirs too.
- **So the test** (mine, on theirs): each halfway picture's log probability against the line between its metamer's and
  its photo's, the three ways at matched contrast (his normalization again), and where the metamers fall in the
  model's range first, since a low-probability metamer is the caveat's case. His eye decides beside it.

## Does the lens need intermediaries? What the literature shows

Read 2026-12-16 (sources below; what was read only as an abstract is marked).

1. **Endpoint pairs suffice; no paper needed intermediate pictures.** Palette (Saharia et al. 2022) feeds the input by
   concatenation (colorization FID: pix2pix 24.41, regression 17.89, Palette 15.78); *"L2 leads to a higher degree of
   diversity in model samples"*. ControlNet (Zhang et al. 2023): *"robust with small (<50k) and large (>1m) datasets"*,
   *"does not collapse with limited 1k images"*.
2. **Misaligned pairs need registration.** pix2pix *"requires paired and well pixel-wise aligned images"*; RegGAN
   (Kong et al. 2021) treats misaligned targets *"as noisy labels"* and adds a registration network, and does better.
   An alignment-aware bridge (Okabayashi et al. 2026, abstract only) *"consistently improves translation fidelity"*. A
   metamer's strokes are displaced from its photo's: this is where deformation has a published home inside a lens.
3. **Bridges from the degraded picture train on intermediaries already, as dissolves with noise, and do best on small
   data.** I²SB (Liu et al. 2023) *"clearly surpasses standard CSGMs such as Palette and ADM on six out of nine tasks"*
   (FID). DDBM (Zhou et al. 2023), Edges→Handbags and DIODE FID: pix2pix 74.8 / 82.4, rectified flow 25.3 / 77.2, I²SB
   7.43 / 9.34, DDBM 1.83 / 4.43. Head to head by number of pairs (Zhu et al. 2025, CelebA-HQ inpainting, FID):

   | pairs | 500 | 1,000 | 5,000 | 27,000 |
   |---|---|---|---|---|
   | deterministic flow | 45.8 | 37.2 | 17.9 | 17.8 |
   | diffusion bridge | 11.3 | 9.4 | 8.6 | 7.7 |

   *"the degradation of FM is markedly steeper, while DB remains stable"* (one dataset; no conditional-diffusion
   baseline). The augmented bridge (De Bortoli et al. 2023) also gives the model the starting picture, since plain
   bridge matching does *"not necessarily preserve the coupling"*.
4. **Every path without noise fails.** DDBM: deterministic sampling *"can result in "averaged" or blurry outputs"*;
   InDI (Delbracio & Milanfar 2023): without noise *"leads to a blurry reconstruction"*; I²SB's noise-free variant is
   *"biased against those with large uncertainties"*; Cold Diffusion (Bansal et al. 2023): deterministic blur gives
   *"high fidelity but low diversity"*, and noise of 0.002 cut FID from 97.0 to 49.5; inverse heat dissipation
   (Rissanen et al. 2023): with no noise *"the model fails even on MNIST"*. Bridges still draw alike across runs
   (Zhang, Cheng & Ver Steeg 2024); noise on the source raised diversity at some cost in FID.
5. **A warp as the corruption is untried.** Cold Diffusion's "animorphosis" is a dissolve; no image-generation paper
   found uses optical flow or deformation as the path (DRDM, 2024, diffuses medical deformation fields).
6. **Morphs added as extra examples: unstudied for this.** The nearest, CutBlur (Yoo et al. 2020), pastes within a
   pair for small gains, while mixup *"mingles the context of two different images"*. EDM (Karras et al. 2022) gives
   augmentations to the model *"as a conditioning input"* and sets them to zero when sampling, so they stay out of the
   outputs.
7. **A diffusion model goes halfway between two pictures on its own only when tuned to the pair.** DiffMorpher trains a
   LoRA per image and fails *"where the correspondence between two input images is not clear enough"*; IMPUS likewise;
   plain interpolation in Stable Diffusion *"exhibits significant visual fluctuations"* (Smooth Diffusion).

## What it means for us (mine, to his yes)

- **I think endpoint pairs are enough to start, and his order stands**: nothing (SDEdit, step 0), then metamer to
  photo, then intermediaries. No one needed intermediaries; the record says so plainly.
- **His intermediaries return as the path, not as extra examples.** The design the small-data evidence favours is a
  stochastic bridge: start at the metamer with noise added, walk to the photo, the metamer also given as a condition.
  A bridge is trained on pictures along its path. The published path is the dissolve; his morph (warp, then dissolve,
  exact at both ends) is an untried path. So the third step is a head-to-head: the same pairs, the same noise, the
  dissolve path against his morph path. If his morphs go in as extra examples instead, each carries its fraction as a
  condition, EDM's way, set to 0 when the lens draws.
- **My answer of 2026-12-15 ("no, not in training", [chapter 29](29-fine-tuning-the-lens.md)) is revised.** Of its
  four reasons, two are answered: a path gives one answer only without noise, and every bridge keeps noise; a warp
  cannot finish, but the morph's dissolve ends exactly at the photo. The circle (a lens taught on TV-L1 graded by
  TV-L1) is broken by building the path with Lucas-Kanade's flow, or by grading with SSIM, the probability and his
  eye. That a lens trained to correct may correct DOI's own distortion is any lens's premise, not this path's: the
  planted patterns measure it for every variant.
- **Deformation's second home is registration inside the lens** (RegGAN, the alignment-aware bridge): a variant if the
  metamers' displacement proves large.
- **"Looks right" is judged by the core's probability (Guth's D.3 form) and his eye, never by path length or LPIPS**,
  which favour the double exposure.

## His correction: a specialist, not a translator (2026-12-16)

Doug: *"why do you think our use case is covered in papers? We want to image hallucination distortions. Therefore we
need a very very very precise understanding of inverting a DOI- metamer. I think we'll end up training our own network.
Not just any image. We won't get what we want if the thing overgeneralizes to all cartoons ... The better this works for
only metamers for only one twin but works really really really well for those generally, the beter"*. He is right, and
the section above answers a translator's question. The lens is a detector: exact on this twin's DOI− metamers, and bad
on purpose at everything else, so that what it cannot invert after DOI stands out. Its literature is anomaly detection
by reconstruction (trained on the normal only; the anomaly is what does not come back: AnoGAN, Schlegl et al. 2017;
AnoDDPM, Wyatt et al. 2022; to read), whose known failure is his worry (MemAE, Gong et al. 2019: an autoencoder
*"sometimes generalizes so well that it can also reconstruct anomalies well"*, quoted from memory, to read). So:

- **Generalise over photos, never over kinds of picture**: trained on this twin's DOI− metamers alone (its seeds and
  folds the same twin); no other twin, no other cartoons, no synthetic noise, no blur on the condition.
- **Our own network**, as he expects; the pretrained core with SDEdit the most general baseline, fine-tuning it
  narrower, ours from scratch the specialist.
- **Precision and specificity scored together**: held-out DOI− metamers come back exactly; what is not this twin's
  DOI− metamer does not become a photo (metamers of scrambled activity, another twin's metamers, a sketch of the photo;
  planted patterns survive). A lens that corrects those would correct DOI too.
- **His intermediaries meet the same test**: morphs are not metamers, so they go in only if precision rises and
  specificity holds.

## Memorising the photos, his point (2026-12-16)

Doug, on my calling memorisation the risk: *"Don't we want it to memorize photos a little? Like. that's how the human
brain works. We totally memorize the things we see. But it's probably hard to memorize something and a visual warping
of it. You probably end up with strange artifacts due to seams in the memorization algorithm showing. Don't you want
your tumor detector to memorize what the prostate looks like so that when it inverts one with the tumor you are sure to
get an artifact in an othersise crisp picture?"* He is right, and it is the anomaly literature's own design: MemAE's
title is *Memorizing Normality to Detect Anomaly* (Gong et al. 2019): a memory of normal patterns, so the normal comes
back crisp and the anomaly cannot be built from it. What follows (mine, to his yes):

- **The DOI lens trains on every photo**, before DOI, and is shown the same photos after DOI: memory is the reference,
  and a DOI distortion has to show as an artifact in an otherwise crisp picture, or as the difference from what the
  same lens draws from the photo's metamer before DOI. Every one of the 4,938 photos in both recordings is in the test.
- **Held-out photos become the control, not the design**: a lens that never saw the photo, beside the one that
  memorised it, shows what memory adds.
- **"A little" may come by itself**: a diffusion model trained on about a thousand photos copies them and on about
  10⁵ generalises (Kadkhodaie et al. 2024), so ours, on about 5,000, sits near that crossing; the learning curve shows
  where.
- **What memory might do instead, as a test**: it could snap a slightly distorted metamer back to the photo it
  remembers and erase the distortion; or, as he expects, fail at the seam. Which, and above what size, is read by
  planting known warps of growing size into before-DOI metamers: the smallest that shows is the lens's sensitivity.

## Within anomaly detection: the goal, and why the intermediates go in (2026-12-16)

Doug: *"You say no, but I need you to say no within an understanding of anomaly detection. Yes, we are making an
anomaly detector that can restore the unanomalous thing almost perfectly"*; and before it, *"I want to control the
gradient lines for intermediaries I think"*. **The goal, his:** an anomaly detector that restores the normal thing,
this twin's DOI− metamer's photo, almost perfectly.

How reconstruction detectors work (AnoGAN, Schlegl et al. 2017; MemAE, Gong et al. 2019; AnoDDPM, Wyatt et al. 2022;
to read): trained on the normal alone; at test the input is restored to its normal version; the anomaly is what the
restoration had to change. Two ways to fail: the restorer passes the anomaly through (MemAE's over-general
autoencoder), and the residual is empty; or the normal is restored loosely, and the anomaly drowns in normal error.
Hence *almost perfectly*: the tighter the normal, the smaller the anomaly that shows.

Within that, my "no" of 2026-12-15 (a lens taught to undo warps would undo DOI's) was wrong: undoing the anomaly is the
restorer's job, and what is read is the work it did, not only where it ends. We have two things a detector usually
lacks: the normal answer itself (the photo shown) and the normal route (paired DOI− metamers and photos). Diffusion
detectors (AnoDDPM) have only noise up and back down, so their residual exists only at the end. With his gradient
lines the normal route is drawn: the network learns how each pixel of a DOI− metamer moves and changes to become its
photo. Then (mine, to his yes):

- the normal's work: the flow carrying the photo's metamer before DOI to the photo;
- the anomaly's work: the flow carrying its metamer after DOI (the same DOI− reading) to the photo;
- the anomaly map: their difference, pixel by pixel. With the morph as the route it is a deformation and a change of
  appearance in the photo's own frame, how far DOI moved things and what it added: the two things the metric proved
  above reads.

So the intermediate states go in: they define normal motion, and the anomaly is abnormal motion; conditional diffusion
has no route to depart from. The three readouts: the restoration against the photo (his artifact in an otherwise crisp
picture); the work against the normal's; how improbable the after-DOI metamer is under the normal flow. The failure to
design against: DOI's change falling inside normal variety, treated like the strokes the lens learns to ignore;
planted distortions of growing size measure where that ends.

## The technology, decided (2026-12-16)

Doug, showing five photos, three rows of DOI− metamers and a last row of DOI+ activity read by the DOI− twin: *"'The
normal is restored loosely, so the anomaly drowns in normal error.' - this is our situation now ... I finally got it to
a point where it is starting to separate, and you can tell ... We are trying to increase that resolution, and we need to
prove that it works very very very well on the examples we have. Ultimately the coupled system takes neural activity
and generates an image, and this is just a part of the metamer microscope ... there is going to have to be a very
precise sort of frequency domain, wavelet shared, corrections that works specifically for this twin. It needs to be
really good. At the edje of memorization ability. But if it doesn't generalize, it won't have those basis shapes that it
uses to correct the little details. It needs to be great"*; *"David told me that a diffusion model would be best. Why
are we not deciding on a piece of technology. Are their multiple ImageNet twins? David directed me to diffusion
technology"*.

**Decided: a diffusion model, Guth, Kadkhodaie & Simoncelli's grey ImageNet64 model, the one David pointed to,
fine-tuned by us.** Why this one, on his own terms:

- **His basis shapes are what a generalising diffusion denoiser learns.** Kadkhodaie, Guth, Simoncelli & Mallat 2024
  (ICLR, "Generalization in diffusion models arises from geometry-adaptive harmonic representations"): a denoiser that
  generalises uses oscillating, wavelet-like bases that bend along the image's contours; one that memorises does not
  (it copies its training photos). His "wavelet shared" corrections and his worry that without generalising *"it won't
  have those basis shapes"* are their result.
- **Diffusion corrects by frequency**: high noise sets the coarse shapes, low noise the fine detail, so the correction
  is made scale by scale, as he describes.
- **Fine-tuned, not from scratch**: the bases come from its 1.28 million photos; our pairs then push it toward this
  twin's metamers and our ~5,000 photos, to the edge of memorising them, keeping the bases. From scratch on 5,000
  photos it could memorise without them.
- **It fits the frame**: grey, small (35 MB), ImageNet (our photos' source), an energy that gives probability, its code
  read and its weights loaded here.
- **Other ImageNet diffusion models exist** and fit worse: EDM and EDM2 (Karras et al. 2022, 2024; colour,
  class-conditioned, 64 × 64 and up), ADM (Dhariwal & Nichol 2021; colour, 64 to 512), Stable Diffusion (colour, text,
  512, trained on billions: the general cartoon-to-photo machine we do not want).

**How the metamer goes in: a diffusion bridge**, the diffusion family for paired pictures (I²SB, an image-to-image
Schrödinger bridge; DDBM, denoising diffusion bridge models): start at the metamer, end at the photo, noise along the
way, the metamer also given as a condition. The path is ours to draw (his gradient lines): the published dissolve first,
his morph next. One technology, diffusion; the bridge is how our pairs are used in it.

**What proves it on the examples we have: the normal tightens.** In his picture the DOI− rows differ among themselves
almost as much as the DOI+ row differs from them. The lens has to bring every DOI− metamer of a photo (every trial,
every seed) to the photo and to each other far more closely than the raw metamers are, by the ruler proved above;
then the DOI+ restorations' departure from them is the signal.

**What Guth's model was made for** (Doug: *"does this do wha twe need it to? Obviously great authors, but what was this
made for?"*). To measure the probability of a natural image: an energy whose gradient is a denoiser at every noise
level and whose change with the noise level is matched too (dual score matching), so log p(x) can be normalised and
computed, and then used to ask what makes images probable. Not made to restore anything, to take a second picture in,
or to follow a path; its denoiser comes from the energy's gradient, about four times a plain denoiser's cost a step.
What it gives us: a grey ImageNet prior at our size with a generalising denoiser's bases, a probability (its limits
measured above), and the do-nothing test. What was made for our job: diffusion bridges, made to restore a picture
from its degraded pair (I²SB, DDBM), and diffusion anomaly detectors, made to restore the healthy picture so the lesion
shows (AnoDDPM). So the design is theirs and Guth's model is the starting weights; a from-scratch arm in the same code
is the control that says whether the bases came from ImageNet or from our pairs.

## His anomaly detector, up front (2026-12-16)

Doug: *"We should develop, up front, an anomaly detector (for hallucinations) and prove that our interpolation serves to
make them go down uniformly. That is important. Not sure how to do this"*. A plan (mine, to his yes):

1. **Known anomalies, planted**: the anomaly literature's way to test a detector before real anomalies exist (CutPaste,
   Li et al. 2021; DRAEM, Zavrtanik et al. 2021; to read): into each photo, hallucination-like changes of known place
   and size: a local warp, a phantom shape from another photo, a local change of contrast.
2. **The detector, with the photo as reference**: per-pixel maps from the ruler proved above, how far each pixel had
   to move and what is left after the move. Scored by how well its map finds the planted masks (pixel AUROC, the
   standard localisation score) and whether it grows with the anomaly's size.
3. **The interpolation brings anomalies down uniformly**: along the path from metamer to photo, and from a planted
   photo to its photo, the anomaly map shrinks as (1 − α) at every place in the picture (the window in tiles, each
   tile's share left equal at every α), not first here and then there. His morph against the dissolve; built with
   Lucas-Kanade's flow and read with TV-L1, so the reading is not its own construction.
4. Then the same detector reads DOI+.

## One image at a time: the lemur, and recursive metamers (2026-12-16)

Doug: *"Do we maybe just want to fine tune one image at a time?? What about that? Just do the lemur. Let's get this
thing to restore every one of a 100,000 lemur training dataset photo perfectly, and then run the DOI ones. Rather than
inventing intermediaries, what if we did recursive metamers, starting some on noise, some on the actual image, and then
starting others on the results of those, hybridizing them into a space..."*; on the planted anomalies, *"It's a good
idea but we see we have the anomalies already right? So maybe, if we focus on one image, we can really see that we can
invert all the training images. Prove that it works on the test set, and then we do that DOI+ ones"*; on Guth's model,
*"Why did you want Guth? Can it be adapted? The pro for that one is that it is neuroscience... I'm open to ideas"*; and
*"I would love the anomaly detector. Is there an ImageNet based anomaly one?"*

What it means (mine, to his yes):

- **One photo, the lemur (22220)**: the cleanest proof of precision. The held-out set becomes whole activity patterns,
  not photos: the lemur's ten single trials before DOI, eight to train and two held out (all their seeds and starts
  with them), since after DOI the lens meets new activity of the same photo.
- **The output is always the lemur**: a one-photo lens can only ever draw the lemur, so after DOI the anomaly shows as a
  seam in it (his prediction) or in the work it did (the flow's difference), never as a different picture. A clean
  lemur after DOI then means either no anomaly or a lens that hid it; one known answer tells which: a distortion of
  known place and size put into a held-out DOI− lemur metamer, which must show.
- **Recursive metamers are real intermediaries**: generation 0 from noise and from the photo; later generations started
  from earlier metamers and from hybrids of them; every one is a metamer of a real trial (the twin gives the trial's
  activity), not a built picture. Ordered by the proved ruler from far to near the photo, they are gradient lines made
  of real metamers. Needs the per-row starts in one batch (chapter 29's wrapper). 100,000 lemur metamers is about 2 to
  10 hours on the box (0.07 to 0.35 s each).
- **Why Guth**: David's pointer; grey ImageNet at our size; Simoncelli's lab, where vision science's metamers come from
  (Freeman & Simoncelli 2011) and where a denoiser became a prior (Kadkhodaie & Simoncelli 2021); a probability. It can
  be adapted: it already loads here, it is convolutional (40 × 64), the metamer goes in as a channel started at zero,
  and its fourfold cost is nothing at one photo.

**Anomaly detectors, the closest matches** (read 2026-12-16, abstract, method and results; venues as given):

- **No ImageNet diffusion detector gives a pixel map.** The one ImageNet-diffusion precedent, DiffGuard (Gao et al.
  2023), re-synthesises under a classifier's label and scores whole images for semantic mismatch.
- **PaDiM** (Defard et al. 2020): a Gaussian at each position of the normal images' features (ImageNet backbones), the
  map the Mahalanobis distance; it assumes aligned images (shifted and rotated MVTec cost it 5.3 points of AUROC) and
  memory independent of the number of normals. Ours are aligned in the photo's frame and can number 100,000, so its
  weaknesses do not apply: a per-position Gaussian of the normal lemur metamers is "beyond normal variability" itself.
- **PatchCore** (Roth et al. 2022): a memory of every normal patch feature (ImageNet WideResNet50, blocks 2-3, a coreset
  of 1-25%), each test patch's distance to its nearest; with one normal image 83.4 image and 92.0 pixel AUROC on MVTec,
  with 50, 97.5 and 97.8. At 36 × 64 its feature map is about 5 × 8: too coarse for us.
- **The restore-and-compare template**: AnoDDPM (Wyatt et al. 2022: healthy MRI only, noised to step 250 and back,
  *"A full-length Markov chain diffusion is not required"*, the squared error the map); DDAD (Mousakhan et al. 2023:
  the denoising steered toward the input, MVTec image AUROC 99.8%); DDPM-OOD (Graham et al. 2023: reconstructions from
  many noise levels, each *"convert[ed] ... into a Z-score using the measurements from a validation set"*).
- RegAD and WinCLIP solve scarcity and misalignment, which we do not have.

So (mine): the detector is PaDiM's per-position Gaussian built on the lemur's normal metamers, no ImageNet needed; the
restorer follows AnoDDPM and DDAD, steered toward the known photo; DOI+ residuals z-scored against DOI− ones, as
DDPM-OOD does.

## The lemur plan, his (2026-12-16)

Doug: *"there are only 10 lemur trials right? ... you can probably hold out one. You have 10. Add 4 zeros to get 100K
photos, train with 90K, save the 10K from one of the trials. We want the network to work flawlessly not just on test
but on trained too. And then we generate lots of DOI images, maybe randomly sampled from the training. And we want to
see that we get a robust anamoly as a function of neural activity"*; *"We can use the 3-knob floor removed twin that we
juts added, We should have one twin trained across both DOI- and DOI+ with DOI as a knob. And then we generate
metamers for DOI+ with DOI set to no, to simulate the representation of DOI- - I think this is more fair"*; *"the real
test is on the metamers that were generated starting from noise right? Those are going to be the only ones we care
about. The rest were training tools"*; *"How do we adapt the Guth network into an anomaly detector. Do we think we can
do that with our fine tuning?"*

- **The twin**: floor-no-map-three-knobs (1,074 matched cells, DOI 0/1, gain, floor and entropy; validation 0.446; The
  Twins: *"goes into the corrector"*), every metamer read at DOI 0, the after-DOI activity as the brain's before-DOI
  representation would read it; each trial at its own knobs.
- **The data**: the lemur's 10 trials before DOI × 10,000 metamers = 100,000 (twin seeds × starts: noise, the photo,
  earlier metamers and hybrids of them). Train on nine trials, 90,000; hold out one, 10,000: the last before DOI (mine:
  nearest in time to the DOI+ trials, so the fairest null). Flawless on both.
- **The test that counts**: the held-out trial's noise-start metamers; every other start is a training tool.
- **After DOI**: the lemur's trials after DOI, many noise-start metamers each, made as the training's were.
- **A robust anomaly as a function of activity**: for one trial the anomaly maps agree across noise starts and seeds;
  between trials they differ as the activity does. Its number: the share of the maps' variance that belongs to the
  trial, not the start or seed (the intraclass correlation, Shrout & Fleiss 1979). The held-out DOI− trial is the null:
  its anomaly within normal variety.

**Guth's network as the anomaly detector** (mine, to his yes). It is an energy model, and both halves of an energy
model are detectors:

- **Its energy is a density**: fine-tuned on the 90,000 normal lemur metamers with its own objective (dual score
  matching, the data changed and nothing else), its energy becomes −log p of a normal lemur metamer. A DOI+ metamer's
  energy, z-scored against the held-out trial's (DDPM-OOD's calibration), says how anomalous.
- **Its gradient is the map**: ∇U at each pixel is the direction back toward the normal, the denoiser's step `y − t∇U`.
  On a DOI+ metamer, against the same on DOI− ones, it says where and which way: his gradient lines, as the model's
  own field.
- **Its denoiser is the restorer**: fine-tuned again with the metamer as an input (the bridge), it restores the lemur,
  and the residual is AnoDDPM's map.

So the first adaptation is the one closest to what it was made for: a density, now of one photo's normal metamers.
Likelihood's bias toward simple pictures (Nalisnick 2019; its own Appendix A.3) is held off by comparing only lemur
metamers with lemur metamers, at one contrast, z-scored against the held-out trial. The per-position Gaussian of the
normal metamers (PaDiM's form) is the control with no network at all.

## Next

1. The core's probability on the halfway pictures: DualScoreMatching's code and grey checkpoint, full frames padded to
   40 × 64, the three ways at matched contrast, the metamers' place in the model's range first.
2. How far calibrated against the known warps (TV-L1's settings).
3. `halfway.py --all`: every test image's 992 single trials (about 30 minutes here).
4. Then step 0, SDEdit, measured by what this chapter proves.

## Sources

Read for this chapter (abstract plus the sections quoted, unless marked):
- Albergo, Goldstein, Boffi, Ranganath & Vanden-Eijnden 2023, stochastic interpolants with data-dependent couplings, https://arxiv.org/abs/2310.03725
- Bansal et al. 2023, Cold Diffusion, https://arxiv.org/abs/2208.09392
- Beier & Neely 1992, feature-based image metamorphosis (secondary sources only)
- De Bortoli et al. 2023, augmented bridge matching, https://arxiv.org/abs/2311.06978
- Delbracio & Milanfar 2023, InDI, https://arxiv.org/abs/2303.11435
- François, Gori & Glaunès 2021, metamorphic registration (Demeter, Linux and macOS only), https://arxiv.org/abs/2106.08817
- Guth, Kadkhodaie & Simoncelli 2025, normalized image densities via dual score matching, https://arxiv.org/abs/2506.05310 (Appendix D.3, A.3-A.4)
- Hoogeboom & Salimans 2023, blurring diffusion, https://arxiv.org/abs/2209.05557
- Karras et al. 2019, StyleGAN (perceptual path length), https://arxiv.org/abs/1812.04948
- Karras et al. 2022, EDM (augmentation as conditioning), https://arxiv.org/abs/2206.00364
- Kong et al. 2021, RegGAN, https://arxiv.org/abs/2110.06465
- Liao et al. 2014, image morphing on a halfway domain, https://hhoppe.com/proj/morph/
- Liu et al. 2023, I²SB, https://arxiv.org/abs/2302.05872
- Nalisnick et al. 2019, https://arxiv.org/abs/1810.09136; Serrà et al. 2020, https://arxiv.org/abs/1909.11480
- Okabayashi et al. 2026, alignment-aware bridge (abstract only), https://arxiv.org/abs/2607.16294
- Rissanen et al. 2023, inverse heat dissipation, https://arxiv.org/abs/2206.13397
- Saharia et al. 2022, Palette, https://arxiv.org/abs/2111.05826
- Yang et al. 2024, IMPUS, https://arxiv.org/abs/2311.06792; Zhang et al. 2024, DiffMorpher, https://arxiv.org/abs/2312.07409; Guo et al. 2024, Smooth Diffusion, https://arxiv.org/abs/2312.04410
- Yoo et al. 2020, CutBlur, https://arxiv.org/abs/2004.00448
- Zhang, Rao & Agrawala 2023, ControlNet, https://arxiv.org/abs/2302.05543
- Zhang, Cheng & Ver Steeg 2024, bridge diversity, https://arxiv.org/abs/2410.21553
- Zhou et al. 2023, DDBM, https://arxiv.org/abs/2309.16948
- Zhu et al. 2025, flow matching against diffusion bridges by data size, https://arxiv.org/abs/2509.24531
