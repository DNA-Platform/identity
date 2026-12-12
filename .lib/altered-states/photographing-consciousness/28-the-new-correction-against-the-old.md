# 28. The new correction against the old: the report

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** building (2026-12-11, 23:00). The loop below runs until the deck is done.

---

## Doug's words

2026-12-11, in order:

> *"So wait, you have the datasets? Can you bring them here, label them accordingly, and you can start doing experiments
> on building the right twins"*

> *"Use the matched cell code because that is how we do it. You can just run it for the new datasets if you integrated
> them into the old data cache here on this computer"*

> *"We have the trained DOI=/- and the trained DOI- with the two spontaneous. Those are the two conditions right?"*

> *"You are going to do a test to see if you need the sine map at all. You can use teh caiman and suite2p report to see
> how we tested it and run that"*

> *"Can't we use FEV and oracle scores and whatever make sense to test the old versus the new, both sine map and without
> for suite2p. We can use the MEI and metamers as the by eye check. We want to see new correction vs old, sine map vers
> non twins and then compare DOI- and DOI+. Let's see what we accomplsihed. You can report cell counts too. WE want to
> know how many more cells we got from the cutoff"*

> *"There are other measures right like FEVE?"*

> *"And then we need to do the instantaneous metamers test. Want to put this all together in the caiman suite2p report?
> These reports are all related to that"*

> *"Looking forward to the report. Please try to get it done entirely. Remember to look and iterate and look. Don't just
> do, Correct yourself, anchor yourself on the goal and loop until it is achieved please"*

> *"Remember that all datasets should be on my side of the system too. My machine should have the data"*

> *"Really looking forward to this correction. Hope we can prove sinenorm not necessary"*

> *"Hope we can find one solution that produces the best result in terms of number of cells, quality of the MEIs and
> metamers in the various contexts... WE need to find one solution that is an optimum for all of them, because it's all
> a matter of relsolution. There shouldn't be a tradeoff"*

> *"Wow amazing! And we'll compare MEIs sinenorm and without. It they coincide, we don't need it"*

> *"Looking forward to seeing clear, easy to understand results in the report"*

> *"I dont see an improvement. Not sure I can say we accomplished anything. Perhaps the instantaneous metamers have
> something to say. Does that have sinenotm or not? Maybe you can check that"* (on the deck's metamer slide,
> 2026-12-12)

> *"Can you please get metamers in there? WE need to see more. Instantaneous metamers please"*

> *"Why does 33328 not have metamers? We will need to account for that"*

**His reading of the metamer slide stands: no visible improvement in the image metamers.** The gains are in the numbers
(cells, FEV, the oracle, DOI's effect on FEV); in these pictures they do not show. The deck says so. Then:
- **Instantaneous metamers first.** Run 4 launched beside Run 2a, the new correction's twins first, sine map and no
  map. Until now every instantaneous metamer was made on the sine map.
- **33328's image metamers go in.** Run 1 made them; the first deck left them out. Method 7 against the new
  correction, the same seven images. Its cells see 18-19% of the screen, so its metamers carry less of the image.
- **33328 has no spontaneous recordings**, so the instantaneous test is 33977's alone. The deck states it.
- **No metamer correlations as evidence**: the pictures, judged by eye.

> *"I do want to know if sinenorm is making things worse. Build a grid of things to try and test and get tthem in the
> report. We want to evaluate"*

**The grid** (being built, 2026-12-12): every combination of

- **the data**: as delivered, the per-trial floor, the new correction;
- **the normalization**: the sine map, none (the lab's), and a plain rank map only if a published source supports it;
- **the twin**: before DOI, after DOI, the DOI+/− twin, the DOI− twin with the two spontaneous recordings;
- **the mouse**: 33977, and 33328 for the image twins.

Each is judged by every test:

- the rank correlation (the fair footing for map against none);
- FEVE in the recording's units (the sine twin mapped back, chapter 27);
- the test correlation;
- MEIs, image metamers and instantaneous metamers by eye;
- cells at the cutoff.

> *"We need to see, not see the grid. Grid is summary but we need to see tangible examples"*

**The deck is pictures first.** Every comparison is shown in tangible examples:

- **MEIs**: the same neurons side by side, sine map against no map, old against new, CaImAn beside them, eight to a
  slide; all the rest on appendix pages.
- **Image metamers**: the same images before and after DOI, from the DOI+/− twin with and without the map, old and
  new.
- **Instantaneous metamers**: his page form, the global metamer of rest with its single samples, before and after
  DOI, map and no map, old and new.
- **33328's MEIs and metamers.**

Each slide has one line saying what to look at, and the numbers only as support. The grid is one summary page at the
end.

> *"Keep trying to conclude. Make adjustments. Find the rgith answer. Could there be a bug? We are looking for
> canonical twins"*

> (on "the sine map keeps only each cell's ranks ... so with the map, old and new data look nearly the same to the
> twin") *"yes this is the expression that I solved the floor problem with sinenorm..."*

**The report's argument.** His sine map and the new correction are two solutions to one problem, the floor:

- **the sine map** removes the floor by keeping each cell's order, at the cost of its magnitudes;
- **the new correction** removes the floor at the source and keeps the magnitudes.

That is why, with the map, the delivered data and the new correction give the same metamers: the map had already
solved it. **The canonical twin is then decided by one test.** With the floor removed at the source, does the twin
still need the map?

- **The new data with no map** against **the sine map**: the MEIs of the same neurons, the metamers, the instantaneous
  metamers, and prediction on the rank footing.
- If no-map matches or beats the map, the map can go.
- If the map still wins, it does more than handle the floor (outliers, scale between cells, the light's drift), and it
  stays.

**Every slide is held to that.** Each one opens with its answer in one plain line, shows one picture, and uses large
text and few numbers, with the compared ones side by side. The method comes before the result; detail goes to the
appendix. Every page is rendered and read as he would read it before it goes in, and any that takes effort to read is
redrawn.

**The sine-map criterion is his:** the same neurons' MEIs from the twin on the sine map and the twin without it, on
the new data, side by side. **If they coincide, the map is not needed.** By eye first, every reliable neuron on pages;
the aligned correlation between each neuron's two MEIs beside it as support, never the verdict.

## The goal

**One deck in [the CaImAn and Suite2P report](../../../src/reports/caiman-and-suite2p/.cover.md)** that shows what the
new correction accomplished. The new correction is Suite2P with the floor done right: the lab's own Suite2P default,
each trace's baseline off before OASIS ([chapter 3](03-the-literatures-correction.md)). The deck shows it:

1. **Cell counts.** How many more cells the cutoff keeps (FEV ≥ 0.15): per recording, and in the matched sets the twins
   train on (the matched cell code).
2. **Old against new**, by the scorecard's measures ([chapter 17](17-quantifying-the-microscope.md)):
   - the data: FEV, the oracle;
   - the twins: FEVE, correlation to the average, the rank correlation as the one footing for map and no map.
3. **Sine map against none**, the same measures, and the report's MEI test: does Suite2P need the map at all?
4. **DOI− against DOI+**, in both conditions:
   - the trained DOI+/− twin;
   - the trained DOI− twin with the two spontaneous recordings.
5. **By eye**: MEIs and metamers.
6. **The instantaneous metamers test**: rest before and after DOI, global against instantaneous
   ([chapter 16](16-spontaneous-metamers.md)).
7. Both mice where the data allow: 33328 is images only.

**The verdict question:** is there **one solution** that is best on every count? The counts are cells at the cutoff,
the twins' scores, MEI quality, and metamers, image-evoked and instantaneous, before and after DOI. The scorecard lays
every candidate across all of them and says whether one dominates. Doug expects no trade-off, because all of these are
resolution. If one appears, it is shown where it is and its cause is sought, not hidden.

Every dataset is on both machines, checked by hash, before it counts.

## The loop

For every product: make it, **look at it** (render it and read it), check it against the goal and against the file each
number comes from, correct it, look again. Nothing enters the deck unseen. A result that contradicts the story is
reported as it is.

## Where it stands

2026-12-12, afternoon. **Every run is home and closed**: the variants, Run 1, Run 2a, Run 3 and Run 4; the three
machines on one commit (`207e87d5d`). Run 2b (33328's standardization) is not launched: low priority, the appendix.

1. **Data** - done: pulled, gated, scored, in the cache, labelled in the [data catalogue](../../data/.cover.md), on
   both machines checked by hash.
2. **Cell counts, FEV, the oracle, the pair twins** - done (Results, below).
3. **The MEIs** - done, with a retraction (below): without the map the new correction's MEIs carry a pixel-scale
   cross-hatch no other version has. **The canonical candidate is the new correction with his sine map.**
4. **The instantaneous metamers (Run 4)** - done, looked at, in the deck. **They change the rest story**:
   - As delivered, single moments of rest before DOI read as the blank screen, after DOI as images: the old result.
   - With the new correction, single moments of rest read as images **on both days**, with the map and without.
   - Read through the before-DOI map, the delivered data's after-DOI moments are as flat as before DOI. Their after-DOI
     structure appears only through the after-DOI day's own map.
   - With the new correction, a moment before DOI reads only a little flatter than its own values scrambled.
   - His measure, median of 24, sine map, before -> after DOI on its own day's map:

     ```
     as delivered         0.032 -> 0.140    (on the before-DOI map: 0.031)
     the new correction   0.130 -> 0.160    (on the before-DOI map: 0.116)
     ```

   - **Doug's reading** (2026-12-12): *"the correction really isn't working. You'll have to dig into that. We want to
     improve the instrument we are building. Why didn't this work? Your floor almost did. It did better than this I
     think. So what's going on? Where would you explore next?"*
   - **Why** (scratchpad `rest_distance.py`, on each first pass's own targets): the distance of a target from the
     grey screen's activity in the metamer objective's units, mean over the cells of ((r - grey) / cell_std)^2. Rest
     reads blank before DOI only where a real moment is much closer to grey than its own scramble:

     ```
     before DOI                 moment   scramble   reads
     delivered, no map          0.72     2.18       blank
     floor trend off, no map    0.81     2.56       blank
     floor bound, no map        0.62     2.79       blank
     delivered, sine map        0.77     1.22       blank
     floor signed, sine map     1.01     1.03       images
     new, sine map              0.96     0.99       images
     new, no map                0.59     0.66       images
     ```

     Neither distance alone nor how concentrated a moment's deviation is (top 5% of cells: 0.60 floor bound, 0.67
     new, no map) separates them. **Each cell's own level at rest does**: where cells keep a stable level of their
     own, a moment matches the taught grey pattern and its scramble does not. The trend-off and floor-bound twins keep
     each cell's floor level (m_bar) and drop only its drift; the sine map normalises the level away; the new
     correction's 60 s maximin baseline removes it by construction.
   - **The test, checked** (2026-12-12, evening; scratchpad `level_check.py`, the same targets). Each moment split
     into each cell's level (its mean over the 24 moments) and the moment's fluctuation; a third target keeps each
     cell's own level and moves only the fluctuations between cells (a fixed cyclic shift by half the cells):

     ```
     before DOI                 real    scrambled   level kept, scrambled   level alone
     delivered, sine map        0.774   1.215       0.790                   0.041
     delivered, no map          0.723   2.180       0.712                   0.039
     floor trend off, no map    0.810   2.560       0.837                   0.053
     floor bound, no map        0.620   2.794       0.636                   0.049
     new, sine map              0.959   0.989       0.958                   0.066
     new, no map                0.588   0.656       0.606                   0.041
     ```

     - **The scramble's gap is each cell's level, in every twin**: kept, the scramble sits as close to grey as the
       real moment. The floor twins win the comparison because their levels differ widely between cells, and that
       level is mostly the cell's brightness (the floor, 0.19 F0, about four fifths of a stored response, chapter
       [2](02-cleaning-the-lens-the-floor.md)). The comparison measures brightness, not the pattern.
     - **Before DOI every twin, the new correction included, puts each cell's rest level at its grey level** (level
       alone 0.04 to 0.07).
     - **No twin's metamer reaches a rest moment.** The share of the distance from grey still left at the end:

       ```
                                rest moment   image trial
       delivered, sine map      1.15          0.56
       delivered, no map        0.98          0.45
       floor trend off, no map  0.91          0.60
       floor bound, no map      0.89          0.59
       new, sine map            0.89          0.75
       new, no map              0.82          0.54
       ```

       As delivered with the map, the metamer ends farther from the moment than the grey screen is: nothing beats
       grey, so the picture is flat. With the new correction, an image with contrast beats grey. My reading, open:
       the delivered rest fluctuations are mostly noise that OASIS over a floor turns into events (chapter 2), which
       no image explains; the new correction keeps only events, and part of them the twin can draw. Spontaneous
       activity resembling evoked maps before any drug is published (Kenet et al. 2003, Nature 425: orientation maps in cat visual cortex at rest).
   - **Doug's model** (2026-12-12, evening): *"we don't want to remove the floor right? I was thinking that we have
     drift versus gain. Maybe they are hard to distinguish but one is additive and one is multiplicative. Floor would
     be the zero of the multiplicative. And we don't believe in drift at all. This really isn't something we can do?
     Represent it as a stationary thing with a slowly changing drift and slowly changing gain specified well enough
     to factorize them. To comprehend it, it would need to be like: a*x + b … b is correlated across all neurons, b
     could be, but is not assumed to … we definitely don't want to remove the floow. We want to know what the
     accurate floor is"*. It is chapter [4](04-one-correction-a-model-of-the-data.md)'s model at its core, designed,
     not built. In fluorescence the floor is F0 and an event is a fraction of F0, so the light moves both alike; the
     neuropil's 0.7, the lab's rescale of each movie (unmeasured in 17-1 and 17-3) and OASIS with no baseline untie
     them in the stored events. The floor is read where the cell is silent: with no drift, one number a cell, Suite2P's
     constant-percentile baseline, built for 33977 and never twinned (zero at rest 58%, against 14-27% delivered and
     75-78% with the maximin). The gain is read from the repeated images (Lin 2015).
   - **Separable under which constraints** (Doug: *"Yeah but you need constraints for those things to be separable.
     Do we need the Kalman filter or something?"*). Two images the cell answers differently, in a stretch where a and
     b hold still, give both; one grey screen gives only a·μ0 + b. The constraints, each his: x's zero at the cell's
     silences; a = 1 in a reference stretch (12-1); each cell's response to each image the same all day (from the
     repeats); a and b slower than the images change, the Kalman smoother's job (a and b random walks, given the
     responses a dynamic regression, West & Harrison; chapter 4 has it as Gaussian processes, Yu 2009); b shared in a
     field, tested, not assumed. Rest has no second level: b from the silences and a from a single event's size in the
     fluorescence (MLspike, Deneux et al. 2016), or a and b carried from the image recordings beside it, which needs
     the lab's rescale of each movie undone (a jump in a and b at every recording; unmeasured in 17-1 and 17-3).
   - **The filter** (Doug: *"How might you specify a kalman filter to help with this. It is a filter. That is what we
     want. And we can probably do a non-realtime version. Filtered forward and backwards?"*). Forward then backward is
     the Kalman smoother (Rauch, Tung & Striebel 1965); its noise sizes by expectation-maximization (Shumway & Stoffer
     1982). Per cell, trial by trial: state (a_t, b_t), each a random walk with small steps q_a, q_b (q_b = 0 is no
     drift at all); observation y_t = μ(p_t) a_t + b_t + noise, μ(p) the cell's response to image p in 12-1's units,
     learned from the repeats by alternating with the smoother. The row (μ(p_t), 1) changes with the image, so a and b
     are separable there; at the grey screen it is fixed, and the smoother's own covariance shows where they are not.
   - **The problem phrased as a Kalman filter** (Doug: *"don't we train out model on DOI- under assumption that a
     should be... 1 because the system is moving all over the place and gain shouldn't change? And then we use
     something? … I'm talking about phrasing the problem as a kalman filter. You can phrase lots of problems like
     that … I believe in your implementation mor if you just have to specify a Kalman filter problem"*). In Durbin &
     Koopman's state-space form, with every 0.5 s sample of the day in time order:

     ```
     observation   y_t = f(p_t) + m_t + e_t      e_t ~ N(0, C)
     state         m_t = m_(t-1) + w_t           w_t ~ N(0, Q)
     ```

     y_t every cell's activity; p_t what was on the screen (an image, or grey at rest); f the DOI- twin; m_t each
     cell's floor, the state; C what the twin does not predict; Q how fast the floors move. His formalism,
     E[r|p] = f(p) + m and Cov[r|p] = C, is the observation equation with m allowed to move. The gain held at 1
     everywhere (his assumption before DOI; after DOI it stays 1, so DOI's own gain is left in the activity, not
     filtered away). Q and C learned on DOI- (12-1 and 12-2) by maximum likelihood; then the smoother, forward and
     backward, with them fixed, on 17-1 and 17-3. Out: the floor at every sample with its uncertainty; the activity
     on that floor, which the twin reads. Implementation: statsmodels' state-space models (0.14.6 in the root venv),
     which follow Durbin & Koopman. Limits: a change slower than DOI-'s floors moved is called floor; the twin was
     fitted with the floor in, so the twin and the filter alternate; the lab's rescale jumps at each recording, and
     at the DOI boundary a free jump would take DOI's change of level, so that rescale is measured, not fitted.
   - **Next, in order**: (1) the rest test made to answer its question: the reached share beside his contrast, and the
     scramble that keeps each cell's level (here, on stored targets); (2) the rest test on the constant-percentile
     dataset (one box run, Run 4's size); (3) the theory paper for his a·x + b, outline first for his word.
5. **The deck** (`report/maximin-for-suite2p-deck.py`): 29 slides, no boxes on metamers. New since `3aae4b3f5`:
   - the activity, rest and images (`report/maximin-for-suite2p-meis.py`);
   - the four-version MEIs;
   - rest moment by moment, sine map and no map, the scramble, his contrast measure (`report/maximin-for-suite2p-rest.py`).
6. **For Doug's decision**:
   - merging a neuron's repeats across planes;
   - the MEI recipe's blur, the knob for the slightly finer new-plus-map MEIs;
   - the decay read (a lab table, read-only);
   - the 104 older lab folders.

## Results so far

**Run 1: the pipeline's pair twins, sine map, the matched cell code's cells**
([validation](../../../src/pipelines/digital_twin/artifacts/33977-suite2p-baselined/validation/), 2026-12-12):

```
33977, the pair's twin before DOI       old (as delivered)    new correction
  cells (pre-post, FEV >= 0.15 in both)      931                1,144   (+213, +23%)
  FEVE median (cells it can score)           0.547 (427)        0.594 (669)
  signal correlation median                  0.566              0.611
  single-trial correlation median            0.271              0.300
```

- **Before DOI the new twin is better on every median, while holding 23% more cells.**
- **Each twin's median is over its own cells**, so medians mix the gain with the new, weaker cells. The fair readings
  are on the same cells:
  - DOI− against DOI+: the pipeline's compare, below;
  - old against new: the standardization's rank correlation per cell (Run 2a).

**DOI− against DOI+ on the same cells** (the pipeline's compare: cells reliable in both recordings):

```
                                         old       new
  cells reliable before and after DOI    233       359   (+54%)
  FEVE before DOI / after DOI            0.583 / 0.651    0.617 / 0.619
  after minus before, paired median      +0.059    -0.006
  cells worse after than before          31%       52%
```

**With the old data the after-DOI twin looked better than the before-DOI twin; with the new correction they are
equal.** That asymmetry was the instrument.

**CORRECTED 2026-12-12 (the deck's science review):** "stronger with the new correction" holds for 33977's population
median only. Per neuron, 33977 barely moves (22% → 25%), and 33328 goes the other way (38% → 22% per neuron, 38% → 18%
for the population). **What the new correction does to DOI's effect: the two mice now agree**, a fall of about 20-25% in
both, where spike method 7 gave 16% against 38%. The 33977 population figures below stand as numbers; the claim was
wrong.

**The mechanism of the metamers** (`report/maximin-for-suite2p-reliability.py`, `artifacts/maximin-for-suite2p/reliability.json`):
split-half reliability on the repeated images, every unit, old → new, median:

```
                       magnitudes (Pearson)        ranks (Spearman; all the sine map keeps)
33977 before DOI       0.314 -> 0.328 (64% up)     0.255 -> 0.244 (51%: unchanged)
33977 after DOI        0.330 -> 0.367 (73%)        0.233 -> 0.246 (58%)
33328 before DOI       0.461 -> 0.529 (81%)        0.307 -> 0.353 (70%)
33328 after DOI        0.324 -> 0.490 (92%)        0.192 -> 0.323 (86%)
```

In 33977 the new correction improves the magnitudes and not the ranks, so sine-map twins draw the same metamers (Doug's
reading). In 33328 it improves the ranks too, so there even the sine-map twin could show it; his eye decides.

**DOI's effect on the recording, 33977's population** (the pipeline's explained-variance figures,
[old](../../../src/pipelines/digital_twin/artifacts/33977-suite2p/figures/explained-variance.png) and
[new](../../../src/pipelines/digital_twin/artifacts/33977-suite2p-baselined/figures/explained-variance.png); the same
matched neurons):

```
median FEV         before DOI   after DOI   fall      cells driven before (FEV >= 0.10)   of them losing
old                  0.121        0.101     -16%            1,845                              69%
new                  0.156        0.120     -23%            2,133                              71%
```

The floor added image-independent variance to both recordings and blunted the drop.

**The cell counts** ([numbers.json](../../../src/reports/caiman-and-suite2p/artifacts/maximin-for-suite2p/numbers.json),
`report/maximin-for-suite2p-numbers.py`). Old to new (gained, lost):
- 33977 before DOI 2,050 → 2,628 (+583, −5); after 1,605 → 1,890 (+307, −22).
- The pair twin's cells 931 → 1,144; the DOI− twin with the two spontaneous recordings 622 → 744; all four recordings
  329 → 381.
- 33328 before 1,516 → 1,764; after 706 → 1,043 (none lost); the pair's cells 438 → 606.
- One cross-check off by one: unit 2712 sits on the threshold, FEV 0.1500008 in the pipeline's float32 cache and
  0.1499995 in float64. The report uses the pipeline's count.

**Units are not neurons where imaging planes overlap** (2026-12-12). It showed by eye first: 33328's top MEIs
include seven units with the same MEI, at the same x-y within 2.6 µm and stacked 5 µm apart in depth. Measured on
every soma unit: the share with another unit within 3 µm in x-y and 3-20 µm away in depth, against chance (each plane
moved sideways by its own offset):

```
                                         with a partner   by chance   repeats beyond chance
33977, Suite2P (2 planes, 10 um apart)       25.4%           6.9%          18.5%
33328, Suite2P (8 planes, 5 um apart)        87.5%          15.7%          71.8%
33328, the lab's CaImAn (the same 8)         86.0%           7.0%          79.1%
```

- Every cell count here is in **units**, as the lab and the pipelines count them.
- **Old against new is unaffected**: both versions share one segmentation, so every repeat is in both columns.
- **The absolute counts overstate neurons**: 33328's by several times, in both processings, the lab's own included;
  33977's modestly.
- Whether the canonical pipeline should merge a neuron's repeats (keep its best plane) is Doug's decision.

33328's pair, old (spike method 7) against new, median FEVE / single-trial correlation:
- before DOI 0.605 / 0.332 against 0.623 / 0.360;
- after DOI 0.655 / 0.284 against 0.608 / 0.308. The after-DOI median falls over a larger cell set; same-cell
  comparison to come.

**The MEIs, four versions, the same neurons** (2026-12-12; Doug: *"Look at the before on the MEI. Much cleaner"*;
*"prove it. I have been looking at meis for a long time and I've never seen those"*). I had claimed the texture was
in all four versions; **retracted**. The DOI+/− twin's MEIs at DOI−, the eight cells both twins' first twenty hold,
one grey scale a row, and the first report's fine-detail measure (cycles a pixel below which 90% of the power lies),
median over the eight:

```
delivered, sine map   0.146   the MEIs he knows: coarse bumps at most          (cleanest)
new, sine map         0.153   close; unit 272 gains vertical stripes
delivered, no map     0.164   finer dots in the textured cells
new, no map           0.257   a cross-hatch near the pixel limit: 2136, 272, 6143, 563 at 0.37-0.38
```

**His sine map is what keeps the MEIs clean**; removing it distorts them, much more on the new correction. On MEIs
the delivered data with his map is the cleanest: the new correction gains cells and FEV but not cleaner pictures.
That is the trade-off he said should not exist; its cause is being sought, starting with the activity itself.
Figure and script: scratchpad `mei-four-versions.png`, `mei_four_versions.py` (to move into the report).

**What the correction fixed, in the activity** (scratchpad `activity-old-new.png`, `activity_old_new.py`):
- **At rest**, the delivered events never stop: a constant chatter of small events (zero in 14-27% of frames). The new
  correction keeps the same big events at the same moments and drops the chatter (zero in 75-78%).
- **Image trials**, the delivered responses ride on a floor of about 400-800 that drifts; the new correction puts it at
  zero, the big responses the same.
- **Not fixed**: a slow loss of gain, units 272 and 3718 answering strongly in the first ~3,000 trials and much less
  later, in both versions.

**Why the map matters after the correction.** With the floor gone the responses are sparse and heavy-tailed. Without
the map the few large responses dominate training and the twin fits pixel-scale detail of the images that drove them:
the cross-hatch. His map flattens that tail. The delivered floor did the same crudely, by lifting every trial.

**The standardization twins, every reliable neuron** (Run 2a; pair.json, prediction.json). MEI fine detail before /
after DOI, and the rank correlation on the 921 cells all four twins hold:

```
                       fine detail     rank correlation, same 921 cells
delivered, sine map    0.143 / 0.142   0.272 / 0.263
delivered, no map      0.147 / 0.152   0.274 / 0.265
new, sine map          0.166 / 0.140   0.308 / 0.273
new, no map            0.216 / 0.199   0.317 / 0.283   (above delivered + map in 89% / 77% of cells)
```

**The canonical candidate: the new correction with his sine map.**
- It predicts held-out responses better than anything on the delivered data.
- Its MEIs are near the delivered ones, slightly finer before DOI.
- The map costs a little prediction and keeps the pictures clean.
- **The remaining trade** is those slightly finer MEIs. The MEI recipe's blur is the likely knob; changing it is his
  decision.

**No boxes on metamers** (Doug, 2026-12-12): removed from the deck's metamer figures.

## Links

- The new datasets: [the data catalogue](../../data/.cover.md#suite2p-with-the-floor-done-right-2026-12-11);
  [lab-pull](../../../src/analyses/corrections/lab-pull/.cover.md); the scores,
  [33977](../../../src/analyses/corrections/lab-pull/artifacts/score-tau-0.5.json) and
  [33328](../../../src/analyses/corrections/lab-pull/artifacts/score-33328.json).
- The matched cell code: [matched](../../../src/pipelines/matched/.cover.md).
- The sine-map test as the report ran it: [the floor test](../../../src/reports/caiman-and-suite2p/.cover.md#the-floor-test-2026-12-11-not-yet-run),
  [most-exciting-image-standardization](../../../src/analyses/most-exciting-image-standardization/.cover.md).
- The scorecard: [scorecard.py](../../../src/analyses/digital-discriminant-twin/scorecard.py).
- The instantaneous metamers: [spontaneous-metamers-v2](../../../src/analyses/spontaneous-metamers-v2/).
