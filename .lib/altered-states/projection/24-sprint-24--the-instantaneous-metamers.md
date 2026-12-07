# Sprint 24 — The instantaneous metamers

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **status:** `active` (2026-12-05): requirements approved, the whole chunk his to have done - write, test, get running.
  See [Where things stand](#where-things-stand).

---

The metamer pipeline revamped to make every metamer each twin can make: the regular metamers, the other recording's,
one for every single trial and every half-second of spontaneous activity, and one for each whole spontaneous recording,
for every dataset, by our metamer algorithm, on David's box. The twins are the ones Sprint 23 trains: where a match
includes spontaneous activity, the twin has a sense of the blank.

## The request, verbatim

Doug, 2026-12-05:

> *"Now I want us to get the instantaneous metamers done. Let's revamp the metamers pipeline. Here's what we need and
> its a lot. We need:*
>
> *We should have three scenarios:*
> *Match image-evoked pre-DOI and post-DOI - two twins, no spontaneous*
> *Match image-evoked pre-DOI with both spontaneous - one twin for pre-*
> *Matched all four recordings - two twins, both spontaneous*
>
> *Below needs to generalize based on what can be done for each dataset - and do work with all three. The code neds to
> use our metamer algorithm, as we have worked hard on it. It needs to be run with optimized code on Davids box because
> there will be a TON to compute:*
>
> *1. Regular metamers for each twin*
> *2. The metamers from the associated opposite DOI recording if applicable (pre twin also computes metamers for post
> data, post twin computes metamers for pre data)*
> *3. Instantaneous metamers for all single trials of image-evoked activity on each twin (pre- runs pre and post, post
> runs post and pre) so that's a LOT*
> *4. Metamer for each spontaneous recording  across the whole recording (each recording on both twins if applicable)*
> *5. Instantaneous metamers for each spontaneous recording (each one on both twins if applicable)*
>
> *And based on what you just did, the twins that make the metamers should have a sense of the blank DOI*
>
> *Can you synthesize this. confirm you understand? Articulate the magnitude of metamers that you will be computing and
> what you will do to execute our metamer algorithm most optimally on all datasets"*

His answers the same day, verbatim, to the summary of the reading below and its one question (is our algorithm
Cobos's recipe for every kind, so the moments' recipe retires):

> *"Code and test on David's box too. And yeah, go for it. Just do some serious sanity checks like testing basic
> metamers and making sure they match whats in caiman and suite2p report, or in erins reports or in imaginary
> repersentation reports. Looking at the same metamers across twins and asking if they look like the same sort of thing
> but scaled back in detail due to less neurons, along with everything else you would do"*

> *"You can do this whole chink of work. Write, test, get running. You can wipe out what is there now and please come up
> with a beautiful formizational system for all these metamers"*

So:

- the reading below is approved, and Cobos's recipe makes every kind (the moments' recipe retires);
- the sanity checks are part of the work: the basic metamers held to what the CaImAn and Suite2P report, Erin's figures
  and the imaginary-representation decks show, and the same metamers looked at across twins (the same sort of thing,
  less detail with fewer neurons?), with everything else a check should do;
- the old metamer products may be wiped; they are set aside (`superseded/`) rather than deleted, by his rule for the
  old twins (*"possibly cache them for later just in case we lose something important"*);
- a new organizational system for every metamer ([The organizational system](#the-organizational-system));
- code and tests run on David's box too, and the work ends running there.

## What to read first

1. [Doing Science](../doing-science/.cover.md).
2. [Where things stand](#where-things-stand).
3. [Sprint 23](23-sprint-23--spontaneous-samples-in-the-twins.md): the twins these metamers come from.

## The surface, as approved

### The three matches and their twins

| match | twins | trained with (Sprint 23) |
|---|---|---|
| **A.** the image recordings before and after DOI (`pre-post`) | pre, post | images only |
| **B.** the image recording before DOI and both spontaneous recordings (`pre-and-spontaneous`) | pre | images and 100 pre-DOI spontaneous samples |
| **C.** all four recordings (`all-four-recordings`) | pre, post | images and 100 samples of its own condition's spontaneous recording |

"A sense of the blank" is the 100 samples as the grey screen's response, Sprint 23's rule: each twin knows its own
condition's blank. A's twins cannot have it: their cells are matched across the two image recordings only. B knows the
pre-DOI blank only, and reads after-DOI spontaneous activity too.

### The five kinds, and which twin reads what

| kind | target | A pre | A post | B pre | C pre | C post |
|---|---|---|---|---|---|---|
| **1. regular** | each test image's trials averaged, the twin's own recording | pre | post | pre | pre | post |
| **2. the other recording** | the same, from the opposite DOI recording | post | pre | — | post | pre |
| **3. instantaneous, image-evoked** | every single trial of a recording, all tiers | pre, post | post, pre | pre | pre, post | post, pre |
| **4. a whole spontaneous recording** | every whole half-second of one recording, averaged | — | — | pre, post | pre, post | pre, post |
| **5. instantaneous, spontaneous** | every whole half-second of a recording | — | — | pre, post | pre, post | pre, post |

A dash is a recording outside the twin's match: only 503 of B's 622 cells (33977) have a partner in the after-DOI image
recording, and A's cells are in no spontaneous recording.

## The decisions, with his words

1. **The datasets**: 33977 and 34452 in Suite2P, and 33328 (CaImAn, its only processing). Asked whether to include
   34452, which he closed on 2026-11-28 (its after-DOI image recording cannot be compared with the other three): *"Include
   34452"*. 33977 and 34452 in CaImAn are left out (Suite2P settled, 2026-11-13); their old products are set aside with
   the rest.
2. **The algorithm**: Cobos's recipe as the pipeline runs it (`synthesis.cobos_batch`) for every kind - *"yeah, go for
   it"*. This retires the pipeline's moments' recipe (the walker recipe on each spontaneous recording's own map, its
   starting noise removed after) and the 2026-11-04 session moments' walker recipe and blank subtraction, which lived
   in the analysis only. It keeps the 2026-11-04 ruling's first part, the session map.
3. **The path**: the Triton kernel for the 13x13 depthwise convolutions, on its own path - *"Use it but look to see why
   we set it aside. That difference isn't huge. Make sure there isn't a significant reason"*. Looked: the only reason
   recorded (2026-10-29) was complexity (*"Not sure the kernel change is worth that speedup. It is a complexity."*); its
   images were within 1.6e-4 of a pixel; it sums in one fixed order with no atomic adds, so it is deterministic where
   PyTorch's grouped backward is not; it refuses to compute weight gradients. The fast path is unchanged for the
   analyses; the run takes the quick path only after the box holds it to the fast path within 1.4e-3 of a pixel.
4. **The scale**: asked how the pre-and-spontaneous twin should scale after-DOI spontaneous activity, which 74 of its
   622 cells cannot be placed on (no after-DOI image cell), he answered: *"Good question. Anything from a twin should be
   at the same scale, and maybe we even want to output the color axis bounds as part of the computation. Across twins,
   when both exist, we really do want to be able to compare. What prevents this? We have MEI and metamers to use as
   references for some sort of standardization. We do need a very thoughtful yardstick for contrast. Definitely store
   all raw data for generating metamers so we can do things like play around with scale without repeating
   eveyrthing"*. Taken as:
   - one scale for a recording, whichever twin reads it: image-evoked activity on its own recording's map, as before;
     spontaneous activity through the image recording of its own session (the session reading), as the twins'
     training samples were - a change for spontaneous activity, which the old pipeline's moments read on each
     spontaneous recording's own map;
   - so B's spontaneous metamers ask the 548 cells (391 in 34452) that have that scale in both spontaneous recordings,
     as the grey-screen figure read that twin; what prevents the other 74 is that they are not in the after-DOI image
     recording;
   - every set keeps its raw activity and each cell's map source, so scale can be revisited without the targets;
   - the colour axis and a contrast yardstick are computed by the pipeline (`checks.scales`): monitor grey levels,
     one axis a dataset centred on the screen's 127.5, and each metamer's contrast against its own twin's references
     (its metamer of the grey screen, and its pictures of real images). Its MEIs as a reference are not used yet.
   This reading is mine; he has not answered "What prevents this?" beyond it.
5. **Whole half-seconds only**: the last bin of each spontaneous recording holds part of one (3 of 5 frames in 33977, 1
   or 2 of 3 in 34452), and one 0.5 s window is the only bin. It is dropped: 6 metamers a dataset.
6. **The old products**: wiped from the live tree, kept whole under `superseded/2026-12-05-before-the-revamp/` in each
   dataset, all five; the old code at the tag `metamers-before-the-revamp`. The pieces live code imports stay
   (`synthesis`, `targets`, `spontaneous`'s readers, `generate`'s loaders, `recognition`, `figures/metamers._loaded` -
   now reading the new files, so Erin's figures and `demonstrated.png` still draw - `metamer_pair`,
   `moment_contrast.crop_from_checkpoints`). targets.py's caches of current twins stay at each dataset's top: Erin's
   figure script reads one directly.

## What my first reading got wrong (the check of 2026-12-05)

Three independent readers checked the summary I gave him; corrected above:

- "Every activity on its own recording's map, as today" was false for spontaneous activity (decision 4).
- The moments' recipe was misdescribed: the pipeline's moments ran the walker recipe on the own map with the seed
  share removed; "the twin's own blank subtracted" was the 2026-11-04 analysis's (decision 2).
- The analyses made kinds 3 and 5 for B on 548 rows (`every`), kind 3 for the seven pictures' 139 test trials on A's
  pre twin (`compositions`), and kind-4-like averages (`grey_trained`, its pre-DOI target the held-out second half).
- "Blank start" is the images' mean grey, 0 in the twin's units (about 115 of 255), not the 127.5 screen (+0.2).
- The time: at 64 a batch the pipeline's steady rate is about 0.48 s a metamer, not 0.69 (that was a phase average
  with loading, compiles and padding), and no measurement shows 512 faster. TF32 is already on for the convolutions;
  bfloat16 moved pixels 4.4e-2 and bought 0 to 3%; stacking the seeds or CUDA graphs measured 0 to 3%.

## The magnitude

Counted from the files on 2026-12-05 (trials by tier, whole half-seconds, cells from each build):

```
A   2 x 100  +  2 x 100  +  2 x (N_pre + N_post)                            per match, both twins
B   100      +  N_pre    +  2  +  (S_pre + S_post)
C   2 x 100  +  2 x 100  +  2 x (N_pre + N_post)  +  4  +  2 x (S_pre + S_post)
```

| dataset | twins (cells) | image trials, pre / post | whole half-seconds, pre / post | metamers |
|---|---|---|---|---|
| 33977, Suite2P | A 931, B 622 (548 asked), C 329 | 5,965 / 5,836 | 2,422 / 2,422 | 68,607 |
| 34452, Suite2P | A 369, B 573 (391 asked), C 115 (to train) | 6,000 / 6,000 | 2,397 / 2,397 | 69,288 |
| 33328, CaImAn | A 317 | 5,936 / 5,996 | none | 24,264 |
| **all three** | | | | **162,159** |

```
regular (kinds 1 and 2)              2,200
whole recording (kind 4)                12
every half-second (kind 5)          28,914
every trial (kind 3)               131,033   (81%)
```

**Time on David's box**: about 22 hours at the fast path's measured 0.48 s a metamer; about 14 on the quick path, if
its 0.35 against 0.54 holds on the box. The twins first: six (33977's three of Sprint 23; 34452's moments' twin again
and its new four-way pair), about 6 minutes each at 1.2 minutes a seed, with their MEIs. Stored: about 1.5 GB of images
and as much again of activity, raw and reached.

## The organizational system

**A path is a sentence**: which dataset, which match, which twin, what it read, and over what time.

```
src/pipelines/metamer/artifacts/<dataset>/<match>/<twin>/<recording>/<timescale>.npz

  <match>       pre-post | pre-and-spontaneous | all-four-recordings      (the cell sets the twins are named by)
  <twin>        pre-DOI-twin | post-DOI-twin
  <recording>   pre-DOI-image-evoked | post-DOI-image-evoked | pre-DOI-spontaneous | post-DOI-spontaneous
  <timescale>   regular           image-evoked: one per test image, its repeats averaged
                whole-recording   spontaneous: one, every whole half-second of the recording averaged
                instantaneous     one per single trial, or per whole half-second
```

So `33977-suite2p/all-four-recordings/pre-DOI-twin/post-DOI-spontaneous/instantaneous.npz` is 33977's pre-DOI twin
on the cells of all four recordings, reading every half-second of post-DOI spontaneous activity. The five kinds need
no names of their own: kind 2 is a twin reading the other DOI recording's folder, and kinds 3 and 5 are both
`instantaneous`.

**One file is one set of metamers, and it describes itself** (`layout.FIELDS`, `layout.INDEX`):

```
metamers    (N, H, W)   the images, in the twin's pixel units
activity    (N, cells)  what each was asked to match, on its recording's scale (NaN where a cell has none)
raw         (N, cells)  the same before any map
reached     (N, cells)  the twin's activity for each metamer, every cell
error, re_evoke, converged, trace     how each came out, over the cells asked
units, read_from, asked               the twin's unit ids in row order, each row's unit in the recording read, the
                                      cells in the objective; spontaneous also map_from and has_scale
index columns           regular: image_id, repeats
                        instantaneous: trial, image_id, tier, trained_the_twin (image-evoked)
                                       half_second, seconds, trained_the_twin (spontaneous)
                        whole-recording: half_seconds, trained_the_twin (how many of them)
record      the twin's name and build, the recording, the recipe, its path and settings, how the activity was read,
            the crop and the monitor mapping, the commit, the host, when
```

Beside the matches, at the dataset's top: `stimuli.npz` (the test images by id), `index.json` (every set against what
should exist), `scales.json` (the yardstick and the colour axis), `checks/` (the sanity checks, pictures and numbers),
`figures/` (his pages), each match's `recognition.json`, and targets.py's caches of the current twins. The old products
sit whole under `superseded/2026-12-05-before-the-revamp/`. While a set is made its blocks of 512 wait in
`<timescale>.parts/`, and a stopped run starts again at the first block not made by today's twin, path and activity.

## The yardstick for contrast, my proposal for his review

Doug, 2026-12-05: *"We have MEI and metamers to use as references for some sort of standardization. We do need a very
thoughtful yardstick for contrast"*. What is built (`checks.scales`, `checks.contrast`), and what is still his:

1. **The measure is RMS contrast inside the cells' window**, the standard measure for natural images: the standard
   deviation of the intensities over a window (Bex and Makous 2002, *J. Opt. Soc. Am. A* 19:1096; local, over a
   window, Frazor and Geisler 2006, *Vision Res.* 46:1585). Built as the grey-screen figure measured it: the standard
   deviation of the monitor's grey levels inside the twin's crop, over the monitor's range (0 black, 1 white). So the
   new numbers stand beside page 7's 0.013, 0.092 and 0.13 to 0.16.
2. **The published definition divides by the mean** (std / mean luminance, Bex and Makous). Ours does not, because the
   figure did not: a metamer whose mean drifts from the screen's grey is not made more contrasted by a darker mean.
   His call whether to add the divided form beside it.
3. **Grey levels, not luminance.** The twin was trained on the grey levels the lab's images hold, so its sense is in
   them (defined by what the model does); luminance would need the monitor's gamma, which we do not have. His call if a
   luminance version is wanted (Erin may know the monitor's calibration).
4. **The window is the readout's box pulled in halfway** (`synthesis.crop_box`), each twin its own. A weighting by the
   readout's receptive fields, as Frazor and Geisler weight their windows, would follow the cells more closely; not
   built.
5. **The references, each twin its own**: its floor (its metamer of its own answer to the 127.5 screen) and its image
   contrast (the median contrast of its regular metamers, its pictures of real images). A metamer's relative contrast
   is (contrast - floor) / (image contrast - floor): 0 is the grey screen, 1 is a picture of a real image, on every
   twin, whatever its cells. The MEIs are not a reference here: their contrast is the MEI recipe's norm budget, a
   setting of the recipe rather than of the twin.
6. **One colour axis a dataset**: monitor grey levels centred on 127.5, as wide as any twin's regular metamers reach
   (their 99.5th percentile), so the grey screen is mid-grey on every page and every twin's pictures compare.

## What was built (2026-12-05)

In `src/pipelines/metamer/` (the cover holds the whole account):

- `surface.py` - which twin reads which recording over what time, one rule for every dataset;
- `layout.py` - the organizational system: the path as a sentence, one self-describing file a set, blocks that resume,
  the set-aside;
- `activity.py` - the targets on one scale a recording, raw kept, the cells asked, whole half-seconds;
- `make.py` - the card's work: a twin at a time, 64 a batch, blocks of 512, the path the box chose;
- `checks.py` - path, reproduced, scales, blank, across, null, summary;
- `inventory.py`, `run.py` (fifteen phases), `__init__.py` (`load`);
- kept and changed: `generate.py` (the loaders only), `spontaneous.py` (the readers only), `moment_contrast.py` (the
  crop only), `figures/metamers.py` (`_loaded` on the layout, `best_determined`), `recognition.py` (its file in the
  match), `synthesis.py` (`quick_path`, the fast path unchanged);
- retired: the per-image generator, `organize.py`, `check.py` (the walker's), `figures/metamer_moments.py`;
- `mei/depthwise.py` back from d760bcb31, `mei/synthesis.triton_depthwise`;
- `store.py`'s map for the new folders; `analyses/compositions/figures.py` reads the new files;
- tests: `src/tests/test_metamer_pipeline.py` - seven fast ones (the rule, the path as a sentence, blocks joined and
  never mixed, the set-aside, a set made on a toy twin, stopped, resumed and joined) and six on the recordings (each
  twin's own half-seconds are its training samples bit for bit; the regular targets are the loaders'; whole
  half-seconds only; the cells asked).

## What done looks like

The index (`inventory.py`) shows 162,159 of 162,159 metamers made by today's twins, every check's pictures have been
looked at, and the numbers are in `checks/`:

- the pair's regular metamers came out as stored, the compositions' single trials too;
- each twin trained with spontaneous samples: its grey screen near its floor, pre-DOI spontaneous near blank (the
  figure's 0.013), post-DOI not (0.13 to 0.16);
- the same images across twins: the same sort of thing, with how much less detail where there are fewer cells.

## Where it stops

1. Built and tested here, reviewed, committed - this session.
2. On the box, when it is back, in one run: the tests; the set-aside; the twins and their MEIs; then the metamers, which
   stop before the long phases if the path or the reproduction check fails. About 15 to 23 hours.
3. Home: the pictures looked at, the numbers reported to him. I stop and report at each.

## Where things stand

*(edited, never appended; last edited 2026-12-07)*

**From the digital discriminant twin's session, 2026-12-06 (a brief note; Doug does not think this sprint's session is
working on it now):** the readout-position mapping in `metamer/synthesis.readout_box`, `metamer/spontaneous.pair_crop`,
`metamer/moment_contrast` and `metamer/figures/metamers.readout_window` placed positions on the whole frame; the readout
samples the core's map, 4 px in from every edge. Fixed at his word through one function,
`digital_twin/twin/geometry.py` (research notes chapter 10, entry "The readout-position bug, verified and fixed"); it
moves the metamer crop by up to 4 px at the frame's edges. Committed as `8eb73d868` and pushed 2026-12-07 at his word
(*"Have github up to date, but you may not be first to run on the box"*). The scheduled launch below was disabled the
same day, so nothing launches by itself. If it is brought back, it looks only for its own run's name, so it would start
beside another session's run if one is there first.

**Built, tested and rehearsed here; halted until David's box is back** - offline on Tailscale since 2026-12-02 19:45 UTC, and Doug, 2026-12-05: *"David neds to restart and that won;t be til next week"*; *"Okay so rehearse as much as you can. And if the box isn't there, halt"*. Doug, 2026-12-05:
*"Can you try to do everything you can? David says that it might have to wait until the machine can be rebooted"*. **A Windows scheduled task was set to launch it the moment the box answered; disabled 2026-12-07** at his word:
*"Does it loop forever? I hope it doesn't. David's box wont be ready for a long time"*. It repeated every 5 minutes
with no end date. Disabled, not deleted: `schtasks /Change /TN "altered-states - launch the metamer run when the box
answers" /ENABLE` brings it back, at his word only, after its `command.txt` is checked against the command below. Then
he said: *"We shouldn't have autorun. Or at least, if you like it, have less of a loop. What about when we want it to
run on BCM"*. Our view is to remove it: the lab's GPU cluster holds a submitted job in its own queue until a card is
free, so nothing of ours needs to loop there. Removing it waits for his word, since my first attempt was declined. As
it was set up, it ran whether or not a Claude session was open (Doug
offered it: *"Try it"*): task "altered-states - launch the metamer run when the box answers", every 5 minutes, hidden,
under his login, running `C:\Users\dougl\altered-states-tasks\launch-when-the-box-answers.sh` (outside the repository,
so the tree stays clean). Each check: the box answers Tailscale; no `*-instantaneous-metamers` run is on the box
already; then `launch` with the exact command below (its `command.txt`), which refuses unless main is GitHub's and the
tree is clean - a refusal is logged and retried. Once launched it writes `launched.txt` and removes its own task.
Everything is in `launch.log` there. To stop it by hand: `schtasks /Delete /TN "altered-states - launch the metamer
run when the box answers" /F`. A session that wants to launch by hand reads `launch.log` and `launched.txt` first, so
the two never both launch. No other card is in reach: this machine has none, the Reimer lab's cluster
is reached through the box or BCM's VPN, and the VPN refused Doug's guest account the ERC group BCM resources need (Sprint 18;
his sponsor's request to BCM IT would open it). The lab tool's direct route, for when this machine is on BCM's VPN, was
built on 2026-12-06 and waits on the VPN to be tested. Doug, 2026-12-05: *"Get it running on the long run as soon as you can. We need to be
able to ping for status updates and need to recover from a session or machine crash easily"*; of another session's
uncommitted work, which blocked the launch: *"Just commit that as is, and then run yours"* (committed as 0b476702b).

**Rehearsed here** (2026-12-05, the processor, scratch folders only): every phase of the metamer pipeline on the real
surface and targets of all three datasets, with toy twins, a few steps and cut-down sets - it found and fixed the
figure module writing past the layout's root and the check pages' missing titles and colliding labels; the set-aside
on a copy of 33328's real old tree (1,224 files moved, the marker written, a second call a no-op, the old stacks found
afterwards by `layout.before` and Erin's `_loaded`, and `tidy` removing exactly the 1,224 identical leftovers on a
second copy). What only the box can rehearse: the card (the paths, the Triton kernel's test), the twins' training, and
`resume`.

**The tests here**: the core suite 72 of 72 (the Triton swap's test skipped: no Triton here), and the six tests on
the recordings (eight cases) - each twin's own half-seconds are its training samples bit for bit, the regular targets
are the loaders', whole half-seconds only, the cells asked. Four independent reviewers tried to break it, each finding
then put to a refuter; 17 were real and all are fixed. The ones that mattered most: the restored Triton kernel lacked
its `fits()` fix, so the quick path could never have run; the reproduction check could pass having compared nothing;
an untrained or stale twin would have stopped every dataset; the twin pipeline's `--then` hid failures behind exit 0;
Erin's figures and the frozen reports would not draw until the run is home (now they read the old stacks until then,
`layout.before`).

**The run, one launch** (the /als-remote skill; `T=src/.lib/the-skillset/01-als-remote--box.sh`, from the repo root):

```
bash $T check
git push origin main && git push origin twins-without-spontaneous-samples metamers-before-the-revamp
bash $T launch instantaneous-metamers 'cd src && python -m pytest tests -q -p no:warnings -m "core or v1_doi" && python -m pipelines.metamer.layout set-aside 33328-caiman 33977-caiman 33977-suite2p 34452-caiman 34452-suite2p && python -m pipelines.digital_twin.supersede 33977-suite2p 34452-suite2p --as 2026-12-05-without-spontaneous-samples && { python -m pipelines.digital_twin 33977-suite2p 34452-suite2p --then mei; python -m pipelines.metamer 33977-suite2p 34452-suite2p 33328-caiman; }'
```

In order: the tests on the box's card and data (the Triton swap's test runs only there); the old metamer products of
all five datasets set aside; the twins Sprint 23 replaces set aside (33977's three, 34452's moments' twin); the six
twins trained with their samples and their MEIs; then the metamer pipeline, whatever the twins did - a twin that is not
ready (untrained, not in its build, or refused for its samples: `make.ready`, what loading checks) leaves its sets
missing with one loud line while every other twin's are made, and the run then exits non-zero; the twin pipeline's own
exit now says when a dataset or its MEIs stopped. The metamer pipeline stops with a non-zero exit before the long
phases if the path or the reproduction check fails. About 15 hours on the quick path, 23 on the fast.

**To ask where it stands** (seconds; from the files alone, so it works after any crash):

```
bash $T status <branch>
bash $T run 'cd ../<branch>/src && ALS_RUN=<branch> ../../main/.venv/bin/python -m pipelines.metamer.progress 33977-suite2p 34452-suite2p 33328-caiman'
```

The second prints the phase, metamers made of those that should exist by stage, the rate over the last hour and the
hours left at it.

**If the box crashed or rebooted**: `bash $T resume <branch>`. The run starts again in its own worktree with its own
command; everything skips what is made - the twins' seeds, the MEIs, the metamer pipeline's blocks of 512 (each with
the record it was made under) - so at most the block being made is lost, about four minutes of the card, and the path
it chose is kept. Its earlier log stays as `log-<n>.txt`.

**If this machine or the session crashed**: nothing is running here. Read this section, find the branch
(`bash $T status`), and go on.

**When it has finished**: `bash $T close <branch>` until it prints CLOSED (in the background); then, on both mains, the
old products' leftovers (the store adds and never removes):

```
cd src && ../.venv/Scripts/python.exe -m pipelines.metamer.layout tidy 33328-caiman 33977-caiman 33977-suite2p 34452-caiman 34452-suite2p
bash $T run 'cd src && ../.venv/bin/python -m pipelines.metamer.layout tidy 33328-caiman 33977-caiman 33977-suite2p 34452-caiman 34452-suite2p'
```

Then look at every check's pictures (`checks/` in each dataset), and report to Doug: the reproduction, the blank, the
same images across twins, the null, and the index - 162,159 of 162,159.

## Wrong turns, so they are not taken again

- **A rehearsal wrote toy pages into the real tree.** The figure module took its folder from targets.py's `CACHE`
  instead of the layout's root, so moving the root to scratch did not move it; the real `figures/` were overwritten
  and restored from git. Every path now goes through `layout.folder`. After any rehearsal, `git status` must be read.
- **Stopping a background run on Windows did not stop its Python.** The venv's launcher starts a child process that
  outlives the shell it came from; two rehearsals then wrote one folder, and their crashes (a file in use, a bad zip)
  were theirs, not the pipeline's. Find and stop the processes by command line before starting another.
- **A kernel restored from the commit that added it, not from the state that was measured.** I took
  `mei/depthwise.py` from d760bcb31; its `fits()` read a module's kernel size before asking whether it was a
  convolution, which 7310f1be8 had fixed the same day, before the measurement. On the box the swap would have stopped
  at the twin's EnsembleModel, the path check fallen back to the fast path, and every run cost 8 hours more, silently.
  A reviewer caught it. Restore what was measured (here e1c3f2cd0^), and test the swap where it runs (the box's tests).
- **Deletions staged early leaked into another commit.** I staged the retired modules' deletions with `git rm --cached`
  while writing, then committed the other session's work with `git add` of its paths: the commit took everything staged.
  Rewritten before it was pushed. Stage only at the commit, by explicit path, and read `git show --stat` before pushing.
- **A check that could not fail.** The first reproduction check passed whenever a comparison could not be made, and
  the compositions' single trials were compared only after the long phases. A check is required to fail when it
  cannot compare.
