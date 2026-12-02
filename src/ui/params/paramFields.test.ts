import { describe, it, expect } from 'vitest';
import { PARAM_SECTIONS, PARAM_TEXT_EN, paramSections } from './paramFields';

describe('paramSections', () => {
  it('in inglese traduce ogni titolo, etichetta e unità senza toccare chiavi e range', () => {
    const en = paramSections('en');
    en.forEach((s, i) => {
      const it = PARAM_SECTIONS[i]!;
      expect(s.testKey).toBe(it.testKey);
      expect(PARAM_TEXT_EN[it.title] ?? it.title).toBe(s.title);
      s.fields.forEach((f, j) => {
        const g = it.fields[j]!;
        expect([f.key, f.min, f.max, f.step]).toEqual([g.key, g.min, g.max, g.step]);
        expect(PARAM_TEXT_EN[g.label]).toBeDefined();
        if (g.unit && g.unit !== 'ms') expect(PARAM_TEXT_EN[g.unit]).toBeDefined();
      });
    });
    expect(paramSections('it')[0]!.fields[0]!.label).toBe('Numero di trial');
    expect(en[0]!.fields[0]!.label).toBe('Number of trials');
  });
});
