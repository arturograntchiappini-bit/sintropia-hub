/**
 * Traduzione delle etichette delle metriche. I motori (TS e Rust) emettono etichette italiane che restano
 * identificatori stabili negli export; qui si traducono solo a video e nel report HTML.
 * La stessa tabella JSON è incorporata dall'app desktop (crates/content).
 */
// L'attributo serve a Node nativo, che esegue questo modulo per generare le fixture golden (desktop/tools/golden).
import table from './metric-labels.en.json' with { type: 'json' };
import type { Language } from './language';

const LABELS: Readonly<Record<string, string>> = table.labels;
const UNITS: Readonly<Record<string, string>> = table.units;

/** Etichetta nella lingua scelta; un'etichetta sconosciuta resta com'è (un test garantisce che non accada). */
export function metricLabel(label: string, language: Language): string {
  return language === 'en' ? (LABELS[label] ?? label) : label;
}

export function metricUnit(unit: string | undefined, language: Language): string | undefined {
  if (unit === undefined || language === 'it') return unit;
  return UNITS[unit] ?? unit;
}

export function hasEnglishMetricLabel(label: string): boolean {
  return Object.prototype.hasOwnProperty.call(LABELS, label);
}
