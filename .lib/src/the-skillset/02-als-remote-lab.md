# als-remote-lab

- **author:** [Adam](../../../.claude/library/..teamsmanship/..team/adam/adam-between-the-wires/.cover.md)
- **coauthor:** [David](../../../.claude/library/..teamsmanship/..team/david/the-devops-journal/.cover.md)

---

Reach the Reimer lab at BCM: the lab's database, its compute servers and its GPU cluster, worked the way the lab works. This is the sibling of [als-remote](01-als-remote.md), which drives the box itself. The box is on the BCM network, and this skill goes *through* it, or, when this machine is on BCM's VPN, straight to the lab.

**This skill is where everything about the lab collects.** Doug, 2026-10-05: *"als-remote-lab - for the skill name, and we will use that to aggregate. I must insist that we use github to keep everything in sync, and that when doing long running work, we make branches and merge back into main so we have a record of the state of the system at the time. We prefer data in github if it fits."* And: *"we want to be doing things in the standard way for the lab, using the standard code"*, *"We are them. I am hired in the lab"*, *"I want to be as autonomous as possible without damaging anything."*

## The protocols

1. [The Reimer lab](02-01-als-remote-lab--the-reimer-lab.md) — what is reachable and how. Where our data is at the source (33977 in both processings). How the lab works by the book: personal containers from the lab's registry on the compute servers, tables filled by the lab's jobs, credentials in a `.env` beside the compose file. What our grant allows, and what has been asked of the lab.
2. [The cluster](02-02-als-remote-lab--the-cluster.md) — **how to run our pipelines on the lab's GPUs**, start to finish. Through the box as a hop only. Stage code and data into Doug's folder `/mnt/jr-scratch04/users/doug`, checked by sha256. The environment is built once as `env.tar` and unpacked by every job. One Job file per run, driven from here by [the job driver](02-als-remote-lab--job.sh) and recorded in `runs/lab/`. Results come home the same way, and the folder is cleaned after.
3. [Keeping the machines in step](02-03-als-remote-lab--keeping-the-machines-in-step.md) — **how to sync home, the box and the lab.** Home is the hub: always complete, committed and pushed; the box and the lab take from it and may lag; what either makes comes home first. What moves by git, by `send`, by the lab's pack and pull, and what never moves. The ledger is home's `STORE.json` records, every transfer checked by sha256, and every report says how far behind each machine is.

## The code we run at the lab: read it first

**What we run against the lab's database lives in [src/lab/](../../lab/README.md), on Doug's machine, in the project repo. Read its README and the code before running anything there.** Doug, 2026-12-30: *"Create a place in src for something. a folder called lab maybe? And put things you will run in there, and you can have the right file type and you can add lots of comments and reasons"*, and *"And they are on my box. Have als-remote-lab skill mention that code is there and that it is important to read it"*.

- **Why it matters:** some of that code writes to the lab's own tables, which the whole lab reads, and a DataJoint delete cascades. Jacob, 2026-12-30: *"Deletes are cascading so make sure to restrict them carefully"*. The reasons for every guard are in the code's comments; the README holds the rules, who said what, and what each run found.
- **Nothing goes forward on the lab's tables without the lab's say.** Doug, 2026-12-30: *"We don't go forward until Ming, Erin and Jake say so"*. Then Doug's go, one scan at a time.
- **A new program goes there too,** with the right file type, its reasons in its comments, and a line in the README. It runs through this skill's tools, so it is recorded in `runs/lab/`.

## The routes

```
through the box:  this machine ──Tailscale SSH──► the box (lipshutzlab-01, on BCM's network) ──► jr-database, jr-compute001/003/005, the GPU cluster
direct:           this machine, on BCM's VPN ─────────────────────────────────────────────────► the same
```

- **We go through the box.** Doug, 2026-12-28: *"We connect to the labs servers through the box"*. Every call sets `LAB_ROUTE=box`, and the box is a **network hop only**: it forwards SSH and the cluster's API and holds nothing. No compute, no files and no git on it, since another session may be using it. The VPN route below is kept but not used.
- **Two routes, one per call.** `LAB_ROUTE=box` or `direct` chooses. Unset, the tool goes direct when a compute server's sshd greets this machine itself (it is on BCM's network, by the VPN and Doug's BCM account), and through the box otherwise; each command that reaches the lab says which on stderr. So when the box is down, the VPN is the way in. The direct route was built on 2026-12-06, before the VPN was up on this machine: it is untested until it is. The routes, their state and what each needs are in [The route in](02-01-als-remote-lab--the-reimer-lab.md#the-route-in-the-box-or-bcms-vpn); where the lab work resumes is [Sprint 18](../../../library/.lib/projection/18-sprint-18--into-the-reimer-lab.md#where-things-stand).
- **Every login is by this machine's key**, `~/.ssh/reimer_ed25519`, checked against the host keys this machine already holds; on the direct route only those are trusted, so a missing one fails closed rather than being learned. Through the box it jumps (`ssh -J`): the box forwards the connection and holds nothing, because its account is shared and a key stored there would let anyone on it into doug's lab account. Directly it goes straight to the server. The public half is in doug's `authorized_keys` on each compute server.
- **The lab password** is `REIMER_PASSWORD` in `.env` at the project root here, and nowhere else (the [Root](01-06-als-remote--root.md) rule). It reaches the lab only as the first line of a process's stdin: never on a command line, never in an environment that `docker inspect` would show the whole docker group, never in a file. Every record is checked for it before it is committed.
- **The database here, when wanted:** `tunnel up` makes the lab database `127.0.0.1:13306` on this machine: forwarded through the box, or on the direct route through the compute server that greeted this machine, by key, so the address means the same on either route.
- **The GPU cluster:** its config is a client key, kept like the SSH key at `~/.kube/jr-k8s.yaml` on this machine only. `kube` runs kubectl here, in the namespace `doug`: through the box it forwards the API server first; directly it uses the config's own address, which the certificate the config pins names ([The GPU cluster](02-01-als-remote-lab--the-reimer-lab.md#the-gpu-cluster)).

## Doing things by the book

- **Lab compute is ours to use, with his permission once a session.** Doug, 2026-12-28, replacing the rule that every run waited for his yes: *"Change the every run waits for my yes. I was given permission by the lab to run things. You can run as long as its understood that we are using the compute. Update the policy to a new session where we run needs my permission"*. So: a new session asks him once before its first `run`, `probe`, `container` or `kube`; once he has said yes in a session, its runs go without asking again, each named in the room as it starts (what, where, how big), because it is understood we are using the lab's compute. And, the same day: *"But also as part of the policy, to be careful with the shared compute. Work through my folder. Document in /als-remote-lab"*: the cluster and servers are shared, so a job asks for what it needs and no more (one GPU unless the work is shown to need more, memory and CPU capped), does not hold a card idle, is stopped and cleaned up when its use ends, and gives way to the lab's own work; every byte we stage, build or write goes through his folder, `/mnt/jr-scratch04/users/doug` on the shared storage (a cluster pod mounts it; his home on jr-compute003 is that server's own disk). Unchanged, Doug, 2026-12-10: *"make sure not to change anything permenant right? Scoped to me"*. The lab's tables are only read, every file is written under his own folder and removed when its use ends (say what is left there), no password or key goes on the cluster (*"I would stream to my folder and get from there"*), and no one else's container, home or job is touched.
- **The lab's code, in the lab's image.** A container runs from `ml-gpu-pipeline:cleaned` (the image Erin's notebook uses, with the lab's `pipeline`, `stimulus` and `datajoint 0.12.9`) unless `LAB_IMAGE` names another. Its CPU and memory are capped (`LAB_CPUS`, default 4; `LAB_MEMORY`, default 16g) until the lab says what limits it uses. The lab's storage is mounted **read-only**. A container launched by hand goes on **jr-compute003**, which the lab keeps off Kubernetes for large-memory work (Cameron, 2026-10-05). Work on the cluster goes through `kube`.
- **Read the lab's tables; write only ours.** `pipeline_*` is the lab's: our grant reads it, and a populate there is the lab's to run or to grant. Our own tables go in `doug_*`. The one exception so far: for Erin's repopulate of `meso.Activity`, Ming granted (2026-12-30) DELETE on eight tables and INSERT on `pipeline_meso` and `pipeline_fuse`; how it is done, and that it waits for Ming, Erin and Jacob, is in [src/lab/](../../lab/README.md).
- **Never touch another person's container,** home or job. On a shared server we look at what is running and do not stop it.

## Records — everything in GitHub

A probe or a container run is **recorded**: the command or file and everything it printed land in `runs/lab/<time>-<name>.*` and are committed and pushed. On either route GitHub's main gets the record and the box takes it at its next sync: no git is run on the box for a lab record, because the box is only the hop and its checkout is another session's (Doug, 2026-12-28: *"The box is another sessions"*). A record containing the lab password is refused. Long-running lab work will run on a branch and be merged back into `main`, the box's run protocol carried to the lab ([The run](01-03-als-remote--the-run.md)). That needs the compute servers to reach GitHub, so it is built when the first long job needs it.

## Commands

```
L=src/.lib/the-skillset/02-als-remote-lab--lab.sh
bash $L check                              # key logins to every compute server; the database; the GPU cluster
bash $L run <host> '<command>'             # on jr-compute 001, 003 or 005, not recorded
bash $L probe <name> <host> '<command>'    # the same, recorded in runs/lab/ and committed
bash $L container <name> <host> <file.py>  # a Python file in the lab's image; PASSWORD is set from stdin
bash $L tunnel up|down|status              # the lab database on 127.0.0.1:13306 here; down closes every forward
bash $L kube <kubectl arguments>           # kubectl on the GPU cluster, namespace doug
LAB_ROUTE=box|direct bash $L ...           # the route; unset, direct when the lab answers from here

J=src/.lib/the-skillset/02-als-remote-lab--job.sh
LAB_ROUTE=box bash $J <job.yaml> [minutes] # a Job on the cluster: apply, wait, log, delete, record in runs/lab/ (The cluster)
```

Inside a `container` file, `PASSWORD` already holds the lab password. The file sets
`dj.config["database.password"] = PASSWORD` and never prints it.

**Adding a protocol.** As in [als-remote](01-als-remote.md): a sub-chapter `02-NN-als-remote-lab--<name>.md`, listed here and on [The Skillset](.cover.md) cover, the tool gains what it needs, and the skill is recompiled.
