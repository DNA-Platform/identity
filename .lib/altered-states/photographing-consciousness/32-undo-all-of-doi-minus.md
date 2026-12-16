# Undo all of DOI-; what remains is the point

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Why this essay

Doug, 2026-12-16, about 06:35, after I had again offered the design's own mechanisms as risks: *"Every time you offer a
concern, it is the point. That is far apart"*; *"Why don't you write an essay on the purpose of this experiment, what a
positive result is, and how we have engineer this to hopefully get at it. We want to UNDO all warping from DOI-. If
anything remains that is exactly the poijnt"*.

The experiment and its engineering are his ([chapter 31](31-the-metamer-anomaly-detector.md), *Whose idea*). This is
my account of them, written to be on one page with him.

## The purpose

We want a photograph of what DOI does to what the mouse sees.

A metamer of activity after DOI, read through the twin at DOI 0, is that activity rendered by the sober visual system:
*"what the metamer looks like from the perspective of the brain, which didn't magically reconfigure itself for DOI"*
(his, 2026-12-14). It is the right picture to look at, but it is seen through a lens with its own aberrations.

Even before DOI, a single trial's metamer is not the photo. The twin renders it with strokes in place of texture, its
own contrast, its own warps, and noise where the cells are blind. None of that is the drug. It is the instrument.

So the experiment is a correction:

1. **Learn the instrument's aberration from DOI- alone.** Every way a DOI- metamer departs from the photo (warp, stroke,
   contrast, noise) is normal for this lens.
2. **Undo all of it.** A corrector trained only on DOI- carries every DOI- metamer back to the photo, as exactly as it
   can.
3. **Run the same corrector on DOI+.** Everything DOI+ shares with DOI- is undone with it.
4. **Whatever remains is what DOI did.** It is drawn on the photo itself, so it is a photograph: the hallucination.

This is anomaly detection in its own terms. DOI- is the normal; the photo is the pseudo-healthy reconstruction; DOI+ is
read through the corrector, and what it cannot restore is the anomaly.

## What a positive result is

- **DOI- comes back as the lemur**, on the trials it trained on and on the two whole trials it never saw. This is the
  calibration: the lens corrected. The held-out trials show the correction is learned for DOI- activity, not stored
  for particular trials.
- **DOI+ comes back nearly photorealistic, and not quite the lemur.** It should look like a hallucination looks: the
  real scene, still recognisable, worked over. The face bulges, shifts or breathes; ripples, lattices and swirls ride
  on the fur; edges sharpen. These are geometric distortions and overlaid patterns, on a crisp picture.
- **The remainder is the trial's own.** It agrees across the five seeds and across the restoration's starts, and it
  varies from trial to trial as the activity does. Then it belongs to the activity, not to a network.
- **The remainder is absent from DOI-.** The held-out DOI- restorations, read the same way, do not show it.

The other outcomes, said plainly:

- **DOI+ also comes back as the exact lemur.** Through this lens, DOI+ activity carries no distortion beyond DOI-'s.
  That is a real result, not a failure of the method.
- **A remainder that does not agree across seeds or starts.** Then it is not yet a photograph of anything.

## How it is engineered to get there

Every piece exists to undo DOI- completely and nothing else:

- **The base: DOI- metamers that hold the image.** The report's recipe (Cobos's, from the grey blank), the five seeds
  together, on one grey axis, where DOI- single trials keep the lemur's dark surround and eye and DOI+ ones break.
  Trials are averaged in activity space over every subset of eight, so every DOI- activity the photo evoked is a start.
  The edges of every axis were looked at and confirmed by his eye. A corrector can only restore what is held.
- **The gradient, about 80%: the TV-L1 morph from each DOI- metamer to the photo.** It is the interpolation our ruler
  measures, and it placed halfway pictures halfway (chapter 30). It shows the corrector, state by state, how every DOI-
  warp and stroke is undone: *"We have to guide the gradient smoothly to the right answer. That is the only way we
  will see anomalies"*.
- **Innovation, about 20%: DOI-'s own variety.** Each seed alone and the knobs near the photo's own settings, so the
  corrector undoes all of DOI-'s warping, not one rendering of it. Anything that lost the image was left out.
- **The model: Guth, Kadkhodaie & Simoncelli's grey ImageNet denoiser.** Trained on a million grey photos, it already
  knows what a photo is. Fine-tuned by inversion by direct iteration (Delbracio & Milanfar 2023) on the morph paths,
  it learns to carry any DOI- state to the lemur in small steps.
- **Memorising the lemur is wanted.** The corrector should know this photo exactly, so its output is crisp. Then what
  it cannot bring back to the lemur from DOI+ stands out as an artifact in an otherwise crisp picture, his prostate and
  tumour: *"Don't you want your tumor detector to memorize what the prostate looks like so that when it inverts one
  with the tumor you are sure to get an artifact in an otherwise crisp picture?"*
- **DOI+ is never trained on.** It is read at DOI 0, through the same twin and the same corrector, unfocused and
  uncalibrated: DOI- is the lens, DOI+ is read through it ([the microscope](01-the-microscope.md)).

## How we will know the instrument works, before reading DOI+

These are checks that the corrector does what it was built to do, read at every level of training (20 steps, 300,
2,000), never reasons to doubt the design:

- **It restores the photo.** DOI- training and held-out metamers come back to the lemur, by eye and by the ruler.
- **It acts on its input.** Another photo's metamers, given to the lemur's corrector, come back as something of their
  own; planted discs and planted local warps unlike anything DOI- does come back larger the larger they were planted.
  An instrument that passes these will show DOI+'s remainder if there is one.
- **The ruler reads the remainder.** Carried onto the photo by TV-L1, each restoration gives how far (the geometry
  that remains) and what it leaves (the patterns that remain), DOI+ against the held-out DOI-.

## What I had wrong

I kept naming the design's mechanisms as risks: that the morphs undo warps, that the corrector memorises the lemur,
that DOI- comes back as the photo. Each of those is the point. The only open question is the result.
