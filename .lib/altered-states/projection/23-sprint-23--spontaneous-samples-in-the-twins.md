# Sprint 23 — Spontaneous samples in the pipeline's twins

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `active` (2026-12-05). See [Where things stand](#where-things-stand).

---

The twin pipeline now trains every twin whose cells were matched into its own condition's spontaneous recording with
100 half-second samples of that recording, as its responses to the middle grey screen. It is the protocol the
analysis adopted on 2026-11-29 for one twin, moved into the pipeline for all of them. The old twins are replaced,
and set aside first.

## The request, verbatim

Doug, 2026-12-05: *"Catchup on libraries and lib and doing science, the pipelines, and the work we did recently in the
feature spaces pdf where we train a digital twin using 100 samples from pre-DOI spontaneous. Find the figure that shows
how we choose the 100 samples and the code that made it, modify the pipeline to produce twins where if the match
includes pre-DOI spontaneous, then we use the 100 sample protocol to train the twin with it. Do that for all (the
image-evoked pre-DOI and post-DOI wouldn't have this property) and rerun on the box to update the data. We are
replacing old twins, though possibly cache them for later just in case we lose something important"*.

Asked which twins of the pair on the cells of all four recordings get samples: *"pre for pre, post for post. Yes train
pre om pre-DOI spontaneous and train post on post-DOI spontaneous. JUst use 100 sampels in each case though put a link
to the figure or code that we used to justify that"*.

## What to read first

1. [Doing Science](../doing-science/.cover.md).
2. [Where things stand](#where-things-stand).
3. The module that holds the protocol and its links: `src/pipelines/digital_twin/data/spontaneous.py`.

## The figure and the code that chose the 100

- **The figure:** `src/analyses/spontaneity-and-emptiness/artifacts/33977-suite2p/figures/grey-trained.png`. It is
  page 7 of `src/reports/imaginary-representation/feature-spaces-lda.pdf` and Figure 5 of Erin's grant deck.
- **The code:** `src/analyses/spontaneity-and-emptiness/emptiness/grey_trained.py`:
  - `grey_trained` trained the pipeline's moments' twin again with 10, 100 and 1,000 samples;
  - `figures` drew the metamers;
  - `ADOPTED = 100`.
- **The result** (contrast of the held-out pre-DOI metamer):

  ```
  no samples  0.092
  10          0.076
  100         0.013
  1,000       0.017
  ```

  Post-DOI spontaneous stayed at 0.13 to 0.16, and the images were unharmed.

## Which twins

| match | twin | trained with |
|---|---|---|
| pre-post | the pair, both | nothing added (no spontaneous recording in its match) |
| pre-and-spontaneous | the moments' twin, pre-DOI | 100 pre-DOI spontaneous samples |
| all-four-recordings | pre-DOI | 100 pre-DOI spontaneous samples |
| all-four-recordings | post-DOI | 100 post-DOI spontaneous samples |

Both twins of the all-four pair follow one protocol, each on its own recording, so the pair still differs only in
DOI. `run.pair_parity` now checks this.

## What was built (2026-12-05)

- `digital_twin/data/spontaneous.py`: which twins get samples, the samples, the grey level, the training loaders, and
  what a checkpoint records. `traces` and `window` moved here from the metamer pipeline, which imports them. There is
  one copy.
- `digital_twin/data/normalisation.py`, `through`: a bin read through its cell's image-recording map. This is the
  analysis's `session` reading.
- `digital_twin/twin/train.py`:
  - samples are added at training only;
  - each checkpoint and each ensemble record carries them;
  - a seed trained with other samples, or none, is refused.
- `digital_twin/supersede.py`: sets aside the twins the pipeline would now train otherwise. It copies everything made
  from them into `artifacts/<dataset>/superseded/<label>/` in each pipeline, with a cover. It removes only the seeds.
- `store.py` and `.gitignore`: the store holds those folders. Git holds only their covers.
- `build.py`, `run.py`, `library.py`, the covers, and The Pipelines chapters 02 and 03 are updated.
- Six tests in `src/tests/test_digital_twin.py`. The fake loader in `test_data_fingerprint.py` now carries a dataset
  (see [The review](#the-review)).

## The check

The pipeline's samples for 33977-suite2p's moments' twin were checked against the adopted twin's. The check reads
data only.

- The 100 bins equal `grey-trained.npz['100|samples']`: bins 2 to 1204 of the first 1,211.
- The values are bitwise equal to the analysis's `every[chosen]`.
- On the 548 rows, they equal the November arrays (`screens.npz` `windows_pre`): largest difference 0.0.
- The grey level is 0.20150611. That is the same float32 as the adopted twin's; the float64 values differ by
  2.5e-16, because the analysis went through the clip bounds.
- The all-four pre-DOI twin draws the same bins. Its samples equal the moments' twin's on the 314 of its 329 cells
  they share.
- The all-four post-DOI twin draws bins 2 to 1204 of the post-DOI recording's 2,423. Its grey level is 0.20182008.

## The review

Before committing, four independent reviewers tried to break the change, and each finding was then checked by
another agent trying to refute it.

- **One defect, fixed.** Four core tests in `test_data_fingerprint.py` crashed. Their fake loader was a plain list,
  and `train_seed` now reads the loader's dataset. The fake now carries a dataset; production code is unchanged, so an
  unexpected loader still fails loudly.
- **Hardening, done.** The links that justify the protocol left the record the guard compares; they now sit in the
  ensemble record and build.json. A refusal names the fields that differ.
- **Refuted as defects, stated to Doug.**
  - The CaImAn and 34452 moments' twins are refused until retrained.
  - A GPU retrain is not bit-reproducible.
  - The paused blank-twin analysis's "without" baseline would become the new twin if it were rerun.
- **Confirmed clean, by reading the data,** in all four spontaneous datasets:
  - the post twin's partners come from matched's own links;
  - each twin reads its own scan's map;
  - the cell order is the loader's;
  - the grey level is each scan's own;
  - there are no NaNs and no empty bins.

## Where things stand

*(edited, never appended; last edited 2026-12-05)*

**Committed here, not pushed:** `402abca63`, the change's 16 files only. The tag `twins-without-spontaneous-samples` is
on the commit before it, the last one whose pipeline trains and reads the old twins. All 62 tests pass. The cache
command was run end to end on scratch copies:

- it found the three twins;
- it copied and checked every file;
- it removed only their 15 seeds and wrote the covers;
- the repository's own 35 seeds were byte-identical afterwards.

**The box is down.** lipshutzlab-01 has been offline on Tailscale since 2026-12-02 19:45 UTC, and a ping times out.
Doug was asked to get someone at the lab to look.

**The run, when it is back** (33977-suite2p, about 1.5 h, by the measured timings):

```
cd src && python -m pipelines.digital_twin.supersede 33977-suite2p --as 2026-12-05-without-spontaneous-samples && python -m pipelines.digital_twin 33977-suite2p --then mei,metamer
```

What it does:

1. Sets aside the moments' twin and the all-four pair, with their MEIs, metamers and moments.
2. Trains the three twins again.
3. Remakes what they made: the all-four MEIs and metamers, the check metamers, and the moments.

It is done when the new moments' twin's per-seed validation correlations sit beside the adopted twin's:

```
0.2430  0.2394  0.2397  0.2399  0.2367    epochs 58 60 64 54 50
```

Expect close, not equal. The inputs are the same bit for bit, but training on the card is not: the readout's
`grid_sample` has no deterministic backward pass on CUDA. So the pipeline's new moments' twin will be a second
instance of the adopted twin's protocol, not the adopted twin itself. If Doug wants it to be the adopted twin, its
five checkpoints can be installed instead of retraining that one twin. That was offered to him; it is his call.

**Launch also needs a clean tree.** Another session's uncommitted work is in it: Erin's grant report, the textures
analysis, and two discriminant-analysis modules. That work is its owner's to commit.

**The steps, when both are clear** (the `/als-remote` skill):

1. `check`.
2. Push `main` and the tag.
3. `launch` with the command above.
4. `watch` at about a 10-minute interval.
5. `close`, then compare the per-seed scores.
6. `replenish` brings the superseded folders (about 220 MB) and the new twins here.

**Consequences, stated to Doug:**

- The analyses that read "the pipeline's twin" will read the new one when they are rerun. That means
  `grey_trained`'s N = 0, `twin_pairs`' PIPELINE, and the naive-Bayes MEIs. Their stored files and the decks keep the
  old twin, and the cache keeps it recoverable.
- The pipeline's pre-pre moments include the 100 training bins.
- 33977-caiman and 34452 keep their old moments' twins on disk. The pipeline now refuses those twins until they are
  retrained (Suite2P is settled).

## Wrong turns, so they are not taken again

- None yet. One near miss is recorded instead. A rerun reuses any checkpoint at a twin's path, so without the new
  guard the box would have loaded the old twins under the new protocol's name and trained nothing.
