//! Guida «?» (F1): elenco dei tasti dell'applicazione, in una finestra sopra la schermata corrente.
use eframe::egui::{self, Align2, RichText, Ui};
use sintropia_content::i18n::Lang;

use crate::theme::{self, space};

type Row = (&'static [&'static str], &'static str);
type Group = (&'static str, &'static [Row]);

/// Gruppi di scorciatoie: titolo e coppie (tasti, azione). I tasti sono disegnati come keycap.
const GROUPS_IT: &[Group] = &[
    (
        "Ovunque",
        &[
            (&["F1"], "apre e chiude questa guida"),
            (
                &["Esc"],
                "torna indietro, chiude la guida o mette in pausa il test",
            ),
        ],
    ),
    (
        "Catalogo dei test",
        &[
            (&["↑", "↓"], "seleziona un test"),
            (&["Invio"], "apre le istruzioni del test selezionato"),
        ],
    ),
    (
        "Istruzioni",
        &[
            (&["Invio"], "avvia il test (con la pratica)"),
            (&["Esc"], "torna al catalogo"),
        ],
    ),
    (
        "Durante un test",
        &[
            (&["Spazio"], "risposta di PVT, SART, Go / No-Go e N-Back"),
            (
                &["←", "→"],
                "risposta di Flanker, Visual Search e Mental Rotation",
            ),
            (&["clic"], "risposta di Corsi, WCST e Trail Making"),
            (
                &["R", "V", "B", "G"],
                "colori rosso, verde, blu e giallo nello Stroop",
            ),
            (&["Esc"], "pausa: riprendi, esporta i dati parziali o esci"),
        ],
    ),
];

const GROUPS_EN: &[Group] = &[
    (
        "Everywhere",
        &[
            (&["F1"], "opens and closes this guide"),
            (&["Esc"], "goes back, closes the guide or pauses the test"),
        ],
    ),
    (
        "Test catalog",
        &[
            (&["↑", "↓"], "selects a test"),
            (&["Enter"], "opens the instructions of the selected test"),
        ],
    ),
    (
        "Instructions",
        &[
            (&["Enter"], "starts the test (with practice)"),
            (&["Esc"], "goes back to the catalog"),
        ],
    ),
    (
        "During a test",
        &[
            (&["Space"], "response in PVT, SART, Go / No-Go and N-Back"),
            (
                &["←", "→"],
                "response in Flanker, Visual Search and Mental Rotation",
            ),
            (&["click"], "response in Corsi, WCST and Trail Making"),
            (
                &["R", "G", "B", "Y"],
                "red, green, blue and yellow in Stroop",
            ),
            (&["Esc"], "pause: resume, export partial data or quit"),
        ],
    ),
];

/// Disegna un keycap inline e restituisce il suo ingombro.
fn keycap(ui: &mut Ui, label: &str) {
    egui::Frame::new()
        .fill(theme::ELEVATED)
        .stroke(egui::Stroke::new(1.0, theme::LINE))
        .inner_margin(egui::Margin::symmetric(8, 3))
        .show(ui, |ui| {
            ui.label(RichText::new(label).monospace().size(theme::LABEL_SIZE));
        });
}

fn group_ui(ui: &mut Ui, title: &str, rows: &[Row]) {
    ui.add_space(space::S);
    ui.label(theme::eyebrow(title).color(theme::ACCENT_GLOW));
    for (keys, action) in rows {
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing.x = space::XS;
            ui.allocate_ui_with_layout(
                egui::vec2(KEYS_COLUMN, theme::CONTROL_HEIGHT - 8.0),
                egui::Layout::left_to_right(egui::Align::Center),
                |ui| {
                    ui.set_min_width(KEYS_COLUMN); // colonna fissa: le descrizioni restano allineate
                    for key in *keys {
                        keycap(ui, key);
                    }
                },
            );
            ui.label(RichText::new(*action).color(theme::INK));
        });
    }
}

const KEYS_COLUMN: f32 = 150.0;

/// Mostra la guida; `open` diventa falso se l'utente la chiude.
pub fn help_window(ctx: &egui::Context, open: &mut bool, lang: Lang) {
    egui::Window::new(lang.pick("Scorciatoie da tastiera", "Keyboard shortcuts"))
        .open(open)
        .collapsible(false)
        .resizable(false)
        .anchor(Align2::CENTER_CENTER, egui::vec2(0.0, 0.0))
        .frame(egui::Frame::window(&ctx.global_style()).inner_margin(egui::Margin::same(20)))
        .show(ctx, |ui| {
            // Nelle finestre basse la guida scorre invece di uscire dallo schermo.
            let max_height = ctx.content_rect().height() - 160.0;
            egui::ScrollArea::vertical()
                .max_height(max_height)
                .min_scrolled_height(max_height)
                .show(ui, |ui| {
                    for (title, rows) in lang.pick(GROUPS_IT, GROUPS_EN) {
                        group_ui(ui, title, rows);
                    }
                });
        });
}
