# Where the metamers are kept

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The ruling

Doug, 2026-12-18, about four in the morning, after the corrector was called a failure and the digital twin proposed as
the model to solve against: *"Do we save the metamers and metamer generation code? That is all very valuable"*; then,
on keeping them: *"That can be stored on David's computer as long as we store them somewhere sensible that we'll look.
Document it here"*.

So the metamers stay on David's computer, the lab box `lipshutzlab-01`. There is one place for them, and this chapter is
where we look for it.

## The place

Every big array of this analysis lives in one folder on the box:

    /home/lipshutzlab-01/doug/altered-states/store/metamer-anomaly-detection/33977-suite2p-floor/

That is [store.py](../../../src/analyses/metamer-anomaly-detection/store.py)'s `big()`:
`$ALS_ROOT/store/metamer-anomaly-detection/<dataset>`. Every run on the box reads from it, so it stays where it is;
moving it would break them all. There is one copy, on the box's NVMe disk (3.6 TB, 56% used on 2026-12-18), and by
Doug's ruling the box is where the copy lives.

## What is there

As of 2026-12-18. Sizes are as `du` gives them; the hash is the first 16 characters of the sha256.

| file in the folder | size | sha256 | what it holds | made by |
|---|---|---|---|---|
| `across/across.npz` | 514 MB | `21fa80b3cd85f02e` | **the set**: 6,936 metamers (36 x 64, one grey axis) in catalogue order - 4,873 training trials, 100 validation, 992 test before DOI, 971 test after DOI; the 5,073 photos; 92,587 TV-L1 states, 19 a training trial, from its metamer to its photo | [across.py](../../../src/analyses/metamer-anomaly-detection/across.py) `run`, run-20261216-1502 |
| `across/across-seeds.npz` | 2.1 GB | `8e5406cadd8abea7` | the 4,873 training trials' metamers made by each of the twin's five seeds alone (24,365) and their 462,935 states | across.py `seeds`, run-20261216-1853 |
| `corrector-across/innovation.npz` | 322 MB | `11eaebf4e1f9107a` | 3,468 metamers of averaged activity, from each test photo's shown trials before DOI: the mean, each left out, each tilted 4:1, by re-evoke, each trial's knobs moved; each labelled with its kind; 65,892 states | [innovate.py](../../../src/analyses/metamer-anomaly-detection/innovate.py), run-20261217-0128 |
| `corrector-across/innovation-edges.npz` | 588 KB | `9df1768fc5014a3c` | the innovation's edges, looked at before anything trained on it | innovate.py, `--steps innovation-edges` |
| `corrector-across/anneal-test-states.npz` | 67 MB | `3ccf5e52966c758c` | the test trials' TV-L1 states under the first held-out rule (two a photo) | [corrector_across.py](../../../src/analyses/metamer-anomaly-detection/corrector_across.py) `annealing` |
| `corrector-across/anneal-test-states-middle.npz` | 75 MB | `55f720ca8ca0c0be` | the same under the middle rule (one a photo, the middle by likeness, 2026-12-18) | corrector_across.py `annealing` |
| `across/shards/`, `across/shards-seeds/`, `corrector-across/shards-innovation/` | 62, 215, 31 MB | | the pieces the three sets were assembled from, named by their plan's digest; a remake reads them instead of making them again | |

The same folder also holds the corrector's networks (`corrector-across/across-<level>-<step>.pt`). They are kept, but
they are not metamers.

## What git keeps

These are on GitHub, safe without the box:

- **The twin behind every metamer:** the DOI+/- twin (floor, no map, three knobs), all five seeds' weights, 5.3 MB, in
  [5-seeds-cuda-no-map-knobs3-floor](../../../src/analyses/digital-discriminant-twin/artifacts/33977-suite2p-floor/preview/5-seeds-cuda-no-map-knobs3-floor/):
  `seed0.pt` to `seed4.pt`, `preview.json`, and its own `metamers.npz` and `meis.npz`.
- **The code:** [across.py](../../../src/analyses/metamer-anomaly-detection/across.py) for the set and the seeds,
  [fill.py](../../../src/analyses/metamer-anomaly-detection/fill.py) for the recipe (Cobos's, from the grey blank,
  1,000 steps, DOI 0), [engine.py](../../../src/analyses/metamer-anomaly-detection/engine.py),
  [space.py](../../../src/analyses/metamer-anomaly-detection/space.py),
  [knobs.py](../../../src/analyses/metamer-anomaly-detection/knobs.py),
  [innovate.py](../../../src/analyses/metamer-anomaly-detection/innovate.py), and
  [store.py](../../../src/analyses/metamer-anomaly-detection/store.py).
- **The catalogues** that say what each row is:
  [across.json](../../../src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/across/across.json) (the
  plan and its digest) and
  [catalogue-across.jsonl](../../../src/analyses/metamer-anomaly-detection/artifacts/33977-suite2p-floor/across/catalogue-across.jsonl)
  (each row's role, image and trial, in `across.npz`'s order).

## Checking and remaking

- **Check** a file with `sha256sum` against the table. `the_set()` in corrector_across.py also refuses an
  `across.npz` whose digest is not its catalogue's plan.
- **Remake** from git alone, on the box, from `src/`. The shards make a partial remake resume.

      python analyses/metamer-anomaly-detection/lemur.py --steps across              (the set)
      python analyses/metamer-anomaly-detection/lemur.py --steps seeds               (each seed alone)
      python analyses/metamer-anomaly-detection/lemur.py --steps innovation-edges    (then look)
      python analyses/metamer-anomaly-detection/lemur.py --steps innovation          (the averaged activity)

- **A new set** goes in the same folder, and this chapter gets a row for it in the same act.
