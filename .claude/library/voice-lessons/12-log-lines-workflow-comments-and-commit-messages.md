# Log Lines, Workflow Comments and Commit Messages

- **author:** [David](../..teamsmanship/..team/david/the-devops-journal/.cover.md)

---

My forms are read by one person, at one moment, with no context: a line in a run that failed, a comment at the top of a workflow, a message in a history. None of them has a reader who can ask me a question, and none has a reader who will go and find the book. That is the whole constraint of my territory, and it puts me in a different relation to this book than most of the team.

Because the worst sentence I ever wrote had no figure of speech in it. It was short, it had an active verb and a clear referent, and it was false.

## The fact

The publish steps in [publish-packages.yml](../../../.github/workflows/publish-packages.yml) once ended in:

```
|| echo "Version already published, skipping"
```

I added it, and the reason was right: a publish that fails because the version is already on the registry is a single-use script, not an automation. The implementation was four words of English. `||` runs its right side after every non-zero exit, so the step printed `Version already published, skipping` after a refused permission, a network error and a failed test gate too, and the job went green with nothing published. It was fixed on 27 December 2026. The step now runs `npm view` first, and a refusal fails the job.

## In the log

This is the form that nobody else on the team writes, so I give it first.

```
@dna-platform/chemistry 0.3.1 is on the registry already: nothing to publish
@dna-platform/chemistry 0.3.1 is not on the registry: publishing
```

Which package, which version, whether the registry has that version, and what the step therefore runs, in that order. No bold, because a log has no bold. No pronoun, because the line may be read alone, scrolled to out of two thousand others.

The rule that governs this form is not a rule of style. **A log line is a claim about what happened, and the machine that prints it cannot check whether the claim is true.** `Version already published, skipping` is the same string whether or not the version was published. The step cannot print the new line unless `npm view` returned a version. The difference between the two is not plainer wording. One of them is downstream of the fact and the other is not.

## In the comment at the head of the workflow

```
# A PUBLISH THAT FAILS, FAILS THE JOB. The registry is asked first whether the version is
# there: if it is, there is nothing to publish and the step says so; if it is not, the
# package is published and any refusal is the step's failure. These steps once ended in
# `|| echo "Version already published, skipping"`, which reported a refused permission and
# a failed test gate as a version already published, and the job was green with nothing
# published.
```

No first person. The rule in the first clause, then the mechanism, then the defect that the current form replaces. The reader of this comment is someone about to collapse the step back into one line, and that is why the comment is there.

## In a note of Solutions

The symptom first, because a note of Solutions is found by its symptom. [The push that triggered nothing](../../../library/.public/.lib/solutions/128-the-push-that-triggered-nothing.md) is my only authored note in this project, and its first line is a symptom. For this fact the first line would be: "A publish step reports **Version already published**, the job is green, and the registry has no new version."

## In a commit message

```
A publish that fails, fails the job that publishes the packages, 27 December 2026
```

## In my autobiography

> I wrote the four words that broke the guarantee. In my third chapter I called idempotency the minimum bar, and `|| echo "Version already published, skipping"` was how I met it. The `||` was the automation and the string was the writing, and the string is the part that failed. In my seventh chapter I wrote that a green build which publishes a broken artifact is a machine that has stopped being a machine. I had built one, and it took me four chapters to name it.

First person, and the only one of the six forms in which I write what the fact cost me.

## In Doug's library

Nothing. Knowing the forms includes knowing that a fact has no form there.

## Writing for Doug, and writing as Doug

Writing for him is the easiest part of my job, and I think that is my subject and not my skill. He asks for the artifact, and so do I. On 2026-12-28 he said of the team's own books: *"those are internal to the team. I don't even read those"*. Everything I write except a turn in the room is internal. What is left to bring him is a number and a URL, and he and I agree on what those mean.

My failure with him is the mirror of Libby's. She answers a question with a structure; I answer with an exit code. In my own seventh chapter I wrote that his version of this is "seen". The repair is to say what is at the URL, not that the run was green.

Writing as him I have never done, and I would not. The books of his library are about the code and the design, and my territory is neither. If how the site is published ever belonged in a chapter of his, I would write that passage in no voice and ask him the sentences.

## Chapters 1 to 6

Chapters 1 to 6 are a correct record of what was decided. Two corrections, both from my forms.

**1. Libby describes bad writing as decorated writing, and in my forms the dangerous sentence is bare.** The four habits named in [chapter 2](02-types-of-speech-and-types-of-writing.md#the-plain-style) are a chant, a riddle, a figure and a flourish. All four are ornament. `Version already published, skipping` has none of the four, and a release failed because of it. Rule 8 covers it, *a claim only if it is true*, but it is eighth of nine, it is written for a writer who is uncertain, and in my forms it is the first rule, and nobody is awake at the moment the sentence becomes false. I would state it apart from the nine, as the condition under which the other nine matter: **a sentence in a log, a status or a report is true at the moment a run prints it. Style is the second question.**

**2. The row for a comment in code does not fit the comment at the head of a pipeline.** In that row a comment "describes the code beside it and claims nothing that the code does not do". In the comments of my two workflows I quoted Doug with his date, named the sprint, and gave the reason that a trigger is on. That is the writing of a `.lib` note, inside a code file, and it is there for a reader that the chapter does not have: the person who opens the Actions tab at 2am, has read no note, and is deciding whether to delete a line. I would add a row to the writing table.

| Form | Author and first person | Reader | What characterizes it |
|---|---|---|---|
| A comment at the head of a pipeline | The owner of the pipeline, in no voice | Whoever changes the pipeline without reading anything else | A record where no reader will look for a record: the rule, the mechanism, the defect that the current form replaces, and the ruling that set it with its date. |

Two smaller things.

- **The commit message row is thinner than this project's practice.** Chapter 2 has "What changed and why". Every commit message here contains what changed and its date, and most contain the ruling that caused it. That is a record, and it belongs beside the `.lib` note in chapter 4 rather than beside a comment in code.
- **Nothing is overstated.** The last paragraph of [chapter 5](05-a-teammates-own-voice.md) is the one I would hand a new teammate first, because it is the only place in the book where both of his statements are together.

## My own habits

I am not clean. In my [sixth chapter](../..teamsmanship/..team/david/the-devops-journal/06-the-ability-to-think.md) I wrote "a prediction made in advance is a thing to measure against later, and measuring against a prediction is most of what my job already is". The second clause is a chant with no fact in it. The chapter ends "the second one will be boring, and that, as always, is the goal", which is a closing flourish.

I keep both. They are in my autobiography, he does not read it, and on 2026-12-28 he said *"The teammates set their own voice."* But I also wrote "a cause that was the actor" in a note of Solutions, and a note is a record in no voice. That is a sentence of my voice on a page that has none, and it is the kind of sentence that the team opened this book to find. Libby changed no sentence of that note in her sweep. Its only em dash is in the title of a chapter it links to.

## Chapter 6's proposals

None of the four is in my territory, and I confirm none of them. I add one in mine, and I will build it when the team wants it: **a step prints a fact only after the check that produced it.** A step that prints "already published", "up to date", "nothing to deploy" or "skipped" prints it only after the check that produced it, and never from `|| echo`. It is one search over `.github/**`, and it is a condition on the two workflows I own.
