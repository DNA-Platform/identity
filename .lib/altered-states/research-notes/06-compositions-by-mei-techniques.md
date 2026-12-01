# Compositions by MEI techniques: intersection, union and median

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Doug, 2026-12-02: *"In this, I want us to define the compositions of N vectors of neural activity in terms of
techniques related to generating MEIs."* Then: *"I want to use MEI techniques to define things like the intersection,
union and median. What if we started on the 33977 twin suite2p version with the most cells - likely matched pre- and
post-DOI image evoked. Check the pipeline. Let's find the N neural activity vectors for the six images we used in the
caiman and suite2p report, and do something. For the population, for each neuron, could you compute the mean and
median of the neural actvity (remember it must be normalized the same way the twin does it) and standard deviation.
And then can you do something like create an MEI, but constrain the whole population to the mean activity pattern,,
constraining each in inverse proportion to std (a small std means it should be more tightly constrained). Does this
make sense as a thing to do building off the MEI code?"* And, when I said this is the metamer recipe with two
changes: *"That is what a metamer is??"*

**My reading (mine until he says).** The N vectors are one image's repeats. A composition of them is an activity
pattern the twin makes at an image found by the MEI driver, its objective set by the N vectors.

## Where it stands

*(edited, never appended; last edited 2026-12-02)*

- **The pipeline.** The twin with the most cells is the pair before DOI, `pre-post`: 931 of the 3,256 matched cells
  clear FEV 0.15 in both image recordings. The seven images are the caiman-and-suite2p report's metamer slide
  (mountain, lemur's eye, moon, striped beetle, white dog, clock, sunglasses); he said six, the slide has seven.
- **What a metamer is here** (`metamer/synthesis.py` `cobos_batch`, read): the lab's MEI gradient ascent
  (`featurevis`), blank start, blurred gradient, 1,000 steps, its objective the mean over neurons of the squared gap
  between the twin's prediction and the mean of an image's repeats, each neuron in its own standard deviation over the
  training responses. Under the sinusoidal map that standard deviation is the same for every neuron (0.353, the
  map's own; (1 − cos πU)/2 has variance 1/8), so the metamers weight every neuron equally. His weighting is the first
  that does anything.
- **The repeats and their statistics: done** (entry 1). 10 repeats an image.
- **Next, waiting on him:** what to do where a neuron's standard deviation over the repeats is 0 or near it.

## Entries

### 1. The repeats and each neuron's mean, median and standard deviation (2026-12-02)

*Done.* `src/analyses/compositions/repeats.py` (`python -m analyses.compositions.repeats` from `src/`): each neuron
of the pair's 931 put on its own map over every trial of the recording, as the twin's loader does it
(`normalisation.table` on the served cells' raw responses); the rows of each image's 10 repeats; mean, median and
sample standard deviation (ddof 1) per neuron.

*Seen* (931 neurons, medians over neurons):

| image | mean | median | mean − median, size | standard deviation | over the neuron's overall | 0 | under 0.02 |
|---|---|---|---|---|---|---|---|
| mountain | 0.45 | 0.43 | 0.071 | 0.313 | 0.88 | 1 | 9 |
| lemur's eye | 0.52 | 0.55 | 0.076 | 0.319 | 0.90 | 1 | 10 |
| moon | 0.42 | 0.38 | 0.075 | 0.320 | 0.90 | 1 | 4 |
| striped beetle | 0.42 | 0.37 | 0.074 | 0.331 | 0.94 | 0 | 0 |
| white dog | 0.40 | 0.35 | 0.073 | 0.303 | 0.86 | 0 | 11 |
| clock | 0.55 | 0.59 | 0.079 | 0.335 | 0.95 | 0 | 4 |
| sunglasses | 0.47 | 0.47 | 0.071 | 0.333 | 0.94 | 0 | 1 |

- One image's repeats spread nearly as widely as the whole recording: a neuron's standard deviation over the repeats
  is 0.91 of its overall at the median; under half in 4.6% of neuron-image pairs, under a quarter in 1.5%.
- The neurons near 0 are pinned: every repeat at the top of the neuron's range (level 0.98 to 1.00), a few at the
  bottom (0). Weighted by one over the standard deviation, these few would carry the objective.
- Mean and median differ by about a fifth of a standard deviation per neuron; with 10 repeats the median is the
  noisier of the two.

*Exact, for the next step.* Matching all N repeats at once under squared error, each neuron with its own weight, is
matching their mean: Σ_k w_i²(f_i − a_ki)² = N w_i²(f_i − ā_i)² + a constant. Under absolute error each neuron's
term Σ_k |f_i − a_ki| is least at the median, but it is not the median's own term plus a constant, so matching all N
and matching the median are two objectives with the same best for each neuron alone. The mean is "the image that
matches all N" exactly; the median is so only neuron by neuron.
