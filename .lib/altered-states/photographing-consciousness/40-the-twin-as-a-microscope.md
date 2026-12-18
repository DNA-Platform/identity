# The twin as a microscope: a proposal

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Whose idea

Doug's, 2026-12-18. *"Hyperacuity from small eye movements - this was the intuition that occured to me"*; *"I want to see
interpolated patterns when I zoom in. That is the idea"*; *"There should be phase. In opposite directions things cancel
completely at that distance creating a frequenct no? And at angles, they are something else"*; *"Yes this is a real and
precise analogy"*; *"I want it to be from microscopy. That is a given. We are building a camera right? We are zooming in.
It is a microscope. So the cryo-EM works"*; *"We don't want you writing it. We want you getting code from academic
publications"*; *"you can't choose it without knowing the solution to the unknown. If we can't know, how can we say its
the right one"*; *"Come up with a proposal with all unknowns solved - options if you are unsure"*.

The object: **the remembered impression**, a trained trial's metamer at DOI 0 started from the image, one per seed (his
name: *"memorized in training, and the impression involves experience because it starts from the image as if in front
of the viewer"*).

## Where it stands

**Status:** proposed, not built (2026-12-18). Facts checked for it: the box (RTX 5080, 16 GB; 24 cores, 60 GB; gcc 13;
no CUDA toolkit, cmake, MPI or FFTW; TIFF and PNG present without headers; Docker present but closed to our user); the
code (RELION 5.0.1, 2025-09-22, GPL-2.0, github.com/3dem/relion; the VEI paper's code, github.com/cajal/microns-vei-2025
at add59cca9a3e, MIT, read; featurevis's `Similarity` and `gradient_ascent` already in our environment); the unit of
the radius (one single trial's misfit before DOI, the metamer error, median 0.68, quartiles 0.50 to 1.00, 140 trials).
Before it, the fly's-eye control at DOI 0 (`mri.py --upsample 0`): back projection alone, the twin's say a tenth of it.

## The algorithm: RELION's, as published

Scheres 2012 (J. Struct. Biol. 180:519): each particle image keeps a probability over every orientation and shift; the
map is rebuilt from every particle placed at every orientation, weighted by that probability; iterated, each particle's
probability concentrates on one orientation. The split into two independent halves gives the resolution that is
supported (where their agreement, the Fourier shell correlation, falls to 0.143). His wavefunction and collapse are this
update: before the map is known each view is spread over all placements; iterating collapses it onto its place.

## The proposal, every unknown given a value

| step | value | why |
|---|---|---|
| seed | seed 0 alone | his "one seed" |
| photo | the airplane, image 23105, trained trial 1149 before DOI | the canonical figure's photo |
| particles | VEIs of the remembered impression, made at 2x (72 x 128) | the detector's super-resolution mode: half-pixel sampling, the field's one 2x |
| what a VEI must satisfy | each of its four half-pixel views (EPFL LCAV's blur and subsampling, as in `--upsample`) read by the seed at DOI 0 within radius rho of the impression's own view's answer | the twin in charge |
| radius rho | 0.68: one single trial's misfit | a guess as consistent with the impression as a real trial is |
| VEI code | `cajal/microns-vei-2025` `deis_reconfigured.py`: hinge (no reward inside rho), `Similarity` (negative Euclidean, pixel space) on the set and the impression, `gradient_ascent`, blurred gradient | the paper's objective, the MEI replaced by the impression |
| diversity weight | swept on the first batch; the largest that keeps every guess inside rho; then fixed | the paper's selection rule (`DEIGoodRun`, "largest_weight") |
| start | the impression enlarged 2x (cubic) plus a little noise, seeded per batch | the paper starts from the MEI plus noise |
| count | 5,000 particles, batches of 100 | cryo-EM works from thousands; about 15 to 40 minutes on the card |
| box | 160 x 160 pixels, the picture centred, surround the screen's grey | RELION masks a circle: the whole 72 x 128 rectangle fits inside a 150-pixel mask |
| pixel size | 1.0 (arbitrary units) | resolution then reads in pixels of the 2x grid |
| microscope blur | none (no CTF): the twin's blur is already in each VEI | an electron lens is not in our camera |
| noise | Gaussian, signal-to-noise 1 per pixel | RELION's normalisation needs a noisy background; real cryo-EM is noisier (0.1) |
| RELION steps | 3D initial model (C1, no symmetry), then 3D auto-refine with split halves, then post-processing with a soft mask | the standard path |
| build | RELION 5.0.1 for CPU, in user space under `.tools/relion` (cmake from pip, libtiff and FFTW built in place, no MPI, 24 threads) | nothing on the box's system changes |
| products | the 3D map and its two halves (MRC); the resolution curve; every particle's three angles and shift (STAR) | RELION's own outputs |
| known answer first | the same pipeline on views made from a known 3D object (simulated projections at hidden angles, through the same box, noise and size) must return the object and its angles | if it cannot, nothing it says about VEIs counts |

## Options where I am unsure

1. **Build.** (a) *Recommended:* CPU, user space, no system change, about 30 minutes to build, slower runs. (b) With
   sudo: apt for cmake, MPI, FFTW, TIFF and a CUDA toolkit for the 5080 (12.8 or later): faster, but it changes the
   box, and RELION on the new Blackwell cards is untested. (c) ASPIRE (Singer's group, pip, a separate environment):
   no build, but a different algorithm (common lines, not the marginalising update above).
2. **Three dimensions or two.** (a) *Recommended:* 3D, the new dimension. Its risk: every VEI shows the same scene from
   the same side, so RELION may give them all nearly one orientation (cryo-EM's preferred-orientation problem), and the
   map would be smeared in depth. It shows in the angle plot and in the directional resolution (3DFSC, Tan et al.
   2017). (b) 2D classification: aligns the VEIs in the plane and gives classes on the 2x grid; nearer to zooming,
   less new.
3. **Radius.** 0.68 (*recommended*), 0.2 or 0.07: smaller keeps guesses nearer the impression.
4. **Noise.** Signal-to-noise 1 (*recommended*), noise only in the surround, or cryo-EM's 0.1.
5. **Count.** 5,000 (*recommended*), 2,000 or 10,000.

## What would be shown

One figure each, the shape of a tab:
1. 24 of the particles, as they go in.
2. The map: its three central slices and its projections from six directions.
3. The resolution curve of the two halves.
4. The particles' orientations.

## What it can and cannot say

- It makes something bigger in kind: an object of one more dimension whose views are the VEIs, at the 2x grid.
- It does not make a 10x flat picture: cryo-EM's resolution stops at two pixels of its grid.
- What the two halves agree on is supported by the VEIs; the rest is not.
- The map is the particles placed at their orientations, weighted by probability: a combination of the VEIs, each in
  its own place.
