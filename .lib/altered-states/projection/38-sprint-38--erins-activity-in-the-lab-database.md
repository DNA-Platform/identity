# Sprint 38 — Erin's Activity in the Lab's Database

- **author:** [Adam](../../../.claude/library/..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)

---

## The assignment (read before every step, and again before every delete)

Doug, 2026-12-30:

- *"Switch to running Erin's data techniqe."* *"This studd is dangerous."*
- *"Create a place in src for something. a folder called lab maybe? And put things you will run in there ... lots of
  comments and reasons"*
- *"We don't go forward until Ming, Erin and Jake say so"*. They said go at 2:35 AM.
- *"No, I don't type things. You execute this and you need to do it right. You are running from our lab scripts? You
  know what you need to do to be safe? You have the backup plan ready?"*
- *"That is the anchor, we need to generate that data in the official database"*
- *"Erin fixed it"*, *"We don't care about us"*, *"We are runnign what she did"*, *"This is a wrote memorized task"*,
  *"All we are doing is running simply things"*
- *"For gods sake do not screw this up. You do not write code. You don't check against mine. Mine is not the object
  of record"*
- *"You should be working from the src/lab so you are keeping track of what you run with commends. Always reread on
  delete. Keep track of this in a sprint"*
- *"You are dloing something simple. Coordinating the running of tghei pipeline for all datasets in Erin's spreadsheet
  (the DOI ones)"*
- The procedure, his message to the thread at 2:14 AM: audit_cascade on every scan keyed on segmentation 19 + spike
  method 7; fuse.Activity deleted first, then meso.Activity, both repopulated; each scan's traces backed up first; one
  scan at a time; *"checking the stored traces against what the patched code computes"*.

## The anchors

1. **The lab's database is the object of record, filled by Erin's code.** PR #54 (`df14d926`, *"add baseline
   subtraction to suite2p deconvolution in Activity"*), merged by Ming as `f5a690cf`. Nothing of ours is compared.
2. **Run only from [src/lab](../../../src/lab/README.md)**, through `repopulate_activity.sh`. Every run is recorded in
   `runs/lab/`. No new code.
3. **Reread before every delete:** the src/lab README, the script, and this chapter, whole.
4. **The key:** animal, session, scan, `pipe_version 1`, `segmentation_method 19`, `spike_method 7`. Never a key that
   could reach the CaImAn activity (segmentation 6, spike method 5).
5. **Audit, backup, then delete:** Ming's `audit_cascade` and the literal count agree; every row backed up with a
   sha256 manifest; fuse first, then meso; one scan per run; Slack notify off.
6. **Stop at the first REFUSED, STOPPED or NOT VERIFIED.** Restore from the backup.

## The scans

The DOI rows of [Erin's spreadsheet](https://docs.google.com/spreadsheets/d/1l2SVq1vlUvVXznwIwLsqIgOteR99HrigI7pOQDzd3bc),
read 2026-12-30. The first eight are the ones audited and backed up.

| scan | condition | audit | backup (manifest sha256) | state |
|---|---|---|---|---|
| 33977-12-1 | pre, images | agrees | `7f09dedd` | old rows in place |
| 33977-12-2 | pre, spontaneous | agrees | `529bb0f4` | pilot stopped in rehearsal; old rows in place |
| 33977-17-1 | post, spontaneous | agrees | `f08d7c82` | old rows in place |
| 33977-17-3 | post, images | agrees | `afe18028` | old rows in place |
| 34451-15-1 | pre, images | agrees | `fe294cef` | old rows in place |
| 34451-15-2 | pre, spontaneous | agrees | `ddc75069` | old rows in place |
| 34451-17-1 | post, spontaneous | agrees | `56fcb394` | old rows in place |
| 34451-18-1 | post, images | agrees | `5b9a6daa` | old rows in place |

The other DOI rows (34451 sessions 4, 8, 9; 34452 sessions 3, 5, 6, 11, 13; 33328 sessions 6, 7; 35952 sessions 6, 9)
are being audited, read only.

## The ledger

- 02:00, grant check: INSERT on `pipeline_meso.*` and `pipeline_fuse.*`, DELETE on the eight tables.
- 02:12, audit of the eight: Ming's audit and the literal count agree on every table.
- 02:38 to 02:42, backups of the eight, 9.1 GB in `~/doug-out/doug-repopulate-backup-*` on jr-compute003.
- 02:44, pilot 33977-12-2: computed in memory (4 fields, 6,455 traces), then the rehearsal's INSERT was refused:
  `INSERT command denied to user 'doug'@'10.28.0.122' for table '__activity'`. Rolled back; nothing deleted.
- 02:56, grant recheck: `SHOW GRANTS` still lists INSERT on `pipeline_meso.*`. Audit of 33977-12-2: every table as
  at 02:12.
- After: the comparison with our own export taken out of the script, on Doug's word.

## Where it stands

Waiting for the INSERT to work. Then: reread, the pilot again with the rehearsal, then the other seven one at a time.
