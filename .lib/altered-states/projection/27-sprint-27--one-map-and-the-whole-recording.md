# Sprint 27 — One map, and the whole recording

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `running` (2026-12-13). See [Where things stand](#where-things-stand).
- **before it:** [Sprint 26](26-sprint-26--the-floor-and-the-light.md), the floor and the light (loop 5, the twin with
  no sine map, kalman-for-suite2p.pdf Part 2).

---

Three things he asked of Sprint 26's twin, and one he left open. The floor with nothing held out. Whether the sine map
adds anything to the twin on it, and whether one sine map across every epoch takes away what the map was for. The
spontaneous metamers shown as pictures. And, if I can see one, a fuller Kalman model than his a x + b.

## The request, verbatim

Doug, 2026-12-13, after reading the report's Part 2:

> I'm not sure. I like the MEI. I'm not sure they are worse. They might capture the functional bipartite structure
> better than any. They feel like a combination of the other two. Does the sinemap add anything to this twin? I would
> love it if you put something visual about the spontaneous metamers to see what this looks like. I imagine we need one
> sine map for all epochs, which might basically kill the purpose. Like, when we do the twin, what if we take one
> sinemap on DOI- and DOI+, and when we do the three matched, one sine map across them all. That might change the
> result and it might possibly remove the utility of the sine map - but maybe give it a check
>
> Don't hold out anything after training Kaiman. we aren't doing anything predictive. You can do forward backward
> filtering, Nothing needs to be caual because there is nothing in our model that affects the data. The goal is to
> remove what we think might be spurious. If you can see other ways to articulare the Kalman filter that is a more
> sophisticated model that might help, don't stick to my linear form. Maybe you can see an obvious extension of it
>
> No need to hold anything out right? Do I make sense there? We're not encoing some secret thing about our result in
> the filter. It is just a correction

**His reading of the MEIs stands:** the Kalman twin's MEIs may carry the functional bipartite structure best, a
combination of the other two. The report's T2 mark ("the same MEIs, not clearer than the sine map's") was my reading
of a picture, not his. The new MEI pages put every twin's MEIs of the same cells side by side for him to read. They
carry no number.

## Holding out: my answer

Yes. The floor never sees which window is a repeat, so it cannot carry our result. The smoother already runs forward
and back. Loop 5 held out the repeated test images' windows, 26% of the image recordings' windows, both where the
numbers were learned and where the floor was smoothed. That was only so the gain check on those repeats could be
called held out. It also put the test images through a different path from the training images. Now nothing is held
out (floors.py `--whole`).

The one case where holding out ever mattered: a correction's number fitted to make the responses look right. Loop 6
fitted each field's light power to flatten the repeats' gain. The check of that same gain cannot then fail, and it
could remove a real slow change in the animal. The cure is not to hold some responses out. It is not to fit a
correction's numbers on responses at all: the light stays at power 1, set by the physics.

## The variants

All on the maximin twin's 744 cells (`--cells-of 33977-suite2p-baselined`), DOI-, taught 100 samples of rest at even
intervals, five seeds, the pipeline's training:

```
data                                        map                                   twin folder
maximin (33977-suite2p-baselined)           each recording its own (as always)    sine-map-even-100           made
                                            none (the lab's NeuroNormalizer)      no-map-even-100             made
                                            ONE over the three matched            one-map-even-100            new
loop 5, the repeats held out                none                                  maximin-cells-no-map-...    made
loop 5, nothing held out (-kalman-whole)    none                                  maximin-cells-no-map-...    new
                                            each recording its own                maximin-cells-sine-map-...  new
                                            ONE over the three matched            maximin-cells-one-map-...   new
```

**One map** (twin.py `--one-map`): his algorithm unchanged, made once per cell over every value it took in the three
recordings the twin's match links: every trial of 12-1, and every bin of 12-2 and 17-1. The training responses, the
samples taught, and rest before and after DOI are then on one map.

"When we do the twin ... one sinemap on DOI- and DOI+" I read as the same rule for a twin of both image recordings
(12-1 and 17-3 on one map). This sprint's twins are DOI- twins on the three-recording match, so the one map here is
the three matched. The DOI- and DOI+ pair is the next place the rule goes, at his word.

**Each test, every twin:**

- explained variance on the 100 repeated test images (each on its own targets, which are not like for like across
  maps);
- the MEIs of the same 24 cells, by eye;
- the rest test (the share of the distance from grey still left, own scale, every start);
- and the spontaneous metamers as pictures: rest moments before and after DOI through every twin, beside the same
  moments scrambled across the cells.

## Predictions, written before anything ran

- **W1, nothing held out barely moves the floor.** Its reach is 3 to 7 minutes and a test trial's windows span 1.5 s,
  so the smoother's floor under them was already set by their neighbours. The 12-1 gain trend stays within 2% an hour
  of loop 5's +1.15. The units at FEV >= 0.15 stay within 2% of 2,567 / 1,868.
- **W2, the no-map twin on it** explains within 0.01 of loop 5's (FEVE 0.537 on the 353 cells) and keeps the same MEIs.
- **S1, the sine map on the Kalman data** (each recording its own) explains at least the maximin's sine-map twin's
  0.560 on its own targets. A sine-map twin sees only each cell's order of values within a recording, and the light
  removes a slow drift that reorders them; the maximin's map could not. On the rest test it lies farther from rest
  than the Kalman twin with no map, as the maximin's did (0.89 against 0.82).
- **O1, one map keeps what the map does within the image recording.** On both datasets the one-map twin explains
  within 0.01 of the per-recording map's and makes the same MEIs: the image responses' levels move only by where
  rest's values fall among them.
- **O2, the one map changes the reading after DOI, not before.** Rest before DOI was already read on 12-1's map, so its
  distance left moves by less than 0.03. Rest after DOI is no longer read against the images after DOI, so it moves
  more than rest before. I do not predict the direction.
- **O3, on whether one map removes the map's use** (his guess): I expect it does not on explained variance or MEIs (O1)
  and that whatever the map does for the reading after DOI is gone by construction. That would mean the per-recording
  map's work was the session normalisation, which the light now does in the data's units.

## Is it principled? His question, and the compaction

Doug, 2026-12-13, while the runs went: *"Are you operating in a principled way? Do you believe you are creating a Kalman
filter that is well-formed, and respects the assumptions? Are you checkign what the result is, seeing if your approach
works, and then adjusting? Are you compacting theoretically so as to produce the simplest thing? That is usally where
the best result is - when you truly undertsand the problem"*; and *"I assume you are working with the original suite2p
and not ones with the floor removed right?"* (Yes: every floor is read from the lab's stored F - 0.7 Fneu, before any
baseline; the maximin dataset gives only the comparison twins and the 744 cells.)

My answer: not fully. The pieces are published; the whole is a chain of patches (the light, then a per-cell
random-walk floor read on windows selected by their own values, then OASIS), and its Gaussian assumption is broken
where activity sits inside the noise. The compaction our own paper's model gives: if each cell's optics hold still,
**the floor and the gain move with one thing per field, the light**, and each cell needs one constant -
floor_i(t) = d + beta_i l(t), activity = (y - d)/l - beta_i - with no per-cell floor that moves on its own. A Kalman
filter then has one proper job: the field's light as one shared state, measured by the field's mean intensity, every
cell's quiet level and every cell's noise.

**The noise as a second meter of the light** (`run-20261213-0553-noise-light`, CNMF's noise level by minute): before
DOI it falls with the light ruler in all four fields (log slopes 0.90 to 1.22, r 0.85 to 0.91; ninth by ninth within
about 2%, the dim fields included). So the light is right, and the dim fields' low first ninth after loop 5 (0.71,
0.75) is not the light's: the maximin divided by the same light gives a flatter gain there, and loop 5's first ninth
sits 7% (field 2) and 12% (field 4) below it - **the per-cell Kalman floor makes it**. After DOI (17-3) the light falls
5% while the noise holds: noted, not acted on.

**Predictions for the straight-line test** (`light_line.py`, each cell's floor the 8th percentile of each minute;
written before its numbers came home):

- **L1:** the straight line in the measured light explains most of each cell's floor's movement over 12-1's minutes
  (median share above 0.6): the light falls 14% and the floors move with it.
- **L2:** the cells' light (the floors' rank-one factor with a common offset) agrees with the measured light within 2%
  in every field before DOI, as the noise did.
- **L3:** d agrees between the two halves of the cells by unit id within 10%.
- **L4:** each cell's own slow movement, left after the line, is small for the percentile floor (median ratio 1.5 to
  3: some slow activity lifts even the 8th percentile) and larger for loop 5's Kalman floor, whose per-cell freedom
  follows slow activity.

## Where it stops

At the seven twins measured (explained variance, MEIs, the rest test, the pictures), the report extended with them,
every page looked at. The fuller Kalman model is built only if one passes the paper and the simulated recording first,
and its twin is the last step.

## Where things stand

*(edited, never appended; last edited 2026-12-13)*

- Code: floors.py `--whole`, deconvolve.py variant `kalman-whole`, its config
  `33977-suite2p-baselined-kalman-whole.toml`, checks.py's version, twin.py `--one-map` (and `--cells-of` held to any
  of the reference dataset's maps with the same draw and count), the_clip.py `--twins maps`.
- Next: run A (CPU) the floor with nothing held out, its dataset, score and checks; run B (the card) the maximin
  one-map twin, measured and its first passes; then run C, the three Kalman twins on the new dataset.

## Wrong turns, so they are not taken again

*(none yet)*
