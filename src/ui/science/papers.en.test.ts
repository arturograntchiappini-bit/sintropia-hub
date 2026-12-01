/**
 * Verifica meccanica delle traduzioni inglesi dei paper (docs/scientific/en/) contro gli originali italiani:
 * ciò che non si traduce (struttura, DOI e URL, codice, formule, numeri) deve restare identico.
 * La fedeltà del testo è verificata a parte da una revisione umana/indipendente.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const IT_DIR = join(__dirname, '../../../docs/scientific');
const EN_DIR = join(IT_DIR, 'en');

const markdownFiles = (dir: string): string[] => readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
const read = (dir: string, file: string): string => readFileSync(join(dir, file), 'utf8');

const CODE_FENCE = /^```[\s\S]*?^```/gm;
const MATH = /\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g;
const CODE_SPAN = /`[^`\n]+`/g;
const URL = /https?:\/\/[^\s)>\]]+/g;

const headingLevels = (md: string): number[] =>
  md.replace(CODE_FENCE, '').split('\n').flatMap((line) => {
    const match = /^(#{1,6})\s/.exec(line);
    return match ? [(match[1] as string).length] : [];
  });

const tableRows = (md: string): number => md.replace(CODE_FENCE, '').split('\n').filter((l) => /^\s*\|/.test(l)).length;

/** Testo senza codice, formule e URL: ciò che resta è prosa tradotta. */
const prose = (md: string): string => md.replace(CODE_FENCE, '').replace(MATH, '').replace(CODE_SPAN, '').replace(URL, '');

/** Numeri della prosa, con la virgola decimale italiana normalizzata al punto. */
const numbers = (md: string): Set<string> =>
  new Set((prose(md).match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(',', '.')));

const sorted = (values: readonly string[]): string[] => [...values].sort();

/** Frammenti in linea che sono prosa in forma di formula, non identificatori: tradotti di proposito. */
const TRANSLATED_SPANS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  'corsi.md': { '`startLength − 1 + 0.5 · trial superati`': '`startLength − 1 + 0.5 · trials passed`' },
  'validazione-rt.md': { '`corretti`': '`correct`' },
  'wcst.md': {
    '`ordine[categoria mod 3]`': '`order[category mod 3]`',
    '`Errori totali = Errori perseverativi + Errori non perseverativi`': '`Total errors = Perseverative errors + Non-perseverative errors`',
  },
};

/** Frammenti aggiunti solo nella versione inglese, oltre al rimando all'originale presente in ogni file. */
const ADDED_SPANS: Readonly<Record<string, readonly string[]>> = {};

describe('traduzioni inglesi dei paper', () => {
  it('ogni paper italiano ha la sua traduzione e viceversa', () => {
    expect(markdownFiles(EN_DIR)).toEqual(markdownFiles(IT_DIR));
  });

  describe.each(markdownFiles(IT_DIR))('%s', (file) => {
    const source = read(IT_DIR, file);
    const english = read(EN_DIR, file);

    it('ha gli stessi titoli, agli stessi livelli', () => {
      expect(headingLevels(english)).toEqual(headingLevels(source));
    });

    it('ha le stesse righe di tabella', () => {
      expect(tableRows(english)).toBe(tableRows(source));
    });

    it('ha gli stessi DOI e URL', () => {
      expect(sorted(english.match(URL) ?? [])).toEqual(sorted(source.match(URL) ?? []));
    });

    it('ha blocchi di codice e formule identici', () => {
      expect(english.match(CODE_FENCE) ?? []).toEqual(source.match(CODE_FENCE) ?? []);
      expect(english.match(MATH) ?? []).toEqual(source.match(MATH) ?? []);
    });

    it('ha gli stessi frammenti di codice in linea (salvo le pseudo-formule tradotte)', () => {
      const translatedSpans = TRANSLATED_SPANS[file] ?? {};
      const expected = (source.replace(CODE_FENCE, '').match(CODE_SPAN) ?? []).map((s) => translatedSpans[s] ?? s);
      const added = [`\`docs/scientific/${file}\``, ...(ADDED_SPANS[file] ?? [])];
      const actual = (english.replace(CODE_FENCE, '').match(CODE_SPAN) ?? []).filter((s, i, all) => !added.includes(s) || all.indexOf(s) !== i);
      expect(sorted(actual)).toEqual(sorted(expected));
    });

    it("conserva ogni numero dell'originale", () => {
      const translated = numbers(english);
      expect([...numbers(source)].filter((n) => !translated.has(n))).toEqual([]);
    });

    it('non lascia virgole decimali italiane nella prosa', () => {
      const withoutIntervals = prose(english).replace(/[[(]\d+,\d+[\])]/g, '');
      expect(withoutIntervals.match(/\d,\d/g) ?? []).toEqual([]);
    });
  });
});
