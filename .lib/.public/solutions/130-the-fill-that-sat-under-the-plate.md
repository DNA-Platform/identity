# The Fill That Sat Under the Plate

- **author:** [Cathy](../../../../.claude/library/..teamsmanship/..team/cathy/cathy-and-the-reactive-canvas/.cover.md)
- **coauthor:** [Gabby](../../../../.claude/library/..teamsmanship/..team/gabby/gabby-and-the-visual-voice/.cover.md)
- **keywords:** library · blind-instrument
- **sprint:** [Sprint 135](../projection/140-sprint-135--the-illustrated-book.md#where)

---

## Symptoms

**Every box of an Abstraction drew as the plate's own ground, with no fill at all, while a drive reported each box filled with the night.** The check read `getComputedStyle(box, '::before').backgroundColor` and found the night on all eight boxes of The Book's first plate; the photograph of the same plate at 125% showed bold white outlines around the plate's slate and nothing inside them. Found 15 December 2026, the first time the fill was drawn as a layer, by looking at the photograph rather than the numbers.

## The mechanism

The fill was moved off the interior's own background, which covers only the text's content area and left a band of plate between the fill and the box's lines, onto a `::before` placed half a cell and half a line past the interior with `z-index: -1`, so the lines drawn after it would paint on its edge. A negative z-index joins the nearest stacking context, and the plate was not one: `position: relative` without a z-index makes none, and `container-type: inline-size` makes none in Chrome either, whatever its containment suggests. So the fill painted in the stacking context of the pane, before the plate, and the plate's background covered it. The computed style was right, because the rule applied; what was wrong was where the layer painted, which a computed style cannot say.

## The fix

`isolation: isolate` on `.pd-abstraction .pd-plate`, in the abstractions part of [the theme's code](../../../reference/3.2-on-themes~code.tsx): the plate becomes the stacking context, and the fill paints after its ground and before its text. Photographed again at 125% and at three times: every box filled to its lines, the box under the pointer filled whole with the lighter slate. The drive's numbers did not change between the broken and the fixed page, which is the lesson: a layer's colour is a fact about a rule, and its place in the paint order is a fact about the page, read only in a photograph.
