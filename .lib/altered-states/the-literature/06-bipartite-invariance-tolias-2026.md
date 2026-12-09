# Bipartite Invariance (Ding, Tran / Tolias 2026)

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)
- **coauthor:** [Libby](../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

---

[Book: [The Literature](.cover.md)]

The paper's own book is [Functional Bipartite Invariance in Mouse V1 Receptive Fields](../../papers/tolias--ding~~functional-bipartite-invariance-in-v1-receptive-fields-2026/.cover.md) — a short synopsis and the six main figures, each taken apart panel by panel in prose. This chapter records what *we* took from it, and holds the soft points that the book no longer lists.

## How it reached us

Doug asked for it on 2026-12-08, as a paper and a synthesis. It is the Tolias lab's inception-loop twin — our twins' family, on our stimulus protocol — turned from selectivity to invariance.

## What we learned

**The MEI recipe, in print.** [Walker 2019](../../papers/tolias--walker~~inception-loops-discover-most-exciting-images-2019/.cover.md) left the numbers to code; this paper prints them: noise start, SGD at learning rate 1.0 for 1,000 steps, gradient blurred at σ = 1.0, the image reset after every step to mean 0 and RMS contrast 0.25, the MEI mask from |z| > 1.5 through convex hull and a σ = 1.5 blur, and the in vivo standard of mean 3.09 cd m⁻² and RMS 0.25 cd m⁻² inside the mask. These are the lab's constants for [how we make a publication-form MEI](../../../src/.lib/the-build/11-how-we-make-a-publication-form-mei.md).

**Predicted against measured, for a synthesized image.** In every closed-loop comparison the model predicts 85% of the MEI's response for a VEI and the neurons give 72–80%; the paper's power analysis puts an individual VEI at 64–73%. This is the one published measurement we hold of how a twin of this family's prediction for a synthesized image compares with the animal's response to it.

**Texture cells and bipartite cells have a published name and a published count.** Our pattern work raises one type at every place of the map. The paper's *texture cell* is the neuron for which random crops of one texture are equivalent images; its *bipartite cell* is the neuron for which that holds on only part of the field, the rest wanting one fixed pattern. In vivo a whole-field texture recovers 31% of the VEI response and the two-part image 86%; the bipartite invariance index puts V1 at a median 0.65 between simulated simple (0.53) and complex (0.87). So for most L2/3 cells a texture tiled over the whole field is not an equivalent image, and the shift-tolerant part is the higher-frequency part. What a tiled pattern of one type reads as, to the twin, follows from that only as our interpretation: the texture-cell case for a minority, a damaged MEI for the rest.

**The single-neuron metamer question.** [Cobos 2022](../../papers/tolias--cobos~~digital-twins-synthesize-neural-metamers-2022/.cover.md) holds a population's activity fixed; a VEI set holds one neuron's response near its maximum. Two of its lessons transfer: pixel nearness is not equivalence (distance-matched controls reach 55–63% of the VEI response), and equivalence has a direction a model can find and an animal confirms.

**How each result was obtained.** The VEI and bipartite results are closed-loop, across mice, with a Neuropixels arm and ten synthesis variants. The spatial-frequency boundary results are computed with the model. The MICrONS results use 19 presynaptic neurons, 706 connected pairs and 18,162 controls (P = 0.04 for the diversity increase, P = 0.03 for the conversion rate).

**Details of the methods, kept here.** Closed-loop neurons came from the top half of positive diversity residuals in nine of fourteen mice; the check on neurons picked at random is Supplementary Fig. 6, which we do not hold; the bipartite invariance index runs about 0.5–0.9, not 0–1, and agrees across model seeds at r = 0.66; across architectures a neuron's VEI images still match but its diversity index does not (r = 0.18, 0.08); two names for one data deposit (`microns-vei-2025`, `microns-dei-2025`) record the preprint's *diverse* becoming *varied*. Supplementary Figures 1–15, the code and the GIN deposit were not opened.

## What it informs

- [How we make a publication-form MEI](../../../src/.lib/the-build/11-how-we-make-a-publication-form-mei.md) — the printed constants above, to check against what we run.
- [Research notes, chapter 1 — the pattern tiling fixed point](../research-notes/01-the-pattern-tiling-fixed-point.md) — the published names and counts for the two cell classes a tiled pattern meets.
- [Research notes, chapter 7 — texture metamers](../research-notes/07-texture-metamers.md) — the single-neuron neighbour of the population question.
- [Digital Twins (Cobos / Tolias 2022)](01-digital-twins-tolias-2022.md) — the same twin, the population version of the same question.

## Status

**Held and read; not yet applied.** Nothing in our code or reports has used it. The first use would be the MEI constants, checked against our recipe; the second, reading our tiled patterns through the texture-cell and bipartite-cell distinction.
