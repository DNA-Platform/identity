# Sprint 37 — The Complete Digital Twin

- **author:** [Nancy](../../../.claude/library/..teamsmanship/..team/nancy/nancy-or-the-weight-of-evidence/.cover.md)

---

## The assignment (read before every step)

Doug, 2026-12-28: *"Well you can start a new analysis for 33977. Maybe call it the complete-digital-twin"*; *"What we
want to do is use all cells, all recordings, train one twin. And figure out how to generate MEI and metamers in all
cases. It needs to use freedom to cope. And for spontaneous, we would probably use fine tuning perhaps to express what
blank means during DOI- and DOI+ scenarios, which would help our knob. Want to setup that analysis, do research in the
field, and see if you can find a justifiable way to augment our current twin algorithm? I would remove all new knobs
except the DOI one. No need for entropy and the others. They were redundant were they not? Maybe make both the three
knob and the one without it, to see if the knobs were just functional"*.

The analysis is [complete-digital-twin](../../../src/analyses/complete-digital-twin/.cover.md): his words, the census,
the precedent, the proposed design and what I expect are all there, one place.

## Where things stand

**2026-12-28, the code written and smoked; nothing trained; the grid waits for the box's card.**

His rulings, verbatim:

- *"yes for freedom"* (the rule: a cell constrains only where it was measured, elsewhere it is free).
- *"not every unit, every reliable one - 0.15 FEV wasn't that the cutoff? Feel free to experiment with different
  cutoffs and reliability scores and look at metamers to get a test. We can play a bit"*.
- ***"Train it with 5um and 10um match and train it with the FEV cutoff that we use and maybe a bigger and smaller
  one"***.
- *"We've been using drizzle to combine seeds btw"*: a twin's picture is each seed's own metamer, drizzled.
- *"If we can get more resolution from this, it would be amazing. Do we then have ways of guessing at the values of
  the other cells to have a slightly up-sampled metamer?"* (answered on the screen with three ways; none built).

State:

- **Done:** [`complete_twin.py`](../../../src/analyses/complete-digital-twin/complete_twin.py), committed 812167050.
  `--check` passes on the CPU for the DOI-only twin and the three-knob twin at 10 um, FEV 0.15: 3,153 cells, 31% of a
  batch's entries free, zero readout gradient on the cells measured only after DOI from a batch of trials before DOI.
- **Done:** the match check. A pair reliable in both recordings is the same cell about 94% of the time out to 8 um, a
  coin flip from 8 to 10 um (28 pairs). The census's "1,707 by chance" was my misreading; corrected on the cover.
- **The grid, seven twins** (cover's table): 5 and 10 um by FEV 0.10, 0.15, 0.25, DOI only; and 10 um, 0.15 with the
  three knobs. Five seeds each to start.
- **Queued before it, at his word of 12-27:** `cd src && python -u -m pipelines.digital_twin 33328-suite2p
  34451-suite2p-delivered --then mei`, then the family MEIs of each.
- **Blocked:** the box's card is other sessions' (six runs at 01:26 on 12-28). Doug, 12-28: *"You should learn how to
  use compute on Jake's lab. Perhaps we learn to dispatch tasks there?"*; *"That way we have two ways of computing
  things. Then we'd need to sync them with the box"*. A first-look job for the lab's GPU cluster is written and waits
  for his yes; the grid would be the first real task there. The order he was told: the grid first, then 33328 and
  34451.
- **34451 (12-28):** audited against Erin's files at his word. Its blank-screen recordings are in (registration method
  4, not 5), so it has six three-knob twins' companions as 33977 has; nothing of it trained.
- **Done:** [`metamers.py`](../../../src/analyses/complete-digital-twin/metamers.py) (each seed alone, the free cells
  left out, the seven test photographs before DOI and after) and
  [`pages.py`](../../../src/analyses/complete-digital-twin/pages.py) (the drizzle, the photograph beside). The path is
  smoked on the CPU; the pages' layout only on stand-in arrays in the scratchpad. **No metamer of a complete twin
  exists yet.** After the grid's run closes: `python pages.py 33977-suite2p`, then LOOK at every page before showing.
- **The grid's command changed:** `cd src/analyses/complete-digital-twin && python -u complete_twin.py --grid
  33977-suite2p` (one twin at a time by the pipeline's packer, as the pipeline trains twins since 12-16).
- **Not built:** the MEI reader; the blank twin (needs the floored rest after DOI, which does not exist).
- **Asked of him, unanswered:** how many seeds (my default: 5 for the grid, 30 for the one he likes); whether to run
  the like-for-like drizzle check of floor-no-map against floor-no-map-three-knobs; whether to try guessing the
  unmeasured cells from the measured ones.

## Wrong turns already taken

- Showing the old side-by-side page (seeds averaged in the twin) as the evidence by eye. He judges by drizzled seeds.
- Reading the matcher's chance count as the number of wrong pairs. It is what two unrelated clouds would give.
