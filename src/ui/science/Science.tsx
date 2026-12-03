/**
 * Fondamenti scientifici: un paper per test (paradigma, parametri e loro origine, metriche, limiti),
 * letti direttamente nella piattaforma dagli stessi file markdown del repository.
 */
import { useEffect, useMemo, useState } from 'react';
import { Header } from '../components/Header';
import { PageHeading } from '../components/PageHeading';
import { Button } from '../components/Button';
import { REPOSITORY_URL } from '../components/AuthorCard';
import { catalogFor } from '../../i18n/catalog';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import type { Language } from '../../i18n/language';
import { MarkdownView } from './MarkdownView';
import { parseMarkdown, type Block } from './markdown';
import { PAPERS, PAPER_TITLE_SUFFIX, findPaper, loadPaper, paperText, type PaperMeta } from './papers';

const TEXT: Translations<{
  groupTests: string;
  groupMethod: string;
  outlineLabel: string;
  outlineTitle: string;
  citeLabel: string;
  citeTitle: string;
  citeLicense: string;
  citeNote: string;
  previous: string;
  next: string;
  otherPapers: string;
  kind: { test: string; method: string; reference: string };
  all: string;
  loading: string;
  error: string;
  eyebrow: string;
  heading: string;
  intro: string;
}> = {
  it: {
    groupTests: 'Test',
    groupMethod: 'Metodo e fonti',
    outlineLabel: 'Indice del paper',
    outlineTitle: 'In questo paper',
    citeLabel: 'Come citare la piattaforma',
    citeTitle: 'Per citare la piattaforma',
    citeLicense: 'Software open source, licenza MIT',
    citeNote: 'Le fonti scientifiche del paradigma vanno citate separatamente: sono elencate in questo paper e nella bibliografia.',
    previous: '← Precedente',
    next: 'Successivo →',
    otherPapers: 'Altri paper',
    kind: { test: 'Paper scientifico', method: 'Metodo', reference: 'Fonti' },
    all: '← Tutti i paper',
    loading: '{t.loading}',
    error: 'Non riesco a caricare questo paper. Riprova, oppure leggilo nel repository.',
    eyebrow: 'Fondamenti scientifici',
    heading: 'Cosa misura ogni test, e perché',
    intro:
      'Per ogni test c’è un paper: il paradigma originale, il meccanismo cognitivo, i parametri con la loro origine, le metriche calcolate e i limiti. Le fonti sono citate con il loro DOI. Sono gli stessi file del repository.',
  },
  en: {
    groupTests: 'Tests',
    groupMethod: 'Method and sources',
    outlineLabel: 'Paper outline',
    outlineTitle: 'In this paper',
    citeLabel: 'How to cite the platform',
    citeTitle: 'To cite the platform',
    citeLicense: 'Open-source software, MIT license',
    citeNote: 'The scientific sources of each paradigm should be cited separately: they are listed in this paper and in the bibliography.',
    previous: '← Previous',
    next: 'Next →',
    otherPapers: 'Other papers',
    kind: { test: 'Scientific paper', method: 'Method', reference: 'Sources' },
    all: '← All papers',
    loading: 'Loading paper…',
    error: 'Could not load this paper. Try again, or read it in the repository.',
    eyebrow: 'Scientific foundations',
    heading: 'What each test measures, and why',
    intro:
      'Every test has a paper: the original paradigm, the cognitive mechanism, the parameters and where they come from, the computed metrics and the limits. Sources are cited with their DOI. They are the same files as in the repository.',
  },
};

interface ScienceProps {
  /** Paper aperto, oppure null per l'indice. */
  slug: string | null;
  onSelectPaper: (slug: string | null) => void;
  onBack: () => void;
  /** Etichetta del ritorno, es. «Home» o «Istruzioni del test». */
  backLabel: string;
}

function testsOf(paper: PaperMeta, language: Language): string {
  return catalogFor(language).filter((t) => paper.testIds.includes(t.id))
    .map((t) => t.title)
    .join(' · ');
}

function PaperIndex({ onSelectPaper }: { onSelectPaper: (slug: string) => void }): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const groups: ReadonlyArray<{ title: string; papers: PaperMeta[] }> = [
    { title: t.groupTests, papers: PAPERS.filter((p) => p.kind === 'test') },
    { title: t.groupMethod, papers: PAPERS.filter((p) => p.kind !== 'test') },
  ];
  return (
    <div className="mt-12 space-y-14">
      {groups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h2 className="eyebrow">{group.title}</h2>
          <ul className="mt-4 border-t border-line">
            {group.papers.map((paper, index) => (
              <li key={paper.slug} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => onSelectPaper(paper.slug)}
                  className="test-row grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-5 text-left"
                >
                  <span className="font-mono text-[11px] tracking-[0.18em] text-muted">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-2xl font-bold uppercase leading-tight tracking-wide text-ink">{paperText(paper, language).title}</span>
                    {paper.testIds.length > 0 && <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent-glow">{testsOf(paper, language)}</span>}
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted">{paperText(paper, language).summary}</span>
                  </span>
                  <span aria-hidden className="pt-1 font-mono text-sm text-muted">→</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; blocks: Block[] };

function usePaper(slug: string, language: Language): LoadState {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    loadPaper(slug, language)
      .then((source) => !cancelled && setState({ status: 'ready', blocks: parseMarkdown(source) }))
      .catch(() => !cancelled && setState({ status: 'error' }));
    window.scrollTo(0, 0);
    return () => {
      cancelled = true;
    };
  }, [slug, language]);
  return state;
}

function Outline({ blocks }: { blocks: Block[] }): JSX.Element {
  const t = useI18n(TEXT);
  const sections = blocks.filter((b): b is Extract<Block, { kind: 'heading' }> => b.kind === 'heading' && b.level === 2);
  return (
    <nav aria-label={t.outlineLabel} className="lg:sticky lg:top-8 lg:self-start">
      <p className="eyebrow">{t.outlineTitle}</p>
      <ol className="mt-4 space-y-1 border-l border-line">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="-ml-px flex min-h-[44px] items-center border-l border-transparent py-1.5 pl-4 text-sm lg:block lg:min-h-0 leading-snug text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
            >
              {section.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CiteBox(): JSX.Element {
  const t = useI18n(TEXT);
  return (
    <aside aria-label={t.citeLabel} className="mt-16 border border-line bg-surface px-6 py-5">
      <p className="eyebrow">{t.citeTitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        Grant Chiappini, A. (2026). <em>Sintropia - Cognitive tests Hub</em> [{t.citeLicense}].{' '}
        <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" className="text-accent-glow underline underline-offset-4">
          {REPOSITORY_URL}
        </a>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        {t.citeNote}
      </p>
    </aside>
  );
}

function PaperPager({ paper, onSelectPaper }: { paper: PaperMeta; onSelectPaper: (slug: string) => void }): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const index = PAPERS.findIndex((p) => p.slug === paper.slug);
  const previous = PAPERS[index - 1];
  const next = PAPERS[index + 1];
  return (
    <nav aria-label={t.otherPapers} className="mt-10 grid gap-3 sm:grid-cols-2">
      {previous ? (
        <button type="button" onClick={() => onSelectPaper(previous.slug)} className="test-row border border-line px-5 py-4 text-left">
          <span className="eyebrow block">{t.previous}</span>
          <span className="mt-1 block font-display text-xl font-bold uppercase text-ink">{paperText(previous, language).title}</span>
        </button>
      ) : (
        <span />
      )}
      {next && (
        <button type="button" onClick={() => onSelectPaper(next.slug)} className="test-row border border-line px-5 py-4 text-left sm:text-right">
          <span className="eyebrow block">{t.next}</span>
          <span className="mt-1 block font-display text-xl font-bold uppercase text-ink">{paperText(next, language).title}</span>
        </button>
      )}
    </nav>
  );
}

interface PaperReaderProps {
  paper: PaperMeta;
  onSelectPaper: (slug: string) => void;
  onIndex: () => void;
  onBack: () => void;
  backLabel: string;
}

function PaperReader({ paper, onSelectPaper, onIndex, onBack, backLabel }: PaperReaderProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const state = usePaper(paper.slug, language);
  const body = useMemo(
    () => (state.status === 'ready' ? state.blocks.filter((b, i) => !(i === 0 && b.kind === 'heading' && b.level === 1)) : []),
    [state],
  );
  const heading = state.status === 'ready' ? state.blocks.find((b) => b.kind === 'heading' && b.level === 1) : undefined;
  const title = heading?.kind === 'heading' ? heading.text.replace(PAPER_TITLE_SUFFIX, '') : paperText(paper, language).title;

  return (
    <div>
      <PageHeading
        eyebrow={t.kind[paper.kind]}
        title={title}
        actions={
          <>
            <Button variant="secondary" onClick={onIndex}>
              {t.all}
            </Button>
            <Button variant="ghost" onClick={onBack}>
              {backLabel}
            </Button>
          </>
        }
      />
      {paper.testIds.length > 0 && <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-glow">{testsOf(paper, language)}</p>}

      {state.status === 'loading' && <p role="status" className="mt-12 text-muted">{t.loading}</p>}
      {state.status === 'error' && (
        <p role="alert" className="mt-12 text-danger">
          {t.error}
        </p>
      )}
      {state.status === 'ready' && (
        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
          <Outline blocks={body} />
          <article aria-label={title} className="min-w-0">
            <MarkdownView blocks={body} onOpenPaper={(slug) => findPaper(slug) && onSelectPaper(slug)} />
            <CiteBox />
            <PaperPager paper={paper} onSelectPaper={onSelectPaper} />
          </article>
        </div>
      )}
    </div>
  );
}

export function Science({ slug, onSelectPaper, onBack, backLabel }: ScienceProps): JSX.Element {
  const t = useI18n(TEXT);
  const paper = slug ? findPaper(slug) : undefined;
  return (
    <div className="min-h-full bg-paper">
      <Header />
      <main className="mx-auto max-w-content px-6 pb-24 pt-12">
        {paper ? (
          <PaperReader paper={paper} onSelectPaper={onSelectPaper} onIndex={() => onSelectPaper(null)} onBack={onBack} backLabel={`← ${backLabel}`} />
        ) : (
          <>
            <PageHeading
              eyebrow={t.eyebrow}
              title={t.heading}
              actions={
                <Button variant="secondary" onClick={onBack}>
                  ← {backLabel}
                </Button>
              }
            >
              {t.intro}
            </PageHeading>
            <PaperIndex onSelectPaper={onSelectPaper} />
          </>
        )}
      </main>
    </div>
  );
}
