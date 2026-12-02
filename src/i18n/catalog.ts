/**
 * Titoli e domini dei test nelle due lingue. Gli id restano l'identificatore nei dati; i titoli sono solo presentazione.
 * Il catalogo desktop (crates/content/src/catalog.rs) ripete gli stessi testi.
 */
import { TEST_CATALOG, type TestMeta } from '../ui/router';
import type { TestId } from '../engine/types';
import type { Language } from './language';

const ENGLISH: Readonly<Record<TestId, Omit<TestMeta, 'id'>>> = {
  stroop1: { title: 'Stroop 1 — Word Focus', domain: 'Processing speed' },
  stroop2: { title: 'Stroop 2 — Color Focus', domain: 'Conflict resolution' },
  gonogo: { title: 'Go / No-Go', domain: 'Rapid motor inhibition' },
  corsi: { title: 'Corsi Block Task', domain: 'Visuospatial memory' },
  nback: { title: 'N-Back (2-back)', domain: 'Working memory' },
  wcst: { title: 'Wisconsin Card Sorting Test', domain: 'Cognitive flexibility' },
  pvt: { title: 'PVT — Psychomotor Vigilance', domain: 'Sustained attention' },
  flanker: { title: 'Flanker — Eriksen Arrows', domain: 'Selective attention' },
  visualSearch: { title: 'Visual Search', domain: 'Visual attention' },
  mentalRotation: { title: 'Mental Rotation', domain: 'Spatial cognition' },
  trailMaking: { title: 'Trail Making A/B', domain: 'Flexibility and visuomotor speed' },
  sart: { title: 'SART — Sustained Attention to Response', domain: 'Attentional control' },
};

/** Il catalogo nella lingua scelta, nello stesso ordine di TEST_CATALOG. */
export function catalogFor(language: Language): readonly TestMeta[] {
  return language === 'it' ? TEST_CATALOG : TEST_CATALOG.map((t) => ({ id: t.id, ...ENGLISH[t.id] }));
}

export function testMeta(id: TestId, language: Language): TestMeta {
  const meta = catalogFor(language).find((t) => t.id === id);
  if (!meta) throw new Error(`Test sconosciuto: ${id}`);
  return meta;
}
