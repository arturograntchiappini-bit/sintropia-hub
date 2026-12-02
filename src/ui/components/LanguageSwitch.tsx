import { useLanguage } from '../../i18n/I18nProvider';
import { LANGUAGES, type Language } from '../../i18n/language';

const NAMES: Readonly<Record<Language, string>> = { it: 'Italiano', en: 'English' };

/** Selettore della lingua dell'interfaccia (IT / EN): ogni lingua è indicata con il proprio nome. */
export function LanguageSwitch(): JSX.Element {
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label={language === 'it' ? 'Lingua' : 'Language'} className="inline-flex min-h-[44px] border border-line">
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={NAMES[code]}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`min-w-[44px] px-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
            language === code ? 'bg-accent-soft text-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
