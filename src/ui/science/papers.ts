/**
 * Registro dei paper scientifici mostrati nella piattaforma.
 * I testi sono i file docs/scientific/*.md: la stessa fonte del repository, caricata a richiesta.
 * Un nuovo test richiede un nuovo paper (lo verifica papers.test.ts).
 */
import type { TestId } from '../../engine/types';
import type { Language } from '../../i18n/language';

export type PaperKind = 'test' | 'method' | 'reference';

export interface PaperMeta {
  slug: string;
  title: string;
  kind: PaperKind;
  /** Test della piattaforma a cui il paper si applica (vuoto per metodo e bibliografia). */
  testIds: readonly TestId[];
  /** Una riga che dice cosa spiega il paper, per l'indice. */
  summary: string;
}

export const PAPERS: readonly PaperMeta[] = [
  {
    slug: 'stroop',
    title: 'Stroop Task',
    kind: 'test',
    testIds: ['stroop1', 'stroop2'],
    summary: 'L’interferenza tra leggere una parola e nominarne il colore, e le due varianti implementate.',
  },
  {
    slug: 'gonogo',
    title: 'Go / No-Go',
    kind: 'test',
    testIds: ['gonogo'],
    summary: 'L’inibizione di una risposta già preparata: errori di commissione, omissioni e stabilità degli RT.',
  },
  {
    slug: 'corsi',
    title: 'Corsi Block Task',
    kind: 'test',
    testIds: ['corsi'],
    summary: 'La memoria visuo-spaziale a breve termine: span, sequenze e difficoltà equivalente tra somministrazioni.',
  },
  {
    slug: 'nback',
    title: 'N-Back (2-back)',
    kind: 'test',
    testIds: ['nback'],
    summary: 'La memoria di lavoro come aggiornamento continuo: bersagli a distanza n e sensibilità d′.',
  },
  {
    slug: 'wcst',
    title: 'Wisconsin Card Sorting Test',
    kind: 'test',
    testIds: ['wcst'],
    summary: 'La flessibilità cognitiva: categorie completate, errori perseverativi e cambio di regola.',
  },
  {
    slug: 'pvt',
    title: 'PVT — Vigilanza Psicomotoria',
    kind: 'test',
    testIds: ['pvt'],
    summary: 'L’attenzione sostenuta: tempi di reazione a stimoli a intervallo variabile, lapsus e anticipazioni.',
  },
  {
    slug: 'flanker',
    title: 'Flanker — Frecce di Eriksen',
    kind: 'test',
    testIds: ['flanker'],
    summary: 'L’attenzione selettiva: interferenza dei distrattori laterali e adattamento al conflitto.',
  },
  {
    slug: 'sart',
    title: 'SART — Attenzione sostenuta alla risposta',
    kind: 'test',
    testIds: ['sart'],
    summary: 'Cifre in sequenza e una sola da non rispondere: commissioni, tempi prima dell’errore e compromesso velocità-accuratezza.',
  },
  {
    slug: 'visual-search',
    title: 'Visual Search — Ricerca visiva',
    kind: 'test',
    testIds: ['visualSearch'],
    summary: 'Trovare un cerchio arancione tra i distrattori: pendenza della ricerca di caratteristica e di congiunzione.',
  },
  {
    slug: 'mental-rotation',
    title: 'Mental Rotation — Rotazione mentale',
    kind: 'test',
    testIds: ['mentalRotation'],
    summary: 'Figure a blocchi uguali o speculari: il tempo di risposta cresce con l’angolo di rotazione.',
  },
  {
    slug: 'trail-making',
    title: 'Trail Making A/B',
    kind: 'test',
    testIds: ['trailMaking'],
    summary: 'Collegare cerchi in ordine, prima numeri poi numeri e lettere alternati: velocità e flessibilità cognitiva.',
  },
  {
    slug: 'validazione-rt',
    title: 'Validazione dei tempi di reazione',
    kind: 'method',
    testIds: [],
    summary: 'Come si trattano i tempi di reazione prima dell’analisi: anticipazioni, omissioni e valori anomali.',
  },
  {
    slug: 'migrazione-rust',
    title: 'Migrazione dei motori da TypeScript a Rust',
    kind: 'method',
    testIds: [],
    summary: 'Dimostrazione sperimentale che i motori Rust riproducono quelli TypeScript: fixture golden, fuzz, proprietà e prestazioni.',
  },
  {
    slug: 'bibliography',
    title: 'Bibliografia',
    kind: 'reference',
    testIds: [],
    summary: 'Tutte le fonti citate nei paper, in formato APA e con DOI.',
  },
];

/** Titolo e riga di sintesi in inglese; il titolo italiano e la sintesi italiana restano in PAPERS. */
const EN_TEXT: Readonly<Record<string, { title: string; summary: string }>> = {
  stroop: { title: 'Stroop Task', summary: 'The interference between reading a word and naming its ink color, and the two implemented variants.' },
  gonogo: { title: 'Go / No-Go', summary: 'Inhibiting a prepared response: commission errors, omissions and RT stability.' },
  corsi: { title: 'Corsi Block Task', summary: 'Visuospatial short-term memory: span, sequences and equivalent difficulty across administrations.' },
  nback: { title: 'N-Back (2-back)', summary: 'Working memory as continuous updating: n-back targets and sensitivity d′.' },
  wcst: { title: 'Wisconsin Card Sorting Test', summary: 'Cognitive flexibility: categories completed, perseverative errors and rule switching.' },
  pvt: { title: 'PVT — Psychomotor Vigilance', summary: 'Sustained attention: reaction times to stimuli at variable intervals, lapses and false starts.' },
  flanker: { title: 'Flanker — Eriksen Arrows', summary: 'Selective attention: interference from lateral distractors and conflict adaptation.' },
  sart: { title: 'SART — Sustained Attention to Response Task', summary: 'A stream of digits with a single no-go digit: commission errors, pre-error timing and the speed-accuracy trade-off.' },
  'visual-search': { title: 'Visual Search', summary: 'Finding an orange circle among distractors: feature and conjunction search slopes.' },
  'mental-rotation': { title: 'Mental Rotation', summary: 'Identical or mirrored block figures: response time grows with the angle of rotation.' },
  'trail-making': { title: 'Trail Making A/B', summary: 'Connecting circles in order, first numbers then alternating numbers and letters: speed and cognitive flexibility.' },
  'validazione-rt': { title: 'Reaction time validation', summary: 'How reaction times are treated before analysis: anticipations, omissions and outliers.' },
  'migrazione-rust': { title: 'Migrating the engines from TypeScript to Rust', summary: 'Experimental demonstration that the Rust engines reproduce the TypeScript ones: golden fixtures, fuzzing, properties and performance.' },
  bibliography: { title: 'Bibliography', summary: 'All sources cited in the papers, in APA format with DOIs.' },
};

/** Titolo e sintesi del paper nella lingua richiesta. */
export function paperText(paper: PaperMeta, language: Language): { title: string; summary: string } {
  return (language === 'en' && EN_TEXT[paper.slug]) || { title: paper.title, summary: paper.summary };
}

export const PAPER_TITLE_SUFFIX = / — (Riferimenti scientifici|Scientific references)$/;

const SOURCES = import.meta.glob('../../../docs/scientific/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const EN_SOURCES = import.meta.glob('../../../docs/scientific/en/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const SLUG_PATTERN = /([^/\\]+)\.md$/;

function loaderFor(slug: string, language: Language): (() => Promise<string>) | undefined {
  const sources = language === 'en' ? EN_SOURCES : SOURCES;
  const entry = Object.entries(sources).find(([path]) => SLUG_PATTERN.exec(path)?.[1] === slug);
  return entry?.[1];
}

export function findPaper(slug: string): PaperMeta | undefined {
  return PAPERS.find((paper) => paper.slug === slug);
}

/** Paper di un test della piattaforma, se esiste. */
export function paperForTest(testId: TestId): PaperMeta | undefined {
  return PAPERS.find((paper) => paper.testIds.includes(testId));
}

/** Slug dei file markdown effettivamente presenti in docs/scientific (o in docs/scientific/en). */
export function availableSlugs(language: Language = 'it'): string[] {
  return Object.keys(language === 'en' ? EN_SOURCES : SOURCES).flatMap((path) => SLUG_PATTERN.exec(path)?.[1] ?? []);
}

/** Carica il testo markdown di un paper nella lingua richiesta; rifiuta se lo slug non è registrato. */
export async function loadPaper(slug: string, language: Language = 'it'): Promise<string> {
  const load = findPaper(slug) && loaderFor(slug, language);
  if (!load) throw new Error(`Paper non trovato: ${slug}`);
  return load();
}
