# The blade's functions, published

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## Why this chapter

Doug, 2026-12-17, shaping the night's training of the corrector ([36](36-guiding-the-corrector-the-training-log.md)):
*"I am making this up but aren't I just guessing at the principles of machine learning by thinking about making a
samurai sword?"*; *"if you look at the formalism, I am probably guessing at the mathematical heuristics used and things
to quantify"*; *"You can research. I'm sure every function I am sketching for you is in the literature in some form as
a training heuristic"*.

He is right. Four readers swept the literature and a checker opened the sources (02:00-02:15). **Each of his eight
functions has a published relative.** Lookahead's paper even carries his words in its title: "k steps forward, 1 step
back".

Two pieces are not in print:
1. the heat as a change of the data mix at a fixed learning rate, with a cooling on the general pool alone as its own
   phase;
2. the cooling's stop rule, "the pictures back nearer the last trough's than the peak's". The nearest published rules are
   Lookahead and Prechelt's early stopping.

## The table

| His words | Published relative (best first) | Its rule | For the corrector |
|---|---|---|---|
| "Keep going up and down"; heats 25% longer a cycle | Warm restarts, SGDR (Loshchilov & Hutter, ICLR 2017); cyclical curriculum (Kesgin & Amasyali, arXiv:2202.05531); snapshot ensembles (Huang et al., ICLR 2017) | `T_{i+1} = T_mult · T_i`, T_mult = 2; the curriculum doubles the data share while the score rises, else halves it | His 1.25 is T_mult, applied to the data mix. At a fixed rate the training temperature (rate over batch; Mandt, Hoffman & Blei 2017) is the same in heats and coolings: a heat is a new landscape, not a higher temperature |
| "Hot enough that the blade becomes significantly sharper"; "Don't make it TOO hot ... approach slowly" | Learning-rate range test and triangular2 (Smith, WACV 2017); specific heat (Kirkpatrick, Gelatt & Vecchi 1983); self-paced learning (Kumar, Packer & Koller 2010) | Ramp the rate and watch where training breaks; halve the swing each cycle; `C(T) = (⟨E²⟩ − ⟨E⟩²)/T²` peaks where freezing begins | The melting point can be found, not guessed: ramp the heat's share from 0 to 1 over one heat and read the never-shown photos |
| "End on a trough"; "back like the last trough but slightly more polished"; "two steps forward, one step back" | Early stopping that returns the best weights (Prechelt 1998); best-so-far annealing (Boese & Kahng, ISCAS 1993); Lookahead (Zhang, Lucas, Hinton & Ba, NeurIPS 2019); SWA (Izmailov et al., UAI 2018) | Return the weights at the best validation so far; Lookahead `φ ← φ + α(θ_k − φ)`; SWA averages the weights at each cycle's low point | The ratchet could slip: a cooling at its cap became the last trough anyway. Now the best trough is kept (below) |
| "Cemented into the abstraction unspecifically" | Memorisation giving way to generalisation in denoisers (Kadkhodaie, Guth, Simoncelli & Mallat, ICLR 2024); memorisation score (Feldman & Zhang 2020) | Generalised: two denoisers trained on disjoint sets give the same output | The held-out trials share photos with the shown ones, so recall passes for generalisation; the never-shown photos are the real test |
| Replay, *"densely packed enough to scramble each other"* | Interleaved learning (McClelland, McNaughton & O'Reilly 1995); replay with tiny memories (Chaudhry et al. 2019); replay ratios (Ibrahim et al., TMLR 2024) | Published replay sits inside every step (5-50% of the batch) | The heat's quarter of general pool is replay in their sense; a cooling on the pool alone is his own |
| Innovation: weighted averages of trials in activity space; the knobs moved slightly | Manifold mixup (Verma et al., ICML 2019); AugMix (Hendrycks et al., ICLR 2020); manifold intrusion (Guo, Mao & Zhang 2019) | Mix hidden states, not pixels; a blend back toward one real sample | Mixing activity is manifold mixup's choice. His mixtures sit near the average of a photo's trials while the held-out inputs are single trials; a blend back toward one trial would cover the gap |
| The heat: the test photos' own trials as 3/4 of each batch | Mixed fine-tuning (Chu, Dabre & Kurohashi 2017); data annealing (Llama 3, 2024); GainTuning (Mohan et al., NeurIPS 2021) | Llama 3: 30% new data in the last stage while the rate falls to 0, then average the checkpoints | 3/4 matches Ibrahim et al.'s 75/25 for a strong shift. Every published target phase lowers the rate; his does not |
| *"Do see how far away you are"*; pushed hot, *"the DOI+ would go very much towards looking like the image it came from"* | The identical shortcut (You et al., UniAD, NeurIPS 2022); generalisation loss (Prechelt 1998); gradient noise scale (McCandlish et al. 2018) | A restorer trained hard learns to restore the anomaly too; its detection "suffers from a severe drop after reaching the peak" | DOI+ reaching its photo at a hot peak is what memorisation predicts, so DOI+ is read only beside held-out DOI-, at checkpoints chosen on DOI- alone |

## What it changed

1. **The best trough kept** (9e1a0ea79, level anneal2xm6, `--best-trough`), as published (Prechelt 1998; Boese &
   Kahng 1993; the trust region's rule, Conn, Gould & Toint 2000):
   - a cooling without his trough is undone: the network goes back to the best trough, and the next heat is 1.25 times
     shorter, his *"approach slowly"*;
   - a cooling that ends on his trough is kept, and the next heat is 1.25 times longer, his *"go up and up and up"*;
   - a failed cooling after the shortest heat starts his steady phase, from the best trough.

   The night's run from 02:23 is built on it (run-20261217-0223-anneal-best).
2. **Recall is not correction.** A gain on the held-out trials while the never-shown photos stay where they were is the
   photo recalled, not the trial corrected. The how-far reads keep both side by side.
3. **The cooling's temperature, asked.** Published cycles lower the rate within the cooling and average the weights near
   the bottom (SGDR; SWA; Llama 3). That averages weights, not pictures. I asked him whether his "no averaging" covers
   it; until he answers, nothing averages.

## Checks on the sweep

- **Corrected:** GainTuning has six authors (Mohan, Vincent, Manzorro, Crozier, Simoncelli, Fernandez-Granda). Cyclical
  curriculum's journal is unconfirmed, so it is cited as arXiv:2202.05531. A reader's claim that 3/4 is above every
  published share is wrong: Ibrahim et al. 2024 and CLEAR use 75/25.
- **Dropped:**
  - mapping Kim et al. 2024's noise ordering onto his rungs (untested);
  - choosing the checkpoint where DOI+ differs most from DOI- (that selects on the test class);
  - numbers nobody verified.
- **Not read in full:** Kirkpatrick 1983's schedule (a scanned copy), Hajek 1988, Geman & Geman 1984, Leary 2000, Robins
  1995, McClelland et al. 2020.
