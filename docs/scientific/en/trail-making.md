# Trail Making Test A and B — Scientific references

> Reference scientific document for the implementation of the **Trail Making Test (TMT)** on the Sintropia university
> experimental platform.
> Construct measured: **visuomotor speed** (part A) and **cognitive flexibility / executive control** (part B).
> Text in English, translated from the Italian original (`docs/scientific/trail-making.md`), which remains the reference
> version; citations are given in their original language.

---

## 1. Paradigm and citations

In **part A** the participant connects numbered circles 1, 2, 3… in order with a line; in **part B** the participant connects
them alternating numbers and letters: 1, A, 2, B, 3, C… The time to complete each part is measured. The comparison between B and A
isolates the additional demand of alternating between two sequences.

**Historical reference citation.**

> Reitan, R. M. (1958). *Validity of the Trail Making Test as an indicator of organic brain damage.* **Perceptual and
> Motor Skills, 8**(3), 271–276. https://doi.org/10.2466/pms.1958.8.3.271

**Normative data (not incorporated in the platform).**

> Tombaugh, T. N. (2004). *Trail Making Test A and B: Normative data stratified by age and education.* **Archives of
> Clinical Neuropsychology, 19**(2), 203–214. https://doi.org/10.1016/S0887-6177(03)00039-8

(Crossref records a single author with the initial "T."; the name "T. N. Tombaugh" is the one used in the literature.)

**Construct validity.**

> Sánchez-Cubillo, I., Periáñez, J. A., Adrover-Roig, D., Rodríguez-Sánchez, J. M., Ríos-Lago, M., Tirapu, J., &
> Barceló, F. (2009). *Construct validity of the Trail Making Test: Role of task-switching, working memory,
> inhibition/interference control, and visuomotor abilities.* **Journal of the International Neuropsychological Society,
> 15**(3), 438–450. https://doi.org/10.1017/S1355617709090626

From the abstract (verified on Europe PMC): in 41 healthy older adults, part A mainly reflects
visuoperceptual abilities; part B depends mainly on working memory, with a smaller role for task-switching; the
**B − A difference** reduces the visuoperceptual and working memory demands and works as a clearer measure of
executive control. Only the qualitative reading of this study is used; **no numerical values from the articles are
reported** because they were not read.

---

## 2. Cognitive mechanism measured

- **Part A.** Visual search for the next circle and movement toward it: it depends on perceptual and motor speed.
- **Part B.** In addition, holding two sequences in mind and switching from one to the other at every step.
- **Derived indices.** B − A difference and B / A ratio: how much more part B costs relative to baseline speed.

---

## 3. Parameters adopted

| Parameter | Value adopted | Source |
|---|---|---|
| **Circles per part** | **25** (part B: 13 numbers and 12 letters) | Classic TMT number (not re-verified against the text of Reitan, 1958, of which not even the abstract was read); configurable (8–51). The engine in any case limits part B to 53 circles (1, A, 2, B, …, Z, 27), once the letters run out |
| **Layout** | random positions with a minimum distance between centers of **0.11** (fraction of the side of the field) | **Design choice**: it is not the original paper layout |
| **Response** | mouse click or tap on the circle | **Design choice** (the original test is paper and pencil with line tracing) |
| **Error** | the circle flashes, no advance, the clock keeps running | **Design choice** (in the paper test the examiner corrects the error while the clock is running) |
| **Practice** | 8 circles per part | **Design choice** |

---

## 4. Implementation mapping

Code: `src/engine/tests/trailMaking.ts`, `src/config/defaults.ts`, `src/ui/tests/TrailMakingView.tsx`.

| Element | Where | Behavior |
|---|---|---|
| Labels | `trailLabels` | A: 1…n. B: 1, A, 2, B…, at most 53 labels (up to Z, 27) |
| Layout | `generateTrail` | Random positions (seeded RNG) at a minimum distance of 0.11, with a margin of 0.06, up to 4000 draws. If the field is too crowded everything is discarded and random cells of a grid `⌈√n⌉ × ⌈√n⌉` are chosen, whose centers are at least 0.11 apart up to 64 circles (the parameter goes up to 51). From 50 to 64 circles the grid spacing is exactly 0.11, so some computed distances fall below 0.11 only because of floating-point rounding (deviation below 10⁻¹²) |
| Recording | `TrailRun` | Each click is a trial: `rtMs` = time since the previous click (or since the start); an incorrect click does not advance |
| Metrics | `scoreTrailMaking` | Only `phase = 'test'`; the time of a part counts only if it was completed |

---

## 5. Metrics and formulas

Time of part $P$: $T_P = \sum_i rt_i$ over all clicks of the part (errors included), in seconds, defined only if the part
is completed. The metrics reported are $T_A$, $T_B$, the difference $T_B - T_A$ and the ratio $T_B / T_A$, the errors (clicks on the wrong
circle) and the mean time per click of each part.

---

## 6. Limitations

- **It is not the original test.** The on-screen click version changes the motor component (tracing a line vs. clicking):
  **times are not comparable with the paper normative data** (for example those of Tombaugh, 2004).
- **Non-standard layout**: the distances between circles vary across administrations.
- **No norms or cut-offs.**
- **Little data per participant:** a single administration per part; the practice effect is not controlled.

## Revision history

- **2026-10.** First version: engine, view, paper. Sources verified on Crossref; abstract of Sánchez-Cubillo et al. on
  Europe PMC.
- **2026-10-30.** Documented the minimum distance (0.11), the grid fallback that respects it (previously the missing circles
  were placed on a grid without checking the distance) and the 53-circle limit of part B.
- **2026-10-30 (re-measurement of the fallback).** The minimum distance between circles was re-measured over 3000 seeds per circle count: in the code
  prior to the fix (commit `23de699`) it was violated in 1.9% of cases at n = 45 and in 88.4% at n = 51 (the figures
  1.5% and 86.6% in the defect register are not exactly reproduced; see [migrazione-rust.md](migrazione-rust.md),
  §4.3); in the current code 0% up to n = 51, apart from floating-point rounding when the grid spacing
  is exactly 0.11 (50–64 circles). The "classic number" of 25 circles is marked as not verified against Reitan (1958).
