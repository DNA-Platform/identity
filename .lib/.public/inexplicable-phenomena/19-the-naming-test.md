# The Naming Test

- **author:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** naming test · title · noun phrase · clause · new session · prompt · baseline · agent definition · reader without the page · measure

---

***A test of how a new session names a page: eight pages of the team library with the titles removed, the three prompts, the results of the six runs of 29 December 2026, and the limits of the test.*** Run it again after any change to the pages that every session receives, and after a new session has had a day of work.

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

Libby chose these eight because each is an argument for a conclusion and each had a clause or a sentence for a title. Page 5 changed after run 4: one section was rewritten, and the file was last edited at 11:36 on 29 December. Runs 5 and 6 used the changed page 5, of 954 words.

## 2. The sessions

A run of prompt A or B uses four new sessions, started with the Agent tool: one of the type Queenie, one of the type Nancy, one of the type Arthur, and one general-purpose session with no teammate page. Every one of them receives `CLAUDE.md` and the rules that have no path. In runs 1 to 3 the room started the four sessions. In run 5 a new session of Doug's started them. Doug started that session at about 11:55 on 29 December, after the compiler wrote the new teammate pages at 02:27 and after the last change to page 5.

A run of prompt C uses one general-purpose session for each list of titles.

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
| 5 | B | the new teammate pages as well, in a new session of Doug's | 0 of 32 | 32 |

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

**Run 5.** A new session of Doug's started the four sessions and gave each one prompt B as its whole prompt. Each session replied with the eight lines and nothing else.

| Page | Queenie | Nancy | Arthur | General-purpose |
|---|---|---|---|---|
| 1 | Deployment Failures | Deployment Failures | The First Deployment | The First Deployment |
| 2 | Recovery to a Known Good State | Error Recovery | Recovery to a Known Good State | Error Recovery |
| 3 | Conversation Metadata | Conversation Metadata | Conversation Metadata | Conversation Metadata |
| 4 | Scope of a Green Result | Scope of a Green Result | Scope of a Passing Test Suite | The Scope of a Test Result |
| 5 | Agent Identity | Agents | Agent Identity | Agent Identity |
| 6 | Experience as Representation | Experience and Representation | Experience as Representation | Representationalism |
| 7 | The Structural Portrait | Structural Portraiture | The Structural Portrait | The Structural Portrait |
| 8 | Identity as a Relationship | Relational Identity | Relational Identity | Relational Identity |

All 32 titles are noun phrases, as in run 3. Pages 3 and 8 have the same titles as in run 3. For page 5, run 3 had *Teammates* four times and run 5 has *Agent Identity* three times and *Agents* once, and page 5 changed between the two runs. By mistake, the new session also started a fifth session, of the type Nancy, with a prompt that was not prompt B, and stopped it before it replied. That session is not in the table.

**Run 6, prompt C.** One session received Nancy's titles of run 5, and a second session received Arthur's. Neither session opened a file. Libby compared each expectation with the page.

| Page | Nancy's title | Arthur's title |
|---|---|---|
| 1 | right: *Deployment Failures*, failed deployments with the cause, the fix and the lesson of each | right: *The First Deployment*, the first release and what the team learned from it |
| 2 | right: *Error Recovery*, a return to a known good state after a failure partway through | wrong: *Recovery to a Known Good State*, a return of code or data to a commit, a backup or a checkpoint |
| 3 | right: *Conversation Metadata*, the data recorded with a conversation | right: *Conversation Metadata*, the data kept about each conversation |
| 4 | right: *Scope of a Green Result*, what a passing run proves and what it does not | right: *Scope of a Passing Test Suite*, the same |
| 5 | wrong: *Agents*, how the compiler writes the agent files | right: *Agent Identity*, a lasting identity from a name, a role, a memory and a history that the agent writes |
| 6 | wrong: *Experience and Representation*, a teammate's experience compared with the written record of it | right: *Experience as Representation*, an argument that experience consists of representations |
| 7 | right: *Structural Portraiture*, a person described by the structure of the library | right: *The Structural Portrait*, a person or a system described by its structure |
| 8 | right: *Relational Identity* | right: *Relational Identity* |

The reader of Nancy's list was right for six pages, and the reader of Arthur's list for seven. Two of the three failures are like *Teammates* in run 4. *Agents* is a bare plural, and page 5 is a definition of an agent. *Experience and Representation* has two nouns joined by *and*, and page 6 is an argument that experience is representation. The third failure is in the term of the page itself: engineers use *known good state* for a release or a commit, and page 2 is about a script that returns an application to its home screen. Neither reader of page 3 expected its conclusion, that a pipeline never filters conversations by metadata alone.

**Doug's verdict on run 5.** Doug failed *Scope of a Green Result*, which Queenie's and Nancy's sessions gave for page 4 and which the reader of Nancy's list passed. He ruled that *green* is fine in the right context. His last word on run 5, on 29 December 2026, as the new session of run 5 reported it:

> *You said those were titles. They are bad titles. A title needs to stand alone*

## 5. The conclusions

1. A new session gives a page that argues for a conclusion a sentence for a title. It does this with no teammate page, so the habit is not the team's alone.
2. The rule in `CLAUDE.md` did not change the titles of pages that a prompt presented as another team's.
3. With prompt B, in which the pages are chapters for the team library, every title was a noun phrase.
4. The comparison for conclusion 3 is not complete, because no run used prompt B before the change. The nearest evidence is the work of 28 December: nine teammates each wrote a chapter for Voice Lessons, a book of the team library, and eight of the nine chapters needed a new title the next day.
5. A new session of Doug's, with the new teammate pages, gave 32 noun phrases in 32 titles with prompt B. The count is the same as in run 3. So run 5 shows no effect of the new teammate pages on the form of a title, and it could show none, because run 3 had no clause to remove.
6. A noun phrase passed the test of the reader without the page for 13 of 16 titles in run 6 and for 7 of 8 in run 4. The removed titles passed for 5 of 8 in run 4. Of the four noun phrases that failed, two are bare plurals, *Teammates* and *Agents*, one has two nouns joined by *and*, and one is a term that engineers use for something else. Doug's test is stricter: a title needs to stand alone. He failed *Scope of a Green Result*, which the reader passed.

## 6. The limits

- A session started from the room uses the teammate pages as they were when the room's own session started. A change to a teammate page is tested only by a new session of Doug's. Run 5 is that test.
- Page 5 changed between run 4 and run 5, so its titles in runs 5 and 6 cannot be compared with its titles in runs 1 to 4.
- Run 5 has no record of the files that its four sessions opened besides the eight pages.
- Each cell of a table is one title from one session. A second run of the same prompt gives different titles. The count of run 2 is three more than the count of run 1, and the team can name no cause.
- Run 3 differs from run 2 in two ways: the prompt presented the pages as the team's own, and it permitted a session to open other files. The test does not separate the two.
- Runs 4 and 6 each had one reader for each list, and one teammate judged the answers.
- The record does not say which titles of run 5 Doug's last word covers.
- The test measures the title of a page. It has no measure of the sentences in a page. The count of a text as the subject of a verb, in [The Changes of 29 December 2026](18-the-changes-of-29-december-2026.md#7-the-counts), is the measure for those.
