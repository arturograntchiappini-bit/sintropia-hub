/**
 * Lingua dell'interfaccia: scelta persistita, con la lingua del browser come primo default.
 * I dati grezzi non cambiano con la lingua: se ne registra solo il parametro `language` (vedi docs/superpowers/specs/2026-12-01-i18n-inglese-design.md).
 */
import type { TestResult } from '../engine/types';

export type Language = 'it' | 'en';

export const LANGUAGES: readonly Language[] = ['it', 'en'];

const STORAGE_KEY = 'sintropia-language-v1';

export function isLanguage(value: unknown): value is Language {
  return value === 'it' || value === 'en';
}

/** Italiano per i browser in italiano, inglese per tutti gli altri: chi non legge l'italiano capisce l'inglese più spesso. */
export function languageFromBrowser(preferred: readonly string[]): Language {
  const first = preferred[0]?.toLowerCase() ?? 'it';
  return first.startsWith('it') ? 'it' : 'en';
}

export function loadLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // localStorage non disponibile (es. modalità privata restrittiva): vale la lingua del browser.
  }
  return languageFromBrowser(typeof navigator === 'undefined' ? [] : navigator.languages ?? [navigator.language]);
}

export function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Senza storage la scelta vale per la visita corrente: non è un errore per l'utente.
  }
}

/**
 * Registra la lingua di presentazione tra i parametri del risultato: come gli altri parametri di
 * somministrazione rende la sessione riproducibile (lo Stroop, per esempio, mostra parole diverse).
 */
export function withPresentationLanguage(result: TestResult, language: Language): TestResult {
  return { ...result, params: { ...result.params, language } };
}
