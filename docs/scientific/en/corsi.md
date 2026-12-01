# Corsi Block Task — Scientific references

> Reference scientific document for the implementation of the **Corsi Block-Tapping Task (CBT)** on the Sintropia experimental platform.
> Citations are given in their original language (English); the explanatory text is in English, translated from the Italian original (`docs/scientific/corsi.md`), which remains the reference version.

---

## 1. Paradigm and primary citation

The **Corsi Block-Tapping Task** is the reference task for measuring **visuospatial** short-term memory *span*. The apparatus consists of **9 identical blocks** (30 mm per side in Kessels' version, according to the comments in the PEBL source; the verified abstract of Berch et al., 1998, reports considerable inconsistency across studies in the administration, scoring, and physical properties of the apparatus) fixed in an **irregular, asymmetric** arrangement on a board. The examiner taps a sequence of blocks at a rate of about one block per second, and the participant must reproduce the same sequence; sequence length increases progressively until failure.

Primary citation (original dissertation):

> Corsi, P. M. (1972). *Human memory and the medial temporal region of the brain.* Unpublished doctoral dissertation, McGill University, Montreal. (Dissertation Abstracts International, 34, 819B).

Standardization and reference normative data (the most widely cited version today):

> Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). "The Corsi Block-Tapping Task: standardization and normative data." *Applied Neuropsychology, 7*(4), 252–258. DOI: 10.1207/S15324826AN0704_8

Reference methodological review (parameters, variants, standardization issues):

> Berch, D. B., Krikorian, R., & Huha, E. M. (1998). "The Corsi block-tapping task: Methodological and theoretical considerations." *Brain and Cognition, 38*(3), 317–338. DOI: 10.1006/brcg.1998.1039

**Important methodological note.** It is often stated that **none of the original authors — Corsi included — published the inter-block distances in exact numerical form**: this specific claim is **not verified** (Berch et al., 1998, document in the abstract only the general heterogeneity of the apparatus; Corsi's 1972 dissertation was not consulted). According to the comments in the PEBL source (`battery/corsi/corsi.pbl`, commit `aaf55c9` of 2026-04-01, read on 2026-10-30: "Points reported in: Kessels, R. P. C., van Zandvoort, M. J. E., …"), Kessels et al. (2000) published the block coordinates (in mm, with 30 mm blocks). Kessels' article was not consulted directly: only its abstract was verified (Europe PMC: standardized procedure, 70 controls and 70 patients with brain lesions, percentiles and cut-offs). The numerical coordinates adopted in this document (§3bis) are the transcription of that standard configuration, as digitized and made reproducible in the most widely used open-source implementations (PEBL, which explicitly states that it follows the recommendations of Kessels et al., 2000).

---

## 2. Cognitive mechanism (visuospatial memory for configuration/sequence)

The CBT engages the **visuospatial sketchpad** of the working memory model. Performance requires the encoding and maintenance of **two distinct components**:

1. **Spatial configuration** — the positions of the individual blocks in the plane (*where* information), maintained as a static pattern.
2. **Spatiotemporal sequence** — the **order** in which the blocks are tapped, that is, an ordered path connecting the positions (the *sequential/ordinal* component).

The load depends not only on the number of blocks (numerical span) but also on the **geometric properties of the path**. Orsini, Simonetta, and Marmorato (2004) represent a sequence as the line joining the centers of the blocks and show, in 70 university students, that the **number of blocks**, the **number of self-crossings of the path**, and the **length of the path in millimetres** all influence performance; sequences with the same number of blocks, crossings, and length nevertheless differed in difficulty, so other factors matter. For this reason the platform introduces a **complexity index** based on Euclidean length and crossings (§3, §5), used to **balance** trials of the same level and reduce the effect of geometric configuration: the equivalence is **approximate**, not perfect.

> Orsini, A., Simonetta, S., & Marmorato, M. S. (2004). *Corsi's block-tapping test: Some characteristics of the spatial path which influence memory.* **Perceptual and Motor Skills, 98**(2), 382–388. https://doi.org/10.2466/pms.98.2.382-388

Compared with verbal span (Digit Span), the CBT is used as a measure of spatial working memory that is less dependent on language. The associations with specific brain regions discussed in the literature (Berch et al., 1998) are not used here either for the choice of parameters or for the interpretation of scores.

---

## 3. Adopted parameters

| Parameter | Adopted value | Source / rationale |
|---|---|---|
| Coordinates of the 9 blocks | Fixed asymmetric configuration of Kessels — see table §3bis | Kessels et al. (2000); numerical transcription from PEBL (`CorsiPoints`, mm, 30 mm blocks), which states that it follows Kessels |
| Number of blocks | 9 | Classic number; the 9 PEBL points are attributed to Kessels et al. (2000). Corsi's (1972) dissertation and Kessels' article not consulted |
| Initial sequence length | **3** (platform value) | **Design choice**. PEBL starts at 2 (`startlength = 2`; the source comment presents it as a recommendation of Kessels); 3 is adopted to avoid floor effects in healthy adults |
| Maximum length | 9 | Corresponds to the number of blocks. In PEBL the fixed "Kessels" sequences go up to 9 (the source comment warns that the backward sequence of length 9 was not provided by Kessels); the parameter `endlength = 9` applies only to random sequences (`useKessels = 0`) |
| Presentation rate (`presentMsPerBlock`) | **1000 ms** onset-to-onset | Rate ≈ 1 block/second. **Verified on PEBL** (source and parameter schema, commit `aaf55c9`): `isi = 1000` ms and `iti = 1000` ms. In PEBL, however, the highlighted block stays lit for the whole `isi` and then jumps to the next: the onset-to-onset rate coincides, the illumination duration does not (1000 ms versus 700 ms) |
| Illumination duration per block | **700 ms** (70% of `presentMsPerBlock`), then 300 ms off | **Design choice** of the code (`CorsiView`): the response phase starts `n · 1000 + 200` ms after the start of the sequence, that is, 1200 ms after the onset of the last block (500 ms after its offset) |
| No. of trials per level | **2** | PEBL (`timesperlength = 2`); according to the PEBL source comment it is the recommendation of Kessels et al. (2000), not verified on the article |
| Stopping rule | Discontinuation when **both** trials of the same level are failed | As in PEBL (the source stops if a length ends with no correct responses) and in the Inquisit manuals (the test ends when two sequences of the same length are failed), which attribute it to Kessels et al. (2000); not verified on the article. The participant advances if **at least one** trial of the level is correct |
| Weighted score | **`startLength − 1` + 0.5 for each trial passed** (0 if none) | Design choice: with 2 trials per level, passing both brings the score exactly to the length of the level (§5.1). With `startLength = 2` it coincides with the span that PEBL displays at the end of the task, `(startlength + corrette) / timesperlength` (verified on the source); with `startLength = 3` the two values differ by 0.5 |
| Classic score (reference) | Corsi span = maximum length reproduced; **Total score = span × no. of correct sequences** | As in the Inquisit manuals (`blockspan × ncorrecttotal`), which attribute it to Kessels et al. (2000) and report its norms (Kessels et al., 2000, table 2); not verified on the article. Inquisit defines span as the length of the **last** sequence correctly reproduced, Sintropia as the **maximum**: as a rule they coincide |
| Path complexity index | Total Euclidean distance **L(S)** + number of geometric crossings **X(S)** | The two variables are those studied by Orsini et al. (2004); their combination into an index for balancing is a design choice (§5) |
| Within-level balancing | **L(S)** within `complexityTolerance` of the level target and same **X(S)** across trials of the same level (§4, last section) | Control of geometric difficulty at equal length |

---

## 3bis. Coordinates of the 9 blocks

The following coordinates reproduce the **standard asymmetric configuration** of Kessels et al. (2000). The columns `x_mm`, `y_mm` are the native values (millimetres, reference point of the block; 30 mm blocks) transcribed from the PEBL `CorsiPoints` routine, which states that it follows Kessels. The columns `x`, `y` are the **normalization onto the 0–100 plane** obtained with a **single scale factor on both axes** (it exactly preserves proportions and asymmetry; the field is in *landscape* orientation).

| index | x | y | x_mm | y_mm |
|:---:|:---:|:---:|:---:|:---:|
| 1 | 61.7 | 81.5 | 130 | 155 |
| 2 | 15.0 | 76.8 | 30 | 145 |
| 3 | 85.0 | 65.2 | 180 | 120 |
| 4 | 33.7 | 60.5 | 70 | 110 |
| 5 | 66.3 | 51.2 | 140 | 90 |
| 6 | 92.0 | 37.2 | 195 | 60 |
| 7 | 8.0 | 32.5 | 15 | 50 |
| 8 | 36.0 | 18.5 | 75 | 20 |
| 9 | 64.0 | 23.2 | 135 | 30 |

**Notes on the source and on asymmetry.**
- **Source.** Standard configuration of **Kessels et al. (2000)**; native numerical values taken from the open-source PEBL transcription (`CorsiPoints`, checked against the source `battery/corsi/corsi.pbl` on 2026-10-23 and again on 2026-10-30 on commit `aaf55c9` of the PEBL GitHub repository: the nine points match the table), whose header cites Kessels et al. (2000) for standardization and coordinates. Whether the PEBL coordinates are identical to those printed in Kessels' article is **not verified** (article not consulted). The extent of the reference points is x∈[15,195] mm, y∈[20,155] mm (≈180×135 mm between the outermost blocks; ≈210×165 mm including the footprint of the blocks), consistent with the classic physical boards of ~20–28 cm.
- **Asymmetry.** The 9 blocks are deliberately **scattered and unaligned** (no regular row/column, unequal inter-block distances) to prevent strategies based on predictable geometric patterns. The normalization applies the **same** coefficient to the two axes, so it introduces no distortion: the relative geometry (angles, ratios between distances) is identical to the original.
- **Orientation of the y axis.** The normalized coordinates are expressed in **Cartesian** convention (origin at bottom left, y increasing upward). Implementations with the screen origin at top left (y downward, as in PEBL) must apply `y' = 100 − y`: the configuration remains identical up to a vertical reflection.

---

## 4. Implementation mapping

Correspondence between §3 and the code (`src/engine/tests/corsi.ts`, `src/config/defaults.ts`, `src/ui/tests/CorsiView.tsx`).

| Element | Where | Behavior |
|---|---|---|
| Blocks | `CORSI_BLOCKS` | The 9 normalized points of the table in §3bis, Cartesian convention (y upward); the view applies `100 − y` |
| Parameters | `DEFAULTS.corsi` | `startLength 3`, `maxLength 9`, `trialsPerLevel 2`, `presentMsPerBlock 1000`, `complexityTolerance 8` |
| Complexity | `pathLength`, `countCrossings` | `L(S)` sum of Euclidean distances; `X(S)` pairs of non-adjacent segments that **properly** intersect (touching and shared endpoints do not count) |
| Level target | `targetPathLength` | `(k − 1) · d̄`, with `d̄` the mean distance between two distinct blocks (49.83 for this board): a constant of the layout, identical in every administration |
| Generation | `generateBalancedSequences` | Up to 2000 partial permutations with the seed; candidates deduplicated by trajectory (a sequence and its reverse are the same candidate); a group of sequences with the **same number of crossings** is drawn at random, with `L(S)` within `complexityTolerance` of the target and internal range within the tolerance |
| Degradation | `generateBalancedSequences` | If no ideal group exists: (1) the internal-range constraint is dropped; (2) the anchoring to the target is dropped but the same number of crossings is retained, using the sequences closest to the target. Never an arbitrary sample |
| Stopping | `shouldStop` | After the two trials of a level, it stops if **both** are incorrect |
| Scoring | `scoreCorsi` | Test trials only, excluding interrupted ones; metrics in §5 |

Limits of the balancing:

- The equivalence is on `L(S)` and `X(S)`, not on other factors that Orsini et al. (2004) indicate as influential: two sequences equivalent for the index may still differ in difficulty.
- At very long levels (8–9 out of 9 blocks) few sequences are possible, so variability across administrations is lower.
- With `startLength = 3`, length 2 of the classic procedure is not administered: a participant who fails at level 3 has a span of 0 and is not comparable with normative data that start from 2.

---

## 5. Metrics and formulas

Let a stimulus sequence of length *k* be the ordered list of blocks **S = (b₁, b₂, …, b_k)**, where each b_i is one of the 9 blocks with coordinates (xᵢ, yᵢ) from the table in §3bis.

### 5.1 Metrics computed by the platform

Only uninterrupted **test** trials are considered. Let $P$ be the number of trials reproduced correctly and $\ell_i$ the
length of trial $i$.

- **Visuospatial span (MBS, maximum block span)** $= \max_i \ell_i$ among correct trials (0 if none): the
  length of the longest sequence correctly reproduced, the classic Corsi index.
- **Weighted score** $= \begin{cases} 0 & P = 0 \\ (\text{startLength} - 1) + 0{,}5\,P & P > 0 \end{cases}$
  It assumes the levels below `startLength`, which are not administered, to be passed. With 2 trials per level, passing
  both trials of level $L$ brings the score exactly to $L$; a single trial is worth half a point.
- **Total trials passed** $= P$.
- **Total score (MBS × trials passed)** $= \text{MBS} \cdot P$: the total score of Kessels et al. (2000), the product of
  the span and the number of correct sequences.

The **stopping rule** discontinues the task when both trials of a level are failed.

### 5.2 Comparison with the literature

Span and total score have the same definition as in the classic Corsi, but the procedure differs in one respect: the
platform starts from length 3 instead of 2. To compare scores with normative data, set
`startLength = 2` in Settings.

### 5.3 Path complexity index

**Total Euclidean distance** (length of the path):

```
L(S) = Σ_{i=1}^{k-1} d(b_i, b_{i+1}),   con d(b_i, b_j) = √[(x_i − x_j)² + (y_i − y_j)²]
```

**Number of geometric crossings** X(S): number of unordered pairs of **non-consecutive** path segments (indices with |i − j| ≥ 2) whose open segments sᵢ = [b_i, b_{i+1}] and s_j = [b_j, b_{j+1}] **properly intersect**.

**Composite complexity index** (the two components are reported as a pair, since they have different units):

```
C(S) = ( L(S), X(S) )
```

### 5.4 Within-level balancing

To control difficulty at equal length, trials of the same level *n* must be **geometrically equivalent**:

```
per ogni coppia di trial (t₁, t₂) al livello n:
    L(S_{t₁}) ≈ L(S_{t₂})        (stessa distanza totale percorsa, entro tolleranza)
    X(S_{t₁})  =  X(S_{t₂})        (stesso numero di incroci)
```

In this way the variation in performance between trials of the same level is attributable to memory load (length/order) and not to differences in path geometry.

---

### References

- Corsi, P. M. (1972). *Human memory and the medial temporal region of the brain.* Doctoral dissertation, McGill University, Montreal. (Diss. Abstr. Int., 34, 819B).
- Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). "The Corsi Block-Tapping Task: standardization and normative data." *Applied Neuropsychology, 7*(4), 252–258. DOI: 10.1207/S15324826AN0704_8
- Berch, D. B., Krikorian, R., & Huha, E. M. (1998). "The Corsi block-tapping task: Methodological and theoretical considerations." *Brain and Cognition, 38*(3), 317–338. DOI: 10.1006/brcg.1998.1039
- Orsini, A., Simonetta, S., & Marmorato, M. S. (2004). "Corsi's block-tapping test: Some characteristics of the spatial path which influence memory." *Perceptual and Motor Skills, 98*(2), 382–388. DOI: 10.2466/pms.98.2.382-388
- Mueller, S. T., & Piper, B. J. (2014). "The Psychology Experiment Building Language (PEBL) and PEBL Test Battery." *Journal of Neuroscience Methods, 222*, 250–259. DOI: 10.1016/j.jneumeth.2013.10.024 — *reference open-source implementation of the Kessels coordinates (`CorsiPoints`).*

## Revision history

- **Scientific revision 2026-10.** All references verified on Crossref and the
  coordinates of the 9 blocks checked against the PEBL source. Added the source of the geometric construct (Orsini et al., 2004) with its limitation;
  removed the unsourced neuroanatomical claim; documented the difference in starting point (3 instead of 2) and
  the formula of the weighted score, previously described differently from the code; added the total score of
  Kessels.
- **2026-10-30.** Corrected the timing: the block stays lit for 700 ms (70% of `presentMsPerBlock`) with an
  onset-to-onset rate of 1000 ms, not 1000 ms of illumination plus a 1000 ms interval. The statements about the apparatus and
  the coordinates of Kessels et al. (2000) are attributed to PEBL, because the article was not consulted.
- **2026-10-30 (verification on PEBL, Inquisit, and reproduction of the figures).** Read the PEBL source (`battery/corsi/corsi.pbl`
  and `params/corsi.pbl.schema.json`, commit `aaf55c9`): verified `isi = 1000`, `iti = 1000`, `startlength = 2`,
  `timesperlength = 2`, 30 mm blocks, the nine coordinates, and the stopping rule; corrected the sentence on `endlength`
  (it exists, but applies only to random sequences); noted that in PEBL the block stays lit for the whole `isi`. Stopping
  rule and total score confirmed on the Inquisit manuals (secondary source). Re-ran the generation with Node on 200
  seeds (1–200) for the current version and for the moving-window version (commit `5a59816`), without modifying the code: the
  "After" figures and level 5 of "Before" are reproduced; corrected the maximum within-level range of "Before" (0.4, not 0.3) and
  clarified that 17.0–28.5 and 94–134 hold for lengths 4–9. Replaced the "requirement of independent sequences"
  attributed to Kessels and PEBL (not verified) with the check on the fixed PEBL sequences. Still unverified against the
  full text: Corsi's dissertation (1972) and the article by Kessels et al. (2000), of which only the abstract was read.

## Metrics and generation update (revision)

> **Partly superseded.** The "Trial balancing" item below describes an intermediate version (moving window
> without anchoring); the criterion in force is that of the next section (difficulty target + tolerance) and of §4.

- **Scoring.** Scoring now reports the **Visuospatial span (MBS, Maximum
  Block Span)** — the maximum length correctly reproduced, the classic Corsi
  index — alongside the cumulative **Corsi score (weighted)**, anchored to
  `startLength` (`startLength − 1 + 0.5 · trials passed`; 0 if none). In this way the
  weighted score is commensurate with block length.
- **Trial balancing.** The selection of the two sequences of the same
  level uses a **moving window** on the distance travelled (the subset with the
  most similar difficulty in absolute terms), instead of an expandable tolerance;
  the constraint of an equal number of crossings is unchanged. See
  `revisione-motore/corsi.md` for implementation details.

## Equivalence across administrations (subsequent revision)

The balancing described above guarantees equivalence **between the two trials of the same
level**, but not across different administrations: the moving window constrains the
*internal* range of the pair, not its *absolute position*. Measured over 200
seeds (seeds 1–200, `mulberry32`; level difficulty = mean of the `L(S)` of the two trials), the mean difficulty of
level 5 varied between 121.7 and 255.3 path units (SD 28.5): two participants could receive nominally
equal levels whose geometric difficulty was twice as high for one as for the other. (Figures reproduced on 2026-10-30
by re-running `generateBalancedSequences` of the moving-window version, commit `5a59816`, with the script described in the
history.)

### Level difficulty target

A constant **target** is introduced, computed from the layout alone:

```
bersaglio(k) = (k − 1) · d̄        con d̄ = distanza media fra due blocchi distinti
```

Each step of a random permutation is a pair of distinct blocks drawn
uniformly, so `bersaglio(k)` is **exactly the expected value of L(S)**
for a random sequence of length *k*. Since it is not sampled, it is identical in
every administration. For the Kessels configuration (§3bis): d̄ = 49.83.

The generation criterion becomes:

```
per ogni sequenza S al livello k:
    | L(S) − bersaglio(k) |  ≤  tolleranza        (equivalenza FRA le run)
per ogni coppia di trial (t₁, t₂) al livello k:
    | L(S_t₁) − L(S_t₂) |    ≤  tolleranza        (omogeneità DENTRO il livello)
    X(S_t₁)  =  X(S_t₂)                            (stesso numero di incroci)
```

Within these constraints the sequences are **drawn at random**, so each
administration receives different sequences while remaining comparable with the others.

### Exclusion of reversed trajectories

A sequence and its **reverse** have identical L(S) and X(S) by construction:
any criterion of maximum similarity selects them systematically. In the
previous version, at length 3 the pair of trials was an exact reverse in
194 runs out of 200. Formally equivalent, but the second trial retraces the same
trajectory backwards over the same blocks, so it is not an independent test. In the fixed PEBL sequences
(`KesselsTrials`, which the source attributes to Kessels et al., 2000) no pair of equal length is the reverse
of the other (checked on the source); an explicit independence "requirement" in the article was not verified. Candidates
are now deduplicated by trajectory, not by order.

### Measured effect (200 seeds, tolerance 8)

Seeds 1–200 (`mulberry32`), lengths 3–9; "Before" = moving-window version (commit `5a59816`), "After" = current
code. Ranges = minimum and maximum across lengths.

| Indicator | Before | After |
|---|---|---|
| SD of level difficulty across runs | 17.0 – 28.5 (lengths 4–9; 3.4 at length 3) | **4.4 – 4.8** |
| min→max range across runs | 94 – 134 (lengths 4–9; 21.6 at length 3) | **15.1 – 15.9** |
| within-level range (max) | 0.0 – 0.4 | 0.9 – 5.4 (≤ tolerance) |
| pairs that are an exact reverse | up to 194/200 | **0/200** |
| distinct sequences out of 400 (length 3) | 42 | **107** |

At length 3 the old version had little variability across runs precisely because it almost always chose a sequence and
its reverse (only 42 distinct sequences). The value 107 depends on the set of seeds: with seeds 0–199 one obtains 106.

The parameter `complexityTolerance` therefore changes meaning: from the *allowed range
between the two trials* to the **maximum deviation from the level target**,
a stronger constraint that implies the former.
