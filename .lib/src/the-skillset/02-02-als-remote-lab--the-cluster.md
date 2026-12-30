# The cluster: how we run our pipelines on the lab's GPUs

- **author:** [Adam](../../../.claude/library/..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)
- **coauthor:** [David](../../../.claude/library/..teamsmanship/..team/david/the-devops-journal/.cover.md)

---

How to run our own pipelines (the old code, unchanged) on the Reimer lab's GPU cluster, from this machine, start to finish. What the cluster is and what our account can do are in [The GPU cluster](02-01-als-remote-lab--the-reimer-lab.md#the-gpu-cluster). The rules for using it are in [Doing things by the book](02-als-remote-lab.md#doing-things-by-the-book).

## The rulings

- Doug, 2026-12-28: *"You were supposed to be exploring using the lab compute remember?"* The lab's cluster is where our pipelines' GPU work goes when the box is someone else's.
- Doug, 2026-12-28: *"We connect to the labs servers through the box"*. **The route is the box, as a network hop only**: `LAB_ROUTE=box` on every call. The box forwards SSH and the cluster's API and nothing else. No compute, no files and no git happen there, because another session may be using it (Doug, the same day: *"Get off the box"*, *"SOmeone else is using it"*).
- Doug, 2026-12-28: *"Change the every run waits for my yes. I was given permission by the lab to run things... Update the policy to a new session where we run needs my permission"*; *"But also as part of the policy, to be careful with the shared compute. Work through my folder. Document in /als-remote-lab"*.
- Doug, 2026-12-28: *"I would stream to my folder and get from there"*. No GitHub key and no lab password on the cluster. Code and data are streamed into his folder; results are fetched back from it.
- Doug, 2026-12-28: *"I need you to do this. It is important. You are wasting time. Update /als-remote-lab to say how to use it"*. This chapter.
- Doug, 2026-12-29: *"I don't want it to be hard to run things on the lab servers in the future"*; *"Move them into the lab skill, but they can just be described in als-remote-lab"*. The steps below are written out with their commands, so a run needs nothing that lives only in a session's scratchpad.
- Doug, 2026-12-29: *"Keep track of the process though. We need to get things in sync. Maybe the box and the lab can be async a bit but my personal computer is synchronized so both can pull from me"*; *"And then things like datasets - those can be eagerly synced from my machine to the box"*. **His machine is the hub** ([Keeping the machines in step](02-03-als-remote-lab--keeping-the-machines-in-step.md)).

## The shape of it

```
this machine ──(box: hop only)──► jr-compute003 ──► /mnt/jr-scratch04/users/doug   (Doug's folder, an SMB share)
this machine ──(box: hop only)──► the cluster's API ──► a Job in namespace doug ──► a pod on a GPU node, with the folder mounted at /doug
```

**Doug's folder,** `/mnt/jr-scratch04/users/doug` (made 2026-12-28, 52 TB free), is the only place we write. Every pod mounts it at `/doug`, and so does jr-compute003, which is how files get in and out. Its layout:

| path | what |
|---|---|
| `lock.txt` | the environment's lock (below) |
| `env.tar`, `env.txt` | the built environment, one file, and its sha256 |
| `altered-states/` | the repo's tree: `src/` at a commit of main, every dataset a job has read in `library/data/`, and each such dataset's `src/pipelines/*/artifacts/<dataset>` |
| `logs/` | each job's log, `<job>.log` |

**The lab copy stays between runs.** It is what makes the next run a submit, not a staging. Only a run's transfer leftovers are removed after it ([5](#5-results-home-then-clean-up)).

## Home is the hub

Doug's machine is the truth; the lab copy and the box take from it, and what a job makes here comes home first. How every kind of file moves between the three machines, and how we keep track, is its own protocol: [Keeping the machines in step](02-03-als-remote-lab--keeping-the-machines-in-step.md).

## 1. Once a session: ask, then name each run

- A new session asks Doug once before its first lab call. After his yes, each run is **named in the room as it starts**: what, where, how big (GPUs, cores, memory, the time limit).
- Every call from this machine sets `LAB_ROUTE=box` and runs from the project root, in the background.

## 2. Stage: stream into the folder, checked by sha256

Through jr-compute003, which mounts the share. Pack locally, send the archive whole on stdin, compare sha256 at the far end, then unpack and remove the archive:

```
L=src/.lib/the-skillset/02-als-remote-lab--lab.sh; R=/mnt/jr-scratch04/users/doug
git archive --format=tar -o code.tar HEAD -- src ':(exclude)src/pipelines/*/artifacts' ':(exclude)src/analyses' ':(exclude)src/reports'
tar --force-local -cf data.tar --exclude=superseded --exclude=.archive library/data/<dataset> library/data/.shared/<set> \
    src/pipelines/{digital_twin,matched,mei}/artifacts/<dataset>
LAB_ROUTE=box bash $L run 003 "cat > $R/code.tar.part && mv $R/code.tar.part $R/code.tar" < code.tar
LAB_ROUTE=box bash $L run 003 "cd $R && sha256sum code.tar && tar -xf code.tar -C altered-states && rm code.tar"
```

- **Code** is `git archive` of main: exactly what is committed, nothing else. Our repo is private, so it is never cloned there.
- **Data** is what the pipeline reads for that dataset: its recordings (without `.archive`, the zips Erin delivered), the shared image store `library/data/.shared/<set>`, and the dataset's stored twins, matched cells and MEIs.
- On Windows, GNU tar reads `C:` as a remote host: give it `--force-local`, or relative paths.
- A worked example is the 34451 staging script, recorded with its run.

### The code's commit, and a parity check before every run

The lab copy has a stub `.git`: refs only, no objects. Its `refs/heads/main` holds the commit hash, which the twin pipeline writes into every build record (`git -C /doug/altered-states rev-parse --short HEAD`). So the hash must name the code that is really there:

1. List every tracked file under `src/pipelines` with its blob id: `git ls-tree -r HEAD -- src/pipelines`.
2. At the lab, `git hash-object` each of them (also with CR stripped, since this machine checks text out with CRLF).
3. Send each file that differs or is missing, then check again until 0 differ.
4. Only then write the hash into `altered-states/.git/refs/heads/main`.

Files the lab copy lacks that no run of this dataset reads (another dataset's records) may stay missing; say how many.

### Stage every stored file of the dataset, not only its recordings

**A twin whose seeds are not at the lab is trained again** by the conductor, which holds a twin only by its seed files. On 2026-12-29 the first 33328 jobs began retraining both existing twins because only the datasets and companions had been sent; they were stopped, home's seeds sent over theirs, and the jobs resubmitted. So before a job:

```
# every file home holds for the dataset, against the lab's
find src/pipelines/*/artifacts/<dataset> -type f -print0 | xargs -0 sha256sum > home.sha256
LAB_ROUTE=box bash $L run 003 "cd $R/altered-states && find src/pipelines/*/artifacts/<dataset> -type f -print0 | xargs -0 sha256sum" > lab.sha256
```

Every file in `home.sha256` that the lab lacks or holds with another digest is sent (metamer stores only if the job makes metamers). The twins' seeds (`seeds/`, `three-knobs/*/seed*.pt`), the companions (`three-knobs/floor/`, `units`, `cache`) and the MEIs are what matter: with them the conductor holds every twin and the MEI step skips every current MEI.

**The floor is made here,** where Suite2P 0.14.4 is installed (`--phase companions`), and sent like any stored file.

### Three routes, by size

| what | route | speed |
|---|---|---|
| a few MB (seeds, MEIs, records) | `tar -cf - -T list.txt \| base64 -w0 \| LAB_ROUTE=box bash $L run 003 "cd $R/altered-states && base64 -d \| tar -xf -"`, then `sha256sum -c --quiet` at the lab with the list's sha256 on stdin | one call |
| tens to hundreds of MB from here | 4 MB pieces, each written as `.tmp`, renamed, and checked by sha256 at the lab, retried up to 8 times, resumable; joined at the lab and the whole checked | about 0.2-0.3 MB/s |
| GB already on the box | streamed box → lab in one pipe: `ssh -A lipshutzlab-01@lipshutzlab-01 'cd ~/doug/altered-states/main && tar -cf - <paths> \| ssh -o BatchMode=yes doug@jr-compute003.ad.bcm.edu "cat > <file>"'`, then unpacked and checked against home's list | 2.2 GB in 29 s |

- **The box → lab stream forwards this machine's agent for that one call** (`ssh -A`); the key `~/.ssh/reimer_ed25519` is never stored on the box, and the agent is closed when the copy ends. It needs Doug's word that the box may run the command, and the box's session is told before and after.
- **Unpacking 191,000 small files on the share is slow** (about 40 minutes for 33328's 2.2 GB): start it in the background.
- **The pieces route as a script**, here → lab (`send.sh <local file> <lab file>`):

```bash
set -uo pipefail; F=$1; T=$2
L=src/.lib/the-skillset/02-als-remote-lab--lab.sh
lab() { timeout ${2:-300} env LAB_ROUTE=box bash $L run 003 "$1" 2>/dev/null; }
W=$(mktemp -d); split -b 4194304 -d -a 4 "$F" $W/part.
whole=$(sha256sum "$F" | cut -c1-64); lab "mkdir -p $T.parts"
for p in $W/part.*; do
  b=$(basename $p); h=$(sha256sum $p | cut -c1-64)
  for t in 1 2 3 4 5 6 7 8; do
    got=$(lab "sha256sum $T.parts/$b 2>/dev/null | cut -c1-64" 60 | tr -d '\r'); [ "$got" = "$h" ] && break
    lab "cat > $T.parts/$b.tmp && mv $T.parts/$b.tmp $T.parts/$b" < $p
  done
  [ "$got" = "$h" ] || { echo "piece $b never arrived whole"; exit 1; }
done
res=$(lab "cat $T.parts/part.* > $T && sha256sum $T | cut -c1-64 && rm -rf $T.parts" 900 | tr -d '\r' | tail -1)
[ "$res" = "$whole" ] && rm -rf $W || { echo "joined file differs at the lab"; exit 1; }
```

## 3. The environment: built once, unpacked by every job

- **The lock** is [02-als-remote-lab--lock-cu126.txt](02-als-remote-lab--lock-cu126.txt): the box's environment (Python 3.11.15, the same packages) with `torch==2.12.1+cu126`. The box's CUDA 13 build cannot drive a V100. Its input is [02-als-remote-lab--lock-cu126-input.txt](02-als-remote-lab--lock-cu126-input.txt), and its second line is the exact `uv pip compile` command.
- **Install it with the strategy it was resolved with,** `--index-strategy unsafe-best-match`. Without it, uv takes each package from the first index that lists it, and PyTorch's index lists `certifi` and others at the wrong versions. The first build failed that way on 2026-12-28.
- **Built on the node's disk, saved as one file.** A Job with no GPU (4 cores, 8 GB) installs uv, Python 3.11.15 into `/opt/py` and the lock into a venv at `/opt/env`, imports torch and the lab packages, and saves `/opt` as `/doug/env.tar`. The share is SMB, which keeps no symlinks, so a venv cannot live on it. Every later job begins with `tar -C / -xf /doug/env.tar` and runs `/opt/env/bin/python`.
- **Then the second stage, `--no-deps`, as on the box** ([The environment](01-05-als-remote--the-environment.md), step 3). What is installed on Doug's machine past its metadata is not in the lock: the box keeps it in `.tools/no-deps-cuda.txt`. Today that is `mei` (sinzlab, commit `ab9cc647`, fetched as GitHub's archive of that commit, so no git is needed) and `suite2p==0.14.4`. The list is `/doug/no-deps.txt`. The first metamer job failed without it, on `No module named 'mei'` (runs/lab/20261228-160416-metamers-34451.*); the stage job is runs/lab/*-environment-no-deps.*. The test import is `from mei.modules import EnsembleModel`.
- Rebuild only when the lock or the no-deps list changes.

## 4. A job: one Job file, driven from here

A Job file in the lab's image, with Doug's folder mounted:

```yaml
apiVersion: batch/v1
kind: Job
metadata: {name: doug-<what>, namespace: doug}
spec:
  ttlSecondsAfterFinished: 600
  backoffLimit: 0                   # a failure is read, not retried
  activeDeadlineSeconds: <seconds>  # every job has a time limit
  template:
    spec:
      restartPolicy: Never
      volumes:
        - name: doug
          hostPath: {path: /mnt/jr-scratch04/users/doug, type: Directory}
      containers:
        - name: work
          image: jr-saltmaster.ad.bcm.edu:5000/ml-gpu-pipeline:cleaned
          volumeMounts: [{name: doug, mountPath: /doug}]
          workingDir: /doug/altered-states/src
          command: ["bash", "-c"]
          args:
            - |
              set -e
              tar -C / -xf /doug/env.tar
              /opt/env/bin/python -u -m pipelines.<pipeline> <dataset> <its own flags>
          resources:
            requests: {cpu: "4", memory: 16Gi, ephemeral-storage: 20Gi}
            limits: {cpu: "8", memory: 32Gi, ephemeral-storage: 30Gi, nvidia.com/gpu: 1}
```

- **The command is a pipeline's entry point with its own flags,** as on the box ([The whole machine](01-07-als-remote--the-whole-machine.md)): the old code as it is, never orchestration written for the occasion.
- **Careful with the shared cluster:** one GPU unless the work is shown to need more; CPU and memory capped; a time limit on every job; no idle cards. A long pipeline is timed first on its early phases, and its long phases are asked for once that pace is known.
- **Run it with the driver,** in the background:

```
LAB_ROUTE=box bash src/.lib/the-skillset/02-als-remote-lab--job.sh <job.yaml> [minutes to wait]
```

[The driver](02-als-remote-lab--job.sh) applies the Job and polls its pod every 30 s (saying why if it is pending). It keeps the log, deletes the Job, and checks that the namespace is empty after. Its record is `runs/lab/<time>-<name>.yaml` and `.out`. The driver refuses to commit a record that holds the lab password or any credential. It commits the record by path and pushes it to GitHub. The box takes the record at its next sync; the driver never syncs it, because the box is only the hop.

**Every Job file run is in its record,** `runs/lab/<time>-<name>.yaml`: the next run of the same kind starts from the last one's record, its dataset name changed. The twin and MEI pipelines, as run on 2026-12-29 (runs/lab/20261229-*-pipeline-*.yaml):

```bash
LOG=/doug/logs/<job>.log; PY=/opt/env/bin/python
nvidia-smi --query-gpu=name,memory.total --format=csv,noheader | tee $LOG
echo "commit the build will record: $(git -C /doug/altered-states rev-parse --short HEAD)" | tee -a $LOG
$PY -u -m pipelines.digital_twin <dataset> --then mei 2>&1 | tee -a $LOG      # the conductor, then the pair MEIs
count() { find /doug/altered-states/src/pipelines/mei/artifacts/<dataset> -name "*.npy" | wc -l; }
for pass in $(seq 1 20); do                                                       # complete MEIs of the three-knob family
  before=$(count)
  if $PY -u -m pipelines.mei <dataset> --family three-knobs --every-cell 2>&1 | tee -a $LOG; then break; fi
  [ "$(count)" -le "$before" ] && { echo "no MEI made in pass $pass" | tee -a $LOG; exit 1; }
done
```

- **The family's MEIs run in passes.** One process runs out of GPU memory after about 192 cells of a twin (each side's twin compiled as a CUDA graph, the two alternating batch by batch); the entry point skips every MEI already made, so each pass in a fresh process resumes where the last stopped. On a 22 GB card a pass makes one twin's 192 cells and the rest of that pass fails at once, so a large family needs many passes: give the loop enough, and resubmit the same step if it runs out. The cause is a pipeline matter, Doug's to rule on; the passes change no code.
- **The cards differ:** V100 32 GB and 22 GB cards both serve `nvidia.com/gpu: 1`. The log's first line names the card.
- **Pending is not failure.** `0/51 nodes are available ... Insufficient nvidia.com/gpu` means the cluster is full; the pod starts when a card frees (`kube get pod <pod> -o jsonpath={.status.conditions}`).
- **Submit drivers a minute apart.** Two drivers committing at once collide on git's lock (exit 128).
- **A transient storage error** (`BlockingIOError: [Errno 11]` reading a response file) is the share under load: resubmit the same Job unchanged.
- **A Job deleted by hand leaves its driver polling** until its time limit: stop the driver too.
- **Watch a job by its log,** not by its pod: `grep -v -i warn /mnt/jr-scratch04/users/doug/logs/<job>.log | grep "^==\|cells made\|stopped\|Error"`. The first minutes of a conductor's twin phase show which twins it holds (`5/5 seeds trained`) and which it trains (`seeds [...] of 5 to train`): if it trains a twin home already has, stop it (above).

## 5. Results home, then clean up

Results come home to main, file by file against home, so nothing home holds is replaced by accident:

1. **Compare.** The same two lists as for staging (`home.sha256`, `lab.sha256`) for `src/pipelines/*/artifacts/<dataset>`. Sort the lab's files into **new** (home lacks them), **changed** and **home only**.
2. **Judge every changed file before it comes home.**
   - `build.json` must differ only by the twins the run added, its `commit` and `completed`. Any other change to an existing twin's entry stops the bring-home and goes to Doug.
   - Records the conductor rewrote for twins it held (`validation/`, `ensemble_*.json`) are compared value by value. A re-run on another card differs by float noise, about 1e-5: home keeps its own.
   - Products the run legitimately remade (the MEI step's `organized/`, `quality/` and `figures/` once more cells exist) come home.
3. **Pack at the lab,** under `/mnt/jr-scratch04/users/doug/out-<dataset>`: the new and accepted files as one tar split into 4 MB pieces, `parts.sha256`, and `MANIFEST.sha256` of every file:

```bash
cd $R/altered-states && cat > $O/list.txt && tar -cf - -T $O/list.txt | split -b 4194304 -d -a 4 - $O/part. \
  && (cd $O && sha256sum part.* > parts.sha256) && tr '\n' '\0' < $O/list.txt | xargs -0 sha256sum > $O/MANIFEST.sha256 && date > $O/DONE
```

4. **Pull piece by piece,** each `cat` from the lab checked against `parts.sha256` and retried up to 8 times; join, `tar -xf -` at the project root, and `sha256sum --quiet -c MANIFEST.sha256`: 0 differing, or nothing is recorded.
5. **Record the store:** `python -m pipelines.store check <dataset>` must show every recorded file present; then `... record <dataset>`, and compare the new `STORE.json` with git's: it only adds, or changes only what step 2 accepted.
6. **Commit by path, never with what another session staged:** `git commit -F msg -- <the dataset's paths>` commits only those paths and leaves anything else in the index as it was. Then `git fetch`, `git rev-list --left-right --count HEAD...origin/main`, `git push origin HEAD:main`.

**Clean up only the run's leftovers:** `out-<dataset>`, transfer tars, `*.parts`. The lab copy, `env.tar` and `logs/` stay, so the next run is a submit (Doug, 2026-12-29: *"I don't want it to be hard to run things on the lab servers in the future"*). Every report to Doug says what is left in his folder.

**Then out from home:** a new or changed dataset goes to the box eagerly ([Keeping the machines in step](02-03-als-remote-lab--keeping-the-machines-in-step.md#a-sync-in-order)); products go to the box when its session or a run there needs them.

## Where it stands

- **2026-12-28:**
  - The folder was made and the lock sent. The environment was built on the second try (index strategy), then given its `--no-deps` stage after the first metamer job failed without `mei`; `env.tar` sha256 `58c802dd…`.
  - 34451's code and data were staged through the box: 2.9 GB in 8,883 s, about 0.3 MB/s. **The hop is slow:** stage only what a job reads, and leave `src/reports` out of the code archive (it made the archive 1.1 GB).
  - The first pipeline job is 34451's metamers, called as 33977's were (runs/run-20261212-0017-new-correction-pipeline/command.sh: `--phase` stimuli, path, averaged, recognition, scales, figures). Doug, 2026-12-28: *"Didn't ask for metamers - twin and MEI"*, then *"make sure ... that the twins, MEI and metamers are all generated"*.
- **2026-12-29:**
  - The lab copy holds all six datasets (33977, 33328 and 34451, each `-suite2p` and `-suite2p-baselined`), every twin's seeds and their MEIs; code at `a6c891699`, parity 0 differing.
  - The six DOI twins trained, and the conductor recorded five builds; complete MEIs ran in passes. 33977-suite2p-baselined, 34451-suite2p-baselined and 33328-suite2p-baselined are home by the steps of section 5.
  - The box is behind home on the stored files made at the lab: it is brought up from home, datasets first.
- **2026-12-30:**
  - **Every lab job is home; nothing runs in the namespace.** 34451-suite2p (`ae3bad653`: 15,659 files, 0 differing) and 33328-suite2p (`ef780d2ad`: 12,825 files, 0 differing), each by the steps of section 5. For 33328-suite2p, `build.json` was home's plus the new twin's entry, its commit and date, as for 33328-suite2p-baselined: the lab's also carried corrected byte counts for five companion files, identical by sha256 at both ends.
  - A pull through the hop runs about 15 s a 4 MB piece (0.27 MB/s): 54 pieces in 17 min, 46 in 24 min.
  - The jobs' records were closed with the end of each job's own log (`2dea582b7`): their polls had stopped at 03:39.
  - Cleaned: `out-34451-suite2p`, `out-33328-suite2p`. **Left in Doug's lab folder:** the lab copy, `env.tar` (7.6 GB), `logs/`, `diag/`, `lab-pull/`, `33328-suite2p/` (his October Suite2p runs), and an empty `doi-seeds33977.tar.parts` that the SMB mount will not let `rmdir` remove.
