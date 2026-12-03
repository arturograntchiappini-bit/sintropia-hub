//! `--screenshot file.ppm`: cattura la finestra quando il layout si è assestato, poi chiude l'app.
//! Serve alla verifica visiva su qualsiasi sistema (`tools/screenshot.ps1` funziona solo su Windows).
use std::path::PathBuf;

use eframe::egui::{self, ColorImage, ViewportCommand};

/// Frame da attendere prima dello scatto: font, misure del testo e altezze delle card si stabilizzano.
const SETTLE_FRAMES: u32 = 12;

pub struct Capture {
    path: PathBuf,
    frames: u32,
}

impl Capture {
    pub fn new(path: PathBuf) -> Self {
        Self { path, frames: 0 }
    }

    pub fn tick(&mut self, ctx: &egui::Context) {
        self.frames += 1;
        if self.frames < SETTLE_FRAMES {
            ctx.request_repaint();
            return;
        }
        if self.frames == SETTLE_FRAMES {
            let (path, ctx2) = (self.path.clone(), ctx.clone());
            ctx.request_screenshot(move |image| {
                if let Err(e) = std::fs::write(&path, to_ppm(&image)) {
                    eprintln!("screenshot non salvato in {}: {e}", path.display());
                }
                ctx2.send_viewport_cmd(ViewportCommand::Close);
            });
        }
    }
}

/// PPM binario (P6): nessuna dipendenza per codificare l'immagine.
fn to_ppm(image: &ColorImage) -> Vec<u8> {
    let [width, height] = image.size;
    let mut out = format!("P6\n{width} {height}\n255\n").into_bytes();
    out.extend(image.pixels.iter().flat_map(|p| [p.r(), p.g(), p.b()]));
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn should_write_a_binary_ppm_header_and_rgb_pixels() {
        let image = ColorImage::new([2, 1], vec![egui::Color32::RED, egui::Color32::BLUE]);
        assert_eq!(to_ppm(&image), b"P6\n2 1\n255\n\xff\0\0\0\0\xff".to_vec());
    }
}
