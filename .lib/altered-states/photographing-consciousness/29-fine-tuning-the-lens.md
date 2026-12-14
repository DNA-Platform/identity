# Fine-tuning the lens: the engineering

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug's, 2026-12-14: *"What are the engineering tricks tha twill make fien tuning work on this model. Research and
document. It is important"*; *"We need to get it right"*; and before it, *"We want to use what is right based on the
architecture. I assume there are so many engineering tricks and the right way to do things. We have to adapt to the
model"*. The lens is [chapter 26](26-the-corrector.md)'s network, built in
[metamer-correction](../../../src/analyses/metamer-correction/.cover.md).

## Where it stands

**Status:** researched, not built (2026-12-14). The model's code is read; its paper through its web page; the
published fine-tuning practice from the papers (section *What the literature does*). Zilberstein et al. 2026, the same
group's energy models for inverse problems, read: it gives a way in with the metamer as the noisy image itself.
Nothing has run.

## The model, as its code builds it

Read in the repository's code, [FlorentinGuth/DualScoreMatching](https://github.com/FlorentinGuth/DualScoreMatching)
at commit `c84182f` (2025-06-05), and in the paper (Guth, Kadkhodaie & Simoncelli 2025, arXiv 2506.05310, v3, read
through its HTML). The grey model is `models/finalclean_imagenet64_grayscale_lr0.0005_1Msteps10decays` (35 MB, with its
`args.json` and training log).

- **What it is.** An energy model: `U(y, t) = ½ ⟨y, f(y, t)⟩`, f a UNet (`networks/model.py`, `Reparameterization`
  with `conversion="inner_product"`, no input or output scaling). The denoiser and the score are the energy's
  gradient, taken by autograd: `denoised = y − t ∇_y U` (`EnergyModel.forward`). Training therefore backpropagates
  through a gradient; the paper puts the cost at about four times a plain score network.
- **The UNet** (`networks/unet.py`, `args.json`): three scales plus a middle block, three layers a block, 64 channels
  at the top doubling each scale, 3 × 3 convolutions with **no bias**, a normalization, GELU. Down- and upsampling are
  2 × 2 convolutions of stride 2, three times, so **height and width must divide by 8**: our 36 × 64 does not (36 / 8 =
  4.5). No layer fixes the size otherwise.
- **The normalization** (`networks/normalization.py`, `homogeneous=True`, `use_statistics="input"`, `group_size=1`):
  each image's channels are centred and scaled by their own spatial statistics, the global scale preserved, a learned
  gain per channel, no bias. So the network is close to homogeneous: it scales with its input.
- **Its only conditioning is the noise level** (`networks/conditioning.py`): the noise variance t goes through 64
  Fourier features and a small network to a 256-number embedding, which multiplies each channel after each
  normalization, `x · (1 + ⟨w, e(t)⟩)`. A gain per channel, the same at every pixel. **There is no spatial input
  besides the noisy image**: a metamer needs a new path in.
- **The data** (`data.py`): ImageNet64, the downsampled ImageNet of Chrabaszcz et al. 2017 (`train_data_batch_1` to
  `10`, `val_data`), made grey by torchvision's `Grayscale` (the ITU-R 601-2 luma weights), no crop, a random
  horizontal flip, pixels in [0, 1].
- **The noise levels** (`args.json`, `noise.py`): t, the noise variance, drawn log-uniformly in PSNR from 90 dB to
  −30 dB, that is t from 10⁻⁹ to 10³ for pixels in [0, 1].
- **The loss** (`main.py`, `compute_metrics`): the denoising error weighted by 1/t, plus the noise-score error (how the
  energy changes with t) at weight 1. Both are needed for the energy to be a log probability; the denoiser alone needs
  only the first.
- **The training** (`main.py`, `run_exps.py`): Adam at its defaults, learning rate 0.0005 halved every 100,000 steps,
  batch 128, one million steps; no weight averaging (EMA), no gradient clipping, no mixed precision. The paper: about
  120 hours on one A100 for the energy model (its appendix also says 55 days on an H100; the two disagree).
- **Its limits, from the paper**: no control of the energy outside the photos it learned (*"out-of-distribution
  detection may be unreliable"*); generalisation reached at about 100,000 photos of 64 × 64. On conditional models:
  *"the network needs only to compute the conditional energy function"*, the losses unchanged (its section 4). No
  fine-tuning in the paper.

## What follows for fine-tuning, from the code (mine, each to be checked by a known end)

1. **Our pictures in its units.** Pixels in [0, 1] on the monitor's scale, grey as the screen showed them. Our metamers
   live in the twin's input units; the metamer pipeline's own rule takes them back (`pipelines.metamer.checks.
   monitor_levels`, each set's record `"monitor": {"mean", "std"}`: *"a twin pixel x is x * std + mean grey levels on
   the monitor, 0 to 255"*), and dividing by 255 gives the model's units; the screen's grey, 127.5, is 0.5. Values
   outside [0, 1] are outside everything the model saw; how often a metamer reaches them is counted before any
   choice about them.
2. **Our size into its size.** 36 rows do not divide by 8. The smallest change is 40 × 64, two rows added above and
   below; the other is a 64 × 64 canvas (section *Resolution*). Which one keeps the model's skill is tested, not chosen: a photo with
   Gaussian noise must come back as the photo at that size (the known end of step 0).
3. **The metamer's way in.** Two published ways, both starting exactly at the pretrained lens:
   - an extra input channel in the first convolution, its weights set to zero (the image-conditioned fine-tunes,
     *What the literature does*). The first convolution has no bias, so the network stays bias-free;
   - a trainable copy of the encoder that sees the metamer, added into the frozen network through 1 × 1 convolutions
     set to zero (ControlNet). Here those convolutions are made without bias, to keep the network bias-free.
4. **The energy stays an energy.** `U(y, m, t) = ½ ⟨y, f(y, m, t)⟩` with the metamer m as the new input, as the paper's
   section 4 says; the denoiser is still `y − t ∇_y U`, taken by autograd, so it stays exact whatever m does.
5. **The same loss and the same noise levels** as the model was trained with: what the model is, is what the loss made
   it. Dropping the noise-score term would leave a denoiser whose energy no longer means probability.
6. **No horizontal flip of the pairs.** The model's own augmentation flips images, but the twin's cells read fixed
   places on the screen: the flipped metamer is not the metamer of the flipped photo. A pair is never flipped.
7. **The learning rate.** The model was trained at 0.0005 and ended near 10⁻⁶ after its halvings; a fine-tune starts
   lower than the first and is set from the literature below, with a warm-up if the literature uses one.
8. **What trains.** With about 5,000 distinct photos the risk is forgetting what photos are. A frozen base (ControlNet)
   keeps the prior; a full fine-tune risks it; the literature's numbers decide.
9. **Its cost on the box.** The paper's pace, 120 hours for a million steps on an A100, is about 0.4 s a step at batch
   128. ControlNet reports its models following their condition within 10,000 steps, about an hour at that pace; the
   RTX 5080's pace is measured first.

## Resolution: what to upsample, and whether

Doug, 2026-12-14: *"What's the best upsample for our images and metamers? We might just be able to find them upsampled
for the real image, but we need to upsample our metmers"*.

- **What exists.** The photos the mouse saw are Erin's 576 × 1024 monitor frames, grey. The twin's 36 × 64 frames are
  those block-averaged by 16 (`library/data/.shared/imagenet_v2_gray`); 72 × 128, block-averaged by 8, are on disk
  too (`imagenet_v2_gray-2x`, from the [2x twins](../../../src/pipelines/.archive/2x-twins/.cover.md)). So sharper
  photos exist; sharper metamers do not, since the twin's input is 36 × 64 and nothing finer reaches it.
- **The model's scale is already ours** (mine, by arithmetic). ImageNet64 shrinks a whole photo to 64 pixels across;
  our frames hold a whole photo, cut to 16:9, in 64 pixels across. For a 4:3 photo the widths match exactly and our
  heights are about three quarters of ImageNet64's, which squashes every photo to a square. The model was trained with
  no rescaling (`spatial_size` null), so it knows objects at that one scale. Stretching our 36 rows to 64 would make
  every object nearly twice as tall as anything it saw.
- **So the first choice is no upsampling.** Two rows of padding above and below make 40 × 64, divisible by 8. The 64 ×
  64 canvas and the stretch are the alternatives, and the known end chooses: a photo with Gaussian noise must come
  back as the photo, at every noise level, at that size.
- **If we go finer** (a larger model, or the 72 × 128 photos as targets), the published practice is SR3's (Saharia et
  al. 2021): the low-resolution condition is upsampled by bicubic interpolation to the target's size and set beside
  the noisy target. The photo and the metamer are resampled the same way, by a fixed filter, never a learned one.
  A finer target asks the lens to draw detail the twin never saw: for a precise correction the target stays at the
  twin's resolution.

## Generating metamers fast, one recipe

Doug, 2026-12-14: *"We also need some super optimized way to generating metamers. Maybe there is a way to generate them
GPU optimized across different starting points. Different types of noise to start, different settings on the knobs...
I think we still want it to be one metamer recipe, but within that, there might be subjective things to change"*.

What exists, read in [synthesis.py](../../../src/pipelines/metamer/synthesis.py):

- **The recipe is already a batch.** `cobos_batch` makes B metamers at once: *"Each image's error is its own and the
  objective their sum, so no image's gradient depends on another's"*. SGD at step 100 on the gradient blurred by one
  width (1 px for Suite2P), 1,000 steps, through the lab's featurevis driver.
- **The quick path** (`quick_path`): the twin compiled, its 13 × 13 depthwise convolutions through a Triton kernel,
  0.35 s a metamer against 0.54 on the plain path, held to it within 1.4 × 10⁻³ of a pixel by the pipeline's own check
  (`metamer.checks.path`).
- **One limit:** `start` is one value or one image for the whole batch.

The plan (mine):

1. **One recipe, its settings per row.** The same objective, driver, step, blur and 1,000 steps for every metamer; each
   row of a batch carries its own start and its own target. A thin wrapper in the analysis calls the same driver with
   a start per row; the pipeline is not edited.
2. **The settings that may vary**, his list: the start (Cobos's blank; white noise at a chosen amplitude and seed; noise
   with a photo's 1/f spectrum; another photo or another metamer; never the target photo, which hands over the
   answer); the knobs, gain and offset, at values the before-DOI training trials take; the target (the twin's
   prediction, or a recorded trial before DOI). DOI is always −1 in training.
3. **Why noise starts matter** (mine; exact for a linear twin, chapter [9](09-the-edit-to-the-literal.md)): no step
   touches what the twin cannot see of the start. A white-noise start of variance t leaves Gaussian noise of variance
   t exactly where the twin is blind, so the metamer is *what the twin sees of the photo, plus Gaussian noise where it
   is blind*: in the blind part, the pretrained lens's own training problem, at a noise level we choose.
4. **Speed, measured in order:** the batch size that fills the RTX 5080 (throughput against B), on the quick path; then
   bf16 arithmetic only if it passes the same check the quick path passed. Stopping early would change the recipe, so
   the 1,000 steps stay.

## Context with each metamer, and lenses with and without it

Doug, 2026-12-14: *"We also porbably want to store all of that as context along with each metamer, though I am not sure
we want to tell that to the model. WE might want models with and without context. Because when running a DOI+ metamer
through, would it predict the context? Not sure we want that. We might want this just naive"*.

- **Stored, always.** Each metamer's record: the photo (id and source), the start (kind, amplitude, seed), the knobs,
  the target kind, DOI, the twin (name and the hash of its weights), the recipe and its path, the steps, the final
  error and the re-evoke (the check that the recipe did its job). Metamers in float16: 36 × 64 is 4.6 kB, a million
  is 4.6 GB.
- **The naive lens is the instrument** (mine): it sees the metamer alone. At DOI+ a lens that takes context must be
  told something: the start we know, but the knobs of an after-DOI trial come from after-DOI data, which training never
  saw, and a lens told them could put what DOI did down to the knobs.
- **A lens with context**, at DOI− only, says which settings leave a trace the naive lens has to guess: if knowing the
  start helps, the start is visible in the metamer.
- One network can be both: trained with the context left out at random, it runs with or without it (Ho & Salimans
  2022, classifier-free guidance). A lens that never saw context is still the cleanest naive one; both are trained and
  compared at DOI−.
- *"would it predict the context?"*: a separate reader trained at DOI− to name a metamer's settings would, on after-DOI
  metamers, say which settings they look as if they came from. Written down, not planned, at his word.

## Photos from all of ImageNet, after the twin passes

Doug, 2026-12-14: *"We might want to use the whole imagenet dataset the core is trained on, but you have to test the
twins ability to generate metamers for new images..."*.

- ImageNet64's 1.28 million training photos are the pretrained lens's own; using them adds no new kind of photo to
  the lens, only round trips.
- **The twin is tested first**, as his paradigm's step 2 asks (chapter 26): novel ImageNet photos, cut the lab's way,
  through the round trip, beside the 100 test photos (new to the twin, with recorded responses) through the same
  round trip. By eye first; then the image measures of metamer against photo (metamer-correction's cover). Novel
  photos whose metamers land where the test photos' land are used; if they land worse, the cut or the twin does not
  carry to them, and they are not used.
- **The cut.** The lab's frames are monitor frames of 576 × 1024, block-averaged by 16. How the lab made those frames
  from ImageNet (the crop to 16:9, the grey, any contrast setting) is to be found from the lab's stimulus code or
  Erin, then copied exactly. ImageNet64 squashes each photo to a square, so its 64 × 64 photos cannot simply be cut
  to 36 rows: the full-size ImageNet is needed, which needs the lab's access.

## His rulings on the plan, 2026-12-14 (evening)

- **Padding with the screen's grey.** *"okay so extract the background grey and pad to that?"*: yes, 127.5 of 255, 0.5
  in the model's units, the experiment's own blank; the same two rows on photo and metamer, cut off after. The
  noisy-photo known end checks it beside reflection.
- **What noise starts give.** *"this is a denoising system, so it shouldn't matter too much. What does noise get us in
  terms of metamer innovation?"* For a linear twin a noise start differs from a blank one only where the twin is blind,
  which a denoiser handles. The twin is not linear, so different starts can settle into different strokes inside the
  window: many members of one metamer class, the variety that teaches the lens what the twin ignores. How much of it is
  inside the window is measured by the deformation between metamers of one target from different seeds. Noise with a
  photo's 1/f spectrum puts its power where the twin sees and may move the strokes more than white noise (mine, to
  measure).
- **The guidance knob is a variant only.** Explained to him: in a share of the training examples the lens is given no
  metamer, so it can be run with and without and steered between; the naive lens does not need it.
- **Nothing is averaged away.** *"the median of artwork? Median based on what? I would think we want everything
  produced because we will compare them. We want the DOI distortions so we don't want to throw away things in the
  protocol"*. One metamer per start seed and knob setting, all kept; several drawings per metamer, all kept; compared
  as populations. Marigold's median is struck.
- **Real metamers only.** *"metamers are so weird, I would think anything else we add in that isn't one might distort
  its ability. It will never get anything even kind of like a real image with regular noise"*. Training on photos with
  synthetic noise (the Zilberstein framing below) is struck from the plan; their paper stays as reading.
- **His intermediates: the deformation path.** *"If we wanted to interpolate anything, wouldn't we use deformation to
  make intermediaries between metamers and images? Maybe that could create lotso f innovation to fill the distance
  space"*. This is the bridge methods' training (InDI, Delbracio & Milanfar 2023: pictures between the degraded and
  the clean one, blended in a straight line; I²SB likewise) with his path in place of the straight blend: the metamer
  warped part of the way along its TV-L1 flow to the photo ([chapter 23](23-deformation-between-metamers.md)'s
  measure), at every distance. The lens learns steps it can chain from metamer to photo. Both ends are real; what is
  between is built, so the known ends check it.
- **Our own photos.** *"if we are going to use more images, we need to get them ourselves right?"*: yes. ImageNet is
  downloaded after agreeing to its terms with an account (image-net.org, or the gated copies on Hugging Face and
  Kaggle); that agreement is his or the lab's to make. The lab's servers are checked first, at his permission.
- **The twin's round trip on new photos**, on the pipeline's twins: *"test this on the pipeline twins to see"*.
- **The intermediates replace the noise** (*"do we like this as 1. an alternative to the image with noise because this
  will give things very close to the regular image, and it is a way to generate tons of innovation"*): yes. A stretch
  alone cannot make the metamer its photo, so each intermediate is the metamer warped part of the way and what the warp
  leaves faded in part of the way, the shortest path's two costs (stretch and change of appearance). InDI's best
  results leaned toward the degraded end, so intermediates are drawn more near the metamer than near the photo.
- **Varied metamers by the VEI recipe** (*"we can use the VEI algorithm to vary metamers in the twin based on what the
  twin finds similar to generate of a lot of novelty from a small set"*): chapter [12](12-veis-and-the-misinterpretation-metric.md)'s
  varied metamers of one response. Ding et al.'s varied images add a term that pushes images with the same response
  apart, instead of hoping random starts land apart: the twin's own sense of the same, the metamer class. The lab's
  code (`cajal/microns-vei-2025`, already cited in the pipeline's `synthesis.cell_std`) is used, not ours.
- **100,000 metamers is practical** (*"Are we getting to a place where 100,000 metamers is practical?"*): at the quick
  path's measured 0.35 s a metamer, 5,000 photos × 4 starts × 5 knob settings is 100,000 metamers, about 10 hours on
  the box before larger batches; intermediates cost one flow a pair and give any number.
- **Photos chosen to complete ours** (*"choose extra images from imagenet based on them having properties that complete
  our existing ones perhaps?"*): core-set selection (Sener & Savarese 2018, unread): add the candidate farthest from
  everything already chosen, in the twin's predicted activity, so new photos bring kinds of metamer the lens has not
  seen.
- **A smaller ImageNet** (*"Does anyone have smaller versions of the imagenet dataset that aren't 150 GB?"*): ImageNet's
  validation set, 50,000 full-size photos, about 6.3 GB, the same terms. Full size, so the lab's cut applies exactly;
  never in the pretrained lens's training set, so new to it. The downsampled ImageNet (Chrabaszcz et al. 2017, 13 GB
  at 64 × 64) squashes every photo to a square (*"Our resizing procedure changes the aspect ratio of images"*), so the
  lab's 16:9 cut cannot be made from it.

## His trial subsets, and the 100,000 added up (2026-12-15)

Doug, 2026-12-15: *"Oh thoughts on generating metamers - single trial versus full, and then sets drawn at random of 2,
3, 4, 5...."*; then *"Can you add up the sorts of ideas we have come up with to get innovation? What does it look like
to produce that 100,000 dataset. What is the best way to get there? Can we do it performantly"*.

**What the recording before DOI holds** (33977, counted from the scan's trials): 4,873 training photos and 100
validation photos, each shown once; 100 test photos shown 10 times (92) or 9 (8), 992 trials. Single trial against the
full average exists for the test photos alone; every other photo has one trial. 4,938 photos are shown in both
recordings.

**The subsets, read (mine, to be checked):**

- The set size is a noise level made of the mouse's own noise. The average of k trials keeps what they share; what
  they do not shrinks, σ²/k in variance if trials vary independently (shared swings in gain do not, and the knobs carry
  them). k from 1 to 10 is a diffusion schedule built from real noise: his "real metamers only" kept.
- It is what the lens is shown after DOI: metamers of recorded activity, never of the twin's prediction. Trained on the
  recorded ladder before DOI, the lens meets the ladder after DOI with DOI the one difference.
- It is his 12-10 question as an instrument (*"hallucinations might be independent of the image so they average
  out"*): a metamer keeps only the part of a trial's noise the twin can draw, and climbing k shows what averages away.
- Made in full, not drawn: 2^10 − 1 = 1,023 subsets a photo with 10 repeats (10, 45, 120, 210, 252, 210, 120, 45, 10,
  1), 511 with 9; 98,204 metamers for the 100 test photos.
- Depth, not breadth: 100 photos. The single trials give breadth too, one on every photo.
- A subset's knobs are measured on its averaged activity, the data that belongs to its metamer (his 12-14 rule).
- Whole photos held out: half the test photos kept from everything in training (trials, subsets, predictions,
  intermediates); their ladders after DOI are the lens's DOI test.

**The sources of variety, added up:** breadth, distinct photos (our ~5,070 through the twin; ImageNet's validation
photos chosen to complete ours); depth, metamers a photo (recorded single trials, 5,965; the test photos' subsets of 2
to 10, ~97,000; knob settings; starts, grey, white and 1/f noise; VEIs); between, pairs a metamer (the deformation
intermediates). Out: the stimulus start, which hands the lens its answer.

**The first 100,000, from our own data:** rung 1, every recorded single trial before DOI and the twin's prediction for
every photo, about 11,000, about an hour; rung 2, the test photos' subsets, about 97,000, about 9 hours; then knobs,
starts and VEIs on every photo, and ImageNet once downloaded and the round trip has passed. At each rung two learning
curves split by photo, one adding photos and one adding metamers a photo: which pays is the answer to *"we have to
explore what kind of dataset we need"*.

**The cost:** 0.35 s a metamer on the quick path (run-20261029-1641), 0.74 s as instantaneous makes the knob twin's
single trials (run-20261210-0004); 100,000 is 10 to 20 hours on the box. Batch 64 already fills the card (128
measured no faster), and the steps stay at the recipe's. The one piece to build is a thin wrapper giving each row of a
batch its own start, knobs and target, so mixed batches run full. Predictions and intermediates cost little beside the
metamers; 100,000 is 0.9 GB of images. The lab's cluster is for a million, at his and the lab's approval.

## Where our photos come from: the lab's code (read 2026-12-14)

At Doug's permission (*"you can check on teh lab servers. I give permission"*), read-only listings and reads on
jr-compute003 and jr-compute001 through the box (`lab.sh run`, not recorded as probes). The lab's stimulus code is
`/mnt/lab/Github_repos/stimuli` (commit `679ec7c`, 2026-02-23): the config `matlab/+stimulus/+conf/imagenet_v2.m`
and the table that makes the pictures, `python/stimulus/stimulus.py` (`StaticImage`, its `make` for
`imagenet_v2_gray`).

- **Our photos are ImageNet's training photos.** Each is read from `/mnt/scratch07/datasets/ILSVRC2012/train/
  <class>/<id>.JPEG`. "v2" is the lab's name for its second ImageNet table, not Recht et al.'s ImageNetV2.
- **The cut, exactly:** grey by OpenCV (`cv2.cvtColor(..., COLOR_BGR2GRAY)`); the largest centred 16:9 crop
  (`factor = min(height//9, width//16)`, the crop `9·factor` by `16·factor` about the centre); resized by
  `cv2.resize` at its default (bilinear) to 256 × 144. The twin's 36 × 64 frames are those block-averaged (Erin's
  576 × 1024 frames by 16; that chain is checked byte for byte before new photos are cut).
- **So the pretrained lens has seen our photos.** ImageNet64 is ImageNet's training set shrunk, so Guth et al.'s
  model was trained on squashed 64 × 64 versions of all 5,100. At 1.28 million photos it is past the point where a
  model copies its training photos (its own paper: 100,000 suffice), but "new to the lens" cannot be claimed of any
  of them, the 200 held out from the twin included.
- **The lab's ImageNet copy is not where the code says today.** `/mnt/scratch07` is an empty mount point on both
  servers; no `ILSVRC*` or `*imagenet*` folder within two levels of the other mounts (only exports). Where scratch07
  lives now is a question for the lab (Erin, or whoever keeps its storage).
- **New photos are then exactly the lab's**: any ILSVRC-2012 photo through the same four lines gives a frame the twin
  reads like its own. ImageNet itself, if not from the lab, is ours to download after agreeing to its terms.

## What the literature does

Read 2026-12-14 by a reader working from the papers: ControlNet (v1), EDM, I²SB and InstructPix2Pix from their PDFs
(quotes exact); the rest from their arXiv pages (quotes verbatim fragments); ControlNet's `docs/train.md`, I²SB's
`train.py`, Marigold's training config, the Stable Diffusion inpainting model card. Venues marked † are from memory.

**1. Start exactly at the pretrained model.** Every image-conditioned fine-tune adds the condition so that the network
at step 0 is the pretrained one.
- InstructPix2Pix (Brooks, Holynski & Efros, CVPR 2023†): *"we add additional input channels to the first convolutional
  layer ... weights that operate on the newly added input channels are initialized to zero"*. 10,000 steps, batch
  1,024, learning rate 10⁻⁴ without warm-up, started from the base model's EMA weights; 454,445 pairs.
- Stable Diffusion's inpainting model (model card): 5 extra input channels *"zero-initialized after restoring the
  non-inpainting checkpoint"*.
- Marigold (Ke et al., CVPR 2024): the input channels doubled, *"we duplicate the weight tensor of the input layer and
  divide its values by two"*, so the first layer's activations do not grow. 74,000 pairs; 18,000 iterations at batch 32
  with 16 accumulated; Adam at 3 × 10⁻⁵ with 100 warm-up steps; 2.5 days on one RTX 4090.
- ControlNet (Zhang, Rao & Agrawala, ICCV 2023†): the base frozen, a trainable copy joined by *"1 × 1 convolution
  layer with both weight and bias initialized with zeros"*. Replaced by Gaussian-initialised layers, *"the pretrained
  backbone of the trainable copy is destroyed during finetuning"*. The counter-case: I²SB's code leaves its extra
  channels at a random start.

**2. The condition at the target's size.** SR3 (Saharia et al., TPAMI†): the low-resolution image is *"up-sample[d] ...
to the target resolution using bicubic interpolation. The result is concatenated with y_t along the channel
dimension."* ControlNet uses a small strided encoder for a condition of another size.

**3. Degrade the condition in training.** SR3: Gaussian blur on the conditioning input took its FID from 13.1 to 11.3.
InDI adds a little noise to the degraded input (0.015 to 0.06); I²SB has `--add-x1-noise`.

**4. Leave the condition out sometimes.** InstructPix2Pix drops the image 5% of the time (and text 5%, both 5%), which
gives classifier-free guidance at run time; ControlNet drops half its text prompts so the network leans on the image.

**5. Small learning rates for a full fine-tune.** ControlNet 10⁻⁵ (2 × 10⁻⁶ if the base is unlocked; unlocking is
*"DANGEROUS!"* in its docs); DreamBooth 5 × 10⁻⁶ to 10⁻⁵; Marigold 3 × 10⁻⁵; InstructPix2Pix 10⁻⁴ only at batch
1,024. Tuning only biases, norms and scales (DiffFit, Xie et al., ICCV 2023) runs about ten times higher.

**6. Weight averaging.** EMA at 0.9999 (Palette, InDI, Min-SNR), 0.99 (I²SB's code), none (ControlNet). EDM2 (Karras
et al., CVPR 2024†): *"the optimal EMA length differs considerably between the configs"* and moves with the learning
rate; they reconstruct it after training from stored snapshots.

**7. The noise levels and their weights.** EDM (Karras et al., NeurIPS 2022†): log σ normal, the loss weight that
*"equalizes the initial training loss over the entire σ range"*, preconditioned inputs and outputs; Min-SNR (Hang et
al., ICCV 2023†) caps the weight of easy levels at γ = 5. Marigold's annealed multi-resolution noise beat plain
Gaussian noise in its ablation (NYUv2 absolute relative error 5.6 against 7.7).

**8. Few distinct targets.** ControlNet: *"The training does not collapse with limited 1k images"*; normal maps from
25,452 pairs. InDI: 800 DIV2K photos, cropped, 500,000 steps. DreamBooth keeps the prior with samples of the frozen
model (*"prior preservation loss"*). EDM: colour and filtering augmentations *"consistently harmful for diffusion-based
models"*; only geometric ones, with their parameters given to the network.

**9. Many draws, then one answer.** Marigold takes the median of 10 runs from different noise (about 8% better); InDI's
single step gives the best PSNR and more steps the better-looking picture.

**10. Numbers.** EDM disabled gradient clipping, *"no benefit in practice"*; FP16 except the embedding and attention
layers, where its range *"occasionally lead[s] to stability issues"*.

**Bias-free and energy models, this model's own line.** No paper fine-tunes a pretrained bias-free or energy model by
adding input channels. Kadkhodaie, Guth, Mallat & Simoncelli (ICLR 2023†) train a conditional bias-free denoiser from
scratch with the condition as input channels (*"we remove all additive constants"*).

**Zilberstein, Segarra, Simoncelli & Guth, "Learning Normalized Energy Models for Linear Inverse Problems"** (ICML
2026, arXiv 2605.15487; code `nzilberstein/Anisotropic-energy-Model`), the same group as our model. Read 2026-12-14
from its HTML; its appendix A to C.4 only through a summary.
- **The measurement is not a second input.** For a linear problem, *"The posterior is unchanged by redefining y as
  H⁻¹y"*: the measurement becomes the noisy image itself, `y = x + Σ^{1/2} v`, with a noise covariance Σ that is no
  longer the same everywhere (their eq. 7).
- **What conditions the network is Σ alone**, generalising the noise level: *"an embedding vector ... of the input noise
  variance σ² is computed and used to modulate (multiply) the channels"*, and for a covariance that varies over the
  picture, *"spatially varying embeddings"*, one gain per channel and pixel: *"x_ℓ ← SiLU(x_ℓ ⊙ (1 + e_ℓ))"*. Two
  kinds of Σ: spatial (which pixels are noisy: inpainting masks) and spectral (which frequencies: blur,
  super-resolution).
- The energy is ours: *"U_θ(y,Σ) = ½⟨y, s_θ(y,Σ)⟩"*, trained by dual score matching generalised to Σ, with Σ drawn
  log-uniformly over [10⁻⁹, 10³] as in our model.
- Trained from scratch on an EDM UNet (not bias-free), 64 × 64 CelebA and ImageNet64: batch 128, learning rate
  2 × 10⁻⁴, 400,000 steps, 1,000 warm-up, gradient clipping at 20. Against Palette, which stacks the measurement with
  the noisy image, theirs is better on every score (CelebA deblurring PSNR 32.3 against 17.3), though Palette is a
  different kind of model, so this does not isolate how the condition enters.
- Only linear problems; no statement of how much data is needed.
- **Read in their code** (`nzilberstein/Anisotropic-energy-Model` at `cf9af1e`, 2026-05-08, `networks/networks_edm.py`),
  at Doug's word (*"Okay read the code, not sure what you need it for but reading is good"*). The per-pixel noise map
  goes through a sinusoidal embedding at each pixel and a small convolutional network
  (`AnisotropicGammaEmbeddingNet`: a 3 × 3 convolution, residual blocks, a 1 × 1 convolution) to an embedding map. Each
  UNet block maps it to gains (`affine_spatial`), resized bilinearly to the block's resolution, and multiplies after
  the normalization, `silu(norm1(x) * (1 + params_spatial))`; with `adaptive_scale` a shift is added too. For a
  frequency covariance the gains are averaged over the picture, one per channel. What it is for here: the machinery
  of the per-pixel gain, if the metamer enters that way, with the metamer in place of the noise map and no shift, to
  keep our model bias-free.

### What it means for this model (mine)

- **A way in that needs no second input: the metamer as the noisy image** (Zilberstein et al.'s framing; its use here
  mine). For a linear twin, exactly (chapter [9](09-the-edit-to-the-literal.md)): a metamer started from white noise of
  variance s² is what the twin sees of the photo plus that noise where the twin is blind. So a metamer is a photo with
  noise whose covariance Σ is the twin's blindness: high outside the window its cells read (spatial) and above the
  frequencies the twin and the recipe's blur pass (spectral), the two kinds their model takes. Then:
  - the lens is our model taught Σ the way it already takes t, as gains on its channels, started at zero so it
    begins isotropic; it is trained on photos with synthetic noise of the twin's Σ, which needs no round trips at all;
  - the round trips estimate Σ (from noise-started metamers against their photos) and test the lens;
  - rung 0 (one noise level everywhere) is its special case.
  The twin is not linear and the recipe is blurred, so the metamer is a photo plus this noise only approximately; how
  far it is shows in the round trips (the strokes in the wrong places are not noise). What is left is for the
  candidates below, trained on the pairs.
- **The way in, with the metamer as a second input, three candidates, tested in this order:**
  1. *The model's own way, made spatial.* The model already takes the noise level as a gain on each channel after each
     normalization. The metamer can enter the same way, as a gain at each pixel: `x · (1 + g(m))`, g a small network of
     the metamer, its last layer set to zero so that every gain starts at 1. That is spatially adaptive normalization
     (Park et al. 2019, SPADE, unread) without its shift. A gain keeps the network bias-free and homogeneous in the
     noisy image, so the energy form `½ ⟨y, f⟩` keeps the property it was chosen for. Zilberstein et al. condition by
     the same per-pixel gain, but on the noise's covariance, not on the measurement.
  2. *An extra input channel at zero* (InstructPix2Pix). Simplest, the most used. It keeps the network bias-free but
     not homogeneous in the noisy image alone; whether that hurts the energy is the thing to measure.
  3. *A frozen base with a trainable copy* (ControlNet), its joins made without bias. Protects the prior best with few
     photos; costs about a third more a step.
- **Settings to start from**, read off the closest cases: the model's own loss and noise levels; batch 128; Adam,
  learning rate swept at 10⁻⁵, 3 × 10⁻⁵ and 10⁻⁴ with a short warm-up (100 to 1,000 steps); EMA kept as snapshots so
  its length is chosen after (EDM2); no clipping first; fp32 first, since the loss differentiates a gradient; the
  metamer left out 5 to 10% of the time, so the guidance knob exists.
- **Degrading the condition is a double edge.** Blur or noise on the metamer in training makes the lens forgive
  distortion, which helps on single trials and could erase exactly what DOI does (chapter 26, *It erases*). It is a
  variant, judged by the planted patterns.
- **Many students, then the average one.** Run the lens from several noises; the median is the precise answer, the
  spread his art class.

## How much data, and how we will know

Doug, 2026-12-14: *"how are we approximating the amount of data needed to make fine tuning practical"*.

- **Today, by analogy only.** ControlNet: training *"robust with small (<50k) and large (>1m) datasets"*. This model's
  own paper: 100,000 photos of 64 × 64 for its density to stop depending on which photos it saw (Kadkhodaie et al.
  2024 find the same for face photos: memorising up to 100, in between at 1,000, generalising at 100,000).
- **Measured, two ways.** The learning curve: the lens fine-tuned on nested subsets (1,000, 3,000, 10,000, 30,000 …)
  and read on the held-out photos; the field's practice is that such curves follow a power law that can be extended
  (Hestness et al. 2017, unread). And the two-halves test (Kadkhodaie et al. 2024; this model's paper, its Figure 2):
  two lenses fine-tuned on separate halves of the photos; when they draw the same thing from the same metamer, the
  lens has stopped copying its photos. It needs no photo to compare with, so it says *enough* by itself.
- The halves split by photo, never by metamer: metamers of one photo on both sides would hide copying.

## What else the lens can do

Doug, 2026-12-14: *"David seemed to suggest that image generators like Dalle use this diffusion model as a core. After
we train the denoising that hopefully moves metamers back to images a bit, what else can we do with this lens?"*. Mine,
each for his choice:

- **Context beside the metamer**, his idea of 2026-12-11 (*"like the captions in GPT early Dalle"*): the image's class
  or a caption as a second condition, as DALL-E 2 and Stable Diffusion take text.
- **The spread of the students**: many drawings of one metamer; how much they differ says how much the metamer pins
  down. His art class, read in images.
- **The guidance knob**: classifier-free guidance (Ho & Salimans 2022) sets how strongly the lens follows the metamer
  against its sense of photos; a lens trained with the metamer sometimes left out can be swept from one to the other.
- **DOI between −1 and +1**: the twin's DOI swept, each metamer drawn: the drug as a sequence of drawings.
- **MEIs through the lens**: a neuron's most exciting image drawn as a photo.
- **Spontaneous activity**: the lens drawing what rest before and after DOI represents (chapter 26's test and result).
- **How photo-like**: the model's energy for each drawing.

## Sources

Read: the repository's code at `c84182f` (`networks/model.py`, `unet.py`, `conditioning.py`, `normalization.py`;
`main.py`, `data.py`, `run_exps.py`; the grey model's `args.json` and log); the paper's HTML (v3) through a reader, with
its gaps stated there (no parameter count, no EMA, no fine-tuning). Through abstracts and the parts named:
Kadkhodaie et al. 2024; Zhang et al. 2023. The fine-tuning papers as stated at the head of *What the literature
does*. Zilberstein et al. 2026 from its HTML (appendix A to C.4 through a summary); its code
unopened. Unread: SPADE; Hestness et al. 2017.
