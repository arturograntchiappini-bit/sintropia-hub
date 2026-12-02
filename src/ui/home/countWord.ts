import type { Language } from '../../i18n/language';

const WORDS: Readonly<Record<Language, readonly string[]>> = {
  it: ['Zero', 'Uno', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci', 'Undici', 'Dodici'],
  en: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'],
};

/** Numero in lettere con l'iniziale maiuscola (per l'inizio di frase); oltre il dodici resta in cifre. */
export function countWord(count: number, language: Language = 'it'): string {
  return WORDS[language][count] ?? String(count);
}
