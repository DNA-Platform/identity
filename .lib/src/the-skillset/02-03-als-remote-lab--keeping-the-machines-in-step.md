# Keeping the machines in step

- **author:** [Adam](../../../.claude/library/..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)
- **coauthor:** [David](../../../.claude/library/..teamsmanship/..team/david/the-devops-journal/.cover.md)

---

[Part: [als-remote-lab](02-als-remote-lab.md)]

How everything we make and use moves between the three machines, which one is the truth, and how we know they agree.

## The rulings

- Doug, 2026-12-29: *"Keep track of the process though. We need to get things in sync. Maybe the box and the lab can be async a bit but my personal computer is synchronized so both can pull from me"*. **His machine is the hub.**
- Doug, 2026-12-29: *"And then things like datasets - those can be eagerly synced from my machine to the box"*.
- Doug, 2026-12-29: *"I don't want it to be hard to run things on the lab servers in the future"*. So the lab copy stays between runs ([The cluster](02-02-als-remote-lab--the-cluster.md#the-shape-of-it)).
- Doug, 2026-12-30: *"At least build the protocol on the als-remote-lab skill to talk about how to sync across machines"*. This chapter.
- Doug, 2026-12-30, on the thirteen dataset folders only the box holds (the `33977-suite2p-baselined-kalman-*` and `-light` variants, `34451-suite2p-delivered`, `34452-caiman`, `34452-suite2p`): *"No, those are nonstandard ones"*, and *"Don't sync box to me. Just lab to me, and then push those to box"*. **Nothing comes home from the box;** what the lab made comes home, then goes out to the box.
- Standing since earlier: *"I must insist that we use github to keep everything in sync"* (2026-10-05); *"You want the two boxes in the same state"* (2026-09-28).

This replaces the older rule that **the box holds the store** ([The files git does not carry](01-04-als-remote--the-files-git-does-not-carry.md#the-store-the-pipelines-bulk-products)): since 2026-12-29 the box takes the store from home.

## The three machines

| machine | what it is | its copy |
|---|---|---|
| **home**, Doug's computer | where all code is written and every result is committed | `c:\Source\dna-platform\altered-states`, always complete |
| **the box**, `lipshutzlab-01` | the lab's GPU machine, used by other sessions; our hop to the lab | `~/doug/altered-states/main` ([The folder](01-02-als-remote--the-folder.md)) |
| **the lab**, the Reimer lab's cluster | where our pipelines' GPU work runs now | `/mnt/jr-scratch04/users/doug/altered-states` ([The cluster](02-02-als-remote-lab--the-cluster.md)) |

## Home is the hub

```
               ┌──── the lab   (takes from home; may lag; ahead only by what a job just made)
    home ──────┤
               └──── the box   (takes from home; may lag; datasets sent eagerly)
```

1. **Home is always complete and synchronized:** every dataset, every product, every store record, committed and pushed to GitHub. Nothing is the truth anywhere else.
2. **The box and the lab take from home.** They may run behind, and are brought up to what a run needs before it starts.
3. **What either one makes comes home first,** and only then goes out to the other. Nothing moves box ↔ lab directly except as a bulk route for files home already holds ([Three routes](02-02-als-remote-lab--the-cluster.md#three-routes-by-size)).

## What moves, and how

| what | carried by | direction | checked by |
|---|---|---|---|
| **code** | git: GitHub's `main` | home → GitHub → the box (`sync`); home → the lab as `git archive` of `main` | the box: one commit; the lab: the parity check, every tracked file under `src/pipelines` by its blob id ([The code's commit](02-02-als-remote-lab--the-cluster.md#the-codes-commit-and-a-parity-check-before-every-run)) |
| **records**: `runs/`, every `STORE.json`, `build.json`, covers | git | wherever made → GitHub → everywhere | git |
| **datasets**, `library/data/<dataset>` | the box tool's `send`; to the lab, a tar streamed in | home → the box **eagerly**, when made or changed; home → the lab before a run that reads it | sha256 of every file, at the far end |
| **stored products**: seeds, companions, MEIs, metamers | at the lab: packed, pulled home ([5](02-02-als-remote-lab--the-cluster.md#5-results-home-then-clean-up)); on the box: its run's close and `receive` ([Closing a run](01-08-als-remote--closing-a-run.md)) | made → home → the other machine when a run there needs them | sha256 against the dataset's `STORE.json` |
| **environments** | never copied: rebuilt from a lock | none | the box: [The environment](01-05-als-remote--the-environment.md); the lab: `env.tar`, built once from its lock |
| **secrets**: `.env`, `~/.ssh/reimer_ed25519`, `~/.kube/jr-k8s.yaml` | nothing | **never leave home** | every record is checked for them before it is committed |

## Keep track: the ledger is home's records

- **Home's records say what every machine should hold.** Each pipeline's `artifacts/<dataset>/STORE.json` lists every stored file with its size and sha256, and `python -m pipelines.store data-record` does the same for `library/data`. They are committed, so GitHub carries the ledger to every machine.
- **A machine is in step when its files match the ledger.** Home: `python -m pipelines.store check <dataset>`. The box and the lab: list their files with sha256 and compare against home's, as for staging ([Stage every stored file](02-02-als-remote-lab--the-cluster.md#stage-every-stored-file-of-the-dataset-not-only-its-recordings)).
- **Every transfer is listed before it starts** (the files, their sha256) and checked against that list at the far end. A file that differs is never recorded as arrived.
- **A record is written only after a check:** `store record` follows a `store check` showing every recorded file present, and its new `STORE.json` only adds, or changes only what was judged ([5, step 2](02-02-als-remote-lab--the-cluster.md#5-results-home-then-clean-up)).
- **Every report to Doug says how far behind the box and the lab are:** which datasets or products home holds that they lack.

## A sync, in order

1. **Home first.** `store check` clean, everything committed by path (never with another session's staged files) and pushed.
2. **The lab's results home** by [The cluster's section 5](02-02-als-remote-lab--the-cluster.md#5-results-home-then-clean-up); the box's runs home by `close`.
3. **Out to the box.** New or changed datasets at once (`send`). Products when its session or a run there needs them. Tell the session using the box before and after a bulk send.
4. **Out to the lab, before a run.** The code at `main` with parity 0 differing; every stored file of the dataset the run reads.
5. **Say where it stands:** what each machine lacks, and what is left in Doug's lab folder.

## Gaps to know

- **`python -m pipelines.store replenish` still fetches from the box.** It was written when the box held the store. Under the hub, home replenishes no one: the far machines are sent to. Changing `store.py` is a pipeline change, Doug's to rule on.
- **2026-12-30:** the box is behind home on everything made at the lab since 2026-12-28 (the DOI twins and complete MEIs of 33977, 34451 and 33328). It is brought up from home, datasets first, once the lab's jobs are home.
- **2026-12-30, evening: every lab job is home** ([The cluster, where it stands](02-02-als-remote-lab--the-cluster.md#where-it-stands)), **and the box is being brought up:** 141 paths, git-ignored ones only, from the list of every file home holds that the box lacks (33,393 across five datasets, then 33328-suite2p's 12,825), and `library/data/34451-suite2p`, the one dataset folder it lacked. **Send only ignored paths:** home's working copy has CRLF line endings, so a whole folder sent over would leave the box's tracked files modified; tracked files reach the box by its `pull`. Home's hash of `library/data/34451-suite2p` hit one transient `File too large` on a file that hashes cleanly after; the path was resent.
- **2026-12-31: the box is up with home.** Every path of both lists is sent and verified file by file by sha256: 124 of the first list (`library/data/34451-suite2p` on its resend, 83,021 files, 2,331 MB), and 17 of 33328-suite2p's. The box's `main` was pulled to home's. Nothing came home from the box.
