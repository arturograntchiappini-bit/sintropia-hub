# Automatic data validation (RT) — Scientific references

> Methodological document for the Sintropia cognitive testing platform.
> It defines the scientific conventions adopted for the handling, cleaning
> and automatic validation of reaction times (RT) before
> any statistical analysis. Citations are reported in their original
> language (English); the explanatory text is in English, translated from the Italian original (`docs/scientific/validazione-rt.md`), which remains the reference version.

> **Caveat on sources.** The references (authors, title, journal, year, volume, pages) were verified on
> Crossref on 2026-10-23. For Whelan (2008) **only the abstract** was read (publisher's page): the full text is
> not accessible. For this reason, the statements attributed to Whelan beyond the abstract are **paraphrases not verified against the
> text**, without quotation marks or page numbers. For Ratcliff (1993) and Ulrich & Miller (1994) the
> abstracts were read (Europe PMC).

---

## 1. Rationale (why RT data must be cleaned before analysis)

Raw reaction times **cannot be analyzed directly**. The
distribution of RTs is typically skewed (positive skew), contains
extreme values (outliers) and is heterogeneous in variance; applying hypothesis tests
(e.g. ANOVA) to data with these characteristics reduces statistical power and
can lead to failing to detect a real effect.

From the abstract of Whelan (2008), verified: the most common analyses (for example analysis of variance on the sample
mean) are usually unsuitable for RT data because they have **low power** to detect real differences between
conditions, and some approaches can produce results that are artefacts of the method; analyzing the entire
distribution of RTs is more effective. The link with skew, outliers and heteroscedasticity is, according to Whelan
(paraphrase not verified against the text), the reason for this loss of power.

The crucial point is that **not all observed RTs reflect the cognitive
process of interest** (also stated by Whelan, 2008; paraphrase not verified against the text). Some are too fast
to be driven by the stimulus (anticipatory responses / *fast guesses*), others are anomalous because the
participant was inattentive or distracted.

Consequently, before computing any indicator (mean, median,
standard deviation, error rates) a phase of **deterministic validation and
cleaning** is necessary, to separate valid trials from spurious ones. Ratcliff
(1993) evaluated the power of several methods for limiting the effect of
outliers in ANOVA (transformations and cutoffs) and showed that robust measures
are much less affected by outliers and cutoffs than measures based on moments
(mean, variance). Cleaning, therefore, is not a cosmetic option but a choice
that affects inference.

**References:** Whelan (2008), DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630);
Ratcliff (1993), DOI: [10.1037/0033-2909.114.3.510](https://doi.org/10.1037/0033-2909.114.3.510).

---

## 2. Anticipation filter (RT < 150 ms → "Anticipation Error"): rationale and source

**Rule:** every trial with `RT < 150 ms` is marked as **`ANTICIPATION`**
("Anticipation Error") and **excluded** from reaction-time analyzes
(but not deleted — see §5).

### Physiological rationale

A genuine reaction time requires an irreducible chain of events:
sensory transduction → neural transmission → central processing
(perception + decision) → motor response programming and execution.
This chain has a **physiological lower limit**: no *stimulus-driven*
response can be completed below ~100 ms.

According to Whelan (2008), who cites Luce (1986), genuine RTs have a minimum value of at least 100 ms, the time of the
physiological processes of stimulus perception and motor response; shorter times may be, for example,
guesses, and are normally eliminated with a cutoff between 100 and 200 ms. (Paraphrase of a quotation reported in the
original working document, **not verified against the text** of Whelan or of Luce, 1986.)

The conceptual point is clear-cut: **a response faster than this threshold is not
cognitively driven**. There was simply not enough time for the stimulus to be
perceived, processed and transformed into action; the response is therefore the product
of a **reflex, a *fast guess* or a motor anticipation**
already programmed before the appearance of the stimulus. Including it
would contaminate the RT distribution with events that do not
belong to the process being measured.

### Why 150 ms

The literature does not fix a single threshold: Whelan (2008, citing Luce, 1986; not verified against the text) indicates an
**interval between 100 and 200 ms**, and for example the PVT of Basner and Dinges (2011, verified) counts responses below
100 ms as false starts. The value of **150 ms** adopted by the
platform lies in the middle of this window (it is a **design
choice**, not a value prescribed by a source):

- it is **above** the absolute minimum of ~100 ms, so it also captures
  "almost plausible" anticipations that a 100 ms cutoff would let through;
- it is **below** the upper limit of 200 ms, so it does not sacrifice genuine but
  fast RTs (which in many simple tasks are legitimate).

In short: `RT < 150 ms` does not identify a "very good" response, but a
response that is **in all probability not driven by the stimulus** (below ~100 ms
it is not, according to Luce, 1986, as reported by Whelan, 2008, not verified against the text; between 100 and 150 ms the
threshold is a precautionary choice), and is
therefore treated as an anticipation error.

**References:** Whelan (2008), DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630);
Luce, R. D. (1986). *Response Times: Their Role in Inferring Elementary Mental
Organization.* Oxford University Press (primary source of the ~100 ms limit).

---

## 3. Omission filter (window closed without a response → "Omission Error", never a null/infinite value)

**Rule:** if the **response window closes without the participant having
responded**, the trial is marked as **`OMISSION`** ("Omission Error").
The associated RT **must never be stored as a conventional numeric
value** (`0`, `-1`, `NaN`, `Infinity`, or the timeout value): the code
records it as `null` (absence of a value, not a number), an empty cell in the CSV.

### Rationale

An omission **is not a reaction time**: it is the *absence* of an event. Treating it
as a number introduces a serious methodological error:

- inserting a "0" or a small value **artificially lowers the mean** and
  simulates a non-existent very fast performance;
- inserting the timeout value or `Infinity` **inflates mean and variance** and
  destroys the shape of the distribution;
- inserting `NaN` (or a `null` treated as a number) into a numeric vector makes downstream calculations
  **non-deterministic** (propagation of `NaN`, undefined orderings,
  crashes of statistical engines): for this reason the metrics filter out
  trials without RT before any calculation.

For this reason the omission is coded as a **distinct categorical event**, not as a
time measure. The information it carries (an attentional lapse, a failure to
detect the stimulus) is real and must be preserved, but it belongs to the **accuracy
analysis** (omission rate), **not to the RT distribution**.
Only trials with a response actually emitted within the window can
provide an RT; the others are classified and counted separately.

This principle — a clear separation of "the time of a response that occurred" from
"a response that did not occur" — is consistent with the general criterion in the literature
whereby only **RTs actually observed and
pertinent to the process of interest** enter the analysis of times (Whelan, 2008; Ratcliff, 1993).

**References:** Whelan (2008), DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630);
Ratcliff (1993), DOI: [10.1037/0033-2909.114.3.510](https://doi.org/10.1037/0033-2909.114.3.510).

---

## 4. Within-subject variance (standard deviation of RTs of correct, valid responses only)

**Operational definition:** **intra-individual variability** is the **standard
deviation of the reaction times computed on `VALID` and `correct` trials only** of
a single participant. Anticipations, omissions, interrupted trials and incorrect
responses **are excluded** from the calculation, because otherwise their presence would
artificially inflate the estimate of dispersion.

### Meaning: stability vs. "seesaw" performance

Whereas the mean (or median) of RTs measures *how fast* a participant is, the
within-subject standard deviation measures *how consistent* they are. It is an indicator of
**attentional stability**:

- **Low SD** → **regular and stable** performance: times stay
  compact around the central value, a sign of continuous attentional control;
- **High SD** → "**seesaw**" performance: alternation of fast
  and slow responses, typically produced by momentary **attentional lapses**,
  i.e. transient drops in vigilance.

Intra-individual RT variability is recognized in the literature as a sensitive
**behavioral marker**: high within-subject variability is
associated with attentional dysfunction: in the meta-analysis of Kofler et al. (2013) of
319 studies, greater RT variability emerges as a stable characteristic
of ADHD (and of other clinical disorders), robust to differences between studies; it is
therefore not specific to ADHD. For this reason the platform
treats it as a first-class metric, not as a mere by-product of the
mean.

### Formula (sample standard deviation, n − 1 correction)

The **sample standard deviation** with Bessel's correction (divisor
`n − 1`) is used, not the population one (`n`). On a sample of `n` valid and correct RTs
`{x_1, …, x_n}` with sample mean `x̄`:

```
        ┌   1     n            ┐
SD =    │ ───── · Σ (x_i − x̄)² │ ^ (1/2)
        └  n−1   i=1           ┘
```

or, in linear form:

```
SD = sqrt( ( Σ_{i=1..n} (x_i − mean)² ) / (n − 1) )
```

**Why `n − 1` and not `n`:** the data collected in a session are a
**sample** of the participant's possible RTs, not the entire theoretical population of
their times. The sample mean `x̄` is itself estimated from the same data and
"absorbs" one degree of freedom; dividing by `n` would systematically
underestimate the true variance. Bessel's correction (`n − 1`) makes the
variance estimate **unbiased**. With `n < 2` valid trials the SD
is undefined. **Current limitation:** the engine returns `0` in that case, and the summaries show 0: it must be read as
"not computable", not as zero variability. In the raw data the number of valid trials can always be reconstructed.

The standard deviation is the usual dispersion parameter to report alongside central tendency (the
recommendation is attributed to Whelan, 2008, in the original working document: **not verified against the text**).

**References:** Whelan (2008), DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630);
Kofler, M. J., et al. (2013). *Reaction time variability in ADHD: A meta-analytic
review of 319 studies.* DOI: [10.1016/j.cpr.2013.06.001](https://doi.org/10.1016/j.cpr.2013.06.001).

---

## 5. Principle of raw data preservation

**Fundamental rule:** invalidated trials are **never discarded or
deleted**. They are **marked with a flag** and **remain in full in the
exports**.

### The set of flags

Each trial receives exactly one status:

| Flag           | Meaning                                                           | Included in RT analyzes? |
|----------------|-------------------------------------------------------------------|:-----------------------:|
| `VALID`        | Response emitted within the window, RT ≥ 150 ms                   | Yes                     |
| `ANTICIPATION` | RT < 150 ms — anticipatory response / *fast guess* (§2)           | No                      |
| `OMISSION`     | Window closed without a response (§3)                             | No                      |
| `INTERRUPTED`  | Interrupted trial (abandonment, technical interruption, forced pause) | No                  |

### Rationale: transparency, reproducibility and sensitivity analysis

Marking rather than deleting is not a stylistic preference, but a **methodological
necessity**:

1. **The threshold is a choice, not a law of nature.** The literature shows that
   *the result depends on the chosen cutoff*. Ratcliff (1993, abstract) compares the power of methods for limiting
   outliers in ANOVA, including transformations and cutoffs, and shows that measures based on moments are affected by outliers
   and cutoffs much more than robust measures. Ulrich and Miller (1994, abstract) show that truncation (excluding
   RTs outside a preset interval) can **distort** the mean, median, standard deviation and skew, with
   biases even larger than some frequently studied experimental effects, and alter linear relationships, additive patterns and
   hazard functions, while having **little effect on statistical power**; they propose procedures to control
   these biases. According to Whelan (2008; paraphrase not verified against the text) there is no reliable rule for setting
   absolute cutoffs, because they depend on the observed data.

   If the excluded trials were destroyed, it would be **impossible to recompute** the
   results with a different threshold or to carry out **sensitivity analyzes**. With the
   raw data preserved and flagged, every cleaning step is **reversible and verifiable**.

2. **Reproducibility and audit.** A reviewer (or the researcher themselves, months later)
   must be able to reconstruct exactly why a trial was excluded. The flag
   makes the decision **explicit, deterministic and traceable** in the data itself.

3. **Discards are information.** The number and distribution of
   `ANTICIPATION`, `OMISSION` and `INTERRUPTED` are in themselves clinical indicators and
   indicators of data quality (impulsivity, attentional lapses, technical problems). Throwing them away
   would amount to losing signal.

**Operational summary:** the export contains **all** trials, each with its own
flag and its own raw RT (where applicable; exact in the JSON, rounded to the millisecond in the CSV). Analysis pipelines filter
*downstream* for `VALID` when RTs are needed, but the starting data remain
**complete, unaltered and preserved**.

**References:** Whelan (2008), DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630);
Ulrich & Miller (1994), *Effects of truncation on reaction time analysis*, DOI: [10.1037/0096-3445.123.1.34](https://doi.org/10.1037/0096-3445.123.1.34);
Ratcliff (1993), DOI: [10.1037/0033-2909.114.3.510](https://doi.org/10.1037/0033-2909.114.3.510).

---

## 6. Implementation mapping

Correspondence between the principles of this document and the code (`src/engine/validation.ts`,
`src/ui/runtime/sequencer.ts`, `src/engine/export.ts`).

| Principle | Where | Behavior |
|---|---|---|
| Anticipation threshold | `ANTICIPATION_CUTOFF_MS` | **150 ms**, a single constant for all tests; not a parameter modifiable from the Settings |
| Flag classification | `classifyRt` and `computeFlag` (sequencer) | Precedence `INTERRUPTED → OMISSION → ANTICIPATION → VALID`; without a response, a test that requires a response yields `OMISSION`, a withhold (No-Go, non-target) yields `VALID` (correct rejection) |
| Interruption | sequencer | Loss of focus or of page visibility during a trial marks it `INTERRUPTED` |
| RT onset | sequencer | The RT starts from the moment the stimulus was **painted** (after the paint, not from the request to show it) |
| Keys before onset | sequencer | **Ignored**: a key pressed during fixation or the ISI is not a response and is not recorded (defect corrected in 2026-10: previously it could produce a trial with RT computed from the onset of the previous trial) |
| One response per trial | sequencer | The second press is ignored |
| Omission | `classifyRt` | RT recorded as `null`, never as a conventional number |
| Within-subject SD | `standardDeviation` | Divisor `n − 1`; with `n < 2` it returns 0 (see §4) |
| Raw data preservation | CSV / JSON export | All trials, with flag, RT, condition and parameters; the metrics filter downstream for `VALID`. The **JSON** preserves the exact values; the **CSV** rounds `rt_ms` and `timestamp_onset` to the millisecond and prefixes an apostrophe to text fields that a spreadsheet would read as a formula (`=`, `+`, `@`, `-` followed by text), leaving numbers intact |

The *VALID* filter is applied in the summaries of all tests; each test declares in its own paper which trials enter
each metric.

**Measurement precision.** RTs are measured with `performance.now()` from the instant of paint to the receipt of the
`keydown` event: keyboard latency, screen refresh rate and computer load
add errors of tens of milliseconds. Effects of that order (Stroop interference, flanker effect) are
measurable; short absolute values are **not** comparable with laboratories using dedicated hardware without calibration.

---

## Bibliography

- **Whelan, R. (2008).** Effective Analysis of Reaction Time Data. *The
  Psychological Record*, 58(3), 475–482.
  DOI: [10.1007/BF03395630](https://doi.org/10.1007/BF03395630)
- **Ratcliff, R. (1993).** Methods for dealing with reaction time outliers.
  *Psychological Bulletin*, 114(3), 510–532.
  DOI: [10.1037/0033-2909.114.3.510](https://doi.org/10.1037/0033-2909.114.3.510)
- **Ulrich, R., & Miller, J. (1994).** Effects of truncation on reaction time
  analysis. *Journal of Experimental Psychology: General*, 123(1), 34–80.
  DOI: [10.1037/0096-3445.123.1.34](https://doi.org/10.1037/0096-3445.123.1.34)
- **Kofler, M. J., Rapport, M. D., Sarver, D. E., Raiker, J. S., Orban, S. A.,
  Friedman, L. M., & Kolomeyer, E. G. (2013).** Reaction time variability in
  ADHD: A meta-analytic review of 319 studies. *Clinical Psychology Review*,
  33(6), 795–811.
  DOI: [10.1016/j.cpr.2013.06.001](https://doi.org/10.1016/j.cpr.2013.06.001)
- **Luce, R. D. (1986).** *Response Times: Their Role in Inferring Elementary
  Mental Organization.* New York: Oxford University Press. (Primary source of the
  physiological limit of ~100 ms according to Whelan, 2008; monograph, no DOI, not consulted.)
- **Basner, M., & Dinges, D. F. (2011).** Maximizing sensitivity of the psychomotor
  vigilance test (PVT) to sleep loss. *Sleep*, 34(5), 581–591.
  DOI: [10.1093/sleep/34.5.581](https://doi.org/10.1093/sleep/34.5.581) (cited in §2 for the false-start threshold;
  see [pvt.md](pvt.md))

## Revision history

- **Scientific revision 2026-10.** Verified Whelan (2008), Ratcliff (1993), Ulrich and Miller (1994) and
  Kofler et al. (2013) on Crossref. Wrote the implementation mapping and corrected the requirement on the SD with n < 2 (the code
  returns 0). Removed Wilcox (1998), cited second-hand and unverified. Documented the correction of the
  sequencer on keys pressed before onset.
- **2026-10-30.** The statements on Ratcliff (1993) and Kofler et al. (2013) were aligned with their abstracts
  (removed "Monte Carlo", "Type I error" and the "classic indicator" SDRT, which cannot be verified); the 150 ms threshold is
  declared a design choice; resolved the contradiction on the RT of omissions (`null`); documented
  the rounding to the millisecond and the neutralization of formulas in the CSV.
- **2026-10-30 (sources of Whelan, Ratcliff, Ulrich and Miller).** The full text of Whelan (2008) is not accessible: the
  abstract was read on the publisher's page, and the four verbatim quotations with page numbers were turned into **paraphrases
  marked as unverified**. Corrected a statement in conflict with the source: according to the abstract of Ulrich and
  Miller (1994) truncation distorts the mean, median, SD and skew but has **little effect on power**; the power comparison
  between cutoffs and transformations is now attributed to Ratcliff (1993). Added, as a verified example of a threshold,
  that of the PVT false starts (< 100 ms, Basner and Dinges, 2011).
