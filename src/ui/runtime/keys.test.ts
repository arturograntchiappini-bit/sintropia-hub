import { describe, it, expect } from 'vitest';
import { canonicalResponseKey } from './keys';
import { STROOP_KEY_ALIASES } from '../../i18n/stroop';

describe('canonicalResponseKey', () => {
  const stroopKeys = ['r', 'v', 'b', 'g'];

  it('should_pass_through_a_response_key_when_no_aliases_are_given', () => {
    expect(canonicalResponseKey('v', stroopKeys)).toBe('v');
    expect(canonicalResponseKey('x', stroopKeys)).toBeNull();
  });

  it('should_map_english_stroop_keys_to_the_canonical_italian_codes', () => {
    const en = STROOP_KEY_ALIASES.en;
    expect(canonicalResponseKey('r', stroopKeys, en)).toBe('r');
    expect(canonicalResponseKey('g', stroopKeys, en)).toBe('v'); // GREEN → VERDE
    expect(canonicalResponseKey('b', stroopKeys, en)).toBe('b');
    expect(canonicalResponseKey('y', stroopKeys, en)).toBe('g'); // YELLOW → GIALLO
  });

  it('should_ignore_italian_only_keys_in_the_english_layout', () => {
    expect(canonicalResponseKey('v', stroopKeys, STROOP_KEY_ALIASES.en)).toBeNull();
  });

  it('should_keep_the_italian_layout_unchanged', () => {
    expect(STROOP_KEY_ALIASES.it).toBeUndefined();
  });
});
