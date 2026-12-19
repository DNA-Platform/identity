# Sprint 31 — Wave Function Photography

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

**Before every step:** [the analogy](../photographing-consciousness/40-the-twin-as-a-microscope.md#the-analogy), then [the anchors](#the-anchors-2026-12-19-read-before-every-step). Comes from [Sprint 30](30-sprint-30--various-impressions.md).

## The goal (Doug, 2026-12-19)

*"We are going to explore these two paths, see if we can create an overlapping dataset for them to use, explore resolution, formally justify how we read the twin (research, serious math,
thoughtful adaptation of technique) because otherwise we will fail to get resolutoon. WE need to prove that we will. And the goal is to generate two large images, one for each technique and
compare. Also, run both through your lasts nights denoiser too."* Then: *"But the denoiser as an option. We see both"*; *"And as a last step only"*.

**So at the end there are four pictures:** wavelets and ptychography, each without and with the denoiser. The denoiser touches nothing before the last step.

## The anchors (2026-12-19; read before every step)

Doug: *"write down your reasoning for the anchors, show me that you can reason inside of them and not just memorize them, givem e one last set of conerns and let's go"*. This replaces the list of that afternoon, which still had a cell in it.

**What we are making.** A photograph of the seeing of the airplane. The mouse is looking at it and knows it. Two large pictures from one set of looks, one by wavelets and one by ptychography, compared; then each with the denoiser beside it.

### 1. Start from the airplane

It is a photograph, so the thing is in front of the camera. Start from its first impression.

The mathematics needs the same start. A small wave has a phase only if there is something to compare it with, as a hologram needs a reference beam. Here the reference is the airplane already in view. Start from grey and the phase has nothing to be measured against.
*So the first impression is the constraint Doug asked about, and not only the first frame.*

### 2. Ask the whole twin, never a cell

*"I have never and won't ever ask for anything cell-by cell ... You shouldn't impose independence"*. The mouse sees an airplane, not what one cell prefers. What is tied together is tied in the answers as a whole, and cutting them up throws away just that.

So there are only two questions we ask, both of everything at once: how far do the answers move, and does this look become more or less likely?

### 3. Ask at several distances

Can a texture here be tied to a pattern far away? Measured: yes, up to about 16 of the twin's pixels, a quarter of the picture. Beyond that there is nothing in one look.

But 16 pixels is a different stretch of the airplane at each distance. Stepping back brings the tail and the nose within one reach; stepping closer puts 16 pixels across one edge. So distance is how we ask about far ties, and not only how we get detail.

### 4. Let the gradient choose

*"is the gradient the expression of that itself"*: yes. Over many looks the pushes are spread along the principal components of the whole picture's changes, each as often as the twin feels it. We do not pick directions, and we do not need to compute them.

A picture has 2,304 directions at this size and the twin feels 908, but about 29 carry most of the pushes. The weak ones do get visited, seldom. Their certainty grows as the square root of the looks.

### 5. Expect a patterned picture

This follows from 4. If a few dozen patterns carry most pushes, a very large picture will be made largely of them: *"a very very patterned image"*, *"textured impressionism"*. So texture is not a failure, and I do not clean it away.

It also means that I cannot tell by looking whether a texture is the mouse's view or our mistake. That is why 7 exists. And *"If there are none, then we can't force them"*.

### 6. Give the technique exactly what it expects

| Ptychography's word | Ours |
|---|---|
| The specimen | what a look asks to change, over the whole picture (its push) |
| The window, the places, the waves | ours to set: one window size, places overlapping by 69% or more, every wave of the grid |
| The counts | add the wave, turn it round its phase, and see how much the look's probability swings. The swing, squared |

One look is one wave, and so is the sum of many looks: a single specimen, as the libraries want. Keep the phase of the swing and it is the wavelets' reading. Throw it away and ptychography has to find it again. **One dataset, two readings, and we already hold the phase ptychography should return.**

The wave must be small, 1% of the range, or the twin no longer answers in proportion.

### 7. Test on something known

A faint star target, laid over the scene and passed through the whole chain. The finest spokes that come back in the right place are the resolution. The airplane is never the test.

### 8. Size from the microscopy; the denoiser only denoises

*"I think we want the image size not from the denoiser but from microscopy technique and the denoiser denoises"*. So the same number of pixels goes in and comes out. If the denoiser did the enlarging, the detail would be its own.

It should perhaps not know the airplane: *"because we are modeling memory in other ways!"* The memory is in the twin. A denoiser that knew the airplane would put the memory in twice, and we could not say which one we were looking at. The candidate is `as-shown-longer`.
His hope is that it will *"clarify the textures added and not remove them"*. Both pictures are always shown.

### What an answer looks like

Fixed before any result.

| Check | Passes if | Must fail (control) |
|---|---|---|
| The two readings | ptychography returns the phase the wavelets kept, within 1/14 of a wave RMS (Marechal) | windows that do not overlap |
| The star | its spokes come back in place, to the same 1/14 | no looks; answers shuffled among the whole population |
| Two halves of the looks | Fourier ring correlation above 0.143 (Rosenthal & Henderson 2003) | the same halves, shuffled |
| A step closer | the star passes there as it did before | the close-up put back in the wrong place |
| Photorealism, and the texture | Doug's eye | - |

### The last concerns

1. **Looks add up mistakes too.** Chance shrinks as looks are added. An error of the twin's does not: it comes back in every look. The weave did exactly that. So more looks make the twin's view certain, not the airplane.
2. **The two readings share the same looks.** If they agree, we have read the twin correctly. It does not show that the twin is right.
3. **The twin assumes some independence itself.** It was trained to give each count its own chance, given the picture. What the cells do together beyond the picture is not in it. We add no more of this, but we cannot take it out.
4. **Stepping closer rests on generalization.** A close-up of the tail was never in the training. If the twin knows something general about straight lines, the star passes there. If not, we get its patterns and no line, and I will say so.
5. **There is no high-resolution denoiser yet.** Ours learned on 144 rows, where a fine texture looks like noise. It may remove what we want clarified. It has not been tried at 2,304 x 4,096.
6. **The average over all looks does not fit the software.** It is a mixture of specimens; Pty-Chi takes mixtures of beams only. So I give it one look, or a sum of looks, and adapt nothing by hand.
7. **Me.** I went back to cells after being told not to, and I reported a result from an unfair control. Before each step: is the mouse looking at the airplane, is the whole twin being asked, and would the control fail?

### The leeway, and where I stop

- **Free:** the tail, seed 0, published algorithms, runs on the box under about 15 minutes.
- **Stop and show:** a check fails, a control passes, or the two tail pictures exist.
- **Ask first:** the large pictures, longer runs, another seed, training anything, an unpublished method, any change to what the mouse looks at.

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

| Asked since | Answer | How we know |
|---|---|---|
| Are the pushes principal components? | Yes: spread along them, each as often as the twin feels it | Exact. 20,000 drawn pushes agree within 2.3% over the first 50. |
| How big is the space? | 908 directions of 2,304 felt; 1 / 10 / 50 / 100 carry 11 / 48 / 84 / 94% | [whole_twin_page.py](../../../src/analyses/the-remembered-impression/whole_twin_page.py) |
| How far apart can two places be tied? | About 16 of the twin's pixels, then below the control | Same script. .29 at 1 pixel, .08 at 4, .019 at 8, .003 at 14; control .001. |
| What does jittered phase look like? | Alone at each place: waves wash out. Alike over 8 to 72 pixels: halos, ripples, painterly edges | [phase_jitter_page.py](../../../src/analyses/the-remembered-impression/phase_jitter_page.py). No twin in it. My reading; Doug's eye stands. |

### Steps 1 and 2, run (2026-12-19, 21:35; halted for Doug)

[scanned.py](../../../src/analyses/the-remembered-impression/scanned.py), [two_readings.py](../../../src/analyses/the-remembered-impression/two_readings.py); pictures `pages/wave-function-photography/two-readings-*.png`. Seed 0, the tail, windows of 16 pixels, waves of 1% of the range.

- **The check passes.** Ptychography, from strengths alone, returns the phase the wavelets kept: 0.02 to 0.03 radians RMS (allowed: 0.45), in deepinv and in Pty-Chi, for one look, a thousand and a hundred thousand. Overlap 0.88.
- **The control fails, as it must:** no overlap, 1.6 to 1.7 radians.
- **Both agree with the gradient** to 4 to 7%.
- **The first run failed, and why.** At a thousand looks the scan was off by 107%. A wave of finite height adds an error of its own, the same in every look, so it grows as the number of looks and the push only as its square root (the first of the last concerns, met at once).
  Two cures, both work: waves of 0.2% (off 6%), or each look read against the usual look, `sum((r - n f0) log f)` (off 4%). The second is mine; its slope is the same gradient.
- **Waves of 4% fail** (off 36% for one look), as *What the twin gives* said they would.
- **Overlap 0.69 is not enough here:** each library fails on some case, even given the gradient's own strengths. 0.88 is used.
- **The star does not come back as a star.** What the looks ask for is the star as the twin feels it: bars and blobs at the star's place, not spokes. Both readings show the same thing. To my eye; Doug's stands. So reading the push is not yet a picture:
  the picture needs the climb (the looks' likeliest picture), and the star must be judged there.

## The plan, one step at a time, each shown before the next

1. **The test target, and the overlapping dataset.** At the tail: places overlapped by 69% or more, every wave of the grid, 16 phases, heights of 1% and 4%; the same with a faint star laid over the scene. One file, read by both paths.
2. **The two readings of one set of looks.** Does ptychography return the phase that the wavelets kept?
3. **The tail, both ways,** from that one dataset: the target, then the two halves, then the two pictures.
4. **Step closer:** does the target still pass on a close-up? Everything large rests on this. Shown before step 5.
5. **Two large pictures,** 2,304 x 4,096, the size from the microscopy. Then each through the denoiser, at the same size. Four pictures, one a file. Doug's word first.
6. **Two reports,** one for each technique: what it needs to be given, how we read the twin, its picture.

**It stops** at any step that fails. Not in it: the other seeds, DOI, a new experience, hand-written substitutes for published software.

## The size

2,304 x 4,096: 569 dots an inch across Nature's full width of 183 mm. Nature asks for at least 300 and recommends 450; the airplane of Sprint 30, at 2,048 across, is 284.
**To check before submitting:** Nature's cover page bans images made by generative AI, and our denoiser is a generative network. Its rule for figures has not been read.

## Wrong turns

- I told Doug that far from the tail the twin itself helps to settle it. The control was unfair: its changes were spread over the whole view. With a fair one the twin adds nothing; overlap does it all
  ([settling_page.py](../../../src/analyses/the-remembered-impression/settling_page.py)).
- A wavelet for each cell, when Doug meant wavelets for a spot (Sprint 30). Then ptychography on each cell's filter: *"I have never and won't ever ask for anything cell-by cell"*. Out of the plan, the anchors and the paper.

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

- The report *generalization-from-familiarity*, on the network taught only on the session's photographs. Doug, 2026-12-19: it needs to be written up eventually, *"next sprint perhaps"*.
- The network on each impression, or only at the end: *"That is a great experiment to run too"*. Since then: *"as a last step only"*, for these pictures.
- The new experience, with the network that never saw the airplane, to compare. The other seeds, and the measures of Ding et al. 2026 across them. A full account of the sampling: every free setting, and who decides it.
