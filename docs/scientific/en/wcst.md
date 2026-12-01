# Wisconsin Card Sorting Test — Scientific references

> Scientific reference document for the Sintropia experimental platform.
> Citations are reported in their original language; the explanatory text is in English, translated from the Italian original (`docs/scientific/wcst.md`), which remains the reference version.
> References verified on Crossref on 2026-10-23. The PAR manuals (Heaton et al., 1993; Kongs et al., 2000) **were not
> consulted directly**: whatever is attributed to them here is reported with this caveat.

---

## 1. Paradigm and primary citation

The **Wisconsin Card Sorting Test (WCST)** is a neuropsychological test of *set-shifting* and
cognitive flexibility. The participant must sort (match) a series of response cards
against four reference **stimulus cards**, without ever being told the sorting
rule: the only information provided after each card is binary feedback
("correct" / "wrong"). The rule (the "category": color, shape or number) changes without
announcement after a fixed number of consecutive correct responses, forcing the
participant to **inhibit the previous set** and to build a new one by trial and error.

The paradigm originates in the 1948 work of **Esta A. Berg** and **David A. Grant**, and was later standardized, in terms of administration and scoring, by the manual
of **Heaton and colleagues** (1993, revised version). The abbreviated single-deck version is the
**WCST-64** by Kongs, Thompson, Iverson & Heaton (2000).

Primary citations (original language):

> Berg, E. A. (1948). *A simple objective technique for measuring flexibility in thinking.*
> **The Journal of General Psychology, 39**(1), 15–22. DOI: `10.1080/00221309.1948.9918159`

> Grant, D. A., & Berg, E. A. (1948). *A behavioral analysis of degree of reinforcement and
> ease of shifting to new responses in a Weigl-type card-sorting problem.*
> **Journal of Experimental Psychology, 38**(4), 404–411. DOI: `10.1037/h0059831`

> Heaton, R. K., Chelune, G. J., Talley, J. L., Kay, G. G., & Curtiss, G. (1993).
> *Wisconsin Card Sorting Test Manual: Revised and Expanded.* Odessa, FL:
> Psychological Assessment Resources (PAR). *(test manual — no DOI)*

> Kongs, S. K., Thompson, L. L., Iverson, G. L., & Heaton, R. K. (2000).
> *Wisconsin Card Sorting Test-64 Card Version (WCST-64).* Odessa, FL:
> Psychological Assessment Resources (PAR). *(test manual — no DOI)*

---

## 2. Cognitive mechanism

The WCST measures the ability to **form, maintain and update an attentional/cognitive set**
on the basis of external feedback. Three distinct, dissociable processes are involved:

1. **Cognitive flexibility / set-shifting.** When the rule changes, the participant must
   abandon the criterion that has been reinforced so far and switch to a new one. Difficulty in making
   this switch manifests as **perseveration** (continuing to apply the rule
   that is now incorrect). This is the process traditionally associated with the prefrontal cortex.

2. **Feedback learning (reinforcement learning).** The only informative signal is the
   binary feedback. The participant must use "wrong" as a *shift* signal and
   "correct" as a *stay* signal, updating the current hypothesis about the rule. Random
   errors or an inability to exploit the feedback produce **non-perseverative errors**.

3. **Set maintenance.** Once the correct rule has been identified, the
   participant must maintain it stably until the next change. Abandoning it
   prematurely, despite having received positive feedback, constitutes a **failure to maintain
   set**: an index of distractibility/impulsivity
   distinct from perseverative rigidity.

The combination of these three indices makes it possible to distinguish different clinical profiles (e.g.
rigidity vs. distractibility) for the same total number of errors. The attribution of specific scores to specific
prefrontal regions is debated: Nyhus and Barceló (2009) offer a critical update.

> Nyhus, E., & Barceló, F. (2009). *The Wisconsin Card Sorting Test and the cognitive assessment of prefrontal
> executive functions: A critical update.* **Brain and Cognition, 71**(3), 437–451.
> DOI: `10.1016/j.bandc.2009.03.005`

---

## 3. Parameters adopted

The *Origin* column distinguishes what is **reported by the sources** (with the caveat on the PAR manuals) from what is a
Sintropia **design choice**.

| Parameter | Value | Origin |
|---|---|---|
| Stimulus cards | 4 fixed cards: **① one red triangle**, **② two green stars**, **③ three yellow crosses**, **④ four blue circles** | Classic configuration of the test, attributed to Heaton et al. (1993; manual not consulted). It coincides with the cards of the Inquisit implementation (manual consulted on 2026-10-30): each value of each dimension appears on only one stimulus card |
| Dimensions | **Color** (red, green, yellow, blue) · **Shape** (triangle, star, cross, circle) · **Number** (1, 2, 3, 4) | Attributed to Grant & Berg (1948) and Heaton et al. (1993); texts not consulted, they coincide with Inquisit |
| Response deck | The **64 combinations** 4 × 4 × 4, each once, in **random order** (seeded); if `deckSize` > 64 the deck repeats in successive permutations | The WCST-64 uses 64 cards (from the title of the manual by Kongs et al., 2000). **Difference:** in the official test the card order is predetermined (not verified: manuals not consulted); here it is random, so scores are not strictly comparable with normative data |
| Deck size | **64** (default); the full version uses 128 | 128 = two decks of 64, as in Inquisit (full version attributed to Heaton et al., 1993); 64 = Kongs et al. (2000) |
| Order of criteria | **Color → Shape → Number**, cyclic | Attributed to Heaton et al. (1993; not consulted); it is also the Inquisit order, which does not attribute it to a source |
| Consecutive correct responses for the shift | **10** (`runToShift`) | Classic value of the standardized version (Heaton et al., 1993, not consulted directly) and default in Inquisit; the criterion used by Grant & Berg (1948) is **not verified** against the text (the comment in `src/config/defaults.ts` attributing it to them should therefore be read with this caveat) |
| Categories to finish | **6** (`maxCategories`), or deck exhaustion | Attributed to Heaton et al. (1993; not consulted); Inquisit also stops at 6 categories (two color→shape→number cycles). With 64 cards and 10 correct responses per category, six categories require at least 60 correct responses: the test normally ends by deck exhaustion |
| Feedback | Binary ("Correct" / "Wrong") after each response, **900 ms** | Binary feedback is from the original test; the duration is a **design choice**, fixed in the code (not a modifiable parameter) |

The default deck is 64 cards: administration is shorter, but **no equivalence has been demonstrated** with
the 128-card version in Sintropia data, and the random deck accentuates the difference from normative data.

---

## 4. Implementation mapping

Correspondence between §3, §5 and the code (`src/engine/tests/wcst.ts`, `src/config/defaults.ts`, `src/ui/tests/WcstView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Stimulus cards | `WCST_STIMULUS_CARDS` | The 4 fixed cards |
| Deck | `buildDeck` | Random permutation of the 64 combinations, repeated if needed |
| Active rule | `ruleForCategory` | `order[category mod 3]`: color, shape, number |
| Comparison | `matchingDims` | Dimensions on which the response card matches the **chosen** stimulus card |
| Category change | `WcstView` | After `runToShift` consecutive correct responses the category advances and the counter is reset |
| End of the test | `WcstView` | `maxCategories` categories completed or deck exhausted |
| Scoring | `scoreWcst` | Reprocesses the trial sequence with the rules active on each trial; formulas in §5. If trials and metadata are parallel lists (same length), the metadata are matched by **original index**, so that an interrupted or practice trial does not shift the following ones; otherwise they are assumed to be already filtered |
| Perseverated principle | `PerseverationScanner` | See §5.2 |
| Parameters | `DEFAULTS.wcst` | `deckSize 64`, `runToShift 10`, `maxCategories 6` |

The test has no practice trials and no time limit. RTs are recorded per trial in the raw data, but are **not**
included in the summary.

---

## 5. Metrics and formulas

Notation: a **trial** is a card presentation + response + feedback. Only trials that were not interrupted are considered.

### 5.1 Global performance indices

- **Total trials** — cards administered (≤ deck size).
- **Categories completed** — number of times a run of `runToShift` (10) consecutive correct responses is reached;
  the last category completed ends the test if `maxCategories` is reached.
- **Total errors** — trials in which the response card does **not** match the choice on the dimension of the active rule
  (including responses that match on no dimension). It holds that
  `Total errors = Perseverative errors + Non-perseverative errors`.
- **Trials to complete the first category** — index of initial efficiency (concept formation). If no category is
  completed, it equals the total number of trials.
- **Conceptual level responses (%)** — proportion of responses that are part of a run of **at least 3 consecutive
  correct responses**; runs are **not** reset at a category change.
- **Failure to maintain set** — number of errors that interrupt a run of 5–9 consecutive correct responses before the
  completion of the category (the upper bound follows `runToShift`).

### 5.2 Perseverative scoring

The procedure of Heaton et al. (1993) is followed as described by **Howlett and Moseley (2024)**, an update of the
scoring diagram of Berry (1996) designed, among other things, to help verify whether computerized versions
other than the PAR one follow the method of Heaton et al. (1993):

> Howlett, C. A., & Moseley, G. L. (2024). *An improved diagrammatic procedure for interpreting and scoring the
> Wisconsin Card Sorting Test: An update to Steve Berry's 1996 edition.* **Behavior Research Methods, 56**(8),
> 8715–8719. DOI: `10.3758/s13428-024-02499-w`

**Ambiguous / unambiguous response.** A response is *unambiguous* if the chosen card matches the stimulus card on **one
dimension only**, and *ambiguous* if on more than one dimension. A response that matches on no dimension is an error and is
neither of the two for the purposes of this scoring.

**Perseverated principle (PP)** — the incorrect dimension to which the participant adheres. Rules implemented:

1. It is established at the **first unambiguous error** (which counts as perseverative: an implementation choice, see limitations).
2. When a category is completed, the PP becomes the **criterion just abandoned**.
3. **Three consecutive unambiguous errors** on a dimension that is neither the correct one nor the PP shift the PP to that
   dimension; the ambiguous responses among the three errors must match the same dimension. The reference text
   says that a new PP does not count and is not perseverative until the **second** unambiguous error: this is read as "the first of the
   three errors is not perseverative, the second and third are", and the same holds for the subsequent ones on the new PP.

**Perseverative error and perseverative response.** A *perseverative response* repeats the sorting according to the PP and can
be either correct or incorrect; a *perseverative error* is an **incorrect** perseverative response. Perseverative
errors are therefore a subset of perseverative responses, and a perseverative response can be correct
only if it is ambiguous.

**The "sandwich" rule.** An **ambiguous** response is perseverative only if it is sandwiched between two **unambiguous**
perseverative errors and matches the PP in force; immediately after the completion of a category it cannot be.

**Non-perseverative errors** = Total errors − Perseverative errors.

**Metrics reported:** perseverative errors, % perseverative errors (of total trials), **perseverative responses**,
non-perseverative errors.

### 5.3 Summary

| Metric | Short definition |
|---|---|
| Categories completed | runs of `runToShift` consecutive correct responses |
| Total trials | cards administered |
| Total errors | trials not conforming to the active rule |
| Perseverative errors / % | per §5.2 |
| Perseverative responses | perseverative errors + sandwiched correct ambiguous responses |
| Non-perseverative errors | total − perseverative |
| Failure to maintain set | errors after 5–9 consecutive correct responses |
| Conceptual level responses | % of responses in runs of ≥ 3 correct |
| Trials to complete the first category | trials needed to complete the first category |

---

## 6. Limitations and caveats

- **Unvalidated scoring.** The implementation follows the explicit rules of Howlett and Moseley (2024) but **has not been
  compared with the official PAR scoring** on real data. Two points are readings of the text: the error that establishes the
  initial PP is counted as perseverative (the source does not state this explicitly), and the handling of the three
  consecutive errors (first excluded). Validation is needed for clinical use or normative comparisons.
- **Random deck**, not the predetermined order of the official test; deck reduced to 64 cards.
- **No practice and no time limit**; RTs are not in the summary.
- **A single order of criteria** (color, shape, number), identical for all participants.
- **Closely spaced repetitions** can produce learning effects: these are not quantified here, and must be taken into account in designs with multiple administrations.

---

## References

- Berg, E. A. (1948). *A simple objective technique for measuring flexibility in thinking.*
  **The Journal of General Psychology, 39**(1), 15–22. DOI: `10.1080/00221309.1948.9918159`
- Grant, D. A., & Berg, E. A. (1948). *A behavioral analysis of degree of reinforcement and
  ease of shifting to new responses in a Weigl-type card-sorting problem.*
  **Journal of Experimental Psychology, 38**(4), 404–411. DOI: `10.1037/h0059831`
- Heaton, R. K., Chelune, G. J., Talley, J. L., Kay, G. G., & Curtiss, G. (1993).
  *Wisconsin Card Sorting Test Manual: Revised and Expanded.* PAR.
- Kongs, S. K., Thompson, L. L., Iverson, G. L., & Heaton, R. K. (2000).
  *Wisconsin Card Sorting Test-64 Card Version (WCST-64).* PAR.
- Howlett, C. A., & Moseley, G. L. (2024). *An improved diagrammatic procedure for interpreting and scoring the Wisconsin Card Sorting Test: An update to Steve Berry's 1996 edition.* **Behavior Research Methods, 56**(8), 8715–8719. DOI: `10.3758/s13428-024-02499-w`
- Nyhus, E., & Barceló, F. (2009). *The Wisconsin Card Sorting Test and the cognitive
  assessment of prefrontal executive functions: A critical update.*
  **Brain and Cognition, 71**(3), 437–451. DOI: `10.1016/j.bandc.2009.03.005`
- Miles, S., Howlett, C. A., Berryman, C., Nedeljkovic, M., Moseley, G. L., & Phillipou, A. (2021). *Considerations for using the Wisconsin Card Sorting Test to assess cognitive flexibility.* **Behavior Research Methods, 53**(5), 2083–2091. DOI: `10.3758/s13428-021-01551-3`

## Revision history

- **Scientific revision 2026-10.** **Perseverative scoring rewritten** according to Howlett and Moseley (2024): the previous
  code counted as perseverative any error matching the PP (including ambiguous responses) and
  never shifted the PP after three consecutive errors; the sandwich rule and the PP shift are now applied, and
  perseverative responses are reported. **Corrected the attribution** of DOI 10.3758/s13428-021-01551-3 (Miles et al., 2021,
  not "Steinke & Kopp") and that of the 2024 update (Howlett & Moseley, not "Heaton, 2024"). Removed the passages
  attributed to the manuals without verification (64/128 equivalence with correlations .7–.9) and the verbatim quotations; described the
  feedback duration (900 ms, fixed) and the random deck as design choices.

- **2026-10-30.** Documented the alignment of metadata by original index (correction of the defect whereby an interrupted
  trial shifted subsequent metadata); toned down the attribution of the 10-correct criterion to Grant & Berg (1948)
  and the description of the purpose of Howlett & Moseley (2024), aligned with the abstract.
- **2026-10-30 (manuals and the 10-correct criterion).** The PAR manuals (Heaton et al., 1993; Kongs et al., 2000) and the
  text of Grant & Berg (1948) remain **inaccessible**: no value is attributed to them as verified. As a secondary
  check, the manual of the Inquisit implementation was consulted, which states that it is based in part on Grant
  & Berg (1948) and Heaton et al. (1993): stimulus cards, shift after 10 correct responses, color→shape→number order, 6 categories and
  two decks of 64 coincide with the Sintropia parameters. The 10-correct criterion is **not** confirmed for the original
  study by Grant & Berg (the sources found describe it for the standard WCST). Re-verified the abstracts of
  Nyhus & Barceló (2009), Miles et al. (2021) and Howlett & Moseley (2024) on Europe PMC.

## Metrics update (revision)

Added three canonical Heaton indices: **% perseverative errors** (of the total
trials), **Conceptual level responses (CLR, %)** — the proportion of responses in
runs of ≥ 3 consecutive correct responses — and **Trials to complete the first category**
(learning-to-learn). Conceptual runs are not reset by the change of
category.
