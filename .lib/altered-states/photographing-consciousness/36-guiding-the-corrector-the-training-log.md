# Guiding the corrector: the training log

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Why this log

Doug, 2026-12-16, 17:17: *"David said this uses engineering tricks, so I think you can guide it. Take notes somewhere, so
we can abstract the process to see if we can get it in one shot if it works"*. Every round of training the corrector
across photos, and every change between rounds, is an entry: what changed, why, its published source, what it did -
by eye first (the eight pairs, [chapter 31](31-the-metamer-anomaly-detector.md)), then in numbers. The last section is
the one-shot recipe as it stands: what we would run from the start, in one go, if the guided version works.

The code: `src/analyses/metamer-anomaly-detection/corrector_across.py` (`lemur.py --steps corrector-across --level rounds`,
`--resume` continues a round). The research behind the choices: [chapter 35](35-training-the-corrector-researched.md).

## The fixed parts

- **The set** (across.py, plan 2a117c0706e4): the twin's 4,873 training trials before DOI, a metamer each (the five
  seeds together, Cobos's recipe from the grey blank, 1,000 steps, DOI 0, own knobs), and 19 TV-L1 warp-and-dissolve
  states from each to its own photo (a = 0.05 ... 0.95): 97,460 pairs. Validation 100 photos (the decision set); test
  100 photos, 992 trials before DOI and 971 after (never in training; eight pairs followed as the sanity check).
- **The model**: Guth, Kadkhodaie & Simoncelli's grey ImageNet64 energy model (bias-free UNet), every weight trained;
  frame 40 x 64 (the twin's 36 x 64, two grey rows above and below), one grey axis (the monitor's levels on 0-1).
- **The loss**: InDI - the state in, its photo out, squared error; the state told the noise level typical of its a (the
  training states' median distance to their photos).

## The rounds

### Round 1 (run-20261216-1637, from 16:40, 50 minutes)

- **Settings**: Adam 2e-5 after 200 warm-up steps; batch 128; EMA 0.999 (every read through it); gradient clipped to 1;
  TF32; the whole pool on the card. No noise on the path.
- **Speed**: 0.30 s a step on the RTX 5080 (batch 64 had been 0.145: no gain in pictures a second from the larger
  batch).
- **Step 0** (the pretrained model, nothing learned): explodes on metamers at the told level (median distance 2.85;
  the one-photo corrector's loss began at 85 for the same reason) - a wild floor, gone within hundreds of steps.
- **Step 4,000 (20 minutes)**:
  - By eye (Doug's reading, then mine): before DOI the restorations draw real parts of the photo in their places,
    soft - the sunglasses' nose between the lenses, the mountain's horizon, the dog's white body, the lemur's dark
    surround. After DOI they draw parts the photo does not have (4152: one dark lens with a streak, no nose) or grey
    haze where the metamer held nothing. A selective blur, *"an eraser that leaves the most plausible real part"*
    (his): sharper than any blur of the metamer where the part is real; the rings of the clock blurred away.
  - Numbers: distance to its photo as made -> restored, validation 0.174 -> 0.124, training 0.169 -> 0.120 (no gap: not
    memorising), test before DOI 0.172 -> 0.124. Like for like by how well each held its photo, DOI+ came back as DOI-
    does (held most 0.097 against 0.101).
- **Step 8,000 (41 minutes)**: the one call has plateaued - validation 0.126 (0.124 at 4,000), training 0.120. By eye
  4,000 and 8,000 are nearly the same pictures (the dog's edges a little cleaner, the horizon a little firmer); DOI+
  unchanged.
- **What it taught**: the one call is the average of the photos a metamer could be, so it blurs by construction; the
  structure that survives is the plausible part; without noise more steps only refine the average.
- **The known answers, read (18:10, the curve page at step 4,000).** Three things the distance panel hides:
  1. **The distance has stopped discriminating.** Train, validation, test before DOI and test after DOI all land at
     0.12-0.13, and like for like the after-DOI trials come back as near their photos as the before-DOI ones (0.097
     against 0.101). A picture pulled toward the mean photo is near every photo; the ruler reads where along the way,
     never whether (chapter 30), so by the ruler there is no anomaly at this checkpoint. **Call that null.** What
     separates after DOI from before is content, read by eye in the draws (the clock's ringed disc, the checker on the
     glasses), never a number.
  2. **Nearer, but less its own.** Own photo first among the 100 validation photos: 0.28 by the one call, 0.47 by the
     draws, against about 0.6 for the metamers as made (chapter 31's plain difference on the test trials). The one
     call moves a metamer toward *a* photo more than toward *its* photo; the draws hold its identity at the as-made
     level and no better. This is the regression to the mean chapter 35 predicted, measured.
  3. **A planted anomaly half survives**: the disc comes through at 0.35 (one call) and about 0.5 (draws). The
     corrector erases about half of a known change at this stage; whatever it erases of DOI's change is erased by the
     same amount. The curve is the instrument's description; it goes beside any DOI+ picture.
  The reading changes the stop rule (below): distance alone is satisfied by a blur toward the mean photo, so the
  stop-read on held-out DOI- is own photo first rising, with distance falling.

### Round 2, changed before it ran: the 2x network with noise (run launched when round 1 pushed, about 17:50)

Doug, 17:20-17:25: *"We don't want the blur. We want it to try to make something a bit more crisp even if it fails"*;
*"push the network to produce something higher resolution"*; *"We want to see a more photograph-like target. Higher
resolution - we feel like we see in WAY higher resolution than we actually do"*; *"This thing was trained already. I am
surprised it can't do something more interesting out of the box"*.

- **The target at 72 x 128** (imagenet_v2_gray-2x; block-averaged by 2 the files are the 1x photos exactly, checked again
  at the run's start against the twin's own photos); every input upsampled x2 bicubic on the card (SR3's practice);
  frame 80 x 128; batch 32; begun from round 1's network (`--level rounds2x --scale 2 --start-from rounds`).
- **Noise on the path, 0.05** (InDI), the draws with the same noise.
- **SDEdit** on the pairs at 0.3 and 0.5 (Meng et al. 2022; the model's own sampler, crisp by construction), and once
  with the untouched pretrained model: what it does out of the box.
- **The light read** every 3,000 steps; 55 minutes, then the pictures for the meeting.

- **Launched** (run-20261216-1728, from 17:29) from round 1's kept checkpoint at 8,000 steps (round 1 stopped there: the
  one call had plateaued). The 2x photos passed their known answer against the twin's own photos (largest difference
  0.0000). Two bugs of mine cost ten minutes (a name shadowed twice).
- **Out of the box** (the untouched pretrained model, SDEdit at 0.3 and 0.5): it does not turn metamers into photos; it
  sharpens the metamer, the twin's strokes taken as image content, with grain. After DOI that renders the patterns
  crisply - the clock's concentric rings as sharp rings, the sunglasses' checker as a sharp checker. A renderer of
  patterns, not a corrector: the correction is our fine-tune's.
- **Round 1's network read at 2x, before 2x training**: the noisy draws are already crisper than the one call (the
  mountain before DOI: a jagged ridge under a bright sky); after DOI the draws keep the anomalies sharp. SDEdit from
  the fine-tuned network is speckle (the fine-tune dulled its plain-noise denoising; the noise training should restore
  it).

- **2x step 3,000 (17:47; 0.3 s a step at batch 32)**: the one call still blurs (validation 0.135 -> 0.133); the noisy
  draws do not - before DOI they draw edges and parts (the mountain's lit sky over a defined ridge, the dog's upright
  body, the clock's textured disc, the nose between the lenses); after DOI they commit to the anomaly crisply (the
  clock's arc around a ring-textured disc, 4152's sharp dark checker on the glasses, 4155's checkered band and two
  blobs). SDEdit from the fine-tuned network is speckle (left out of the figure). Steering: judge by the draws; at 12,000
  the showcase (three draws a pair on a grid twice as fine, large, bicubic) for the meeting.
- **Doug on the frame of the work (17:40-17:47)**: the corrector is the brain's filling-in - *"We need it to interpolate.
  We are effectively trying to build a microscope. But the metamer already had lost resolution. It was never
  invertible. Changing the image size is just increasing the amount of air in the balloon"*; the guessing works because
  photos come zoomed in and out (textures repeat across scales: Field 1987, Ruderman 1994, Glasner et al. 2009). So the
  2x reads also measure fidelity at the activity's resolution (averaged down to 36 x 64): evidence there, the prior's
  rendering beyond.

- **The canonical figure (his, 17:52)**: *"Make the images simple ... Choose one representative of each (21 images? 7
  real photos, 7 DOI- restored, 7 DOI+ restored) and make that the canonical thing to show David"*; *"We have to keep
  training"*; *"No need for a deck, just produce images"*. The rule, fixed before any look: for each of the seven
  standard test photos, the trial before DOI and the trial after DOI whose metamer as made is the median distance from
  its photo at the activity's resolution - typical, chosen by the input alone; restored = the network's first draw
  (corrector_across --read-only --showcase-at STEP --canonical). Made near the meeting, training resumed after.
  **Fair as an exemplar on four conditions** (Doing Science: an example is a result if it is exemplary, with its
  population beside it): the photo's population number beside each row (own photo first among the 100 for its
  before-DOI trials and its after-DOI trials, restored); the first draw shown only after the draws are seen to agree on
  the parts (round 2's draw 1 and draw 2 agree row by row at step 3,000); one grey axis, the monitor's range, as the
  pairs pages; and a one-line reading per row in words, what the before-DOI restoration recovers of the photo and what
  the after-DOI restoration draws that the photo lacks, never "anomaly" as a caption. Fairer, if there is time: the
  after-DOI trial matched to the before-DOI trial on its as-made distance (the like-for-like of the numbers), so that
  what remains between the two columns is DOI's change of content, not of amount. The 2x pictures carry two things:
  what survives averaging down to 36 x 64 is evidence from the activity; the rest is the prior's rendering (his: "air
  in the balloon"), and David is told which is which.

- **2x step 6,000 (18:04) and the diagnosis**: the pictures much as at 3,000. The loss had been flat at about 0.017
  since step 1,000 and the validation one call at 0.133; own photo first among the hundred 26% by the one call, 44% by
  InDI, against 53% for the metamers as made - the network washes out what makes each picture itself. Mine: it trains
  mostly on states near the photo (19 of every 20 pairs) but is read at the metamer (InDI weights the degraded end).

### Round 3: the 2x network, half of every batch from the raw metamers (run-20261216-1806, from 18:07)

- **Change**: `--metamer-share 0.5` (half of each batch drawn from the training metamers at a = 0), begun from the 2x
  round's kept checkpoint at 6,000; everything else as round 2 (noise 0.05, batch 32, Adam 2e-5, EMA 0.999).
- **The canonical read, steered on validation**: the DOI+ trial matched to the DOI- trial on how far each started from
  its photo (so the rows differ in what DOI drew, not in how much image was lost); the told level (x0.5, 0.75, 1)
  chosen by how often one draw of each validation metamer finds its own photo.
- **My background reading (Doing Science against tonight's work)**: by the ruler there is no separation yet - like for
  like DOI+ comes back as near its photo as DOI-, and a planted change survives about half; what separates DOI+ is
  content read by eye in the draws. The stop rule tightened: stop when held-out DOI- stops coming closer AND own photo
  first stops rising.

### Round 3's result and the evening's decisions (18:26-19:00)

- **No visible change from the metamer share** (3,000 and 6,000 steps); own photo first 27%. Over all rounds the
  network had about 20,000 steps (8,000 at 1x, 12,000 at 2x) and had stopped improving since round 1's 4,000 - the loss
  flat from round 2's step 1,000. Doug: *"I am worried you are doing nothing"* - fair: steps were added without a test
  that each change worked.
- **The told-level test (run-20261216-1850)**: own photo first on the validation photos 27% (one call), 56% / 50% / 45%
  (one draw told x0.5 / 0.75 / 1; the metamers as made 53%). At x0.5 the draw keeps most of its input (the metamer with
  grain): identity and photo-likeness pull apart, so neither alone is the anchor - both are read together from now on.
- **The figure for David**: five columns (the photo; before DOI as made, restored; after DOI as made, restored), six
  photos, round 3's step 6,000, the first draw (pages/checkpoints/for-david-5-columns-round3-step006000.png).
- **His direction for the night**: *"We will at least need 100K right?"*; *"You need to generate new training images as
  you go ... aim for that photorealistic construction even with artifacts ... lifting it out of blur slowly"*; *"We
  just need a LOT of generalization first"*; then the test photos' trials before DOI after 100K (*"we don't reconstruct
  images of things we haven't seen to this degree"*; held-out two a photo, DOI+ never).
- **The overnight chain (launched after the seeds, about 20:05)**: each seed alone in the pool (24,365 more metamers,
  run-20261216-1853); the metamer as a second input (`--condition`, zero-initialised); the generative share 0.25 with
  noise up to 0.3, then 0.6, then 1.0 (rounds C1 2 h, C2 2 h, C3 3 h, each resuming the last); a 20-step smoke first.
  About 85,000 steps, 105,000 in all by morning.

### Round C1: the metamer as a second input, the generative share to 0.3 (run-20261216-1952, from 19:56)

- **Smoke passed** (20 steps); the pool with each seed alone 584,760 pairs, 3.6 GB; the card at 15.7 of 16 GB.
- **Step 3,000 (20:13)**: before DOI the draws cleaner and more photo-like (the mountain's clean sky over its ridge, the
  dog's sharp upright body, the clock's pale discs, the lemur's eye with a highlight); after DOI, where the metamer held
  no image, the draws come back nearly empty grey (2588, the beetle, the dog) and where it held a changed image they
  commit to the change (4152's single lens, the clock's crescent). The conditional samples still grainy - the generative
  end has had 3,000 steps at low noise. CORRECTED (20:42): I called the one call's after-DOI move (0.201 -> 0.212) "the
  first separation by a number"; in the light read the test medians are over the eight pairs' trials alone (n 8), and at
  6,000 it moved back (0.205) - no number speaks to separation in these rounds; only the pictures do.
- **Step 6,000 (20:30)**: much as 3,000; the before-DOI draws keep their photos' layouts, the after-DOI draws empty
  where no image was held and committed where a changed one was; a faint grid texture in some draws (to watch).
- **Step 12,000 (21:01; pages/checkpoints/roundC1-2x-conditioned-step012000-pairs.png)**: by eye nearly the 6,000
  pictures - before DOI the same real parts (the mountain's sky over its ridge, the dog's upright body, the clock's pale
  disc, the sunglasses' pale lower face); after DOI empty grey where no image was held, the clock's ringed disc and
  4152's single dark lens where a changed one was; the control (the lemur 2597) the same striped patch both sides. The
  grid in some draws not growing; SDEdit still speckle. C1 has stopped learning from the pool.
- **The one call by step (light read)**: validation 0.1354 (0) -> 0.1371 (3,000) -> 0.1387 -> 0.1375 -> 0.1390 (12,000);
  training 0.127-0.130. Flat: the conditioning and the generative share move the draws, not the average.
- **Step 24,000, its end (22:06; pages/checkpoints/roundC1-2x-conditioned-step024000-pairs.png)**: by eye as at 12,000;
  validation one call 0.1391; SDEdit at 0.5 blows out (its generative end trained only to 0.3). Stopped after its 120
  minutes; C2 stopped as it began (22:06:18), C3 never ran - superseded by the annealing below. This page is the night's
  baseline.

### Doug's direction after the meeting (20:50-21:00)

- *"David thought it was cool."* Then: *"we need many many many more - hundreds of thousands ... what we want to show is
  that we feel the network can always generate a natural response, even if a dog ends up looking like a hand. And then
  we introduce the DOI- test data directly, and go back and forth with not those, those, so it can't memorize"*; *"So
  that we get the network to a place where it knows the images, but knows them as quantized by its representation
  primitives"*.
- On more photos: *"I don't know if we neeed to go into imagenet ... can we just reuse our pool ... But do it as a
  simulating annealing?"* Then his training paradigm: *"Bring the test images in first, but the ones that really look
  close to real based on our interpolation. Then show a lot of repeat images the network has already seen to bring it's
  memorization down. Then show ones that are closer to the metamers. Then bring memorization down. Then show both of
  those. Bring down. Then show a new rung. Bring down. Then show all three ..."*; *"That's what seeing is like. I come
  back to the same images in a loop. I live in a house"*; and *"OR rather, what is your take?"*.
- **The take the session gave (20:58)**: agreed, with one change (the cool-downs as long as a thermometer says), and it
  built the schedule nearly to the letter. Its footing: interleaving new items with replay of the old is how a slow
  learner takes them in without overwriting (complementary learning systems: McClelland, McNaughton & O'Reilly 1995),
  ordered easy first (Bengio et al. 2009).
- **My take (21:20, after he asked whether I had read the list as his recommendation)**:
  1. Right: the interleaving (the build mixes inside every batch, half test states and half the pool), and the timing -
     C1 is flat from 6,000 to 12,000, so more steps on the same 4,873 photos will not buy the generalization he wanted
     from 100K.
  2. The replays do not bring memorization down; they keep the pool from being forgotten. Whether a trial's own memory
     fades while its photo stays is what the gap is for, and the gap is blind to it until rung 5 shows the metamers.
  3. The gap measures the wrong memorization. What he paused at 14:00 was a corrector that draws the photo whatever it
     is given (DOI+ 4156, barely holding the face, back as the crisp photo). The check for that is chapter 32's own,
     DOI- only: the 100 validation photos it never saw, restored - are they pulled toward the test photos it now knows?
  4. The order of rungs will likely matter less than the dose (curricula help little in ordinary training, mainly when
     the budget is short or labels noisy: Wu, Dyer & Neyshabur 2021); a result will not show the order was why.
  5. It leaves his other goal (*"always generate a natural response, even if a dog ends up looking like a hand"*): the
     draws are soft grey layouts, SDEdit speckle; the generative share goes only to noise 0.6, C3's 1.0 dropped.
- **His answer (21:28)**: *"Please continue training"*; *"I want you to start working in my training paradigm"*. I had
  framed his list as a thought and set my take beside it as changes; it is his paradigm, and the work is done inside it.
  So: his schedule as given, then his "..." as he said it elsewhere - *"go back and forth with not those, those"* -
  every rung and the replay in turn until the time given runs out, the night ending on a replay
  (`--back-and-forth`). My points above stay what they are, readings of the instrument, never changes to his design;
  the pulled-toward-a-test-photo read waits for the morning, from the kept checkpoints.

### The annealing (run-20261216-2102-anneal-from-c1, queued behind C1)

- **Rungs** down each test trial's TV-L1 path to its photo: a 0.8-0.95 (nearly the photo), 0.55-0.75, 0.3-0.5,
  0.05-0.25, then the metamer itself (a = 0).
- **The schedule**, 18 phases: rung 1, replay, rung 2, replay, rungs 1+2, replay, rung 3, replay, rungs 1-3, replay,
  rung 4, replay, rungs 1-4, replay, the metamers, replay, all five, replay.
- **A shown phase**: 2,000 steps, half of each batch from the shown rungs' states, the rest the pool as in C1 (a quarter
  of the batch raw metamers, a quarter the generative end, now to noise 0.6).
- **A replay**: the pool alone, at least 2,000 steps, then checked every 1,000 and ended when the gap is back to what it
  was before any test trial was shown, stops closing, or at 6,000 steps.
- **The thermometer (the gap)**: held-out minus trained test trials before DOI, the one call's median distance to the
  photo (EMA weights). Before anything is shown both are unseen, so their gap is the instrument's own; above it, the
  network is remembering the shown trials rather than knowing their photos.
- **Held out**: two trials before DOI a test photo (200), the eight pairs' own first - so the pairs pages stay a read of
  trials never trained. **DOI+ never trains.** The other 792 trials before DOI are shown, with 15,048 path states.
- **Begun from** C1's EMA weights at its last checkpoint; one smoke first (phases of 4 steps), then the schedule; at
  184 steps a minute it takes about 3.5 to 7 hours by how long the replays run.
- **To watch**: by eye, do the held-out DOI- restorations of the test photos gain real parts of the photo as their
  photos' other trials are shown (the network knowing the photo), while the DOI+ restorations do not gain them where
  no image was held? And does the gap fall back each replay?

### The pre-flight and the relaunch (21:33-22:01): run-20261216-2200-anneal-back-and-forth

- **Why a pre-flight**: the annealing runs unattended all night, so before it began four reviewers read the exact code
  the box would run (2dabdb30e) and the box itself, each on one question, each checked by an adversarial verifier
  (Doug, 21:38: *"really take care of context if you will be out here ... give accomplishable tasks and you do the
  research to make sure you give everything needed. If things don't work, you decide"*).
- **Sound, on the box's real catalogue**: 200 trials before DOI held out, two a test photo, the eight pairs' all among
  them; 792 shown, 15,840 states (792 metamers and 19 TV-L1 states each: rungs 3,168 / 3,960 / 3,960 / 3,960 / 792);
  every state trained toward its own photo, conditioned on its own metamer; no trial after DOI and no validation photo
  anywhere in training; the gap's two sets what they claim; about 460 MiB to spare on the card.
- **Fixed** (d521b06c8):
  1. The shown half had overwritten the raw metamers' quarter of each batch, so shown phases trained almost nothing at
     a = 0, where every read and the gap are taken (round 2's lesson). Now rows 0-7 the raw metamers, 8-23 the shown
     states, 24-31 the generative end.
  2. A shown set draws each of its rungs equally (*"Then show both of those"*); by count the metamers, one state a
     trial, had been 5% of "all five".
  3. His "..." (*"go back and forth with not those, those"*): after the 18 phases every rung and the replay in turn
     until the time given, the night ending on a replay (`--back-and-forth --minutes 660`); the run had stopped after
     phase 18, the card idle from about 02:00.
  4. A run without `--anneal` died at its first step (`phase_start` unbound).
  5. The launcher matches only the python processes (its patterns could have matched a check-in's grep, and then C2
     would have trained beside the annealing), stops waiting if the overnight chain ends without C2, and starts from
     C1's newest checkpoint that loads.
- **Known and left as designed**: before rung 5 the shown trials' metamers are never trained, so the gap cannot see their
  memorisation and the early replays end at their 2,000-step minimum.
- **The smoke passed (22:06-22:09, 3.1 minutes)**: rung 1, replay, rung 2, replay, each end gauged and read. **The
  night began 22:09** from C1's 24,000: 792 shown, 15,840 states, 200 held out; the gap before any was shown +0.0052.
- **Launched 22:01** from d521b06c8: waits for C1's end (24,000, about 22:06), stops C2 as it starts, a smoke (phases of
  4 steps), then the night. Each phase end writes the pairs page (`pages/corrector-across-anneal2xc-pairs-<step>.png` in
  the run's worktree); each is brought home as `pages/checkpoints/anneal-2x-phaseNN-<name>-stepNNNNNN-pairs.png`.

### The night, phase by phase (run-20261216-2200-anneal-back-and-forth)

Each line: the phase and what it showed; the one call's median distance to the photo (validation = the 100 photos never
shown, training, the eight held-out pairs before / after DOI, n 8 each); the gap (held out - shown test trials before
DOI; before any shown +0.0052); my reading by eye; the page in pages/checkpoints.

- **Start (step 0 = C1's end)**: validation 0.1391, training 0.1280, pairs 0.1431 / 0.2052.
- **Phase 1, rung 1 (a 0.8-0.95), step 2,000 (22:21)**: validation 0.1427, training 0.1268, pairs 0.1421 / 0.2092; gap
  +0.0030. By eye as at C1's end - rung 1 teaches the photos from states that are nearly the photo, not the way there
  from a metamer. The photos never shown moved farther (0.1391 -> 0.1427): what the replay is for.
  anneal-2x-phase01-rung1-step002000-pairs.png
- **Phase 2, replay, step 4,000 (22:32)**: validation 0.1410, training 0.1271, pairs 0.1430 / 0.2048; gap +0.0046, under
  the baseline, so it ended at its 2,000-step minimum. By eye as before. The replay brought the never-shown photos back
  only half way (0.1427 -> 0.1410). anneal-2x-phase02-replay-step004000-pairs.png
- **Phase 3, rung 2 (a 0.55-0.75), step 6,000 (22:43)**: validation 0.1426, training 0.1231, pairs 0.1443 / 0.2093; gap
  +0.0050. By eye as before: rungs 1-2 are more than half photo and do not reach the held-out pairs, read from their
  metamers. anneal-2x-phase03-rung2-step006000-pairs.png
- **Decided (22:35-22:43), and relaunched at phase 4 as run-20261216-2239-anneal-replay-validation (2e296ebe6)**:
  1. *A replay lasts until the photos never shown are back* (`--replay-validation`): each rung pushed them away (0.1391
     -> 0.1427, 0.1410 -> 0.1426) and a replay ended by the gap, blind to this before rung 5, brought them back half
     way. Now a replay ends only when the gap rule holds and validation is within 0.001 of 0.1391 or stops improving,
     else at 6,000 steps - his "bring its memorization down", read where it shows.
  2. *The canonical demonstration at every phase end* (Doug, 22:35: *"We had an 18 image canonical demonstration of
     performance. you haven't found a principled way to restore yet. Why not? If you don't have that, how can you
     train? ... Are you expecting the blurrier ones to become clearer with more training? Have you started introducing
     the test image metamers yet"*). The principled restoration is InDI's own iteration as trained - from the metamer, on
     the training's grid of 0.05, told the level the training paired with each a, its path noise - and the 18 pictures
     (six pairs: photo, held-out trial before DOI, trial after DOI) are made through it, fixed noise, at every phase end,
     so a change between phases is the network's alone. My failure until now: five reads on every page (the one call,
     two draws on a coarser grid, SDEdit), and the last session choosing among reads by a score.
  3. Started from the first night run's network at 6,000 (its phase 3 end), at phase 4, the baselines carried (gap
     +0.0052, validation 0.1391), level anneal2xc2.

### C1 broke the draws; the annealing restarted from round 3's network (22:45-22:51)

- **Found** while answering his questions (22:35), by comparing like for like: the figure David saw was cropped from
  round 3's pairs page at 3,000 (draw 1, InDI on the 0.1 grid), and on that same read tonight's network - C1's lineage -
  draws grey, low-contrast versions: no lemur face, no beetle stripes, the clock a vague blob before DOI; after DOI the
  clock's rings, 4152's checkered lens and 2588's light figure, all crisp in round 3, faded toward grey. The numbers
  agree and are worse: **own photo first among the 100 never-shown validation photos by InDI, 0.47 (round 1), 0.44-0.45
  (rounds 2-3), 0.15 -> 0.12 through C1** (9,000-24,000; the metamers as made 0.53). C1 (the metamer as a second input,
  the generative share, each seed alone) cut the draws' identity by three quarters. Its log watched only the one call's
  distance, which stayed flat; the column that fell was never read. My guess at the cause, untested: each seed's
  metamers, which hold less of the image, were 83% of C1's pool.
- **Decided**: his annealing from round 3's network (rounds2xm@6000, the one David saw) with round 3's recipe (2x, noise
  0.05, half of each batch raw metamers; no metamer channel, no generative share, no single-seed metamers), his schedule
  from rung 1, replays until the never-shown photos are back, the 18-picture demonstration at every phase end:
  **run-20261216-2250-anneal-from-round3-b** (00eba59b6), level anneal2xm, 620 minutes. Its baselines: validation 0.1343,
  the gap +0.0008 (C1's lineage: 0.1391, +0.0052).
- **My error on the way**: the first relaunch's launcher gave pkill an -E flag it does not take, so the C1-lineage run
  was never stopped and the new smoke ran out of the card's memory (22:49); stopped by its process id, relaunched 22:50.
  The C1-lineage annealing ran phases 1-3 (to 6,000) and phase 4 for minutes; its pages stay as the record.

### The night from round 3's network, phase by phase (run-20261216-2250-anneal-from-round3-b)

Each line: validation one call (the 100 photos never shown); own photo first among them, as made / one call / InDI; the
gap; my reading of the 18-picture demonstration by eye. Pages: pages/checkpoints/anneal-r3-phaseNN-<name>-stepNNNNNN-
{figure,pairs}.png.

- **Start (round 3's network, rounds2xm@6000)**: validation 0.1343; own first 0.53 / 0.27 / 0.41; gap +0.0008. By eye
  (InDI as trained): before DOI real parts of each photo - the lemur's face and eye in its dark surround, the mountain's
  sky over its ridge, the beetle's striped body, the clock's rimmed face, the sunglasses' lower face, the dog's upright
  body; after DOI what the photo lacks, crisply - 2588's light figure, the mountain broken into a dark blob, the
  beetle's stripes lost, rings across the clock, a dark checkered band over the glasses, the dog's body broken.
- **Phase 1, rung 1, step 2,000 (23:05)**: validation 0.1340; own first 0.53 / 0.28 / 0.43; gap +0.0003. By eye the same
  pictures: rung 1 does not reach the held-out trials. Unlike C1's lineage, rung 1 did not push the never-shown photos
  away (C1's: 0.1391 -> 0.1427).
- **Phase 2, replay, step 4,000 (23:17)**: validation 0.1348 (back within 0.001), own first 0.53 / 0.28 / 0.41; gap
  -0.0012; ended at its 2,000-step minimum. By eye the same 18 pictures as the start, to the stroke.
- **Phase 3, rung 2 (a 0.55-0.75), step 6,000 (23:29)**: validation 0.1360, own first 0.53 / 0.28 / 0.42; gap -0.0022;
  training 0.1262. By eye unchanged. Rung 2 nudged the never-shown photos away (+0.0012); phase 4's replay must bring
  them back within 0.001 of 0.1343 before it ends.
- **Phase 4, replay, step 9,000 (23:44)**: validation 0.1360 (0.1361 at 8,000), own first 0.53 / 0.27 / **0.44**; gap
  -0.0015; training 0.1244. Ended after 3,000 steps because validation stopped improving, not because it came back. The
  anchors part a little: the one call's distance on the never-shown photos sits 0.0017 above where it began while
  identity by the principled read rose; I weigh the principled read and go on. By eye unchanged.
- **Phase 5, rungs 1+2, step 11,000 (23:56)**: validation 0.1355, own first 0.53 / 0.28 / 0.43; gap -0.0007; training
  0.1241. By eye essentially unchanged (the mountain's sky perhaps a touch more textured).
- **Phase 6, replay, step 14,000 (00:11)**: validation 0.1357, own first 0.53 / 0.30 / 0.43; gap -0.0007; ended after
  3,000 steps (validation stopped improving). By eye unchanged.
- **Phase 7, rung 3 (a 0.3-0.5), step 16,000 (00:22) - the first visible change**: validation 0.1353, own first 0.53 /
  0.29 / 0.44; the gap +0.0009 (from -0.0007: the shown trials now restore a little better than the held-out ones, the
  memorisation the next replay is for). By eye every restoration crisper, higher in contrast, finely textured where it
  was smooth blur: before DOI the mountain's textured ridge under a cloud-bright sky, sharper beetle stripes, clock face,
  lower face and dog's edges, the layouts unchanged; after DOI the anomalies sharpened with them - 2588's light figure
  now a distinct small figure, the clock's rings crisper, the checkered band over the glasses textured. His anchor: the
  resolution of what we already see goes up. Open: how much of the new texture is the photos' and how much the network's
  grain - the next phases tell.
- **Phase 8, replay, step 19,000 (00:39)**: validation 0.1357 (stopped improving), own first 0.53 / 0.29 / **0.45** (the
  night's highest, round 3's own best); the gap back to 0.0000. By eye the replay took back part of rung 3's sharpness -
  the pictures sit between phases 6 and 7, the clock's rings still crisp. The sharpening is partly a transient of being
  shown the test states, and the replay brings it down; whether each cycle keeps a little more is the question for
  rungs 4 and 5.
- **Phase 9, rungs 1+2+3, step 21,000 (00:49)**: validation 0.1376, own first 0.53 / 0.29 / 0.44; the gap -0.0015. By eye
  the crispness is back, about as after rung 3 (the textured ridge, sharp beetle stripes, 2588's distinct light figure).
  The cycle so far: each shown phase sharpens, each replay smooths part of it back; phase 10 tells whether more is kept.
- **His direction (00:50-01:00)**: *"It's getting good! But we still haven't added enough so that our DOI- tests come out
  photorealistic"*; *"You want to converge on some form of resolution in the DOI- tests"*; *"keep adding more in a two
  steps forward, one step back fashion, until photorealism is there. It might need to be 1.5 steps forward, 1 step
  back... I'm not sure how to get it to converge"*; *"You might drive it closer and closer to photorealism each time
  instead of capping. As long as you go back down after"*; *"This is simulated annealing right? That's what I think I
  am doing. It causes abstraction"*.
  - The dose: a shown phase had given each test photo about 300 presentations (2,000 steps x 16 rows / 100 photos); the
    one-photo corrector that drew its photo crisply had hundreds of thousands.
  - My answer on annealing: in the strict sense (Kirkpatrick, Gelatt & Vecchi 1983) simulated annealing is an optimiser
    that accepts worse moves with probability exp(-dE/T) as T falls; his schedule's published name is interleaved replay
    (complementary learning systems: McClelland, McNaughton & O'Reilly 1995), and that theory is where "it causes
    abstraction" comes from - the shared structure is learned, the item-specific fades (sleep replay builds schemata:
    Lewis & Durrant 2011). Annealing's shape is the heat-cool cycle (re-annealing: Ingber 1989), and it converges only
    if the temperature falls across cycles; here the temperature is the learning rate.
  - **Built and launched as run-20261217-0059-anneal-forward-closer (26d803efb), at phase 11 from phase 10's end**:
    a step forward shows the test states with three quarters of each batch and runs until the 200 held-out trials before
    DOI stop coming closer to their photos by InDI as trained (checked every 1,000 steps after 2,000; safety limit
    20,000); the step back runs until the never-shown photos are back and the gap closed; when a step forward gains less
    than 0.0005, the rate cools x0.7 (floor 2e-6); every phase end logs the held-out distance, the rate, and how far the
    canonical restorations moved since the last (convergence). Then back and forth until about 09:30.
  - **His correction (01:01-01:05)**: *"Well no, keep creating innovation if you can. You might start averaging in
    different weights across trials involved? Playing slightly with the knobs as long as you do the edge analysis in the
    prep report"*; *"I think replay is probably okay, but only if we have representations densely packed enough to
    scramble each other"*; *"So innovation as a form of cooling is good, and simulating annealing is literally heating
    and cooling"*. So the temperature is not the learning rate: heating is showing the test images, cooling is
    densifying the space around each test photo with new, sensible variety and replaying, so that the representations
    interfere and replay has to find what they share. Cooling by the rate came out before it ran: the takeover is
    **run-20261217-0103-anneal-forward-closer-b** (forward until closer, back until memorisation is down, no cooling),
    and the innovation is built next: (a) weighted averages of each test photo's shown trials in activity space, knobs
    averaged with the same weights; (b) the knobs moved slightly around each trial's own; the edges of both looked at in
    the prep report before anything trains on them; then the dense set joins the annealing's shown states.

### Heat to a peak, cool to a better trough (01:05-02:25)

- **His rule (01:05-01:15)**: *"Heat the thing enough to get close to the DOI- photorealism. Cool enough to destroy that
  though increase the photorealism from the last trough. Heat to get a little further in photorealism. Cool until you
  see improvements in the photorealism that looks more like the last form"*; *"You need to see restorations go back to
  being like the last trough but slightly more polished. You want to end on a trough. The trough being good enough is
  the halting condition"*. Built as `--trough` (a6811e590): a cooling ends when the 200 held-out trials before DOI,
  restored by InDI as trained, are nearer the last trough's pictures than the peak's and closer to their photos than
  the last trough's; otherwise at its cap.
- **The beetle (01:11)**: *"That beetle is a bad test beetle ... That beetle isn't held there"*. The figure's beetle is now
  its held-out trial 13, which holds the striped shell. Its ten trials were first drawn on the wrong axis (*"your
  contrast is off"*); that page is kept because he saw it, and redrawn on the screen's axis.
- **The innovation (01:17-01:30)**: innovate.py makes new metamers from each test photo's shown trials only: weighted
  averages in activity space (the mean, leave one out, 4:1 toward each trial, weights by re-evoke) and each trial with
  one knob up and one down by a quarter of the photo's shown range, 3,468 in all. The edges (run-20261217-0118, prep
  report slides 47-48): the mixtures are sensible metamers of their photos, often cleaner than one trial; the knob moves
  are barely visible; nothing blows out. The set is generating in run-20261217-0128; the cooling loads it when it lands
  (`--innovation`, half of each cooling batch).
- **The first trough run (run-20261217-0112, anneal2xm3)**: the rung-4 heat over-specified: by 3,000 steps the gap rose to
  +0.0120 and the held-out trials moved away, 0.1558 to 0.1627. His words then: *"Don't make it TOO hot, because the
  metal will melt and it will take a lot of cooling"*; *"But make it hot enough that the blade becomes significantly
  sharper"*; *"I imagine that the hot and cool steps will go up and up and up"*.
- **The growing run (run-20261217-0149-anneal-growing-b, anneal2xm4)**: from anneal2xm@24000 at phase 17, heats of all
  five rungs at three quarters of each batch, from 4,000 steps growing 25% a heat (at most 20,000), read every 2,000;
  coolings by his rule, growing alike, at most twice the heat. How far (InDI as trained, median distance to the photos):
  before any heat, DOI- 0.1558 and DOI+ 0.1863; at 2,000 steps of the first heat, 0.1537 and 0.1817.
- **Photorealism without the target (01:40-02:25)**: his *"photorealism is like a natural 1/f ... with surprisingly compact
  magnitude energy to phase complexity ... I bet something like that exists"* is global phase coherence, published as
  the sharpness index (Blanchet, Moisan & Rougé 2008; Leclaire & Moisan 2015). Ported in phase_coherence.py
  (cb350ff79), it reproduces the published values and falls with blur, grain and a faint grid in nearly every validation
  photo. It is blind to contrast by construction. NIQE refitted on our grey photos, and the power spectrum
  (photorealism.py, 59d88b295): the spectrum's height sees contrast; NIQE is noisier per picture. The trough rule also
  asks the held-out restorations to stay as photographic as the last trough (within 0.02 of the photo's index), so the
  troughs cannot ratchet toward a closer blur (6d71dc6c0).
- **Letting it run (02:00-02:10)**: *"Is it automated enough for you to potentially halt and let it run? You'd have to
  really trust your quantification and innovation generation"*. The steady phase is his *"oscillating DOI- at the same
  level of photorealism (up and down equally) ... until it all converges somewhere"*: once the troughs stop improving,
  the heat stops growing and each cooling lasts as long as the heat. The whole state is saved at every phase end, and a
  stopped run resumes, up to three times.
- **His functions are in the literature (02:15)**: he said *"I'm sure every function I am sketching for you is in the
  literature in some form as a training heuristic"*, and they are:
  - heats growing 25% a cycle: warm restarts' T_mult (SGDR, Loshchilov & Hutter 2017);
  - hot enough but not melting: the learning-rate range test (Smith 2017);
  - end on a trough, two steps forward and one back: best-so-far annealing (Boese & Kahng 1993) and Lookahead, titled
    "k steps forward, 1 step back" (Zhang, Lucas, Hinton & Ba 2019);
  - cemented in, not specific: memorisation giving way to generalisation in denoisers (Kadkhodaie, Guth, Simoncelli &
    Mallat 2024);
  - the innovation: manifold mixup (Verma et al. 2019);
  - the heat's three quarters: data annealing (Llama 3, 2024) and Ibrahim et al. 2024's 75/25.

  Not in print: the heat as a change of the data mix at a fixed rate with a cooling on the general pool alone, and his
  stop rule. The full table: the scratchpad's sword-table.md, to become a chapter.
- **The best trough kept (9e1a0ea79, anneal2xm6)**: the sweep found that the ratchet could slip, because a cooling that
  hit its cap became the last trough anyway. The published rule (Prechelt 1998; Boese & Kahng 1993; the trust region's
  rule, Conn, Gould & Toint 2000) is now built:
  - a cooling without his trough is undone: the network goes back to the best trough, and the next heat is 1.25 times
    shorter;
  - a cooling that ends on his trough is kept, and the next heat is 1.25 times longer;
  - a failed cooling after the shortest heat (2,000 steps) starts the steady phase.

  The takeover **run-20261217-0223-anneal-best** waits for the growing run's first trough, smokes the new path and a
  resume, then runs anneal2xm6 for 420 minutes from that trough. The steady takeover launched before it
  (run-20261217-0211-anneal-steady) was stopped while it waited.
- **Open, asked**: the published cooling also lowers the rate within each cooling and averages the troughs' weights (SWA,
  Izmailov et al. 2018). It waits on his word, because it averages weights (not pictures) and he has a "no averaging"
  rule.
- **How do I know? (02:30-02:50)**: *"you really need to be sure you are measuring like as if you had eyes"*; *"How do you
  know you understand what we need to have our anomaly detector? How do you know you can detect the possibilities"*.
  - **The known anomaly**: the bright disc every checkpoint plants on the never-shown photos survived at about half its
    strength all night (0.55 at the start, 0.54-0.59 through round 3's annealing, 0.53 halfway through the first growing
    heat): nothing erased so far. But the heat teaches the test photos, so erasure would show there first. Built
    `--disc-guard` (4f180009a): the same disc planted on the 200 held-out test trials before DOI at every check, and a
    trough refused if it keeps less of the disc than the best trough, beyond 0.05. The takeover became
    **run-20261217-0246-anneal-guarded** (run-20261217-0223-anneal-best stopped while it waited).
  - **The first peak** (growing run, step 4,000, 02:43): gap +0.0157, the held-out trials no closer in the heat's second
    half (0.1537 at 2,000 and 4,000). By eye before DOI a little crisper, the layouts unchanged; after DOI every anomaly
    still there. Page: pages/checkpoints/anneal-grow-phase17-heat-all-rungs-step004000-figure.png.
  - **The sharpness index against the eye**, on round 3's annealing figures (8 DOI- and 8 DOI+ held-out trials, each
    restoration's index as a share of its photo's): 0.09 at the start, rising to 0.21 at rung 3's peak (16,000, where
    the eye saw the first visible sharpening), falling to 0.17 after the replay (19,000, where the eye saw it take part
    back), 0.19 at 24,000. It agrees on the two big moves; it rose from 0.13 to 0.19 (9,000-14,000) where my eye saw
    nothing, and stayed at 0.17 at 21,000 where my eye saw the crispness back. So it guards against blur; it does not
    replace the eye. Its level says the restorations hold about a fifth of their photos' sharpness. Those were my
    readings by eye, not his.

### Photorealistic, not literal (03:00-03:55)

- **His correction**: *"DOI- shouldn't be literally restored. If it is, you haven't generalized ... it needs to be
  photorealistic in a trough"*; *"DOI+ should be photorealistic on the trough too. It should have converged, moving more
  than DOI- upon cooling, but not so much more. You have to avoid memorization. Photorealistic and literal are very very
  different. Chuck Close did not take a photo in his epic black and white self-portrait"*; *"your system should have an
  anomaly detector that, among two photorealistic things, discriminates DOI- and DOI+ in some sense. That's a proof
  against memorization"*; *"Is there a minimax argument? Both photorealistic, but easy to discriminate with LDA"*; *"You
  being able to run something unattended and you needing me to answer questions are in opposition"*.
  - Every trough rule until then asked for restorations closer to the photo: it rewarded the literal, which is
    memorisation.
  - **The minimax argument exists, in two pieces:**
    - **Photorealistic cannot be literal:** a posterior draw sits at exactly twice the MMSE squared error (the
      perception-distortion tradeoff, Blau & Michaeli 2018).
    - **Fisher's LDA is the minimax linear rule under a shared covariance**, his `Cov[r|p] = C` (the Minimax Probability
      Machine, Lanckriet et al. 2002), with worst-case accuracy at least k^2/(1+k^2), k = d'/2. A memoriser restores a
      photo's DOI- and DOI+ trials alike, so d' = 0.
- **The rule built (`--photoreal`, 9ca8229a7 and 54d59ad1b, level anneal2xm8)**: a trough must:
  - be back, nearer the last trough's pictures than the peak's;
  - leave DOI- and DOI+ at least as photographic as the best so far (sharpness index share, within 0.02);
  - bring the gap back within 0.002 of before any showing;
  - keep a held-out shrinkage LDA's d' between DOI- and DOI+ (each restoration minus its photo, in 8 x 8 blocks) within
    two combined standard errors of the best.

  DOI+ judges on every other test photo by id; the other half is untouched for the final test. A pre-flight by two
  reviewers (wf_1382257c-0aa) caught a crash (the trace rebinding a name the LDA read), a slow drift of the guards, a
  resume restarting the schedule and an Adam reset; all fixed before launch.
- **The innovation is not a cooling.** From the growing run's first trough (anneal2xm4@6000), 3,000 steps of cooling at
  half innovation (anneal2xm7, run-20261217-0310) raised the gap from +0.0119 to +0.0169 and moved the never-shown photos
  away (0.1369 to 0.1397). Its mixtures' targets are the test photos, so it works as more heat. It is out of the coolings.
- **The night run**: run-20261217-0343-photoreal-night-b, from round 3's annealing end (anneal2xm@24000, gap -0.0005),
  phase 21, heats of all five rungs from 5,000 steps, pool-only coolings, 400 minutes. Both test runs passed (the resumed
  one continued at phase 24 with its kept trough). At the start, held-out LDA tells DOI- from DOI+: **d' 0.49 +- 0.14
  against a null of -0.06**; both restorations hold about 8% of their photos' sharpness index.
- **For the morning**: the final DOI+ test (doi_plus_test) must read only the untouched half and rank DOI+ only against
  held-out DOI- trials.

### Next, for the morning: which of C1's three changes broke the draws

C1 added three things at once - each seed's metamers alone (83% of its pool), the metamer as a second input, and the
generative share (the photo under noise, his *"the network can always generate a natural response, even if a dog ends
up looking like a hand"*) - and together they cut own photo first by InDI from 0.45 to 0.12. One change at a time
(his *"innovating on the training dataset carefully"*), each a short run from round 3's network (rounds2xm@6000) with
round 3's recipe plus that one change, read by the 18-picture demonstration through InDI as trained and by own photo
first among the never-shown photos, at 3,000 and 6,000 steps (about 35 minutes each on the card):
1. + each seed alone (`--with-seeds`);
2. + the metamer as a second input (`--condition`);
3. + the generative share (`--gen-share 0.25 --gen-max 0.3`).
Whatever keeps identity near 0.45 while doing what it was for (photorealism for the generative share: SDEdit no longer
speckle) goes into the annealing's next round; whatever breaks it stays out. Runs on the card after the night's run, or
beside it only if the card has room (the night holds 13.3 of 16 GB).

### Round 2 as first planned (superseded): resumes round 1's state at 1x

- **Changes**:
  1. **Noise on the path, 0.05** (InDI's stochastic restoration; Delbracio & Milanfar 2023 found no noise blurred, best
     0.015-0.06 where the input leaves the answer open). Doug: *"We don't want the blur. We want it to try to make
     something a bit more crisp even if it fails"*.
  2. **The light read** (Doug: *"a small batch every big chunk of steps with known DOI+ artifacts"*): the eight pairs,
     the validation photos, 100 training metamers; no full test read.
  3. **Three draws a pair** at every checkpoint (InDI's steps with fresh noise): sharp candidates beside the average.
- **To watch**: do the draws commit to crisp pictures? Do the DOI- draws stay on real parts of the photo while the
  DOI+ draws commit to parts the photo lacks?

### Waiting

- **Round 3: the 2x network** (Doug: *"push the network to produce something higher resolution"*): target the photos at
  72 x 128 (on disk, imagenet_v2_gray-2x), the metamer and its states upsampled x2 on the card (SR3's practice), frame
  80 x 128; about four times the pixels a step.
- **More data**: each seed alone (24,365 more metamers, about an hour of the card), if the curve says the network is
  starved for examples rather than steps.
- **Learning rate**: up to 5e-5 (the published fine-tuning range) if the validation curve flattens.

## The one-shot recipe, as it stands

1. The set across photos as above (the twin's training trials, five seeds together, TV-L1 paths).
2. Guth et al.'s model, full fine-tune, Adam 2e-5 with 200 warm-up steps, batch 128, EMA 0.999, clip 1.
3. Noise on the path: 0.05 x (1 - a) (round 2 decides); the target at 2x (round 2 decides).
4. Read by draws, not the one call; judge on the validation photos and the eight pairs; stop when the held-out
   DOI- restorations stop coming closer **and** stop becoming more their own (own photo first among the 100, the read
   a blur toward the mean photo cannot satisfy), with the planted disc's survival written beside both.
5. Open: the resolution (2x so far), the seeds (in from C1), the learning rate, the number of steps (100K+), the metamer
   as a second input and the generative curriculum (C1 kept both), then the test photos' DOI- trials last, by rungs
   with replay between (the annealing decides how).
