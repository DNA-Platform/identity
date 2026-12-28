#!/usr/bin/env bash
# A JOB ON THE LAB'S GPU CLUSTER, driven from this machine: apply a Job file, wait for its pod, keep its log, delete it.
#   bash src/.lib/the-skillset/02-als-remote-lab--job.sh <job.yaml> [minutes to wait, default 60]
# Run from the project root, in the background. The Job file names itself (metadata.name, starting doug-) and lives in
# the namespace doug. Everything printed is the record: runs/lab/<time>-<name>.yaml and .out, checked for the lab
# password and for other credentials, committed by path and pushed to GitHub (the box takes it at its next sync; the
# box itself is only the network hop). How to use the cluster: 02-02-als-remote-lab--the-cluster.md.
set -uo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
REPO=$(cd "$HERE/../../.." && pwd)
L="$HERE/02-als-remote-lab--lab.sh"
F=$1; M=${2:-60}
[ -f "$F" ] || { echo "no such Job file: $F"; exit 2; }
N=$(sed -n 's/^metadata:.*name: *\([a-z0-9-]*\).*/\1/p;/^metadata:$/,/^[a-z]/s/^  name: *\([a-z0-9-]*\).*/\1/p' "$F" | head -1)
[[ $N == doug-* ]] || { echo "a Job of ours is named doug-...; this file names '$N'"; exit 2; }
stamp=$(date +%Y%m%d-%H%M%S); short=${N#doug-}
mkdir -p "$REPO/runs/lab"; REC="$REPO/runs/lab/$stamp-$short"
cp "$F" "$REC.yaml"
winpath() { command -v cygpath >/dev/null && cygpath -w "$1" || echo "$1"; }
k() { bash "$L" kube "$@" 2>&1 | grep -v "^(lab route"; }
{
    echo "## before: what is in the namespace"; k get jobs,pods -n doug
    echo "## apply ($(date -Iseconds))"; k apply -f "$(winpath "$F")"
    phase=""
    for i in $(seq 1 $((M * 2))); do
        sleep 30
        phase=$(k get pods -n doug -l job-name=$N -o jsonpath='{.items[0].status.phase}')
        echo "$(date +%H:%M:%S) pod: ${phase:-none yet}"
        case "$phase" in Succeeded|Failed) break ;; esac
        if [ "$i" = 4 ]; then echo "## $phase: why"; k describe pods -n doug -l job-name=$N | sed -n '/^Events:/,$p' | tail -8; fi
    done
    echo "## where it ran"; k get pods -n doug -l job-name=$N -o wide
    echo "## its log"; k logs -n doug job/$N --tail=300
    [ "$phase" = Succeeded ] || { echo "## not succeeded ($phase): the pod, described"; k describe pods -n doug -l job-name=$N | tail -30; }
    echo "## delete"; k delete job $N -n doug
    echo "## after"; k get jobs,pods -n doug
    echo "driver: pod $phase ($(date -Iseconds))"
} > "$REC.out" 2>&1
tail -40 "$REC.out"
cd "$REPO"
secret() { sed -n "s/^$1=//p" .env | head -1 | tr -d '\r'; }
if grep -qF -f <(secret REIMER_PASSWORD) "$REC.yaml" "$REC.out" 2>/dev/null \
   || grep -qE '(ghp_|gho_|ghu_|ghs_|ghr_|github_pat_)[A-Za-z0-9_]{20,}|https?://[^/@[:space:]]+:[^/@[:space:]]+@' "$REC.yaml" "$REC.out"; then
    echo "REFUSED: a credential appears in the record - not committed: $REC.*"; exit 1
fi
git add -- "$REC.yaml" "$REC.out" && git commit -q -m "lab job: $short ($phase)" -- "$REC.yaml" "$REC.out" \
    && { # another session in this working copy may push main at the same moment (2026-12-28: "cannot lock ref"): try again
         for t in 1 2 3; do git push -q origin main 2>/dev/null && break; sleep 15; done
         git status -sb | head -1; echo "(recorded: $(git log --oneline -1 | cut -c1-70))"; }
