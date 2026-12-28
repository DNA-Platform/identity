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
| `altered-states/` | the repo's tree: `src/` at main, and only the `library/data/<dataset>` and `src/pipelines/*/artifacts/<dataset>` a job needs |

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

## 5. Results home, then clean up

- Results come back the way data went: packed on jr-compute003 under the folder, sent home on stdout, checked by sha256. They come onto a run branch here that is merged into main, as a box run's would be ([Closing a run](01-08-als-remote--closing-a-run.md)). Store files that git does not carry stay where the pipeline puts them.
- **When its use ends,** a dataset's staged tree is removed from the folder; `env.tar` stays while we are using the cluster. Every report to Doug says what is left in his folder.

## Where it stands

- **2026-12-28:**
  - The folder was made and the lock sent. The environment was built on the second try (index strategy), then given its `--no-deps` stage after the first metamer job failed without `mei`; `env.tar` sha256 `58c802dd…`.
  - 34451's code and data were staged through the box: 2.9 GB in 8,883 s, about 0.3 MB/s. **The hop is slow:** stage only what a job reads, and leave `src/reports` out of the code archive (it made the archive 1.1 GB).
  - The first pipeline job is 34451's metamers, called as 33977's were (runs/run-20261212-0017-new-correction-pipeline/command.sh: `--phase` stimuli, path, averaged, recognition, scales, figures). Doug, 2026-12-28: *"Didn't ask for metamers - twin and MEI"*, then *"make sure ... that the twins, MEI and metamers are all generated"*.
