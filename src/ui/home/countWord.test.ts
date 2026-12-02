import { describe, it, expect } from 'vitest';
import { countWord } from './countWord';

describe('countWord', () => {
  it('should_spell_small_counts_in_italian', () => {
    expect(countWord(7)).toBe('Sette');
    expect(countWord(10)).toBe('Dieci');
  });

  it('should_spell_small_counts_in_english', () => {
    expect(countWord(7, 'en')).toBe('Seven');
    expect(countWord(12, 'en')).toBe('Twelve');
  });

  it('should_keep_digits_beyond_twelve', () => {
    expect(countWord(15)).toBe('15');
    expect(countWord(15, 'en')).toBe('15');
  });
});
