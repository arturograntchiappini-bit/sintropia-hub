# Stroop Task — Scientific references

> Reference scientific document for the implementation of the Stroop test
> on the Sintropia experimental platform. Bibliographic citations are
> given in their original language; the explanatory text is in English,
> translated from the Italian original (`docs/scientific/stroop.md`), which
> remains the reference version.

---

## 1. Paradigm and primary citation

The **Stroop test** (or *Color-Word Interference Task*) is one of the
longest-standing and most frequently replicated paradigms of experimental
cognitive psychology. In its classic form, the participant is shown a
color word (e.g., "RED") printed in colored ink, and the task requires
**naming the ink color while ignoring the meaning of the word**.
When word and color coincide the trial is **congruent** (e.g., "RED" printed
in red); when they diverge the trial is **incongruent** (e.g., "RED" printed
in blue). The systematic difference in performance between the two conditions
constitutes the **Stroop effect**.

The paradigm originates in the seminal work of John Ridley Stroop, who first
demonstrated the slowing of color naming in the presence of incongruent
color words:

> **Stroop, J. R. (1935).** *Studies of interference in serial verbal
> reactions.* Journal of Experimental Psychology, 18(6), 643–662.
> https://doi.org/10.1037/h0054651

The reference integrative synthesis — which organizes more than 50 years and about 400 studies
and isolates 18 reliable empirical findings that any theory of the Stroop effect must
explain (abstract and Appendix B, verified against the text of the article) — is:

> **MacLeod, C. M. (1991).** *Half a century of research on the Stroop
> effect: An integrative review.* Psychological Bulletin, 109(2), 163–203.
> https://doi.org/10.1037/0033-2909.109.2.163

In the abstract, MacLeod judges the two main candidate theories, *relative speed of processing* and *automaticity of reading*,
to be inadequate ("found to be wanting"), and considers more promising the theories that posit **parallel** processing of the
relevant and the irrelevant dimension (the review discusses in particular a
parallel distributed processing connectionist model, which was not
consulted for this document).

This document adopts the **manual forced-choice variant** (button
press) rather than verbal naming: this version, widespread in
computerized implementations (jsPsych, PsyToolkit), allows precise
measurement of reaction times and is consistent with the platform's
infrastructure. According to MacLeod (1991, finding 13 of Appendix B), moving from oral to manual responding
**reduces** interference, which nevertheless remains significant; stimulus-response compatibility matters. The effects measured
here should therefore be compared only with other manual-response data. Two complementary variants
of the task are administered:

- **Color focus** (canonical task): respond to the **ink color**,
  ignoring the word. This is the condition in which the interference effect is
  largest and most reliable.
- **Word focus**: respond to the **meaning of the word**, ignoring the
  ink color. In this direction the interference of color on the
  reading of the word is normally much smaller — an **asymmetry** documented by
  MacLeod (1991). A reverse Stroop effect is nevertheless possible (finding 11
  of Appendix B) and, according to MacLeod, is not explained simply by the relative speed
  of the two dimensions. The classic explanation of the asymmetry in terms of the
  greater automaticity of reading is one of the theories that the review judges
  inadequate. The comparison between the two variants makes the asymmetry explicit.

---

## 2. Cognitive mechanism measured

The Stroop test measures two distinct but related processes:

1. **Processing speed.** Mean reaction time,
   particularly in the congruent and neutral conditions, indexes the baseline speed
   of reading/naming and of manual response selection.

2. **Conflict resolution / inhibitory control (interference control).**
   The theoretical core of the paradigm. According to the classic *automaticity* account
   (LaBerge and Samuels, Posner and Snyder, Shiffrin and Schneider, Logan, as summarized by
   MacLeod, 1991), reading the word is a highly automatic process that is
   difficult to suppress, whereas naming the color requires more
   attention. MacLeod (1991) judges this account, by itself, inadequate and
   prefers parallel-processing models; the description that follows in terms of
   competing responses is compatible with both readings. On incongruent trials the two dimensions activate
   competing responses: the executive control system must **inhibit
   the prepotent response** (reading the word) in favor of the task-relevant
   response (naming the color). The cost of this
   conflict resolution shows up as **longer latency and/or a higher
   error rate** on incongruent compared with congruent trials.

The behavioral index of this mechanism is the **interference effect**
(mean RT incongruent − mean RT congruent): a large positive value
reflects more costly conflict resolution (lower efficiency of
inhibitory control). The asymmetry between the *color focus* variant (large
interference) and the *word focus* variant (much smaller interference expected) provides an internal check
of the procedure.

---

## 3. Parameters adopted

The values refer to **each variant** (color focus and word focus). The *Source and rationale* column distinguishes what
comes from a primary source, what is common practice in the reference software (jsPsych, PsyToolkit: **not
re-verified** in their current versions) and what is a **design choice**.

| Parameter | Value | Source and rationale |
|---|---|---|
| **Trials per variant** | **48** (24 congruent + 24 incongruent) | **Design choice**: screening estimate of the Stroop effect in a limited time. The reliability of a difference between conditions grows with the number of trials: for stable individual measures (clinical comparisons, test-retest) it is advisable to increase the number of trials per condition from the Settings panel. |
| **Proportion congruent / incongruent** | **50% / 50%** | **Design choice**, kept **constant** across administrations and participants. The proportion matters: according to MacLeod (1991, finding 7) the presence of congruent trials leads participants to divide attention between the two dimensions and **increases** interference on incongruent trials; the review reports, for Lowe and Mitterer, an interference (relative to the neutral control) from 35 ms with 0% congruent trials to 66 ms with 75%. A 50/50 design is therefore not "neutral": greater interference is expected than in a design without congruent trials, and values are comparable only with studies using the same proportion. |
| **Fixation** | **500 ms** | **Common practice** in the reference software: orients attention to the center before the stimulus. |
| **Response timeout** | **3000 ms** | **Design choice**: wide window, which includes slow responses under interference. Beyond it = omission. |
| **ISI** | **500 ms, constant** | **Design choice with a source constraint.** Galer et al. (2014) varied the response-stimulus interval from 1000 to 5000 ms in children (8–10 years) and adults: the shortest interval (1000 ms, in the fixed-interval experiment with 1000/1500/3000 ms) produced the largest interference in both groups; in the variable-interval experiment (2000–5000 ms) the effect of the interval was not significant. In Sintropia the response-stimulus interval is ISI (500 ms) + fixation (500 ms) = **1000 ms** in the test (the duration of the feedback is added in practice, and in the test if the option "feedback during the test", disabled by default, is active): it coincides with the shortest level of Galer et al., the one with the largest interference, and is shorter than protocols with long intervals. It must be kept **constant** across trials and participants, so that the effect is comparable. |
| **Practice** | **8 trials with feedback** | **Common practice**. It is used to learn the key-color mapping; practice trials are excluded from the metrics. |
| **Colors and words** | **ROSSO, VERDE, BLU, GIALLO** (Italian version); **RED, GREEN, BLUE, YELLOW** (English version) | **Design choice**: 4-color set common in computerized versions (its prevalence has not been quantified against a source). On incongruent trials the word is one of the other 3 colors, so the irrelevant words belong to the set of possible responses: according to MacLeod (1991, finding 14) this produces more interference than with non-overlapping sets. |
| **Keys** | **R, V, B, G** (Italian version, Italian initials); **R, G, B, Y** (English version, English initials) | **Design choice**: the four initials are unique. A key-color legend remains visible and is learned during practice. |
| **Anti-repetition** | **≤ 3 consecutive repetitions** of the same color or the same word | **Design choice**: avoids predictable sequences. |

**Caution on colors.** Red and green are confusable for people with a red-green color vision deficiency;
in that case the task also measures color discrimination and should be adapted or excluded.

---

## 4. Implementation mapping

Correspondence between §3 and the code (`src/engine/tests/stroop.ts`, `src/config/defaults.ts`, `src/ui/tests/StroopView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Variants | `correctKeyStroop` | Stroop 1: key of the **word**; Stroop 2: key of the ink **color** |
| Parameters | `DEFAULTS.stroop1` / `stroop2` | Identical: `nTrials 48`, `fixationMs 500`, `timeoutMs 3000`, `isiMs 500`, `practiceTrials 8` |
| Congruent | `generateStroop` | `floor(nTrials/2)` trials, colors cycled: with 48 trials, 6 per color |
| Incongruent | `generateStroop` | The 12 word≠color pairs repeated in a cycle: with 48 trials each pair appears 2 times, each word and each color 6 times |
| Balancing | `generateStroop` | **Perfect only if** `floor(nTrials/2)` is a multiple of 12 (i.e., `nTrials` a multiple of 24); otherwise the first pairs of the cycle appear one more time |
| Order | `generateStroop` | Seeded shuffle; if within 200 attempts it does not satisfy the run constraint (≤ 3 identical colors or words in a row) the last shuffle is used, so the constraint is **probable, not guaranteed** with extreme values |
| Exact repetitions | — | Not prohibited: the same stimulus (same word and same color) may appear twice in a row |
| RT classification | `classifyRt` | `INTERRUPTED → OMISSION → ANTICIPATION (< 150 ms) → VALID` ([RT validation](validazione-rt.md)) |
| Metrics | `scoreStroop` | Only trials with `phase = 'test'`; formulas in §5 |

The English version of the platform presents the words RED, GREEN, BLUE, YELLOW with response keys R, G, B, Y; the Italian version presents ROSSO, VERDE, BLU, GIALLO with keys R, V, B, G. Because the Stroop effect depends on reading fluency, stimuli are shown in the participant's interface language. The recorded data are language-independent: stimuli and responses are stored with the canonical Italian color codes (ROSSO/VERDE/BLU/GIALLO, keys r/v/b/g), so the English key Y is recorded as g (GIALLO) and G as v (VERDE), and each result records the presentation language in its parameters (`language: "en"` or `"it"`), so that sessions in the two languages can be pooled and compared.

---

## 5. Metrics computed and formulas

The metrics are computed **per condition** (congruent, incongruent) and per variant (each variant is a separate
test). Practice trials are excluded. Trial classification follows the validation common to the whole
platform ([RT validation](validazione-rt.md)): anticipation if $RT < 150\,\text{ms}$, omission if there is no
response within the 3000 ms timeout, interrupted trial if the page loses focus.

Operational definitions for condition $c$:
- **Valid correct**: correct key, flag `VALID` ($150\,\text{ms} \le RT \le 3000\,\text{ms}$). Only these trials
  enter the RTs.
- **Error**: wrong key (commission) or no response (omission).

### 5.1 Accuracy per condition

$$\text{Accuratezza}_c = \frac{N^{\text{corretti}}_c}{N^{\text{non interrotti}}_c} \times 100$$

The denominator comprises **all non-interrupted trials** of the condition: omissions therefore count as
errors. A correct key pressed early ($RT < 150$ ms) counts as correct for accuracy but does not enter the
RTs. The **accuracy cost** is $\text{Acc}_{\text{congruenti}} - \text{Acc}_{\text{incongruenti}}$, in percentage points.

### 5.2 Mean reaction time of valid correct responses

$$\overline{RT}_c = \frac{1}{N^{\text{validi}}_c} \sum_{i=1}^{N^{\text{validi}}_c} RT_i$$

### 5.3 Standard deviation and coefficient of variation

$$SD_c = \sqrt{\frac{1}{N^{\text{validi}}_c - 1} \sum_{i=1}^{N^{\text{validi}}_c} \left(RT_i - \overline{RT}_c\right)^2}
\qquad CV_c = 100 \cdot \frac{SD_c}{\overline{RT}_c}$$

The SD is the sample SD (denominator $N-1$); the CV normalizes variability by mean speed.

### 5.4 Interference effect (Stroop effect)

$$\text{Interferenza} = \overline{RT}_{\text{incongruenti}} - \overline{RT}_{\text{congruenti}}$$

A **positive** value indicates the cost of conflict: the higher it is, the more costly the conflict resolution
(MacLeod, 1991). In the *word focus* variant a much smaller value is expected, because of the asymmetry of the effect; a
positive value is nevertheless not an anomaly, because a reverse Stroop effect is possible (MacLeod, 1991, finding 11).

### 5.5 Data quality counts

The total number of **anticipations** ($RT < 150$ ms) and of **omissions** on test trials is reported. Many
anticipations indicate impulsive responding; many omissions indicate inattention, fatigue or an overly
narrow window. The breakdown by condition is in the raw data (CSV/JSON, one row per trial with condition and flag).

---

## Bibliographic references

- Stroop, J. R. (1935). *Studies of interference in serial verbal reactions.*
  **Journal of Experimental Psychology, 18**(6), 643–662.
  https://doi.org/10.1037/h0054651
- MacLeod, C. M. (1991). *Half a century of research on the Stroop effect: An
  integrative review.* **Psychological Bulletin, 109**(2), 163–203.
  https://doi.org/10.1037/0033-2909.109.2.163
- Galer, S., Schmitz, R., Leproult, R., De Tiège, X., Van Bogaert, P., &
  Peigneux, P. (2014). *Response-stimulus interval duration modulates
  interference effects in the Stroop task.* **Psychologica Belgica, 54**(1),
  97–110. https://doi.org/10.5334/pb.ad
- de Leeuw, J. R. (2015). *jsPsych: A JavaScript library for creating
  behavioral experiments in a Web browser.* **Behavior Research Methods,
  47**(1), 1–12. https://doi.org/10.3758/s13428-014-0458-y
- Stoet, G. (2017). *PsyToolkit: A novel web-based method for running online
  questionnaires and reaction-time experiments.* **Teaching of Psychology,
  44**(1), 24–31. https://doi.org/10.1177/0098628316677643
- Stoet, G. (2010). *PsyToolkit: A software package for programming
  psychological experiments using Linux.* **Behavior Research Methods, 42**(4),
  1096–1104. https://doi.org/10.3758/BRM.42.4.1096

## Revision history

- **Scientific revision 2026-10.** All references verified on Crossref. The paper no longer attributes to
  jsPsych/PsyToolkit values that have not been re-verified and no longer attributes to MacLeod (1991) recommendations on the number of trials.
  Anticipation threshold aligned to 150 ms; accuracy definition aligned to the code (omissions = errors,
  interrupted trials excluded); added the **accuracy cost**; documented the condition for perfect balancing
  (`nTrials` a multiple of 24) and the discussion of the ISI in light of Galer et al. (2014).
- **Coefficient of variation.** Added the CV of RT per condition (`SD/media · 100`).
- **2026-10-30.** Corrected the comparison with Galer et al. (2014): the ISI (500 ms) was being compared with the response-stimulus
  interval of the study, whereas in Sintropia the latter is ISI + fixation = 1000 ms. Removed the figure
  "more than 400 studies" attributed to MacLeod (1991), not verified against the text.
- **2026-10-30 (verification against the text of MacLeod, 1991).** Read the full text of the review (copy from the author's
  laboratory, extracted as text): confirmed the "about 400 studies" over more than 50 years and the 18 findings (Appendix B).
  Corrected a mistaken attribution: MacLeod does not support the automaticity model, he judges it inadequate together with
  the relative speed model. Corrected the row on the proportion of congruent trials: according to finding 7 congruent
  trials **increase** interference (Lowe and Mitterer: from 35 to 66 ms going from 0% to 75% congruent), so
  50/50 is not neutral. Added findings 11 (reverse Stroop possible), 13 (manual response: interference reduced but
  significant) and 14 (overlap between words and responses). Galer et al. (2014) re-verified on the publisher's page.
