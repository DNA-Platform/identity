# Sprint 29 — the three-knob twins in the pipeline

- **author:** [Arthur](../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)

---

Doug, 2026-12-15: *"let's make this three knob twin one of the canonical twins and update the pipeline"*. 2026-12-16:
*"The most important twin, the DOI+/- twin trained with DOI as an input - the essential twin - is missing from the
pipeline"*; *"Not optimized for the box is a bug"*; *"Offload metamer work to the other session. Do minimal work to
finish up MEIs. Don't run anything heavy. Write sprint notes on what is still to do"*.

## Where things stand (2026-12-16, 04:10)

**Done**

- **The three-knob family is in the pipeline**: `src/pipelines/digital_twin/three_knobs/`, six twins a dataset (five on
  33328, no rest).
  - The twins are added beside the existing ones; none is removed.
  - **First is THE canonical twin, `<dataset>/floor-no-map-three-knobs`**: the DOI+/- twin, 1,074 matched cells, inputs
    [image, DOI, gain, floor, entropy], one scale over both recordings.
  - Then the DOI- and DOI+ all-cells twins (2,456; 1,771), the matched pair (1,074) and the DOI- three-match twin (715,
    100 taught rest bins).
  - Commits 74519647f (the five) and 8e39d21ed (the DOI+/- twin).
  - Every reading names its DOI (own, or stated, e.g. DOI+ at DOI 0) and its seeds (averaged, or `K.SeedAlone(k)`).
- **Proved against the analysis**: equivalence.py, sections A–H 49 of 49 and section J 29 of 29.
  - The DOI+/- twin's readings and each seed alone are bit for bit.
  - Both proofs ran on the laptop's CPU, which was the wrong place (see the audit).
- **The DOI+/- twin is trained on the box**: run-20261216-0340-three-knob-twins-33977.
  - Validation 0.4475, 0.4459, 0.4466, 0.4420, 0.4360 (the analysis copy: 0.441–0.455).
  - 2.3 min a seed with the card to itself, against about 12 min a seed when packed six to the card.
- **33977's other five twins are training** in the same run, packed, about 45–60 min from 04:05.
  - The run then validates, builds and pushes by itself.
- **The audit of where time goes**, four read-only readers. Measured findings are in
  `C:\Users\dougl\.claude\projects\c--Source-dna-platform-altered-states\0eb2d0ca-d917-495e-aea5-4551477db4bc\subagents\workflows\wf_b4df3a1e-a66\journal.jsonl`
  (scratch, may be cleared). The top ones:
  - every close re-hashes the whole store on the laptop: 17–23 min a close;
  - proofs, smokes and loads ran on the laptop's CPU;
  - packing twins on the card loses about 40%, and a twin beside a metamer run crawls;
  - every run rewrote all 30 store manifests, which caused the close conflicts;
  - the link to the box goes through Tailscale's Dallas relay, at 14–30 MB a minute;
  - MEIs run on the slow channels_last layout (62% slower);
  - the metamer quick path is refused by a strict tolerance;
  - about 300 run folders are kept on the box.

**Still to do**

0. **Run-20261216-0340 ended at 04:32 with exit 1, but all six family twins trained:** "packed 6 jobs in 51 min ...
   none failed".
   - Validation: DOI+/- 0.436–0.448; DOI- matched 0.412–0.428; DOI+ matched 0.424–0.439; three-match 0.395–0.401;
     the all-cells twins are in its log.
   - The conductor then stopped on an EXISTING twin: twin_33977-suite2p-pre_B_pre-and-spontaneous was "trained with no
     spontaneous samples, where the pipeline now trains it with 100". So **NO BUILD RECORDED**, and the family has no
     build.json section yet, which `K.load` needs.
   - The fix is Doug's call, since the existing twins stay: retrain that twin under its current config, or let the
     family's build be recorded without waiting on the existing twins. Until then the family's seeds load with
     `K.load_for_check`.
1. **Close run-20261216-0340-three-knob-twins-33977** once it has pushed. The other session offered to do it.
   - Its first close stopped on STORE.json rebase conflicts: metamer 34452-caiman and 34452-suite2p; receptive_field
     33977-caiman, 33977-suite2p, 34452-caiman and 34452-suite2p. Main was left clean at 82c381a6c.
   - The known way through: cherry-pick -X theirs, then sync (memory, hub-compute-and-runs).
   - The metamer session will do it after Doug's lemur work.
   - Check its STORE.json changes. The run re-records every manifest from its worktree, and the worktree lacked
     34452's and 33328's family files, so the close may drop their entries.
   - Restore any lost entries from 8e39d21ed: `git show 8e39d21ed:src/pipelines/digital_twin/artifacts/<ds>/STORE.json`.
2. **Never close run-20261216-0328-three-knob-twins-33977** (the failed first launch). Delete its branch and worktree:
   its STORE.json drops the family's entries.
3. **Train 34452-suite2p's and 33328-suite2p's family.**
   - First send their .npz companions to the box, ONLY the .npz, file by file: floor/*.npz, each twin's
     companions/knobs.npz and the DOI+/- twin's units.npz. These are recorded in each STORE.json.
   - Launch `cd src && python -u -m pipelines.digital_twin 34452-suite2p` with the card free; then 33328.
4. **The audit's fixes.**
   - **Landed in 19490a00e:**
     - store.record writes a manifest only when its files changed;
     - twin training runs one job at a time (gpu.pack max_running=1), with a 2 s poll and the card's use in every
       report line;
     - box.sh `watch` defaults to 1 minute (the .lib edit).
   - **Box test, not yet run:** launch `record-check 'cd src && python -c "print(1)"'`, watch it, then check its
     branch: only `runs/` files, no STORE.json.
   - **NOT DONE, in order:**
     1. Close replenishes only the run's STORE.json diff. Today it re-hashes the whole store here, 17–23 min a close.
     2. Transfers move one tar stream of exactly the wanted files: skip files whose sha256 already matches, never
        carry tracked files, verify once, place atomically. Test ssh ControlMaster on Git-for-Windows' OpenSSH 10.2,
        with a plain fallback.
     3. Launch adopts only the named datasets, waits for a free card (`--now` to share) and says what it adopted.
        It CANNOT ship alone: `record` must keep the old entries of datasets not adopted, or main's manifests lose
        thousands of entries. Mark the adopted datasets in the worktree.
     4. Close removes the run's worktree, and `box.sh prune` handles the ~300 old ones. The safety check will refuse
        twin runs because their `train_*.log` files are ignored and not stored: Doug decides whether those logs are
        committed or allowed.
     5. The protocol pages: src/.lib/the-skillset/01-als-remote.md and 01-03, 01-04, 01-07, 01-08.
5. **Family MEIs, minimal: written, committed in 72a6a3f22, not yet run.**
   - What it makes: the DOI+/- twin at DOI 0 above DOI 1 (the same neuron), then the matched pair, then the three
     single twins at their training median. By default the 20 cells the pages draw: 140 MEIs on 33977. All cells only
     with `--every-cell`.
   - Run it once the six twins are closed and built, with the card free:
     `launch three-knobs-mei-smoke 'cd src && python -u -m pipelines.mei 33977-suite2p --family three-knobs --smoke'`
     (estimate 10–15 min, mostly compiles). Then the same command without `--smoke` (estimate ~20 min).
   - Not done: a quality phase, the spectrum-and-filter page, features lines on the page, the MEI .cover.md, and
     joining `--then mei`.
   - The family's reading side for metamers (other recording, rest after DOI, knob rules) was backed out of
     twin/cells/floor/sources. It is saved for the metamer session as
     scratchpad/three-knobs-reading-side-for-metamers.patch (in this session's scratchpad, which may be cleared).
6. **Metamer work is owned by the metamer-anomaly-detection session.** Check its record (Photographing Consciousness
   ch. 31, the analysis's .cover.md) for what it accomplished.
   - Doug, 2026-12-16: *"I told the other session to let you own metamers. I don't want you caring too much about the
     pipeline but I don't want two sessions building different things."*
   - Its work: the lemur, then the sunglasses, in src/analyses/metamer-anomaly-detection, on floor-no-map-three-knobs
     with each seed alone, at DOI 0.
   - Deferred to it, after Doug's meeting with David:
     - the family's metamer readings (the seven standard images; the DOI+/- twin's three readings first);
     - the surface change (the per-trial image metamers removed for every twin);
     - Doug's open question: DOI+ read at DOI 0 at its own knobs, or at the knobs DOI- found for the same image?
7. **Clean the store** (Doug: *"clean this all up!"*): delete the ~56,000 stored per-trial metamer files and their
   manifest entries, on the box and here, and prune the closed run folders.
8. **Doug's decisions from the audit:**
   - a Defender exclusion for the data folders on his laptop;
   - the MEI pipeline's fast layout (pixels move 1.3e-4, 62% faster);
   - profiling twin training (benchmark, compile, bf16; needs a re-proof);
   - the metamer recipe (the quick path's tolerance, fewer steps): measure first.
   - Also a direct network path to the box: the lab opens UDP 41641.
   - Also Suite2P 0.14.4 on the box, so the floors are made there and never copied.

**Rules learned this sprint**:
- the canonical twin first ([Doing Science](../doing-science/.cover.md));
- [not optimized for the box is a bug](../doing-science/09-not-optimized-for-the-box-is-a-bug.md): every proof, smoke
  and demo runs on the box;
- copy only what is new;
- one GPU run at a time unless Doug says to share;
- build, prove once, run, with no reviewer fan-outs.
