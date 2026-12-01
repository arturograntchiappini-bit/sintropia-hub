# Flanker Task (Eriksen) — Scientific references

> Reference scientific document for the implementation of the **Flanker Task** on the Sintropia platform.
> Construct measured: **selective attention and control of distractor interference**.
> The explanatory text is in English, translated from the Italian original (`docs/scientific/flanker.md`), which remains the reference version; citations are given in their original language. All DOIs listed here were **verified on Crossref**
> (verification date: 2026-10-23).

---

## 1. Paradigm and primary citation

The participant responds to the **direction of a central target** (here an arrow) surrounded by **lateral
distractors** (*flankers*) that participants are instructed to ignore. If the flankers are associated with the opposite response
(**incongruent**), reaction times increase and errors become more frequent relative to flankers that suggest the same
response (**congruent**). This difference is the **flanker effect**.

> Eriksen, B. A., & Eriksen, C. W. (1974). *Effects of noise letters upon the identification of a target letter in a
> nonsearch task.* **Perception & Psychophysics, 16**(1), 143–149. https://doi.org/10.3758/BF03203267

From the abstract (verified on the publisher's page): with a 1 s tachistoscopic exposure, participants
pressed a lever to the right or left in response to a target letter (H and K versus S and C), always presented
immediately above the fixation point. The type of lateral letters (compatible or incompatible with the
response) and the spacing were varied. In all noise conditions, reaction time **decreased as
spacing increased**; letters from the opposite response set slowed the response much more than those from the same
set, and extraneous letters with similar features produced an intermediate slowing. The authors conclude that letters
within about 1° of the target are processed regardless, and that the response must be withheld until the target is
discriminated.

**Supporting references**

> Eriksen, C. W. (1995). *The flankers task and response competition: A useful tool for investigating a variety of
> cognitive problems.* **Visual Cognition, 2**(2–3), 101–118. https://doi.org/10.1080/13506289508401726

> Gratton, G., Coles, M. G. H., & Donchin, E. (1992). *Optimizing the use of information: Strategic control of
> activation of responses.* **Journal of Experimental Psychology: General, 121**(4), 480–506.
> https://doi.org/10.1037/0096-3445.121.4.480

> Fan, J., McCandliss, B. D., Sommer, T., Raz, A., & Posner, M. I. (2002). *Testing the efficiency and independence of
> attentional networks.* **Journal of Cognitive Neuroscience, 14**(3), 340–347.
> https://doi.org/10.1162/089892902317361886

---

## 2. Cognitive mechanism measured

- **Response competition.** Incongruent flankers activate the wrong response in parallel with that of the
  target; the system must resolve the conflict before responding. This is the interpretation proposed by Eriksen and Eriksen
  (1974, abstract) and echoed in the title of C. W. Eriksen (1995), whose text was not consulted. The cost
  manifests as longer RTs and more errors.
- **Interference and facilitation.** By adding a **neutral** condition (no informative distractor) the cost
  is separated into *interference* (incongruent − neutral) and *facilitation* (neutral − congruent): the former measures how much
  the conflicting distractor disturbs, the latter how much the concordant distractor helps.
- **Conflict adaptation.** From the abstract (verified on Europe PMC, PMID 1431740): Gratton, Coles and Donchin (1992),
  using the noise-compatibility paradigm (letters), manipulate in 4 experiments the **expectancies** of compatible
  or incompatible noise and thereby modulate the interference effect; expectancies about the usefulness of
  the information determine which processing stage activates the response. The sequential effect that the subsequent
  literature calls the "Gratton effect" (a smaller flanker effect after an incongruent trial) is not in the abstract and **has not been
  verified against the full text**: the metric in §4 adopts its current definition.
- **Executive network.** The arrow task is the conflict-related ("executive") component of the Attention Network
  Test (Fan et al., 2002). From the abstract (verified on Crossref): the ANT assesses alerting, orienting and executive
  attention in a session of about 30 minutes; in 40 adults it yields reliable individual estimates, the efficiencies of the three
  networks are found to be uncorrelated, and alerting and orienting can modulate flanker interference.

Difference from the Stroop task (already on the platform): in the Stroop task the conflict is between two **dimensions of the same stimulus**
(word/color); in the Flanker task it is between the **target and spatially separate objects**. The two tasks are not interchangeable:
they measure different forms of conflict.

---

## 3. Implemented parameters and their origin

| Parameter | Default | Origin |
|---|---|---|
| Stimulus | 5 elements: central arrow + 2 + 2 flankers | Convention of the arrow task. The 5-arrow format is that of ANT implementations that declare themselves based on Fan et al. (2002) (PsyToolkit: "5 arrows"; Inquisit: four flankers and one target, with dimensions referring to pp. 345–346 of the article); **not verified against the full text** of Fan et al. |
| Conditions | congruent, incongruent, neutral (dashes) | Congruent/incongruent as in Eriksen & Eriksen (1974), who however used letters and, as controls, mixed noise and the target alone. The **neutral condition with dashes** is a **design choice**, to separate interference and facilitation |
| Trials | 96 (39 congruent, 38 incongruent, 19 neutral) | **Design choice**: a number sufficient to estimate the effect and adaptation |
| Proportions | 40% incongruent, 20% neutral (parameters); with 96 trials rounding gives 39.6% and 19.8% | **Design choice** |
| Counterbalancing | left/right direction balanced within each condition | Standard practice to avoid response bias |
| Maximum run length | ≤ 3 consecutive trials with the same condition or the same response | **Design choice** (avoids rhythmic expectation). Step-by-step construction with up to 300 attempts; if all fail, an unconstrained shuffle is used, so the limit is not absolutely guaranteed |
| Fixation | 500 ms | Standard practice in the reference software (jsPsych, PsyToolkit; **not re-verified** in the current versions) |
| Response window | 1500 ms (stimulus until response) | **Design choice**; beyond it = omission |
| ISI | 700–1100 ms uniform | **Design choice** (jitter against anticipations) |
| Practice | 12 trials with feedback, excluded from the metrics | Standard practice |

Candid note: the literature uses different durations and numbers of trials (brief stimulus or until response, hundreds of
trials); the values above are **adjustable** from the Settings panel and written to every exported file. For comparisons with
published normative data they must be aligned with the parameters of that study.

---

## 4. Metrics computed

Only **test** trials (practice is excluded); RTs use only `VALID` and correct trials.

| Metric | Formula |
|---|---|
| Mean RT per condition | mean of valid and correct RTs |
| **Flanker effect** | RT(incongruent) − RT(congruent) |
| Interference | RT(incongruent) − RT(neutral) |
| Facilitation | RT(neutral) − RT(congruent) |
| Accuracy per condition | correct / non-interrupted trials (omissions = errors) |
| Accuracy cost | Acc(congruent) − Acc(incongruent), in percentage points |
| **Conflict adaptation (Gratton effect)** | (cI − cC) − (iI − iC) |
| SD of RTs | sample standard deviation (n−1) |

In the adaptation measure, the first letter indicates the congruency of the **previous** trial (c/i) and the second that of the
**current** trial (C/I). Only pairs of consecutive trials are considered, with a correct previous trial and a valid and
correct current trial, excluding neutral trials. If any of the four cells is empty the metric is `—`. With few trials per cell the estimate is
unstable: it should be read as indicative.

---

## 5. Data validation

The common validation applies (`docs/scientific/validazione-rt.md`): `INTERRUPTED → OMISSION → ANTICIPATION → VALID`,
with an anticipation threshold of 150 ms. Invalid trials remain in the raw data with the flag.

---

## 6. Limitations and cautions

- The measurement precision of RTs in the browser depends on keyboard and screen (see `validazione-rt.md`): the flanker effect
  (tens of ms) is measurable, but absolute values are not comparable with laboratories using dedicated hardware without
  calibration.
- The effect depends on the size, spacing and duration of the stimulus; the platform does not guarantee the visual angle,
  which depends on the participant's distance and screen.
- Individual differences and practice influence the effect; comparing groups requires the same hardware and parameters.
- The use of the test in studies on the physical environment (thermal comfort, acoustics, air quality) is a choice of the
  researcher: the sensitivity of the paradigm to those manipulations must be justified with study-specific sources.
- **Sources only partly read.** For Eriksen & Eriksen (1974), Gratton et al. (1992) and Fan et al. (2002) the abstracts
  were read, not the full texts; for C. W. Eriksen (1995) only the bibliographic data. Gratton's sequential effect
  and the 5-arrow format of the ANT are therefore reported from secondary sources.

## Revision history

- **First version.** DOIs verified on Crossref on 2026-10-23.
- **2026-10-30.** Read the abstracts of Eriksen & Eriksen (1974, publisher's page: effect of spacing confirmed
  from a primary source), Gratton et al. (1992, Europe PMC) and Fan et al. (2002, Crossref). Toned down the attribution to Gratton
  et al. of the sequential effect (not present in the abstract) and that to C. W. Eriksen (1995) of response
  competition (text not read). The 5-arrow format is attributed to the ANT ports (PsyToolkit, Inquisit), not to
  the article; the neutral condition with dashes is declared a design choice (Eriksen & Eriksen used other
  controls). Added the section on limitations regarding sources.
