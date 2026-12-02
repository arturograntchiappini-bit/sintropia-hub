//! Vista dello Stroop (varianti 1 e 2). Porta `src/ui/tests/StroopView.tsx`.
use std::collections::BTreeMap;

use eframe::egui::{Color32, FontFamily, FontId};
use serde_json::Value;
use sintropia_content::i18n::{stroop_key_label, stroop_word, Lang};
use sintropia_core::rng::mulberry32;
use sintropia_core::TestId;
use sintropia_engines::stroop::{
    correct_key_stroop, generate_stroop, score_stroop, stroop_stimulus_label, StroopColor,
    StroopParams, StroopStimulus, StroopVariant, STROOP_COLORS,
};

use super::rt::{evaluate_expected_key, RtPlan, RtTiming, RtTrial, RunContext, StimulusCtx};
use super::{bold_text, boxed_runner, params_object, parse_params, trial_spec};
use crate::runner::TestRunner;

const PRACTICE_FEEDBACK_MS: f64 = 800.0;
const WORD_SIZE_PX: f32 = 96.0;

fn ink(color: StroopColor) -> Color32 {
    match color {
        StroopColor::Rosso => Color32::from_rgb(0xD0, 0x02, 0x1B),
        StroopColor::Verde => Color32::from_rgb(0x2E, 0x7D, 0x32),
        StroopColor::Blu => Color32::from_rgb(0x15, 0x65, 0xC0),
        StroopColor::Giallo => Color32::from_rgb(0xF5, 0xA6, 0x23),
    }
}

fn to_trials(variant: StroopVariant, stimuli: Vec<StroopStimulus>) -> Vec<RtTrial<StroopStimulus>> {
    stimuli
        .into_iter()
        .map(|s| {
            let key = correct_key_stroop(&s, variant)
                .to_ascii_lowercase()
                .to_string();
            let condition = if s.congruent {
                "congruent"
            } else {
                "incongruent"
            };
            RtTrial {
                spec: trial_spec(condition, stroop_stimulus_label(&s), None, Some(&key)),
                stimulus: s,
            }
        })
        .collect()
}

/// Tasto fisico (nella lingua) → tasto canonico italiano; `None` in italiano, dove i tasti sono già canonici.
fn key_aliases(lang: Lang) -> Option<BTreeMap<String, String>> {
    (lang == Lang::En).then(|| {
        STROOP_COLORS
            .iter()
            .map(|&c| {
                let physical = stroop_key_label(c, lang).to_ascii_lowercase();
                (
                    physical.to_string(),
                    c.key().to_ascii_lowercase().to_string(),
                )
            })
            .collect()
    })
}

/// Legenda dei tasti nella lingua, per l'hint: «R/G/B/Y» in inglese, «R/V/B/G» in italiano.
fn key_legend(lang: Lang) -> String {
    let keys: Vec<String> = STROOP_COLORS
        .iter()
        .map(|&c| stroop_key_label(c, lang).to_string())
        .collect();
    keys.join("/")
}

fn draw(ctx: &StimulusCtx, stimulus: &StroopStimulus) {
    if !ctx.show {
        return;
    }
    let font = FontId::new(WORD_SIZE_PX * ctx.scale(), FontFamily::Proportional);
    bold_text(
        ctx.painter,
        ctx.center(),
        stroop_word(stimulus.word, ctx.lang),
        font,
        ink(stimulus.color),
    );
}

pub fn plan(
    variant: StroopVariant,
    params: &StroopParams,
    run: &RunContext,
) -> RtPlan<StroopStimulus> {
    let practice_params = StroopParams {
        n_trials: params.practice_trials,
        ..params.clone()
    };
    let practice = generate_stroop(&practice_params, &mut mulberry32(run.seed.wrapping_add(1)));
    let test = generate_stroop(params, &mut mulberry32(run.seed));
    let keys = key_legend(run.lang);
    let (test_id, hint) = match (variant, run.lang) {
        (StroopVariant::Stroop1, Lang::It) => {
            (TestId::Stroop1, format!("Rispondi alla PAROLA ({keys})"))
        }
        (StroopVariant::Stroop2, Lang::It) => {
            (TestId::Stroop2, format!("Rispondi al COLORE ({keys})"))
        }
        (StroopVariant::Stroop1, Lang::En) => {
            (TestId::Stroop1, format!("Respond to the WORD ({keys})"))
        }
        (StroopVariant::Stroop2, Lang::En) => (
            TestId::Stroop2,
            format!("Respond to the INK COLOR ({keys})"),
        ),
    };
    let mut used = params_object(params);
    used.insert("variant".into(), Value::String(test_id.as_str().into()));
    RtPlan {
        test_id,
        session_id: run.session_id.clone(),
        started_at: run.started_at.clone(),
        params: used,
        practice: to_trials(variant, practice),
        test: to_trials(variant, test),
        timing: RtTiming {
            fixation_ms: f64::from(params.fixation_ms),
            stimulus_visible_ms: f64::from(params.timeout_ms),
            response_window_ms: f64::from(params.timeout_ms),
            isi_ms: f64::from(params.isi_ms),
            end_on_response: true,
            practice_feedback_ms: PRACTICE_FEEDBACK_MS,
        },
        response_keys: ["r", "v", "b", "g"].map(String::from).to_vec(),
        key_aliases: key_aliases(run.lang),
        expects_response: |_| true,
        evaluate: evaluate_expected_key,
        status_hint: hint,
        score: Box::new(score_stroop),
        draw,
    }
}

pub fn runner(
    test: TestId,
    params: &BTreeMap<String, f64>,
    run: RunContext,
) -> Result<Box<dyn TestRunner>, String> {
    let variant = if test == TestId::Stroop2 {
        StroopVariant::Stroop2
    } else {
        StroopVariant::Stroop1
    };
    let parsed: StroopParams = parse_params(params)?;
    Ok(boxed_runner(plan(variant, &parsed, &run), &run))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::settings::Settings;
    use crate::views::rt::canonical_response_key;

    fn run() -> RunContext {
        run_in(Lang::It)
    }

    fn run_in(lang: Lang) -> RunContext {
        RunContext {
            session_id: "S".into(),
            started_at: "2026-01-01T00:00:00.000Z".into(),
            seed: 42,
            practice: true,
            feedback_during_test: false,
            lang,
        }
    }

    fn params() -> StroopParams {
        parse_params(&Settings::default().effective("stroop1")).expect("default validi")
    }

    #[test]
    fn should_use_word_key_for_stroop1_and_ink_key_for_stroop2() {
        let p1 = plan(StroopVariant::Stroop1, &params(), &run());
        let p2 = plan(StroopVariant::Stroop2, &params(), &run());
        let first = &p1.test[0];
        let expected1 = first.stimulus.word.key().to_ascii_lowercase().to_string();
        assert!((p1.evaluate)(&first.spec, Some(&expected1)));
        let second = &p2.test[0];
        let expected2 = second.stimulus.color.key().to_ascii_lowercase().to_string();
        assert!((p2.evaluate)(&second.spec, Some(&expected2)));
        assert!(!(p2.evaluate)(&second.spec, None));
    }

    #[test]
    fn should_generate_default_trial_counts_and_variant_param() {
        let p = plan(StroopVariant::Stroop2, &params(), &run());
        assert_eq!((p.practice.len(), p.test.len()), (8, 48));
        assert_eq!(p.params["variant"], "stroop2");
        assert_eq!(p.params["nTrials"], 48);
        assert_eq!(p.test_id, TestId::Stroop2);
    }

    #[test]
    fn should_reproduce_the_same_sequence_for_the_same_seed() {
        let a = plan(StroopVariant::Stroop1, &params(), &run());
        let b = plan(StroopVariant::Stroop1, &params(), &run());
        let labels = |p: &RtPlan<StroopStimulus>| {
            p.test
                .iter()
                .map(|t| t.spec.stimulus_label.clone())
                .collect::<Vec<_>>()
        };
        assert_eq!(labels(&a), labels(&b));
    }

    fn recorded(p: &RtPlan<StroopStimulus>, pressed: &str) -> Option<String> {
        canonical_response_key(pressed, &p.response_keys, p.key_aliases.as_ref())
    }

    #[test]
    fn should_record_canonical_keys_for_english_key_presses() {
        let p = plan(StroopVariant::Stroop1, &params(), &run_in(Lang::En));
        assert_eq!(recorded(&p, "y").as_deref(), Some("g"));
        assert_eq!(recorded(&p, "g").as_deref(), Some("v"));
        assert_eq!(recorded(&p, "r").as_deref(), Some("r"));
        assert_eq!(recorded(&p, "b").as_deref(), Some("b"));
        assert_eq!(recorded(&p, "v"), None);
        assert_eq!(p.status_hint, "Respond to the WORD (R/G/B/Y)");
    }

    #[test]
    fn should_leave_italian_keys_unchanged() {
        let p = plan(StroopVariant::Stroop2, &params(), &run());
        assert!(p.key_aliases.is_none());
        for key in ["r", "v", "b", "g"] {
            assert_eq!(recorded(&p, key).as_deref(), Some(key));
        }
        assert_eq!(recorded(&p, "y"), None);
        assert_eq!(p.status_hint, "Rispondi al COLORE (R/V/B/G)");
    }

    #[test]
    fn should_keep_expected_keys_and_labels_identical_across_languages() {
        let it = plan(StroopVariant::Stroop1, &params(), &run());
        let en = plan(StroopVariant::Stroop1, &params(), &run_in(Lang::En));
        for (a, b) in it.test.iter().zip(&en.test) {
            assert_eq!(a.spec.data, b.spec.data);
            assert_eq!(a.spec.stimulus_label, b.spec.stimulus_label);
        }
    }
}
