/**
 * Contesto della lingua. Ogni area dell'interfaccia definisce i propri testi come `Translations<T>`
 * (stesso tipo per italiano e inglese: una chiave mancante è un errore di compilazione) e li legge con `useI18n`.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loadLanguage, saveLanguage, type Language } from './language';

export type Translations<T> = Readonly<Record<Language, T>>;

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

// Senza provider (test di singoli componenti) vale l'italiano, la lingua originale della piattaforma.
const LanguageContext = createContext<LanguageState>({ language: 'it', setLanguage: () => undefined });

export function I18nProvider({ children, initial }: { children: ReactNode; initial?: Language }): JSX.Element {
  const [language, setLanguageState] = useState<Language>(() => initial ?? loadLanguage());
  const setLanguage = useCallback((next: Language) => {
    saveLanguage(next);
    setLanguageState(next);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageState {
  return useContext(LanguageContext);
}

/** Testi dell'area nella lingua corrente. */
export function useI18n<T>(translations: Translations<T>): T {
  return translations[useContext(LanguageContext).language];
}
