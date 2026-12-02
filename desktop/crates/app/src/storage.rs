//! Scrittura degli export in `Documenti\Sintropia` e lettura di un risultato JSON.
use std::path::{Path, PathBuf};

use sintropia_content::i18n::Lang;
use sintropia_core::export::{self, ExportFormat};
use sintropia_core::TestResult;

/// Nome leggibile del formato per i pulsanti.
pub fn format_label(format: ExportFormat, lang: Lang) -> &'static str {
    match format {
        ExportFormat::CsvIt => lang.pick("CSV trial (IT, «;»)", "Trial CSV (IT, “;”)"),
        ExportFormat::CsvIntl => {
            lang.pick("CSV trial (internazionale)", "Trial CSV (international)")
        }
        ExportFormat::SummaryCsv => lang.pick("CSV riepilogo", "Summary CSV"),
        ExportFormat::EventsTsv => lang.pick("Eventi TSV (BIDS-like)", "Events TSV (BIDS-style)"),
        ExportFormat::Json => "JSON",
        ExportFormat::Html => lang.pick("Report HTML", "HTML report"),
    }
}

/// Descrizione breve di cosa contiene ogni formato.
pub fn format_description(format: ExportFormat, lang: Lang) -> &'static str {
    match format {
        ExportFormat::CsvIt => lang.pick(
            "Un trial per riga, separatore punto e virgola e virgola decimale: si apre direttamente in Excel italiano.",
            "One trial per row, semicolon separator and decimal comma: opens directly in Italian-locale Excel.",
        ),
        ExportFormat::CsvIntl => lang.pick(
            "Un trial per riga, separatore virgola e punto decimale: per R, Python e fogli in lingua inglese.",
            "One trial per row, comma separator and decimal point: for R, Python and English-locale spreadsheets.",
        ),
        ExportFormat::SummaryCsv => lang.pick(
            "Solo le metriche di sintesi della sessione, una riga per metrica.",
            "Only the session summary metrics, one row per metric.",
        ),
        ExportFormat::EventsTsv => lang.pick(
            "Eventi per trial in TSV, nello stile dei file events di BIDS.",
            "Per-trial events as TSV, in the style of BIDS events files.",
        ),
        ExportFormat::Json => lang.pick(
            "Risultato completo (parametri, trial, metriche): si può ricaricare in questa schermata.",
            "Full result (parameters, trials, metrics): can be reloaded on this screen.",
        ),
        ExportFormat::Html => lang.pick(
            "Report autonomo da leggere nel browser o da stampare.",
            "Standalone report to read in the browser or print.",
        ),
    }
}

/// `%USERPROFILE%\Documents\Sintropia` (ripiega sulla cartella corrente).
pub fn export_dir() -> PathBuf {
    std::env::var_os("USERPROFILE")
        .map(PathBuf::from)
        .unwrap_or_default()
        .join("Documents")
        .join("Sintropia")
}

/// Scrive il formato richiesto in `dir` e ritorna il percorso del file creato.
pub fn save_export(
    result: &TestResult,
    format: ExportFormat,
    dir: &Path,
    lang: Lang,
) -> Result<PathBuf, String> {
    std::fs::create_dir_all(dir).map_err(|e| {
        let d = dir.display();
        lang.pick(format!("cartella {d}: {e}"), format!("folder {d}: {e}"))
    })?;
    let exported_at = export::iso_now();
    // Il report HTML è per persone e segue la lingua; gli altri formati sono dati e non cambiano.
    let content = if format == ExportFormat::Html {
        let text = sintropia_content::i18n::report_text(lang);
        export::to_html_report_localized(result, export::APP_NAME, &exported_at, &text)
    } else {
        export::render_format(
            result,
            format,
            export::APP_NAME,
            &exported_at,
            "Sintropia Desktop",
        )
    };
    let path = dir.join(export::format_filename(result, format));
    crate::fsutil::write_atomic_in(&path, content.as_bytes(), lang)?;
    Ok(path)
}

/// Legge un risultato salvato in JSON (gli extra del formato di export sono ignorati).
pub fn load_result(path: &Path, lang: Lang) -> Result<TestResult, String> {
    let shown = path.display();
    if path.as_os_str().is_empty() {
        return Err(lang
            .pick(
                "Indica il percorso di un file JSON salvato da Sintropia.",
                "Enter the path of a JSON file saved by Sintropia.",
            )
            .into());
    }
    if !path.is_file() {
        return Err(lang.pick(
            format!("File non trovato: {shown}"),
            format!("File not found: {shown}"),
        ));
    }
    let text = crate::fsutil::read_text_capped_in(path, crate::fsutil::MAX_RESULT_BYTES, lang)
        .map_err(|e| {
            lang.pick(
                format!("Impossibile leggere {shown}: {e}"),
                format!("Cannot read {shown}: {e}"),
            )
        })?;
    serde_json::from_str(&text).map_err(|e| {
        lang.pick(
            format!("Il file non è un risultato Sintropia valido ({e})."),
            format!("The file is not a valid Sintropia result ({e})."),
        )
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use sintropia_core::{SummaryMetric, TestId};

    fn sample() -> TestResult {
        TestResult {
            test_id: TestId::Pvt,
            session_id: "S-1".into(),
            started_at: "2026-07-07T09:30:15.123Z".into(),
            params: serde_json::Map::new(),
            trials: vec![],
            summary: vec![SummaryMetric::new("RT medio", 250.0, Some("ms"))],
        }
    }

    #[test]
    fn should_write_every_format_and_reload_the_json() {
        let dir = std::env::temp_dir().join(format!("sintropia-export-{}", std::process::id()));
        let result = sample();
        for format in ExportFormat::ALL {
            let path = save_export(&result, format, &dir, Lang::It).unwrap();
            assert!(std::fs::metadata(&path).unwrap().len() > 0, "{format:?}");
        }
        let json = dir.join(export::format_filename(&result, ExportFormat::Json));
        assert_eq!(load_result(&json, Lang::It).unwrap(), result);
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn should_report_error_for_missing_file() {
        assert!(load_result(Path::new("Z:/non/esiste.json"), Lang::En).is_err());
    }
}
