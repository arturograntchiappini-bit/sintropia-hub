# SART — Sustained Attention to Response Task — Scientific references

> Reference scientific document for the implementation of the **SART** on the Sintropia
> university experimental platform.
> Construct measured: **sustained attention to response** and control of a response that has become automatic.
> The explanatory text is in English, translated from the Italian original (`docs/scientific/sart.md`), which remains the reference version; citations are given in their original language.

---

## 1. Paradigm and primary citation

In the **SART**, one digit at a time, from 1 to 9, appears in pseudo-random order. The participant presses a key at
**every** digit except one, the target digit (normally 3), for which the participant must **withhold the response**. Because almost
all trials require the same response, pressing becomes automatic: the task measures how well
the participant can sustain attention to their own actions and withhold the response when required.

**Primary citation.**

> Robertson, I. H., Manly, T., Andrade, J., Baddeley, B. T., & Yiend, J. (1997). *'Oops!': Performance
> correlates of everyday attentional failures in traumatic brain injured and normal subjects.*
> **Neuropsychologia, 35**(6), 747–758. https://doi.org/10.1016/S0028-3932(97)00015-8

From the abstract (verified on Europe PMC, PMID 9204482): the authors introduce the SART as a
laboratory task requiring participants to withhold the keypress in the face of rare targets. In 34 people with traumatic
brain injury, performance tracked injury severity and everyday attentional failures; in 75 healthy controls it
correlated with self-reported and other-reported attentional lapses. SART performance correlated with classic tests of
sustained attention but not with other attentional measures, and errors were **preceded by a significant
shortening of reaction times** in the immediately preceding responses, interpreted as a shift of
control toward the automatic response. Targets were rare (one in nine).

**Supporting references.**

> Manly, T., Robertson, I. H., Galloway, M., & Hawkins, K. (1999). *The absent mind: Further investigations of
> sustained attention to response.* **Neuropsychologia, 37**(6), 661–670.
> https://doi.org/10.1016/S0028-3932(98)00127-4

Three subsequent studies by Robertson's group, which support reading the task as a measure of sustained
attention *to response* rather than of a pure inhibition capacity. (The author is registered in Crossref
with a single name; the full author list was confirmed from the MRC CBU bibliographic record.)

> Dang, J. S., Figueroa, I. J., & Helton, W. S. (2018). *You are measuring the decision to be fast, not
> inattention: The Sustained Attention to Response Task does not measure sustained attention.*
> **Experimental Brain Research, 236**(8), 2255–2262. https://doi.org/10.1007/s00221-018-5291-6

In 36 participants, each of whom completed a series of four SARTs, the authors find that people strategically choose
how quickly to respond: speed-accuracy trade-offs within the same individual
must be taken into account when interpreting scores.

> Wilson, K. M., Finkbeiner, K. M., de Joux, N. R., Russell, P. N., & Helton, W. S. (2016). *Go-stimuli
> proportion influences response strategy in a sustained attention to response task.* **Experimental Brain
> Research, 234**(10), 2989–2998. https://doi.org/10.1007/s00221-016-4701-x

---

## 2. Cognitive mechanism measured

- **Building an automatic response.** With 8 digits out of 9 requiring the same response, the participant
  tends to respond without processing each digit. The pace is tight: each digit follows the previous one without a pause,
  and the sequence contains no cue that anticipates the target.
- **Commission error on the target.** Pressing on the 3 is the typical SART error. In the original study
  it was preceded by a shortening of reaction times (Robertson et al., 1997): control gives way when the response
  becomes faster and less processed. For this reason the platform reports the RT of the trials preceding each
  commission (§5.5).
- **What it is NOT.** The SART is not a "pure" inhibition test like the Stop-Signal: Manly et al. (1999)
  read it as a measure of sustained attention to response. And, according to Dang et al. (2018), part of
  performance reflects the decision to be fast: a fast participant makes more errors without being
  necessarily more inattentive. For this reason both errors and times are reported, together with the criterion $c$.

---

## 3. Adopted parameters

The values follow those described by public implementations of the task (PsyToolkit, Inquisit), whose pages
were consulted on 2026-10-30. **The original text of Robertson et al. (1997) was not consulted** (the PDF
is not automatically accessible): the numbers below are therefore not attributed to the article, but to the convention of the
ports. What the ports state:

- **PsyToolkit** (SART library page): digit for 250 ms and mask for 900 ms, circle mask with a cross,
  five font sizes (48, 72, 94, 100 and 120 **points**); the page states that stimulus timing and sizes follow the
  original study by Robertson. It also reports 18 training trials (each digit twice), 225 test trials
  (each digit 25 times), target 3 and digits that never repeat consecutively, without attributing these values to
  Robertson.
- **Inquisit** (SART manual): digit 250 ms and mask 900 ms as defaults, 9 digits × 25 = 225 trials,
  target 3, five font sizes (as a percentage of the screen) drawn 45 times each; digit order
  **predetermined** (semi-random) by default; the procedure is declared to be based on Robertson et al.
  (1997) and on Cheyne et al. (2009).

| Parameter | Adopted value | Origin |
|---|---|---|
| **Digits** | 1–9 | Task convention (PsyToolkit, Inquisit); the abstract of Robertson et al. (1997) confirms rare targets, one in nine |
| **Target (digit to withhold the response to)** | **3** (modifiable) | Convention of the ports (PsyToolkit, Inquisit); in Sintropia it is a parameter |
| **Number of trials** | **225** (25 per digit) | Convention of the ports (PsyToolkit, Inquisit); 25 presentations of the target are the sole basis of the commission estimate |
| **Digit duration** | **250 ms** | PsyToolkit and Inquisit; PsyToolkit declares it consistent with the original study (not verified against the text) |
| **Mask duration** | **900 ms** (circle with a cross) | PsyToolkit and Inquisit; PsyToolkit declares the mask consistent with the original study (not verified against the text). The response window is 250 + 900 = 1150 ms from onset |
| **Pause between trials** | **none** | The mask takes its place: the pace is constant, which is part of the task |
| **Font size** | **5 sizes** (48, 72, 94, 100, 120 px) | Values from PsyToolkit, which gives them in **points** and declares them consistent with the original study; Inquisit uses percentages of the screen. In Sintropia they are CSS pixels: the physical size does not coincide with either port |
| **Immediate repetition** | **forbidden** | As in PsyToolkit (digits never repeat one after the other; no attribution to Robertson); in Sintropia the sequence is random with a seed, whereas Inquisit uses a predetermined order by default |
| **Practice trials** | **18** (with feedback) | As in PsyToolkit (18 training trials, each digit twice); Inquisit does not mention them. Excluded from the metrics |
| **Response key** | Spacebar | Single-key unimanual response |

The total duration is about 4.3 minutes (225 × 1.15 s).

---

## 4. Implementation mapping

Correspondence between the parameters of the table in §3 and the code (`src/engine/tests/sart.ts`, `src/config/defaults.ts`,
`src/ui/tests/SartView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Parameters | `DEFAULTS.sart` | `nTrials 225`, `targetDigit 3`, `digitMs 250`, `maskMs 900`, `practiceTrials 18`; modifiable in Settings and written to every export |
| Sequence | `generateSart` | Each digit appears `⌊n/9⌋` times (any extra digits are drawn at random); random order with a seeded RNG, **never two identical digits in a row**. If no arrangement is found after 500 attempts, fallback: on a random reshuffle each repetition is swapped with a different later digit, if one exists (in this case the constraint is not guaranteed; with realistic parameters the fallback is not reached) |
| Font sizes | `generateSart` | The five sizes are distributed in a balanced way (45 trials each with 225 trials), independently of the digit |
| Condition | `SartView` | `nogo` if the digit is the target, otherwise `go` |
| Digit and mask | `SartView` | Digit for 250 ms, then the mask for 900 ms: in the sequencer `stimulusVisibleMs = 250` and `responseWindowMs = 1150` |
| Response window | `createSequencer` | A press is valid from when the digit is painted until the end of the mask; **the trial does not end on the keypress** (`endOnResponse: false`) |
| Response | `SartView` | Correct Go = press within the window; correct target = no press |
| RT classification | `classifyRt` | `INTERRUPTED → OMISSION → ANTICIPATION (< 150 ms) → VALID` (see [RT validation](validazione-rt.md)); a withheld target is `VALID` without a response |
| Metrics | `scoreSart` | Only `phase = 'test'` trials; formulas in §5 |

Points to be aware of:

- A press on the target **with RT < 150 ms** is still a commission (and also counts as an anticipation).
- Interrupted trials (loss of focus or visibility) remain in the raw data with the `INTERRUPTED` flag but are excluded
  from numerators and denominators.
- The exact timing depends on the browser's rendering cycle: onset is taken at the paint of the digit
  (`requestAnimationFrame`), the mask starts from a 250 ms timer. On 60 Hz screens the resolution is ~17 ms.

---

## 5. Metrics and formulas

Notation: $N_{go}$ = non-interrupted Go trials (digits other than the target), $N_{t}$ = non-interrupted trials on the target,
practice excluded. A *response* is any recorded keypress, anticipations included.

### 5.1 Commission errors (primary measure)
A response emitted on a **target** trial.

$$\text{Commissioni}\;(\%) = \frac{n_{\text{risposte sul bersaglio}}}{N_{t}} \times 100$$

### 5.2 Omission errors
Failure to respond on a **Go** trial.

$$\text{Omissioni}\;(\%) = \frac{n_{\text{Go senza risposta}}}{N_{go}} \times 100$$

A high number of omissions signals disengagement from the task or a very conservative criterion.

### 5.3 Go RT: mean, SD and CV
Set of Go trials with a valid response ($RT \ge 150\,\text{ms}$), $\{RT_i\}_{i=1}^{n}$:

$$\overline{RT} = \frac{1}{n}\sum_{i=1}^{n} RT_i
\qquad
SD_{RT} = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}\left(RT_i - \overline{RT}\right)^2}
\qquad
CV = 100\cdot\frac{SD_{RT}}{\overline{RT}}$$

Variability of reaction times is an index of attentional instability; as with any RT measure it must be read together with
accuracy (Dang et al., 2018).

### 5.4 Sensitivity $d'$ and criterion $c$
With a response to a Go as a *hit* and a response to the target as a *false alarm*:

$$d' = z(H) - z(F) \qquad c = -\tfrac{1}{2}\left[z(H) + z(F)\right]$$

with $H = (n_{\text{hit}} + 0{,}5)/(N_{go} + 1)$ and $F = (n_{\text{FA}} + 0{,}5)/(N_{t} + 1)$ (loglinear correction of
Hautus, 1995, always applied). The computation is shared with Go/No-Go and N-Back (`src/engine/sdt.ts`). The criterion $c$
is useful here because it separates those who err because they are inattentive (low $d'$) from those who err because they choose to be
fast (liberal criterion, $c < 0$), the distinction raised by Dang et al. (2018).

> Hautus, M. J. (1995). *Corrections for extreme proportions and their biasing effects on estimated values of
> d′.* **Behavior Research Methods, Instruments, & Computers, 27**(1), 46–51. https://doi.org/10.3758/BF03203619

### 5.5 RT before commissions
For each commission, the valid Go trials among the **4 preceding trials** are taken; a trial close to several commissions
is counted only once. The mean of these RTs and the **change** relative to the mean Go RT
($\overline{RT}_{\text{pre}} - \overline{RT}$) are reported: a **negative** value indicates that errors are preceded by an
acceleration (pre-error speeding), as described by Robertson et al. (1997). With no commissions the metric is undefined and
"—" is shown.

The 4-trial window is a **design choice**, not a value derived from the original article.

### 5.6 Anticipations
Number of test trials with the `ANTICIPATION` flag (RT < 150 ms), on Go and on the target. They are excluded from RTs but
counted as responses in $d'$.

---

## 6. Limitations

- **Parameters not verified against the original.** The values in §3 are those of the public ports (PsyToolkit, Inquisit);
  they should be compared with Robertson et al. (1997) before clinical use or comparison with norms. Cheyne et al.
  (2009), cited by Inquisit, was not consulted.
- **No norms.** The platform provides no normative scores or diagnostic cut-offs: the metrics
  describe the performance of the individual participant.
- **Speed-accuracy trade-off.** Commissions and RT depend on the response strategy (Dang et al.,
  2018): they must be read together with $c$.
- **25 targets.** A more stable estimate of commissions requires more trials (modifiable parameter).
- **Few errors.** With very few commissions the pre-error RT is based on few trials.
- **Device sensitivity.** Font sizes are in CSS pixels: the physical size depends on the
  screen and the viewing distance; calibration is needed for comparisons across sites.
- **Browser-based measurement.** Timing has the resolution of the rendering cycle and is not a substitute for a dedicated
  hardware system.

## Revision history

- **2026-10.** First version: `sart.ts` engine, `SartView` view, paper. Sources verified on Crossref and Europe PMC;
  task parameters declared as the convention of the ports.
- **2026-10-30.** The descriptions of Robertson et al. (1997) ("significant shortening" of times
  before errors) and of Dang et al. (2018) (four SARTs, not four sessions) were aligned with the abstract; the actual fallback
  of the sequence was described (non-deterministic and without a guarantee of the constraint).
- **2026-10-30 (convention of the ports).** The PsyToolkit SART page and the Inquisit SART manual were consulted: every
  parameter in §3 is now attributed to the port that reports it. PsyToolkit declares timing, mask and font sizes consistent with the
  original study (attribution reported, not verified against the article); 225 trials, 18 practice trials, target 3 and the ban
  on repetition are PsyToolkit conventions without attribution. The ban on repetition is no longer presented as an
  original choice of Sintropia. Differences noted: font sizes in points (PsyToolkit) or as a percentage of the screen (Inquisit)
  versus CSS pixels, and a predetermined order in Inquisit versus a random seeded sequence. The abstracts of
  Robertson et al. (1997), Manly et al. (1999), Dang et al. (2018) and Wilson et al. (2016) were re-verified on Europe PMC.
