import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasEnglishMetricLabel, metricLabel, metricUnit } from './metricLabels';
import { PRE_ERROR_WINDOW } from '../engine/tests/sart';

const ENGINE_DIR = join(__dirname, '../engine/tests');

/** Etichette letterali dei motori: `label: '…'` o `label: "…"` nei file non di test. */
function literalEngineLabels(): string[] {
  return readdirSync(ENGINE_DIR)
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
    .flatMap((f) => [...readFileSync(join(ENGINE_DIR, f), 'utf8').matchAll(/label: (['"])(.+?)\1/g)].map((m) => m[2] as string));
}

/** Le etichette costruite con un template, espanse a mano: se un motore ne aggiunge un'altra, il conteggio sotto fallisce. */
const TEMPLATE_LABELS = [
  ...[1, 2, 3, 4].map((q) => `d' quartile ${q}`),
  `RT medio nei ${PRE_ERROR_WINDOW} Go prima di una commissione`,
  ...['caratteristica', 'congiunzione'].flatMap((name) => [
    `RT medio ${name}`,
    `Accuratezza ${name}`,
    `Pendenza ${name} (bersaglio presente)`,
    `Pendenza ${name} (bersaglio assente)`,
  ]),
];

describe('etichette delle metriche in inglese', () => {
  it('should_translate_every_literal_label_emitted_by_the_engines', () => {
    const labels = literalEngineLabels();
    expect(labels.length).toBeGreaterThan(80);
    expect(labels.filter((l) => !hasEnglishMetricLabel(l))).toEqual([]);
  });

  it('should_translate_every_label_built_from_a_template', () => {
    expect(TEMPLATE_LABELS.filter((l) => !hasEnglishMetricLabel(l))).toEqual([]);
  });

  it('should_know_every_template_used_by_the_engines', () => {
    const templates = readdirSync(ENGINE_DIR)
      .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
      .flatMap((f) => readFileSync(join(ENGINE_DIR, f), 'utf8').match(/label: `/g) ?? []);
    expect(templates).toHaveLength(5);
  });

  it('should_leave_italian_untouched_and_translate_english', () => {
    expect(metricLabel('RT medio', 'it')).toBe('RT medio');
    expect(metricLabel('RT medio', 'en')).toBe('Mean RT');
    expect(metricUnit('punti %', 'en')).toBe('pp');
    expect(metricUnit('ms', 'en')).toBe('ms');
    expect(metricUnit(undefined, 'en')).toBeUndefined();
  });
});
