import { Brand } from '../components/Brand';
import { GitHubButton, GitHubMark } from '../components/GitHubLink';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { REPOSITORY_URL } from '../components/AuthorCard';
import { TEST_CATALOG } from '../router';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import { countWord } from './countWord';
import type { TestFocus } from './testFocus';

const TEXT: Translations<{
  tools: string;
  science: string;
  scienceShort: string;
  desktop: string;
  desktopShort: string;
  settings: string;
  kicker: string;
  titleTop: string;
  titleBottom: string;
  lead: (count: string) => string;
  privacy: string;
  startSession: string;
  chooseTest: string;
  repository: string;
  newTab: string;
  brainMap: string;
  region: string;
  test: string;
  noRegion: string;
  noTest: string;
  hint: string;
}> = {
  it: {
    tools: 'Strumenti',
    science: 'Fondamenti scientifici',
    scienceShort: 'Paper',
    desktop: 'App Windows',
    desktopShort: 'App',
    settings: 'Impostazioni',
    kicker: 'Fisica tecnica ambientale · open source',
    titleTop: 'Misura',
    titleBottom: 'la mente',
    lead: (count) => `${count} paradigmi classici di neuropsicologia sperimentale, eseguiti nel browser.`,
    privacy: 'Nessun account: i dati grezzi restano tuoi, in CSV e JSON.',
    startSession: 'Avvia una sessione',
    chooseTest: 'Scegli un test',
    repository: 'Codice su GitHub',
    newTab: 'si apre in una nuova scheda',
    brainMap: 'Mappa cerebrale interattiva',
    region: 'Area coinvolta',
    test: 'Test',
    noRegion: 'nessuna',
    noTest: 'nessuno',
    hint: 'Passa il cursore su un test del catalogo: si accende l’area del cervello che mette alla prova. Mappatura illustrativa.',
  },
  en: {
    tools: 'Tools',
    science: 'Scientific background',
    scienceShort: 'Papers',
    desktop: 'Windows app',
    desktopShort: 'App',
    settings: 'Settings',
    kicker: 'Environmental applied physics · open source',
    titleTop: 'Measure',
    titleBottom: 'the mind',
    lead: (count) => `${count} classic paradigms of experimental neuropsychology, run in the browser.`,
    privacy: 'No account: the raw data stay yours, in CSV and JSON.',
    startSession: 'Start a session',
    chooseTest: 'Choose a test',
    repository: 'Code on GitHub',
    newTab: 'opens in a new tab',
    brainMap: 'Interactive brain map',
    region: 'Region involved',
    test: 'Test',
    noRegion: 'none',
    noTest: 'none',
    hint: 'Hover over a test in the catalog: the brain region it challenges lights up. Illustrative mapping.',
  },
};

interface HeroProps {
  focus: { testTitle: string; focus: TestFocus } | null;
  onOpenSession: () => void;
  onOpenSettings: () => void;
  onOpenScience: () => void;
}

/** Testo e CTA sono DOM reale: l'LCP non dipende dalla scena 3D che si carica dopo. */
export function Hero({ focus, onOpenSession, onOpenSettings, onOpenScience }: HeroProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col px-6 pb-10 sm:px-10">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 py-5">
        <Brand />
        <nav aria-label={t.tools} className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
        <button
          onClick={onOpenScience}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
        >
          <span aria-hidden>§</span>
          <span className="hidden sm:inline">{t.science}</span>
          <span className="sm:hidden">{t.scienceShort}</span>
        </button>
        <GitHubButton />
        <a
          href="#app-desktop"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
        >
          <span aria-hidden>↓</span>
          <span className="hidden sm:inline">{t.desktop}</span>
          <span className="sm:hidden">{t.desktopShort}</span>
        </a>
        <button
          onClick={onOpenSettings}
          aria-label={t.settings}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
        >
          <span aria-hidden>⚙</span>
          <span className="hidden sm:inline">{t.settings}</span>
        </button>
        <LanguageSwitch />
        </nav>
      </header>

      <div
        data-brain-anchor="hero"
        aria-hidden
        className="pointer-events-none relative mt-2 h-[27svh] md:absolute md:right-[5%] md:top-[12%] md:mt-0 md:h-[68%] md:w-[46%]"
      />

      <div className="relative z-10 mt-auto">
        <p className="rise font-mono text-[11px] uppercase tracking-[0.28em] text-accent-glow" style={{ '--delay': '150ms' } as React.CSSProperties}>
          {t.kicker}
        </p>
        <h1 id="hero-title" className="mt-4 font-display font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-ink text-[clamp(4.5rem,17vw,11rem)]">
          <span className="mask-line"><span style={{ '--delay': '250ms' } as React.CSSProperties}>{t.titleTop}</span></span>
          <span className="mask-line"><span style={{ '--delay': '360ms' } as React.CSSProperties}>{t.titleBottom}<span className="text-accent">.</span></span></span>
        </h1>

        <div className="mt-8 grid items-end gap-8 md:grid-cols-[minmax(0,30rem)_1fr]">
          <div className="rise" style={{ '--delay': '700ms' } as React.CSSProperties}>
            <p className="text-base leading-relaxed text-muted">
              {t.lead(countWord(TEST_CATALOG.length, language))} {t.privacy}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={onOpenSession}
                className="inline-flex min-h-[48px] items-center gap-3 bg-accent px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-paper transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-glow"
              >
                {t.startSession} <span aria-hidden>→</span>
              </button>
              <a
                href="#test"
                className="inline-flex min-h-[48px] items-center gap-3 border border-line px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-accent"
              >
                {t.chooseTest} <span aria-hidden>↓</span>
              </a>
              <a
                href={REPOSITORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.repository} (${t.newTab})`}
                className="inline-flex min-h-[48px] items-center gap-3 border border-line px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-accent"
              >
                <GitHubMark /> {t.repository} <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          <dl
            aria-hidden
            className="rise hidden justify-self-end font-mono text-[11px] uppercase tracking-[0.18em] md:block md:min-w-[18rem]"
            style={{ '--delay': '900ms' } as React.CSSProperties}
          >
            <div className="pb-2 text-accent-glow">{t.brainMap}</div>
            <div className="flex justify-between gap-8 border-t border-line py-2">
              <dt className="text-muted">{t.region}</dt>
              <dd className="text-ink">{focus ? focus.focus.regionLabel : t.noRegion}</dd>
            </div>
            <div className="flex justify-between gap-8 border-t border-line py-2">
              <dt className="text-muted">{t.test}</dt>
              <dd className="text-right text-ink">{focus ? focus.testTitle.split(' — ')[0] : t.noTest}</dd>
            </div>
            <div className="border-t border-line pt-2 normal-case leading-snug tracking-normal text-muted">
              {focus ? focus.focus.task : t.hint}
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
