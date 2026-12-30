# Sprint 38 — Erin's Activity in the Lab's Database

- **author:** [Adam](../../../.claude/library/..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)

---

## After a compaction: read this first, then do exactly this

The conversation's summary is not the state. **The state is the table below and the records in `runs/lab/`.** If
they disagree, the records and a read-only audit win.

1. Read this chapter whole, then [src/lab/README.md](../../../src/lab/README.md) (its rules 1-9).
2. **Is anything running at the lab?** Look, change nothing:
   ```
   LAB_ROUTE=box bash src/.lib/the-skillset/02-als-remote-lab--lab.sh run jr-compute003 \
     "docker ps --filter name=doug-repopulate --format '{{.Names}} {{.Status}}'"
   ```
   If a `doug-repopulate-*` container runs: start nothing. Wait for it; read its log with `docker logs <name> | tail`.
3. **What did the last run say?** `ls -t runs/lab/*-repopulate-{delete,verify}-*.out | head -3`, and read the end of
   the newest: `DELETED <rec>`, `VERIFIED <rec>`, `NOT VERIFIED <rec>`, `REFUSED: ...`, or a traceback. A `DELETED`
   with no verify after it: for the 8 old scans, check the scan was re-entered on datapal; then run verify.
4. Then, by what it said:
   - `VERIFIED <rec>`, backup not yet removed: remove it (step 6 of the algorithm), mark the table, go on.
   - `REFUSED` (nothing was deleted, the run refused before its delete): stop and tell Doug.
   - `NOT VERIFIED`, a traceback, or a run cut off with no last line: **stop; recover**:
     `REPOPULATE_GO="restore <rec>" bash src/lab/repopulate_activity.sh restore <rec>` (it reads where the database
     stands and puts the backup back, committed only if bit for bit). Then tell Doug. Do not start the next.
5. Mark the table here and commit before the next recording.

## The algorithm (Doug's go on the list of 22, 2026-12-30: *"Go on this list"*)

One recording at a time, in the table's order. Doug: *"You are executing a simple algorithm now"*, *"You are not
inventing science"*, *"You recover if something fails. Nothing else. You have no authority to change the pipeline"*.

1. **Back up**, if the table says not yet: `bash src/lab/repopulate_activity.sh backup <rec>` (read only; ends
   `BACKUP <rec> <sha> {...}`).
2. **Reread** this chapter, the README and the script (*"Always reread on delete"*). If `git status src/lab` shows the
   script unchanged since its last whole reading, say so.
3. **Delete**: `REPOPULATE_GO="delete <rec>" bash src/lab/repopulate_activity.sh delete <rec>`, in the background.
   Inside it: the checks (code hashes, the key's attributes, Ming's audit = our count = the recorded audit, the backup
   hashes right, untouched rows unchanged); `delete_cascade(fuse.Activity, key)` then
   `delete_cascade(meso.Activity, key)`. It populates nothing: **the lab's minions repopulate** (Ming, 5:21 PM).
   Ends `DELETED <rec>`.
   - **The 8 old scans** (33977's four; 34451 4-1, 4-2, 8-1, 9-1) are outside the minions' 8-week window: after
     `DELETED`, `DATAPAL_GO="reenter <rec>" bash src/lab/datapal_reenter.sh reenter <rec>`, which must end
     `REENTERED <rec>` (the form filled with the scan's current values, read back, then Insert key; record and
     pictures in `runs/lab/*-datapal-reenter-<rec>.*`). It needs the forward to the box's headless Chrome running in
     the background; if it is down the script prints the ssh command. A `DELETED` with no `REENTERED` after it, for
     one of the 8: re-enter it, then verify.
4. **Verify**: `bash src/lab/repopulate_activity.sh verify <rec>`, in the background; it waits up to 90 min for the
   minions. It must print `VERIFIED <rec>`: counts as the data says, every Activity row newer than the backup, the
   untouched rows (CaImAn) unchanged, the stored traces bit for bit Erin's computation.
5. **Anything else**: stop, recover (above), tell Doug.
6. **VERIFIED**: remove its backup, `rm -rf ~/doug-out/doug-repopulate-backup-<rec>-*` on jr-compute003 (*"cleanup
   the backups when tasks are done"*); mark the table; commit; next.

**Before any delete, the recording's AutoProcessing row must say spike method 7** (the delete now refuses otherwise): the minions filter on it, and with 5 they never refill the key. Check with `src/lab/autoprocessing_spike_check.py`. Doug: *"The spikemethod was sloppy we knew that"*. Ming changes it; we never write AutoProcessing ourselves.

The key is always the recording + `pipe_version 1, segmentation_method 19, spike_method 7`. Suite2p only, never
CaImAn. Slack notify off. Never message on Slack; never talk to Ming or Erin; unknowns go to Doug.

## The recordings: 6 datasets, 22 recordings (33328 skipped: no Suite2p in the database)

| # | recording | condition | traces | backed up | replaced | backup removed |
|---|---|---|---|---|---|---|
| 1 | 33977-12-2 | pre, spontaneous | 6,455 | yes `529bb0f4` | failed at meso.ScanDone (UPDATE denied); RESTORED 12:14. Minion route: DELETED, REENTERED 10:44 CST, the minions idle, NOT VERIFIED after 90 min; RESTORED 12:3x CST (Doug) | kept |
| 2 | 33977-12-1 | pre, images | 11,903 | yes `7f09dedd` | | |
| 3 | 33977-17-1 | post, spontaneous | 7,234 | yes `f08d7c82` | | |
| 4 | 33977-17-3 | post, images | 8,330 | yes `afe18028` | | |
| 5 | 34451-4-1 | pre, images | 6,342 | | | |
| 6 | 34451-4-2 | pre, spontaneous | 8,541 | | | |
| 7 | 34451-8-1 | post, spontaneous | 9,975 | | | |
| 8 | 34451-9-1 | post, images | 10,379 | | | |
| 9 | 34452-3-1 | pre, images | 15,973 | | | |
| 10 | 34452-3-2 | pre, spontaneous | 6,885 | | | |
| 11 | 34452-5-1 | post, spontaneous | 6,776 | | | |
| 12 | 34452-6-1 | post, images | 12,603 | | | |
| 13 | 34452-11-1 | pre, images | 13,239 | | | |
| 14 | 34452-11-2 | pre, spontaneous | 4,547 | | | |
| 15 | 34452-13-1 | post, spontaneous | 4,140 | | | |
| 16 | 34452-13-2 | post, images | 8,929 | | | |
| 17 | 34451-15-1 | pre, images | 11,693 | yes `fe294cef` | | |
| 18 | 34451-15-2 | pre, spontaneous | 2,842 | yes `ddc75069` | | |
| 19 | 34451-17-1 | post, spontaneous | 3,234 | yes `56fcb394` | | |
| 20 | 34451-18-1 | post, images | 9,072 | yes `5b9a6daa` | | |
| 21 | 35952-6-1 | pre, images with blanks | 11,891 | | | |
| 22 | 35952-9-1 | post, images with blanks | 8,288 | | | |

Audits: 02:12 (the first eight) and 03:07 (the rest); Ming's audit and our count agree on every table of every one.

## ETA

Measured: backups ~250 traces/s; Erin's computation 6,455 traces in 53 s; a delete of 6,455 + 6,455 trace rows took
~8-9 min (02:46, inside one transaction). Inserts not yet measured. Projected for all 189,271 traces: about 5.5 h
without the inserts, 9-10 h if inserts run like deletes. Recording 1 gives the real times.

## The assignment, his words (2026-12-30)

- *"Switch to running Erin's data techniqe."* *"This studd is dangerous."*
- *"No, I don't type things. You execute this and you need to do it right. You are running from our lab scripts? You
  know what you need to do to be safe? You have the backup plan ready?"*
- *"That is the anchor, we need to generate that data in the official database"*
- *"We are runnign what she did"*; *"You do not write code. You don't check against mine. Mine is not the object of
  record"*
- *"You should be working from the src/lab so you are keeping track of what you run with commends. Always reread on
  delete. Keep track of this in a sprint"*
- *"Coordinating the running of tghei pipeline for all datasets in Erin's spreadsheet (the DOI ones)"*
- *"Guaranteeing that things are backed up, no more is deleted than expected, running the pipeline in the way Erin
  specified to get the new patch which adds the baseline removal, and verifying that everythign runs okay"*
- *"this is suite2p right. Do not do anything with Caiman"*; *"Skip 33328"*
- *"Now you are NEVER allowed to message on Slack"*; *"You do not talk to Ming and Erin"*
- *"Do this one at a time, and then cleanup the backups when tasks are done"*; *"Do not make this more complucated
  than it is"*
- What the lab approved is Doug's 2:14 message: audit keyed on segmentation 19 + spike method 7; back up each scan's
  traces first; fuse.Activity deleted first, then meso.Activity, both repopulated; one scan at a time; *"checking the
  stored traces against what the patched code computes"*.

## The ledger

- 02:00 grant check; 02:12 audit of the first eight (agree); 02:38-02:42 their backups (9.1 GB on jr-compute003).
- 02:44 first replace of 33977-12-2: the rehearsal's INSERT refused (the schema-wide INSERT grant was shadowed by the
  SELECT on `pipeline\_%`); rolled back, nothing deleted.
- 03:07 audit of the other DOI recordings (agree); 33328 has no Suite2p at any stage (`runs/lab/*-suite2p-33328.*`).
- 03:15 33977-12-2 started with the INSERT still unknown; stopped at 03:16 before anything was written; audit equal
  to 02:12. **Never start a recording while something is unknown.** The rehearsal, a run used as a test and
  `delete_cascade` without its prompt were mine, not the lab's; the rehearsal is dropped.
- Ming changed the grant to INSERT, DELETE per table. `src/lab/insert_check.py` (zero rows, rolled back): INSERT works
  on all 7 tables the populate writes.
- Doug: *"Go on this list"*. Recording 1, 33977-12-2, started (lab clock 11:51).
- 33977-12-2: checks passed; Erin's traces computed in memory (57 s); deleted fuse 6,459 rows and meso 6,463 rows,
  each exactly the audit's; populated meso.Activity (132 s); then **meso.ScanDone failed**: `UPDATE command denied ...
  for table '__scan_done'`. Its make inserts the master with `skip_duplicates=True`, which DataJoint 0.12 sends as
  `INSERT ... ON DUPLICATE KEY UPDATE`, and MySQL checks that as UPDATE. The grant has INSERT on `__scan_done`, not
  UPDATE. Left: new meso.Activity rows, no ScanDone.Partial, no fuse.Activity. **Recovery started: restore.**
- Read in the lab's code: `ScanDone.make` inserts `ScanDone.Partial` with `skip_duplicates=True` too, so it needs
  UPDATE on `__scan_done__partial` as well. `fuse.Activity`'s make inserts plainly (master, `Meso`, `Trace`): INSERT
  is enough there. Doug sent Ming the ask for UPDATE on both ScanDone tables.
- 2026-12-30, the grant read again (runs/lab/20261230-153545-insert-check, writes nothing): **unchanged**, no UPDATE
  on either ScanDone table. Ming is asleep (Doug). Nothing at the lab is running or half done.
- Ming, 5:21 PM (relayed by Doug, who said *"Sounds like we did something wrong"*): *"What pipeline code are you using
  to populate the scans? Can't you use the minion to do that?"* and *"In principle, for provenance, if you are using
  code that is not in the pipeline, you should do it in your own schemas. Otherwise, it is difficult to trace back how
  it was populated."* The facts for Doug: the populate is the pipeline's own `populate()` from the lab's shared
  checkout at f5a690cf (three files byte-identical to GitHub master), run as doug from our container; the restore put
  the backed-up rows back with direct inserts (our code, identical rows). The minions (minion@ jr-compute007/008 in
  the jobs tables) populate Activity and ScanDone the lab's way. **Nothing starts until Doug rules on the route.**
- Doug: *"See what you can find out. When you think you know, let's ask Ming to check if you are right"*. Found
  (GitHub, reimerlab/Kubernets_Minions and pipeline's python/scripts, read in Doug's browser; then
  runs/lab/*-minion-window, read only):
  - suite2p-minion (every 5 min from :03) shallow-clones reimerlab/pipeline's default branch (NAS mirror as
    fallback), pip-installs it and runs `Activity.populate(next_scans, {19, 7}, reserve_jobs=True)`: the minions run
    master, Erin's patch in. ScanDone comes from the nomotion and kubelet minions once every field has Activity;
    fuse.Activity and fuse.ScanDone from the kubelet minion. Activity's key_source does not read
    AutoProcessing.spike_method.
  - Every minion takes only scans with an AutoProcessing.Timestamp after today - 8 weeks (2026-11-04). **14 of 22
    are inside; 8 are not:** 33977-12-1, 12-2, 17-1, 17-3 (2026-09-30) and 34451-4-1, 4-2, 8-1, 9-1 (2026-09-02).
  - **For the 14 inside, our own populate would have raced the minion**, which re-fills a deleted key within about
    5 minutes. Recording 1 (33977-12-2) is outside, so it did not.
  - `~jobs`: no row for any of our 19/7 keys; one stale reservation for 34452-13-2's CaImAn Activity (6/5, minion,
    12-28).

- 2026-12-30, evening. Ming's steps for the 8 old scans (6:13-6:18 PM): the code is merged; delete their entries;
  re-enter them on https://datapal.ad.bcm.edu/panel2/pipelines, *"then minions would pick them up in the next batch"*;
  re-entering fills *"only what's missing"*. Doug: *"You can explore if you believe it will cause no harm"*, then
  *"Do it from David's box"*.
  - Read (datapal's `insert_buttonpress`; `AutoProcessing.insert`): re-entering an existing scan adds a Timestamp row
    and rewrites the segmentation override; motion settings stay ("not updated", every field has MotionCorrection).
    Each 33977 scan already has two timestamps (2026-09-30 10:36 and 19:46).
  - `runs/lab/*-requeue-check*` (read only): what the minions would also find missing on the 8 - stimulus.Sync on
    33977-12-2, 17-1, 34451-4-2, 8-1; pupil tracking on 34451-4-1, 9-1. By key_source 33977 also lacks segmentation 6
    with spike methods 2, 3, 6, but `runs/lab/*-window-activity-check` shows the minions fill only 6/5 and 19/7 on
    the 215 scans in their window, so those are not expected.
  - The box reaches datapal (http; https has the lab's own CA). A headless Chrome runs in
    `~/doug/altered-states/.tools/chrome-datapal` on the box, forwarded here to 127.0.0.1:19333. The form's defaults
    are motion 0, spike 5, autosegment off, segmentation 6: every value is set by hand.
  - `repopulate_activity.py`: `replace` and the rehearsal removed; `delete` and `verify` in their place.
  - The minions' `Activity.make` ends with `notify`: a Slack plot per field from the lab's bot to the session's user
    (Erin). Our runs had it off; the minions' cannot be. **Asked Doug before recording 1.**

- Recording 1, 33977-12-2: DELETED (lab 10:3x-10:43 CST; fuse 6,459, meso 6,463 rows, each the audit's; 0 left;
  CaImAn rows as the audit). REENTERED 10:44:35 CST (the page: "Inserted {... 'spike_method': 5, 'autosegment': True}
  into AutoProcessing"; no CorrectionChannel line; the override still 6). Verify started 10:46 CST.
- 41 minutes later no row refilled. `runs/lab/*-minion-progress` (read only): the scan's new Timestamp is in, it is
  inside the window (216 scans). But **the minions have written nothing since 2026-12-29 21:53 CST**: the newest
  19/7 Activity row is that time, the newest meso `~jobs` row 21:45 (33328-7-1 segmentation errors), no job reserved
  now except stale ones (meso 6/5 for 34452-13-2 from 12-28, reso quality from 12-18). doug cannot list the minion
  namespace's pods or cronjobs (Forbidden); the cluster's nodes are Ready. Told Doug.
- Doug sent Ming a message (his words, from our draft): 12-2 deleted and re-entered at 10:44, nothing picked up, no minion write since 21:53; asked him to look; the other scans held; 12-2's backup kept. **Holding: no recording starts until the minions run.** 12-2: leave deleted or restore at the verify's end (12:16 CST) is asked of Doug. Doug: *"After your timeout, whatever it is, do restore"*: when the verify ends, `REPOPULATE_GO="restore 33977-12-2" bash src/lab/repopulate_activity.sh restore 33977-12-2`; it must end `RESTORED 33977-12-2`.

- Ming, 10:12 PM: *"It stucked at spike method 5, without spike method 7"*, *"minion won't pick it up"*. The cause:
  the minions restrict by `next_scans = AutoProcessing & ...`, which carries `AutoProcessing.spike_method`, and
  Activity's key_source has spike_method, so the restriction joins on it; 33977's AutoProcessing rows say 5. My
  mistake: Ming's screenshot (relayed by Doug) had Spike Method 7, and I filled in 5, the current value, having read
  that re-entry leaves the row alone. Also mine: "no minion write since 21:53" did not mean the minions were stopped
  (a job that succeeds leaves no row). Ming then set 33977-12-2's spike method to 7 (*"Minion should pick it up in a
  few minutes"*), after our 22:16 restore had put its old rows back. Doug: *"So hold on"*. **Holding.**
- `runs/lab/20261230-222209-autoprocessing-spike-check` (read only): AutoProcessing.spike_method is **7** for 33977-12-2 (Ming's change), 34451's eight, 35952's two; **5** for 33977-12-1, 17-1, 17-3 and all eight of 34452's (in the window, override 6). The minions cannot refill 19/7 for those 11 while it says 5. Only AutoProcessing's own parts reference it by foreign key.

- Doug, ~23:00: *"Yes, you should have [deleted again]. But check if the minion failed already. If so just pause, but
  write down everything you need to remember."* `runs/lab/20261230-235911-minion-progress` (read only): no minion
  error or reservation for 12-2; its 19/7 rows the restored ones (activity_time 2026-09-16 21:51-21:53); AutoProcessing
  spike method 7. Nothing failed, so 12-2 deleted again (lab ~14:00 CST), then verify.
- `repopulate_activity.py` delete: refuses unless AutoProcessing says spike method 7.

- **12-2's second delete FAILED, nothing lost** (`runs/lab/20261231-000034-repopulate-delete-33977-12-2.out`, lab
  ~14:00-14:08 CST). Fuse's delete committed (6,459 rows, the audit's). Then, in the minutes before the meso delete,
  **the kubelet minion refilled fuse.Activity from meso's old rows** - the scan is in the window with spike method 7
  now. The meso delete hit the foreign key from the new `fuse.__activity__meso` rows and its transaction rolled back.
  Read after (`runs/lab/20261231-000950-minion-progress`): meso as restored (4 Activity, 6,455 traces, 4 ScanDone
  parts, activity_time 2026-09-16); fuse 4 Activity, 6,455 traces and now **4 Meso parts** (0 before: no longer
  orphaned), written by the minion; no ~jobs error. The database is consistent; the minions do run.
- What it means for every scan in the window: the delete's two transactions (fuse, then meso) leave a gap the kubelet
  minion fills. The fix to propose to Doug: delete fuse's plan and meso's plan in ONE transaction (as the dropped
  rehearsal did, but committed), so the minions' reads see all or nothing. And 12-2 needs a fresh read-only audit
  first: fuse now has Meso parts, so the recorded EXPECTED no longer matches and the delete refuses.

## Where it stands

**PAUSED (Doug: "If so just pause, but write down everything you need to remember").** 33977-12-2 is whole: meso's
old rows (as restored), fuse refilled by the kubelet minion with Meso parts; its backup is kept. Nothing is running.
Waiting on Doug for: (1) a fresh audit of 12-2 (read only); (2) the delete changed to one transaction for fuse and meso;
then 12-2 again. The list by spike method is below, unchanged.

The list from here, by AutoProcessing's spike method (`runs/lab/20261230-222209-autoprocessing-spike-check`):
- **Ready (7):** 34451-4-1, 4-2, 8-1, 9-1 (outside the window: delete, re-enter on datapal, verify); 34451-15-1,
  15-2, 17-1, 18-1 and 35952-6-1, 9-1 (inside: delete, verify). 34451's old four have no backup yet: back up first.
- **Blocked (5):** 33977-12-1, 17-1, 17-3 and 34452's eight. Each needs Ming to set 7 first; for 34452 the 5 may be
  what drives the lab's CaImAn on those scans, so it is Ming's call. Ask Doug; never write AutoProcessing ourselves.
- So the table's order is not the order now: after 12-2, the ready ones, then the blocked ones as Ming clears them.
