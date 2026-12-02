import { describe, it, expect } from 'vitest';
import { INSTRUCTIONS, instructionsFor, nBackInstruction, sartInstruction } from './instructions';

describe('nBackInstruction', () => {
  it('segue il livello n scelto', () => {
    expect(nBackInstruction(1).keyHints[0]).toContain('1 passo fa');
    expect(nBackInstruction(1).paragraphs[1]).toContain('UNA posizione');
    expect(nBackInstruction(3).keyHints[0]).toContain('3 passi fa');
    expect(nBackInstruction(3).title).toBe('N-Back (3-back)');
  });

  it('ripiega su 2 con un valore non valido', () => {
    expect(nBackInstruction(Number.NaN).title).toBe('N-Back (2-back)');
    expect(nBackInstruction(7).title).toBe('N-Back (2-back)');
  });
});

describe('sartInstruction', () => {
  it('segue la cifra bersaglio scelta', () => {
    expect(sartInstruction(7).paragraphs[1]).toContain('TRANNE al 7');
    expect(sartInstruction(7).keyHints[1]).toBe('Nessun tasto = 7');
  });

  it('ripiega su 3 con un valore non valido', () => {
    expect(sartInstruction(Number.NaN).keyHints[1]).toBe('Nessun tasto = 3');
    expect(sartInstruction(12).keyHints[1]).toBe('Nessun tasto = 3');
  });
});

describe('instructionsFor', () => {
  it('adatta l’N-Back ai parametri e lascia invariati gli altri test', () => {
    expect(instructionsFor('nback', { n: 3 }).title).toBe('N-Back (3-back)');
    expect(instructionsFor('nback').title).toBe('N-Back (2-back)');
    expect(instructionsFor('flanker', { n: 3 })).toBe(INSTRUCTIONS.flanker);
    expect(instructionsFor('sart', { targetDigit: 5 }).keyHints[1]).toBe('Nessun tasto = 5');
  });
});

describe('istruzioni in inglese', () => {
  it('lo Stroop usa parole e tasti inglesi', () => {
    expect(instructionsFor('stroop1', undefined, 'en').keyHints).toEqual(['R = RED', 'G = GREEN', 'B = BLUE', 'Y = YELLOW']);
    expect(instructionsFor('stroop1').keyHints).toEqual(['R = ROSSO', 'V = VERDE', 'B = BLU', 'G = GIALLO']);
  });

  it('N-Back e SART seguono i parametri', () => {
    expect(nBackInstruction(3, 'en').keyHints[0]).toContain('3 steps back');
    expect(nBackInstruction(1, 'en').paragraphs[1]).toContain('ONE position back');
    expect(instructionsFor('nback', { n: 3 }, 'en').title).toBe('N-Back (3-back)');
    expect(sartInstruction(7, 'en').paragraphs[1]).toContain('EXCEPT 7');
    expect(instructionsFor('sart', { targetDigit: 5 }, 'en').keyHints[1]).toBe('No key = 5');
  });

  it('ogni test ha un testo inglese diverso da quello italiano', () => {
    for (const id of Object.keys(INSTRUCTIONS) as (keyof typeof INSTRUCTIONS)[]) {
      expect(instructionsFor(id, undefined, 'en').paragraphs).not.toEqual(INSTRUCTIONS[id].paragraphs);
    }
  });
});
