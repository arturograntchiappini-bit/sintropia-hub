import type { TestId } from '../../engine/types';
import type { Language } from '../../i18n/language';

/** Cosa si accende nel cervello e cosa si chiede al partecipante, per ciascun test del catalogo. */
export interface TestFocus {
  /** Indici di RegionId: 0 frontale, 1 parietale, 2 temporale, 3 occipitale, 4 cervelletto. */
  regions: readonly number[];
  regionLabel: string;
  task: string;
}

const FRONTAL: readonly number[] = [0];
const PARIETAL: readonly number[] = [1];
const FRONTO_PARIETAL: readonly number[] = [0, 1];

interface FocusText {
  regionLabel: string;
  task: string;
}

const REGION_EN = {
  Frontale: 'Frontal',
  Parietale: 'Parietal',
  'Fronto-parietale': 'Fronto-parietal',
  'Parieto-occipitale': 'Parieto-occipital',
} as const;

const REGIONS_BY_TEST: Readonly<Record<TestId, readonly number[]>> = {
  stroop1: FRONTAL,
  stroop2: FRONTAL,
  gonogo: FRONTAL,
  corsi: PARIETAL,
  nback: FRONTO_PARIETAL,
  wcst: FRONTAL,
  flanker: FRONTAL,
  visualSearch: [1, 3],
  mentalRotation: PARIETAL,
  trailMaking: FRONTO_PARIETAL,
  sart: FRONTO_PARIETAL,
  pvt: FRONTO_PARIETAL,
};

const TEXT_BY_TEST: Readonly<Record<TestId, Readonly<Record<Language, FocusText>>>> = {
  stroop1: {
    it: { regionLabel: 'Frontale', task: 'Leggi la parola e ignora il colore dell’inchiostro.' },
    en: { regionLabel: REGION_EN.Frontale, task: 'Read the word and ignore the ink color.' },
  },
  stroop2: {
    it: { regionLabel: 'Frontale', task: 'Nomina il colore dell’inchiostro e sopprimi la lettura.' },
    en: { regionLabel: REGION_EN.Frontale, task: 'Name the ink color and suppress reading the word.' },
  },
  gonogo: {
    it: { regionLabel: 'Frontale', task: 'Rispondi ai Go, trattieniti sui No-Go.' },
    en: { regionLabel: REGION_EN.Frontale, task: 'Respond to Go stimuli, withhold on No-Go.' },
  },
  corsi: {
    it: { regionLabel: 'Parietale', task: 'Riproduci la sequenza dei blocchi illuminati.' },
    en: { regionLabel: REGION_EN.Parietale, task: 'Reproduce the sequence of lit blocks.' },
  },
  nback: {
    it: { regionLabel: 'Fronto-parietale', task: 'Di’ se lo stimolo coincide con quello di due posizioni prima.' },
    en: { regionLabel: REGION_EN['Fronto-parietale'], task: 'Say whether the stimulus matches the one two positions back.' },
  },
  wcst: {
    it: { regionLabel: 'Frontale', task: 'Deduci la regola di smistamento e cambiala quando cambia.' },
    en: { regionLabel: REGION_EN.Frontale, task: 'Infer the sorting rule and switch when it changes.' },
  },
  flanker: {
    it: { regionLabel: 'Frontale', task: 'Rispondi alla freccia centrale e ignora quelle ai lati.' },
    en: { regionLabel: REGION_EN.Frontale, task: 'Respond to the central arrow and ignore the flanking ones.' },
  },
  visualSearch: {
    it: { regionLabel: 'Parieto-occipitale', task: 'Trova il cerchio arancione tra i distrattori, o dì che non c’è.' },
    en: { regionLabel: REGION_EN['Parieto-occipitale'], task: 'Find the orange circle among the distractors, or say it is absent.' },
  },
  mentalRotation: {
    it: { regionLabel: 'Parietale', task: 'Stabilisci se due figure a blocchi sono la stessa, solo ruotata, o speculari.' },
    en: { regionLabel: REGION_EN.Parietale, task: 'Decide whether two block figures are the same, merely rotated, or mirror images.' },
  },
  trailMaking: {
    it: { regionLabel: 'Fronto-parietale', task: 'Collega i cerchi in ordine, prima solo numeri, poi alternando numeri e lettere.' },
    en: { regionLabel: REGION_EN['Fronto-parietale'], task: 'Connect the circles in order: numbers only first, then alternating numbers and letters.' },
  },
  sart: {
    it: { regionLabel: 'Fronto-parietale', task: 'Premi a ogni cifra, tranne a una: trattieniti quando compare.' },
    en: { regionLabel: REGION_EN['Fronto-parietale'], task: 'Press for every digit except one: withhold when it appears.' },
  },
  pvt: {
    it: { regionLabel: 'Fronto-parietale', task: 'Rispondi appena compare lo stimolo, a intervalli imprevedibili.' },
    en: { regionLabel: REGION_EN['Fronto-parietale'], task: 'Respond as soon as the stimulus appears, at unpredictable intervals.' },
  },
};

export function focusFor(id: TestId, language: Language = 'it'): TestFocus {
  return { regions: REGIONS_BY_TEST[id], ...TEXT_BY_TEST[id][language] };
}
