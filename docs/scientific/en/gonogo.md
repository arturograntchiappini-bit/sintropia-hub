# Go/No-Go Task — Scientific references

> Reference scientific document for the implementation of the **Go/No-Go Task**
> on the Sintropia university experimental platform.
> Construct measured: **rapid motor inhibition** (rapid response inhibition).
> The explanatory text is in English, translated from the Italian original (`docs/scientific/gonogo.md`), which remains the reference version; citations are given in their original language.

---

## 1. Paradigm and primary citation

The **Go/No-Go Task** is a chronometric response-inhibition paradigm in which, on the
prevalent stimulus ("Go"), the participant must emit a rapid and prepotent motor response, whereas on a
rare stimulus ("No-Go") the participant must **suppress** the response that has already been triggered. The central measure is the ability to
inhibit an automatized action under time pressure — an index of *prepotent inhibitory control*
distinct from the reactive, "signal-based" inhibition of the Stop-Signal Task (in which the stop signal arrives *after* the
Go stimulus, with a delay, when the response is already being prepared).

**Primary citation.**

> Verbruggen, F., & Logan, G. D. (2008). *Automatic and controlled response inhibition: Associative
> learning in the go/no-go and stop-signal paradigms.* **Journal of Experimental Psychology: General,
> 137**(4), 649–672. https://doi.org/10.1037/a0013170

In five experiments, Verbruggen and Logan show that response inhibition can become partly
**automatic** with practice, when a stimulus is consistently associated with "stopping": the response to a
stimulus previously associated with stopping is slowed, and inhibition benefits from consistent stimulus-stop
associations. Because in go/no-go the stimulus-stop mapping is normally consistent (whereas in stop-signal it
is not), the two paradigms are **not equivalent**: they allow different forms of inhibition. That the No-Go becomes more
demanding the more the Go response is made **prepotent** by the frequency and rhythm of the Go trials is supported instead by
Wessel (2018) and Wilson et al. (2016), below.

**Supporting references.**

> Wessel, J. R. (2018). *Prepotent motor activity and inhibitory control demands in different variants of
> the go/no-go paradigm.* **Psychophysiology, 55**(3), e12871. https://doi.org/10.1111/psyp.12871

> Wilson, K. M., Finkbeiner, K. M., de Joux, N. R., Russell, P. N., & Helton, W. S. (2016). *Go-stimuli
> proportion influences response strategy in a sustained attention to response task.* **Experimental Brain
> Research, 234**(10), 2989–2998. https://doi.org/10.1007/s00221-016-4701-x

> Hasegawa, A., Matsumoto, N., Yamashita, Y., Tanaka, K., Kawaguchi, J., & Yamamoto, T. (2021). *Do shorter
> inter-stimulus intervals in the go/no-go task enable better assessment of response inhibition?*
> **Scandinavian Journal of Psychology, 62**(2), 118–124. https://doi.org/10.1111/sjop.12679

Chronometric origin of the paradigm (subtractive method of reaction times):

> Donders, F. C. (1868/1969). *On the speed of mental processes.* **Acta Psychologica, 30**, 412–431.
> https://doi.org/10.1016/0001-6918(69)90065-1

---

## 2. Cognitive mechanism measured

The Go/No-Go task isolates **motor inhibition**: the suppression, within a narrow time window, of a
motor response that has already been prepared and automatized.

- **Building prepotency (role of the high frequency of Go trials).** The high proportion of Go trials
  (for example 75% in this implementation) and the fast pace of presentation make the motor response
  *prepotent*: it is triggered almost automatically at stimulus onset. Wessel (2018) notes that
  many studies instead use equiprobable Go and No-Go trials (~40% of the studies reviewed) or long inter-stimulus intervals,
  exceeding 4 s (~20%). Wilson et al. (2016), in 30
  participants, show
  empirically that, as the proportion of Go trials increases from .50 to .95, reaction times **decrease** and
  **commission errors increase** — a direct sign of a motor response made prepotent.

- **The No-Go as a test of inhibition.** Only on the rare No-Go stimulus must the system **cancel** the
  ongoing response. Failure (pressing on the No-Go = *commission error*) is the purest measure of
  inhibitory failure. Wessel (2018) documents, by means of the Lateralized Readiness Potential, that prepotent motor
  activity on successfully inhibited No-Go trials emerges **reliably only in the
  fast variants with rare No-Go trials**; in the slow, equiprobable versions, inhibition-related activity is reduced
  by ~75%. This justifies the choice of **rare No-Go trials + fast pace**, so that the task actually
  measures motor inhibition and not mere perceptual discrimination.

- **Distinction from omission errors.** Failing to respond to a Go (*omission error*) does not indicate
  inhibition but rather **attentional lapses / sustained-attention failures** or an excessively
  cautious response criterion. The two classes of error must be kept conceptually separate (see §5).

In summary, the task measures the balance between **automatization of the Go response** (speed, prepotency)
and the **capacity for top-down control** that suppresses it on the No-Go.

---

## 3. Adopted parameters

Values adopted in the Sintropia implementation. "Consistent with the sources" indicates a value compatible with the sources
cited in the row, not prescribed by them; where no source is cited the value is a **design choice** with its
rationale.

| Parameter | Adopted value | Source / rationale |
|---|---|---|
| **Total number of trials** | **80** | **Design choice**, a compromise for a short battery. With 20 No-Go trials the commission rate has a resolution of 5 percentage points (1/20) and a noisy individual estimate; the cited literature does not set a minimum. For protocols dedicated solely to inhibition it is advisable to increase the number of trials (modifiable parameter). |
| **Go / No-Go proportion** | **75% Go (60) / 25% No-Go (20)** | **Consistent with the sources**, but the precise value is a design choice. Wessel (2018, abstract) finds reliable prepotent motor activity only with rare No-Go trials and a fast pace; Wilson et al. (2016, abstract) observe shorter RTs and more commissions when going from .50 to .95 of Go trials (proportions tested: .50, .65, .80, .95). The No-Go probability used in Wessel's "rare" conditions was not verified against the full text. |
| **Stimulus duration / response window** | **800 ms fixed** | **Design choice**, as a *response deadline*. A fast pace favors prepotency (Wessel, 2018). 800 ms is moderately fast: it imposes speed without cutting off too many valid slow responses. Note: it is the window within which the response is counted as a correct Go. |
| **Variable ISI (inter-stimulus interval)** | **Uniform 500–1000 ms (jitter)** | **Design choice.** The *variability* of the ISI serves to hinder temporal entrainment and rhythmic anticipatory responses. The ISI is a blank screen between one stimulus and the next (no fixation cross). Hasegawa et al. (2021) compared ISIs of 400, 600, 800 and 1000 ms with a 250 ms stimulus: short ISIs produce more commission errors and, at 400 ms, also more omissions on Go trials, which makes the commission error a less valid index of inhibition. The 500–1000 ms range avoids the most critical zone (400 ms); however, the Sintropia stimulus (800 ms) is longer than that of the study (250 ms), so the comparison is qualitative. |
| **No-Go anti-cluster constraint** | **Never more than 2 consecutive No-Go trials** | **Design choice** (pseudo-randomization). Guaranteed when the No-Go trials do not exceed twice the Go trials (always true with the defaults); beyond that, the constraint cannot be satisfied and the excess No-Go trials are appended at the end (§4). Long runs of No-Go trials would weaken Go prepotency and allow strategic proactive slowing, altering the measurement of inhibition. The constraint keeps the Go response dominant trial by trial. |
| **Number of practice trials** | **10 (with both Go and No-Go types)** | **Design choice.** Practice must include at least a few No-Go trials so that the participant understands the inhibition rule before the experimental phase. Excluded from analysis. |
| **Stimuli** | **Green circle = Go; red circle = No-Go** | **Design choice**: intuitive mapping (traffic light: green→go, red→stop); the prevalence of colored circles in computerized go/no-go tasks was not quantified against a source. Caveat: the green/red pair **may not be distinguishable** by people with a red-green color vision deficiency: for those participants the test must be adapted (by changing shape or luminance). Another minor caveat: the semantic congruence of green/red may provide a small encoding advantage; this is acceptable and indeed reinforces the prepotency of the Go. Keep size, luminance and central position constant. |
| **Response key** | **Spacebar** | **Design choice.** Single-key response (unimanual "go response"): the participant presses on Go and withholds on No-Go. Standard for single-response go/no-go. |

---

## 4. Implementation mapping

Correspondence between the parameters of the table in §3 and the code (`src/engine/tests/gonogo.ts`, `src/config/defaults.ts`,
`src/ui/tests/GoNoGoView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Parameters | `DEFAULTS.gonogo` | `nTrials 80`, `goRatio 0.75`, `stimulusMs 800`, `isiMinMs 500`, `isiMaxMs 1000`, `practiceTrials 10`; modifiable in Settings and written to every export |
| Go / No-Go count | `generateGoNoGo` | `nGo = round(nTrials · goRatio)` (60), `nNoGo = nTrials − nGo` (20): the ratio is **exact**, not probabilistic |
| Order | `arrangeKinds` | Random arrangement (seeded RNG) with the constraint of **no more than 2 consecutive No-Go trials** and **first trial always Go**; an attempt that would require a third consecutive No-Go is discarded. If no valid arrangement is found after 500 attempts, it falls back to a deterministic arrangement: after each Go a uniform share of No-Go trials, at most 2; only if `nNoGo > 2·nGo` (constraint unsatisfiable) are the excess No-Go trials appended at the end |
| ISI | `generateGoNoGo` | A uniform integer value in [`isiMinMs`, `isiMaxMs`] for each trial, blank screen |
| Stimulus and window | `GoNoGoView` | Green (Go) or red (No-Go) circle at the center, visible for the full 800 ms; the response window coincides with the stimulus duration and **the trial does not end on the keypress** (`endOnResponse: false`) |
| Response | `GoNoGoView` | Spacebar. Correct Go = press within the window; correct No-Go = no press |
| RT classification | `classifyRt` | `INTERRUPTED → OMISSION → ANTICIPATION (< 150 ms) → VALID` (see [RT validation](validazione-rt.md)) |
| Practice | `GoNoGoView` | 10 trials with feedback, same generation with seed `seed + 1`; excluded from the metrics (`phase = 'practice'`) |
| Metrics | `scoreGoNoGo` | Only `phase = 'test'` trials; formulas in §5 |

Points to be aware of:

- A press on a No-Go **with RT < 150 ms** is still a commission error (and is also counted as an
  anticipation): the participant responded.
- An anticipatory response on a Go **counts as a hit** in the computation of d′ but does not enter the RTs (§5).
- A response is recognized from the **recorded response**, not from the flag: the sequencer also marks as `VALID` a correctly withheld No-Go (no press), which is not a commission.
- Interrupted trials (loss of page focus or visibility) remain in the raw data with the `INTERRUPTED` flag but are
  excluded from numerators and denominators.

---

## 5. Metrics and formulas

Notation: let $N_{go}$ be the number of **non-interrupted** Go trials and $N_{nogo}$ the number of non-interrupted No-Go trials
(practice excluded). A response is considered an **anticipation** if $RT < RT_{min}$ with $RT_{min} = 150\,\text{ms}$,
the threshold common to the whole platform (other traditions use 100 ms): shorter times cannot be
driven by the stimulus and must be excluded from the computation of mean RT/SD.

### 5.1 Commission errors (inhibition — primary measure)
A response emitted on a **No-Go** trial (false alarm = inhibitory failure).

$$\text{Commissioni}\;(\%) = \frac{n_{\text{risposte su No-Go}}}{N_{nogo}} \times 100$$

Interpretation: direct index of the **failure of motor inhibition**. A non-zero value is expected by
design, calibrated on prepotency (a rate of ~0% suggests a task that is too slow/easy; a very high rate suggests a
too impulsive strategy or misunderstanding of the rule).

### 5.2 Omission errors (sustained attention)
Failure to respond on a **Go** trial (no press within the 800 ms window).

$$\text{Omissioni}\;(\%) = \frac{n_{\text{Go senza risposta}}}{N_{go}} \times 100$$

Interpretation: it does **not** measure inhibition, but attentional lapses / an overly conservative criterion. To be reported
separately from commissions.

### 5.3 Mean RT and standard deviation of *valid* correct Go trials
Set of RTs considered: **Go trials with a correct response**, with $RT_{min} \le RT \le 800\,\text{ms}$
(excluding anticipations and non-responses; the upper limit of 800 ms is the response window). Let this set be $\{RT_i\}_{i=1}^{n}$.

$$\overline{RT} = \frac{1}{n}\sum_{i=1}^{n} RT_i
\qquad
SD_{RT} = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}\left(RT_i - \overline{RT}\right)^2}$$

Interpretation: $\overline{RT}$ = processing speed/prepotency (low RTs = a more
automatized response); $SD_{RT}$ = **attentional stability** (high variability = fluctuating attention). The
coefficient of variation $CV = 100 \cdot SD_{RT}/\overline{RT}$ (in %) is also reported, which normalizes variability by mean
speed.

### 5.4 Anticipations
Responses with $RT < 150\,\text{ms}$, not driven by the stimulus. The **number** of test trials with the
`ANTICIPATION` flag (on both Go and No-Go) is reported.

Interpretation: index of impulsive/rhythmic responding that is not stimulus-dependent; anticipations must be
**excluded** from the computation of $\overline{RT}$ and $SD_{RT}$ (§5.3) and monitored as a data-quality indicator.

### 5.5 Sensitivity $d'$ and criterion $c$
For a single index combining hits on Go trials and correct inhibitions on No-Go trials, the sensitivity of
Signal Detection Theory $d'$ can be used, treating a response on the Go as a "hit" and a commission on the No-Go
as a "false alarm":

$$d' = z(H) - z(F) \qquad c = -\tfrac{1}{2}\left[z(H) + z(F)\right]$$

with $H = (n_{\text{hit}} + 0{,}5)/(N_{go} + 1)$ and $F = (n_{\text{FA}} + 0{,}5)/(N_{nogo} + 1)$ (loglinear correction, applied
**always**: Hautus, 1995), and $z(\cdot)$ the inverse of the standard normal CDF. A *hit* is any response on a Go
(anticipations included), a *false alarm* is any response on a No-Go. $c > 0$ indicates a
conservative criterion (tendency not to respond), $c < 0$ a liberal one. $d'$ separates sensitivity from response
strategy; the metrics of §5.1–5.4 remain the reference ones. The computation is shared with the N-Back
(`src/engine/sdt.ts`).

> Hautus, M. J. (1995). *Corrections for extreme proportions and their biasing effects on estimated values of
> d′.* **Behavior Research Methods, Instruments, & Computers, 27**(1), 46–51. https://doi.org/10.3758/BF03203619

## Revision history

- **2026-10-30 (line-by-line re-verification).** The abstracts of Verbruggen & Logan (2008), Wessel
  (2018: ~40% of studies equiprobable, ~20% with intervals > 4 s, 75% reduction), Wilson et al. (2016: 30 participants,
  proportions .50–.95) and Hasegawa et al. (2021: N = 213, ISI 400–1000 ms, stimulus 250 ms) were re-read on Europe PMC: the paper's
  claims coincide with them. The "Confirmed with caveat" and the "reasonable minimum" of 20 No-Go trials (unsourced) were removed from the trial-number
  row; the 75/25 proportion is now "consistent with the sources" and not "confirmed"; the prevalence of colored
  circles was toned down. Added to the proportion row that the No-Go probability of Wessel's rare conditions is not
  verified against the full text.
- **2026-10-30 (source revision).** The contribution of Verbruggen and Logan (2008) is now described as in their abstract
  (automatic inhibition from stimulus-stop associations; non-equivalence of go/no-go and stop-signal), without attributing to them the
  growth of prepotency with the frequency of Go trials. The rows of §3 without a source are marked as design choices;
  the deterministic fallback and the case in which the anti-cluster constraint cannot be satisfied are described.

- **2026-10 (correction).** Commissions and omissions were inferred from the validation flag, so a correctly
  withheld No-Go (`VALID` without a response) was counted as a commission. The recorded response is now used;
  a regression test with the data as produced by the sequencer was added.
- **Scientific revision 2026-10.** Citation of Hasegawa et al. (2021) corrected (authors, issue, pages) and
  unverified claims removed; anticipation threshold aligned to 150 ms; commission and omission metrics
  computed excluding interrupted trials; $d'$ and criterion $c$ added; note on red-green color blindness added.
- **Sequence.** The **first trial is always a Go**, to establish the prepotent
  response before any possible inhibition; the constraint of ≤ 2 consecutive
  No-Go trials remains.
- **Metrics.** Added the **CV of Go RT** (`SD/media · 100`), a normalized
  index of within-subject variability.
