# One correction: a model of the data

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The idea

His words, in the order he gave them (2026-12-11):

> *"I want a super high resolution microscrope. SUrely you can find an analogy here right? Physicists probably do
> things like this. We need light to be the right brightness and color to train the twin optimally. Tje sinenorm only
> works if the value of the map remains constant"*

> *"And remember that I think we can use the twin to test the result. I want the result to be stationary."*

> *"I'm willing to assume a neuron is stationary if it helps make a correction"*

> *"Good I would prefer one correction. So maybe in the book, replace envelope correction with a more sophisticated
> model of the data, that is wholistic right? And it needs to be applied to spontaneous because we are showing the same
> thing over and over so drift is expected due to sensitization of some sort"*

> *"So rewrite that chapter about the envelope, talk about just improving this correction, and let's come up with a
> model and a process. We can make this model a part of the result right? Actually, we just want to train the model on
> DOI- because we expect drift in DOI+ due to the DOI. The drug doesn't last forever"*

My reading (mine): the floor (chapter [2](02-cleaning-the-lens-the-floor.md)) was the first step of a calibration. This
chapter makes the calibration one model of how the recording is made. It is learned where nothing should change, before
DOI, and applied everywhere. Its parameters are part of the result.

## Where it stands

**Status:** building

What the floor leaves, measured on 2026-12-11 from stored arrays (every responsive unit, each over its own mean):

| recording | wander of the median cell, by minute | the same trials shuffled in time |
|---|---|---|
| images before DOI | 0.052 | 0.024 |
| spontaneous before DOI | 0.039 | 0.018 |
| spontaneous after DOI | 0.047 | 0.023 |
| images after DOI | 0.055 | 0.032 |

- About two-thirds to four-fifths of the wander follows time, not which images were shown.
- Before DOI, the same test images (each image's own mean taken out) evoke 11% less in the last ten minutes than in
  the first, in every one of the four fields. This follows each field's measured light: the light falls by about 14%,
  and r over minutes is +0.55 to +0.63.
- After DOI the light barely moves within the recording (0.74 → 0.71), and neither do the responses.
- There is no measurable carryover from one trial to the next: a trial's leftover correlates with the trial before as
  much as with the trial after.

The model is being built as
[stationary.py](../../../src/analyses/digital-twin-resolution/stationary.py), with its pages in the floor report's own
figures. Nothing from it has run yet.

## The account

### The model

For each cell c in field f, at each moment t, in each recording:

```
x_c(t) = floor_c(t) + gain_f(t) · s_c(t)

floor_c(t) = a_c · L_f(t)
gain_f(t)  = (L_f(t) / L_ref)^β · drift(t)
s_c(t)     = (x_c(t) − floor_c(t)) / gain_f(t)
```

- `x`: the events as the lab stored them
- `L_f`: field f's measured light (the lab's MeanIntensity through Suite2P's baseline,
  [light_ruler.py](../../../src/analyses/digital-discriminant-twin/light_ruler.py)), over its value at the start of the day
- `a_c`: the cell's floor, per unit of light; the floor report found each cell's floor follows its field's light
- `β`: how much responses scale with the light; Suite2P's FAQ divides by F0, which is β = 1
- `drift(t)`: the slow change over minutes that the light does not explain, his *"sensitization of some sort"*
- `s`: the corrected signal, what the twin is trained on

In words: subtract the dark (the floor), divide by the flat (the gain). Both come from the field's light, so the floor
and the gain are one calibration, not two corrections.

### Learned before DOI only

- **Every parameter** (`a_c`, `β`, `drift`) is fitted on the recordings before DOI. The image recording's 100 test
  images, each shown about ten times across the recording, are the standards: their true responses are assumed
  constant (*"I'm willing to assume a neuron is stationary"*).
- **The same law, with the same sign,** is then applied to all four recordings, through each one's own measured light
  and its own minutes.
- **What the model leaves after DOI over time is not drift.** It is the drug's course: *"The drug doesn't last
  forever"*. That residue, and the model's parameters, are part of the result.

### What physicists do, and how it maps (mine)

- **Flat-field correction (microscopy):** subtract a dark frame, divide by a flat. Here the dark is the floor and the
  flat is the gain, varying over time rather than across the image.
- **Standard stars (astronomy):** the atmosphere dims every star in a field by one changing factor. Standards of known
  brightness are observed through the night, the dimming law is fitted on them, and it is divided out of every target,
  including targets seen only once. Here the test images are the standards, the field's light is the airmass, and the
  spontaneous recordings are the targets with no standards.
- **Radiometric calibration (photography):** a camera's response curve is fixed; each photo's exposure is not. Both are
  recovered together from repeated photos of a still scene. Here the sinenorm's table is the fixed response curve, and
  his sentence is the photographers' rule: *"Tje sinenorm only works if the value of the map remains constant"*.

To fetch, at Doug's word (not in the library, unread): Debevec & Malik 1997, *Recovering high dynamic range radiance maps
from photographs*; Mitsunaga & Nayar 1999, *Radiometric self calibration*.

### The process, round by round

1. Fit the model on the recordings before DOI.
2. Correct all four recordings.
3. Test:
   - **held out:** fit on half the test images; the other half's leftover by minute must be as flat as shuffling the
     trials in time makes it;
   - **the twin** (DOI−, the usual sinenorm): trained on the corrected data, its leftovers by minute must be flat before
     DOI (*"I want the result to be stationary"*);
   - the lab's oracle and FEV, beside the floor alone;
   - the floor report's figures, recording by recording.
4. Train the twin on the corrected data; look at its metamers; the standard figure (chapter
   [17](17-quantifying-the-microscope.md)).
5. Change the model, and go again.

## How it came about

- **2026-12-09, the floor** (chapter [2](02-cleaning-the-lens-the-floor.md)): Suite2P's missing baseline step,
  subtracted. That is the dark step alone.
- **2026-12-10, his flat envelope:** each sample moved by the linear map that puts its upper and lower Hilbert
  envelopes on their averages.
- **2026-12-11, the sinenorm swap:** the analytic signal's amplitude replaced by its average, then back through the sine
  table. It only re-ordered each neuron's own values: *"I said to average the amplitude but we didn't adjust the height
  of the signal"*.
- **His envelope chain** (chapter [27](27-the-sinenorm-and-its-way-back.md)) was built as a way to compute the
  envelope, then set aside with a running mean: *"That's not a solution to an envelope correction"*.
- Then: *"I specified it wrong. Look at the algorithm we have. Correct it as you see it"*, and the physics analogy, which
  led to one model.

## Potential, and what could break it

**What it could add:** stationary data is what the sinenorm needs, so each neuron's map means the same thing at every
minute. A twin trained on such data should hold its images better in single trials.

**What could break it:**

- **The light is not a pure lamp reading.** MeanIntensity is the field's own fluorescence, which includes its activity.
  The ruler uses its slow baseline, which limits this but does not remove it.
- **Stationarity before DOI is an assumption.** If the neurons adapt over the recording, `drift(t)` absorbs it as if it
  were the instrument.
- **Extrapolation after DOI.** Before DOI the light ran from about 0.97 to 0.84 of its start; after DOI it sits at about
  0.71 to 0.75, outside that range. The law is applied where it was never fitted.
- **One slow term for every recording.** Applying `drift(t)` to each recording's own minutes assumes sensitization
  starts again with each recording.
- **Behaviour is evidence, not confound.** The model holds only the light and one smooth term, so the animal's state
  stays in the signal.
- **DOI and time are confounded by design** (chapter [15](15-time-and-doi.md)). Fitting before DOI only keeps the drug's
  own course out of the correction, but cannot separate it from anything else that changes after DOI.

## Results

The measurements above, of what the floor leaves. None from the model yet.

## What it rules out, and what it does not

- **It rules out** treating the floor alone as the correction: the light's gain is still in the data.
- **It rules out** carryover from the previous trial as a cause of the wander.
- **It does not yet decide** whether the slow loss before DOI is the light alone or also the neurons. The model's
  residue after fitting the light tells that.

## Next

1. The model's first round on the box, with its pages in the floor report's forms (stationary.py).
2. Then the report in caiman-and-suite2p for the one correction, built like the floor's.
3. Then the twin trained on the corrected data: its leftovers, its metamers, and the standard figure.
