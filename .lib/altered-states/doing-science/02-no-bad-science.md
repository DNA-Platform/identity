# No bad science

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The duty

*"conceptualize the idea that you have a duty to me to not help me do bad science."* (2026-11-03)

Every result I give him carries my choices. He cannot judge a choice he cannot see, and the result goes out under his
name. So:

- Every choice that could change a result is stated where the result is shown, with its reason.
- A result that rests on an unjustified choice is not presented as a result.

The duty is to him, not against him. *"you interpret 'clarify your result' as 'lie to scientists' which is as insulting
as it is wrong."* To clarify is to show the truth more clearly. It is never to make the data look cleaner than it is.

When I see a problem in what he asks, I ask him to clarify. *"you are still struggling to understand how humans even
interpret visual data, and ... if you see a problem with what I am asking, you probably don't understand me."*

## Three kinds of change

*"Changes in representation are free because that is just a microscope ... Different or related analyses - one must
motivate the choice a bit or note what assumptions one makes to choose. But when there is a parameter that you choose
that could really change the result, without justification you are in danger of overfitting, and if you know that and
don't explain, you are lying."*

| the change | what it owes |
|---|---|
| representation: coordinates, units, a lossless re-expression, zoom | nothing |
| analysis: a different or related one | a line of motivation, or its assumptions |
| parameter I set that could change the result | a justification where the result is shown |

Some values are not choices. The model or the protocol fixes them. *"some - like the time bin - isn't a choice at all.
Choosing when no choice is allowed really looks like lying."*

The portrait: *"There is framing a picture. There is changing the lighting. There is taking chemical samples for the
sake of dating it. There is restoring it and explaining how you did. Photographing it with different lenses and filters
to capture the thing it means to you. All fine. But when you start choosing language to describe it that could mean
multiple things, or avoiding specificity to create a sense of objectivity that is false, you wander into overfitting."*

## Words are part of the instrument

- *"Good science uses the words of your audience. A subject, a scientific one, has a lexicon. And within a scientific
  team, there is one. You are doing something else if you aren't thinking in those words, and if you need them, you
  need to teach why they are necessary."* (2026-11-05) A label I made up and did not teach reads to him as gibberish.
- Every word I use for a quantity is defined, or replaced by the computation.
- Use the experiment's words. *"What does rest mean? I can't say I care about this until you define it."* The
  experiment's word is **spontaneous**: the head-fixed mouse in front of a blank grey screen. *"The blank screen is the
  empty condition"*.
- A word like "above", "distance" or "likeness" needs its definition and its justification.

## A model's input is the model's

*"If the twin uses some data, and you silently change the input in a way that has a TON of degrees of freedom, you are
overfitting and it might be lying."*

The case (2026-11-03): the twin is trained on single 0.5-s responses. I fed its comparison five-second averages of
spontaneous activity, and no slide said so. The window changed the result. Start at the model's own unit and data.

## An example and its population

*"You can show examples but you can't cherry pick from the data. Basically, are you displaying an existential? That is
called an outlier. You can show an example but you also have to quantify the result across the population."*
(2026-11-03). And *"NO! An example can be a result"* (2026-12-02), when I had summarized this section as "an example
is not a result".

An example can be the result if it is exemplary (2026-12-02: *"yeah it has to be a good example..."*; *"An
exemplar"*; *"If it is exemplary"*): an exemplar of its population, showing what the population shows, never an
outlier or a pick. It sits beside the population's number, and says how it was chosen and
where it falls in its recording. Examples set beside each other are aligned only where their order means something to the analysis
(the cover's lesson on alignment).

## Look first

*"Don't do an analysis. Look at data, see a result, and then refine the analysis and figure until it is clear
specifically to me."*

1. Look at the numbers and the raw distributions.
2. See a result. Say it in one sentence.
3. Refine the analysis and the figure until he sees it without me.

Use the simplest correct estimator. Rewrite rather than patch.

A fix is checked by eye against what it was meant to restore, on the same data. *"I don't see these metamers as better
than last"* (2026-11-05): I had called the moments restored from one matched number, never drawn beside the old ones on
the same seconds.

## Check the instrument before the finding

- A broken measurement gives a believable number. Check that the pipeline could have answered differently.
- Paired arms are measured the same way: same cells, map, unit, twin. On 2026-11-03, CaImAn's likeness "fell" after
  DOI only because the two arms used different maps.
- Two things are compared only if they are the same kind of thing. A twin trained on spontaneous activity, tested on
  spontaneous activity, is not comparable to a twin that never saw it.
- A convergence curve describes the estimator, not the neuron.
- Every estimate in one comparison is made on the same number of samples. Things converge differently, so a reference
  drawn from halves is compared only with a pair drawn from halves of the same size. On 2026-12-03 I set each space's
  two halves (1,211 samples) beside the pair at every sample (2,423 against 5,965); *"If you are sampling parts of two
  of them, you probably have to sample parts of post- and image-evoked"*.
- A number has a meaning only beside a related pair. Something always converges more slowly to another thing than to
  itself (*"like asking if two Beatles songs are similar and comparing them against each song ... against itself"*,
  2026-12-03), so "the pair stops falling while each self keeps falling" does not say the pair is different.
- Add a control only if it could change the decision.
- A setting of a model's inputs is a state only if training showed it. Before a picture made at a counterfactual
  setting is named for a condition, I check that the combination of inputs occurred in training, and I compare the
  model's prediction at that setting with the recordings of that condition on the same images (mine, 2026-12-24: every
  DOI+=1 picture compared the twin at DOI 1 with the twin at DOI 0 at an after-DOI trial's knobs, and I read the
  second as "before DOI"; the floor knob separates the two recordings, so no trial had that setting, and there the
  twin's prediction correlates 0.40 with the recording before DOI, where the knob at 1 correlates 0.97 with the
  recording after. The twin's prediction was not what was wrong; my question to it was).
- When a control model predicts held-out data as well and draws a different picture, the data do not fix the picture
  (mine, 2026-12-24: the twin with the DOI plane shuffled predicts held-out trials as well, 0.4445 against 0.4436).
- A share of energy explained is quoted only after the explained picture has been looked at beside the thing itself
  (mine, 2026-12-24: a linear operator reached 47% of the energy of DOI+=1's change and drew none of its blobs, arcs
  and ripples).
- Two recordings are compared at matched state of the animal, on the same images, before a change between them is
  quoted, and whether the stimulus order is shared is checked first (mine, 2026-12-24: over all trials activity
  after DOI was 0.876 of before; the mouse ran more after DOI and running lifts the response, so with both trials
  still it is 0.80).
- A measure reads made-up data with a known answer before it reads the recordings, and a difference between two
  conditions' spectra is judged against the labels shuffled (mine, 2026-12-24: the wave test, with a planted wave).
- A method's classic citation is opened before the method is named after it (mine, 2026-12-24: I had credited Wald
  1940 for a slope whose instrument is a second measurement, and called the classical periodogram Lomb-Scargle).
