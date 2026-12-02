//! Catalogo dei test: metadati, focus cerebrale, istruzioni e descrittori dei parametri
//! (porta `TEST_CATALOG` di `src/ui/router.ts`, `testFocus.ts`, `instructions.ts`, `paramFields.ts`).
use serde_json::{Map, Value};
use sintropia_core::types::TestId;

use crate::i18n::{stroop_key_label, stroop_word, Lang};
use sintropia_engines::stroop::STROOP_COLORS;

/// Voce del catalogo.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct TestMeta {
    pub id: TestId,
    /// Titolo e dominio in italiano; per la lingua scelta usare `title(lang)` / `domain(lang)`.
    pub title: &'static str,
    pub domain: &'static str,
    pub title_en: &'static str,
    pub domain_en: &'static str,
}

impl TestMeta {
    pub fn title(&self, lang: Lang) -> &'static str {
        lang.pick(self.title, self.title_en)
    }

    pub fn domain(&self, lang: Lang) -> &'static str {
        lang.pick(self.domain, self.domain_en)
    }
}

const fn meta(id: TestId, it: [&'static str; 2], en: [&'static str; 2]) -> TestMeta {
    TestMeta {
        id,
        title: it[0],
        domain: it[1],
        title_en: en[0],
        domain_en: en[1],
    }
}

pub const TEST_CATALOG: &[TestMeta] = &[
    meta(
        TestId::Stroop1,
        ["Stroop 1 — Focus Parola", "Velocità di elaborazione"],
        ["Stroop 1 — Word Focus", "Processing speed"],
    ),
    meta(
        TestId::Stroop2,
        ["Stroop 2 — Focus Colore", "Risoluzione del conflitto"],
        ["Stroop 2 — Color Focus", "Conflict resolution"],
    ),
    meta(
        TestId::Gonogo,
        ["Go / No-Go", "Inibizione motoria rapida"],
        ["Go / No-Go", "Rapid motor inhibition"],
    ),
    meta(
        TestId::Corsi,
        ["Corsi Block Task", "Memoria visuo-spaziale"],
        ["Corsi Block Task", "Visuospatial memory"],
    ),
    meta(
        TestId::Nback,
        ["N-Back (2-back)", "Memoria di lavoro"],
        ["N-Back (2-back)", "Working memory"],
    ),
    meta(
        TestId::Wcst,
        ["Wisconsin Card Sorting Test", "Flessibilità cognitiva"],
        ["Wisconsin Card Sorting Test", "Cognitive flexibility"],
    ),
    meta(
        TestId::Pvt,
        ["PVT — Vigilanza Psicomotoria", "Attenzione sostenuta"],
        ["PVT — Psychomotor Vigilance", "Sustained attention"],
    ),
    meta(
        TestId::Flanker,
        ["Flanker — Frecce di Eriksen", "Attenzione selettiva"],
        ["Flanker — Eriksen Arrows", "Selective attention"],
    ),
    meta(
        TestId::VisualSearch,
        ["Visual Search — Ricerca visiva", "Attenzione visiva"],
        ["Visual Search", "Visual attention"],
    ),
    meta(
        TestId::MentalRotation,
        ["Mental Rotation — Rotazione mentale", "Cognizione spaziale"],
        ["Mental Rotation", "Spatial cognition"],
    ),
    meta(
        TestId::TrailMaking,
        ["Trail Making A/B", "Flessibilità e velocità visuo-motoria"],
        ["Trail Making A/B", "Flexibility and visuomotor speed"],
    ),
    meta(
        TestId::Sart,
        [
            "SART — Attenzione sostenuta alla risposta",
            "Controllo attentivo",
        ],
        [
            "SART — Sustained Attention to Response",
            "Attentional control",
        ],
    ),
];

/// Voce di catalogo per un test, se presente.
pub fn meta_for(id: TestId) -> Option<&'static TestMeta> {
    TEST_CATALOG.iter().find(|m| m.id == id)
}

/// Cosa si accende nel cervello e cosa si chiede al partecipante.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct TestFocus {
    /// Indici di regione: 0 frontale, 1 parietale, 2 temporale, 3 occipitale, 4 cervelletto.
    pub regions: &'static [u8],
    pub region_label: &'static str,
    pub task: &'static str,
}

const FRONTAL: &[u8] = &[0];
const PARIETAL: &[u8] = &[1];
const FRONTO_PARIETAL: &[u8] = &[0, 1];

fn focus(
    lang: Lang,
    regions: &'static [u8],
    it: [&'static str; 2],
    en: [&'static str; 2],
) -> TestFocus {
    let [region_label, task] = lang.pick(it, en);
    TestFocus {
        regions,
        region_label,
        task,
    }
}

pub fn focus_for(id: TestId, lang: Lang) -> TestFocus {
    match id {
        TestId::Stroop1 => focus(
            lang,
            FRONTAL,
            ["Frontale", "Leggi la parola e ignora il colore dell’inchiostro."],
            ["Frontal", "Read the word and ignore the ink color."],
        ),
        TestId::Stroop2 => focus(
            lang,
            FRONTAL,
            ["Frontale", "Nomina il colore dell’inchiostro e sopprimi la lettura."],
            ["Frontal", "Name the ink color and suppress reading the word."],
        ),
        TestId::Gonogo => focus(
            lang,
            FRONTAL,
            ["Frontale", "Rispondi ai Go, trattieniti sui No-Go."],
            ["Frontal", "Respond to Go stimuli, withhold on No-Go."],
        ),
        TestId::Corsi => focus(
            lang,
            PARIETAL,
            ["Parietale", "Riproduci la sequenza dei blocchi illuminati."],
            ["Parietal", "Reproduce the sequence of lit blocks."],
        ),
        TestId::Nback => focus(
            lang,
            FRONTO_PARIETAL,
            ["Fronto-parietale", "Di’ se lo stimolo coincide con quello di due posizioni prima."],
            ["Fronto-parietal", "Say whether the stimulus matches the one two positions back."],
        ),
        TestId::Wcst => focus(
            lang,
            FRONTAL,
            ["Frontale", "Deduci la regola di smistamento e cambiala quando cambia."],
            ["Frontal", "Infer the sorting rule and switch when it changes."],
        ),
        TestId::Flanker => focus(
            lang,
            FRONTAL,
            ["Frontale", "Rispondi alla freccia centrale e ignora quelle ai lati."],
            ["Frontal", "Respond to the central arrow and ignore the flanking ones."],
        ),
        TestId::VisualSearch => focus(
            lang,
            &[1, 3],
            [
                "Parieto-occipitale",
                "Trova il cerchio arancione tra i distrattori, o dì che non c’è.",
            ],
            [
                "Parieto-occipital",
                "Find the orange circle among the distractors, or say it is absent.",
            ],
        ),
        TestId::MentalRotation => focus(
            lang,
            PARIETAL,
            ["Parietale", "Stabilisci se due figure a blocchi sono la stessa, solo ruotata, o speculari."],
            ["Parietal", "Decide whether two block figures are the same, merely rotated, or mirror images."],
        ),
        TestId::Sart => focus(
            lang,
            FRONTO_PARIETAL,
            ["Fronto-parietale", "Premi a ogni cifra, tranne a una: trattieniti quando compare."],
            ["Fronto-parietal", "Press for every digit except one: withhold when it appears."],
        ),
        TestId::Pvt => focus(
            lang,
            FRONTO_PARIETAL,
            ["Fronto-parietale", "Rispondi appena compare lo stimolo, a intervalli imprevedibili."],
            ["Fronto-parietal", "Respond as soon as the stimulus appears, at unpredictable intervals."],
        ),
        TestId::TrailMaking => focus(
            lang,
            FRONTO_PARIETAL,
            ["Fronto-parietale", "Collega i cerchi in ordine, prima solo numeri, poi alternando numeri e lettere."],
            ["Fronto-parietal", "Connect the circles in order: numbers only first, then alternating numbers and letters."],
        ),
    }
}

/// Testo delle istruzioni con lo schema dei tasti.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Instruction {
    pub title: String,
    pub paragraphs: Vec<String>,
    /// Righe che descrivono la mappatura dei tasti (mostrate in evidenza).
    pub key_hints: Vec<String>,
}

fn instruction(title: &str, paragraphs: &[&str], key_hints: &[&str]) -> Instruction {
    Instruction {
        title: title.to_string(),
        paragraphs: paragraphs.iter().map(|s| s.to_string()).collect(),
        key_hints: key_hints.iter().map(|s| s.to_string()).collect(),
    }
}

/// Intero valido nell'intervallo `[lo, hi]`, altrimenti `fallback` (NaN incluso).
fn int_in_range(value: f64, lo: i32, hi: i32, fallback: i32) -> i32 {
    if value.fract() == 0.0 && value >= f64::from(lo) && value <= f64::from(hi) {
        value as i32
    } else {
        fallback
    }
}

/// Istruzioni dell'N-Back per il livello `n`: il testo segue il parametro, non è fisso a 2.
pub fn nback_instruction(n: f64, lang: Lang) -> Instruction {
    let level = int_in_range(n, 1, 3, 2);
    let (it_pos, en_pos) = [
        ("", ""),
        ("UNA posizione", "ONE position"),
        ("DUE posizioni", "TWO positions"),
        ("TRE posizioni", "THREE positions"),
    ][level as usize];
    let plural = level != 1;
    let steps = lang.pick(
        if plural {
            format!("{level} passi fa")
        } else {
            "1 passo fa".to_string()
        },
        format!("{level} {} back", if plural { "steps" } else { "step" }),
    );
    let (paragraphs, hint): ([String; 3], String) = match lang {
        Lang::It => (
            [
                "Vedrai una sequenza continua di lettere, una alla volta.".into(),
                format!("Premi la BARRA SPAZIATRICE quando la lettera attuale è identica a quella comparsa {it_pos} prima."),
                "Non premere nulla in tutti gli altri casi. Il test è lungo: mantieni la concentrazione.".into(),
            ],
            format!("BARRA SPAZIATRICE = la lettera è uguale a {steps}"),
        ),
        Lang::En => (
            [
                "You will see a continuous sequence of letters, one at a time.".into(),
                format!("Press the SPACE BAR when the current letter is the same as the one shown {en_pos} back."),
                "Do not press anything otherwise. The test is long: stay focused.".into(),
            ],
            format!("SPACE BAR = the letter matches the one {steps}"),
        ),
    };
    Instruction {
        title: format!("N-Back ({level}-back)"),
        paragraphs: paragraphs.into(),
        key_hints: vec![hint],
    }
}

/// Istruzioni del SART per la cifra bersaglio `digit`: il testo segue il parametro, non è fisso a 3.
pub fn sart_instruction(digit: f64, lang: Lang) -> Instruction {
    let target = int_in_range(digit, 1, 9, 3);
    match lang {
        Lang::It => Instruction {
            title: "SART — Attenzione sostenuta alla risposta".into(),
            paragraphs: vec![
                "Sullo schermo compariranno cifre da 1 a 9, una alla volta, ciascuna seguita da un cerchio barrato.".into(),
                format!("Premi la BARRA SPAZIATRICE a ogni cifra TRANNE al {target}: quando compare il {target}, non premere nulla."),
                "Rispondi in fretta ma con attenzione: gli errori sul bersaglio sono la misura principale. Il test dura circa 4–5 minuti.".into(),
            ],
            key_hints: vec![format!("BARRA SPAZIATRICE = qualsiasi cifra tranne il {target}"), format!("Nessun tasto = {target}")],
        },
        Lang::En => Instruction {
            title: "SART — Sustained Attention to Response".into(),
            paragraphs: vec![
                "Digits from 1 to 9 will appear on the screen one at a time, each followed by a crossed circle.".into(),
                format!("Press the SPACE BAR for every digit EXCEPT {target}: when the {target} appears, do not press anything."),
                "Respond quickly but carefully: errors on the target digit are the main measure. The test lasts about 4–5 minutes.".into(),
            ],
            key_hints: vec![format!("SPACE BAR = any digit except {target}"), format!("No key = {target}")],
        },
    }
}

/// Righe dei tasti dello Stroop: tasti e parole della lingua (i dati registrati restano canonici).
fn stroop_hints(lang: Lang) -> Vec<String> {
    STROOP_COLORS
        .iter()
        .map(|c| format!("{} = {}", stroop_key_label(*c, lang), stroop_word(*c, lang)))
        .collect()
}

/// Istruzioni di un test, adattate ai parametri scelti (livello n dell'N-Back, cifra bersaglio del SART).
pub fn instructions_for(
    test_id: TestId,
    params: Option<&Map<String, Value>>,
    lang: Lang,
) -> Instruction {
    let number = |key: &str| {
        params
            .and_then(|p| p.get(key))
            .and_then(Value::as_f64)
            .unwrap_or(f64::NAN)
    };
    match test_id {
        TestId::Nback => nback_instruction(number("n"), lang),
        TestId::Sart => sart_instruction(number("targetDigit"), lang),
        _ => fixed_instruction(test_id, lang),
    }
}

/// Istruzioni dei test che non dipendono dai parametri.
fn fixed_instruction(test_id: TestId, lang: Lang) -> Instruction {
    match lang {
        Lang::It => fixed_instruction_it(test_id),
        Lang::En => fixed_instruction_en(test_id),
    }
}

fn fixed_instruction_it(test_id: TestId) -> Instruction {
    match test_id {
        TestId::Stroop1 => instruction(
            "Stroop 1 — Focus sulla Parola",
            &[
                "Apparirà una parola che indica un colore, scritta in un colore che può coincidere o no col suo significato.",
                "Devi rispondere in base alla PAROLA che leggi, ignorando il colore con cui è scritta.",
                "Premi il tasto corrispondente all’iniziale della parola, il più rapidamente e accuratamente possibile.",
            ],
            &stroop_hints(Lang::It).iter().map(String::as_str).collect::<Vec<_>>(),
        ),
        TestId::Stroop2 => instruction(
            "Stroop 2 — Focus sul Colore",
            &[
                "Apparirà una parola che indica un colore, scritta in un colore che può coincidere o no col suo significato.",
                "Devi rispondere in base al COLORE con cui è scritta la parola, ignorando ciò che la parola dice.",
                "Premi il tasto corrispondente all’iniziale del colore, il più rapidamente e accuratamente possibile.",
            ],
            &stroop_hints(Lang::It).iter().map(String::as_str).collect::<Vec<_>>(),
        ),
        TestId::Gonogo => instruction(
            "Go / No-Go",
            &[
                "Appariranno rapidamente dei cerchi colorati.",
                "Premi la BARRA SPAZIATRICE il più velocemente possibile quando vedi un cerchio VERDE (Go).",
                "NON premere nulla quando vedi un cerchio ROSSO (No-Go): devi trattenere la risposta.",
            ],
            &["BARRA SPAZIATRICE = cerchio verde", "Nessun tasto = cerchio rosso"],
        ),
        TestId::Corsi => instruction(
            "Corsi Block Task",
            &[
                "Vedrai una configurazione fissa di 9 blocchi. Alcuni blocchi si illumineranno in sequenza, uno dopo l’altro.",
                "Quando la sequenza termina, riproducila cliccando i blocchi nello STESSO ordine in cui si sono illuminati.",
                "Le sequenze si allungano progressivamente. Concentrati e memorizza l’ordine.",
            ],
            &["Usa il mouse per cliccare i blocchi"],
        ),
        TestId::Wcst => instruction(
            "Wisconsin Card Sorting Test",
            &[
                "In alto vedrai una carta. Devi abbinarla a una delle 4 carte in basso cliccandola.",
                "Puoi abbinare per colore, forma o numero dei simboli: NON ti verrà detto quale sia la regola giusta.",
                "Dopo ogni scelta vedrai solo “Corretto” o “Errato”. Usa il feedback per scoprire la regola. Attenzione: la regola può cambiare senza preavviso.",
            ],
            &["Usa il mouse per cliccare la carta"],
        ),
        TestId::Pvt => instruction(
            "PVT — Vigilanza Psicomotoria",
            &[
                "Fissa lo schermo. A intervalli imprevedibili, comparirà un contatore che parte da 0 e conta i millisecondi.",
                "Premi la BARRA SPAZIATRICE il più velocemente possibile NON APPENA il numero appare.",
                "Cerca di mantenere la concentrazione: il test dura circa 10 minuti. Il numero di lapse (risposte lente) è la misura principale.",
            ],
            &["BARRA SPAZIATRICE = ferma il contatore il più velocemente possibile"],
        ),
        TestId::Flanker => instruction(
            "Flanker — Frecce di Eriksen",
            &[
                "Al centro dello schermo comparirà una fila di cinque simboli.",
                "Rispondi alla direzione della freccia CENTRALE, ignorando i simboli ai lati.",
                "A volte i simboli ai lati indicano la direzione opposta: ignorali. Rispondi il più rapidamente e accuratamente possibile.",
            ],
            &["← = freccia centrale a sinistra", "→ = freccia centrale a destra"],
        ),
        TestId::MentalRotation => instruction(
            "Mental Rotation — Rotazione mentale",
            &[
                "Compariranno due figure fatte di cubetti, affiancate.",
                "A volte la figura di destra è la stessa di quella di sinistra, solo ruotata. Altre volte è la sua immagine speculare e non potrai mai sovrapporla.",
                "Immagina di ruotare una figura per capire se sono uguali o diverse; rispondi il più rapidamente possibile, senza sbagliare.",
            ],
            &["← = figure UGUALI (solo ruotate)", "→ = figure DIVERSE (speculari)"],
        ),
        TestId::VisualSearch => instruction(
            "Visual Search — Ricerca visiva",
            &[
                "Comparirà un campo con molte figure colorate. Il bersaglio è un CERCHIO ARANCIONE.",
                "A volte il bersaglio c’è, a volte no. Cercalo e rispondi il più rapidamente possibile, senza sbagliare.",
                "I distrattori cambiano: possono essere tutti diversi per colore, oppure assomigliare al bersaglio per forma o per colore.",
            ],
            &["← = cerchio arancione PRESENTE", "→ = cerchio arancione ASSENTE"],
        ),
        TestId::TrailMaking => instruction(
            "Trail Making A/B",
            &[
                "Sullo schermo ci sono dei cerchi sparsi. Nella parte A sono numerati: collegali in ordine, 1, 2, 3…",
                "Nella parte B ci sono numeri e lettere: collegali alternando, 1, A, 2, B, 3, C…",
                "Fai clic sui cerchi con il mouse o con il dito, il più velocemente possibile senza sbagliare. Se sbagli il tempo continua a scorrere.",
            ],
            &["Mouse o tocco = clic sul cerchio successivo"],
        ),
        TestId::Nback | TestId::Sart => instructions_for(test_id, None, Lang::It),
    }
}

fn fixed_instruction_en(test_id: TestId) -> Instruction {
    match test_id {
        TestId::Stroop1 => instruction(
            "Stroop 1 — Word Focus",
            &[
                "A word naming a color will appear, printed in a color that may or may not match its meaning.",
                "Respond to the WORD you read, ignoring the color it is printed in.",
                "Press the key matching the first letter of the word, as quickly and accurately as possible.",
            ],
            &stroop_hints(Lang::En).iter().map(String::as_str).collect::<Vec<_>>(),
        ),
        TestId::Stroop2 => instruction(
            "Stroop 2 — Color Focus",
            &[
                "A word naming a color will appear, printed in a color that may or may not match its meaning.",
                "Respond to the COLOR the word is printed in, ignoring what the word says.",
                "Press the key matching the first letter of the color, as quickly and accurately as possible.",
            ],
            &stroop_hints(Lang::En).iter().map(String::as_str).collect::<Vec<_>>(),
        ),
        TestId::Gonogo => instruction(
            "Go / No-Go",
            &[
                "Colored circles will appear in rapid succession.",
                "Press the SPACE BAR as quickly as possible when you see a GREEN circle (Go).",
                "Do NOT press anything when you see a RED circle (No-Go): you must withhold your response.",
            ],
            &["SPACE BAR = green circle", "No key = red circle"],
        ),
        TestId::Corsi => instruction(
            "Corsi Block Task",
            &[
                "You will see a fixed arrangement of 9 blocks. Some blocks will light up one after another.",
                "When the sequence ends, reproduce it by clicking the blocks in the SAME order in which they lit up.",
                "The sequences get progressively longer. Concentrate and remember the order.",
            ],
            &["Use the mouse to click the blocks"],
        ),
        TestId::Wcst => instruction(
            "Wisconsin Card Sorting Test",
            &[
                "You will see a card at the top. Match it to one of the 4 cards below by clicking on it.",
                "You can match by color, shape, or number of symbols: you will NOT be told which rule is correct.",
                "After each choice you will only see “Correct” or “Incorrect”. Use the feedback to discover the rule. Note: the rule may change without warning.",
            ],
            &["Use the mouse to click the card"],
        ),
        TestId::Pvt => instruction(
            "PVT — Psychomotor Vigilance",
            &[
                "Keep your eyes on the screen. At unpredictable intervals, a counter will appear that starts at 0 and counts the milliseconds.",
                "Press the SPACE BAR as quickly as possible AS SOON AS the number appears.",
                "Try to stay focused: the test lasts about 10 minutes. The number of lapses (slow responses) is the main measure.",
            ],
            &["SPACE BAR = stop the counter as quickly as possible"],
        ),
        TestId::Flanker => instruction(
            "Flanker — Eriksen Arrows",
            &[
                "A row of five symbols will appear at the center of the screen.",
                "Respond to the direction of the CENTER arrow, ignoring the symbols on either side.",
                "Sometimes the side symbols point in the opposite direction: ignore them. Respond as quickly and accurately as possible.",
            ],
            &["← = center arrow points left", "→ = center arrow points right"],
        ),
        TestId::MentalRotation => instruction(
            "Mental Rotation",
            &[
                "Two figures made of cubes will appear side by side.",
                "Sometimes the figure on the right is the same as the one on the left, only rotated. Other times it is its mirror image and can never be superimposed on it.",
                "Mentally rotate one figure to decide whether they are the same or different; respond as quickly as possible without making errors.",
            ],
            &["← = SAME figures (only rotated)", "→ = DIFFERENT figures (mirror images)"],
        ),
        TestId::VisualSearch => instruction(
            "Visual Search",
            &[
                "A field with many colored shapes will appear. The target is an ORANGE CIRCLE.",
                "Sometimes the target is present, sometimes it is not. Search for it and respond as quickly as possible without making errors.",
                "The distractors vary: they may all differ from the target in color, or resemble it in shape or in color.",
            ],
            &["← = orange circle PRESENT", "→ = orange circle ABSENT"],
        ),
        TestId::TrailMaking => instruction(
            "Trail Making A/B",
            &[
                "Circles are scattered on the screen. In Part A they are numbered: connect them in order, 1, 2, 3…",
                "In Part B there are numbers and letters: connect them alternating between the two, 1, A, 2, B, 3, C…",
                "Click the circles with the mouse or your finger as quickly as possible without making errors. If you make a mistake, the clock keeps running.",
            ],
            &["Mouse or touch = click the next circle"],
        ),
        TestId::Nback | TestId::Sart => instructions_for(test_id, None, Lang::En),
    }
}

/// Descrittore di un campo parametro (etichetta, unità, intervallo).
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct FieldDesc {
    pub key: &'static str,
    pub label: &'static str,
    pub unit: Option<&'static str>,
    pub min: f64,
    pub max: f64,
    pub step: f64,
}

/// Sezione di parametri di un test; `test_key` è la chiave di `AllParams` (es. `stroop1`, `visualSearch`).
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct SectionDesc {
    pub test_key: &'static str,
    pub title: &'static str,
    pub fields: &'static [FieldDesc],
}

impl FieldDesc {
    pub fn label(&self, lang: Lang) -> &'static str {
        param_text(self.label, lang)
    }

    pub fn unit(&self, lang: Lang) -> Option<&'static str> {
        self.unit.map(|u| param_text(u, lang))
    }
}

impl SectionDesc {
    pub fn title(&self, lang: Lang) -> &'static str {
        param_text(self.title, lang)
    }
}

/// Italiano → inglese per titoli, etichette e unità dei parametri (stessa tabella del web, `PARAM_TEXT_EN`).
const PARAM_TEXT_EN: &[(&str, &str)] = &[
    ("Stroop 1 — Focus Parola", "Stroop 1 — Word Focus"),
    ("Stroop 2 — Focus Colore", "Stroop 2 — Color Focus"),
    (
        "PVT — Vigilanza Psicomotoria",
        "PVT — Psychomotor Vigilance",
    ),
    ("Flanker — Frecce di Eriksen", "Flanker — Eriksen Arrows"),
    (
        "SART — Attenzione sostenuta alla risposta",
        "SART — Sustained Attention to Response",
    ),
    ("Visual Search — Ricerca visiva", "Visual Search"),
    ("Mental Rotation — Rotazione mentale", "Mental Rotation"),
    ("Numero di trial", "Number of trials"),
    ("Durata fissazione", "Fixation duration"),
    ("Timeout risposta", "Response timeout"),
    (
        "Intervallo tra stimoli (ISI)",
        "Inter-stimulus interval (ISI)",
    ),
    ("Trial di pratica", "Practice trials"),
    ("Proporzione Go", "Go proportion"),
    ("Durata stimolo (finestra)", "Stimulus duration (window)"),
    ("ISI minimo", "Minimum ISI"),
    ("ISI massimo", "Maximum ISI"),
    ("Lunghezza iniziale", "Starting length"),
    ("Lunghezza massima", "Maximum length"),
    ("Trial per livello", "Trials per level"),
    ("Durata per blocco", "Duration per block"),
    ("Tolleranza complessità", "Complexity tolerance"),
    ("Livello n", "Level n"),
    ("Durata lettera", "Letter duration"),
    ("Durata schermo vuoto", "Blank screen duration"),
    ("Proporzione target", "Target proportion"),
    (
        "Proporzione lure (tra i non-target)",
        "Lure proportion (among non-targets)",
    ),
    ("Dimensione mazzo", "Deck size"),
    (
        "Corrette per il cambio",
        "Correct responses before rule change",
    ),
    ("Categorie da completare", "Categories to complete"),
    ("Timeout stimolo", "Stimulus timeout"),
    ("Proporzione incongruenti", "Incongruent proportion"),
    ("Proporzione neutri", "Neutral proportion"),
    ("Finestra di risposta", "Response window"),
    ("Cifra da non rispondere", "Digit to withhold response to"),
    ("Durata della cifra", "Digit duration"),
    ("Durata della maschera", "Mask duration"),
    ("Tempo massimo", "Maximum time"),
    ("Cerchi per parte", "Circles per part"),
    ("Cerchi di pratica", "Practice circles"),
    ("trial", "trials"),
    ("blocchi", "blocks"),
    ("carte", "cards"),
    ("risposte", "responses"),
    ("cerchi", "circles"),
];

/// Testo di un parametro nella lingua scelta; un testo senza voce (es. `ms`) resta com'è.
fn param_text(it: &'static str, lang: Lang) -> &'static str {
    match lang {
        Lang::It => it,
        Lang::En => PARAM_TEXT_EN
            .iter()
            .find(|(k, _)| *k == it)
            .map_or(it, |(_, en)| en),
    }
}

const fn fd(
    key: &'static str,
    label: &'static str,
    unit: Option<&'static str>,
    min: f64,
    max: f64,
    step: f64,
) -> FieldDesc {
    FieldDesc {
        key,
        label,
        unit,
        min,
        max,
        step,
    }
}

const TRIAL: Option<&str> = Some("trial");
const MS: Option<&str> = Some("ms");

const TRAIL_MAKING_FIELDS: &[FieldDesc] = &[
    fd(
        "nTargets",
        "Cerchi per parte",
        Some("cerchi"),
        8.0,
        51.0,
        1.0,
    ),
    fd(
        "practiceTargets",
        "Cerchi di pratica",
        Some("cerchi"),
        0.0,
        15.0,
        1.0,
    ),
];

const STROOP_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 4.0, 400.0, 2.0),
    fd("fixationMs", "Durata fissazione", MS, 0.0, 2000.0, 50.0),
    fd("timeoutMs", "Timeout risposta", MS, 500.0, 8000.0, 100.0),
    fd(
        "isiMs",
        "Intervallo tra stimoli (ISI)",
        MS,
        0.0,
        3000.0,
        50.0,
    ),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const GONOGO_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 8.0, 400.0, 4.0),
    fd("goRatio", "Proporzione Go", None, 0.5, 0.9, 0.05),
    fd(
        "stimulusMs",
        "Durata stimolo (finestra)",
        MS,
        300.0,
        2000.0,
        50.0,
    ),
    fd("isiMinMs", "ISI minimo", MS, 200.0, 2000.0, 50.0),
    fd("isiMaxMs", "ISI massimo", MS, 300.0, 3000.0, 50.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const CORSI_FIELDS: &[FieldDesc] = &[
    fd(
        "startLength",
        "Lunghezza iniziale",
        Some("blocchi"),
        2.0,
        6.0,
        1.0,
    ),
    fd(
        "maxLength",
        "Lunghezza massima",
        Some("blocchi"),
        4.0,
        9.0,
        1.0,
    ),
    fd("trialsPerLevel", "Trial per livello", TRIAL, 1.0, 4.0, 1.0),
    fd(
        "presentMsPerBlock",
        "Durata per blocco",
        MS,
        400.0,
        2000.0,
        50.0,
    ),
    fd(
        "complexityTolerance",
        "Tolleranza complessità",
        None,
        2.0,
        30.0,
        1.0,
    ),
];

const NBACK_FIELDS: &[FieldDesc] = &[
    fd("n", "Livello n", None, 1.0, 3.0, 1.0),
    fd("letterMs", "Durata lettera", MS, 200.0, 1500.0, 50.0),
    fd("blankMs", "Durata schermo vuoto", MS, 500.0, 3000.0, 50.0),
    fd("nTrials", "Numero di trial", TRIAL, 20.0, 600.0, 10.0),
    fd("targetRate", "Proporzione target", None, 0.1, 0.5, 0.05),
    fd(
        "lureRate",
        "Proporzione lure (tra i non-target)",
        None,
        0.0,
        0.4,
        0.05,
    ),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 60.0, 5.0),
];

const WCST_FIELDS: &[FieldDesc] = &[
    fd(
        "deckSize",
        "Dimensione mazzo",
        Some("carte"),
        32.0,
        256.0,
        32.0,
    ),
    fd(
        "runToShift",
        "Corrette per il cambio",
        Some("risposte"),
        4.0,
        20.0,
        1.0,
    ),
    fd(
        "maxCategories",
        "Categorie da completare",
        None,
        1.0,
        12.0,
        1.0,
    ),
];

const PVT_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 10.0, 400.0, 10.0),
    fd(
        "stimulusMaxMs",
        "Timeout stimolo",
        MS,
        1000.0,
        30000.0,
        500.0,
    ),
    fd("isiMinMs", "ISI minimo", MS, 500.0, 20000.0, 500.0),
    fd("isiMaxMs", "ISI massimo", MS, 1000.0, 30000.0, 500.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const FLANKER_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 12.0, 400.0, 4.0),
    fd(
        "incongruentRatio",
        "Proporzione incongruenti",
        None,
        0.2,
        0.6,
        0.05,
    ),
    fd("neutralRatio", "Proporzione neutri", None, 0.0, 0.4, 0.05),
    fd("fixationMs", "Durata fissazione", MS, 200.0, 2000.0, 100.0),
    fd(
        "responseWindowMs",
        "Finestra di risposta",
        MS,
        500.0,
        3000.0,
        100.0,
    ),
    fd("isiMinMs", "ISI minimo", MS, 300.0, 3000.0, 100.0),
    fd("isiMaxMs", "ISI massimo", MS, 400.0, 4000.0, 100.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const SART_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 18.0, 450.0, 9.0),
    fd(
        "targetDigit",
        "Cifra da non rispondere",
        None,
        1.0,
        9.0,
        1.0,
    ),
    fd("digitMs", "Durata della cifra", MS, 100.0, 1000.0, 50.0),
    fd("maskMs", "Durata della maschera", MS, 300.0, 2000.0, 100.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const VISUAL_SEARCH_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 12.0, 480.0, 12.0),
    fd("fixationMs", "Durata fissazione", MS, 200.0, 2000.0, 100.0),
    fd(
        "responseWindowMs",
        "Tempo massimo",
        MS,
        1000.0,
        10000.0,
        500.0,
    ),
    fd("isiMinMs", "ISI minimo", MS, 300.0, 3000.0, 100.0),
    fd("isiMaxMs", "ISI massimo", MS, 400.0, 4000.0, 100.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const MENTAL_ROTATION_FIELDS: &[FieldDesc] = &[
    fd("nTrials", "Numero di trial", TRIAL, 14.0, 420.0, 14.0),
    fd("fixationMs", "Durata fissazione", MS, 200.0, 2000.0, 100.0),
    fd(
        "responseWindowMs",
        "Tempo massimo",
        MS,
        2000.0,
        20000.0,
        1000.0,
    ),
    fd("isiMinMs", "ISI minimo", MS, 300.0, 3000.0, 100.0),
    fd("isiMaxMs", "ISI massimo", MS, 400.0, 4000.0, 100.0),
    fd("practiceTrials", "Trial di pratica", TRIAL, 0.0, 40.0, 1.0),
];

const fn section(
    test_key: &'static str,
    title: &'static str,
    fields: &'static [FieldDesc],
) -> SectionDesc {
    SectionDesc {
        test_key,
        title,
        fields,
    }
}

pub const PARAM_SECTIONS: &[SectionDesc] = &[
    section("stroop1", "Stroop 1 — Focus Parola", STROOP_FIELDS),
    section("stroop2", "Stroop 2 — Focus Colore", STROOP_FIELDS),
    section("gonogo", "Go / No-Go", GONOGO_FIELDS),
    section("corsi", "Corsi Block Task", CORSI_FIELDS),
    section("nback", "N-Back (2-back)", NBACK_FIELDS),
    section("wcst", "Wisconsin Card Sorting Test", WCST_FIELDS),
    section("pvt", "PVT — Vigilanza Psicomotoria", PVT_FIELDS),
    section("flanker", "Flanker — Frecce di Eriksen", FLANKER_FIELDS),
    section(
        "sart",
        "SART — Attenzione sostenuta alla risposta",
        SART_FIELDS,
    ),
    section(
        "visualSearch",
        "Visual Search — Ricerca visiva",
        VISUAL_SEARCH_FIELDS,
    ),
    section(
        "mentalRotation",
        "Mental Rotation — Rotazione mentale",
        MENTAL_ROTATION_FIELDS,
    ),
    section("trailMaking", "Trail Making A/B", TRAIL_MAKING_FIELDS),
];

/// Sezione dei parametri per un dato test (chiave di `AllParams`).
pub fn param_section_for(test_key: &str) -> Option<&'static SectionDesc> {
    PARAM_SECTIONS.iter().find(|s| s.test_key == test_key)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn params(v: Value) -> Map<String, Value> {
        v.as_object().cloned().unwrap()
    }

    const IT: Lang = Lang::It;
    const EN: Lang = Lang::En;

    #[test]
    fn should_follow_nback_level() {
        assert!(nback_instruction(1.0, IT).key_hints[0].contains("1 passo fa"));
        assert!(nback_instruction(1.0, IT).paragraphs[1].contains("UNA posizione"));
        assert!(nback_instruction(3.0, IT).key_hints[0].contains("3 passi fa"));
        assert_eq!(nback_instruction(3.0, IT).title, "N-Back (3-back)");
        let one = nback_instruction(1.0, EN);
        assert!(one.paragraphs[1].contains("ONE position back"));
        assert_eq!(
            one.key_hints[0],
            "SPACE BAR = the letter matches the one 1 step back"
        );
        let three = nback_instruction(3.0, EN);
        assert!(three.paragraphs[1].contains("THREE positions back"));
        assert!(three.key_hints[0].ends_with("3 steps back"));
    }

    #[test]
    fn should_fall_back_to_two_back_on_invalid_level() {
        for lang in Lang::ALL {
            assert_eq!(nback_instruction(f64::NAN, lang).title, "N-Back (2-back)");
            assert_eq!(nback_instruction(7.0, lang).title, "N-Back (2-back)");
            assert_eq!(nback_instruction(1.5, lang).title, "N-Back (2-back)");
        }
    }

    #[test]
    fn should_follow_sart_target_digit() {
        assert!(sart_instruction(7.0, IT).paragraphs[1].contains("TRANNE al 7"));
        assert_eq!(sart_instruction(7.0, IT).key_hints[1], "Nessun tasto = 7");
        assert!(sart_instruction(7.0, EN).paragraphs[1].contains("EXCEPT 7"));
        assert_eq!(sart_instruction(7.0, EN).key_hints[1], "No key = 7");
    }

    #[test]
    fn should_fall_back_to_three_on_invalid_sart_digit() {
        assert_eq!(
            sart_instruction(f64::NAN, IT).key_hints[1],
            "Nessun tasto = 3"
        );
        assert_eq!(sart_instruction(12.0, EN).key_hints[1], "No key = 3");
    }

    #[test]
    fn should_adapt_instructions_to_params_only_for_nback_and_sart() {
        let p = params(json!({ "n": 3, "targetDigit": 5 }));
        for lang in Lang::ALL {
            assert_eq!(
                instructions_for(TestId::Nback, Some(&p), lang).title,
                "N-Back (3-back)"
            );
            assert_eq!(
                instructions_for(TestId::Nback, None, lang).title,
                "N-Back (2-back)"
            );
            assert_eq!(
                instructions_for(TestId::Flanker, Some(&p), lang),
                instructions_for(TestId::Flanker, None, lang)
            );
        }
        assert_eq!(
            instructions_for(TestId::Sart, Some(&p), IT).key_hints[1],
            "Nessun tasto = 5"
        );
        assert_eq!(
            instructions_for(TestId::Sart, Some(&p), EN).key_hints[1],
            "No key = 5"
        );
    }

    #[test]
    fn should_show_language_specific_stroop_keys() {
        let hints = |lang| instructions_for(TestId::Stroop1, None, lang).key_hints;
        assert_eq!(
            hints(IT),
            ["R = ROSSO", "V = VERDE", "B = BLU", "G = GIALLO"]
        );
        assert_eq!(
            hints(EN),
            ["R = RED", "G = GREEN", "B = BLUE", "Y = YELLOW"]
        );
    }

    #[test]
    fn should_have_titles_paragraphs_and_hints_for_every_catalog_test() {
        for m in TEST_CATALOG {
            for lang in Lang::ALL {
                let i = instructions_for(m.id, None, lang);
                assert!(
                    !i.title.is_empty() && i.paragraphs.len() == 3 && !i.key_hints.is_empty(),
                    "{} {lang:?}",
                    m.id
                );
            }
        }
    }

    #[test]
    fn should_have_english_text_for_every_test_id() {
        for id in TestId::ALL {
            let m = meta_for(id).unwrap();
            let f = focus_for(id, EN);
            let i = instructions_for(id, None, EN);
            for text in [
                m.title(EN),
                m.domain(EN),
                f.region_label,
                f.task,
                &i.title,
                &i.paragraphs[0],
            ] {
                assert!(!text.is_empty(), "{id}");
            }
            assert_ne!(i, instructions_for(id, None, IT), "{id}");
            assert_ne!(f.task, focus_for(id, IT).task, "{id}");
        }
    }

    #[test]
    fn should_list_twelve_unique_catalog_tests_with_ts_titles() {
        assert_eq!(TEST_CATALOG.len(), 12);
        for (i, m) in TEST_CATALOG.iter().enumerate() {
            assert!(TEST_CATALOG[..i].iter().all(|o| o.id != m.id));
        }
        let sart = meta_for(TestId::Sart).unwrap();
        assert_eq!(sart.domain(IT), "Controllo attentivo");
        assert_eq!(sart.title(EN), "SART — Sustained Attention to Response");
        assert_eq!(
            meta_for(TestId::Stroop1).unwrap().title(IT),
            "Stroop 1 — Focus Parola"
        );
        let trail = meta_for(TestId::TrailMaking).unwrap();
        assert_eq!(trail.domain(IT), "Flessibilità e velocità visuo-motoria");
        assert_eq!(trail.domain(EN), "Flexibility and visuomotor speed");
    }

    #[test]
    fn should_return_focus_with_regions_and_task() {
        assert_eq!(focus_for(TestId::VisualSearch, IT).regions, &[1, 3]);
        assert_eq!(
            focus_for(TestId::VisualSearch, IT).region_label,
            "Parieto-occipitale"
        );
        assert_eq!(
            focus_for(TestId::VisualSearch, EN).region_label,
            "Parieto-occipital"
        );
        assert_eq!(focus_for(TestId::Nback, EN).regions, &[0, 1]);
        assert_eq!(
            focus_for(TestId::Gonogo, EN).task,
            "Respond to Go stimuli, withhold on No-Go."
        );
        for m in TEST_CATALOG {
            assert!(!focus_for(m.id, IT).task.is_empty(), "{}", m.id);
        }
    }

    #[test]
    fn should_translate_param_text_and_keep_keys() {
        let s = param_section_for("trailMaking").unwrap();
        assert_eq!(s.title(EN), "Trail Making A/B");
        assert_eq!(s.fields[0].label(IT), "Cerchi per parte");
        assert_eq!(s.fields[0].label(EN), "Circles per part");
        assert_eq!(s.fields[0].unit(EN), Some("circles"));
        let stroop = param_section_for("stroop1").unwrap();
        assert_eq!(stroop.title(EN), "Stroop 1 — Word Focus");
        assert_eq!(stroop.fields[1].unit(EN), Some("ms"));
    }

    #[test]
    fn should_translate_every_param_label_and_unit() {
        for s in PARAM_SECTIONS {
            for f in s.fields {
                assert_ne!(f.label(EN), f.label, "{}.{}", s.test_key, f.key);
                if let Some(u) = f.unit.filter(|u| *u != "ms") {
                    assert_ne!(f.unit(EN), Some(u), "{}.{}", s.test_key, f.key);
                }
            }
        }
    }

    #[test]
    fn should_describe_params_with_valid_ranges_for_every_test() {
        assert_eq!(PARAM_SECTIONS.len(), 12);
        for s in PARAM_SECTIONS {
            assert!(!s.fields.is_empty());
            for f in s.fields {
                assert!(f.min < f.max && f.step > 0.0, "{}.{}", s.test_key, f.key);
            }
        }
        let sart = param_section_for("sart").unwrap();
        let digit = sart.fields.iter().find(|f| f.key == "targetDigit").unwrap();
        assert_eq!((digit.min, digit.max, digit.unit), (1.0, 9.0, None));
        assert!(param_section_for("nope").is_none());
    }
}

#[cfg(test)]
mod defaults_tests {
    use super::*;
    use sintropia_engines::defaults::all_params;

    #[test]
    fn should_have_defaults_inside_every_param_section_range() {
        let json = serde_json::to_value(all_params()).unwrap();
        for section in PARAM_SECTIONS {
            let params = &json[section.test_key];
            for f in section.fields {
                let v = params[f.key]
                    .as_f64()
                    .unwrap_or_else(|| panic!("{}.{} assente", section.test_key, f.key));
                assert!(
                    v >= f.min && v <= f.max,
                    "{}.{} = {v} fuori da [{}, {}]",
                    section.test_key,
                    f.key,
                    f.min,
                    f.max
                );
            }
        }
    }
}
