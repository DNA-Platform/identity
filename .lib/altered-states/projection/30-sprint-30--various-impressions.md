# Sprint 30 — Various impressions

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-19: *"keep working on the theory paper and EM. Let's write a sprint... The goal of this sprint is to explore the varied
metamers, which should be unique to the seed. We will make 5 populations of them and use them together. Compute them, show me examples, how
you quantify their angle in terms of what the VEI authors used as metrics. And then let's look at them. Make me a report in
reports/photographing-experience titled various-impressions. Link to your theory paper, present the algorithm and keep the paper up to date
and then show examples to characterize the variety - the set of impressions generated and how they are quantified"*.

## What the collection is (Doug, 2026-12-19, as the sprint began)

*"start a new sprint, and write down notes about keeping the theory paper in sync with the report, exploring various metamers and how they
are different from VEIs, creating them from the remembered impression and the seed, and characterizing them visually, qiuantifying how they
related to their initial impression. We can think of the other as the thing you build as you experience something. You pay attention, micro
saccades, exploring it from different angles. We'll name that but that is what we are building. The collection of impressions represents
that"*.

- **The collection is the object.** Not any one picture in it, and not their average. It stands for what is built while something is being
  experienced: attending, small movements, the same thing from different angles.
- **It has no name yet.** Doug will name it with me. Until then: *the collection of impressions*. No name of mine goes in the report or the paper.
- Microsaccades are his picture of the process. No recorded eye position is used anywhere.

## Notes to work by

- **The paper and the report say the same thing.** Any change to the algorithm, a measure or a number goes into both in the same sitting. The
  report links to the paper; the paper's numbers are written from the same saved file the report reads.
- **How they differ from VEIs** is a page of its own in the report and a table in the paper: what each starts from, what it must keep, what it
  must differ in, and what holds it.
- **Made from two things only:** the remembered impression (one trained trial, started at its photograph) and one seed. Each seed makes its own
  collection from its own impression.
- **Characterized by eye first.** Whole pictures, large, one impression beside its own variations.
- **Then measured against the impression they came from:** how far each strays (the angle), how unlike one another they are.

## What is asked

1. Five populations of varied metamers of one remembered impression (the airplane), one population a seed, kept apart and labelled.
2. Their angle, said in the measures of Ding et al. 2026: the share of the best response kept (85%), the distance between pictures (the
   diversity index), the likeness of the cells' answers (representational similarity).
3. Whether a population is its seed's own.
4. The report [various-impressions](../../../src/reports/photographing-experience/.cover.md): the algorithm, examples, the measures, a link to the paper.
5. The paper, [The Remembered Impression](../../theory/the-remembered-impression/main.tex), kept up to date with it.

## Where it stops

At the report. Then we look at it together. Not in this sprint: adding the drafts as waves, any upsampling, any network taught on them, Guth,
DOI. (*"no more long runs"*, the same day.)

## Where things stand (2026-12-19, the exploring done; halted for Doug)

His scope for this run: *"study the VEI code, ask yourself what they are doing ... Have an answer for different ways we can pull out the various
impressions"*; *"Use VEI literally, as inspiration, and ask your self about my moving an image through space changed by gradient in a way that is
noise free"*; *"Stop after you have explored different ways of generating a variety"*. Of the cells-apart pictures (33 and 87 degrees): *"Those look
pretty good"*.

All on seed 0, the airplane. Code: [varied_metamers.py](../../../src/analyses/the-remembered-impression/varied_metamers.py),
[noise_or_step.py](../../../src/analyses/the-remembered-impression/noise_or_step.py),
[ways_round.py](../../../src/analyses/the-remembered-impression/ways_round.py). Results on the run branches `run-20261219-1426-noise-or-step` and
`run-20261219-1431-ways-round` (pushed, not harvested). Pictures: `pages/one-at-a-time/various-impressions-seed-0-*`, `ways-round-seed-0-*`.

- **What the VEI code does** (`cajal/microns-vei-2025`, `deis_reconfigured.py`, `DEI.make`): a picture is a point, one axis a pixel. Two pulls: the gradient
  of one cell's response, only for a picture below 85%; and the closest two of the set (the MEI counted among them) straight apart. Gradient blurred, mean and
  contrast reset, every step. No direction is chosen. The two-number version (Methods, after Baroni et al.) was not found in the published code.
- **The noise only breaks the tie.** None: the twenty copies never part. From the twin's own directions instead, the cells-apart set keeps 92% of the same
  variety in the answers (another draw of noise: 90%). Pushed apart in pixels, chance decides more: another draw shares 31% on the page, 66% in the answers.
- **The twin's answer is steep in few directions**: 2 hold 18% of all its movement at the impression, 10 hold 48%, 50 hold 84%.
- **Of each way's variety in the answers, the share inside the cells-apart set (32 degrees):** round two directions 91%, attending 87%, uphill 86%, the image
  moved a little 38%.
- **Moving:** a slide of 0.3 to 0.9 of a pixel, by direction, is already 32 degrees.

**Wrong turns.** The light's law as the only hold gives broad shades (half of it overall brightness). By that law every picture in this exploration but those is
almost impossible, so the paper's law and these pictures disagree: open. The canvas ran to black and white at the rim and never reached its angle: not a fair trial of it.

**Not done:** the five populations, the report, the paper. **Not checked:** whether the ripples are this animal's or the network's own (lens.py's weave of about
7 pixels stayed when the cells were shuffled).
