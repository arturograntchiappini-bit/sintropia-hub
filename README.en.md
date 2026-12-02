<div align="center">

<img src="docs/images/banner.jpg" alt="Sintropia — Cognitive tests Hub" width="100%">

# Sintropia — Cognitive tests Hub

**Twelve classic cognitive tests, with their scientific basis, in the browser and as a Windows app.**<br>
For studying how the physical environment affects the mind. No account, no server: the raw data stay yours.

[Italiano](README.md) · **English**

[![MIT License](https://img.shields.io/badge/license-MIT-4a90d9?style=flat-square)](LICENSE)
[![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![Rust](https://img.shields.io/badge/Rust-engines%20and%20desktop%20app-b7410e?style=flat-square&logo=rust&logoColor=white)](desktop/README.md)
[![React 18](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![No backend](https://img.shields.io/badge/backend-none-2ea44f?style=flat-square)](#data-and-privacy)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-6f42c1?style=flat-square)](#quality-and-verification)

[What it is](#what-it-is) · [Windows app](#windows-app) · [The tests](#the-tests) · [Session mode](#session-mode) · [Scientific foundations](#scientific-foundations) · [Export formats](#export-formats) · [Architecture](#architecture) · [Quality and verification](#quality-and-verification) · [Development](#development) · [License](#license)

![Sintropia home page with the interactive 3D brain](docs/images/hero.jpg)

</div>

---

> [!WARNING]
> **Experimental project under development.** Sintropia is still in development: many parts remain to be tested
> (in particular on Safari/iOS, mobile devices, slow hardware and with real participants) and may change without
> notice. The tests and metrics are **research** tools, not diagnostic or clinical devices, and the results must not be
> used for health-related decisions. The boundary between what is verified and what is not is stated in the
> [papers](docs/scientific/en/) and in [`docs/scientific/en/migrazione-rust.md`](docs/scientific/en/migrazione-rust.md).
> Report problems through the [issues](https://github.com/arturograntchiappini-bit/sintropia-hub/issues).
>
> **The Windows installer is not yet digitally signed**; signing will follow shortly. Until then Windows
> SmartScreen will show a warning: verify the SHA-256 (the terminal script does this automatically) before running it.

## What it is

**Sintropia — Cognitive tests Hub** is an **open-source** platform for administering a battery of classic cognitive
tests in the laboratory and collecting their raw, trial-by-trial data. It exists in two forms that share the same
tests, the same sequences for a given seed, and the same metrics:

| | Web app | Windows app |
|---|---|---|
| How it is used | in the browser, no installation | installed program, works offline |
| Technology | React + TypeScript | Rust (eframe/egui), engines in Rust |
| Distribution | folder of static files (Netlify or any hosting) | per-user MSI, portable zip |

**What it is for.** In environmental technical physics studies (thermal comfort, acoustics, air quality) it is not
enough to measure the room: one wants to know whether the way people respond also changes, that is, attention, working
memory and executive functions. Sintropia gives the experimenter ready-made experimental-psychology paradigms with
documented parameters and exportable data, and gives the participant an interface that is simple to use at a computer.

**How it works.** The experimenter chooses a test (or builds a timed session with several batteries), the
participant performs it in full screen, and at the end the raw data are downloaded for statistical analysis.

**Developed for** the CIRIAF COLAB/NEXTROOM laboratory.

Four guiding ideas:

- **Visible scientific rigor.** Each test has a paper covering the original paradigm, the cognitive mechanism, the origin of
  every parameter, the metric formulas and the limitations. The papers can be read **inside the platform** (web and desktop) and in the repository. They are available in Italian and in English ([`docs/scientific/en/`](docs/scientific/en/)).
- **Your data.** No accounts, no database, no tracking: you export the data and take them wherever you like.
- **One verified test engine.** The logic is separate from the interface. The Rust engine has been shown to be
  equivalent to the TypeScript reference through golden fixtures, differential fuzzing and property tests
  ([see the demonstration](docs/scientific/en/migrazione-rust.md)).
- **Italian and English.** The interface (web and desktop), the test instructions, the result metrics, the HTML report and the papers are available in both languages, with a language switch; the exported data are identical in both (see [Language and data](#language-and-data)).

## Windows app

The same test dashboard as a native program: dashboard, instructions, practice, full-screen tests, results
with export, settings, Session mode and a paper reader, with the same palette as the web version.

<table>
<tr>
<td width="50%"><img src="docs/images/desktop/dashboard.png" alt="Desktop app dashboard: catalog of the twelve tests"></td>
<td width="50%"><img src="docs/images/desktop/test-stroop.png" alt="Stroop 1 running full-window in the desktop app"></td>
</tr>
<tr>
<td><sub><b>Dashboard.</b> Catalog of the twelve tests with domain, brain area and duration estimated from the parameters.</sub></td>
<td><sub><b>Full-window test.</b> White stimulus area, no distractions; <kbd>Esc</kbd> exits, <kbd>F1</kbd> opens the guide.</sub></td>
</tr>
<tr>
<td><img src="docs/images/desktop/risultati.png" alt="Results of an administration with the metrics table"></td>
<td><img src="docs/images/desktop/paper-migrazione.png" alt="The engine-migration paper read in the desktop app"></td>
</tr>
<tr>
<td><sub><b>Results.</b> Metrics, session code and export in all formats.</sub></td>
<td><sub><b>Built-in papers.</b> The same documents as the web app, including the demonstration of the migration to Rust.</sub></td>
</tr>
</table>

### Installing

**From a terminal (recommended; PowerShell, no administrator).** The script downloads, **verifies the SHA-256** and installs:

```powershell
# per-user installation
irm https://raw.githubusercontent.com/arturograntchiappini-bit/sintropia-hub/main/scripts/install.ps1 | iex

# or, after downloading the script, with options
.\scripts\install.ps1 -Portable          # zip in %LOCALAPPDATA%\Sintropia, no MSI
.\scripts\install.ps1 -Uninstall         # removes the MSI and the portable version
.\scripts\install.ps1 -InstallerPath .\public\download\Sintropia-Setup-x64.msi   # from a local file
.\scripts\install.ps1 -WhatIf            # shows what it would do, without doing it
```

Manual silent installation: `msiexec /i Sintropia-Setup-x64.msi /qn`; removal: `msiexec /x Sintropia-Setup-x64.msi /qn`.

**From the website (installer).** On the web app home page, in the *Sintropia on your computer* section, the **Download
the installer** button downloads `Sintropia-Setup-x64.msi` directly. Double-click and you are done: the installation is **per-user**, requires no
administrator permissions, and adds Sintropia to the Start menu. For those who prefer not to install, there is the portable zip.

**From the repository.** The files are in [`public/download/`](public/download/), with `SHA256SUMS.txt`:

| File | What it is |
|---|---|
| [`Sintropia-Setup-x64.msi`](public/download/Sintropia-Setup-x64.msi) | per-user installer (Windows 10/11, 64-bit) |
| [`Sintropia-Desktop-x64.zip`](public/download/Sintropia-Desktop-x64.zip) | portable version, no installation |
| [`SHA256SUMS.txt`](public/download/SHA256SUMS.txt) | checksums to verify the files |

**From source** (requires stable [Rust](https://rustup.rs)):

```powershell
cargo install --git https://github.com/arturograntchiappini-bit/sintropia-hub sintropia-desktop
# or, from the cloned repository:
cd desktop
cargo run --release -p sintropia-desktop
```

> **Windows warning.** The program **is not digitally signed for now and will be signed shortly**: on first run SmartScreen may
> show "Windows protected your PC" (*More info → Run anyway*). The checksums let you verify
> that the file is the one that was published (and Release artifacts carry a provenance attestation). How to obtain the signature,
> and the command already prepared in the build script, are in [`docs/sicurezza.md`](docs/sicurezza.md) (Italian).

The app accepts options to open a specific screen or test directly (`--screen`, `--test`, `--size`, `--no-practice`), useful for trials and documentation.

## What's inside (web)

<table>
<tr>
<td width="50%"><img src="docs/images/catalogo.jpg" alt="Test catalog: hovering over a test lights up the brain region involved"></td>
<td width="50%"><img src="docs/images/sessione.jpg" alt="Session mode with timeline and participant screen"></td>
</tr>
<tr>
<td><sub><b>Catalog.</b> Hovering over a test lights up the associated brain region (illustrative mapping, not an anatomical localization).</sub></td>
<td><sub><b>Session mode.</b> A timed protocol: phases, <i>t</i> pins, test batteries and a countdown for the participant.</sub></td>
</tr>
<tr>
<td><img src="docs/images/test.jpg" alt="The Trail Making Test running on a white background"></td>
<td><img src="docs/images/risultati.jpg" alt="Results of a test with the metrics and the export buttons"></td>
</tr>
<tr>
<td><sub><b>Stimulus area.</b> White background and maximum contrast, as the project specification prescribes.</sub></td>
<td><sub><b>Results.</b> Metrics to transcribe, session code and, below, the other export formats.</sub></td>
</tr>
<tr>
<td><img src="docs/images/paper.jpg" alt="A scientific paper read inside the platform, with formulas"></td>
<td><img src="docs/images/download-desktop.jpg" alt="Panel for downloading the Windows app, with the terminal commands"></td>
</tr>
<tr>
<td><sub><b>Papers in the platform.</b> Formulas, parameter tables and citations with DOIs, with a section index.</sub></td>
<td><sub><b>App download.</b> Installer, portable version and commands to copy.</sub></td>
</tr>
</table>

## The tests

| # | Test | Cognitive domain | Primary source | Paper |
|---|------|------------------|----------------|-------|
| 1 | Stroop 1 — word focus | Processing speed | Stroop (1935) | [stroop](docs/scientific/en/stroop.md) |
| 2 | Stroop 2 — color focus | Conflict resolution | Stroop (1935); MacLeod (1991) | [stroop](docs/scientific/en/stroop.md) |
| 3 | Go / No-Go | Rapid motor inhibition | Verbruggen & Logan (2008) | [gonogo](docs/scientific/en/gonogo.md) |
| 4 | Corsi Block Task | Visuospatial memory | Corsi (1972); Kessels et al. (2000) | [corsi](docs/scientific/en/corsi.md) |
| 5 | N-Back (2-back) | Working memory | Kirchner (1958); Owen et al. (2005) | [nback](docs/scientific/en/nback.md) |
| 6 | Wisconsin Card Sorting Test | Cognitive flexibility | Berg (1948); Grant & Berg (1948) | [wcst](docs/scientific/en/wcst.md) |
| 7 | PVT — Psychomotor Vigilance | Sustained attention | Dinges & Powell (1985) | [pvt](docs/scientific/en/pvt.md) |
| 8 | Flanker (Eriksen arrows) | Selective attention | Eriksen & Eriksen (1974) | [flanker](docs/scientific/en/flanker.md) |
| 9 | SART — Sustained Attention to Response Task | Attentional control | Robertson et al. (1997) | [sart](docs/scientific/en/sart.md) |
| 10 | Visual Search | Visual attention | Treisman & Gelade (1980) | [visual-search](docs/scientific/en/visual-search.md) |
| 11 | Mental Rotation | Spatial cognition | Shepard & Metzler (1971) | [mental-rotation](docs/scientific/en/mental-rotation.md) |
| 12 | Trail Making A/B | Flexibility and visuomotor speed | Reitan (1958) | [trail-making](docs/scientific/en/trail-making.md) |

> **Note on the papers.** The engines and papers of the tests were reviewed in October 2026: every reference with a DOI is verified
> against Crossref, whatever could not be verified (for example commercial manuals) is declared as such, and design
> choices are distinguished from sources. Each paper has a revision history listing the defects that were corrected. The
> full bibliography is in [`docs/scientific/en/bibliography.md`](docs/scientific/en/bibliography.md).

### How a test is administered

1. From the **home page** (or the dashboard) the participant chooses the test indicated by the experimenter.
2. They read the **instructions** and, if they wish, the test's **scientific basis**.
3. There is a short **practice with feedback** (skippable), then the full-screen **test**.
4. At the end of the test they see the **metrics** to transcribe and the **session code**, and download the raw data.

The parameters (number of trials, durations, proportions…) are adjusted from the **Settings** panel, are written into every
exported file, and have defaults anchored to the literature; where they are design choices, the paper says so.

## Session mode

Besides the individual tests there is **Session mode**: a timed protocol in which the experimenter

1. chooses the total **duration** and divides it into named **phases** (e.g. Baseline, Exposure, Recovery);
2. places **t pins** on the timeline, each with a **battery** of tests and their parameters;
3. lets the participant see only the current phase and a **countdown**, with an audible alert when time runs out;
4. at the end of the protocol downloads a **session JSON** and a **combined CSV** (one row per trial, with phase, pin and test).

The session is **resumed** if the application is closed.

## Scientific foundations

The papers are in [`docs/scientific/en/`](docs/scientific/en/) (English) and [`docs/scientific/`](docs/scientific/) (Italian, the reference version), and are **included in the platform** (the "Scientific
foundations" button on the home page, "Scientific basis of the test" from the instructions, the *Foundations* section in the desktop app), in the language selected in the interface. They are the
same markdown files: writing a new paper makes it immediately readable in the app, LaTeX formulas included.

Every paper follows the same structure: paradigm and primary citation, cognitive mechanism, parameters with their origin
(a source or a declared *design choice*), mapping to the code, metrics with formulas, data validation,
limitations. The treatment of reaction times is in [`validazione-rt.md`](docs/scientific/en/validazione-rt.md).

A methods document, [**Migrating the engines from TypeScript to Rust**](docs/scientific/en/migrazione-rust.md), reports the
experimental demonstration that the Rust engine reproduces the reference: method, defects found by the comparison (corrected in both implementations), performance, limitations.

## Export formats

After every test (and at the end of a session) the data can be downloaded in several formats, all with parameters, engine version
(`engineVersion`) and reaction-time validation flags:

| Format | Purpose |
|---|---|
| **CSV** (`;` separator) | opens directly in Excel with an Italian locale |
| **International CSV** (`,` separator) | R, Python, tools with an English locale |
| **Metrics summary (CSV)** | one row per metric, for pivot tables and comparisons |
| **JSON** | complete data and parameters, reproducible |
| **Events TSV** (BIDS style) | onset and times in seconds, columns of `_events.tsv` files |
| **HTML report** | readable page to open, print or save as PDF |

The exact file depends on the context (single test or session); the up-to-date list is on the results screen.

### Language and data

The interface (web and desktop) is available in **Italian and English**, with a switch in the header and in Settings. On a first visit the language follows the browser: Italian browsers get Italian, all others get English.

**Exported data are identical in both languages.** CSV, TSV and JSON column names and values are fixed identifiers, so that sessions run in different languages can be pooled and analyzed with the same scripts:

- **Trial CSV** columns: `test`, `session_id`, `trial_index`, `fase` (phase), `condizione` (condition), `stimolo` (stimulus), `risposta` (response), `corretto` (correct), `rt_ms`, `flag_validazione` (validation flag), `timestamp_onset` (onset timestamp).
- **Summary CSV** columns: `test`, `session_id`, `metrica` (metric), `valore` (value), `unita` (unit).
- The **events TSV** uses its own fixed BIDS-style English headers (`onset`, `duration`, `trial_type`, `response_time`, `response`, `correct`, `stimulus`, `phase`, `validation_flag`) regardless of language.
- **Metric labels stay in Italian** in the data files (they are stable identifiers). Their English names are in [`src/i18n/metric-labels.en.json`](src/i18n/metric-labels.en.json) and are shown in the on-screen results and in the HTML report.
- Each result records the presentation language in **`params.language`**, so sessions can be told apart by participant language.
- **Stroop.** English-speaking participants see the words RED / GREEN / BLUE / YELLOW and press **R / G / B / Y**. Stimuli and keys are nevertheless recorded with the canonical Italian codes (`ROSSO` / `VERDE` / `BLU` / `GIALLO`; keys `r` / `v` / `b` / `g`), so Y is stored as `g` and G as `v`. Sessions in both languages can therefore be pooled. See the [Stroop paper](docs/scientific/en/stroop.md).

## Data and privacy

- No personal data, no account, no database, no network requests during the tests.
- Each session has only an anonymous code `XXXX-HHMM`.
- The raw data are **trial by trial**, with the reaction-time validation flags.
- Web: settings and sessions in progress stay in the browser's `localStorage`. Desktop: in a local data folder of the
  user.

## Architecture

```mermaid
flowchart LR
    TS["src/engine — TypeScript<br/>reference (oracle)"] -- "generates golden fixtures<br/>+ differential fuzzing" --> FX["desktop/fixtures"]
    FX -- "Rust must reproduce them<br/>(1e-9)" --> RS
    subgraph RS["desktop/crates — Rust"]
        CORE["core<br/>types · RNG · validation · sequencer · export"] --> ENG["engines<br/>one pure module per test"]
        CONT["content<br/>catalog · instructions · parameters"]
    end
    RS --> APP["desktop app<br/>eframe/egui"]
    RS -- "WebAssembly<br/>(crates/wasm)" --> WEB["web app<br/>React"]
    TS -. "fallback if WASM<br/>fails to load" .-> WEB
    P["docs/scientific/*.md"] -. "read in app" .-> APP
    P -. "read in app" .-> WEB
```

- **`src/engine`** — the test engines in pure TypeScript (no dependency on React or the DOM). They remain in the repository
  as the migration **oracle** and as the web app's **fallback**: [see `src/engine/README.md`](src/engine/README.md).
- **`src/ui`** — screens, reaction-time test runners, the home 3D scene (direct WebGL, no 3D libraries),
  paper reader. **`src/config`** — default parameters, each with its source. **`src/i18n`** — Italian/English dictionaries and the metric-label translation table.
- **`desktop/crates/core`** — types, `mulberry32` RNG identical to the TS one, RT validation, SDT, sequencer with injected clock, export, sessions.
- **`desktop/crates/engines`** — one **pure** engine per test (no I/O, time or threads): it also compiles for
  `wasm32-unknown-unknown`, so the same code runs in the browser.
- **`desktop/crates/wasm`** — a JSON → JSON gateway over the engines, compiled to `public/engine/sintropia-engine.wasm` (≈ 420 KB, 150 KB compressed).
  The web app loads it after the interface is already drawn and generates sequences and scores with Rust; if it fails to load, it uses TypeScript.
  Its parity with the TS is proven by `src/engine/backend/parity.test.ts` (on the golden fixtures).
- **`desktop/crates/content`** — interface data separate from the engines. **`desktop/crates/app`** — eframe/egui GUI.
- **`revisione-motore/`** — standalone copies (generated from the live engines) for scientific review; `scripts/sync-revisione-motore.mjs` regenerates them.
- **`docs/`** — [architecture](docs/architettura.md) (Italian), scientific papers, project specifications and plans.

## Quality and verification

**Security.** Reporting policy in [`SECURITY.en.md`](SECURITY.en.md), full review with outcomes and residual items in
[`docs/sicurezza.md`](docs/sicurezza.md) (Italian): strict CSP, validated parameters and imported files, CSV-injection neutralization,
atomic writes, no external processes in the app, HTTPS-only installer with archive checks, CI with `npm audit`, `cargo deny`,
clippy `-D warnings` and actions pinned by SHA.

**Rust ↔ TypeScript equivalence** (full data in [`desktop/fixtures/`](desktop/fixtures/) and in the [migration paper](docs/scientific/en/migrazione-rust.md)):

- **Golden fixtures** generated by the TS for every test: sequences, counts and orderings **exactly** equal, floats within **1e-9**
  (tolerance declared in a single place), including edge cases (aborted trials, omissions, anticipations, empty lists,
  no commissions, fewer than two points for regressions).
- **Differential fuzzing**: for each test about 500 random generation cases and 500 scoring cases, run in both the TS and the Rust and compared.
- **Property tests** (proptest) on invariants: balancing, no immediate repetition, expected targets, ISI within range.
- **Defects found by the comparison** (TS and Rust) are recorded in [`DIVERGENZE.md`](desktop/fixtures/DIVERGENZE.md): they were corrected in both engines and the fixtures regenerated; no expected divergence remains.
- **Performance**: in generation and scoring, native Rust is faster than the TS on every operation measured
  (from about 1.3× to over 30×), and WebAssembly is comparable to native; method and numbers in [`BENCHMARK.md`](desktop/fixtures/BENCHMARK.md).
- `ENGINE_VERSION` is written into every export, so a data file declares which engine produced it.

**Web.** Strict TypeScript, unit tests of the engines and interface and view tests (Vitest); accessibility verified with
axe-core (WCAG 2.2 AA), 44 px touch targets, keyboard navigation, `prefers-reduced-motion` respected;
lazily loaded screens, local fonts; no raw HTML in the paper rendering, only external `https` links.

## Development

Requirements: **Node.js ≥ 20** (web); **stable Rust** with the `wasm32-unknown-unknown` target to check the WASM build (desktop).

```bash
git clone https://github.com/arturograntchiappini-bit/sintropia-hub.git
cd sintropia-hub
npm install
npm run dev        # web at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` / `npm run build` / `npm run preview` | development, static build into `dist/`, preview |
| `npm test` / `npm run typecheck` | tests (Vitest) and type checking |
| `cd desktop && cargo test --workspace --release` | all Rust tests (golden, fuzz, property) |
| `npm run build:wasm` | recompiles the Rust engine into `public/engine/sintropia-engine.wasm` (requires Rust and the wasm32 target) |
| `cd desktop && cargo check -p sintropia-engines -p sintropia-wasm --target wasm32-unknown-unknown` | checks the WASM build |
| `node desktop/tools/golden/generate.mjs` | regenerates the golden fixtures from the TS |
| `.\desktop\installer\build-installer.ps1` | builds MSI, zip and checksums (requires the .NET SDK and WiX) |
| `.\desktop\installer\publish-to-site.ps1` | copies the files into `public/download/` for the site |

**Deploying on Netlify.** The repository contains `netlify.toml` (command `npm run build`, folder `dist`, Node 20) and
`public/_headers` (restrictive Content-Security-Policy, HSTS, immutable caching for assets, download headers for
`/download/*`). Just connect the repository to a new site: no environment variables are needed. The installer and zip are
in `public/download/` and are served from the same site.

**Adding a test.**
1. **Engine**: `src/engine/tests/<test>.ts` with unit tests; for the desktop, the Rust module in `desktop/crates/engines` with its golden fixture.
2. **Parameters**: defaults with their source in `src/config/defaults.ts` and fields in `src/ui/params/paramFields.ts`.
3. **Interface**: a view in `src/ui/tests/` (for reaction-time tests an `RtTestPlan` is enough) and instructions in `src/ui/content/instructions.ts`.
4. **Registration**: `TestId` in `src/engine/types.ts`, catalog in `src/ui/router.ts`, `TestHost.tsx`.
5. **Paper**: `docs/scientific/<test>.md` (and its English counterpart in `docs/scientific/en/`) and a row in `src/ui/science/papers.ts`. A repository test **fails** if a test in the catalog has no paper.

## Limitations to be aware of

- Sintropia is a **research tool, not a diagnostic device**: it produces no clinical assessments.
- The precision of reaction times depends on the keyboard, screen and computer load (in the browser also on the browser).
  Effects of tens of milliseconds are measurable; absolute values are **not** comparable with laboratories using dedicated
  hardware without calibration. See [`validazione-rt.md`](docs/scientific/en/validazione-rt.md).
- The visual angle of the stimuli depends on the participant's distance and screen.
- To compare groups you need the same hardware, the same engine version and the same parameters.
- The Windows app is not yet digitally signed (see [`docs/sicurezza.md`](docs/sicurezza.md), Italian); the web app generates and scores with the Rust engine in WebAssembly (falling back to TypeScript if the module fails to load); web exports do not yet report `engineVersion`.

## Roadmap

- [x] SART, Visual Search, Mental Rotation, Trail Making A/B
- [x] Scientific review of the engines and papers of the existing tests
- [x] Rust engines verified against the TypeScript reference, desktop app, Windows installer
- [x] More export formats (international CSV, metrics summary, events TSV, HTML report)
- [x] Web app on the Rust engine compiled to WebAssembly, with TypeScript as oracle and fallback
- [ ] Installer code signing and release on GitHub Releases

## Contributing

Reports and proposals are welcome through
[issues](https://github.com/arturograntchiappini-bit/sintropia-hub/issues) and pull requests. For new tests or
parameter changes, **cite the source** (with DOI) and update the corresponding paper.

## How to cite

> Grant Chiappini, A. (2026). *Sintropia - Cognitive tests Hub* [Open-source software, MIT license].
> https://github.com/arturograntchiappini-bit/sintropia-hub

The scientific sources of the individual paradigms must be cited separately: they are in the papers and in the bibliography.
The [`CITATION.cff`](CITATION.cff) file lets GitHub generate the citation.

## License

Released under the **MIT** license (see [`LICENSE`](LICENSE)): you may use, study, modify and redistribute it
freely, crediting the author.

## Author

**Arturo Grant Chiappini** — student and developer.
[LinkedIn](https://www.linkedin.com/in/arturo-grant-chiappini/)

Developed for the **CIRIAF COLAB/NEXTROOM** laboratory.
