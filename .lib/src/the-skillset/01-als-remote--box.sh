#!/usr/bin/env bash
# als-remote — drive the lab box (lipshutzlab-01) from this machine over Tailscale SSH.
# Resource for: 01-als-remote.md. Its partner, 01-als-remote--run.sh, is the run itself, on the box.
# Packing jobs onto the GPU is PIPELINE code (src/pipelines/digital_twin/gpu.py), never this tool's.
#
# Usage, from the altered-states repo root (T=src/.lib/the-skillset/01-als-remote--box.sh):
#   bash $T check                        is the box reachable, and if not, why
#   bash $T run  '<command>'             run in the box's main clone
#   bash $T sudo '<command>'             the same, as root
#   bash $T pull [--discard]             the box's main := GitHub's main (= HEAD here, once pushed)
#   bash $T launch <name> '<command>'    the run protocol: pull, branch, run detached, commit, push
#   bash $T status [<branch>]            the runs on the box, or one run's state and log
#   bash $T watch <branch> [minutes]     poll a run until it has pushed, every minute by default (background)
#   bash $T resume <branch>              start again, in its own worktree, a run that stopped without finishing (the
#                                        box rebooted, the process was killed): its log kept as log-<n>.txt
#   bash $T harvest <branch>             pull a finished run's branch here, into main (rebased if main moved)
#   bash $T close <branch>               bring a finished run home: harvest, push, the files GitHub could
#                                        not take to both mains, the box's main pulled - rerun until CLOSED
#   bash $T sync                         work done here: main pushed, the box's main pulled onto it
#   bash $T probe <branch> <name> '<cmd>'  test code in a run's worktree, recorded on its branch
#   bash $T ignored                      the ignored paths that travel by `send`
#   bash $T send <path>...               copy ignored files to the box, verified by sha256
#   bash $T send-list <file>             send every path in <file>, one at a time
#   bash $T receive <box-path> <path>    copy a file or folder back from the box, verified
#   bash $T python [cpu|cuda]            the box's Python, inside the folder
#
# Environment (only `sudo` needs anything set):
#   ALS_REMOTE_HOST      user@host                     default lipshutzlab-01@lipshutzlab-01
#   ALS_REMOTE_ROOT      folder under the box's home   default doug/altered-states
#   ALS_REMOTE_PASSWORD  NOT an environment variable: it lives in .env at the project root (see password())
#
# Never travels: .claude/, CLAUDE.md and every .lib/ (identity has them), .venv/ (rebuilt on the box),
# .vscode/, bytecode. Local records of what was sent live in .git/als-remote/, never tracked.

set -euo pipefail

HOST=${ALS_REMOTE_HOST:-lipshutzlab-01@lipshutzlab-01}
ROOT=${ALS_REMOTE_ROOT:-doug/altered-states}
MAIN=$ROOT/main
REPO=$(git rev-parse --show-toplevel)
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
RECORD=$REPO/.git/als-remote
TAILSCALE="/c/Program Files/Tailscale/tailscale.exe"
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=20 -o ServerAliveInterval=30 -o StrictHostKeyChecking=accept-new)

box() { "${SSH[@]}" "$HOST" "$@"; }

# The box's account is shared by the lab, so nothing of ours may land in its home: uv, its Python,
# every cache and every config live under $ROOT/.tools, and PATH changes only inside our commands.
# Doug, 2026-09-26: "We need this to be local to the folder. We need to not disrupt other users."
BOX_ENV='A=$HOME/'"$ROOT"'
export UV_INSTALL_DIR=$A/.tools/bin UV_NO_MODIFY_PATH=1 UV_PYTHON_INSTALL_DIR=$A/.tools/python
export UV_PYTHON_BIN_DIR=$A/.tools/bin UV_CACHE_DIR=$A/.tools/cache/uv UV_TOOL_DIR=$A/.tools/uv-tools
export PIP_CACHE_DIR=$A/.tools/cache/pip XDG_CACHE_HOME=$A/.tools/cache XDG_CONFIG_HOME=$A/.tools/config
export XDG_DATA_HOME=$A/.tools/data XDG_STATE_HOME=$A/.tools/state
export MPLCONFIGDIR=$A/.tools/config/matplotlib TORCH_HOME=$A/.tools/cache/torch
export PYTHONPYCACHEPREFIX=$A/.tools/cache/pycache
export PATH=$A/.tools/bin:$PATH'

# A script over stdin, so no command ever needs a second layer of quoting.
box_script() { printf '%s\n%s\n' "$BOX_ENV" "$1" | box "cd $MAIN && bash -s"; }

check() {
    [ -x "$TAILSCALE" ] || { echo "Tailscale is not installed on this machine."; return 1; }
    "$TAILSCALE" ping -c 1 "${HOST#*@}" 2>&1 | head -1 || true
    local out
    if out=$(box 'hostname; uptime -p' 2>&1); then
        echo "ssh ok: $(echo "$out" | tr '\n' ' ')"
    else
        echo "ssh failed: $out"
        case $out in
            *"connect to host"*"Permission denied"*|*forbidden*)
                echo "Windows refused the socket before it left this machine: ProtonVPN's kill switch blocks the"
                echo "tailnet. Disconnect Proton, or exclude 100.64.0.0/10 in its split tunnelling." ;;
            *"Could not resolve"*)
                echo "The name does not resolve: Tailscale is down here, or MagicDNS is off." ;;
        esac
        return 1
    fi
}

# The one secret, in one place: `.env` at the project root on THIS machine. Gitignored, refused by
# `send`, outside .claude - so neither git, nor the bridge, nor identity ever carries it.
password() {
    local p=""
    [ -f "$REPO/.env" ] && p=$(sed -n 's/^ALS_REMOTE_PASSWORD=//p' "$REPO/.env" | tail -1 | tr -d '\r\n')
    [ -n "$p" ] || { echo "no ALS_REMOTE_PASSWORD in $REPO/.env - the Root protocol says how" >&2; return 1; }
    printf '%s' "$p"
}

# Any other secret in .env, by its key - the Reimer lab's REIMER_PASSWORD. The same three walls as
# the sudo password: read here, sent as the first line of stdin, never on a command line, never in
# an exported environment the shared account could list, never on the box's disk.
secret() {
    local key=$1 v=""
    [ -f "$REPO/.env" ] && v=$(sed -n "s/^$key=//p" "$REPO/.env" | tail -1 | tr -d '\r\n')
    [ -n "$v" ] || { echo "no $key in $REPO/.env - it goes there and nowhere else" >&2; return 1; }
    printf '%s' "$v"
}

# -k ignores any cached sudo ticket, so sudo ALWAYS reads the password line first; the rest of
# stdin is the script. Without -k a cached ticket would leave the password to be run as a command.
sudo_script() {
    local p
    p=$(password) || return 1
    printf '%s\n%s\n' "$p" "$1" | box "cd $MAIN && sudo -k -S -p '' bash -s"
}

# Uncommitted work HERE: everything git reports except the lab tool's records still being written - untracked files
# under runs/lab/, which 02-als-remote-lab--lab.sh commits itself when its command ends. They never enter a run, and a
# lab job of many hours (33328's Suite2P fields, 2026-10-29) would otherwise hold every launch and close.
local_changes() { git status --porcelain | grep -v '^?? runs/lab/' || true; }

# Step 1 of the protocol is here: a run starts only from committed, pushed work.
require_pushed() {
    cd "$REPO"
    [ "$(git rev-parse --abbrev-ref HEAD)" = main ] || { echo "not on main here"; return 1; }
    git fetch -q origin main
    [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] \
        || { echo "HEAD here is not GitHub's main: commit everything and push first (/push)."; return 1; }
    [ "${1:-}" != clean ] || [ -z "$(local_changes)" ] \
        || { echo "uncommitted work here: commit everything and push first (/push)."; git status --short | head; return 1; }
}

# Step 2: the box's main fast-forwards to GitHub's main with its deploy key. Uncommitted state on the
# box is discarded only when it is exactly the tree being pulled (so nothing is lost), or on --discard.
box_pull() {
    local head name email out
    require_pushed || return 1
    head=$(git rev-parse HEAD); name=$(git config user.name); email=$(git config user.email)
    out=$(box_script "set -e
git config user.name '$name'; git config user.email '$email'
git fetch -q origin
git checkout -q main
if [ -n \"\$(git status --porcelain)\" ]; then
    cp .git/index .git/index-als; GIT_INDEX_FILE=.git/index-als git add -A
    w=\$(GIT_INDEX_FILE=.git/index-als git write-tree); rm -f .git/index-als
    if [ \$w = \$(git rev-parse origin/main^{tree}) ] || [ '${1:-}' = --discard ]; then
        git reset -q --hard; git clean -fdq
    else
        echo 'The box has uncommitted changes that are not in GitHub main. Refusing; look with'
        echo \"run 'git status', and pull --discard to drop them.\"; git status --short | head; exit 3
    fi
fi
git merge -q --ff-only origin/main
echo \"\$(git rev-parse HEAD) \$(git status --porcelain | wc -l)\"") || { echo "$out"; return 1; }
    local box_head=${out%% *} dirty=${out##* }
    if [ "$box_head" = "$head" ] && [ "$dirty" = 0 ]; then
        echo "PULLED: the box's main is $head, clean, the same as here and on GitHub"
    else
        echo "PULL MISMATCH: box at $box_head with $dirty uncommitted paths; here at $head"; return 1
    fi
}

# Steps 3-4: a branch named for tracking, as a worktree beside main; the scans linked in from main
# (they are immutable input, never copied per run); the run started detached, surviving disconnect.
launch() {
    local name=${1:-} cmd=${2:-} branch
    [ -n "$name" ] && [ -n "$cmd" ] || { echo "usage: launch <name> '<command>'"; return 2; }
    [[ $name =~ ^[A-Za-z0-9-]+$ ]] || { echo "a run name is letters, digits and hyphens"; return 2; }
    require_pushed clean || return 1
    box_pull || return 1
    branch=run-$(date +%Y%m%d-%H%M)-$name
    scp -q -o BatchMode=yes "$HERE/01-als-remote--run.sh" "$HOST:$ROOT/.tools/run.sh"
    box_script "set -e
cat > \$A/.tools/env.sh <<'ALS_ENV_END'
$BOX_ENV
ALS_ENV_END
git worktree add -q ../$branch -b $branch
exclude=\$(git rev-parse --git-common-dir)/info/exclude
# Only the top of each ignored subtree is linked. Since 2026-10-12 library/data un-ignores its directories (its covers
# are tracked), so git lists every directory AND every file under it, and a file inside a linked folder is the same file.
git ls-files -z --others --ignored --exclude-standard --directory library/data | tr '\0' '\n' |
    awk '{ if (top != \"\" && index(\$0, top) == 1) next; print; if (\$0 ~ /\\/\$/) top = \$0 }' |
    while IFS= read -r p; do
    p=\${p%/}
    ln -sfn \$A/main/\$p ../$branch/\$p
    grep -qxF \"/\$p\" \$exclude || echo \"/\$p\" >> \$exclude
done
# The stored products: every file the run's STORE.json manifests list, copied from main by the store's own adopt (run
# from the worktree, main its source, each file checked by sha256), so a run finds the twins, MEIs and metamers main
# holds and remakes only what its command changes. A copy, never a link: what a run remakes must not touch main's
# copy before the run is closed. Without it every run retrained every twin it could not find (2026-10-13).
(cd ../$branch/src && \$A/main/.venv/bin/python -m pipelines.store adopt \$A/main)
mkdir -p ../$branch/runs/$branch
cat > ../$branch/runs/$branch/command.sh <<'ALS_COMMAND_END'
$cmd
ALS_COMMAND_END
cd ../$branch
setsid nohup bash ../.tools/run.sh $branch > ../$branch.out 2>&1 < /dev/null &
echo \"launched $branch in ~/$ROOT/$branch\""
}

# Where the runs stand: running or finished, exit code, and - so none is lost track of - whether it
# is HOME: harvested into main here (its runs/<branch>/ record is in main), and every file GitHub
# could not take here at its recorded size. Then whether the box's main is main here.
status() {
    local branch=${1:-} b state rest home list missing box_head
    if [ -z "$branch" ]; then
        cd "$REPO"
        box_script 'for d in ../run-*/; do [ -d "$d" ] || continue; b=$(basename "$d")
    state=finished; pgrep -f "run.sh $b" >/dev/null && state=running
    printf "%s %s %s\n" "$b" "$state" "$(grep -h "^exit:" "$d/runs/$b/meta.txt" 2>/dev/null | tr -s " ")"
done
echo "main $(git rev-parse HEAD)"' | while read -r b state rest; do
            if [ "$b" = main ]; then
                box_head=$state
                [ "$box_head" = "$(git rev-parse HEAD)" ] && echo "the box's main is main here" \
                    || echo "the box's main is $(git rev-parse --short "$box_head" 2>/dev/null || echo "${box_head:0:8}"), main here $(git rev-parse --short HEAD) - close the last run, or pull"
                continue
            fi
            home="NOT HARVESTED - close it"
            if MSYS_NO_PATHCONV=1 git cat-file -e "HEAD:runs/$b/meta.txt" 2>/dev/null; then
                home=home; missing=0
                list=$(MSYS_NO_PATHCONV=1 git show "HEAD:runs/$b/not-committed.tsv" 2>/dev/null || true)
                while IFS=$'\t' read -r _ size path; do
                    [ -n "$path" ] || continue
                    [ "$(stat -c %s -- "$REPO/$path" 2>/dev/null)" = "$size" ] || missing=$((missing + 1))
                done <<< "$list"
                [ "$missing" = 0 ] || home="harvested; $missing file(s) not received - close it"
            fi
            [ "$state" = running ] && home="running"
            printf "%-44s %-9s %-9s %s\n" "$b" "$state" "$rest" "$home"
        done
        return
    fi
    box_script "cd ../$branch && cat runs/$branch/meta.txt; git status -sb | head -1
pgrep -f 'run.sh $branch' >/dev/null && echo 'state:   running' || echo 'state:   finished'
echo '--- log'; tail -15 runs/$branch/log.txt 2>/dev/null; echo '--- driver'; tail -3 ../$branch.out
nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv,noheader 2>/dev/null || true"
}

# Polling: one line every <minutes> until the run's driver says it pushed (or failed to). Run it in
# the background; it ends by itself, and its last line is the verdict.
watch() {
    local branch=${1:-} every=${2:-1} line    # every minute by default (Doug, 2026-12-16)
    [ -n "$branch" ] || { echo "usage: watch <branch> [minutes]"; return 2; }
    while :; do
        line=$(box_script "cd ../$branch 2>/dev/null || { echo 'no such run'; exit 0; }
state=finished; pgrep -f 'run.sh $branch' >/dev/null && state=running
gpu=\$(nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv,noheader 2>/dev/null | head -1)
jobs=\$(for f in runs/$branch/*/[0-9][0-9].log; do [ -f \"\$f\" ] && tail -1 \"\$f\" | tr -s ' ' | cut -c1-48; done | tr '\n' '|')
last=\$(tail -1 runs/$branch/log.txt 2>/dev/null | tr -s ' ' | cut -c1-80)
echo \"\$state | \$(grep -h '^exit:' runs/$branch/meta.txt 2>/dev/null) | gpu \$gpu | \$(tail -1 ../$branch.out 2>/dev/null) | \$last | \$jobs\"") || line="unreachable"
        echo "$(date +%H:%M) $line"
        case $line in finished*|"no such run"*) return 0 ;; esac
        sleep $((every * 60))
    done
}

# A RUN STARTED AGAIN WHERE IT STOPPED (2026-12-05). Doug: *"We need to be able to ping for status updates and need to
# recover from a session or machine crash easily"*. A run that died without finishing - the box rebooted, the process
# was killed - leaves its worktree as it was: the command runs again there, in the same branch, so a pipeline that
# skips what is made (the twins' seeds, the MEIs, the metamer pipeline's blocks) goes on from where it stopped. The
# earlier log and meta are kept beside the new ones, numbered; the run's command is its own, unchanged.
resume() {
    local branch=${1:-}
    [ -n "$branch" ] || { echo "usage: resume <branch>"; return 2; }
    box_script "cd ../$branch 2>/dev/null || { echo 'no such run: $branch'; exit 1; }
pgrep -f 'run.sh $branch' >/dev/null && { echo '$branch is still running'; exit 1; }
grep -q '^exit:' runs/$branch/meta.txt 2>/dev/null && { echo \"$branch finished (\$(grep '^exit:' runs/$branch/meta.txt)) - close it, or launch again\"; exit 1; }
n=1; while [ -e runs/$branch/log-\$n.txt ]; do n=\$((n + 1)); done
[ -e runs/$branch/log.txt ] && mv runs/$branch/log.txt runs/$branch/log-\$n.txt
[ -e runs/$branch/meta.txt ] && mv runs/$branch/meta.txt runs/$branch/meta-\$n.txt
[ -e ../$branch.out ] && mv ../$branch.out ../$branch.out-\$n
setsid nohup bash ../.tools/run.sh $branch > ../$branch.out 2>&1 < /dev/null &
echo \"resumed $branch in ~/$ROOT/$branch; its earlier log is runs/$branch/log-\$n.txt\""
}

# A probe: test code run in a run's worktree and RECORDED there - the script and what it printed, in
# runs/<branch>/probes/ - committed with the run, or on its own commit once the run has finished.
# Doug, 2026-09-26: "You can have probes you run as test code, but remember to record them in the
# branch there as something we commit. Probably good records from the perspective of reproducibility."
probe() {
    local branch=${1:-} name=${2:-} cmd=${3:-} stamp value="" runner
    [ -n "$branch" ] && [ -n "$name" ] && [ -n "$cmd" ] || { echo "usage: [ALS_SECRET=<key>] probe <branch> <name> '<command>'"; return 2; }
    [[ $name =~ ^[A-Za-z0-9-]+$ ]] || { echo "a probe name is letters, digits and hyphens"; return 2; }
    stamp=$(date +%Y%m%d-%H%M%S)
    # WITH A SECRET: its value is the first line on stdin, read into an unexported shell variable
    # before the script, and handed to the probe on ITS stdin - so the probe reads it with
    # `IFS= read -r <name>` and the recorded .sh holds only that line, never the value.
    if [ -n "${ALS_SECRET:-}" ]; then
        value=$(secret "$ALS_SECRET") || return 1
        runner="printf '%s\n' \"\$ALS_SECRET_VALUE\" | bash"
    else
        runner="bash"
    fi
    { [ -n "$value" ] && printf '%s\n' "$value"; printf '%s\n%s\n' "$BOX_ENV" "set -e
cd ../$branch
export VIRTUAL_ENV=\$A/main/.venv PATH=\$A/main/.venv/bin:\$PATH ALS_ROOT=\$A ALS_RUN=$branch
P=runs/$branch/probes; mkdir -p \$P
cat > \$P/$stamp-$name.sh <<'ALS_PROBE_END'
$cmd
ALS_PROBE_END
$runner \$P/$stamp-$name.sh 2>&1 | tee \$P/$stamp-$name.out
# A RECORD NEVER HOLDS THE SECRET (David's review, 2026-12-11; the lab tool's own rule, lab.sh line 118): checked in
# the shell that holds it, the pattern given through a pipe and never on a command line; a record holding it is
# removed before anything can commit it
if [ -n \"\${ALS_SECRET_VALUE:-}\" ] && grep -qF -f <(printf '%s\n' \"\$ALS_SECRET_VALUE\") \$P/$stamp-$name.sh \$P/$stamp-$name.out; then
    rm -f \$P/$stamp-$name.sh \$P/$stamp-$name.out
    echo 'the record held the secret: removed, nothing recorded'
    exit 1
fi"; } \
        | if [ -n "$value" ]; then
              # the script runs IN the shell that read the secret (eval), because `bash -s` would be
              # a child that an unexported variable never reaches - and exporting it would put it in
              # an environment the shared account can list
              box "cd $MAIN && IFS= read -r ALS_SECRET_VALUE && eval \"\$(cat)\""
          else
              box "cd $MAIN && bash -s"
          fi
    box_script "cd ../$branch
P=runs/$branch/probes
if pgrep -f 'run.sh $branch' >/dev/null; then
    echo '(recorded in runs/$branch/probes/: committed with the run when it finishes)'
else
    git add -- \$P && git commit -q -m 'probe $name on $branch' && git push -q origin $branch \
        && echo '(recorded: committed and pushed on $branch)'
fi"
}

# Step 5: the run comes home through GitHub, into main here. MAIN HERE IS THE OBJECT OF RECORD, and
# it keeps moving while a run is long - so when it has moved past the run's base, the run's commits
# are REBASED onto it, never merged in sideways. Doug, 2026-09-26: "We want the object of record to be
# here while things are long-running. You probably rebase the branch." The branch on GitHub keeps
# the commits exactly as they ran, and meta.txt still names the base they ran from.
harvest() {
    local branch=${1:-} base rebased
    [ -n "$branch" ] || { echo "usage: harvest <branch>"; return 2; }
    cd "$REPO"
    [ "$(git rev-parse --abbrev-ref HEAD)" = main ] && [ -z "$(local_changes)" ] \
        || { echo "harvest needs a clean main here"; return 1; }
    git fetch -q origin "$branch"
    # MSYS would rewrite "origin/x:runs/..." as a Windows path list; git must see it verbatim.
    MSYS_NO_PATHCONV=1 git show "origin/$branch:runs/$branch/meta.txt"
    MSYS_NO_PATHCONV=1 git show "origin/$branch:runs/$branch/not-committed.tsv" 2>/dev/null \
        | sed 's/^/stayed on the box (receive it): /' || true
    if git merge -q --ff-only "origin/$branch" 2>/dev/null; then
        echo "HARVESTED: main is now $(git rev-parse --short HEAD), the run's commit"; return 0
    fi
    base=$(git merge-base main "origin/$branch")
    git checkout -q --detach "origin/$branch"
    if git rebase -q --onto main "$base"; then
        rebased=$(git rev-parse HEAD)
        git checkout -q main && git merge -q --ff-only "$rebased"
        echo "HARVESTED, REBASED: the run's $(git rev-list --count "$base..origin/$branch") commit(s) now sit on main at $(git rev-parse --short HEAD)"
    else
        git rebase --abort; git checkout -q main
        echo "the run's commits conflict with main here - nothing changed; resolve by hand"; return 1
    fi
}

# One file GitHub could not take, brought to BOTH mains at its path, as the bytes the run recorded:
# here over SSH (receive, then checked against the run's own sha256), and on the box copied from the
# run's worktree into its main. Each is kept out of git by the clone's local info/exclude, so neither
# main is dirty, and the run's tracked not-committed.tsv is what proves the bytes.
bring() {
    local branch=$1 sha=$2 path=$3 tmp
    if [ -f "$REPO/$path" ] && [ "$(sha256sum < "$REPO/$path" | cut -d' ' -f1)" = "$sha" ]; then
        echo "   here already: $path"
    else
        tmp=$(mktemp -d)
        receive "$branch/$path" "$tmp" > /dev/null || { rm -rf "$tmp"; return 1; }
        [ "$(sha256sum < "$tmp/$branch/$path" | cut -d' ' -f1)" = "$sha" ] \
            || { echo "HASH MISMATCH: $path is not the bytes the run recorded"; rm -rf "$tmp"; return 1; }
        mkdir -p "$(dirname "$REPO/$path")"
        mv "$tmp/$branch/$path" "$REPO/$path"; rm -rf "$tmp"
        echo "   received here: $path"
    fi
    grep -qxF "/$path" "$REPO/.git/info/exclude" 2>/dev/null || echo "/$path" >> "$REPO/.git/info/exclude"
    box_script "set -e
f='$path'; want=$sha
if [ ! -f \"\$f\" ] || [ \"\$(sha256sum < \"\$f\" | cut -d' ' -f1)\" != \$want ]; then
    mkdir -p \"\$(dirname \"\$f\")\"; cp -- ../$branch/\"\$f\" \"\$f\"
fi
[ \"\$(sha256sum < \"\$f\" | cut -d' ' -f1)\" = \$want ] || { echo \"HASH MISMATCH on the box's main: \$f\"; exit 1; }
ex=\$(git rev-parse --git-common-dir)/info/exclude
grep -qxF \"/\$f\" \$ex || echo \"/\$f\" >> \$ex
echo \"   on the box's main: \$f\""
}

# Closing a run: nothing it made is left behind, and both machines are on one main. Every step is
# idempotent and checked before the next, so `close` can be rerun until it says CLOSED. Doug,
# 2026-09-28: "you are going to make sure to move the remote back to main, merge from the branch to
# main over here, pull things over the wire if it doesn't fit into Github? Make sure not to lose track."
close() {
    local branch=${1:-} list sha size path
    [ -n "$branch" ] || { echo "usage: close <branch>"; return 2; }
    cd "$REPO"
    # 1. finished and on GitHub
    git fetch -q origin "$branch" 2>/dev/null \
        || { echo "$branch is not on GitHub - still running, or its push failed (status $branch)"; return 1; }
    MSYS_NO_PATHCONV=1 git show "origin/$branch:runs/$branch/meta.txt" | grep -q '^exit:' \
        || { echo "$branch has recorded no exit - still running (status $branch)"; return 1; }
    # 2. harvested into main here
    if MSYS_NO_PATHCONV=1 git cat-file -e "HEAD:runs/$branch/meta.txt" 2>/dev/null; then
        echo "1. harvested: runs/$branch/ is in main here"
    else
        harvest "$branch" || return 1
        echo "1. harvested"
    fi
    # 3. main here is GitHub's main
    git fetch -q origin main
    if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
        [ -z "$(local_changes)" ] || { echo "uncommitted work here - commit it, then close again"; return 1; }
        git push -q origin main || { echo "push failed - close again"; return 1; }
    fi
    echo "2. main here is GitHub's main: $(git rev-parse --short HEAD)"
    # 4. what GitHub could not take: over the wire, to both mains
    list=$(MSYS_NO_PATHCONV=1 git show "HEAD:runs/$branch/not-committed.tsv" 2>/dev/null || true)
    if [ -z "$list" ]; then
        echo "3. nothing stayed on the box: every file came through GitHub"
    else
        echo "3. the files GitHub could not take:"
        while IFS=$'\t' read -r sha size path; do
            [ -n "$path" ] || continue
            bring "$branch" "$sha" "$path" || return 1
        done <<< "$list"
    fi
    # 5. the box's main back in step with main here
    box_pull || return 1
    # 6. the store (src/pipelines/store.py): the run's manifests came home with its branch, its stored files did not -
    # they are adopted from its worktree into the box's main, then replenished here, every file checked by sha256
    if [ -f "$REPO/src/pipelines/store.py" ]; then
        box_script "cd src && ../.venv/bin/python -m pipelines.store adopt ../../$branch" || return 1
        local py="$REPO/.venv/Scripts/python.exe"; [ -x "$py" ] || py="$REPO/.venv/bin/python"
        (cd "$REPO/src" && "$py" -m pipelines.store replenish) || return 1
        echo "4. the store: the run's stored files on both mains, each matching its manifest"
    fi
    echo "CLOSED: $branch is home, and both machines are on $(git rev-parse --short HEAD)"
}

# Work done here, not in a run: main here onto GitHub, and the box's main onto it - so the two machines
# are on one commit whenever work stops, not only at the next launch. Doug, 2026-09-28: "You should
# probably be able to run it here. Remember to have parity. /als-remote should have protocols on getting
# everything onto main and merging and file transfer if needed."
sync() {
    cd "$REPO"
    [ "$(git rev-parse --abbrev-ref HEAD)" = main ] || { echo "not on main here"; return 1; }
    [ -z "$(local_changes)" ] \
        || { echo "uncommitted work here - commit it, then sync"; git status --short | head; return 1; }
    git fetch -q origin main
    git merge-base --is-ancestor origin/main HEAD \
        || { echo "GitHub's main has commits main here lacks - close the run they came from, or pull them"; return 1; }
    [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || git push -q origin main \
        || { echo "push failed - sync again"; return 1; }
    echo "main here is GitHub's main: $(git rev-parse --short HEAD)"
    box_pull
}

# Ignored paths that travel: data, caches, logs. Not identity, not the venv, not bytecode.
# Git names a folder and sometimes files inside it too; the folder covers them, so they are dropped.
ignored() {
    cd "$REPO"
    git ls-files -z --others --ignored --exclude-standard --directory | tr '\0' '\n' \
        | grep -v -E '^(\.claude/|CLAUDE\.md$|\.venv/|\.vscode/|\.env)|(^|/)(__pycache__|\.pytest_cache|\.ipynb_checkpoints|\.lib)/|\.egg-info/' \
        | LC_ALL=C sort | awk 'last == "" || index($0, last) != 1 { print; last = ($0 ~ /\/$/) ? $0 : "" }' \
        || true
}

# One path (file or folder, relative to the repo root): hash here, stream it, verify there, record it.
# A path whose manifest already verifies on the box is skipped, so a stopped run resumes where it was.
send_one() {
    local p=${1%/} name man start files bytes
    cd "$REPO"
    [ -e "$p" ] || { echo "missing here: $p"; return 1; }
    case $p in .claude|.claude/*|CLAUDE.md|*/.lib|*/.lib/*|.lib|.lib/*|.venv|.venv/*|.env|.env*)
        echo "refusing $p: identity, the venv and .env never travel"; return 1 ;; esac
    name=$(printf '%s' "$p" | tr -c 'A-Za-z0-9._-' '_')
    man=$RECORD/manifests/$name.sha256
    mkdir -p "$RECORD/manifests"
    find "$p" -type f -print0 | sort -z | xargs -0 -r sha256sum > "$man.new" || return 1
    files=$(wc -l < "$man.new")
    bytes=$(find "$p" -type f -printf '%s\n' | awk '{s+=$1} END {print s+0}')
    if [ -f "$man" ] && cmp -s "$man" "$man.new" \
        && box "cd $MAIN && sha256sum -c --quiet --status -" < "$man.new" 2>/dev/null; then
        rm -f "$man.new"; echo "verified already: $p"; return 0
    fi
    start=$(date +%s)
    tar -cf - "$p" | gzip -1 | box "mkdir -p $MAIN && cd $MAIN && gzip -dc | tar -xf -" || return 1
    box "cd $MAIN && sha256sum -c --quiet -" < "$man.new" || { echo "VERIFY FAILED: $p"; return 1; }
    mv "$man.new" "$man"
    local secs=$(( $(date +%s) - start ))
    printf '%s\t%s\t%s files\t%s bytes\t%s s\n' "$(date -Is)" "$p" "$files" "$bytes" "$secs" >> "$RECORD/sent.tsv"
    echo "sent and verified: $p ($files files, $(( bytes / 1048576 )) MB, ${secs}s)"
}

send_list() {
    local list=$1 p ok=0 failed=0
    while IFS= read -r p || [ -n "$p" ]; do
        [ -n "$p" ] || continue
        if send_one "$p"; then ok=$((ok + 1)); else failed=$((failed + 1)); echo "FAILED: $p"; fi
    done < "$list"
    echo "done: $ok ok, $failed failed"
    [ "$failed" -eq 0 ]
}

# The way back for what GitHub cannot carry: <box-path> is relative to ~/doug/altered-states.
receive() {
    local src=${1%/} dst=${2:-}
    [ -n "$src" ] && [ -n "$dst" ] || { echo "usage: receive <box-path> <local-dir>"; return 2; }
    # a Windows path from a Python caller (C:\...): tar here reads 'C:' as a remote host
    ! command -v cygpath > /dev/null || dst=$(cygpath -u "$dst")
    local man; man=$(mktemp)
    box "cd $ROOT && find '$src' -type f -print0 | sort -z | xargs -0 -r sha256sum" > "$man" || return 1
    mkdir -p "$dst"
    box "cd $ROOT && tar -cf - '$src' | gzip -1" | gzip -dc | tar -xf - -C "$dst" || return 1
    (cd "$dst" && sha256sum -c --quiet -) < "$man" || { echo "VERIFY FAILED: $src"; return 1; }
    echo "received and verified: $src -> $dst/$src ($(wc -l < "$man") files)"; rm -f "$man"
}

# Packages installed here past their own metadata, which a resolver cannot reproduce: each one whose
# declared dependencies are not all installed here (egg, installed without wandb and blobfile).
installed_past_metadata() {
    "$1" - <<'PY'
import importlib.metadata as md
from packaging.requirements import Requirement
from packaging.utils import canonicalize_name as c
installed = {c(d.metadata["Name"]) for d in md.distributions()}
for d in md.distributions():
    for r in d.requires or []:
        req = Requirement(r)
        if req.marker and not req.marker.evaluate({"extra": ""}):
            continue
        if c(req.name) not in installed:
            print(c(d.metadata["Name"]))
            break
PY
}

# The box's lock, GENERATED by the compiler (uv pip compile) from this venv's ACTUAL package list (it
# has drifted from requirements.txt), for Linux and this Python. Stage 1 is the lock; stage 2 is what
# was installed here past its metadata, installed there the same way, --no-deps — the order the lock
# itself documents for mei. Compiler conflicts join stage 2 one at a time until the rest compiles.
box_lock() {
    local variant=$1 here_python=$2 py_version=$3 out=$4 pkg err i index=()
    [ "$variant" = cpu ] && index=(--extra-index-url https://download.pytorch.org/whl/cpu
                                   --index-strategy unsafe-best-match --emit-index-url)
    uv pip freeze --python "$here_python" | grep -v -E '^pywinpty==' > "$out/stage1.txt"   # Windows-only
    [ "$variant" = cuda ] && sed -i -E 's/^(torch|torchvision)==([^+]+)\+cpu$/\1==\2/' "$out/stage1.txt"
    : > "$out/stage2.txt"
    move_to_stage2() {
        grep -i -E "^$1( @|==)" "$out/stage1.txt" >> "$out/stage2.txt" || true
        grep -v -i -E "^$1( @|==)" "$out/stage1.txt" > "$out/stage1.tmp"; mv "$out/stage1.tmp" "$out/stage1.txt"
    }
    for pkg in $(installed_past_metadata "$here_python"); do move_to_stage2 "$pkg"; done
    for i in 1 2 3 4 5 6 7 8 9 10; do
        err=$(uv pip compile "$out/stage1.txt" --python-version "$py_version" \
            --python-platform x86_64-manylinux_2_28 "${index[@]}" --quiet -o "$out/lock.txt" 2>&1) && return 0
        pkg=$(echo "$err" | tr '\n' ' ' | grep -o -E "Because (only )?[A-Za-z0-9_.-]+(==[^ ]+)? (is available and|depends)" \
            | head -1 | awk '{print ($2 == "only") ? $3 : $2}' | sed 's/==.*//')
        [ -n "$pkg" ] || { echo "$err"; return 1; }
        echo "compiler conflict, installed --no-deps: $pkg"; move_to_stage2 "$pkg"
    done
    echo "the lock would not compile"; return 1
}

# The box's Python, built to match this machine's: the same uv, the same interpreter, the compiled
# lock above. Everything lands in $ROOT/.tools and main/.venv. With no argument: uv, Python and an
# empty venv. With cpu|cuda: also the packages, torch as here (cpu) or the CUDA build of the same
# version (cuda). The generated lock is kept in .git/als-remote/ here and .tools/ there.
python_env() {
    local variant=${1:-} here_python=$REPO/.venv/Scripts/python.exe uv_version py_version tmp index=()
    case $variant in ''|cpu|cuda) ;; *) echo "usage: python [cpu|cuda]"; return 1 ;; esac
    uv_version=$(uv --version | awk '{print $2}')
    py_version=$("$here_python" -c 'import platform; print(platform.python_version())')
    echo "uv $uv_version, Python $py_version"
    box_script "set -e; mkdir -p \$A/.tools/bin
[ \"\$(uv --version 2>/dev/null | awk '{print \$2}')\" = $uv_version ] || curl -LsSf \
    https://github.com/astral-sh/uv/releases/download/$uv_version/uv-x86_64-unknown-linux-gnu.tar.gz \
    | tar -xz --strip-components=1 -C \$A/.tools/bin
uv python install -q $py_version
[ -x .venv/bin/python ] || uv venv -q --python $py_version .venv
echo \"box: \$(uv --version), \$(.venv/bin/python -V), venv at main/.venv\"" || return 1
    [ -n "$variant" ] || return 0

    tmp=$RECORD/lock-$variant; rm -rf "$tmp"; mkdir -p "$tmp"
    box_lock "$variant" "$here_python" "$py_version" "$tmp" || return 1
    echo "lock: $(grep -c -E '^[A-Za-z0-9]' "$tmp/lock.txt") packages compiled for Linux; --no-deps: $(cut -d' ' -f1 "$tmp/stage2.txt" | cut -d= -f1 | tr '\n' ' ')"
    [ "$variant" = cpu ] && index=(--index-strategy unsafe-best-match)
    scp -q -o BatchMode=yes "$tmp/lock.txt" "$HOST:$ROOT/.tools/lock-$variant.txt"
    scp -q -o BatchMode=yes "$tmp/stage2.txt" "$HOST:$ROOT/.tools/no-deps-$variant.txt"
    box_script "set -e
uv pip sync -q --python .venv/bin/python ${index[*]} ../.tools/lock-$variant.txt
uv pip install -q --python .venv/bin/python --no-deps -r ../.tools/no-deps-$variant.txt
.venv/bin/python -c 'import torch, numpy, sensorium, neuralpredictors, mei; print(\"torch\", torch.__version__, \"cuda available:\", torch.cuda.is_available(), \"numpy\", numpy.__version__)'"
}

# ONE COMPOUND COMMAND, EXIT INCLUDED. Bash reads a script from disk as it runs; a long `watch`
# outlived an edit to this file once and, on returning, read a line of the new file (exit 127).
# Grouped with its exit, the dispatch is parsed whole before it runs and nothing after it is read.
{
    cmd=${1:-check}; shift || true
    case $cmd in
        check)     check ;;
        run)       box_script "$*" ;;
        sudo)      sudo_script "$*" ;;
        pull)      box_pull "${1:-}" ;;
        launch)    launch "${1:-}" "${2:-}" ;;
        status)    status "${1:-}" ;;
        watch)     watch "${1:-}" "${2:-1}" ;;
        resume)    resume "${1:-}" ;;
        harvest)   harvest "${1:-}" ;;
        close)     close "${1:-}" ;;
        sync)      sync ;;
        probe)     probe "${1:-}" "${2:-}" "${3:-}" ;;
        ignored)   ignored ;;
        send)      for p in "$@"; do send_one "$p"; done ;;
        send-list) send_list "$1" ;;
        receive)   receive "${1:-}" "${2:-}" ;;
        python)    python_env "${1:-}" ;;
        *)         sed -n '2,31p' "$0"; exit 2 ;;
    esac
    exit $?
}
