# PVT (Psychomotor Vigilance Task) — Scientific references

> Reference scientific document for the implementation of the **PVT**
> on the Sintropia university experimental platform.
> Construct measured: **sustained attention / vigilance**.
> Text in English, translated from the Italian original (`docs/scientific/pvt.md`), which remains the reference
> version; citations are given in their original language. DOIs verified on Crossref on 2026-10-23.

---

## 1. Paradigm and primary citation

The **Psychomotor Vigilance Task (PVT)** is a simple visual reaction time (RT) task with an **unpredictably variable**
inter-stimulus interval (ISI). The participant presses a key as soon as the stimulus appears
(here a millisecond counter that starts from 0). The historically central measure is the number of *lapses*, slow responses
(RT ≥ 500 ms in the standard 10-minute PVT).

**Primary citation.**

> Dinges, D. F., & Powell, J. W. (1985). *Microcomputer analyzes of performance
> on a portable, simple visual RT task during sustained operations.* **Behavior
> Research Methods, Instruments, & Computers, 17**(6), 652–655.
> https://doi.org/10.3758/BF03200977

The title itself describes the contribution: a simple and **portable** visual RT task for measuring performance
during sustained operations. The original text was not consulted for this document: what follows about the standard
PVT comes from the validation source below and from what is indicated case by case.

**Main validation reference.**

> Basner, M., & Dinges, D. F. (2011). *Maximizing sensitivity of the
> psychomotor vigilance test (PVT) to sleep loss.* **Sleep, 34**(5), 581–591.
> https://doi.org/10.1093/sleep/34.5.581

Basner and Dinges administered 10-minute PVTs every 2 hours during total sleep deprivation (33 hours, 31 subjects) and
partial restriction (4 hours in bed per night, 5 days, 43 subjects), in 74 healthy adults. They find that metrics based
on **lapses** and on **response speed** (mean 1/RT and mean of the slowest 10% of 1/RT) have
**large** effects, whereas the **mean and median RT** have small to moderate effects, distorted by extreme values.
They recommend lapses and response speed as primary outcomes of the 10-minute PVT and **advise against the mean and median
RT** as primary measures of alertness. Shorter versions may sometimes be sufficiently sensitive, but lapses
benefit from longer tests in total sleep deprivation.

From the **Methods** of the same article (full text on PubMed Central, PMC3079937, read on 2026-10-30): the ISI, defined
as the time between the last response and the next stimulus, varied randomly between **2 and 10 s**; lapses were RTs
**≥ 500 ms**; responses without a stimulus or with RT **< 100 ms** were counted as false starts; the millisecond counter
timed out after **30 s** without a response.

---

## 2. Cognitive mechanism measured

The PVT measures **response readiness** during a prolonged wait: it does not require working memory, complex discrimination
or inhibition, only detecting a simple stimulus and responding.

- The **variable ISI** prevents rhythmic anticipation of the stimulus.
- A **lapse** is an episode of very slow or absent response, interpreted as a drop in attention; the frequency of
  lapses and response speed are the measures most sensitive to sleep loss (Basner & Dinges, 2011).
- **Anticipatory responses** (RT < 150 ms on Sintropia) are not driven by the stimulus.
- Mean and median RT are included for completeness, but should **not** be used as a primary measure (§1).

---

## 3. Parameters adopted

| Parameter | Value | Source |
|---|---|---|
| **Number of trials** | **100** | With a mean ISI of 6 s this gives about 10 minutes of waiting (+ response times), the duration of the standard PVT analyzed by Basner and Dinges (2011) |
| **ISI** | **2000–10 000 ms**, uniform | As in the Methods of Basner and Dinges (2011): 2–10 s from the last response to the next stimulus (in Sintropia the ISI starts at the end of the trial; feedback is added when active). The uniform distribution is not specified in the sentence read. Not verified against the text of Dinges and Powell (1985) |
| **Maximum response time** | **10 000 ms**, then omission | **Design choice**: Basner and Dinges (2011) used a 30 s timeout. Omissions count as lapses |
| **Practice** | **5 trials** with feedback | **Design choice**; excluded from the metrics |
| **Lapse threshold** | **RT ≥ 500 ms** | **Verified** against the Methods of Basner and Dinges (2011): lapse = RT ≥ 500 ms, the same cutoff as Sintropia. The brief 3-minute PVT uses a lower threshold, not verified here |
| **Anticipation threshold** | **RT < 150 ms** | Threshold common to the whole platform ([RT validation](validazione-rt.md)), **design choice**: Basner and Dinges (2011) count RTs < 100 ms as false starts, so responses between 100 and 149 ms are valid there and anticipations here |

Note: the maximum ISI of 10 s is also the maximum response time, so a trial with the stimulus visible for 10 s without a
response is a very long lapse, not a technical error.

---

## 4. Implementation mapping

Correspondence between §3, §5 and the code (`src/engine/tests/pvt.ts`, `src/config/defaults.ts`, `src/ui/tests/PvtView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Parameters | `DEFAULTS.pvt` | `nTrials 100`, `stimulusMaxMs 10000`, `isiMinMs 2000`, `isiMaxMs 10000`, `practiceTrials 5` |
| ISI | `generatePvt` | A uniform integer in [`isiMinMs`, `isiMaxMs`] for each trial (seeded RNG) |
| Stimulus | `PvtView` | Millisecond counter from stimulus onset; beyond 500 ms the number turns amber |
| Response | `PvtView` | Space bar; the trial ends at the key press (`endOnResponse`) |
| Key presses before the stimulus | `createSequencer` | **Ignored and not recorded**: the platform does not count false starts during the ISI |
| RT classification | `classifyRt` | `INTERRUPTED → OMISSION → ANTICIPATION (< 150 ms) → VALID` |
| Metrics | `scorePvt` | Only non-interrupted test trials; formulas in §5 |

---

## 5. Metrics and formulas

Let $\{RT_i\}_{i=1}^{n}$ be the set of RTs of the **valid** trials (flag `VALID`, $RT \ge 150$ ms) and $m$ the number of
**omissions**. Interrupted trials and practice are excluded.

### 5.1 Lapses (primary measure)

$$\text{Lapse} = \sum_{i=1}^{n} \mathbf{1}[RT_i \ge 500] + m
\qquad
\text{Tasso di lapse} = 100 \cdot \frac{\text{Lapse}}{n + m}$$

An omission is an RT beyond the maximum time, hence longer than 500 ms: it counts as a lapse. Anticipations are excluded
from the denominator.

### 5.2 Response speed (1/RT)

$$\overline{v} = \frac{1}{n}\sum_{i=1}^{n}\frac{1000}{RT_i} \quad [\text{1/s}]$$

and the **mean of the slowest 10%** of the speeds, that is, of the $\max(1,\lceil n/10\rceil)$ lowest values of $1000/RT_i$.
These are the measures recommended by Basner and Dinges (2011) as primary outcomes together with lapses. RTs are in milliseconds
in the raw data; speed is reported in 1/s.

### 5.3 Mean RT, median RT and SD

$$\overline{RT} = \frac{1}{n}\sum_{i=1}^{n} RT_i
\qquad
SD_{RT} = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}\left(RT_i - \overline{RT}\right)^2}$$

The **median** is the central value of the ordered set, or the mean of the two central values if $n$ is even. They are
reported for completeness and for comparison with the literature, but **not** as primary outcomes (§1).

### 5.4 Fastest 10% and slowest 10%

Mean of the RTs of the fastest 10% and of the slowest 10%: $k = \max(1,\lceil n/10\rceil)$ values, from the fastest and from the
slowest respectively. The slowest 10% is influenced by lapses.

### 5.5 Anticipations and omissions

- **Anticipation**: response with $RT < 150\,\text{ms}$ after stimulus onset.
- **Omission**: no response within 10 s.

---

## 6. Relevance for the study of the physical environment and limitations

The PVT was developed to measure the effect of sleep loss on vigilance (§1). Using it for environmental manipulations
(temperature, CO₂, noise, ventilation) is a **researcher's choice** that must be justified with sources specific to the
study: this document does **not** report environmental results based on the PVT, because they have not been verified.

An example of research on human performance in indoor environments is the study by Lan et al. (2011), with 12 participants
at 22 °C and 30 °C, which reports worse performance in the heat and concludes that elevated temperatures should be avoided in
workplaces; the abstract of the study does not indicate which neurobehavioral tests were used and **does not
mention the PVT**:

> Lan, L., Wargocki, P., Wyon, D. P., & Lian, Z. (2011). *Effects of thermal
> discomfort in an office on perceived air quality, SBS symptoms, physiological
> responses, and human performance.* **Indoor Air, 21**(5), 376–390.
> https://doi.org/10.1111/j.1600-0668.2011.00714.x

Limitations to consider:

- **Unverified sensitivity** of the PVT to environmental factors in the context of the study.
- **Timing precision in the browser**: lapses (≥ 500 ms) are robust to measurement errors of tens of ms, less so
  response speed and fast RTs ([RT validation](validazione-rt.md)).
- **False starts during the ISI are not recorded** (§4).
- **Duration**: the 10-minute PVT should be run under controlled environmental conditions and at a controlled time of day; the brief 3-minute PVT uses different
  thresholds and is not the one implemented.
- **Learning effects**: the initial practice of 5 trials is short.

---

## References

- Dinges, D. F., & Powell, J. W. (1985). Microcomputer analyses of performance on a portable, simple visual RT task during sustained operations. *Behavior Research Methods, Instruments, & Computers, 17*(6), 652–655. https://doi.org/10.3758/BF03200977
- Basner, M., & Dinges, D. F. (2011). Maximizing sensitivity of the psychomotor vigilance test (PVT) to sleep loss. *Sleep, 34*(5), 581–591. https://doi.org/10.1093/sleep/34.5.581
- Lan, L., Wargocki, P., Wyon, D. P., & Lian, Z. (2011). Effects of thermal discomfort in an office on perceived air quality, SBS symptoms, physiological responses, and human performance. *Indoor Air, 21*(5), 376–390. https://doi.org/10.1111/j.1600-0668.2011.00714.x

## Revision history

- **Scientific revision 2026-10.** The previous paper attributed to Basner and Dinges recommendations not present
  in their abstract (355 ms thresholds, mean of fastest and slowest 10% as main metrics, shorter tests being less
  sensitive) and reported environmental results based on the PVT from sources (Allen 2016, Wargocki 2000, Shendell 2004, Smith
  1991, Zhang 2010) not verified for this use: removed. Engine corrected: **omissions now count as lapses**
  and the rate is computed over the usable trials, the **median** with even n is the mean of the two central values (previously it was the upper
  value), added **response speed (1/RT)**, recommended as a primary outcome. Fixed a defect in the shared sequencer
  whereby a key pressed during fixation was recorded with an RT computed from the onset
  of the previous trial.
- **2026-10-30.** Softened the attribution of the 500 ms threshold (not present in the abstract of Basner and Dinges) and
  removed the 355 ms threshold of the brief PVT, which lacks a verified source.
- **2026-10-30 (full text of Basner and Dinges, 2011).** Read the Methods on PubMed Central: verified the 2–10 s ISI
  (from the last response), the lapse threshold ≥ 500 ms (now attributed to the source, no longer to the Inquisit manual), the false
  starts < 100 ms and the 30 s timeout. The two differences were declared design choices: the 10 s timeout and the 150 ms
  anticipation threshold.
