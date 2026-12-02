/**
 * Lo Stroop nella lingua del partecipante: la parola mostrata e i tasti cambiano, i dati no.
 * Stimoli e risposte restano registrati con i codici canonici italiani (vedi docs/scientific/stroop.md, §4).
 */
import type { StroopColor } from '../engine/tests/stroop';
import type { Language } from './language';

export const STROOP_WORDS: Readonly<Record<Language, Readonly<Record<StroopColor, string>>>> = {
  it: { ROSSO: 'ROSSO', VERDE: 'VERDE', BLU: 'BLU', GIALLO: 'GIALLO' },
  en: { ROSSO: 'RED', VERDE: 'GREEN', BLU: 'BLUE', GIALLO: 'YELLOW' },
};

/** Tasto fisico → tasto canonico (iniziale italiana). L'italiano usa i tasti canonici così come sono. */
export const STROOP_KEY_ALIASES: Readonly<Record<Language, Readonly<Record<string, string>> | undefined>> = {
  it: undefined,
  en: { r: 'r', g: 'v', b: 'b', y: 'g' },
};

/** Tasto da premere per ciascun colore, come lo vede il partecipante. */
export const STROOP_KEY_LABELS: Readonly<Record<Language, Readonly<Record<StroopColor, string>>>> = {
  it: { ROSSO: 'R', VERDE: 'V', BLU: 'B', GIALLO: 'G' },
  en: { ROSSO: 'R', VERDE: 'G', BLU: 'B', GIALLO: 'Y' },
};
