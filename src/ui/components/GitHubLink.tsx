import { useI18n, type Translations } from '../../i18n/I18nProvider';
import { REPOSITORY_URL } from './AuthorCard';

const TEXT: Translations<{ view: string; newTab: string }> = {
  it: { view: 'Vedi su GitHub', newTab: 'si apre in una nuova scheda' },
  en: { view: 'View on GitHub', newTab: 'opens in a new tab' },
};

/** Logo di GitHub (Octicons mark-github, licenza MIT). */
export function GitHubMark({ className = 'h-4 w-4' }: { className?: string }): JSX.Element {
  return (
    <svg viewBox="0 0 16 16" aria-hidden focusable="false" fill="currentColor" className={className}>
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

/** Pulsante "Vedi su GitHub" dell'header: logo, testo e lucina verde (progetto attivo). Sotto sm resta il solo logo. */
export function GitHubButton(): JSX.Element {
  const t = useI18n(TEXT);
  return (
    <a
      href={REPOSITORY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.view} (${t.newTab})`}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
    >
      <GitHubMark />
      <span className="hidden sm:inline">{t.view}</span>
      <span aria-hidden className="live-dot" />
    </a>
  );
}
