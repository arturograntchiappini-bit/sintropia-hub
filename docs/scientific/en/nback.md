# N-Back Task (2-back) — Scientific references

> Reference scientific document for the Sintropia experimental platform. The explanatory text is in English, translated from the Italian original (`docs/scientific/nback.md`), which remains the reference version.
> Variant used: **verbal 2-back (letters), single n-back**, go/no-go response.

---

## 1. Paradigm and primary citation

The **N-Back** task requires the participant to monitor a continuous stream of
stimuli presented in sequence and to signal each time the current stimulus is
identical to the one that appeared **n positions earlier**. In the **2-back** variant the
reference is the stimulus presented **two steps back** in the sequence.

The paradigm originates with:

> Kirchner, W. K. (1958). *Age differences in short-term retention of rapidly
> changing information.* **Journal of Experimental Psychology, 55**(4), 352–358.
> DOI: [10.1037/h0043688](https://doi.org/10.1037/h0043688)

Kirchner introduces the task as a measure of *"short-term retention of rapidly
changing information"*: the memory trace is not static but must be
continuously updated as new information arrives, so that the relevant item
slides progressively back in the sequence. It is this **continuous-stream** property
that distinguishes the N-Back from classic span tasks.

The psychometric properties of the paradigm as a measure of working memory (WM) are discussed in:

> Jaeggi, S. M., Buschkuehl, M., Perrig, W. J., & Meier, B. (2010). *The concurrent
> validity of the N-back task as a working memory measure.* **Memory, 18**(4),
> 394–412. DOI: [10.1080/09658211003702171](https://doi.org/10.1080/09658211003702171)

Jaeggi et al. (2010) reviewed the literature and conducted three experiments with variants of the task (different stimuli and loads). They
conclude that the N-back is **not a useful measure of individual differences** in working memory,
in part because of **insufficient reliability**, but that it remains useful in **experimental research** on WM and predicts
individual differences in other higher cognitive functions, such as fluid intelligence, especially at high loads.
This guides the use of the test on Sintropia: it is suited to **within-participant comparisons between conditions** (for example
two environmental conditions), and less to classifying individuals with a single score (§6).

The neural correlate of the task is established by the neuroimaging meta-analysis:

> Owen, A. M., McMillan, K. M., Laird, A. R., & Bullmore, E. (2005). *N-back working
> memory paradigm: A meta-analysis of normative functional neuroimaging studies.*
> **Human Brain Mapping, 25**(1), 46–59.
> DOI: [10.1002/hbm.20131](https://doi.org/10.1002/hbm.20131)

---

## 2. Cognitive mechanism

The N-Back simultaneously engages the three core processes of working memory:

1. Active **maintenance** of an ordered trace of the last *n* items.
2. **Continuous updating**: with each new stimulus the trace must be
   reorganized — the oldest item is discarded, the others "shift" by one
   position, and the new item enters at the end. It is the updating load, more than simple
   storage, that makes the task demanding.
3. **Comparison and temporal binding**: the current stimulus must be compared with the
   representation maintained *n* steps back, which requires binding each item
   to its serial position (item–position binding) and not merely recognizing its
   familiarity.

Because the stream is uninterrupted, the system must handle in parallel the encoding of the
new item, the recomputation of positions, and the response decision, under time
pressure. The meta-analysis by **Owen et al. (2005)**, on 668 sets of activation coordinates drawn from 24 studies,
finds consistent activations in **frontal and parietal** regions — premotor, prefrontal, cingulate, and posterior
parietal — broadly similar across verbal and non-verbal tasks and across identity and
location monitoring, with some indication of distinct fronto-parietal patterns between variants. The
localizations are a group-level result on the paradigm, not a mapping of individual scores.

A critical methodological point concerns the **familiarity strategy**: a
participant may respond "target" simply because a stimulus *feels
familiar*, without retrieving its exact serial position. To counter mere
familiarity, **lures** are introduced, that is, non-targets that repeat a letter at a lag close to *n* (§3).
Kane et al. (2007) showed, in verbal 2-back and 3-back, that lures elicit more **false alarms** than
other non-target letters, and that in the 3-back they also elicit more misses on the immediately following targets: a sign that the
task requires **controlling familiarity-based responses**.

> Kane, M. J., Conway, A. R. A., Miura, T. K., & Colflesh, G. J. H. (2007). *Working
> memory, attention control, and the N-back task: A question of construct validity.*
> **Journal of Experimental Psychology: Learning, Memory, and Cognition, 33**(3),
> 615–622. DOI: [10.1037/0278-7393.33.3.615](https://doi.org/10.1037/0278-7393.33.3.615)

The same work also reports that the N-back correlates **only weakly** with an operation span task, so the two
do not necessarily measure the same construct: the N-back has face validity as a WM task but lacks
convergent validity with at least one established measure.

---

## 3. Adopted parameters

The *Origin* column distinguishes primary sources, common practice, and **design choices**.

| Parameter | Value | Origin and rationale |
|---|---|---|
| **n (level)** | **2** (2-back); adjustable from 1 to 3 | **Design choice**: intermediate load that requires continuous updating. The instructions and the on-screen hint follow the chosen value. |
| **Letter duration** | **500 ms** | **Design choice**: time sufficient for the visual encoding of a letter. |
| **Blank screen** | **1500 ms** | **Design choice**. Together with the letter it gives a trial of **2000 ms**. The response is valid for the whole duration of the trial (letter + blank screen). |
| **No. of trials** | **360** (≈ 12 min) | **Design choice**: long block to observe stability over time (quartiles, §5.5). 360 × 2 s = 720 s. Such a long block mixes working memory and vigilance decrements: this must be kept in mind in the interpretation. |
| **Target rate** | **30%** of eligible trials (≥ n) | **Design choice**. Out of 360 trials: 107 targets (30% of 358 eligible trials) and 253 non-targets. **Fixed** number, to reduce between-block variance. |
| **Target position** | Random, **never two adjacent targets** (constraint relaxed only if necessary), never in the first n positions | **Design choice**: avoids artefacts from runs of consecutive targets. |
| **Lures** | **20%** of non-targets (`lureRate`), at **lag n−1 or n+1** (for the 2-back: lag 1 or 3), chosen at random among the possible lags | The abstract of Kane et al. (2007) mentions "n − 1" lures (in PubMed the sign is rendered as "n = 1"; the n − 1 reading, that is, items that recur one position earlier, is the usual one but is **not verified on the full text**). The addition of n+1 and the 20% share are **design choices**. The other non-targets **avoid** repetitions at those lags, so the lures are exactly those planned. |
| **Practice** | **20 trials** with feedback | **Design choice**; excluded from the metrics. |
| **Letters** | **16 consonants**: B C D F G H L M N P Q R S T V Z | **Design choice**: vowels excluded to avoid pronounceable syllables and words; J K W X Y also excluded to reduce visual and phonetic confusions. |
| **Key** | **Spacebar** on targets only | Go/no-go-type paradigm: non-targets require withholding the response. |

---

## 4. Implementation mapping

Correspondence between §3 and the code (`src/engine/tests/nback.ts`, `src/engine/sdt.ts`, `src/config/defaults.ts`, `src/ui/tests/NBackView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Parameters | `DEFAULTS.nback` | `n 2`, `letterMs 500`, `blankMs 1500`, `nTrials 360`, `targetRate 0.3`, `lureRate 0.2`, `practiceTrials 20` |
| Number of targets | `generateNBack` | `round((nTrials − n) · targetRate)` |
| Target positions | `chooseTargetPositions` | Random draw (seeded RNG) with a non-adjacency constraint; if that is not enough, the constraint is relaxed |
| Lure positions | `chooseLurePositions` | Random draw among the non-targets that have both lags available; number `round(non-target · lureRate)` |
| Letters | `generateNBack` | Target: copies the letter at lag n. Lure: copies the one at lag n−1 or n+1 if different from the one at lag n (otherwise it would be a target). Other: a letter that avoids lags n, n−1, and n+1 |
| Labels | `generateNBack` | `isTarget` and `isLure` are **recomputed** from the final sequence, so they always coincide with what the participant sees |
| Conditions in the data | `NBackView` | `target`, `lure`, `nontarget` for each trial |
| Response window | `NBackView` | 2000 ms (letter + blank screen), not terminated by the key press |
| Compatibility | `generateNBack` | Session templates saved before lures were introduced have no `lureRate`: they default to 0 lures, as before |
| Metrics | `scoreNBack` | Test trials only; interrupted trials are excluded from the counts. Formulas in §5 |

A previous version of the generator **avoided** lures instead of inserting them: recent familiarity was therefore a
perfect cue to the target. The defect has been corrected (see revision history).

---

## 5. Metrics and formulas

### 5.1 Classification of responses (per trial)

| Event | Definition |
|---|---|
| **Hit** | Spacebar press on a **target** (within the response window). |
| **Miss / Omission** | No response on a **target**. |
| **False alarm (FA)** | Press on a **non-target** (including **lures**). The FA rate on lures alone is reported separately. |
| **Correct rejection (CR)** | No response on a **non-target**. |

With `nTarget` = number of targets and `nNonTarget` = number of non-targets in the block:

- Raw **hit rate**: `H = nHit / nTarget`
- Raw **false-alarm rate**: `F = nFA / nNonTarget`
- Constraints: `nHit + nMiss = nTarget` and `nFA + nCR = nNonTarget`.

### 5.2 Sensitivity: d′ (d-prime)

Perceptual-mnemonic sensitivity is measured with the **d′** of Signal Detection
Theory (SDT), which separates discriminative ability from the response criterion:

```
d′ = z(H) − z(F)
```

where **z(·)** is the quantile function of the standard normal (the inverse of the CDF,
the *probit* function), `H` is the hit rate and `F` the false-alarm rate.

### 5.3 Loglinear correction (to avoid infinite values)

When `H = 1` or `F = 0`, `z(·)` diverges to ±∞ and d′ is undefined —
a frequent situation with few trials or extreme performance. The
**loglinear correction** of Hautus (1995) is therefore adopted, applied **always** (not only in
extreme cases), adding 0.5 to hits and false alarms and 1 to the total number of signal and
noise trials **before** computing the rates:

```
H_ll = (nHit + 0.5) / (nTarget + 1)
F_ll = (nFA  + 0.5) / (nNonTarget + 1)

d′   = z(H_ll) − z(F_ll)
```

> Hautus, M. J. (1995). *Corrections for extreme proportions and their biasing effects
> on estimated values of d′.* **Behavior Research Methods, Instruments, & Computers,
> 27**(1), 46–51. DOI: [10.3758/BF03203619](https://doi.org/10.3758/BF03203619)

From the abstract (verified on the publisher's page): Hautus compares, with Monte Carlo simulations, the 1/(2N) rule, which
corrects only extreme proportions, and the log-linear rule, which adds 0.5 to every cell of the contingency table
regardless of its content. The log-linear rule yields **less biased** estimates of $d'$, which however **always underestimate** the population
$d'$; the 1/(2N) rule is more biased and may over- or underestimate it. Applying it always, as Sintropia does,
follows the definition of the rule; the slight systematic underestimation should be kept in mind when comparing absolute values.

*(Complementary — response criterion / bias, optional):*

```
c = −0.5 · ( z(H_ll) + z(F_ll) )
```

positive values indicate a conservative criterion (a tendency not to press), negative values a
liberal criterion.

### 5.4 Response times (RT)

Computed **only on valid hits** (correctly detected targets), excluding omissions
and false alarms:

- **Mean RT** of hits: `mean(RT_hit)`
- **Standard deviation** of hits: `sd(RT_hit)`

A hit with $RT < 150\,\text{ms}$ is classified as an anticipation: it counts as a hit in the counts and in $d'$, but does not
enter the RTs. No other outlier exclusions are applied.

### 5.5 Analysis by temporal quartiles of the block (stability over time)

The block is divided into **4 contiguous quartiles** of trials (~90 trials, ~3 min each), as balanced as possible: if
the number of trials is not divisible by 4, the first `n mod 4` quartiles have one extra trial (no quartile is left empty). For each quartile the
platform reports `d′`, with the loglinear correction applied to the counts of the individual quartile. Hits, false alarms,
and RTs per quartile are not computed in the summary but can be derived from the raw data (one row per trial, with condition,
response, and flag).

The Q1→Q4 comparison indicates any decline over time (vigilance, fatigue). With about 27 targets and 63 non-targets
per quartile (107 and 253 over the block), the $d'$ of a quartile is a **noisy** estimate: it should be read as a trend, not as a point measure.

### 5.6 False alarms on lures

`Falsi allarmi su lure` and `Tasso di falsi allarmi su lure` $= 100 \cdot n_{\text{FA su lure}} / n_{\text{lure}}$ measure
how far the response is driven by familiarity (Kane et al., 2007). A lure rate much higher than that on the other
non-targets indicates a familiarity-based strategy. Lures also count as non-targets in the computation of $F$ and $d'$.

---

## 6. Limitations and cautions

- **Reliability and individual differences.** Jaeggi et al. (2010) find the reliability insufficient for using
  the N-back as an individual measure of WM. On Sintropia the results are more defensible as a comparison **between conditions
  within the same participant** than as an absolute score.
- **Convergent validity.** Kane et al. (2007) report a weak correlation with operation span: the N-back is not
  interchangeable with other WM tasks.
- **Long block.** 12 minutes confound working memory and vigilance.
- **A single level and a single type of stimulus** (letters): no generalization to other loads or to spatial stimuli.
- **Response times in the browser**: see [RT validation](validazione-rt.md).

---

### References (list)

- Kirchner, W. K. (1958). *Age differences in short-term retention of rapidly changing information.* **Journal of Experimental Psychology, 55**(4), 352–358. DOI: [10.1037/h0043688](https://doi.org/10.1037/h0043688)
- Jaeggi, S. M., Buschkuehl, M., Perrig, W. J., & Meier, B. (2010). *The concurrent validity of the N-back task as a working memory measure.* **Memory, 18**(4), 394–412. DOI: [10.1080/09658211003702171](https://doi.org/10.1080/09658211003702171)
- Owen, A. M., McMillan, K. M., Laird, A. R., & Bullmore, E. (2005). *N-back working memory paradigm: A meta-analysis of normative functional neuroimaging studies.* **Human Brain Mapping, 25**(1), 46–59. DOI: [10.1002/hbm.20131](https://doi.org/10.1002/hbm.20131)
- Kane, M. J., Conway, A. R. A., Miura, T. K., & Colflesh, G. J. H. (2007). *Working memory, attention control, and the N-back task: A question of construct validity.* **Journal of Experimental Psychology: LMC, 33**(3), 615–622. DOI: [10.1037/0278-7393.33.3.615](https://doi.org/10.1037/0278-7393.33.3.615)
- Hautus, M. J. (1995). *Corrections for extreme proportions and their biasing effects on estimated values of d′.* **Behavior Research Methods, Instruments, & Computers, 27**(1), 46–51. DOI: [10.3758/BF03203619](https://doi.org/10.3758/BF03203619)

## Revision history

- **Scientific revision 2026-10.** **Fixed a generator defect**: lures at lag n−1 and n+1 were avoided
  instead of inserted, contrary to the purpose stated in the paper and making familiarity a perfect cue. Now a
  share `lureRate` (20%) of non-targets consists of lures and the summary reports false alarms on lures.
  All references verified on Crossref/Europe PMC; unverified claims rewritten (Jaeggi, Owen,
  Kane); added the limitations section with reliability. The instructions and the on-screen hint now follow the
  chosen level n (previously fixed at 2). The paper stated hits, FAs, and RT per quartile, whereas the code computes only
  d′: aligned with the code.
- **Criterion c.** Alongside **d′**, the **response criterion c** (response
  bias) is now reported, with the same loglinear correction of Hautus:
  `c = −0.5 · (z(H) + z(F))`. `c > 0` indicates a conservative criterion (a tendency not to
  respond), `c < 0` a liberal one; it separates *response tendency* from
  *sensitivity* (d′). Overall d′ and d′ per temporal quartile remain.
- **2026-10-30.** Balanced quartiles documented (fixed in `splitIntoChunks` the last quartile that could be left
  empty); corrected the counts per quartile (about 27 targets and 63 non-targets); toned down the summaries of Jaeggi et al. (2010)
  ("in part" for insufficient reliability) and of Owen et al. (2005), as in the abstracts.
- **2026-10-30 (Hautus and Kane).** Read the abstract of Hautus (1995) on the publisher's page: added that the log-linear
  correction is the least biased but always underestimates the population $d'$. Re-read the abstract of Kane et al. (2007)
  on PubMed: the attribution of lures to lag n−1 is now marked as a reading not verified on the full text (the sign is
  ambiguous in the record). Re-verified on Europe PMC the abstracts of Jaeggi et al. (2010) and Owen et al. (2005).
