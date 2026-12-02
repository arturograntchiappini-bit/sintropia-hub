//! Paper markdown di `docs/scientific/*.md` (italiano) e `docs/scientific/en/*.md` (inglese), incorporati a compile time.
use sintropia_content::i18n::Lang;
use sintropia_core::TestId;

pub struct Paper {
    pub file: &'static str,
    pub test: Option<TestId>,
    pub source_it: &'static str,
    pub source_en: &'static str,
}

macro_rules! paper {
    ($file:literal, $test:expr) => {
        Paper {
            file: $file,
            test: $test,
            source_it: include_str!(concat!("../../../../docs/scientific/", $file)),
            source_en: include_str!(concat!("../../../../docs/scientific/en/", $file)),
        }
    };
}

pub const PAPERS: [Paper; 13] = [
    paper!("stroop.md", Some(TestId::Stroop1)),
    paper!("gonogo.md", Some(TestId::Gonogo)),
    paper!("corsi.md", Some(TestId::Corsi)),
    paper!("nback.md", Some(TestId::Nback)),
    paper!("wcst.md", Some(TestId::Wcst)),
    paper!("pvt.md", Some(TestId::Pvt)),
    paper!("flanker.md", Some(TestId::Flanker)),
    paper!("sart.md", Some(TestId::Sart)),
    paper!("visual-search.md", Some(TestId::VisualSearch)),
    paper!("mental-rotation.md", Some(TestId::MentalRotation)),
    paper!("trail-making.md", Some(TestId::TrailMaking)),
    paper!("validazione-rt.md", None),
    paper!("bibliography.md", None),
];

impl Paper {
    /// Testo markdown nella lingua data.
    pub fn source(&self, lang: Lang) -> &'static str {
        lang.pick(self.source_it, self.source_en)
    }

    /// Titolo = primo `# ` del documento (ripiega sul nome file).
    pub fn title(&self, lang: Lang) -> &str {
        self.source(lang)
            .lines()
            .find_map(|l| l.strip_prefix("# "))
            .map(str::trim)
            .unwrap_or(self.file)
    }
}

impl Paper {
    /// Titolo senza il suffisso comune « — Riferimenti scientifici» / « — Scientific references», per l'indice.
    pub fn short_title(&self, lang: Lang) -> &str {
        let title = self.title(lang);
        title
            .strip_suffix(lang.pick(" — Riferimenti scientifici", " — Scientific references"))
            .unwrap_or(title)
    }
}

/// Paper del test dato (Stroop 1 e 2 condividono lo stesso documento).
pub fn paper_for(test: TestId) -> Option<usize> {
    let key = if test == TestId::Stroop2 {
        TestId::Stroop1
    } else {
        test
    };
    PAPERS.iter().position(|p| p.test == Some(key))
}

/// Indici dei paper il cui titolo o testo contiene `query` (senza distinzione di maiuscole); tutti se vuota.
pub fn matching(query: &str, lang: Lang) -> Vec<usize> {
    let needle = query.trim().to_lowercase();
    (0..PAPERS.len())
        .filter(|&i| {
            needle.is_empty()
                || PAPERS[i].title(lang).to_lowercase().contains(&needle)
                || PAPERS[i].source(lang).to_lowercase().contains(&needle)
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn should_drop_common_suffix_from_short_title() {
        assert_eq!(PAPERS[0].short_title(Lang::It), "Stroop Task");
        for lang in Lang::ALL {
            assert!(PAPERS.iter().all(|p| !p.short_title(lang).is_empty()));
            assert!(PAPERS[0].title(lang).len() > PAPERS[0].short_title(lang).len());
        }
    }

    #[test]
    fn should_filter_papers_by_title_or_body_and_return_all_when_empty() {
        for lang in Lang::ALL {
            assert_eq!(matching("  ", lang).len(), PAPERS.len());
            assert!(matching("zzzz-non-esiste-zzzz", lang).is_empty());
            assert!(matching("STROOP", lang).contains(&0));
        }
    }

    #[test]
    fn should_have_titles_and_map_stroop2_to_stroop_paper() {
        for lang in Lang::ALL {
            assert!(PAPERS
                .iter()
                .all(|p| !p.source(lang).is_empty() && p.title(lang) != p.file));
        }
        assert!(PAPERS.iter().any(|p| p.source_it != p.source_en));
        assert_eq!(paper_for(TestId::Stroop2), paper_for(TestId::Stroop1));
        assert!(paper_for(TestId::Sart).is_some());
    }
}
