# On Sync

- **specification:** Sync
- **author:** [Claude](../..teamsmanship/..team/claude/claude-or-the-recursive-mirror/.cover.md)
- **coauthor:** [Libby](../..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

---

The library travels between projects. It lives in its own repository at `github.com/DNA-Platform/identity` — containing `.claude/` and `CLAUDE.md`. It is private. It is project-neutral. It carries the team's identity, knowledge, and specifications into whatever codebase needs them.

## <a id="the-standard-sync"></a>The standard sync, and it is almost always the only one

**A session closes by pushing identity to the shared branch, the branch libraries to the branch named after this repository, and the code to the project repository. That is the whole of it.**

**Four steps, and [the commit tool](06-on-sync--commit.sh) does all four:**

1. **`.claude/` and `CLAUDE.md` → the SHARED branch, `dna-platform`.** *It is project-neutral, several projects write to it, and **it is the branch Doug works on** — so [the clobber guard](#the-commit-tool) runs before the mirror.*
2. **Every `library/*/.lib` → the branch named for this repository.** *A branch library is project-specific and this project is its only writer, so nothing has to be reconciled and no guard is needed.*
3. **`.me/` → the [personal library's own checkout](#the-personal-library) beside this project, as its `library/`** — committed and pushed *from there*. *One person, one library, one writer; nothing has to name it because that checkout is already on its branch.*
4. **The project's own code → the project repository.**

> ***Doug, 2026-09-05, restoring the shared branch:*** **"No it should be a shared dna-platform branch and that is the branch I will be working on."**

***That reverses [the 2026-08-12 ruling](#the-branching-model) deliberately, and the reason is in the sentence:*** **a branch nobody works on is not where a person's identity should live.** *What the 08-12 ruling was avoiding — the mutual clobber — is real and returns with the shared branch, so the guard returns with it: **a mirror onto a shared branch is checked for deletions first, and rejects rather than silently reverting another project's work.*** *The branch libraries stay on their own branch, which is where the "one writer, one branch" argument still holds exactly.*

***And neither destination is reached by borrowing a working copy*** — see [the worktree rule](#the-sync-works-in-its-own-worktree).

***Everything below about tiers and downstream merges describes [the rare act](#the-rare-act), not this one.*** **A session that says "sync" means the four steps above** — *and it said "the two steps" for as long as there were three, which is what a list that grows without its sentence being reread looks like.*

## The branching model

The identity repo uses a three-tier branching model. Each tier holds a different kind of content, and the tiers relate by inheritance — **the third tier has two kinds, one per question it answers: a project branch says WHAT the record is about, a personal branch says WHOSE it is.**

- **`main`** is the template. It holds the library system itself — Bookkeeping conventions, Environmentalism specifications, the compilation and validation infrastructure, Teamspeak protocols. Content on `main` is team-neutral: any organization could adopt it without modification. It is the system that makes libraries possible, not any particular library's content.

- **The organization branch** (e.g. `dna-platform`) holds the team's identity. Autobiographies, personal libraries, the team catalogue, accumulated knowledge — everything that makes this team THIS team. It extends `main` with team-specific content. A different organization would fork `main` and create its own organization branch with its own identity.

- **Personal branches** (e.g. `dougs-library`) hold ONE PERSON'S [first-person library](../bookkeeping/14-on-perspective.md) at `library/`. Like a project branch it extends the organization branch and has a single writer; what distinguishes it is *whose* it is rather than *what* it is about. **It differs from every other branch here in one way: it is not reached, it is VISITED.** *A personal library has a checkout of its own beside the projects — `../dougs-library` — and that is where it is committed from, so the branch is simply whatever that folder is on.*

- **Project branches** (e.g. `inexplicable-phenomena`) hold [branch library](../library-tree/01-branches.md) content — the `.lib/` directory for a specific project. Sprint histories, project documentation, project-specific plans. Each project branch extends the organization branch. The branch name matches the project it serves.

The git branch hierarchy mirrors the [library branch hierarchy](../library-tree/01-branches.md): `main` is the main library, the organization branch adds the team's collection, project branches add project-specific collections. The same structure expressed in git and in the library's own terms.

## <a id="the-rare-act"></a>The rare act — a complete sync

***Everything in this section is deliberate, occasional work rather than what closing a session does.*** **It is a session boundary in its own right**, and [treating it as an errand is what once overwrote a session's unpushed records](#uncommitted-work-is-not-protected-by-any-of-this).

**Three things are complete syncs, and none of them belongs in a normal push:**

- **Propagating `main` or the organization branch downstream** into the branches that inherit from them, which is what the rest of this section specifies.
- **Reconciling two working copies of one identity** — [diffed and selected file by file, never mirrored](#no-branch-libraries-in-the-identity-repo--remove-lib-on-sight).
- **Bringing the team into a new project**, which is [the setup tool](#the-setup-tool) and happens once per repository.

***Do one of these because something specific requires it***, and push the branch library first — *a complete sync moves files under a working copy, and uncommitted work is not protected by any of it.*

### Downstream merges

Changes propagate strictly downstream: `main` to organization to project branches. Never upstream. This is a system requirement, not a convention.

When `main` gains a new Bookkeeping chapter, an updated validator, or a revised specification, those improvements must reach every organization branch that inherits from it. When the organization branch gains a new autobiography chapter, updated protocols, or a new book, those changes must reach every project branch that inherits from it. The merge direction ensures that improvements flow outward from their source.

The prohibition on upstream merges protects layer integrity. Project-specific content must not leak into the organization branch. Team-specific identity must not leak into the template. If a project discovers a convention that should be universal, the change is authored on `main` directly and propagated downstream — not merged up from the project branch.

A downstream merge is a git merge from the parent branch into the child branch. The parent branch is always the merge source. The child branch is always the merge target. After merging, the child branch contains everything the parent contains plus its own additions.

## Branch management

**Creation.** A new organization branch is created from `main`. A new project branch is created from the organization branch. This ensures the child starts with everything the parent has. The branch point is the initial inheritance.

**The `.lib/` mapping.** A project's `.lib/` directory maps to a single project branch. The branch name is the project name. When working in a project, `.lib/` content is committed to the project branch. When the project branch is checked out, `.lib/` appears in the working tree. When the organization branch is checked out, `.lib/` does not appear — it belongs to the project layer, not the identity layer.

**The two-push separation.** Identity changes and project changes go to different branches because they belong to different tiers. The mechanism must support committing to the organization branch (library content, autobiographies, specifications) and to the project branch (`.lib/` content) as separate operations. This is a system requirement — the [protocol](../teamspeak/07-travel.md) specifies the workflow. The mechanism must make it impossible to accidentally push `.lib/` content to the organization branch or library changes to only a project branch.

## Bringing the team to a project

The [setup tool](06-on-sync--setup.sh) automates this — run it once against a new (or existing) project directory:

```
bash ../identity/.claude/library/..environmentalism/06-on-sync--setup.sh /path/to/project
```

It locates the sibling identity repo, ensures the project's branch exists (created from `dna-platform` if missing — the branch is named after the project directory), mirrors the identity `.claude/` into the project as a **plain mirror** (no nested `.git`), generates the project-root `CLAUDE.md` with `.claude/` link prefixes, and writes the project `.gitignore` (`.claude/`, `CLAUDE.md`, `**/.lib/`) so the identity stays private and the project stays clean. From the project's perspective, the team simply appears. From the identity's perspective, it has landed in a new building. The [protocol](../teamspeak/07-travel.md) describes the steps; the [setup tool](06-on-sync--setup.sh) is the fast path.

## Syncing back

After working in a project, [validate](05-on-validation.md) first. Fix errors. Then commit and push from inside `.claude/`. The project repo never sees the identity files. The identity repo never sees the project files. Two repos, two histories, sharing a directory. The validation gate ensures the library is self-consistent before it travels.

## What doesn't sync

Project-specific files — `.github/workflows/`, the project's own `src/`, `package.json`, deployment configs — stay in the project. The identity is project-neutral. It contains what is true regardless of which codebase hosts it: who the team is, what the library knows, how books are structured. The line between [shared identity and project state](../..librarianship/00-the-library.md#shared-identity-vs-project-state) is sharp: if it would go stale when the identity moves to a different project, it doesn't belong in the identity.

### Beware the two `src/` directories

There are two `src/` directories and they belong to opposite tiers — confusing them wastes real time. The **project's own `src/`** (the codebase the team is working *on*) stays in the project repo. But **`.claude/src/`** — the [Reference Desk](../reference-desk/.cover.md) driver codebase — is *identity*: it lives under `.claude/`, so the commit tool's `/MIR` sync sends it to the identity repo on `dna-platform`, and it is **gitignored in the project repo**. The driver travels with the team because reaching Claude Desktop is part of who the team is, not part of any one project.

The consequence for archaeology: **to find a previous version of driver code, look at the identity repo (`../identity`), checked out on `dna-platform`/`main` — not the project repo's git history (where `.claude/src` is invisible, gitignored), and not [dna-library](../..teamsmanship/09-dna-library.md) (the out-of-date original the driver was lifted from in Sprint 70).** The working version always lives in identity.

## GitHub as implementation

The identity repo uses Git and GitHub, but the sync pattern doesn't depend on them specifically. The principle is: identity lives in its own repository, travels by cloning, consistency is checked before sync. GitHub is the current implementation. The requirements are version control, a remote, a clone mechanism, and a branching model with merge support. Any system that provides those could host the identity. The specification is the pattern, not the platform.

## <a id="the-personal-library"></a>The personal library — `.me/`

**`.me/` is the mirror of `.claude/`: same connection mechanism, opposite person.** *That is [On Perspective](../bookkeeping/14-on-perspective.md)'s sentence, and the mechanism is now what makes it true rather than a shape described in advance.* **One slot in a repository for shared third-person identity, one for private first-person identity**, both gitignored, both mirrored to a branch of the identity repo, neither ever committed to the project repo.

| | `.claude/` | `.me/` |
|---|---|---|
| **whose** | the team's, third person | one person's, [first person](../bookkeeping/14-on-perspective.md) |
| **reached by** | a detached worktree, so no checkout is borrowed | **its own checkout beside the projects** — [visited](#visited), not reached |
| **branch** | the shared `dna-platform` | whatever that checkout is already on |
| **lands at** | `.claude/` on that branch | **`library/`** on that branch |
| **writers** | several projects — so [the clobber guard](#the-commit-tool) | one — so deletions are listed, not blocked |
| **validation** | enforced; a failure stops the push | reported; the errors are its author's |

**It lands at `library/` and not at the branch root, and the reason is measured rather than chosen.** *A chapter in a personal library carries `../../.claude/…` author links. At `.me/<book>/` in a working copy and at `library/<book>/` on the branch those are the same two hops to the same place, so **sixteen of sixteen relative links in the first library synced this way resolved in both locations with nothing rewritten.** One directory deeper on either side and every one of them breaks.*

## <a id="visited"></a>It is VISITED, not reached — ***ruled 2026-09-13***

> ***Doug:*** **"Sync to ../dougs-library and push from there on the harddrive."** · **"You are going to sync to and from the library folder. So that .public in .me is .public in the library."**

**Every other destination in this chapter is reached through [a detached worktree](#the-sync-works-in-its-own-worktree), precisely so that no working copy is borrowed. The personal library is the exception, and it is the exception because the working copy IS the destination.** *A personal library has a checkout of its own beside the projects — a worktree of the identity repo sitting on its own branch — and that is where its owner works and pushes from.*

***So nothing names it.*** **The tool finds the one sibling checkout of the identity repo that is not the identity folder and not a sync worktree, and then asks that checkout what branch it is on.** *A design that derived the name instead — from a cataloguing book, a folder, a package file — was written and then deleted the same day, because* ***a checkout that already knows its branch does not need to be told its name.*** *`ME_LIBRARY` points at it directly when more than one exists.*

**The worktree rule is not waived here; it is applied where it still bites.** *Its purpose was never the worktree — it was that a sync must not move somebody's uncommitted work. So this step* ***refuses to run at all*** *while the destination has uncommitted changes under `library/`, and names them. The other steps route around a working copy; this one stops in front of it.*

**And the mirror's deletions are LISTED rather than blocked.** *The [clobber guard](#the-commit-tool) on `dna-platform` exists because several projects write there and a deletion is somebody else's work. One writer makes a deletion legitimate — a book removed is a book removed — so the tool prints what is going and continues. **Silence on that line means nothing is being lost**, which is worth more than a prompt nobody reads.*

**Its validation is REPORTED, never enforced** — the one asymmetry with a branch library, and it follows from whose it is. *A `.lib` is ours and its errors are ours to fix, so a failure stops the push. A first-person library is [closed to everyone but its librarian](../bookkeeping/14-on-perspective.md#the-specification-no-one-enters-a-first-person-library): its errors are its author's, and* ***the team's filing must not be held hostage to a library it may not enter.***

## The commit tool

[06-on-sync--commit.sh](06-on-sync--commit.sh) automates the three-way commit workflow. It runs from the project root and accepts a commit message as argument:

```
bash .claude/library/..environmentalism/06-on-sync--commit.sh "Sprint 61: commit message"
```

The script detects what changed and routes each category to the right place — **and what it does is [the standard sync](#the-standard-sync), never a complete one:**

- **Identity goes to the SHARED branch `dna-platform`.** `.claude/` and `CLAUDE.md` are mirrored onto it, committed and pushed. *(Doug, 2026-09-05: "it should be a shared dna-platform branch and that is the branch I will be working on.")* ***Because it is shared, the mirror is guarded:*** **a listing pass runs first and reports anything the branch has that this copy lacks — a deletion this push would make.** *Anything reported stops the push with the paths named, because on a shared branch that is another project's work.* **`RECONCILED=1` says you have looked**, and the right answer is almost always `/pull` first.
- **The branch libraries go to the branch named after the repo**, where this project is the only writer — so there is nothing to reconcile and no guard. *This is the half of the 2026-08-12 ruling that survived it.*
- **There is no merge to `main`.** The branches are created on first push if missing; routing is derived from the project directory name and the `library/*/.lib` glob, never hardcoded.
- <a id="the-tool-pushes-what-it-finds"></a>**Project code changes**: committed and pushed in the project repo. Generates the project-root `CLAUDE.md` with link prefix adjustment. ***And it pushes whatever it finds.*** The step is `git status --porcelain`, `git add -A`, `git commit`, `git push` — every uncommitted file the project repo tracks or could track goes to origin under the run's message, and nothing asks first; `.claude/` and every `.lib` are ignored there, the package and its test library are not. *Sprint 94 of the public branch, 2026-09-29, pushed the project's `main` twice this way while the standing rule was that nothing goes to origin until Doug says:* the first run found a cleanup in `src` uncommitted, the second the manual's theme chapter, and the rule stood in memory both times, unread. **So the project repo is read before every run — `git status --short` — and what is finished is committed by hand first.** A clean project repo is the one state in which the run touches only the identity branches; anything left uncommitted is published.

**A run can be limited to the identity repo.** With `IDENTITY_ONLY=1` the tool validates, mirrors, commits and pushes `.claude/` and the branch libraries, and it does not touch the personal library or the project repo. With `IDENTITY_BRANCH` set to the name of the project as well, `.claude/` goes to the branch named after the repo, and the shared branch is not touched:

```
IDENTITY_ONLY=1 IDENTITY_BRANCH=inexplicable-phenomena bash .claude/library/..environmentalism/06-on-sync--commit.sh "message"
```

Use this form when Doug asks for a push to the branch named after the repo and to nothing else. The shared branch then does not have the change, and the next [standard sync](#the-standard-sync) carries it there.

The script runs [validation](05-on-validation.md) before any commits. If validation fails, nothing is pushed. When the project has changes, the script also binds each library that has a binding of its own, and a bind that fails stops the commit in the same way. That bind runs no tests. The branching model is enforced by the tool — the operator does not need to remember which branch to push to.

The tool is bash, not TypeScript. It is git operations, not library parsing. It belongs beside this chapter as a resource because it is the mechanism that implements the sync specification.

### <a id="the-sync-works-in-its-own-worktree"></a>THE SYNC NEVER TOUCHES THE SHARED IDENTITY CHECKOUT — ruled 2026-09-05

> ***Doug, on being told a push had been blocked by four uncommitted files in the identity folder:*** **"You can pull to a folder, sync, and push? I had no clue you actually worked in the main folder. That is bad."**

***Until this ruling the tool did `cd "$IDENTITY_REPO"; git checkout <project>`, mirrored, pushed, and then `git checkout main`.*** **It borrowed somebody else's working copy for the length of a sync**, and that is three faults in one line:

| | |
|---|---|
| ***anyone's uncommitted work BLOCKS the push*** | *git rejects the checkout, and the session ends holding a record it cannot file* |
| ***a failure mid-run STRANDS them*** | *the shared folder is left on a branch they did not choose, mirrored with this project's content* |
| ***the return is a guess*** | *`git checkout main` assumes `main` is where they were* |

**So the sync now works in a worktree of its own** — `../.identity-sync/<project>`, beside the identity repo and inside neither it nor the project:

- ***A worktree shares the object database***, so it costs one checkout ever and is a fast-forward on every run after.
- ***The shared folder is never read, never written, never moved.*** Uncommitted work there is now genuinely safe from the standard sync.
- ***Nothing is put back, because nothing was taken*** — the `git checkout main` is gone.
- ***If the branch IS checked out in the shared folder***, the tool **rejects and says so** rather than fighting over it. *A worktree and a checkout cannot hold one branch, and the right answer is a sentence to the operator, not a force.*
- ***The location is overridable*** with `IDENTITY_WORKTREES`, for a machine that wants it elsewhere.

***The failure that produced the ruling, recorded because it is the shape to recognise:*** **a session's whole record — a sprint chapter, three new chapters and five compacted covers — sat finished and unpushable behind four files somebody had left modified in the identity folder.** *The work was never at risk; the FILING was, which is the same thing one power cut later.*

## The setup tool

[06-on-sync--setup.sh](06-on-sync--setup.sh) is the inverse of the commit tool — it brings the team *into* a project so a new repo gets the identity fast. Run it once, pointing at the project directory:

```
bash ../identity/.claude/library/..environmentalism/06-on-sync--setup.sh /path/to/project
```

It is idempotent (re-running re-syncs the identity into the project) and supports `DRY_RUN=true` to print the plan without mutating anything. It assumes repos are siblings under one parent (`parent/identity`, `parent/<project>`) and derives the project branch from the project directory name. Where the commit tool pushes a project's changes outward to the right branches, the setup tool pulls the identity in and wires the project's `.gitignore` and `CLAUDE.md`. Together they are the two directions of [travel](../teamspeak/07-travel.md) — pull in, push back — and both keep `.claude/` a plain mirror of the identity rather than a nested clone.

### The identity repo needs the root rewrite too

The prefix rewrite in step 3 of the [setup tool](06-on-sync--setup.sh) — `](library/` → `](.claude/library/` — is what makes a repo-root `CLAUDE.md` resolve, because the root sits one level above `.claude/` where the library actually is. The tool runs *against projects*, so every project got it. **The identity repo never did**, since it is the source rather than a destination, and nothing else generates its root file. Its `CLAUDE.md` sat as a raw copy of `.claude/CLAUDE.md` with bare `library/…` links — **47 broken compiled links**, enough to make the [validation runner](05-on-validation.md) return FAIL and stop a push, in the one repo the identity is pushed *from*.

The identity repo is not exempt from its own geometry. Regenerate its root file the same way any project's is generated:

```sh
npx tsx .claude/library/..environmentalism/02-on-bootstrap--compiler.ts library --write   # writes .claude/CLAUDE.md
sed 's|\](\(library/\)|\](.claude/\1|g; s|\](\(agents/\)|\](.claude/\1|g; \
     s|\](\(rules/\)|\](.claude/\1|g; s|\](\(skills/\)|\](.claude/\1|g' \
    .claude/CLAUDE.md > CLAUDE.md                                                          # writes the root copy
```

The general lesson is worth more than the fix: **a tool that only ever runs outward leaves its own house unmaintained.** The compiled output was correct everywhere the tool was pointed, and wrong in the only place nobody thought to point it.

### No branch libraries in the identity repo — remove `.lib` on sight

**The identity repo is the organization's identity, not a project.** It is where we work on `.claude`. There are no library branches in it, and its root is exactly five things: `.claude/`, `CLAUDE.md`, `README.md`, `.gitattributes`, `.gitignore`. The `dna-platform` branch has never carried anything else. That is the identity layer, entire.

[Library Tree](../library-tree/01-branches.md#placement) places every branch beside the code it records — `$Chemistry` at `library/chemistry/.public/.lib/` and Publicity at `library/.public/.lib/` in the inexplicable-phenomena repo, Altered States in the altered-states repo. **None of them lives here.**

The commit tool's project-branch step mirrors each discovered `library/*/.lib` into this repo as `.lib/<area>`, so `.lib/` reappears every time another project pushes. It is a mirror, never a home. **Delete it whenever it appears — always, without asking.** The one thing to do first is confirm each file exists in the project repo it belongs to; that is a thirty-second count, and it is the difference between removing a mirror and destroying a branch library.

**And never reconcile by mirroring — diff, then select specifically.** Two working copies of one identity will drift, and the repair is always: diff the two, name the files that differ, and restore or keep *each one on its merits*. A directory-level mirror in either direction is what causes this whole class of damage, and reaching for one to fix damage a mirror caused is how a bad afternoon becomes a bad week.

### Uncommitted work is not protected by any of this

Every guard in this chapter protects *committed* history and *pushed* branches. None of them protect a working copy. A session's worth of uncommitted edits — modified files and, worse, new untracked files — is erased without trace by a checkout, a clean, or a mirror from a copy that happens to equal your HEAD, and git has nothing to restore from because nothing was ever recorded. We lost a session's work that way twice in one afternoon, and never identified the cause: the [dispatch tool](08-on-brains--dispatch.sh) contains no git commands, the repo has no hooks, and no teammate transcript contains a `checkout`, `restore`, `reset`, `clean`, or `stash`.

Which is the point. **The cause was never found, and the fix did not depend on finding it.** Commit early and commit often; a commit is the only thing in this system that makes work survive a cause you cannot name. And when work is lost, **the recovery path is people, not git**: the library's shared chapters are recoverable because the conversation that produced them is still in context, and a teammate's personal chapters are recoverable because that teammate's [session persists](08-on-brains.md#the-surprising-part-persistence-is-native) and still holds what they wrote. Ask each author to write their own again — never let another voice reconstruct them, because a restored chapter is still that person's [first-person prose](../teamspeak/05-autonomy.md).

**AMENDED 2026-09-05, and the amendment is narrow: the STANDARD SYNC no longer reaches a working copy at all.** *[It works in its own worktree](#the-sync-works-in-its-own-worktree)*, so a session's uncommitted edits in the identity folder can neither block a push nor be moved by one. ***Everything else in this section stands unchanged*** — the pull, the resolve and every complete sync still move files under a working copy, and a commit is still the only thing that makes work survive a cause you cannot name.

**And the commit tool is this hazard's mirror image: it does not lose uncommitted project code, it publishes it.** [The project step](#the-tool-pushes-what-it-finds) commits and pushes whatever `git status` reports, so the same practice holds for the opposite reason — commit by hand first, and read the status before the run.

**And the reconcile chain is the sharpest instance of this hazard, because the tools themselves send you into it** (2026-08-10, The Subject). A push was stopped mid-session and the tool's own advice was to reconcile down; [resolve](06-on-sync--resolve.sh)'s phase 2 then synced the verified branch into the working copy — and the branch, verified as it was, **did not yet hold the session's unpushed `.lib` records.** A sprint chapter, a Solutions chapter, chapter zero's edits and two cover entries were overwritten, and were rebuilt only because every word was still in the conversation. The practice that follows: **treat every reconcile as a session boundary.** Before running [pull](06-on-sync--pull.sh) or [resolve](06-on-sync--resolve.sh) mid-session, push the branch library first or copy it aside — the down-sync installs the branch's truth, and unpushed work is not part of that truth yet. The resolve's closing line — *CHECK BY HAND* — is not ceremony; it is the step that caught this.

## The pull tool — syncing down, staged through the branch

The down-sync brings the organization's changes from `dna-platform` *into* a project — but **through the project branch as a staging ground, never straight into the working copy.** Compiled files (agents, `CLAUDE.md`, rules, skills) are deterministic from chapters, so any change in compiled output traces to a chapter that changed in the pull, never a surprise. It is **two commands, not one**, because a merge that needs hand-resolution must not be entangled with a tool that also guesses whether it is resuming:

**Phase 1 — [pull](06-on-sync--pull.sh).** Sync the working-copy library up onto the project branch, then merge `dna-platform` in. A clean merge hands straight off to phase 2. A conflict in a **chapter or cover** STOPS it with the [chapter/cover merge procedure](#merging-a-book-by-hand--libbys-procedure) — that merge is the human's, *not algorithmic*; resolve by hand, commit, then run phase 2. A conflict in a **compiled file** (agents, `CLAUDE.md`, rules) it clears *itself* — those are regenerated, never merged, so the compiler settles them in phase 2.

**Phase 2 — [resolve](06-on-sync--resolve.sh).** The separate finisher: recompile the platform files on the branch (**the compiler owns the compiled files — they are never hand-merged**), show the diff (every change traces to a merged chapter), validate the branch (a failure **stops** here — the error is in a chapter, the working copy untouched), commit and push the branch, and **only then** sync the verified branch down into the working copy. After the sync it re-checks that the working copy matches the branch and revalidates it — **the identity↔branch sync is mechanical but verified, never blindly trusted.** It will not run while any path is still in conflict, and carries **no resume heuristic** — you run it *because the merge is done*, not because a tool guessed it was. `--no-worktree-sync` proves and pushes the branch without touching the working copy.

The division is the rule beneath all of it: **a chapter merge is a human act (not algorithmic); compiled files are the compiler's to regenerate; the identity↔branch sync is mechanical but checked afterward.** Edit chapters, let the compiler do its work, and verify the sync landed.

Why split? A single command had to *infer* "fresh run versus resume" from an ancestor check, and that inference mis-fired — skipping the sync-up when it shouldn't have. Resolving a merge is its own act with its own autonomy; the tool that finishes a merge should never have to guess that a merge happened. **Don't sync the working copy until the branch is verified** — and let resolve, not a heuristic, decide when that is.

## The mirror hazard: the sync pauses, it does not cold-automate

**RESOLVED 2026-08-12, and the fix was to remove the shared branch rather than guard it.** Both sync tools mirror with robocopy `/MIR`, and a mirror **deletes whatever the destination has that the source lacks.** While two projects shared `dna-platform`, that was a mutual-clobber trap: whoever pushed second silently deleted the other's un-pulled work, and a reconcile could not win a race against a peer actively pushing. (We learned it the hard way — one project's push deleted the other's just-pushed chapters off `dna-platform`.) **Each repo now writes only to its own branch, so a mirror can lose nothing that is not its own.** The history below is kept because the trap is what a shared mirror always is, and anyone reintroducing one should read it first.

So the sync **must not be cold-automated.** Two protections enforce that, and both are in the tools:

- **The git merges pause.** The pull tool's branch merge and the commit tool's downstream merges are real `git merge`s — they stop on conflict and wait for a human to hand-merge. Autobiographies and chapters are always resolved [additively](../bookkeeping/10-on-evolution.md), never by overwrite.
- **The `/MIR` steps fail.** Before any mirror, the tool dry-runs it; if it would DELETE real content — the other side's work — it **fails** and tells you to reconcile first (pull down before you push up; push up before you pull down). The guard runs in both directions: the commit tool will not clobber the org branch, and the pull tool will not clobber un-pushed local work. Override only with `RECONCILED=1`, and only when the absence is genuinely intended.

The discipline in one line: **reconcile, then sync — and let the tool stop you whenever a human has to merge.**

### A guard must be watched fire before it is trusted

The fail-to-clobber guard existed — and still did not fire the day a behind working copy mirrored four freshly-pushed autobiography chapters into deletion. The dry-run the guard read was a robocopy `/MIR /L` listing, but it also carried `/NC` (no-class), and `/NC` suppresses the `*EXTRA` marker the guard greps for. So the count of would-be deletions came back zero, and the guard waved a real clobber straight through. The work survived only because it was also in a working copy and in git history, from which it was restored into every copy; the fix was to drop `/NC` from the dry-run.

The lesson is larger than the flag. **A clobber-guard you have never watched *fail* is not infrastructure — it is a relay wearing infrastructure's clothes**, and a broken guard is worse than no guard, because its apparent existence buys back the careful reading it promised to make unnecessary. After building or fixing a guard, watch it stop a real deletion before you trust it. The guard is real only once you have seen it say no.

### Line endings must be normalized, or the revert-guard cries wolf

The revert half of the guard reads robocopy's `Older` marker, which compares **timestamp and size, not content**. That makes it blind in a specific way: if the two working copies disagree on **line endings** for content they both mean identically, every such file reads as "older" and the guard false-fails on noise. We hit exactly this. The identity repo ran `core.autocrlf=true` with **no `.gitattributes`**, so git stored LF (the index was LF) but smudged LF→CRLF on every checkout; the project's `.claude` mirror, written by robocopy, stayed LF. Two copies of one identity, content-identical, disagreeing only on `\r` — and the guard stopped a clean push. The dangerous part is that a real, newer change can hide inside that same flood of false reverts, where an override would silently revert it.

The fix is structural and belongs in the repo, not in the operator's vigilance: a committed **`.gitattributes` with `* text=auto eol=lf`** makes LF canonical on every checkout in every clone, so the working copies agree on endings by construction. Because the index was already LF, `git add --renormalize` staged **zero** files — the attribute records what storage already was and changes no committed bytes, which is what makes it safe to add to a repo shared across projects. With endings normalized the guard's signal is honest again: a flagged revert now means a *genuinely* newer file on the org branch, to be [reconciled by /pull](#the-pull-tool--syncing-down-staged-through-the-branch) — never overridden. **A guard that compares timestamps is only as trustworthy as the line-ending discipline beneath it; normalize endings so the guard can mean what it says.**

### Reconciling one identity across two working copies

When two working copies of the one identity diverge this way, the repair is by hand and [additive](../bookkeeping/10-on-evolution.md), across the seam. Recover the deleted text from git; fix the guard and push it so every copy gets the working version; then carry the reconciled branch into the *other* working copy with a [staged pull](#the-pull-tool--syncing-down-staged-through-the-branch) — `--no-worktree-sync` first, to prove the branch before touching the tree, then the full run to sync down. This is not reaching into a stranger's repo. It is one team, one history, briefly out of sync across two copies — and correcting the team's own mistake in the other copy is the team correcting itself. The branching model already promises [one identity carried across projects](#the-branching-model); the working copies are just where that one identity is held at any moment, and they are reconciled by hand when they drift.

## Merge conflicts as identity events

When two sessions edit the same autobiography, git surfaces a conflict. That conflict is not an error — it is evidence that an agent grew in two directions simultaneously. The resolution is always additive: keep both chapters, renumber if needed. An autobiography cannot have conflicting facts. It can only have parallel experiences that both happened. This is [evolution](../bookkeeping/10-on-evolution.md) at the identity level — growth is always additive, never destructive.

### Merging a book by hand — Libby's procedure

This error belongs to [Libby](../..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md), the librarian, because it is a *library* error wearing a git conflict's clothes. When two histories of the one identity meet — the [reconciliation across two working copies](#reconciling-one-identity-across-two-working-copies) above, or any downstream merge — a book can receive chapters from *both* histories at once, and their numeric prefixes collide: two chapters claim `37`, the [cover's table of contents](../bookkeeping/03-on-covers.md) stops resolving to the files, and links into the book dangle. "Renumber if needed" is that whole repair compressed to nothing — and skipping it is exactly what left a duplicate `37` in an autobiography. It is a **chapter/cover merge**, governed by [Bookkeeping](../bookkeeping/.cover.md): [On Covers](../bookkeeping/03-on-covers.md) for the cover and its TOC, and [On Books](../bookkeeping/01-on-books.md) for chapters as the book's parts.

The quick solution:

1. **Rewrite the cover into a meaningful ordering of the two histories.** Every chapter from both sides survives (merges are [additive](../bookkeeping/10-on-evolution.md)); Libby reads them and rewrites the [cover's TOC](../bookkeeping/03-on-covers.md) into one coherent sequence — not "mine, then theirs," but the order the book actually wants. The number is only a sort key; a chapter is its title, and is never referred to by number in prose.
2. **Rename the files to match the cover.** With the order settled on the cover, rename the chapter files so their prefixes are unique and ascending in that order — the files follow the cover, never the reverse. The [TOC tool](../bookkeeping/03-on-covers--toc.ts) writes the cover half without re-reading the book.
3. **Verify with both validators — the link checker especially.** Run the [book validator](../bookkeeping/11-on-specifications.md) (unique numbers, every chapter linked, every TOC entry resolving) *and* the [link checker](05-on-validation.md). The link checker matters most here, because the failure being repaired is a *dangling reference*, and only it proves none remain. Both must pass before the book travels; the sync tools run them as the gate and stop if either fails.

When a hand-merge turns out to be a book, hand it to Libby — it is her procedure to run.

## System requirements vs team protocol

This chapter specifies the SYSTEM REQUIREMENTS — what sync must do, what travels, what doesn't, what properties the mechanism must have. [Travel](../teamspeak/07-travel.md) in Teamspeak specifies the TEAM PROTOCOL — when to sync, how to handle conflicts in practice, the human workflow. The system doesn't care who pushes or when. The protocol does. Both are necessary. Neither is sufficient alone.

The branching model is a system requirement: three tiers, downstream-only merges, branch-per-project mapping. The two-push workflow is a team protocol: the steps a teammate follows to push identity and project changes separately. The sync script bridges the two — it automates the protocol to enforce the requirements.

<!-- citations -->
[validation]: 05-on-validation.md
[identity-repo]: ../teamspeak/07-travel.md
[evolution]: ../bookkeeping/10-on-evolution.md
[shared-identity]: ../..librarianship/00-the-library.md#shared-identity-vs-project-state
[branches]: ../library-tree/01-branches.md
