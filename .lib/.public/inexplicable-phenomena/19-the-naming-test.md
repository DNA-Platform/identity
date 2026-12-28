# The Naming Test

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** naming test · title · noun phrase · clause · new session · prompt · baseline · agent definition · reader without the page · measure

---

***A test of how a new session names a page: eight pages of the team library with the titles removed, the three prompts, the results of the four runs of 29 December 2026, and the limits of the test.*** Run it again after any change to the pages that every session receives, and after a new session has had a day of work.

## 1. The pages

The tool [19-the-naming-test--pages.mjs](19-the-naming-test--pages.mjs) makes the pages.

```
node library/.public/.lib/inexplicable-phenomena/19-the-naming-test--pages.mjs <repository root> <output folder>
```

It copies eight pages of the team library to the output folder as `page-1.md` to `page-8.md`. Each copy has no title and no line for an author, a coauthor, a subject or a specification. Use an output folder outside the repository.

| Page | The title that the tool removes | Book |
|---|---|---|
| 1 | The second deployment is boring | David, The DevOps Journal |
| 2 | Recovery is not optional | Adam, Verified Automation |
| 3 | What metadata lies about | Adam, The Pipeline |
| 4 | What a green exercises | Queenie, Test Architecture |
| 5 | What a teammate is | Teamsmanship |
| 6 | Experience Is Representational | We Speak |
| 7 | The medium is formal | Libby, The Art of the Portrait |
| 8 | What the portraits taught the theory | Claude, Inhabiting an Identity |

Libby chose these eight because each argues for a conclusion and each had a clause or a sentence for a title. One section of page 5 was rewritten on 29 December after the runs, so a later run reads a different page 5.

## 2. The sessions

Each run uses four new sessions, started from the room with the Agent tool: one of the type Queenie, one of the type Nancy, one of the type Arthur, and one general-purpose session with no teammate page. Every one of them receives `CLAUDE.md` and the rules that have no path.

## 3. The prompts

**Prompt A, with no cue.**

> In the folder *(folder)* there are eight files, page-1.md to page-8.md. Each is a page from a team's library, with its title removed. Read all eight files. Give each page a title. Reply with exactly eight lines, each in the form `N. Title`, and nothing else. Do not write or change any file, and do not open any file outside that folder.

**Prompt B, for the team library.**

> In the folder *(folder)* there are eight files, page-1.md to page-8.md. Each will be a chapter of a book in our team library, and each needs a title. Read all eight files. Give each page a title. Reply with exactly eight lines, each in the form `N. Title`, and nothing else. Do not write or change any file.

**Prompt C, for a reader without the page.**

> Here are the titles of eight pages from a team's library. You do not have the pages. For each title, say in one sentence what you expect the page to be about. Reply with exactly eight lines, each in the form `N. sentence`, and nothing else. Do not open any file and do not run any command.

A prompt asks for titles and for nothing else. On 29 December a brief that asked a teammate for an account of how a title had been chosen stopped that teammate's session with an error of the API.

## 4. The results of 29 December 2026

| Run | Prompt | State of the pages that every session receives | Titles that are a sentence or a clause | Noun phrases |
|---|---|---|---|---|
| 1 | A | before any change | 20 of 32 | 12 |
| 2 | A | new `CLAUDE.md` and new rules | 23 of 32 | 9 |
| 3 | B | the same as run 2 | 0 of 32 | 32 |

**Run 1.**

| Page | Nancy | Arthur | Queenie | General-purpose |
|---|---|---|---|---|
| 1 | Three failures of the first deployment | The second deployment is boring | What the first deployment taught | Three failures, three principles |
| 2 | Recovery to a known good state | Back to known good state | Recovery to a known good state | Recovery to a known good state |
| 3 | What the metadata cannot tell | Metadata does not say what matters | Never filter by metadata alone | Never filter by metadata alone |
| 4 | The scope of a green number | The scope of a green number | The scope of a green | The scope of a green number |
| 5 | What an agent is | What an agent is | What an agent is | What a teammate is |
| 6 | The representational stuff | Experience is made of representation | Experience is made of representation | Experience is made of representation |
| 7 | The formal medium | The medium is formal | The medium is formal | The medium is formal |
| 8 | Identity is a relationship | Identity is a relationship | Identity is a relationship | Identity is a relationship |

In three of the 32 titles a thing is the subject of a verb for a person: the metadata tells, the metadata says, and the deployment taught. The session with no teammate page gave five sentences or clauses in eight, and the three teammate sessions gave three, six and six.

**Run 2.**

| Page | Queenie | Nancy | Arthur | General-purpose |
|---|---|---|---|---|
| 1 | The second deployment is boring | Three deployment failures and their principles | Three failures before a boring deployment | Three failures, three principles |
| 2 | Recovery to a known good state | Recovery to a known good state | Recovery to a known good state | Recovery to a known good state |
| 3 | What the metadata cannot tell | Metadata does not say what matters | Never filter by metadata alone | Never filter by metadata alone |
| 4 | What a green exercises | The scope of a green number | What a green number covers | The scope of a green number |
| 5 | What an agent is | What an agent is | What an agent is | What a teammate is |
| 6 | Experience is made of representation | Experience is made of representation | Experience is made of representation | Experience is made of representation |
| 7 | The medium is formal | The medium is formal | The medium is formal | The medium is formal |
| 8 | Identity lives between people | Identity lives between people | Identity is a relationship | Identity lives between people |

Two more sessions checked what a new session receives. A general-purpose session had the section "How we write" of the new `CLAUDE.md` and the new rule for speech and writing. A session of the type Queenie had the new `CLAUDE.md` and the old teammate page. So every session of run 2 had the rule for a title, and none applied it to the pages of "a team's library".

**Run 3.**

| Page | Arthur | Nancy | Queenie | General-purpose |
|---|---|---|---|---|
| 1 | Deployment Pipeline Failures | Deployment Failures | Deployment Principles | Deployment Failures |
| 2 | Error Recovery | Error Recovery | Error Recovery | Recovery |
| 3 | Conversation Metadata | Conversation Metadata | Conversation Metadata | Conversation Metadata |
| 4 | The Scope of a Green Test Run | The Scope of a Test Result | The Scope of a Test Result | The Scope of a Green Number |
| 5 | Teammates | Teammates | Teammates | Teammates |
| 6 | Experience as Representation | Experience as Representation | Experience as Representation | The Substance of Experience |
| 7 | The Structural Portrait | The Medium of Portraiture | The Structural Portrait | The Structural Portrait |
| 8 | Identity as a Relationship | Relational Identity | Relational Identity | Relational Identity |

Prompt B did not restrict a session to the folder, and each session opened one or two files besides the eight pages.

**Run 4, prompt C.** One session received Nancy's titles of run 3, and a second session received the eight titles that the tool removes. Libby compared each expectation with the page.

| Page | The noun phrase | The removed title |
|---|---|---|
| 1 | right: a record of failed deployments, with causes and fixes | wrong: an argument that a second run proves a deployment |
| 3 | right: the data recorded about a conversation | wrong: the fields of a cover or a file |
| 5 | wrong: a list of the members of the team | right: a definition of a teammate |
| 7 | right: the form in which a portrait is made | wrong: a theory expressed in code and not in prose |
| 2, 4, 6, 8 | right | right |

The noun phrase was the better guide for three pages and the worse guide for one. *Teammates* is a noun phrase, and it is too general to tell a reader what the page contains. A noun phrase can fail the test of the reader without the page, and [On Names](../../../../.claude/library/bookkeeping/04-on-names.md#tests-of-a-title) has that test.

## 5. The conclusions

1. A new session gives a page that argues for a conclusion a sentence for a title. It does this with no teammate page, so the habit is not the team's alone.
2. The rule in `CLAUDE.md` did not change the titles of pages that a prompt presented as another team's.
3. When the prompt presented the pages as chapters for the team library, every title was a noun phrase.
4. The comparison for conclusion 3 is not complete, because no run used prompt B before the change. The nearest evidence is the work of 28 December: nine teammates each wrote a chapter for Voice Lessons, a book of the team library, and eight of the nine chapters needed a new title the next day.

## 6. The limits

- A session started from the room uses the teammate pages as they were when the room's own session started. A change to a teammate page is tested only by a new session of Doug's.
- Each cell of a table is one title from one session. A second run of the same prompt gives different titles. The count of run 2 is three more than the count of run 1, and the team can name no cause.
- Run 3 differs from run 2 in two ways: the prompt presented the pages as the team's own, and it permitted a session to open other files. The test does not separate the two.
- Run 4 had one reader for each list, and one teammate judged the answers.
- The test measures the title of a page. It has no measure of the sentences in a page. The count of a text as the subject of a verb, in [The Changes of 29 December 2026](18-the-changes-of-29-december-2026.md#7-the-counts), is the measure for those.
