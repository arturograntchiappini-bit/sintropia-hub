//! Lingua dell'interfaccia (italiano / inglese). I dati grezzi non cambiano con la lingua:
//! etichette delle metriche, codici di stimolo e tasti registrati restano quelli canonici italiani
//! (vedi `docs/superpowers/specs/2026-12-01-i18n-inglese-design.md`).
use std::collections::HashMap;
use std::sync::OnceLock;

use serde::{Deserialize, Serialize};
use sintropia_core::export::ReportText;
use sintropia_core::TestResult;
use sintropia_engines::stroop::StroopColor;

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Lang {
    #[default]
    It,
    En,
}

impl Lang {
    pub const ALL: [Lang; 2] = [Lang::It, Lang::En];

    /// Il testo nella lingua scelta: entrambe le versioni sono obbligatorie a ogni chiamata.
    pub fn pick<T>(self, it: T, en: T) -> T {
        match self {
            Lang::It => it,
            Lang::En => en,
        }
    }

    /// Codice registrato nei parametri del risultato (`language`), come nel web.
    pub fn code(self) -> &'static str {
        self.pick("it", "en")
    }

    /// Nome della lingua nella lingua stessa, per il selettore.
    pub fn native_name(self) -> &'static str {
        self.pick("Italiano", "English")
    }

    /// Italiano per un sistema in italiano, inglese per tutti gli altri (come il web).
    pub fn from_locale(locale: Option<&str>) -> Lang {
        match locale {
            Some(tag) if !tag.to_ascii_lowercase().starts_with("it") => Lang::En,
            _ => Lang::It,
        }
    }
}

#[derive(Deserialize)]
struct MetricTable {
    labels: HashMap<String, String>,
    units: HashMap<String, String>,
}

/// La stessa tabella del web: una sola fonte per le due interfacce.
fn metric_table() -> &'static MetricTable {
    static TABLE: OnceLock<MetricTable> = OnceLock::new();
    TABLE.get_or_init(|| {
        serde_json::from_str(include_str!("../../../../src/i18n/metric-labels.en.json"))
            // INVARIANTE: il file è incorporato a compile time e verificato dal test qui sotto.
            .expect("metric-labels.en.json valido")
    })
}

/// Etichetta di una metrica nella lingua scelta; una sconosciuta resta com'è.
pub fn metric_label(label: &str, lang: Lang) -> &str {
    match lang {
        Lang::It => label,
        Lang::En => metric_table()
            .labels
            .get(label)
            .map_or(label, String::as_str),
    }
}

/// Unità di misura nella lingua scelta (`punti %` → `pp`, `ms/elemento` → `ms/item`).
pub fn metric_unit(unit: &str, lang: Lang) -> &str {
    match lang {
        Lang::It => unit,
        Lang::En => metric_table().units.get(unit).map_or(unit, String::as_str),
    }
}

/// Parola-colore dello Stroop mostrata al partecipante.
pub fn stroop_word(color: StroopColor, lang: Lang) -> &'static str {
    match lang {
        Lang::It => color.as_str(),
        Lang::En => match color {
            StroopColor::Rosso => "RED",
            StroopColor::Verde => "GREEN",
            StroopColor::Blu => "BLUE",
            StroopColor::Giallo => "YELLOW",
        },
    }
}

/// Tasto da premere per un colore, come lo vede il partecipante.
pub fn stroop_key_label(color: StroopColor, lang: Lang) -> char {
    match (lang, color) {
        (Lang::En, StroopColor::Verde) => 'G',
        (Lang::En, StroopColor::Giallo) => 'Y',
        _ => color.key(),
    }
}

/// Tasto fisico premuto → tasto canonico registrato nei dati (iniziale italiana, minuscola).
/// `None` se in quella lingua il tasto non è una risposta dello Stroop.
pub fn stroop_canonical_key(pressed: char, lang: Lang) -> Option<char> {
    let pressed = pressed.to_ascii_lowercase();
    sintropia_engines::stroop::STROOP_COLORS
        .iter()
        .find(|c| stroop_key_label(**c, lang).to_ascii_lowercase() == pressed)
        .map(|c| c.key().to_ascii_lowercase())
}

/// Registra la lingua di presentazione tra i parametri del risultato (`language`), come il web.
pub fn tag_language(result: &mut TestResult, lang: Lang) {
    result
        .params
        .insert("language".to_owned(), serde_json::Value::from(lang.code()));
}

fn english_test_trials(n: usize) -> String {
    format!("{n} test {}", if n == 1 { "trial" } else { "trials" })
}

fn english_metric_label(label: &str) -> String {
    metric_label(label, Lang::En).to_owned()
}

fn english_metric_unit(unit: &str) -> String {
    metric_unit(unit, Lang::En).to_owned()
}

/// Testi del report HTML nella lingua scelta (gli stessi del web, `toHtmlReport`).
pub fn report_text(lang: Lang) -> ReportText<'static> {
    match lang {
        Lang::It => ReportText::ITALIAN,
        Lang::En => ReportText {
            lang: "en",
            session: "Session code",
            started: "started on",
            exported: "exported on",
            test_trials: english_test_trials,
            metrics: "Metrics",
            params: "Parameters used",
            trials_note: "Individual trials, with their validation flags, are in the CSV or JSON file of the same session.",
            metric_label: english_metric_label,
            metric_unit: english_metric_unit,
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn should_write_the_html_report_in_english_without_touching_the_data() {
        use sintropia_core::export::{to_html_report, to_html_report_localized};
        let result: TestResult = serde_json::from_value(serde_json::json!({
            "testId": "corsi", "sessionId": "S-1", "startedAt": "2026-12-01T00:00:00Z",
            "params": { "language": "en" }, "trials": [],
            "summary": [{ "label": "RT medio", "value": 412.5, "unit": "ms" }, { "label": "Costo in accuratezza (con − inc)", "value": 2, "unit": "punti %" }]
        }))
        .unwrap();
        let en = to_html_report_localized(&result, "Corsi", "x", &report_text(Lang::En));
        assert!(en.contains("<html lang=\"en\">"));
        assert!(en.contains("Session code S-1"));
        assert!(en.contains("0 test trials"));
        assert!(en.contains("Mean RT</th><td>412.5 ms"));
        assert!(en.contains("2 pp"));
        let it = to_html_report_localized(&result, "Corsi", "x", &report_text(Lang::It));
        assert_eq!(it, to_html_report(&result, "Corsi", "x"));
    }

    #[test]
    fn should_record_the_presentation_language_in_the_params() {
        let mut result: TestResult = serde_json::from_value(serde_json::json!({
            "testId": "stroop1", "sessionId": "s", "startedAt": "2026-12-01T00:00:00Z",
            "params": { "nTrials": 48 }, "trials": [], "summary": []
        }))
        .unwrap();
        tag_language(&mut result, Lang::En);
        assert_eq!(result.params["language"], "en");
        assert_eq!(result.params["nTrials"], 48);
    }

    #[test]
    fn should_choose_italian_only_for_italian_locales() {
        assert_eq!(Lang::from_locale(Some("it-IT")), Lang::It);
        assert_eq!(Lang::from_locale(Some("en-US")), Lang::En);
        assert_eq!(Lang::from_locale(Some("de-DE")), Lang::En);
        assert_eq!(Lang::from_locale(None), Lang::It);
    }

    #[test]
    fn should_serialize_as_the_web_language_code() {
        assert_eq!(serde_json::to_string(&Lang::En).unwrap(), "\"en\"");
        assert_eq!(serde_json::from_str::<Lang>("\"it\"").unwrap(), Lang::It);
        assert_eq!(Lang::En.code(), "en");
    }

    #[test]
    fn should_translate_metric_labels_and_units_only_in_english() {
        assert_eq!(metric_label("RT medio", Lang::En), "Mean RT");
        assert_eq!(metric_label("RT medio", Lang::It), "RT medio");
        assert_eq!(metric_label("sconosciuta", Lang::En), "sconosciuta");
        assert_eq!(metric_unit("punti %", Lang::En), "pp");
        assert_eq!(metric_unit("ms", Lang::En), "ms");
    }

    #[test]
    fn should_map_english_stroop_keys_to_canonical_codes() {
        assert_eq!(stroop_canonical_key('g', Lang::En), Some('v'));
        assert_eq!(stroop_canonical_key('Y', Lang::En), Some('g'));
        assert_eq!(stroop_canonical_key('r', Lang::En), Some('r'));
        assert_eq!(stroop_canonical_key('v', Lang::En), None);
        assert_eq!(stroop_canonical_key('v', Lang::It), Some('v'));
        assert_eq!(stroop_canonical_key('y', Lang::It), None);
    }

    #[test]
    fn should_show_english_color_words() {
        assert_eq!(stroop_word(StroopColor::Giallo, Lang::En), "YELLOW");
        assert_eq!(stroop_word(StroopColor::Giallo, Lang::It), "GIALLO");
        assert_eq!(stroop_key_label(StroopColor::Giallo, Lang::En), 'Y');
    }
}
