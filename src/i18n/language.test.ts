import { describe, it, expect, beforeEach } from 'vitest';
import { languageFromBrowser, loadLanguage, saveLanguage, withPresentationLanguage } from './language';
import type { TestResult } from '../engine/types';

describe('lingua dell’interfaccia', () => {
  beforeEach(() => localStorage.clear());

  it('should_choose_italian_for_italian_browsers', () => {
    expect(languageFromBrowser(['it-IT', 'en'])).toBe('it');
  });

  it('should_choose_english_for_any_other_browser_language', () => {
    expect(languageFromBrowser(['de-DE'])).toBe('en');
    expect(languageFromBrowser(['en-GB', 'it'])).toBe('en');
  });

  it('should_fall_back_to_italian_when_the_browser_states_no_language', () => {
    expect(languageFromBrowser([])).toBe('it');
  });

  it('should_restore_the_saved_choice_over_the_browser_language', () => {
    saveLanguage('en');
    expect(loadLanguage()).toBe('en');
  });

  it('should_ignore_a_corrupted_saved_value', () => {
    localStorage.setItem('sintropia-language-v1', 'fr');
    expect(['it', 'en']).toContain(loadLanguage());
  });
});

describe('withPresentationLanguage', () => {
  const result: TestResult = { testId: 'stroop1', sessionId: 's', startedAt: '2026-12-01T00:00:00Z', params: { nTrials: 48 }, trials: [], summary: [] };

  it('should_record_the_language_among_the_params_without_touching_the_rest', () => {
    const tagged = withPresentationLanguage(result, 'en');
    expect(tagged.params).toEqual({ nTrials: 48, language: 'en' });
    expect(tagged.trials).toBe(result.trials);
    expect(result.params).toEqual({ nTrials: 48 });
  });
});
