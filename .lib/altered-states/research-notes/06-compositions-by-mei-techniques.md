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
- **What a metamer is here** (`metamer/synthesis.py` `cobos_batch`, read): the `featurevis` gradient ascent, blank
  start, the gradient blurred (1 px for Suite2P) and taken at a step of 100, no clip, 1,000 steps; its objective the
  mean over neurons of the squared gap between the twin's prediction and the mean of an image's repeats, each neuron
  in its own standard deviation over the training responses. **It is not the MEI recipe with another objective**
  (I said it was, 2026-12-02, and he caught it: *"You were quick to say these were the same algorithm, but they
  don't seem to be"*): the MEI recipe (`mei` package) starts from noise, divides the Fourier-smoothed gradient by its
  mean size, takes an annealed step summing to 0.61, and clips and blurs the image after every step. Only the kind
  of objective is shared. Under the sinusoidal map that standard deviation is the same for every neuron (0.353, the
  map's own; (1 − cos πU)/2 has variance 1/8), so the metamers weight every neuron equally. His weighting is the first
  that does anything.
- **The repeats and their statistics: done** (entry 1). 10 repeats an image.
- **Weights:** one over the spread with the lab's floor, equal weights beside it (he said *"Yes do it"* to the plan
  that named the floor first).
- **Intersection and union, in activity: done** (entry 2). Over all N repeats they go to nothing and everything as N
  grows; a repeat's intersection and union with the population's mean converge, and give what it adds and lacks.
- **The check: done** (entry 3). The held path gives back 64 stored MEIs exactly (r 1.000000).
- **The mean held: not yet validated** (entry 3). At the recipe's own step the held image is a compact patch with
  pieces of the image; its activity reaches the mean at 0.52 (equal) where the stimulus's reaches 0.65.
- **Made, not yet shown:** the median, intersection and union held, and every repeat's union and intersection with
  the mean (`held.png`, `with-the-mean.png`); they wait for the mean.
- **Composition by union, his definition (entry 6):** f ∘ g = h when h's activity is the larger of f's and g's,
  neuron by neuron; the least g is the co-Heyting subtraction h \ f. The stored joint MEIs are a union over their
  two neurons, not over the whole pattern. On each trial's instantaneous metamer h (entry 8) the g found so far is
  h again, not marks: nothing held it absent where the picture covers. Asked: hold g at the empty image's activity
  there.
- **Next, his:** one sample compared to the set of means and standard deviations.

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

### 2. Intersection, union, and the difference between an instance and the population (2026-12-02)

*Asked.* *"Then I want you to think hard about how to compute the difference between each instance and the
population. I would express it in terms of intersection (taking the smallest) and union (taking the biggest) of the
neural activity, and seeing what we get."*

*The published form* (read 2026-12-02 on Wikipedia, "Fuzzy set" sections Definition and Fuzzy set operations,
"Fuzzy set operations" section Standard fuzzy set operations, "Jaccard index" section Weighted Jaccard similarity).
A fuzzy set is a membership function m: U → [0, 1]. Our levels are such a function on the neurons: the twin's map puts
every neuron's activity on [0, 1], 0 its least in the recording and 1 its most. So an activity pattern is a fuzzy set
of neurons, and his two operations are the standard ones:
- intersection, μ(A∩B) = min(μA, μB); union, μ(A∪B) = max(μA, μB); the empty set, μ = 0 everywhere; A included in B
  when μA ≤ μB everywhere;
- the size of a pattern, its sigma-count, |A| = Σ μA (in neurons: 931 is every neuron at its most);
- a difference, the page's "μA − t(μA, μB)" with t = min: A − (A∩B), what A has that B lacks; the symmetric
  difference of Dubois and Prade, |μA − μB| = (A∪B) − (A∩B);
- the weighted Jaccard (Ruzicka) similarity, Σ min / Σ max = |A∩B| / |A∪B|.

*A property that follows* (mine, by arithmetic): smallest, middle and largest are the first, middle and last order
statistics of a neuron's N levels. Each neuron's map is increasing, so the intersection and the union pick the same
repeat whatever the map (the median of an even N averages two, so nearly); the mean does not.

*Seen, in activity* (`repeats.py`; 931 neurons, 10 repeats an image; medians over the seven images unless a range):
- **Over all N repeats, intersection and union are nearly empty and nearly full.** A neuron's intersection is 0.01
  to 0.02, its union 0.94 to 0.99; |I| 28 to 93 of 931, the mean's 405 to 519, |U| 830 to 889. They follow N, not
  the image: for the mountain the mean level of the intersection falls from 0.31 (2 repeats) to 0.08 (10), the
  union's rises from 0.65 to 0.92. With more repeats they go to nothing and to everything. So the intersection and the
  union of the whole population do not survive more data, and they are not the image's.
- **One repeat against the population's mean** (A a repeat, B the mean): what the repeat adds, |A∪B| − |B|, 95 to
  125; what it lacks, |B| − |A∩B|, 106 to 121; Ruzicka 0.53 to 0.63. One half-second shares about 60% of the
  population's pattern. These converge as N grows, because the mean does.
- **One repeat against the other nine** (what only it has, A − (A∩U₋), and what all the others have that it lacks,
  I₋ − (I₋∩A)): 4.6 to 7.9 and 3.9 to 7.6. They shrink with N, for the reason above.

*My reading of his request* (mine until he says): the population is its mean, and the difference between an instance
and the population is the pair (A∪B) − B, what the instance adds, and B − (A∩B), what it lacks; their sum is the
symmetric difference. Through the MEI recipe each term is a pair of images, both held to patterns the twin can make:
the image held to A∪B beside the image held to B shows what the instance adds; B's image beside A∩B's shows what it
lacks. The held run makes every repeat's A∪B and A∩B (run-20261202-0110-compositions-held).

He confirmed the reading, 2026-12-02: *"No its the relationship between one sample and the mean"*; and set the order:
*"did you validate the mean first? I wanted to see if we see metamer like things with my MEI recipe"*; *"Based on the
mean, constrained intutiively by the std (lower std mean less wiggle room so more pressure to keep it) and then we
will compare one of the population to that set of means an stds"*. His name for the images: held to the neural
activity for a particular image.

### 3. The check, and the MEI recipe held to the neural activity for a particular image (2026-12-02)

*Done.* run-20261202-0110-compositions-held (`python -m analyses.compositions.held`, 541 s on the box), closed into
main; figures by `python -m analyses.compositions.figures` (`artifacts/figures/basic-<image>.png`: the stimulus, its
stored metamer by the same twin, the MEI recipe held to the mean with every neuron equal, and with one over the
spread; each panel on its own window's 1st to 99th percentile, as the metamer reports draw metamers).

*Seen.*
- **The check holds.** 64 stored MEIs of the pair twin remade through the held objective's path: lowest correlation
  1.000000, largest pixel difference 0.00004 (pixels -1.82 to 1.81). The path is the MEI recipe.
- **The repeats are the twin's.** The twin's test loader against `repeats.py`: largest difference in a neuron's mean
  1.3e-07. Neurons at the lab's floor: 0 to 4 an image.
- **Held to the mean, the recipe makes a compact patch, not a filled picture.** By eye: pieces of the image in one
  patch where the readout is densest (the beetle's oval body, the dog's white legs, the mountain's ridge as one edge,
  the dark lenses, oblique stripes for the clock's striped ground), grey elsewhere; the metamer fills the window.
  The lemur is a checkered patch with nothing of the eye (pixels 0.23, the metamer 0.37). Doug: *"the lemur is
  nowhere close"*; *"Though the chekcered pattern is a very cool interpolation of him"*.
- **It does not reach its target as the stimulus does.** The twin's activity at the held image against the mean,
  correlation over 931 neurons, median over the seven: every neuron equal 0.52, one over the spread 0.33; the twin's
  activity at the stimulus itself against the same mean 0.65.
- **Pixels, inside the readout's window, against the stimulus:** the metamer 0.21 to 0.82 (median 0.59); held, every
  neuron equal, 0.23 to 0.82 (0.42); one over the spread 0.02 to 0.77 (0.23). Equal matches the metamer on the
  mountain (0.82, 0.82) and the beetle (0.29, 0.21).
- **One over the spread is worse** in pixels and in activity: the few neurons with almost no spread carry the
  objective.

*Why a patch* (he asked, *"I am confused as to why yours is so localized. Are we doing special localization?"*; no:
no mask, every neuron, the whole picture). The recipe divides each step's gradient by its mean absolute value over the
picture and takes the annealed step, which sums to 0.613 over the 1,000 steps (1/850 falling to 1/20,400): the average
pixel can travel about 0.6 from grey in the whole run, and travels where the gradient is above its mean, where the
neurons' readouts crowd. Measured on the seven held to the mean: mean distance of a pixel from grey 0.22, 8% of pixels
beyond 0.5, 0.3% beyond 1.0; the metamers 0.68, 50%, 27%; the stimuli 0.99. Cobos's recipe takes a step of 100 on the
blurred gradient, not divided by its size, and moves the whole window. He judged it, *"Either way, I think it's
good. The every neuron equal seems better?"*: yes, by activity (0.52 against 0.33) and pixels (0.42 against 0.23).

*How close each comes to the mean, in activity* (correlation over the 931 neurons between the twin's activity at the
image and the mean of the repeats; the metamer's is its record's `re_evoke`, the same measure; image by image, mountain,
lemur's eye, moon, beetle, dog, clock, sunglasses): the metamer 0.80, 0.73, 0.80, 0.45, 0.77, 0.67, 0.64 (median
0.73); held, every neuron equal, 0.56, 0.58, 0.73, 0.31, 0.52, 0.35, 0.42 (0.52); the stimulus itself 0.75, 0.65,
0.76, 0.17, 0.72, 0.59, 0.57 (0.65). The metamer comes nearer the mean than the stimulus does: it is fitted to the
mean, its repeats' noise and the twin's error on the image included.

*The two objectives are one* (by arithmetic): the metamer's divides each neuron by its standard deviation over the
training responses, which under the sinusoidal map is 0.353 for every neuron (0.352 to 0.355), so it is the
every-neuron-equal hold times a constant. What differs is the search alone.

*What it rules out and does not.* The recipe at its own step does not reach the image's neural activity; so the mean is
not yet validated as a held target. Not shown: whether it is the recipe's budget. Section 16.8 of the discrimination
notes found the recipe's step a budget for six neurons raised together (0.36 of their level at its step, 0.94 at
eight times); that is the test to make, not a finding here.

### 4. Reading: models like ours, the MEI and the metamer in the literature, and composition on such models (2026-12-02)

*Asked.* *"So then what is the Metamer? How is it different?"*; *"I want to know techniques that we can use. Does
anyone define composition on models like this? What are models like this? What are MEI and metam,er like in the
literature? What is similar? Let's implement some well-established techniques. I want to gte at composition."*

*Read* (each page opened this day; quotes as read; what could not be opened is said):

- **Models like ours.** One image in, many units out, a shared core and a readout per neuron: Walker et al. 2019 (the
  twin's architecture), and the deep networks of machine-learning interpretability, on which the techniques below were
  made. Bashivan, Kar and DiCarlo 2019 used the same kind of image-computable model for macaque V4.
- **The MEI is activation maximization of one unit.** Walker et al. 2019 (bioRxiv 506956, full text): MEIs for
  "neurons in mouse V1"; "we started with a random image and performed regularized gradient ascent until
  convergence". In feature visualization (Olah, Mordvintsev and Schubert 2017, https://distill.pub/2017/feature-visualization/,
  "Optimization Objectives") it is the neuron objective, `layer_n[x,y,z]`; the channel objective `layer_n[:,:,z]` is
  our tiling. Its relatives: Bashivan 2019's "stretch" (drive one site "as high as possible") and "one-hot population"
  control (drive "only one 'target' neural site high" while "keeping the responses of all other recorded neural sites
  low"); Burg et al. 2024's most discriminative stimulus (https://arxiv.org/abs/2401.05342, section 3: drive one
  cluster "while suppressing the average response of all other clusters", a softmax objective with τ = 1.6).
- **The metamer is feature inversion.** Mahendran and Vedaldi 2015 (https://arxiv.org/abs/1412.0035, section 2): x* =
  argmin_x ℓ(Φ(x), Φ0) + λ R(x), ℓ the Euclidean distance, R "a natural image prior" (an α-norm and total variation),
  "starting from random noise". Cobos et al. 2022 (bioRxiv 2022.12.09.519708, Methods): metamers "produce the same
  activity in a set of units"; "we feed a blank initial image ... so that the predicted neuronal response matches the
  recorded neuronal response", mean squared error, the gradient blurred, 1,000 steps. Not opened: Feather et al. 2019
  (the arXiv id I gave was wrong) and Freeman and Simoncelli 2011 (PubMed refused, Nature behind a login).
- **Composition on such models.**
  - Olah et al. 2017, "Interaction between Neurons": *activation space* is "all possible combinations of neuron
    activations"; random directions in it "often seem interpretable"; adding neurons ("a 'black and white' neuron to a
    'mosaic' neuron" gives "a black and white version of the mosaic"); "By jointly optimizing two neurons we can get a
    sense of how they interact"; interpolation, "a linear interpolation between the individual channel objectives".
    Its diversity term (negative cosine similarity of Gram matrices) gives several images for one objective.
  - Olah et al. 2018, The Building Blocks of Interpretability (https://distill.pub/2018/building-blocks/, "Making
    Things Human-Scale"): activations factorized by non-negative matrix factorization into groups of neurons, "the
    atoms of the interface", "constructed to explain the behavior of a network on a particular image"; attribution as
    "activation times the rate at which increasing its activation increases the output".
  - Gatys, Ecker and Bethge 2015 (https://arxiv.org/abs/1508.06576, Methods): an image whose content matches one image
    and style another, L_total = α L_content + β L_style; content the feature maps (squared error), style their Gram
    matrices G_ij = Σ_k F_ik F_jk; from "a white noise image".
  - Andreas 2019 (https://arxiv.org/abs/1902.07181, section 3): tree reconstruction error, how well a representation is
    the composition (a fixed operator, addition in section 4) of learned primitive representations, under a distance
    (cosine in section 4).

*What I take from it for his question* (mine until he says):
- The held image and the metamer are one published object, a feature inversion of the twin against the mean; the MEI
  is activation maximization. The difference patterns (entry 5, running) are the published direction objective.
- An "instantaneous metamer" is the inversion against one sample instead of the mean; the pipeline makes these for
  spontaneous activity already (the metameric moments).
- Composition, established: (1) directions in activation space, added and interpolated; (2) a sample factorized into
  groups of neurons (NMF), each group visualized, the sample their weighted sum, how well measured by tree
  reconstruction error; (3) content and style composed in one inversion.

### 5. The patterns of one sample's difference from the mean (2026-12-02)

*Done.* run-20261202-0145-compositions-differences (`python -m analyses.compositions.differences`, 535 s; the check
again r 1.000000). For each of the 10 repeats of each image, three directions over the 931 neurons, each made into an
image by the MEI recipe along it (the direction objective): what the sample adds, (a ∪ B) − B; what it lacks,
B − (a ∩ B); the difference, a − B. Figures `artifacts/figures/differences-<image>.png` (`figures.py differences`),
five samples each, every panel on its own window's grey range.

*Seen.*
- **What it adds and what it lacks are one picture for every sample of every image.** Two samples of one image alike
  0.85 (adds) and 0.86 (lacks); samples of two different images 0.85 and 0.87. By eye the same oblique stripes in one
  patch. A direction that weights about half the neurons, all positively, gives the image that raises them together,
  whichever half: the population's own joint image (16.8 of the discrimination notes found the same for every neuron
  raised together). So, made this way, these two hold nothing of the sample.
- **The difference is a different picture for each sample**: two samples of one image alike −0.10, of two images 0.01;
  compact patches at different places. But the recipe moves the activity along it barely: along the normalized
  direction, 0.006 at the pattern against −0.014 at the stimulus. Whether the picture is the sample's or the start's
  is not shown.

*What it rules out.* Positive parts of a difference as MEI directions (they collapse to the population's joint
image). It does not rule out the signed difference, which needs a search that moves the activity along it.

### 6. Composition by union: his definition, and the joint MEIs read by it (2026-12-02)

Doug, 2026-12-02, after entry 5: *"No I don't think I have specified this correctly. We have don't join MEI right? We
constraint both to be high and to try and keep them equal. That is a union. The intersection of those particular ones
would be the empty image. Now how much you use set theory concepts to express the image that has to be composed - in a
union sense - to get the other? That would be the definition! An image unioned with another to return a third is
f o g = h and reflects composition. It likely isn't unique. But the composition should be in terms of this concept of
union meaning the max of the two images. If that doesn't wpork we can do a more graded version"*.

*My reading (mine until he says).* An image is a set of neurons by its activity: neuron n is in image x as much as
r_n(x). Union is the larger, intersection the smaller, neuron by neuron. f ∘ g = h when r_n(h) = max(r_n(f), r_n(g))
for every n. Given h and f, g must reach r_n(h) wherever r_n(f) < r_n(h), and is free below r_n(h) wherever f already
reaches h (not unique, as he says); no g exists if f is above h in any neuron, since a max only raises. The least g is
published: the subtraction of a co-Heyting (Brouwerian) algebra, x \ y ≤ z iff x ≤ y ∨ z (nLab, "co-Heyting
algebra", read 2026-12-02; "a\b = 0 iff a ≤ b"). It asks f ∪ g to cover h, not equal it, so it always exists; on one
neuron, r_n(h) where r_n(h) > r_n(f), the bottom elsewhere.

*Seen, from the stored joint MEIs* (no new run: emptiness/joint.py's run-20261109, 8 pairs, the 548 four-way cells of
33977-suite2p, objective f_i/s_i + f_j/s_j; computed from its joint.npz):
- **The two neurons asked for**: each at 0.65 to 0.96 of its activity at its own MEI. The union holds there.
- **The population**: the joint's activity against the union of the two MEIs' activities, r 0.84 to 0.94 (close
  0.905, 0.838, 0.860, 0.944; far 0.887, 0.887, 0.937, 0.865); against their sum 0.89 to 0.96; against one MEI alone
  higher than against the union in 7 of 8 pairs (0.81 to 0.99).
- **Not equal**: the more different MEI drives a cell more than the joint does, by over 0.01, in 21% to 55% of cells.
  So MEI_i ∘ g = joint has no exact solution.
- **The intersection** of the two MEIs' activities: median distance from grey's activity 0.025 to 0.045 (each MEI's
  0.027 to 0.079); 56% to 79% of cells still above grey. Nearer the empty image than either MEI, not the empty image.
- **A sample and the mean**: the sample is below the mean in about half the neurons (entry 2), so mean ∘ g = sample
  has no exact solution there.

So the joint MEI is a union over the two neurons it asks for, not over the whole pattern. A union of whole patterns is
a new held target.

*Proposed* (asked 2026-12-02): compose, f ∘ g = the MEI recipe held to max(r(f), r(g)) over every neuron; invert, g =
the MEI recipe held to h \ f, the free neurons left out. The elegant case first: two neurons' MEIs composed, then MEI_j
recovered from the composed image and MEI_i. Then a sample and the mean, where the exact union fails.

### 7. The minimal image whose union with the picture makes one trial (2026-12-02)

Doug, 2026-12-02: *"I want to know what minimal image, in some sense, composes to make each of the individual images.
... use the image as a reference and run it through ... go to each instance, compute the minimal whose union would make
the specific instance, and then use the MEI algorithm to produce the minimal image whose union is the individual
activity ... (do all 10 for each). And then go to post-DOI, use the same pre-DOI twin, and do the same things"*; then
*"You start from the image, run through the twin, get neural activity signature, take a single trial where that image
was shown, compute the minimal neural activity vector that would union, and the nrun the MEI algorithm on that with
the constraint that it preserve the union property and is minimal in some energetic sense"*.

*Done, the union part (lambda 0).* run-20261202-1411-compositions-minimal (`python -m analyses.compositions.minimal`,
the check r 1.000000). L = the pre-DOI twin's activity for the stimulus; a = one trial, on its own recording's map
(after DOI: the same 931 matched cells, `pre-post` rows); the minimal vector a \ L (co-Heyting subtraction: the trial
where above the picture, nothing elsewhere); the image by the MEI recipe, objective: needed neurons pulled to the trial,
the rest not raised past L. 70 trials before DOI, 69 after (sunglasses has 9 after). Figures
`artifacts/figures/example-minimal-<image>.png` (each step for trial 1), `minimal-<image>.png` (all trials).

*Seen.*
- **The minimal vector is about half the neurons** (0.40 to 0.57 of 931 per picture, medians); the other half are
  out of reach of any union (the picture's activity is above the trial there): 40% to 73% of the picture-to-trial
  squared gap.
- **The trial reaches levels the twin predicts for no picture.** Needed neurons sit at a median level 0.84 of the
  trial (57% above 0.8); the twin's activity for the seven pictures spans 0.25 to 0.89 (1st to 99th percentile), a trial
  0.00 to 1.00. The image's activity on the needed neurons: median 0.53, reaching the trial in 9%.
- **The union came out further from the trial than the picture alone**, every picture, before and after: share of the
  reachable gap closed −0.03 to −0.42 (medians). The image raised 46% to 86% of the other neurons past the picture.
  The objective stood in for the union's error, which is right only where an exact union exists (Doing Science).
- **One image per picture, whatever the trial or the recording**: trials of one picture alike 0.83, of different
  pictures 0.60, the same picture before against after DOI 0.83; against entry 5's "what it adds" images 0.73, the
  population's joint image again. Energy (mean squared departure from the grey screen): 0.30, the stimuli's 1.05.

*What it rules out.* A single trial's excess over the picture, on the sinusoidal map, as a target an image can make:
it lies mostly beyond what the twin predicts. Not yet ruled out: the minimal energy version (the lambda sweep, next),
and a graded union (his *"If that doesn't work we can do a more graded version"*).

*His reading of it* (2026-12-02): of "the union property fails ... The union ends further from the trial than the
picture alone", *"this is good"*; then *"I am looking for a complex structure that satisfies the union"*. Asked: put
the trial inside the twin first (its own metamer, Cobos's recipe on one trial, so the target is an activity an image
gives), then search g with the union's own error by a recipe that can build complex structure. The energy sweep is held:
the failure is not about size.

*Before against after DOI* (2026-12-02, his *"So can you make images that compare the results of the individual
pre-DOI with post-DOI"*): `figures.py compare`, the minimal images of each picture on one grey range, each
recording's mean, and after less before; its size inside the window against the same with the trials' labels shuffled
(10,000 shuffles, a permutation test). Six pictures: no difference beyond shuffled trials (share of shuffles as large
0.20 to 0.68; the means alike 0.97 to 0.98). The white dog: 0.002 of shuffles as large (0.014 over seven pictures),
the means alike 0.62; its trials' images vary more in both recordings. Figures `compare-minimal.png`,
`compare-minimal-<image>.png`. These are images whose union failed (above): what moved is the recipe's answer to
each trial's target.

*Withdrawn, the same day.* The before-against-after comparison above used mean images, an after-less-before
subtraction and a test on a difference of means. Doug: *"You misunderstand. No linear anything, no mean. What is this
compositional thing if not to avoid linear anything"*. Figures and code removed (git keeps them). A comparison here is
made by the formalism's own operations, individual against individual: union (max), intersection (min), and the least
vector whose union covers another (a \ b). Entry 5's third column, "the difference a − B", was linear in the same way.

### 8. The image whose union with the picture makes a trial's instantaneous metamer (2026-12-02, running)

*Whose:* the instantaneous metamer is my proposal (Doug, 2026-12-02: *"Try yours"*; *"I think that's yours"*); the
composition by union and the minimal image are his. Anchored on the picture alone: *"So you might as well look from the
image that was known to be presented in both cases"* (a pairing of trial k before with trial k after was *"meaningless
pairing"*). He also named texture metamers as a possible object (*"If you research it, it's a thing"*; *"We might need
something like texture metamers"*), being read.

*What "works" means, written before the result:* (1) the metamer's activity is nearer its trial than the picture's
activity is (re-evoke r, Cobos's criterion); (2) it is nearer its own trial than the other trials of the same picture,
or it is the picture's metamer and not instantaneous; (3) its activity is inside what the twin predicts. Failing (1) or
(2), the composed images are built on nothing.

*Texture metamers, read 2026-12-02* (sources read: Portilla and Simoncelli 2000, https://www.cns.nyu.edu/pub/eero/portilla99-reprint.pdf;
Freeman and Simoncelli 2011, https://www.cns.nyu.edu/pub/eero/freeman10-reprint.pdf; Gatys, Ecker and Bethge 2015,
https://arxiv.org/pdf/1505.07376; Wallis et al. 2019, eLife, Europe PMC PMC6491040; Broderick et al. 2023, eLife;
Feather et al. 2019 and 2023, https://mcdermottlab.mit.edu/papers/Feather_etal_2023_deep_metamers.pdf).
- A texture metamer is a member of a Julesz ensemble, T = {x : φ_k(x) = c_k for all k}, every φ_k a statistic averaged
  over positions (Portilla–Simoncelli: 710 joint wavelet statistics, synthesis by projection from noise; Freeman–
  Simoncelli: the same pooled in windows that grow with eccentricity; Gatys: Gram matrices of CNN features, spatial
  arrangement left free; Wallis: only window means of features). Success is judged by eye or by discrimination tests.
- Feather's model metamers match every activation at a stage, neuron by neuron: Cobos's form, not a texture.
- **No published texture metamer of measured neural activity.** A single trial has one value per neuron, so any
  statistic matched must pool over neurons; that would be novel. The nearest published form: Freeman–Wallis pooling
  with neurons as the samples (windows by readout position on the core's map, matching each window's moments), or the
  Portilla–Simoncelli marginals of the 931 values. Both pool, so both sit against his "no linear anything, no mean";
  ask before building either.

*Done.* run-20261202-1545-compositions-instantaneous (`python -m analyses.compositions.instantaneous`; the check r
1.000000). 139 trials (70 before, 69 after), each trial's metamer by Cobos's recipe (blur 1 px), then g by the MEI
recipe with `Minimal`'s objective, at its own step and at four times it. Figures
`artifacts/figures/instantaneous-x<step>-<image>.png`.

*The three tests, all passed* (medians over each picture's trials, Pearson r over the 931 neurons):
1. The metamer is nearer its trial than the picture's activity is, every picture in both recordings: 0.34 to 0.52
   against 0.03 to 0.44.
2. Every trial's metamer is nearer its own trial than the other trials of its picture: 139 of 139 (own 0.34 to 0.52;
   other trials 0.00 to 0.44). It is instantaneous, not the picture's metamer.
3. Its activity is inside the twin's: 0.24 to 0.89 (1st to 99th percentile), the pictures' 0.25 to 0.89; a trial's
   0.00 to 1.00.

*The union, against the metamer's activity* (share of the reachable gap closed; neurons raised past the picture, of
those not needed):
- At the recipe's own step: −0.75 to +0.69, mixed.
- **At four times the step: 0.70 to 0.96, every picture in both recordings**; other neurons raised past the picture
  6% to 40%. The union is nearly satisfied: a solution, close.
- The share of neurons needed, before against after: about the same for most pictures; the clock 0.68 against 0.33.

*His reading* (2026-12-02): *"Hey the per-trial metamer is pretty good!"*

*g is h again* (2026-12-02, his catch: *"Are you showing the union? That is h. We want g"*). The panel is g, the
image found, but g is a second metamer of h: its own activity is within 0.05 of h's on 77 to 96% of all 931 neurons
(medians by picture and recording, step x4), where the picture's is within 0.05 on 27 to 61%. The objective asked g
to reach h where h is above f and to stay under f elsewhere; nothing asked it to be absent where f covers, and the
twin's neurons rise together, so g took all of h. The union check passed for that reason, not because g is marks.
How much g has to carry: h is above f on 22% to 76% of neurons, by more than 0.05 on 10% to 46%. The least g is
h \ f: h where h is above f, the bottom elsewhere; the empty image (the grey screen) is the bottom.

*The least g* (2026-12-02, running: run `compositions-least`, `instantaneous least`; his *"I let you do your
analysis. I want you to have that freedom. But not if you give me something to see with false alignment"*). One
change, the objective (`minimal.Least`): needed neurons to h, covered neurons to the grey screen's activity; the
recipe and step (x4) as before. What works means, written before the result: (1) the grey screen's activity is
under the picture's on the covered neurons, or the bottom is not a bottom; (2) g is no longer h: its activity within
0.05 of h's on far fewer neurons than the 77 to 96% before; (3) the union still holds on the needed neurons (86 to
98% within 0.05 before); (4) g sits at the grey screen on the covered neurons. Figures: one per picture and
recording, the columns in order of the share of neurons g carries, never aligned across recordings. Every figure
that aligned trial N before with trial N after is withdrawn.

*Done* (run-20261202-2107-compositions-least, 427 s; the check r 1.000000; medians by picture and recording):
1. The grey screen is mostly a bottom: its activity is above the picture's on 8% of covered neurons at the median
   trial, 39% at the worst.
2. g is less like h: within 0.05 of h on 45% to 76% of all neurons, against 77% to 96% before (the picture: 27% to
   61%). Not a clean test, since g should equal h on the 22% to 76% it carries.
3. The union holds less well: needed neurons within 0.05 on 66% to 82%, against 86% to 98% before.
4. g sits at the grey screen on 33% to 79% of covered neurons.
So no image both raises the needed neurons and leaves the covered ones at grey: the twin couples them. The exact least
g does not exist in the twin; the strict rule (union only adds) asks for it. Doug, the same hour, of "it only adds":
*"that is a composition rule that says a joint MEI is empty"*; my reading (the joint MEI holds two neurons below their
own MEIs, so no image is their union, so a graded composition is needed) is asked. Figures held until he answers.

### 9. A composition model: images drawn on each other (2026-12-02, proposed)

*His:* *"I'm not sure. I think we just don't have a composition model. I would think we would need a way of them to be
drawn on each other"*.

*Read* (Porter and Duff 1984, "Compositing digital images", SIGGRAPH '84, pp. 253–259, doi:10.1145/800031.808606,
http://keithp.com/~keithp/porterduff/p253-porter.pdf, the PDF read here). Each picture has a matte, its coverage α of
each pixel. Two mattes divide a pixel into four subpixel areas, neither, only A, only B, both, of areas (1−αA)(1−αB),
αA(1−αB), (1−αA)αB, αAαB (their assumption: B divides the areas inside and outside A in the same ratio). An
operator is a quadruple naming which picture survives in each area: A over B (0, A, B, A), *"the placement of
foreground A in front of background B"*; A in B (0, 0, 0, A), *"only that part of A inside picture B"*; A out B
(0, A, 0, 0), *"only that part of A outside picture B"*; A atop B (0, 0, B, A), *"the union of A in B and B out A"*;
A xor B (0, A, B, 0). With opaque marks (α 0 or 1) each pixel is one picture's or the other's: selection, no mixing.

*Read* (Fong and Vedaldi 2017, arXiv 1704.03296, the HTML; Fong, Patrick and Vedaldi 2019, arXiv 1910.08485, the
HTML): the smallest region of an image that sets a network's output. 2017: Φ(x0; m) = m x0 + (1 − m) μ0 (or noise,
or blur), the mask's area as λ‖m‖1. 2019, the extremal perturbation: the mask of fixed area a that does most,
m_a = argmax over ‖m‖1 = a|Ω| of Φ(m ⊗ x), enforced by R_a(m) = ‖vecsort(m) − r_a‖², then the least area that
reaches the output, a* = min{a : Φ(m_a ⊗ x) ≥ Φ0}.

*Proposed (mine):* composition is drawing, h ≈ g over f, with the twin deciding the activity, so nothing is assumed
about how activity composes. g is marks (values) and a matte (where drawn). The least g is the extremal one: the
smallest area a* whose marks, drawn over the picture, give the trial's metamer's activity. The change to the
published method: their reference behind the mask is fixed (a grey, noise, a blur); here the marks' values are found
with the mask. Per trial a*, a number of the composition; before and after compared as two populations of a*.
