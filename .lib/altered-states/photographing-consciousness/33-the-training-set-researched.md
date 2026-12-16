# The training set, researched: what the literature clarifies, disputes and adds

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose question

Doug, 2026-12-16, about 05:00: *"Ask me questions until you get the point and then do research on training datasets to
clarify, dispuite, augment what I am envisioninbg"*. Six questions (restoration-based anomaly detection; intermediate
states as training data; the synthetic share and the validity of augmentation; one-image diffusion and memorisation;
images from neural activity; evaluating a corrector without labels), each researched and then checked by a second
reader against its sources, and one synthesis. A workflow ran them (wf_0fb94afb-aa7).

## Read it with chapter 32

The synthesis below was written before Doug's correction of 06:35 ([chapter 32](32-undo-all-of-doi-minus.md)). Where it
calls the single target a trap, the warps undone a bias, or memorising the lemur a risk, those are the design: *"We want
to UNDO all warping from DOI-. If anything remains that is exactly the poijnt"*. Its checks stay as instrument checks.

What it changed in the code the same morning (corrector.py, dataset.py):

- training draws each k equally, so single trials and pairs, the kinds of the test and of DOI+, are a quarter of the
  draws each (they were 3% and 11%);
- the one call, the model's own prediction with no sampler path, read beside InDI's steps;
- the knob range of the innovation to be taken over the eight training trials only (the held-out two kept wholly out);
- two held-out trials cannot calibrate a p-value below 1/3: thresholds will need folds that hold out every trial in turn.

## The synthesis

Doug, I think your plan follows the published design for this job, and the literature supports nearly every part of it. It predicts one trap, and that trap decides whether the rest works: **with the lemur as the only target, a corrector can pass every DOI- test by drawing the lemur whatever it is given, and then it shows nothing on DOI+.**

The ways to prevent that are published, and the tests that catch it are cheap. Several are already in `corrector.py`: the wrong photo, the planted discs and warps, reading B, and the three starts.

- **My guess.** Started at a = 0 (a is the place on the path: 0 is the metamer, 1 the photo), the fine-tuned corrector restores the held-out trials nearly perfectly. It also turns the sunglasses' metamers into the lemur. Started at a = 0.5 or 0.75, or held back by training on other photos' pairs too, it reads its input.
- **Where I expect the anomaly.** In what the corrector had to change, read against the spread of left-out DOI- trials. Not in seams.
- **What I'd run first.** DOI+ against DOI- by the deformation alone, with no network. It is the baseline any corrector must beat, and it sets the scale for "near-perfect".
- **When I'd say we have nothing.** A corrector that passes its known answers but still places DOI+ trials among the left-out DOI- trials. That would mean this instrument does not resolve DOI's change at single trials, and pairs are the next rung. Separately, if no setting passes the wrong-photo test, a one-photo corrector cannot read its input, and a corrector trained across photos comes next.

### 1. What the literature clarifies

1. **The design is the standard one, with an advantage.**
   - Anomaly detection by restoration trains on normal data only and reads what the restoration changed (Gong et al. 2019; Zavrtanik et al. 2021; Pinaya et al. 2022).
   - Training one normal class at a time is standard (Perera et al. 2019), but a class is always many images, never one.
   - Those detectors have to estimate the clean version of each input. You already have it: the photo. Fields that have a known reference compare against it using a model of the normal noise (Davy et al. 2018; Zackay et al. 2016).
   - So the corrector's real job is to model how DOI- metamers depart from the photo (my inference).

2. **Training from a corrupted input to a clean target is a published recipe.**
   - DRAEM's restorer is "trained to reconstruct the original image I from an artificially corrupted version". The corruption does not need to look real (Zavrtanik et al. 2021).
   - On the industrial benchmark MVTec AD (15 categories, about 240 clean training images each), detection reaches 98.0 to 99.8 out of 100 by area under the curve. That covers DRAEM, DiffusionAD, DDAD and PatchCore (Zavrtanik et al. 2021; Zhang et al. 2023, DiffusionAD; Mousakhan et al. 2023; Roth et al. 2022).

3. **Your gradient has close precedents.**
   - InDI (Delbracio & Milanfar's inversion by direct iteration) trains on states between a degraded picture and its clean one, with the clean picture as the target, and restores in small steps. `corrector.py` uses this recipe. The authors report their best results came from weighting training toward the degraded end, but give no numbers.
   - Foreign Patch Interpolation blends normal patches at your fractions, {0, 0.25, 0.5, 0.75, 1}, and trains a network to name the fraction at every pixel. It ranked first in both tasks of the 2020 MOOD (medical out-of-distribution) challenge (Tan et al. 2022).
   - In-between states need not look real. Cold Diffusion trains on blurred, masked and snowed states, and on double exposures with animal photos (Bansal et al. 2022).
   - Training across many strengths costs little: one denoiser trained over noise levels 0 to 55 lost at most 0.12 decibels against specialists trained at a single level (Zhang et al. 2017).
   - The warp path itself is new: no paper trains a restorer along optical-flow morphs. The stochastic-interpolant framework allows "spatially nonlinear" paths, so your morph can serve as a bridge's own path (Albergo et al. 2023).

4. **Your 80% is within published practice, as long as the synthetic items are added on top of the real metamers and never replace them.**

| study | synthetic share | how | result |
|---|---|---|---|
| Azizi et al. 2023, ImageNet | 80% | added to all 1.2 million real | 76.09 and 76.34, against 76.39 ± 0.21 real only |
| Azizi et al. 2023, 64 x 64 | up to 90% | added | still improving |
| Hataya et al. 2023 | 80% | replacing real | 75.7 down to 65.3 |
| Trabucco et al. 2024 | up to 70% of slots | variants of each real image | 0.7 marginally better than 0.5 |
| Ktena et al. 2024 | 50% to 100% | chosen per task | |

   For a corrector that restores in steps, the morph states are inputs it actually meets on the way. That holds only if its sampler follows the same path (section 2, point 7).

5. **Innovation near the real settings, checked by eye, is "safe" augmentation with a size rule.** An augmentation is called safe when it keeps the meaning, and whether it does depends on how far it goes (Shorten & Khoshgoftaar 2019, via Yang et al. 2022).
   - Your item 4, where knobs from other trials made worse metamers, is a case of going too far.
   - The precedent for moving a twin's state inputs uses fixed percentiles across all trials, the 3rd and 97th (Franke et al. 2022).
   - Wide randomization has the opposite aim. It makes the unseen look like "just another variation" (Tobin et al. 2017), which DOI+ must not become.
   - Drop only what blows out the meaning. Keeping only the best-looking items makes variety fall faster (Alemohammad et al. 2024).
   - Never filter the held-out or DOI+ metamers. A filter there selects the result (Kriegeskorte et al. 2009).

6. **The seeds give real variety, but it is the twin's variety.**
   - Networks that differ only in their starting weights end up with substantially different deep representations (Mehrer et al. 2020). Metamers carry each model's own invariances (Feather et al. 2023, shown across architectures).
   - So seed-to-seed variation is normal error the corrector should learn to undo (my inference).
   - For the base metamer: averaging model instances is the largest single gain in single-trial reconstruction from mouse visual cortex, with diminishing returns. Two instances gave +13.7%, seven gave +28.0% (Bauer et al. 2024).
   - Ten seeds should add a little over five (my inference).

7. **The collapse you measured is expected.**
   - Most exciting images were reported stable across different starts (Walker et al. 2019).
   - The visual cortex's invariances only appeared with an explicit diversity term (Ding et al. 2023, 2026).
   - The twin leaves fine detail unconstrained: reconstructions from its predicted activity failed below 1 pixel (Bauer et al. 2024).
   - So metamers cannot supply the in-between states, and the morphs have to.
   - One real gradient is already in your set (my inference): the averages of 1 to 8 trials. Each is a real metamer, and together they move from a single trial toward the mean. That gradient ends at the twin's rendering of the photo, not at the photo itself, so the morph has to cover the last stretch.

8. **Whole trials are the right held-out unit.** Medical detectors hold out whole subjects (Baur et al. 2021; Pinaya et al. 2022). A trial is the counterpart of a subject (my inference), and all its seeds and knob variants have to stay out with it (Kapoor & Narayanan 2023). `dataset.py` does this.

9. **Reading the anomaly by deformation has precedent.**
   - Keil & Craig's displacement and amplitude score is essentially your distance: an optical-flow morph, the mean flow length, and the residual after the morph, computed in both directions (Keil & Craig 2009).
   - MorphAEus built deformation into a restorer. Without it, false alarms at 95% detection rose from 0.578 to 0.889 (Bercea et al. 2023).
   - Pixel error counts a small shift as a large error (Wang & Bovik 2009).

10. **Your simple DOI features belong in a second detector.**
    - What a detector is taught to treat as normal, it stops seeing. With rotation taught as "the same", detection fell from 87.9 to 76.5. With rotation taught as "different", it rose to 94.3 (Tack et al. 2020).
    - DOI lowers visual response amplitude while tuning stays intact (Michaiel et al. 2019). So gain is the measured feature to simulate.

11. **The anomaly can only show where the twin sees** (my inference, from Feather et al. 2023 and Bauer et al. 2024).
    - Where the twin is blind, the metamer stays near its grey start. There the corrector has to paint the photo from memory, for DOI- and DOI+ alike, so that part cancels between them.
    - Read the anomaly inside the window the cells read (680 positions).
    - Outside the window, DOI- success will be memory. That is your "memorize a little", taken literally.

### 2. What it disputes

1. **A single target invites a corrector that ignores its input.**
   - With one training image, the ideal denoiser returns that image for every input at every noise level (Karras et al. 2022, equation 57).
   - Measured by the lab that made Guth's model: "When N=1, the denoiser essentially memorizes the single training image". Up to 100 training images, its samples are near copies. Training and test error only agree at 100,000 images (Kadkhodaie et al. 2024).
   - Being bias-free does not prevent it. Those denoisers were bias-free, and one trained on a single face learned to project onto it: its first basis vector was the face. `corrector.py`'s argument ("it cannot draw the photo from nothing") rules out a constant output, but not a projection that keeps only what is lemur-shaped.
   - SINE, fine-tuned on one image, "can still reconstruct the input image perfectly" but "can no longer synthesize diverse images" (Zhang et al. 2023, SINE).
   - A network that sees the whole image copies it. Diversity was 0.032 with a receptive field covering 0.74 of the image, against 0.432 at 0.36 (Wang et al. 2022). Guth's network downsamples three times, to an eighth of the frame, so it likely sees all of it (my estimate; the paper does not state the kernel size).
   - Stopping training early will not save it. Memorization comes after generalization only when the training set is above a critical size (Bonnaire et al. 2025), and one target is far below that (my inference).
   - Such a corrector would restore held-out DOI- trials perfectly, pull all DOI- metamers together perfectly, and draw every DOI+ metamer as the lemur.
   - Reading A would then be empty, and reading B would just be the metamer against the photo, which needs no network.
   - No paper trains a restoration detector on many renderings of a single image.

2. **"What it fails to restore" asks restorers to do the opposite of what they normally do.**
   - In published detectors, a normal input needs no change: "If an input image shows a healthy subject, our method should not make any changes" (Wolleb et al. 2022). Here a normal input needs a large change, so the anomaly is the change beyond the normal change (my inference).
   - Reading A (drawing against photo) needs a corrector that removes DOI- distortions but carries unfamiliar ones through untouched.
   - Reading B (metamer against drawing) is the reading the field uses. There the normal change is the whole metamer distortion, so B has to be read against the spread of DOI- changes. That is your "flow work on the after-DOI metamer minus on the before-DOI one".
   - Lower normal error does not buy better detection:
     - Models with lower normal error restored the anomalies as well, and normal error hid anomalies whose intensity sat near the ordinary range, a "blind spot" from 0.2 to 0.6 (Meissen et al. 2022).
     - As normal error kept falling during training, detection peaked and then dropped (You et al. 2022).
     - Structural similarity of 0.968 on healthy scans still gave lesion overlap of only 0.12 to 0.56 (Behrendt et al. 2024).
     - What separates normal from anomalous is the gap between their residuals, not reconstruction quality (Baur et al. 2021).
   - The literature cannot say whether a corrector trained on DOI- keeps or removes DOI+ distortions. Restorers trained on normal data remove anomalies they never saw (Zavrtanik et al. 2021), while standard denoisers break down outside the noise levels they were trained on (Mohan et al. 2020). Planted distortions are the only way to find out.

3. **Whatever the morphs teach is erased from reading A.**
   - Augmentation averages training over the transformations it applies, which builds in invariance to them (Chen, Dobriban & Lee 2020).
   - With the photo as the target, your morphs teach "undo a displacement toward the photo". So a DOI+ displacement gets corrected as if it were normal, and survives only in reading B (my inference).
   - Residual readings see local deformation poorly: local pushes and pulls scored lowest of the texture changes in Meissen et al. 2022.
   - `corrector.py` now reads B and plants 1 to 3 pixel warps, which is the right response.

4. **Seams will not appear.**
   - One-image correctors are built to erase them. SinGAN "seamlessly stitches the pasted parts", and SinDDM "blends the pasted object into the background, while tailoring its texture to match" (Shaham et al. 2019; Kulikov et al. 2023). These are shown by example, not measured.
   - A DOI+ rearrangement should come out looking coherent, with texture-scale distortion painted over (my inference).
   - Read the change map, not the drawing.

5. **Two held-out trials cannot calibrate a DOI+ trial.**
   - The held-out metamers measure the spread inside two trials. A DOI+ trial is a different trial, so it will exceed that spread more often even with no drug effect at all. Observations inside one group are not exchangeable with observations from a new group (Dunn et al. 2023).
   - With n held-out trials, the smallest possible p-value is 1/(n + 1). Two trials allow nothing below 1/3, and reaching 0.05 needs 19 trials (Bates et al. 2023).
   - A threshold at the 97.5th percentile at each position, as in Pinaya et al. 2022, flags about 17 of the window's 680 positions on every normal map (my arithmetic).
   - For the corrector, neither of chapter 31's memorization checks can see the trap (my inference):
     - the two-halves test fails because two memorizers of the same photo agree with each other;
     - the comparison of training error with held-out error fails because both share the one target.
   - Both checks still work for the energy detector (`guth.py`), because its held-out metamers are new clean images.

6. **The training mix leans away from what the test uses.**
   - In `dataset.py`, single trials are 8 of the 255 training vectors (3%). Singles and pairs together, which are the only kind in the test and in DOI+, are 36 (14%). Of the 30,600 items, base metamers are 0.8% and morph states 90%.
   - Single trials were the hardest input in every comparison found. Using one repeat instead of the mean of three cut MindEye's image retrieval from 93.6% to 80.3% (Scotti et al. 2023).
   - Restorers trained on an assumed degradation fail on real ones that differ from it (Zhang et al. 2021). Here the real degradation is the twin's inversion, and the morph is the assumed one.

7. **The sampler leaves the path it was taught** (my inference).
   - `corrector.py` restores with InDI's update, which is a pixel blend toward the predicted photo. But it was trained on TV-L1 morph states, so during restoration it visits states it never saw.
   - Sampling degrades when it drifts away from the training states (Ning et al. 2023). Soft Diffusion's naive sampler scored a Fréchet inception distance of 27.82, against 1.85 with its momentum sampler (Daras et al. 2022).

8. **Smaller points.**
   - The training knob range is taken over all ten trials before DOI, including the two held out (`dataset.py`, `vectors()`). It should be taken over the eight training trials only (Kapoor & Narayanan 2023).
   - If a base metamer is ever focused, the held-out trial must still be made exactly as DOI+ is, unfocused. Otherwise part of the anomaly is just "unfocused against focused" (Kriegeskorte et al. 2009).
   - For the energy detector, a normal set that is 90% morphs makes "normal" mean "partly restored", so full metamers fall in its tail. This is by analogy with Karras et al. 2020, who found a network trained on augmented data learns the augmented distribution. Its energy also prefers smooth, low-contrast pictures (Guth et al. 2025); chapter 31 already scores it in both directions.
   - Extra renderings are not new normal examples. The independent units are the 8 trials, close to the smallest normal set tested (about 11 subjects), where more subjects still helped some models (Baur et al. 2021). Synthetic data cannot add what its generator cannot make (Fan et al. 2024). Fewer normal examples cost detection: 83.4 to 84.1 from one normal image, against 97.5 to 97.7 from 50 (Roth et al. 2022).

### 3. What it would add, ranked by how much it helps the goal

The yardstick comes first because every other choice is judged against it.

1. **The network-free yardstick, first.**
   - Measure DOI+ against DOI- by the deformation, trial by trial, like for like, in units of the DOI- spread. Use Keil & Craig 2009's two-direction score, with a permutation test on the distances (Anderson 2001).
   - It gives a first answer to your "If there is no hope of distinguishing DOI- from + it is useless".
   - It defines "near-perfect": the held-out DOI- residual well below DOI's departure, position by position (Meissen et al. 2022's bound).
   - It is the baseline a network has to beat. Simply thresholding the input scan beat several learned detectors on medical data (Meissen, Kaissis & Rueckert 2022).

2. **Limit the memorizing to "a little" using published methods**, choosing the setting by the planted and wrong-photo tests:
   - **Keep other photos' metamer-to-photo pairs in the fine-tune.** A target that varies forces a restorer to read its input. DreamBooth's version trains about 1,000 class images beside 3 to 5 images of the subject. It cut collapse toward the subject from 0.664 to 0.493, at a small cost in fidelity, 0.712 to 0.684 (Ruiz et al. 2023). Real images work better for this than generated ones (Kumari et al. 2023).
   - **Tune only a few parameters.** Tuning one gain per channel, about 0.1% of the network, adapted a denoiser from Simoncelli's lab to a single image "without overfitting" (Mohan et al. 2021).
   - **Mix the fine-tuned and pretrained models.** SINE gives the pretrained model weight 0.7 above step 400 of 1,000, and uses the pretrained model alone below that (Zhang et al. 2023, SINE).
   - **Read at every start.** `corrector.py`'s starts at a = 0, 0.5 and 0.75 are Graham et al. 2023's "variable information bottleneck". Standardize DOI+ against held-out DOI- at each start.

3. **Weight training toward what the test uses.**
   - Repeat the single-trial and pair items, and place more morph fractions near the metamer end than near the photo, on a fixed grid.
   - Use repetition rather than loss weights, because loss weights fade once a network fits its data (Byrd & Lipton 2019). InDI points the same way.
   - Fix the knob range to the eight training trials.

4. **Make the morph the path itself, not stored training data.**
   - A stochastic interpolant with your morph as its path, continuous fractions and a little noise mid-path learns the path's own velocity, so its sampler follows the morph (Albergo et al. 2023).
   - Run it against I2SB's blend path (an image-to-image diffusion bridge) on the same real pairs. No paper has made that comparison.
   - Start it from Guth's score network, as I2SB started from a pretrained model (Liu et al. 2023).

5. **Morph region by region.** CutBlur pastes degraded patches into the clean image, so the model learns where to restore as well as how. It helped most on real-world data, +0.23 decibels (Yoo, Ahn & Sohn 2020). Here that means some regions at the metamer and the rest at the photo, all from one activity vector.

6. **More real variety per activity vector.**
   - Ding et al. 2023 optimize twenty images together, each held at 85% or more of the most exciting image's activation, and push them apart.
   - My adaptation, which is unpublished: several metamers of one trial, each held to that trial's activity and pushed apart by the ruler.
   - Add ten seeds alongside it.

7. **An automatic screen before your eye.** 30,600 items are too many to judge one by one. Score each innovated item by how well a corrector trained only on real metamers restores it, and send only the doubtful ones to you (Gontijo-Lopes et al. 2021).

8. **Use meaning-blown items as known abnormal examples, for the energy detector only** (Hendrycks et al. 2019). Never use them as corrector pairs: pairing a meaningless picture with the lemur teaches the corrector to draw the lemur regardless of its input.

9. **Later, a learned comparison.** In DRAEM, a second network that learns to compare input and drawing lifted detection from 83.9 (a structural-similarity map) to 98.0. It needs simulated distortions to learn from (Zavrtanik et al. 2021).

Left out because of your rule: combining one trial's flow with another trial's residual produced strong training examples in one-shot segmentation, 0.815 overlap against 0.765 for random warps (Zhao et al. 2019). But it mixes two activity vectors.

**Queenie:** Every one of Nancy's disputes can be settled by a test, starting with the first. **Nothing is read on DOI+ until tests 5 to 8 pass.**

### 4. Known-answer tests

Before training, with no network:

1. **The yardstick and its known ends.**
   - Two disjoint sets of DOI- trials should show no difference, and lemur against sunglasses should show a large one.
   - Then compare DOI- against DOI+, for singles and pairs. Split the result into how far and what it leaves, and into location and spread (the permutation test also reacts to spread: Anderson 2001).
   - Shuffle trial labels, never metamers.
   - Use your feature descriptor with a discriminant in bits as the second reading.

2. **Where the held-out singles sit on the ruler**, next to the base metamers and the morphs. If they sit beyond the base, the corrector is being tested on inputs unlike anything it was taught (Zhang et al. 2021).

3. **The cases the ruler has not met yet** (Keil & Craig 2009):
   - a local brightness change with no motion: how much of it does TV-L1 call "how far"?
   - noise of matched energy;
   - a displacement beyond the flow's reach;
   - the reverse direction;
   - a global contrast change, which the z-scoring hides by construction.

   The known warps read at about 0.86 and two-thirds of their true size. So measure how much of each metamer's distance is motion. If it is little, the morph is mostly a dissolve.

4. **DOI+ knob values against the training knob band.** Wherever DOI's gain and floor fall outside the band, that part of the effect stays in the reading.

Before reading DOI+, on every fold:

5. **The wrong photo.** The sunglasses' DOI- metamers must not come back as the lemur, and the photo must stay the photo. Already built.

6. **The input curve.** The restored disc must grow with the planted one; a flat curve means the input is ignored. Already built, but with bright discs only. Add:
   - a flat disc at ordinary intensity, where residuals go blind (Meissen et al. 2022);
   - a contrast change;
   - a patch of another photo's metamer;
   - noise of matched energy.

   Report results family by family. Detectors vary widely across families of planted change, and tuning on one family does not carry over to others (Zimmerer et al. 2022; Baugh et al. 2023).

7. **Changes planted in the activity**, made into metamers the same way DOI+ is. This is injection and recovery (Christiansen et al. 2013):
   - your gain × 0.84 on every cell;
   - each cell's own after-over-before ratio;
   - a known group of cells given the sunglasses' responses.

   Each must be found at the right place and the right size. Planted results are an upper bound: 0.920 overlap on planted sprites, against 0.20 to 0.48 on real lesions (Pinaya et al. 2022).

8. **Rotation.**
   - Leave each DOI- trial out in turn, in five folds of two, and place each DOI+ trial among the left-out ones, one score per trial:

     `p = (1 + number of left-out DOI- trials scoring at least as high) / (n + 1)`, where n is the number of left-out DOI- trials.

   - One photo's ten trials reach p = 1/11. The seven test photos pooled would reach 1/71, but only if photos can be pooled, which is untested (Bates et al. 2023; Dunn et al. 2023).
   - Rotation's coverage is at worst 1 − 2α, where α is the false-alarm rate allowed (Barber et al. 2021).
   - The left-out DOI- trials themselves must pass at the nominal rate.

9. **Map sanity checks.**
   - DOI+ maps from the do-nothing pretrained model (lens0) and from a corrector trained on the sunglasses must differ from the lemur corrector's maps (Adebayo et al. 2018).
   - The lemur corrector must beat `padim.py` and the plain deformation on planted distortions.

10. **Repeatability.** DOI+ maps should agree across corrector seeds, folds and twin seeds more than the left-out DOI- maps do. Seeds can disagree ten times more on data unlike their training data than on data like it (D'Amour et al. 2022).

11. **Freeze every choice before looking at DOI+.** The mix, the start, the number of steps and the reading are all set on DOI- and planted data first. Tuning on the target overstates detection (Frotscher et al. 2023).

For chapter 31's 10K rubric: criteria 1 and 2 fit the energy detector, not the corrector. Criterion 3 needs test 8, and criterion 7 needs the families from tests 6 and 7.

**Nancy:** Thank you, Queenie. Doug, six decisions are yours to make.

### 5. Open questions only you can decide

1. **Which reading counts as the anomaly?** The choices are:
   - what it fails to restore (A);
   - what it had to change beyond the DOI- change (B);
   - B, with A trusted only where planted distortions survive in it.

2. **How much memorizing is "a little"?** Train on the lemur alone, or keep other photos' pairs in the fine-tune? The second option keeps "one photo at a time" for reading, but not for training.

3. **Noise on the corrector's path.** Your "no noise anywhere" ruling was about the recipe. On deterministic paths, InDI found that no noise gave blurry results (best noise level 0.015), and the interpolant theory needs a little noise. Cold Diffusion restored without any (Delbracio & Milanfar 2023; Albergo et al. 2023; Bansal et al. 2022). If noise goes in, coarse noise beat pixel noise in denoising detectors (Kascenas et al. 2023).

4. **DOI's change of state.** May DOI's knob medians (gain × 0.84, floor × 0.83) be used to train the second detector, given your 12-14 ruling that training sees no DOI+ data? And which detector's map is the headline?

5. **The cost of calibration.** Rotation means five fine-tunes per photo on the box, 35 across the seven photos. The alternative is to keep the two held-out trials as a control read by eye.

6. **A corrector trained across photos, run beside this one for comparison.** The twin can make metamers of photos the mouse never saw. In fMRI decoding, passing about 50,000 unseen images through a fixed encoding model lifted identification from 80.1% to 83.2% (Beliy et al. 2019).

The literature does not answer three things:
- how near-perfect is enough (no paper sets a number; the field calibrates on held-out normal data);
- whether a flow path beats a blend;
- whether a corrector trained on DOI- keeps or removes DOI+ distortions.

Tests 5 to 8 answer the last one for us.

### References

- Adebayo et al. 2018. Sanity Checks for Saliency Maps. https://arxiv.org/abs/1810.03292
- Albergo, Boffi & Vanden-Eijnden 2023. Stochastic Interpolants: A Unifying Framework for Flows and Diffusions. https://arxiv.org/abs/2303.08797
- Alemohammad et al. 2024. Self-Consuming Generative Models Go MAD. https://arxiv.org/abs/2307.01850
- Anderson 2001. A new method for non-parametric multivariate analysis of variance. https://www.pelagicos.net/MARS6300/readings/Anderson_2001.pdf
- Azizi, Kornblith, Saharia, Norouzi & Fleet 2023. Synthetic Data from Diffusion Models Improves ImageNet Classification. https://arxiv.org/abs/2304.08466
- Bansal et al. 2022. Cold Diffusion: Inverting Arbitrary Image Transforms Without Noise. https://arxiv.org/abs/2208.09392
- Barber, Candès, Ramdas & Tibshirani 2021. Predictive inference with the jackknife+. https://arxiv.org/abs/1905.02928
- Bates, Candès, Lei, Romano & Sesia 2023. Testing for outliers with conformal p-values. https://arxiv.org/abs/2104.08279
- Bauer, Margrie & Clopath 2024. Movie reconstruction from mouse visual cortex activity. https://elifesciences.org/articles/105081
- Baugh et al. 2023. Many tasks make light work: Learning to localise medical anomalies from multiple synthetic tasks. https://arxiv.org/abs/2307.00899
- Baur, Denner, Wiestler, Navab & Albarqouni 2021. Autoencoders for Unsupervised Anomaly Segmentation in Brain MR Images: A Comparative Study. https://arxiv.org/abs/2004.03271
- Behrendt et al. 2024. Guided Reconstruction with Conditioned Diffusion Models for Unsupervised Anomaly Detection in Brain MRIs. https://arxiv.org/abs/2312.04215
- Beliy et al. 2019. From voxels to pixels and back: Self-supervision in natural-image reconstruction from fMRI. https://arxiv.org/abs/1907.02431
- Bercea, Rueckert & Schnabel 2023. What do AEs Learn? Challenging Common Assumptions in Unsupervised Anomaly Detection. https://arxiv.org/abs/2206.03698
- Bonnaire, Urfin, Biroli & Mézard 2025. Why Diffusion Models Don't Memorize: The Role of Implicit Dynamical Regularization in Training. https://arxiv.org/abs/2505.17638
- Byrd & Lipton 2019. What is the Effect of Importance Weighting in Deep Learning? https://arxiv.org/abs/1812.03372
- Chen, Dobriban & Lee 2020. A Group-Theoretic Framework for Data Augmentation. https://jmlr.org/papers/v21/20-163.html
- Christiansen et al. 2013. Measuring Transit Signal Recovery in the Kepler Pipeline. I. Individual Events. https://arxiv.org/abs/1303.0255
- D'Amour et al. 2022. Underspecification Presents Challenges for Credibility in Modern Machine Learning. https://arxiv.org/abs/2011.03395
- Daras, Delbracio, Talebi, Dimakis & Milanfar 2022. Soft Diffusion: Score Matching for General Corruptions. https://arxiv.org/abs/2209.05442
- Davy, Ehret, Morel & Delbracio 2018. Reducing Anomaly Detection in Images to Detection in Noise. https://arxiv.org/abs/1904.11276
- Delbracio & Milanfar 2023. Inversion by Direct Iteration: An Alternative to Denoising Diffusion for Image Restoration. https://arxiv.org/abs/2303.11435
- Ding et al. 2023. Bipartite invariance in mouse primary visual cortex. https://www.biorxiv.org/content/10.1101/2023.03.15.532836v2.full
- Ding et al. 2026. Functional bipartite invariance in mouse primary visual cortex receptive fields (abstract). https://neuroscience.stanford.edu/node/5275
- Dunn, Wasserman & Ramdas 2023. Distribution-Free Prediction Sets for Two-Layer Hierarchical Models. https://arxiv.org/abs/1809.07441
- Fan et al. 2024. Scaling Laws of Synthetic Images for Model Training ... for Now. https://arxiv.org/abs/2312.04567
- Feather, Leclerc, Mądry & McDermott 2023. Model metamers reveal divergent invariances between biological and artificial neural networks. https://pmc.ncbi.nlm.nih.gov/articles/PMC10620097/
- Franke et al. 2022. State-dependent pupil dilation rapidly shifts visual feature selectivity. https://www.biorxiv.org/content/10.1101/2021.09.03.458870v1.full
- Frotscher, Kapoor, Wolfers & Baumgartner 2023. Unsupervised Anomaly Detection using Aggregated Normative Diffusion. https://arxiv.org/abs/2312.01904
- Gong et al. 2019. Memorizing Normality to Detect Anomaly: Memory-augmented Deep Autoencoder for Unsupervised Anomaly Detection. https://arxiv.org/abs/1904.02639
- Gontijo-Lopes, Smullin, Cubuk & Dyer 2021. Tradeoffs in Data Augmentation: An Empirical Study. https://arxiv.org/abs/2002.08973
- Graham et al. 2023. Denoising diffusion models for out-of-distribution detection. https://arxiv.org/abs/2211.07740
- Guth, Kadkhodaie & Simoncelli 2025. Learning normalized image densities via dual score matching. https://arxiv.org/abs/2506.05310
- Hataya, Bao & Arai 2023. Will Large-scale Generative Models Corrupt Future Datasets? https://arxiv.org/abs/2211.08095
- Hendrycks, Mazeika & Dietterich 2019. Deep Anomaly Detection with Outlier Exposure. https://arxiv.org/abs/1812.04606
- Kadkhodaie, Guth, Simoncelli & Mallat 2024. Generalization in diffusion models arises from geometry-adaptive harmonic representations. https://arxiv.org/abs/2310.02557
- Kapoor & Narayanan 2023. Leakage and the reproducibility crisis in machine-learning-based science. https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856/
- Karras, Aittala, Aila & Laine 2022. Elucidating the Design Space of Diffusion-Based Generative Models. https://arxiv.org/abs/2206.00364
- Karras et al. 2020. Training Generative Adversarial Networks with Limited Data. https://arxiv.org/abs/2006.06676
- Kascenas et al. 2023. The role of noise in denoising models for anomaly detection in medical images. https://arxiv.org/abs/2301.08330
- Keil & Craig 2009. A Displacement and Amplitude Score Employing an Optical Flow Technique. https://doi.org/10.1175/2009WAF2222247.1
- Kriegeskorte, Simmons, Bellgowan & Baker 2009. Circular analysis in systems neuroscience: the dangers of double dipping. https://www.nature.com/articles/nn.2303
- Ktena et al. 2024. Generative models improve fairness of medical classifiers under distribution shifts. https://pmc.ncbi.nlm.nih.gov/articles/PMC11031395/
- Kulikov, Yadin, Kleiner & Michaeli 2023. SinDDM: A Single Image Denoising Diffusion Model. https://arxiv.org/abs/2211.16582
- Kumari, Zhang, Zhang, Shechtman & Zhu 2023. Multi-Concept Customization of Text-to-Image Diffusion. https://arxiv.org/abs/2212.04488
- Liu et al. 2023. I2SB: Image-to-Image Schrödinger Bridge. https://arxiv.org/abs/2302.05872
- Mehrer, Spoerer, Kriegeskorte & Kietzmann 2020. Individual differences among deep neural network models. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665054
- Meissen, Kaissis & Rueckert 2022. Challenging Current Semi-supervised Anomaly Segmentation Methods for Brain MRI. https://arxiv.org/abs/2109.06023
- Meissen, Wiestler, Kaissis & Rueckert 2022. On the Pitfalls of Using the Residual Error as Anomaly Score. https://arxiv.org/abs/2202.03826
- Michaiel, Parker & Niell 2019. A Hallucinogenic Serotonin-2A Receptor Agonist Reduces Visual Response Gain and Alters Temporal Dynamics in Mouse V1. https://pmc.ncbi.nlm.nih.gov/articles/PMC6559379
- Mohan, Kadkhodaie, Simoncelli & Fernandez-Granda 2020. Robust and interpretable blind image denoising via bias-free convolutional neural networks. https://arxiv.org/abs/1906.05478
- Mohan et al. 2021. Adaptive Denoising via GainTuning. https://arxiv.org/abs/2107.12815
- Mousakhan, Brox & Tayyub 2023. Anomaly Detection with Conditioned Denoising Diffusion Models. https://arxiv.org/abs/2305.15956
- Ning et al. 2023. Input Perturbation Reduces Exposure Bias in Diffusion Models. https://arxiv.org/abs/2301.11706
- Perera, Nallapati & Xiang 2019. OCGAN: One-class Novelty Detection Using GANs with Constrained Latent Representations. https://arxiv.org/abs/1903.08550
- Pinaya et al. 2022. Fast Unsupervised Brain Anomaly Detection and Segmentation with Diffusion Models. https://arxiv.org/abs/2206.03461
- Roth et al. 2022. Towards Total Recall in Industrial Anomaly Detection. https://arxiv.org/abs/2106.08265
- Ruiz et al. 2023. DreamBooth: Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation. https://arxiv.org/abs/2208.12242
- Scotti et al. 2023. Reconstructing the Mind's Eye: fMRI-to-Image with Contrastive Learning and Diffusion Priors. https://arxiv.org/abs/2305.18274
- Shaham, Dekel & Michaeli 2019. SinGAN: Learning a Generative Model from a Single Natural Image. https://arxiv.org/abs/1905.01164
- Shorten & Khoshgoftaar 2019. A survey on Image Data Augmentation for Deep Learning. https://doi.org/10.1186/s40537-019-0197-0 (read through Yang, Sinnott, Bailey & Ke 2022, A Survey of Automated Data Augmentation Algorithms for Deep Learning-based Image Classification Tasks, https://arxiv.org/abs/2206.06544)
- Tack, Mo, Jeong & Shin 2020. CSI: Novelty Detection via Contrastive Learning on Distributionally Shifted Instances. https://arxiv.org/abs/2007.08176
- Tan et al. 2022. Detecting Outliers with Foreign Patch Interpolation. https://arxiv.org/abs/2011.04197
- Tobin et al. 2017. Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World. https://arxiv.org/abs/1703.06907
- Trabucco, Doherty, Gurinas & Salakhutdinov 2024. Effective Data Augmentation With Diffusion Models. https://arxiv.org/abs/2302.07944
- Walker et al. 2019. Inception loops discover what excites neurons most using deep predictive models. https://www.nature.com/articles/s41593-019-0517-x
- Wang & Bovik 2009. Mean squared error: Love it or leave it? https://ece.uwaterloo.ca/~z70wang/publications/SPM09.pdf
- Wang et al. 2022. SinDiffusion: Learning a Diffusion Model from a Single Natural Image. https://arxiv.org/abs/2211.12445
- Wolleb, Bieder, Sandkühler & Cattin 2022. Diffusion Models for Medical Anomaly Detection. https://arxiv.org/abs/2203.04306
- Yoo, Ahn & Sohn 2020. Rethinking Data Augmentation for Image Super-resolution: A Comprehensive Analysis and a New Strategy. https://arxiv.org/abs/2004.00448
- You et al. 2022. A Unified Model for Multi-class Anomaly Detection. https://arxiv.org/abs/2206.03687
- Zackay, Ofek & Gal-Yam 2016. Proper image subtraction - optimal transient detection, photometry and hypothesis testing. https://arxiv.org/abs/1601.02655
- Zavrtanik, Kristan & Skočaj 2021. DRAEM - A discriminatively trained reconstruction embedding for surface anomaly detection. https://arxiv.org/abs/2108.07610
- Zhang, Han, Ghosh, Metaxas & Ren 2023. SINE: SINgle Image Editing with Text-to-Image Diffusion Models. https://arxiv.org/abs/2212.04489
- Zhang et al. 2023. DiffusionAD: Norm-guided One-step Denoising Diffusion for Anomaly Detection. https://arxiv.org/abs/2303.08730
- Zhang, Liang, Van Gool & Timofte 2021. Designing a Practical Degradation Model for Deep Blind Image Super-Resolution. https://arxiv.org/abs/2103.14006
- Zhang, Zuo, Chen, Meng & Zhang 2017. Beyond a Gaussian Denoiser: Residual Learning of Deep CNN for Image Denoising. https://arxiv.org/abs/1608.03981
- Zhao, Balakrishnan, Durand, Guttag & Dalca 2019. Data augmentation using learned transformations for one-shot medical image segmentation. https://arxiv.org/abs/1902.09383
- Zimmerer et al. 2022. MOOD 2020: A Public Benchmark for Out-of-Distribution Detection and Localization on Medical Images. https://ieeexplore.ieee.org/document/9762702
