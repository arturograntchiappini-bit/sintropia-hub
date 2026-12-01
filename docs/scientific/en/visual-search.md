# Visual Search — Scientific references

> Reference scientific document for the implementation of **Visual Search** on the Sintropia university
> experimental platform.
> Construct measured: **selective visual attention** and search efficiency.
> Text in English, translated from the Italian original (`docs/scientific/visual-search.md`), which remains the reference
> version; citations are given in their original language.

---

## 1. Paradigm and primary citation

The participant must decide whether a defined target is present in a field of shapes. The **number of
items** (set size) and the **type of distractors** are manipulated: if the target differs by a single attribute (for example
color) the search is a *feature* search; if it differs only by the combination of two attributes (color and shape) the
search is a *conjunction* search.

**Primary citation.**

> Treisman, A. M., & Gelade, G. (1980). *A feature-integration theory of attention.* **Cognitive Psychology,
> 12**(1), 97–136. https://doi.org/10.1016/0010-0285(80)90005-5

From the abstract (read through a web search; the Europe PMC record exists but does not report the abstract): feature
integration theory proposes that features are registered early, automatically and in
parallel across the visual field, whereas objects are identified at a later stage; attention must be
directed **serially** to each stimulus when conjunctions of several separable features are needed to
distinguish objects. The authors test the predictions with visual search, texture segregation, identification and
localization. **The numerical values of the slopes in the article are not reported here because they were not read.**

---

## 2. Cognitive mechanism measured

- **Feature search.** The target "pops out": response time depends little on the number of distractors, that is,
  the slope of the RT × set size function is close to zero.
- **Conjunction search.** According to the theory, focal attention is required item by item: time increases with the
  number of items. The slope (ms per item) is the index of search efficiency.
- **Target-absent trials.** To confirm that a target is not there, in a serial model, all the items must be examined:
  a steeper slope is expected than on target-present trials. The ratio of the absent/present slopes is a reported
  measure, but **the theory was later elaborated and in part superseded**: the slope is used as a descriptive index
  of efficiency, not as proof of a serial mechanism.

---

## 3. Parameters adopted

| Parameter | Value adopted | Source |
|---|---|---|
| **Target** | **orange** circle | **Design choice** |
| **Feature distractors** | **blue** circles | **Design choice**: the target differs by color alone |
| **Conjunction distractors** | half orange squares, half blue circles | Classic conjunction-search scheme (the target shares its color with one group and its shape with the other); the specific proportions are a design choice |
| **Colors** | orange/blue | **Design choice**: they remain distinguishable with the most common red-green color vision deficiencies |
| **Set size** | 4, 8, 16 | **Design choice** (three levels suffice to estimate a line) |
| **Presence** | 50% present, 50% absent | **Design choice**, equiprobable |
| **Trials** | 96 = 2 × 3 × 2 × 8 | **Design choice**: 8 trials per cell |
| **Layout** | 6×6 grid with random jitter | **Design choice**: no overlap between items |
| **Fixation / maximum time / ISI** | 500 ms / 4000 ms / 700–1100 ms | **Design choice** |
| **Response** | ← present, → absent | **Design choice** |
| **Practice** | 8 trials with feedback | **Design choice** |

These values do not come from the original article: the platform adopts the **scheme** of Treisman & Gelade, not
their protocol.

---

## 4. Implementation mapping

Code: `src/engine/tests/visualSearch.ts`, `src/config/defaults.ts`, `src/ui/tests/VisualSearchView.tsx`.

| Element | Where | Behavior |
|---|---|---|
| Sequence | `generateVisualSearch` | Each type × set size × presence cell appears `⌊n/12⌋` times (the remainder is drawn at random); random order with seeded RNG; ISI uniform in [`isiMinMs`, `isiMaxMs`] |
| Field | `placeItems` | Distinct positions on a 6×6 grid with random jitter; exactly one target if present, none if absent |
| Condition | `conditionLabel` | `tipo-presenza-numerosità` (type-presence-set size), for example `conjunction-present-8` |
| Response | `VisualSearchView` | The trial ends at the response (`endOnResponse`); correct if ← with the target present or → with the target absent |
| RT classification | `classifyRt` | `INTERRUPTED → OMISSION → ANTICIPATION (< 150 ms) → VALID` |
| Metrics | `scoreVisualSearch` | Only `phase = 'test'`; formulas in §5 |

---

## 5. Metrics and formulas

### 5.1 RT and accuracy by search type
Mean RT of **correct and valid** trials (excluding errors, omissions and anticipations); accuracy = correct / non-interrupted trials
(omissions count as errors).

### 5.2 Search slope
For each type and for target present or absent, least-squares line of the mean RT by set size $n$:

$$\overline{RT}(n) = a + b\,n \qquad b = \frac{\sum_n (n-\bar n)(\overline{RT}(n)-\overline{RT})}{\sum_n (n-\bar n)^2}$$

$b$ is the **slope in ms per item**; $a$ the intercept. With fewer than two evaluable set sizes the metric is "—".

### 5.3 Absent/present ratio
$b_{\text{assente}}/b_{\text{presente}}$ for conjunction search, defined only if $b_{\text{presente}} > 0$.

---

## 6. Limitations

- **No normative data** and no comparison with the values of the original article.
- **Few trials per cell** (8): the slopes are noisy estimates at the individual level; for group comparisons, data are
  pooled across participants.
- **Errors and RT.** With few errors, accuracy is not very informative; the slopes use only correct trials.
- **Stimulus size.** The items are in CSS pixels: the visual angle depends on screen and viewing distance.
- **Interpretation.** A non-zero slope in a feature search or a small one in a conjunction search neither
  refutes nor confirms the theory: later literature describes a continuum of efficiency.

## Revision history

- **2026-10.** First version: engine, view, paper. Source verified on Crossref; the numerical values of the article were not
  read.
