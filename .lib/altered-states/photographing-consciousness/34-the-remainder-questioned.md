# The remainder, questioned: what else could keep DOI+ from the photo

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Why

The lemur's DOI+ remainder (chapter 31, 08:00) is the first result David Lipshutz will see, and his first question
will be what else it could be. Doug's design is not in question ([chapter 32](32-undo-all-of-doi-minus.md)): the
corrector undoes all of DOI-, and what remains on DOI+ is what DOI did. The question here is only which of DOI's
actions the remainder shows - his "how DOI acts, never whether" - so that what it is called is earned. Three skeptics
(the activity and the twin; the corrector and the measure; what is known of DOI in mouse V1) and one synthesis, read
against the records (a workflow, wf_0b84261b-0c2).

## What it led to (2026-12-16, 08:20)

- The per-trial join, from the records: the corrector trained on gains 5.55 to 8.46; six of the lemur's ten DOI+
  singles lie below that and carry most of the remainder (gain against remainder, Spearman -0.62); inside the trained
  gains DOI+ still keeps a remainder (median 0.047 over 18 vectors, against the held-out's 0.017-0.024), trials 2591
  (0.088) and 2596 (0.066) the first candidates for a change beyond gain.
- The controls made (lemur.py --steps plants, and the corrector's read): gain plants (DOI- activity scaled 1.0 to
  0.62, the knobs measured on it), DOI+ averaged over k = 1 to 10, the one call told six noise levels, and each
  restoration's distance after a level-and-contrast fit.

## What the controls showed (2026-12-16, 09:15, run-20261216-0902)

- **Entry 6, the gain plants: my guess held only in part** (corrected at 10:15 by three independent checks). Weakened
  to the same distance from the photo as made, the held-out DOI- trials come back as far as DOI+ does - but so does
  every input the corrector never trained on: the curve maps distance as made to distance restored, whatever made the
  input far. Matched by each DOI+ trial's measured gain instead, a gain cut of DOI+'s size leaves 0.073 of its 0.107
  (singles): **about 60% of the lemur's excess is gain**, the rest is not. The plants also scaled the floor knob,
  which a gain does not move (it is the slow baseline); they are remade with the floor held. The table is in
  chapter 31.
- **Entry 7, the k-curve:** by the one call DOI+ falls from 0.107 (one trial) to 0.049-0.061 (four to ten), not to
  the held-out's 0.021; by InDI the averages of four to ten come back to 0.019-0.022, the held-out's level, with no
  gain matched. So InDI cannot tell a gain cut from single-trial variability.
- **Entry 8, the fit:** the excess survives the best level-and-contrast fit for DOI+ (0.081 -> 0.072), and the gain
  plants' does too (0.061 -> 0.061). The fit does not tell them apart.
- **Entry 9, the read's step:** told six noise levels, DOI+ is nearest at 0.25 (0.074) and never near the held-out
  (0.017 at 0.20). The step is not the cause.
- **The sunglasses:** DOI+ restores as the held-out does from the same distance; their gain plants come back well even
  at x 0.62 (0.058).
- **What it still leaves open:** the curve says the lens gives back what its input holds, whatever made the input
  weaker. Whether the after-DOI *pattern* holds the lemur once its gain is DOI-'s is the reverse plant: every DOI+
  vector scaled up to DOI-'s median gain and read through the same corrector (dataset.matched, run-20261216-0933).

## What the reverse plant showed (2026-12-16, 09:45, run-20261216-0933)

- **Much of it is the gain.** Each DOI+ vector brought to DOI-'s median gain (its activity times one number, 1.02 to
  1.69 for the lemur's single trials) and read through the same corrector: by InDI 6 of 10 single trials come back
  within DOI-'s own spread (0.016-0.024); the median falls from 0.098 to 0.023. By the one call it halves, 0.107 ->
  0.052, against the held-out's 0.021.
- **Four trials are not back:** 2591 (0.032) and 2590 (0.039) nearer but not there; 2588 (0.219) and 2594 (0.090)
  far at both gains tried. What remains follows how well the twin re-evokes each trial (Spearman -0.90) more than the
  gain factor (0.58): 2588 and 2594 are the two the twin draws worst. 2594 is the clean case beyond gain; 2588 is not
  yet separable from its scaling and its floor.
- **The match was not clean:** it scaled the floor knob with the gain (to 8.7-14.5, against DOI-'s 9.5-11.1), so it
  is redone with the floor held, and with gain and floor both at DOI-'s. Seed by seed it mostly fails (18 of 50 by
  InDI); the result is the five seeds together's.
- **The reads:** InDI erases more of a planted anomaly than the one call, and the one call erases most of one too;
  the window distance cannot see a local anomaly at all (a planted disc moves it by 0.0014). The anomaly read must be
  local: maps against the held-out's.
- **Where it leaves this chapter:** entry 6 answered in part - about 60% of the lemur's remainder is its gain. The rest
  is in how the after-DOI activity can be drawn: entry 11 (the twin's own drawing at after-DOI knobs) and entry 5
  (re-evoke) are now the leads, beside the folds (entry 14, the hardest first, running) and a gain that differs from
  cell to cell (Michaiel et al. 2019 saw single-unit rates move both ways about an unchanged mean).

## The hardest fold (2026-12-16, 10:48, run-20261216-0959)

- **Entry 14's first branch:** the hard fold comes back near the held-out. With 2648 and 2649 held out (the lowest
  re-evoke) and the corrector trained the same, the held-out one call ends at 0.022 (the easy pair's fold: 0.019).
  So the lemur's DOI+ gap is not made by an easy held-out pair; whether DOI+ trials sit beyond all ten DOI- trials,
  read across the folds, waits for the fold's reads (run-20261216-1056) and the other three folds.

## The floor, held (2026-12-16, 11:22, run-20261216-1056)

- **Entry 6 again, done right: a gain cut alone explains little** - 7% of the lemur's excess, the weakened held-out
  trials keeping their own floor. The first plants scaled the floor with the activity, below every floor the twin saw,
  and that made their remainder.
- **The state the knobs carry explains most of it:** read at DOI-'s gain and floor, 8 of the lemur's 10 DOI+ trials
  come back within DOI-'s own spread by InDI, in both folds; by the one call the median falls 0.107 -> 0.039 (held out
  0.021). The sunglasses come back below their held-out (0.029 against 0.034).
- **Beyond that state:** 2588 and 2590 by every read and both folds; 2594 by the one call and the maps.
- **The floor is about the size of the light's fall** (DOI+ x0.84 and x0.80 of DOI-'s; the light x0.82, chapter 15).
  Entry 6's "whatever lowered it" stands: DOI's change of baseline, the light, or the state; only a saline day or a
  second channel separates them (chapter 15).
- **The anomaly maps fail their own known answers** (the planted disc below the held-out's bar on every corrector):
  the corrector erases a local plant, as designed. What DOI+ leaves after the state is read away is broad, not local.

## The synthesis

I think most of the lemur's remainder is **what a lower-gain sample of the lemur looks like through this lens**. The after-DOI trials are drawn light and come back light, because the corrector never saw a light lemur. If so, the remainder is DOI's cut in response gain, with the microscope's falling light inside the same number. It is not yet a picture of anything else DOI changed.

Two results landed after the brief was written: the 6,000-step corrector and the knob control (07:52). With two known answers already in the records, they shift the reading. Three runs of a few minutes each would settle it. None of this questions the design. It only questions what the remainder can be called.

What the records show plainly:
- DOI- comes back as the lemur, held out included: 0.111 -> 0.039 at 2,000 steps, 0.021 at 6,000.
- Another photo's metamers stay far: 0.36 -> 0.32.

Why I lean toward gain:
- Inside the after-DOI run, re-evoke rises with gain. Over the ten singles the rank correlation is about 0.84 (my arithmetic from the catalogue).
- On the pages, the DOI+ rows that stay far are the light ones: the surround comes back grey where the lemur's is near black. The dark rows come back close. That is my eye; Doug's reading stands.
- Moving the three knobs to DOI-'s values leaves most of the remainder in place. But no control has yet changed the scale of the activity itself.
- The sunglasses show nothing. Its after-DOI gains stayed inside the range its corrector trained on (its null is weak, entry 4).

## Ranked by what each would change, per minute of box time

Entries 1 to 5 are already in the records. The rest run on the box's card.

### 1. The knobs alone (already in the records)
- **Alternative:** DOI+ stays far because its gain and floor lie below every state the corrector trained on.
- **Done** (run-20261216-0732, read by the 6,000-step corrector): the same DOI+ activity drawn at DOI-'s median knobs (gain 6.85, floor 10.13, entropy 63.93).

```
singles                   as made   restored, one call   InDI
DOI+ at its own knobs      0.203         0.107           0.098
DOI+ at DOI-'s knobs       0.180         0.097           0.073
held-out DOI-              0.111         0.021           0.018
```

- **What it means:** most of the remainder stays with the activity. The three knob numbers are not what keeps DOI+ far. Pairs go the other way: by InDI, 0.039 at their own knobs and 0.066 at DOI-'s.
- **Its limit:** it moves the knobs without moving the activity, a mismatch the corrector never saw either.
  - A DOI- trial drawn at after-DOI knob states drops in re-evoke from 0.57 to 0.36-0.44.
  - By eye, the control's first row draws strong stripes.
  - Entry 6 is the missing other half.

### 2. The photo itself (already in the records)
- **Alternative:** the read makes a correction of about one size on every input. Whatever starts farther than DOI- keeps the excess, so the remainder would be the read's own error at that distance.
- **Done:** chapter 31's known answer "the photo itself (stays)", which is chapter 33's test 5.

```
                       2,000 steps          6,000 steps
                     one call   InDI      one call   InDI
the photo itself      0.137     0.069      0.046     0.102
DOI+ singles          0.131     0.132      0.107     0.098
what the one call changed (2,000 steps): training 0.122, held out 0.103, DOI+ 0.131
```

- **What it means:** in one read at each level, **the photo itself comes back as far as the DOI+ singles**. By eye, its face goes white.
- The remainder's size is therefore within the lens's own error on an input it never trained on. That does not prove the remainder is that error; entry 9 tests it.

### 3. Training narrows the lens (already in the records)
- **Alternative:** a wider gap between DOI+ and the held-out after longer training could look like a sharper anomaly when the lens is really narrowing (You et al. 2022; Meissen et al. 2022).

```
one call, 2,000 -> 6,000 steps
held-out singles             0.039 -> 0.021
DOI+ singles                 0.131 -> 0.107    gap 0.092 -> 0.086, ratio 3.4 -> 5.1
planted disc kept (0.5)      31% -> 10%
the photo itself, InDI       0.069 -> 0.102
```

- **What it means:** the ratio grew because the held-out came closer; the gap itself barely moved. The ratio is not a measure of how large DOI's effect is. DOI+ should be compared only with controls made far by other means, at the same training level.
- Planted discs were mostly erased while the remainder stayed. So the remainder is not a local feature like the disc; it is something this corrector cannot carry back.

### 4. The sunglasses' null (already in the records)
- **Alternative:** the sunglasses may have a remainder that its corrector's floor of about 0.07 hides.
- **The records:** at 2,000 steps its corrector returns about 0.07 for everything it never trained on:
  - held out 0.073
  - DOI+ singles 0.074
  - the photo itself 0.070

  Its held-out distance was still falling at 2,000 steps (0.086 -> 0.071 over the last 450 steps).
- **A correction to the brief and to chapter 31:** this corrector did train on knob variants, but gain only.
  - It drew from 20,400 pairs: 255 vectors x 8 pictures x 10 states.
  - corrector.py's knob guard dropped the floor and entropy variants.
  - "Without knob variants" is true only of the 300-step level (15,300 pairs).
- **What it means:** it cannot show a remainder smaller than its own held-out's, so it says nothing either way about DOI.
- It does argue against the floor as the cause. Its after-DOI floors (8.23-8.73) sit as far below its trained floors (from 9.83) as the lemur's do. A remainder the lemur's size (0.09) would have shown above 0.07.
- What differs between the photos is gain:
  - The sunglasses' after-DOI gains (4.64-7.39) lie inside the gains it trained on (about 3.93-8.48).
  - The lemur's after-DOI run fell to x0.77 of its gain, and six of its ten singles lie below its trained gains.

### 5. Gain and how well the twin can draw each trial, item by item (already in the records)
- **Alternative:** each DOI+ trial's remainder follows its gain and its re-evoke, as any input that far from training would (Hendrycks & Dietterich 2019).
- **Control:** join the per-item restorations to the catalogues' knobs and re-evoke. The restorations are in corrector-22220-medium.npz, corrector-22220-large.npz, corrector-14089-medium.npz and their geometry files.
  - Plot restored distance and "how far" against as-made distance, gain, re-evoke and distance outside the trained range.
  - Put every role on one plot, for both levels, both reads and both photos.
- **Look first at:**
  - the lemur's singles inside the trained gains: 6.31 and 6.74, plus 5.58 and 5.71 at the band's edge of 5.55;
  - the six below the band: 4.05-5.24;
  - the sunglasses' two low singles inside its band: gains 4.64 and 4.87, re-evoke 0.354 and 0.470.
- **If** the lemur's in-band singles and the sunglasses' low ones come back like the held-out, while out-of-band ones stay far: the remainder follows the corrector's trained gain range.
- **If** low-re-evoke singles stay far in both photos, in band or not: the remainder follows how well the activity can be drawn, and the sunglasses' median hid it. Any in-band lemur single that stays far is the first candidate for a real pattern.
- **Known already:** at 6,000 steps by InDI, the DOI+ quartiles are 0.020 / 0.042 / 0.153, against 0.017-0.020 for the held-out. A quarter of DOI+ comes back as near as the held-out.
- Gain and re-evoke move together within the run, so this join cannot separate them. Entry 6 can.
- **Cost:** already in the records; seconds on the box.

### 6. A lower-gain sample, planted
- **Alternative:** what keeps DOI+ far is its lower gain, whatever lowered it:
  - DOI's cut in response gain (Michaiel, Parker & Niell 2019; Azimi et al. 2020);
  - the light's fall (x0.82, chapter 15);
  - the state of the mouse during the run.

  If so, any DOI- trial at that gain would come back as far. Across the population, the knob shift is about the size of the light's fall (gain x0.843, floor x0.830, entropy x0.999).
- **Control:** Doug's "simple DOI features, in the activity" (chapter 31; chapter 33's test 7), made now as a known answer and read through the correctors, never trained on.
  - Take the two held-out trials and their pair. Scale responses and floor together over a range spanning the DOI+ run's gains, from x1.0 down to about x0.62 of the held-out's gain. Make one extra point with each cell scaled by its own field's light ratio from the light ruler.
  - Measure the knobs on the scaled activity. Make metamers with the five seeds together and each alone. Read them with both saved correctors and every known answer.
  - Alongside: the held-out activity at each DOI+ trial's own knobs (the missing half of the knob control), plus the eight training singles scaled the same way as a check.
- **If** the plants come back as far as DOI+ at matched gain (about 0.10-0.13 for singles at 2,000 steps), and look light by eye: the remainder is what a gain cut looks like through this lens, a weaker sample of the lemur.
  - The lemur's run lost more gain (x0.77) than the population (x0.84) or the light (x0.82) did. That extra belongs to DOI, or to the mouse's state during the run (entry 10).
- **If** they come back near the held-out (about 0.04) while DOI+ at the same gain stays far: a gain on every cell does not make the remainder. It is in the after-DOI activity's pattern or in its trial-to-trial variability; entry 7 separates the two.
- **Cost:** about 600 metamers, about 5 minutes on the box's card (the knob control made 330 in 1.5 minutes). The reads take seconds and the ruler about a minute. No retraining.

### 7. Single trials, or the after-DOI average
- **Alternative:** the remainder is each after-DOI trial's own variability: a weaker evoked signal riding on unchanged or stronger ongoing activity (Michaiel, Parker & Niell 2019; White et al. 2026; Stringer et al. 2019). It would then not be a change in the average response to the lemur.
- **Already in the records:**
  - Averaging pairs brings DOI+ most of the way back at 6,000 steps by InDI: singles 0.098, pairs 0.039. The one call gives 0.107 and 0.081.
  - The ten-trial full metamers, drawn at a shared state inside the corrector's range (gain 5.82, floor 9.42), re-evoke alike: 0.738 before DOI, 0.713 after.
- **Control:**
  - (a) read those two full metamers from the twin's preview through both saved correctors;
  - (b) average DOI+ in activity space over k = 1 to 10 trials (every subset, up to 45 per k, evenly spaced in a fixed order), each at its trials' mean knobs, and plot the remainder against k next to the held-out.
- **If** the remainder falls toward the held-out as k grows, and the after-DOI full metamer comes back like the before-DOI one: the remainder lives in single trials. It belongs to each sample and changes shape from trial to trial.
- **If** it stays above the held-out at k = 10, at the run's own mean knobs: the after-DOI response to the lemur differs on average.
- The cell-level numbers suggest noise is a modest part: per-trial signal-to-noise falls only to about x0.91 after DOI (signal variance x0.638, noise variance x0.697). That was measured on the lab's processed amplitude across 931 cells, not on the twin's 1,074 cells and not for the lemur alone.
- **Cost:** (a) seconds; (b) about 340 metamers, about 3 minutes.

### 8. What the window distance is made of
- **Alternative:** the excess in the window distance is the light rows' grey surround, a matter of level and contrast rather than displaced features. A residual score is dominated by intensity before structure (Meissen et al. 2022).
- **Already in the records:** the window distance barely sees a local change. A held-out metamer with a planted bright disc restores to 0.038, against 0.036-0.039 without it. So the 0.131 is spread across the whole window.
- **Control**, on the pictures stored on the box:
  - the distance left after the best level-and-contrast fit of each restoration to the photo, or the luminance, contrast and structure terms of Wang, Bovik, Sheikh & Simoncelli 2004;
  - each input's window mean, spread and clipped share, against its restored distance;
  - chapter 33's test 6 contrast family: held-out metamers pulled toward grey to match the DOI+ inputs' mean and spread, read the same way.
- **If** the excess drops to the held-out's after the fit, and the washed plant comes back as far as DOI+: the number measures how light the after-DOI drawing is, and should be reported as that.
- **If** the excess survives the fit: it is in the structure.
- **Cost:** seconds.
- **Doug's to rule:** his 12-09 rule bars brightness and contrast comparisons between a metamer and the image as findings. This only says what the ruler's own number is made of.

### 9. The read's step
- **Alternative:** the one call is told sigma0 = 0.204, the training metamers' median root-mean-square distance to the photo, and removes about that much from any input.
  - A denoiser told less noise than it is given leaves the rest; told more, it removes detail (Zhang, Zuo & Zhang 2018).
  - That is an analogy only: a metamer's departure from the photo is not Gaussian noise.
- **Control**, with the saved correctors:
  - tell the one call 0.10, 0.15, 0.20, 0.25, 0.30 and 0.40, for DOI+, the held-out, the photo itself, the planted disc and another photo's metamers, at every level;
  - apply the one call twice;
  - project the corrector's own signature (its one call on the photo, minus the photo) out of each remainder.
- **If** DOI+ comes much nearer at higher told levels while the disc and the other photo's metamers keep their share: the remainder at 0.204 is the read's step size. The whole curve is the reading; no single level is picked for DOI+.
- **If** DOI+ keeps its remainder at every level where the known answers behave: the step is not the cause. Whatever share matches the signature belongs to the corrector; the rest is a candidate.
- **Cost:** seconds.

### 10. Shared by the whole run, or each trial's own
- **Alternative:** the ten after-DOI trials were shown back to back, one run of about 11 seconds, three hours after the run before DOI. Whatever they share sits in every trial and pair:
  - the mouse's state (Niell & Stryker 2010; Reimer et al. 2014);
  - slow change in the cells and in the cell matching over the hours (Deitch, Rubin & Ziv 2021; Marks & Goard 2021);
  - the light.

  If DOI brought the state on, the state is DOI's. It is read beside the neural change and never regressed out.
- **Control:**
  - split the stored DOI+ restorations and flows into the part the ten trials share and each trial's deviation from it, with the intraclass correlation chapter 31 planned (between trials, against the held-out's between seeds);
  - estimate a time-alone rate: each test run's single-trial fit against its minute in the recording before DOI, the slope carried over 3.1 hours, beside the step at DOI.
- **If** it is mostly each trial's own: the hours, the light and the run's moment cannot make it. It is DOI acting trial by trial.
- **If** it is mostly shared: DOI's steady change, the state, the light and the hours all arrive together. In this dataset only other photos' runs (entry 15) and a saline day can separate them (chapter 15).
- **Cost:** seconds; under a minute for the rate.

### 11. The twin's own drawing at after-DOI knobs
- **Alternative:** at DOI 0 with after-DOI floors (about 8.5, where floors before DOI run 9.7-11.1 at the 10th-90th percentile), the twin draws light pictures whatever the activity, because it never saw that combination.
- **Already against it:**
  - entry 1;
  - the sunglasses' DOI+, at the same floors, re-evokes like its DOI- (0.563 and 0.557);
  - the starting picture does not matter: DOI+ from the photo and from the blank re-evoke 0.522 and 0.515.
- **For it:** the after-DOI re-evoke shortfall grows as knob planes are added:
  - no knobs: 0.599 -> 0.590 (100 images)
  - gain and floor: 0.638 -> 0.572 (seven images)
  - three knobs: 0.622 -> 0.528 (seven images)
- **Control:** noise-free targets. Take the twin's own response to the photo at DOI 0 with (A) the held-out trials' knobs and (B) each DOI+ trial's knobs. Invert each from the grey blank at DOI 0 with those knobs, five seeds together and each alone, and read the results with the corrector. Also check how well the five seeds agree on those responses; ensemble members disagree off their training data (Lakshminarayanan, Pritzel & Blundell 2017).
- **If** B draws light and restores like DOI+: the twin draws the remainder at after-DOI knobs with no trial in it at all. That is a property of the lens at those settings, and every reading of DOI+ at its own knobs carries it.
- **If** B draws and restores like A: the twin's setting is not the cause.
- **Cost:** about 70 metamers, under a minute; the seed agreement takes seconds.

### 12. "How far", tested against haze
- **Alternative:** the ruler's 1.36 pixels on DOI+ (against 0.47 for the held-out) is grain and haze over the flat surround, read as flow. Flow is undefined where the photo has no gradient (Horn & Schunck 1981), and brightness changes break TV-L1's constancy assumption (Wedel et al. 2009).
- **Already in the records:**
  - Planted 1-3 pixel warps come back at only 0.20-0.24 pixels of flow through the lemur's corrector. A true 1.36-pixel displacement would have to be one it does not undo at all.
  - At 6,000 steps by InDI, the DOI+ median falls to 0.53 pixels (held-out 0.22).
- **Control** (chapter 33's test 3):
  - give the photo and the held-out restorations the DOI+ restorations' surround level, grain and contrast, with no motion, and read them with the same ruler;
  - measure "how far" only where the photo has structure (gradient above its median: the face and eye);
  - check the flow's coherence (its affine share is already stored).
- **If** these motion-free changes alone read 1-1.5 pixels, and DOI+'s excess sits in flat areas with incoherent flow: the ruler cannot support "features displaced".
- **If** coherent flow of more than a pixel follows the face and eye where the held-out's is small: there is a displacement this corrector does not undo, larger or wider than anything the morphs taught it.
- **Cost:** about a minute on the box's processors.

### 13. Which form, if something survives
- **Alternative:** whatever survives entries 6 and 7 is one of DOI's known V1 effects, drawn by the lens:
  - per-cell gain changes: weak responders turned up, strong ones down, tuning kept (Michaiel, Parker & Niell 2019);
  - weaker surround suppression (the same paper);
  - a self-organized lattice (Ermentrout & Cowan 1979; Bressloff et al. 2001);
  - a breathing or drifting warp;
  - a shift of gaze.
- **Control:**
  - seconds, on stored pictures: the remainder's radial spectrum and its orientation against the photo's contours; the flow's zoom, rotation and shift (deformation.stretch already returns them), whether seeds agree within a trial, and whether the sign changes between trials;
  - about 5 minutes: per-cell gain plants on the held-out (each cell's after-over-before ratio from the other images, fitted on split halves), read like entry 6;
  - about 5 minutes: metamers of the nine 61-second blank pauses before and after DOI, described by Portilla & Simoncelli statistics and read with a discriminant in bits.
- **If** it is structured (a narrow spectral peak shared with the sunglasses and the pauses, coherent zoom the seeds agree on, or a per-cell plant that reproduces it): the population represents the scene differently, and the test that reproduces it names the change.
- **If** it is haze (a broadband or low-frequency excess along the photo's own edges, short incoherent flow): it is fidelity or gain, as in entries 6 and 7.
- **Set aside:**
  - A surround test through the twin's DOI input would read the twin at DOI 1, a reading Doug took off the pages on 12-10. His to rule.
  - A leftover trace of the previous image is mostly ruled out by the order shown: nine of the ten after-DOI lemur trials followed the lemur itself.

### 14. The null's two trials
- **Alternative:** the held-out pair is the last two repeats shown before DOI, and among the most photo-like:
  - re-evoke 0.634 and 0.635, every knob inside the trained range;
  - as made 0.111, against 0.136 for the training singles.

  An unseen DOI- trial unlike the eight may also come back far. And two held-out trials cannot give a p-value below 1/3 (Bates et al. 2023).
- **Already in the records:** the sunglasses' harder held-out pair comes back at 1.9 times its training singles; the lemur's at 1.15 times.
- **Control** (chapter 33's test 8). Start with the hardest fold:
  - hold out the first two repeats shown (2648, 2649), which have the lowest re-evoke (0.550 and 0.593); 2648 also has the highest floor (11.07);
  - rebuild the set, train at 2,000 steps, and read them beside DOI+.

  Then run all five folds, placing each DOI+ trial among the ten left-out DOI- trials:

```
p = (1 + number of left-out DOI- trials restored at least as far) / 11
```

- **If** the hard fold comes back near the held-out, and DOI+ trials sit beyond all ten: the remainder exceeds DOI-'s own spread, trial by trial (1/11 at best for one photo).
- **If** it comes back at 0.07-0.13: much of the lemur's gap comes from the easy held-out pair, and only DOI+ trials beyond all ten count.
- Even the hardest DOI- trial sits above most DOI+ singles in gain and re-evoke. The folds calibrate DOI-'s edge; the plants in entry 6 calibrate DOI+'s range.
- **Cost:** the hard fold about 25 minutes (set about 18, corrector 5); all five folds 35-75 minutes.

### 15. Other moments, and the recording itself
- **Alternative:** each photo's runs are a single moment each. DOI's motor effects (head twitches, Halberstadt & Geyer 2013; paw stereotypy, Michaiel, Parker & Niell 2019) or its effect on blood flow (Zirkel et al. 2025, preprint) change some cells on some trials.
- **Control:**
  - remake the sunglasses with knob variants from its training trials only, then rotate it;
  - run more photos, each with its own pair of runs;
  - Suite2P's per-frame registration offsets inside each lemur trial, if the lab pull has them;
  - pupil and running data, once Erin's recovery allows;
  - a saline or drug-free day with the same four recordings (Erin).
- **If** remainders track each run's gain and state across photos: they belong to the moment, which is DOI's if DOI set the state.
- **If** remainders appear in photos whose runs match in gain and light, and outside motion events: they are DOI's change in those photos' representation.
- **Cost:** about 30 minutes a photo; rotation 35-75 minutes; registration a few minutes if the offsets are in the lab pull; the saline day is new data.

## Run first
1. **Entry 5**, the item-by-item join: already in the records, seconds.
2. **Entry 6**, the gain plants with their knob-only arm.
3. **Entry 7**, the two full metamers and the DOI+ k-curve.

Entries 6 and 7 can go in one launch of about 8 minutes on the box's card, read by both saved correctors with every known answer, coordinated with the twin pipeline's session. Entries 8 to 10 can read the same stored pictures in seconds. The hardest fold (entry 14) comes next.

Where this stops:
- If the gain plants reproduce the remainder, the lemur's remainder has its name, and the work moves to chapter 31's second detector, trained with DOI's simple features. Its knob range is Doug's to rule (chapter 33, question 4).
- If they don't, the fold, the rotation and entry 13 follow.

## The reading now
- **What it can be called:**
  - DOI+ restorations of the lemur stay farther from the photo than the held-out DOI- trials, at 2,000 and 6,000 steps and in both reads.
  - Moving the three knobs alone leaves most of that distance.
  - That describes how the after-DOI activity reads through this lens: a lower-gain sample of the lemur that the twin re-evokes less well (re-evoke 0.49 against 0.63-0.65 for single trials), drawn light and broken.
- **What it cannot yet be called:** a photograph of what DOI changed in the representation beyond its cut in gain.
  - No unseen DOI- input at DOI+'s gain has been read.
  - The photo itself comes back as far, in one read at each level.
  - The window distance is spread across the whole window, not local.
  - "How far" has not been tested against haze.
  - The sunglasses cannot show anything below 0.07.
- **My guess:** the gain plants come back light and account for most of the single-trial gap, and the k-curve falls toward the held-out by k = 10.
  - Then the remainder is DOI's gain cut as this lens draws it. Whatever survives the plants, such as the bright distortions in a few rows, is the part worth photographing.
  - If the plants come back near 0.04 while DOI+ stays far, I am wrong and the remainder is in the pattern.
- **For David**, the established methods that would reproduce this:
  - injection and recovery in the activity (chapter 33's test 7);
  - conformal p-values from rotation (Bates et al. 2023);
  - the per-position Gaussian, which uses no network (PaDiM, Defard et al. 2020), read beside the corrector.

## Sources

Records (under c:/Source/dna-platform/altered-states/):
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/corrector/corrector-22220-medium.json
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/corrector/corrector-22220-large.json (6,000 steps and the knob control's read)
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/corrector/corrector-14089-medium.json and corrector-14089-small.json
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/corrector/corrector-22220-medium.npz, corrector-22220-large.npz, corrector-14089-medium.npz and their -geometry.npz
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/dataset/catalogue-set-22220.jsonl and catalogue-set-14089.jsonl (knobs and re-evoke for each item)
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/dataset/set-22220.json (knob move each way: gain 0.484, floor 0.398, entropy 0.471)
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/dataset/controls-22220.json and catalogue-controls-22220.jsonl
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/knobs/knobs-22220.json
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/fill/fill-22220.json
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/pages/corrector-22220-medium.png and corrector-22220-large.png
- c:/Source/dna-platform/altered-states/src/analyses/metamer-anomaly-detection/corrector.py (one_call tells every input sigma0; the knob guard in the_set)
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/knobs/population-six-knobs.json
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/light-ruler/checks.json (image responses across DOI: x0.831 as recorded, x1.035 over the light)
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/artifacts/33977-suite2p/reliability/reliability.json
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-knobs3-floor/preview.json and instantaneous-own-knobs.json
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-knobs-floor/instantaneous-own-knobs.json
- c:/Source/dna-platform/altered-states/src/analyses/digital-discriminant-twin/.cover.md (line 192)
- c:/Source/dna-platform/altered-states/library/.lib/photographing-consciousness/15-time-and-doi.md, 31-the-metamer-anomaly-detector.md, 32-undo-all-of-doi-minus.md, 33-the-training-set-researched.md

Papers:
- Michaiel, Parker & Niell 2019, A hallucinogenic serotonin-2A receptor agonist reduces visual response gain and alters temporal dynamics in mouse V1, https://doi.org/10.1016/j.celrep.2019.02.104
- Azimi et al. 2020, Separable gain control of ongoing and evoked activity in the visual cortex by serotonergic input, https://elifesciences.org/articles/53552
- White, Azimi, Staadt, Song, Knöpfel & Jancke 2026, Psychedelic 5-HT2A agonist increases spontaneous and evoked 5-Hz oscillations in visual and retrosplenial cortex, https://pmc.ncbi.nlm.nih.gov/articles/PMC12894671/
- Stringer et al. 2019, Spontaneous behaviors drive multidimensional, brainwide activity, https://doi.org/10.1126/science.aav7893
- Hendrycks & Dietterich 2019, Benchmarking Neural Network Robustness to Common Corruptions and Perturbations, https://arxiv.org/abs/1903.12261
- Zhang, Zuo & Zhang 2018, FFDNet: Toward a Fast and Flexible Solution for CNN-Based Image Denoising, https://arxiv.org/abs/1710.04026
- Delbracio & Milanfar 2023, Inversion by Direct Iteration: An Alternative to Denoising Diffusion for Image Restoration, https://arxiv.org/abs/2303.11435
- Meissen, Wiestler, Kaissis & Rueckert 2022, On the Pitfalls of Using the Residual Error as Anomaly Score, https://arxiv.org/abs/2202.03826
- You et al. 2022, A Unified Model for Multi-class Anomaly Detection, https://arxiv.org/abs/2206.03687
- Wang, Bovik, Sheikh & Simoncelli 2004, Image quality assessment: from error visibility to structural similarity, https://doi.org/10.1109/TIP.2003.819861
- Lakshminarayanan, Pritzel & Blundell 2017, Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles, https://arxiv.org/abs/1612.01474
- Horn & Schunck 1981, Determining optical flow, https://doi.org/10.1016/0004-3702(81)90024-2
- Wedel, Pock, Zach, Bischof & Cremers 2009, An Improved Algorithm for TV-L1 Optical Flow, https://doi.org/10.1007/978-3-642-03061-1_2
- Bates, Candès, Lei, Romano & Sesia 2023, Testing for outliers with conformal p-values, https://arxiv.org/abs/2104.08279
- Niell & Stryker 2010, Modulation of visual responses by behavioral state in mouse visual cortex, https://doi.org/10.1016/j.neuron.2010.01.033
- Reimer et al. 2014, Pupil fluctuations track fast switching of cortical states during quiet wakefulness, https://doi.org/10.1016/j.neuron.2014.09.033
- Deitch, Rubin & Ziv 2021, Representational drift in the mouse visual cortex, https://doi.org/10.1016/j.cub.2021.07.062
- Marks & Goard 2021, Stimulus-dependent representational drift in primary visual cortex, https://doi.org/10.1038/s41467-021-25436-3
- Ermentrout & Cowan 1979, A mathematical theory of visual hallucination patterns, https://doi.org/10.1007/BF00336965
- Bressloff, Cowan, Golubitsky, Thomas & Wiener 2001, Geometric visual hallucinations, Euclidean symmetry and the functional architecture of striate cortex, https://doi.org/10.1098/rstb.2000.0769
- Portilla & Simoncelli 2000, A parametric texture model based on joint statistics of complex wavelet coefficients, https://doi.org/10.1023/A:1026553619983
- Halberstadt & Geyer 2013, Characterization of the head-twitch response induced by hallucinogens in mice, https://doi.org/10.1007/s00213-013-3006-z
- Zirkel et al. 2025 (preprint), Psilocybin Prolongs the Neurovascular Coupling Response in Mouse Visual Cortex, https://www.biorxiv.org/content/10.1101/2025.07.25.666803
- Defard, Setkov, Loesch & Audigier 2020, PaDiM: a Patch Distribution Modeling Framework for Anomaly Detection and Localization, https://arxiv.org/abs/2011.08785
