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
  protocol"*. One metamer per start (the image the recipe begins from, not a seed of the twin) and knob setting, all kept; several drawings per metamer, all kept; compared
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

**Averaging, questioned (2026-12-15, later).** Doug: *"What about the five seeds averaged. I'm not sure we even want
that. Are we maybe losing distortion? Ways we can create metamers is to do the n choose k right? Not sure we want all
of them but every metamer has many possibly combinations. Not crazy about the idea of averaging at all though, so we
should think about that. Is this a good source of innovation?"* My position, then his answer: *"I'm doing a seed
check. I don't think averaging is a very good isea"*. **The trial subsets are struck; the seeds wait on his check.**
If the check finds the average erases something, all five seeds can still resolve one metamer without their outputs
averaged: each seed's error summed, so the metamer must match the trial in every seed on its own, and no seed's
over-response can cancel another's under-response (the adversarial-example literature compares fusing outputs and
fusing losses; unread here, so ours until read). My position as it was:

- **The seeds stay averaged.** One network trained five times on the same data: where the seeds agree the data put it,
  where they disagree each network's own randomness did. DOI's distortion is in the target, which all five read; the
  average removes only strokes one seed would draw from its own randomness. The lab's practice (`EnsembleModel`) and
  his 11-05 rule (*"I store 5 core data ... we have to assume they do"*). Five single-seed metamers beside the
  ensemble's is a check of the ensemble, never data for the lens.
- **The trial subsets go** (above, struck if he agrees). The 1,023 averages are blends of ten real trials, no new
  information; an average of two trials is a pattern the mouse never made (I called the subsets real; for k > 1 they
  are built); averaging keeps what repeats share and drops what each trial adds, where an image-independent
  hallucination would live; and the lens will be shown single trials. Subsets of seeds are averages too.
- **Depth without averaging: many metamers of each single trial**, by starts or VEIs, each trial at its own measured
  knobs: every target real, the variety the twin's blindness itself. 5,965 single trials before DOI × 16 starts is
  about 95,000 metamers of about 5,070 photos, about 9 hours at 0.35 s.
- **The catch:** the twin's prediction is an average too (a network trained on the Poisson loss predicts the mean
  response), so ImageNet photos, with no trials, only get averaged targets. The knobs, read at values measured on real
  trials, put back the shared swings in gain and floor, not each cell's own noise.

**The seeds, his ruling (2026-12-15, later still).** Doug: *"many starts of a single triel? No, I thought making a
metamer with many trials leaves 5 versions, one for each seed, and they get averaged"*; then *"I'm saying those should
be considered independently, no matter how many trials, or we consider different subsets of seeds in the average"*.
How the pipeline makes a metamer today (read in `metamer.generate._loaded` → `dt.load_twin`, and the lab's
`mei.modules.EnsembleModel`): one image, one optimisation; at each of the 1,000 steps the five seeds each respond, their
responses are averaged, and the average is matched to the target. Nothing is made five times. His ruling, my reading to
his yes: **the seeds are made independently**, whatever the target - a metamer through each seed alone, five per
target, all kept - **or through every subset of seeds** (2⁵ − 1 = 31: 5 single, 10 pairs, 10 threes, 5 fours, the
five), each subset the lab's `EnsembleModel` over those seeds. Every seed is always made, so none stands alone for the
twin (his 11-05 rule's worry); for this tool the seeds are read as examples, his ruling replacing that rule's "never
read as five examples". The target stays a real trial: what varies is the reader, not the activity. The cost scales
with the seeds run (estimate, to measure): five single-seed metamers about one five-seed metamer's time, 5,965 single
trials about 35 minutes for 29,825 metamers; the 31 subsets 80 seed-passes a target, 16 times one five-seed metamer,
about 9 hours for 184,915. Where the seeds' metamers agree, the recording put it; where they differ, a seed did: his
seed check built into every target. A start is the image the recipe begins from (Cobos's grey blank), never a seed of
the twin; whether noise starts stay, his 12-14 idea, is open.

**His seed check, and many seeds (2026-12-15).** His page, the lemur's eye on floor-no-map-three-knobs-DOI--all-cells
(the five seeds together, then each alone, the target the image's ten test trials averaged): *"Look, I see those as 5
different metamers, and I see little reason to average them. In fact, they are different enough that one way to get
innovation is simply to make a lot of seeds"*. So each seed's metamer is kept and none averaged; the subsets of seeds
go with the averaging. A seed is the same network trained on the same data from another random start; that twin's
five seeds score alike on validation (0.3815 to 0.3928, run-20261215-1343) yet draw different metamers, so the data
does not choose between them. Deep ensembles read as draws of the networks the data allows (Wilson & Izmailov 2020,
their interpretation; unread here): many seeds sample how far the data leaves the twin open, and a lens taught on all
of them learns what every such twin is blind to, not one seed's habits. After DOI the same holds: what every seed's
drawing shares is the recording's. Cost on the box: a seed trains in about a minute and a quarter (that run: 54 to 68
epochs, about 0.02 minutes an epoch); a single-seed metamer about a fifth of a five-seed one (estimate, to measure).
So 20 seeds are about 25 minutes to train, and every single trial before DOI through each, 5,965 × 20 ≈ 119,000
metamers, about 2.3 hours: the 100,000 from real trials alone, nothing averaged.

**No averaging at all (2026-12-15).** Doug: *"how do we handle multiple activity patterns? We don't average them do
we? I don't think we want averaging at all"*; and *"I don't know if you can parallelize / vectorize the creation of
the metamers on the GPU"*. Every activity pattern is its own target and every seed makes its own metamer of it: a photo
shown ten times is ten targets, two hundred metamers at twenty seeds, all paired with that one photo; after DOI the
same, compared as populations. Where averaging still hid, and what follows (mine, to his yes): trials and seeds,
struck; the lens's one step, a mean, read by sampling; the twin's prediction for a photo with no trial, a mean
response, so recorded trials only first (about 5,070 photos; twenty seeds make the 100,000) and ImageNet only if the
learning curve over photos asks for it; the fade in the intermediates (mine, a blend of two images), dropped, the
intermediates warps alone. On the card: the lab's `EnsembleModel` already runs its seeds one after another in every
step and then averages; each seed given its own images and the average dropped, one backward updates every seed's
metamers (each image's error its own), the same work a step for five times the metamers (5 × 64 images: 64 metamers a
step averaged, 320 independent). More seeds widen the batch until the card's memory is full, then go in chunks as the
pipeline packs it; PyTorch's model-ensembling pattern (`torch.func.stack_module_state` with `vmap`) is the fallback if
the loop shows, untested with the Triton kernel. Across cards, seeds or trials split between the box and the cluster.

How the metamers so far were averaged (his question: *"If you have 10 activity patterns and want to create a metamer,
you average 50 metmers - 10 images x 5 seeds?"*), read in instantaneous.py and preview.py: never 50 metamers. A
population metamer averages the image's test trials' activity patterns into one target, and their knobs into one
setting (`population_targets`, `preview.metamers`), then makes one metamer through the five seeds, their responses
averaged at every step: one metamer from 10 patterns and 5 seeds, all the averaging before the image exists. A
single-trial metamer (instantaneous) is one a trial, the seeds averaged the same way; instantaneous's average page
then averages an image's single-trial metamers pixel by pixel, a figure, the one place metamers themselves were
averaged. For the lens: 10 patterns × 5 seeds is 50 metamers, all kept.

**Averaged activity reconsidered, and twins that leave trials out (2026-12-15).** Doug: *"maybe I'll permit that
averaging if we think average neural activity is reasonable, but then we have an N choose K effect there"*; *"We can
also train many twins where we leave out different single trials right?"* Mine, to his yes:

- Averaged activity is the twin's own kind of quantity: a twin trained on the Poisson loss predicts the mean response,
  so a single trial carries noise no image can make the twin give, and the average of k trials holds less of it. The
  single trial's metamer is the twin's best attempt to draw that noise as picture; the average's, less so. Both are
  real readings; the ladder of k shows which part of a metamer the noise made. The k averages are still blends of the
  photo's ten trials, so they add metamers, not information about the activity; the twin is not linear, so their
  metamers are not blends of each other.
- Not all 1,023: whole levels of k, each complete, never a draw. The ends and the first average first (k = 1, 2 and
  all: 56 targets for a photo with ten repeats, about 5,520 for the 100 test photos, about 110,000 metamers at twenty
  seeds), more levels if a curve over k asks. Only the test photos have repeats, so training weighs photos equally.
- Twins trained on the training trials alone, and each training photo shown once: leaving out a single training trial
  is leaving out a photo; the test repeats were never trained on. One photo of 4,873 left out changes a twin less than
  its seed does (to measure), so a leave-one-out twin is another seed. Folds change more: ten twins (each with its
  seeds), each trained without a tenth of the photos, give every photo a twin that never saw it, so every photo also
  has an out-of-sample metamer, the case the round trip measures. Published: the jackknife (Quenouille, Tukey),
  bagging (Breiman 1996); deep ensembles found random seeds alone better than bagging (Lakshminarayanan et al. 2017, as
  I recall it; to read). Ten folds × five seeds is 50 twins, about an hour on the box.

**The photos, counted (Doug: *"There are 4873 unique photos"*).** Before DOI, by image id and by pixels (no two ids
share a picture): 4,873 training photos, each shown once, the twin's training set; 100 validation photos, once each;
100 test photos, about ten times each; no photo in two tiers; 5,073 in all (the "about 5,070" above). The split that
falls out (mine, to his yes): the lens trains on the 4,873 training photos' single trials, and the 200 photos the twin
never trained on are the lens's held-out photos, one split for both. Then no averaged activity is trained on (only the
test photos have repeats), and the ladder of k is read on held-out photos only. Twenty seeds × 4,873 single trials is
97,460 metamers, the 100,000.

Then Doug: *"Sure, but if we are willing to use single trial metamers, can't we get a single trial for each? We can
leave them out"*. My reading, to his yes: every photo has single trials (5,965 on 5,073 photos, ten or so on each test
photo), so nothing needs averaging anywhere, and two leave-outs do different work. Out of the twin (his fold twins):
every photo's single trial also read by a twin that never saw it (the 200 never were; folds do it for the 4,873).
Out of the lens: some photos must never be in its training, since 4,938 photos are shown in both recordings and a lens
that learned a photo before DOI knows it after. The 100 test photos are the ones to leave out of the lens: the only
photos with repeats in both recordings (992 single trials before, 971 after), the DOI test. The lens then trains on
the 4,873 training and 100 validation photos' single trials, 4,973, about 99,460 metamers at twenty seeds.

**His design: leave one out, every image (2026-12-15).** Doug: *"Yeah but we don't need repeats. We can leave one out
of training. If I had infinite compute I would training on every image we have except one, and then use that one to
make N metamers for N seeds. Why is this important? Don't we want metamers for lots of images?"* This replaces the
test photos as the lens's only held-out set. Why leaving out matters, twice over:

- **Out of the twin, so before and after DOI stand equal.** A twin that trained on a photo's trial before DOI has fit
  that trial, noise included; it has never seen the trial after DOI. Without the leave-out, part of what differs
  between a photo's metamers before and after is "trained on" against "new", not DOI. Left out, both trials are new
  to the twin, and every image's N metamers show how the twin carries to a photo it never saw.
- **Out of the lens, so it sees rather than recalls.** A lens that trained on a photo can draw it from memory whatever
  the metamer shows, and after DOI that memory would cover the distortion.
- **Neither needs repeats**: every photo has a single trial in each recording (4,938 photos in both), so every image is
  in the DOI test, not 100.

The finite version (mine, to his yes). The twin: K folds by photo, each fold's twin trained without its tenth (both
recordings' trials of those photos, if the twin reads both), each with N seeds; every image's N metamers come from the
fold that left it out. Ten folds are the usual stand-in for leave-one-out (Kohavi 1995 compared them; unread here);
more folds come closer to his, at more cost. Exact leave-one-out is 5,073 twins × N seeds, about 88 days on the box at
twenty seeds; ten folds × twenty seeds is 200 twins, about 4 hours, and every single trial before DOI through its
fold's twenty seeds is 5,965 × 20 ≈ 119,000 metamers, about 2.3 hours (estimate). The lens: two halves by photo, made
of whole folds (one to five, six to ten), each lens reading the other half's images, so every image, before DOI and
after, is read by a lens that never trained on it; the two lenses drawing alike is Kadkhodaie's generalisation test.

**His challenge: teach the lens the deformation? (2026-12-15).** Doug: *"We have a three-knob twin that is being built
now. But here's my question for you and challenge to you. Do we want to use deformation to interpolate our metamers
with the imagenet image? Do we want to help the network learn the deformation gradient that gets a metamer back to
reality?"* The family is published: learning the velocity along a chosen path between two pictures is flow matching
(Lipman et al. 2023; rectified flow, Liu et al. 2023; stochastic interpolants, Albergo & Vanden-Eijnden 2023), and a
fixed degradation run backward is Cold Diffusion (Bansal et al. 2023) and InDI; the bridges from a degraded picture add
noise to draw more than one answer (I²SB a stochastic bridge) (as I recall them; to read). My answer, reversing my yes
of 12-14: **no, not in training; the deformation stays the eye that reads the lens.**

1. **It is our measure.** Taught the deformation, the lens is graded by its own answer key.
2. **It teaches corrections the data did not ask for, and DOI's distortion is the thing not to correct.** A lens
   drilled to pull any warp back to its photo pulls DOI's warps back too: the double edge this chapter already names
   for degrading the condition, and his own *"anything else we add in that isn't one might distort its ability"*.
3. **A path is one answer.** A learned gradient from a metamer to reality reaches one photo from one metamer; where many
   photos fit a metamer, training pulls it to their mean: averaging, hidden in the loss. The conditional lens puts the
   noise on the photo's side, the diffusion model's own working variable, and the real metamer is the condition,
   never noised: every run from a fresh noise is another drawing. (This is not the synthetic noise struck on 12-14,
   which stood photos-plus-noise in for metamers.)
4. **A warp cannot finish.** It moves pixels and cannot add what the twin is blind to; without the fade (dropped as an
   average) the path ends at the warped metamer, not the photo.

What would change it, a test: the round trip's two numbers. If a metamer differs from its photo mostly by displacement
(how far large, what it leaves near a photo's own), a warp lens has something to learn and becomes a variant, judged
by two-way identification, never by the deformation. If mostly by what a warp leaves, the path teaches little. The
intermediates of 12-14 are held until then.

His worry: *"I'm worried that we can't train this without examples. You can't just make a cartoon to reality
transformer without providing examples of intermediaries can you?!?"* The diffusion model makes its own
intermediates: each training pair (metamer m, photo x) is shown at a noise level t, the photo noised, `y = x + noise
of variance t`, the network given (y, t, m) to give back x; across t, y runs from pure noise to the photo, every step
between noise and reality, paired with the real metamer. Sampling walks down the same levels from noise, the metamer
the map at every step: the lens never jumps from cartoon to photo. The published record trains from endpoints alone:
SDEdit turns stroke paintings into realistic pictures with no pairs and no training, the prior only (Meng et al. 2022);
ControlNet learns sketches, scribbles and edges to photographs from pairs alone, robust under 50,000 pairs and working
at 1,000 (Zhang et al. 2023); pix2pix, Palette and SR3 likewise (pairs, no intermediates). The real risk is alignment:
those conditions sit where their photo's edges sit, and a metamer's strokes are displaced, by how far the round trip
measures (scribbles show ControlNet takes loose alignment). His worry is tested first and cheaply: SDEdit with the
pretrained lens, no training, on the round trip's metamers (rung 1); then the fine-tune's learning curve. If endpoint
pairs fail, his intermediates return as a variant.

**Compute (Doug: *"We do have the right to use compute from the lab. I have permission. But we have to do it right.
Why is David's computer too slow?"*).** David Lipshutz's box is not slow: its RTX 5080 (~56 TFLOPS fp32, maker's sheet) out-computes any one of the
lab's cluster cards (3 V100 ~16, A40 ~37, L4 ~30), and batch 64 already fills it. It is one card, shared with the
twins' training. The cluster adds cards side by side: a job a card in the namespace `doug` (the lab's
`minion-mcl-gpu.yaml` pattern), no database and so no password, our environment as an image built from our lock in
the lab's registry (asked of Ming first, a write to shared infrastructure), files under his folder only and removed
after, the record committed; the quick path held by the pipeline's path check on each card (the V100 untested); his
yes, with size, before each job. The first job measures one card.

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
- **Many students, every one kept.** Run the lens from several noises; the spread is his art class. (The median that
  stood here is struck: *"the median of artwork?"*, 2026-12-14, and no averaging, 2026-12-15.)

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
