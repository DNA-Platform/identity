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

## The loop

For every product: make it, **look at it** (render it and read it), check it against the goal and against the file each
number comes from, correct it, look again. Nothing enters the deck unseen. A result that contradicts the story is
reported as it is.

## Where it stands

1. **Data** - done. Pulled, gated, scored:
   - `33977-suite2p-baselined` on the box; here, being rebuilt from its received files;
   - `33328-suite2p`, `33328-suite2p-baselined`, here and on the box;
   - all three in the data cache: configs in `src/pipelines/digital_twin/configs/`, labelled in the
     [data catalogue](../../data/.cover.md).
2. **The matched cell code and FEV, here** - running for 33328's two; 33977's when its files land.
3. **Cell counts** - after 2.
4. **The wiring** - a workflow is planning the run matrix, the runner changes for the new datasets (map and no map),
   and the scorecard's new lines.
5. **Box runs** - after 4: the new data's twins (pipeline, standardization, the two conditions), MEIs, metamers, the
   instantaneous metamers test, 33328's twins.
6. **The scorecard** - after 5.
7. **Figures**, each looked at and corrected - after 5.
8. **The deck**, rendered, looked at, corrected - last.

## Links

- The new datasets: [the data catalogue](../../data/.cover.md#suite2p-with-the-floor-done-right-2026-12-11);
  [lab-pull](../../../src/analyses/signal-correction/lab-pull/.cover.md); the scores,
  [33977](../../../src/analyses/signal-correction/lab-pull/artifacts/score-tau-0.5.json) and
  [33328](../../../src/analyses/signal-correction/lab-pull/artifacts/score-33328.json).
- The matched cell code: [matched](../../../src/pipelines/matched/.cover.md).
- The sine-map test as the report ran it: [the floor test](../../../src/reports/caiman-and-suite2p/.cover.md#the-floor-test-2026-12-11-not-yet-run),
  [most-exciting-image-standardization](../../../src/analyses/most-exciting-image-standardization/.cover.md).
- The scorecard: [scorecard.py](../../../src/analyses/digital-discriminant-twin/scorecard.py).
- The instantaneous metamers: [spontaneous-metamers-v2](../../../src/analyses/spontaneous-metamers-v2/).
