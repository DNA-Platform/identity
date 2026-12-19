# Sprint 31 — Wave Function Photography

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

Read [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy) first. Comes from [Sprint 30](30-sprint-30--various-impressions.md).

## The goal (Doug, 2026-12-19)

*"We are going to explore these two paths, see if we can create an overlapping dataset for them to use, explore resolution, formally justify how we read the twin (research, serious math,
thoughtful adaptation of technique) because otherwise we will fail to get resolutoon. WE need to prove that we will. And the goal is to generate two large images, one for each technique and
compare. Also, run both through your lasts nights denoiser too."* Then: *"But the denoiser as an option. We see both"*; *"And as a last step only"*.

**So at the end there are four pictures:** wavelets and ptychography, each without and with the denoiser. The denoiser touches nothing before the last step.

## Where things stand (2026-12-19, evening)

Seed 0, the airplane. The mathematics is in [the theory paper](../../theory/the-remembered-impression/main.tex), section *Two readings of one set of looks*. Pictures:
[pages](../../../src/analyses/the-remembered-impression/pages/wave-function-photography/).

| Question | Answer | How we know |
|---|---|---|
| Do wavelets lose anything? | No | Exact (tight frame). On the airplane: energy to 3e-7, round trip to 8e-6. |
| Is ptychography's data wavelets? | Yes, if the window is one size for every wave | The same sum. deepinv and Pty-Chi agree with it to 2e-15. |
| Does ptychography work here? | Yes, on a wave we made | Both libraries; the overlap must be about 0.6 or more; no overlap (control) fails. |
| From pyramid wavelets' strengths? | Not well: 38% of the contrast off | One try, one algorithm. |
| Does the twin give a phase or a strength? | Small changes a phase, large ones a strength | At the tail, 4-pixel waves: 96% phase at 1% of the range, 71% strength at 8%. |
| Can the gradient be trusted? | Up to about 1% of the range | Off by 2% there at the tail, by 46% at 8%. Up to 11% off in open sky. |
| How many attended looks for half of the airplane? | 130,000 for 4-pixel waves; 10 million for 2; 4.7 billion for 0.5 | At least that many: each wave counted alone. |

**What follows, my reading:**
1. *"Lots of microchanges"* is right, and now has a number: 1% of the range or less.
2. Looking longer from one distance will not give a large picture. Waves of about 4 of the twin's pixels are within reach. Finer ones must be brought there by stepping closer.
3. One dataset can serve both: at every place, every wave, at small heights (the wavelets' path) and larger ones (the ptychography path).

**The gap still open:** the twin gives each *cell's* strengths against the waves, not the *picture's*. My proposal, not yet tried or discussed: scan the cells by ptychography, get each cell's filter with its phases, then see the picture through
known filters.

## The plan, one step at a time, each shown before the next

1. **The overlapping dataset.** At the tail: places 69% overlapped or more, every wave of the grid, 16 phases, heights of 1% and 4%. One file, read by both paths.
2. **One cell by ptychography.** Does its filter come back, and does it predict answers to pictures that were not used? Control: no overlap.
3. **The tail, both ways,** from that one dataset. Two halves that share no looks, compared ring by ring (Fourier ring correlation): the published measure of resolution.
4. **Step closer:** does the resolution hold on a close-up? This is the assumption everything large rests on. It must be shown before step 5.
5. **Two large pictures,** 2,304 x 4,096, then each through the denoiser. Four pictures, one a file.
6. **Two reports,** one for each technique: what it needs to be given, how we read the twin, its picture.

**It stops** at any step that fails. Not in it: the other seeds, DOI, a new experience, hand-written substitutes for published software.

## The size

2,304 x 4,096: 569 dots an inch across Nature's full width of 183 mm. Nature asks for at least 300 and recommends 450; the airplane of Sprint 30, at 2,048 across, is 284.
**To check before submitting:** Nature's cover page bans images made by generative AI, and our denoiser is a generative network. Its rule for figures has not been read.

## Wrong turns

- I told Doug that far from the tail the twin itself helps to settle it. The control was unfair: its changes were spread over the whole view. With a fair one the twin adds nothing; overlap does it all
  ([settling_page.py](../../../src/analyses/the-remembered-impression/settling_page.py)).
- A wavelet for each cell, when Doug meant wavelets for a spot (Sprint 30).

## Doug's words on the two paths

- *"Maybe both at once to compare"*; *"We want one dataset to use for both right? Presumably resolution is resolution and both need the same thing"*.
- *"I thought we could find wavelets specifically for that spot on the plane and the wavelet expresses uncertainty. Maybe probabilistically, the twin says one set of phases and amplitudes is so certain that that is how the spot looks, but maybe not, and
  things are entangled. And remember that we need to tie this to the initial impressions that we are looking at. How might that serve as a constraint? Not exactly sure"*.
- *"But isn't teh uncertainty in the wavelet and qiuantim collapse the way we get more accuracy in that direction?"*; *"Lots of microchanges and uncertainty. A TON of overlapping wavelets"*.
- *"DOes the ptychography work with wavelets? We need to give it EXACTLY what it expects. A perfect isomorphism for it to work"*; *"talk very carefully about the inputs we need, and how we are sure we are reading the twin accurately"*.
- *"If you took an FFT of the airlplane at the resolution I want - 100x let's say - what resolution would the components have to have? ... 50% of areas of the plane have enough samples when sampling attentionally based on the twin"*.
- *"you can make a big wave function that can collapse in a most likely state but we can't handroll that"*.

**The first impression as the constraint,** my suggestion: it is what the small changes are compared with, as the reference in a hologram. That is why they carry a phase.

## Software

An environment of its own on the box, `~/doug/altered-states/.tools/wave-function-photography` (Doug: *"lets install and use a standard library"*); the shared one is untouched.

- **Pty-Chi 2.6.0** (Argonne): takes the strengths `[places, height, width]`, not square-rooted, longest waves in the middle; the window `[1, 1, height, width]`, complex; the places in pixels; a first guess of the picture.
- **deepinv 0.5.0:** the same strengths `[1, places, height, width]`, longest waves in the corner; the window; whole-pixel places. Also any linear operator of our own.
- **plenoptic 2.1.0** for wavelets. **QuTiP 5.3.1** for measurement and collapse: installed, not yet used.

## Carried over from Sprint 30

- The report *generalization-from-familiarity*, on the network taught only on the session's photographs. Doug asked for it as the next sprint before this one, and has not withdrawn it.
- The network on each impression, or only at the end: *"That is a great experiment to run too"*. Since then: *"as a last step only"*, for these pictures.
- The new experience, with the network that never saw the airplane, to compare. The other seeds, and the measures of Ding et al. 2026 across them. A full account of the sampling: every free setting, and who decides it.
