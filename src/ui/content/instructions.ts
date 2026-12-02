/**
 * Testi delle istruzioni (in italiano) e schemi dei tasti per ciascun test.
 * @see docs/scientific/ per il razionale dei compiti
 */
import type { TestId } from '../../engine/types';
import type { Language } from '../../i18n/language';
import { STROOP_KEY_LABELS, STROOP_WORDS } from '../../i18n/stroop';
import type { StroopColor } from '../../engine/tests/stroop';

export interface Instruction {
  title: string;
  paragraphs: string[];
  /** Righe che descrivono la mappatura dei tasti (mostrate in evidenza). */
  keyHints: string[];
}

const POSITION_WORDS = ['', 'UNA posizione', 'DUE posizioni', 'TRE posizioni'] as const;

/** Istruzioni dell'N-Back per il livello `n`: il testo segue il parametro, non è fisso a 2. */
export function nBackInstruction(n: number, language: Language = 'it'): Instruction {
  const level = Number.isInteger(n) && n >= 1 && n <= 3 ? n : 2;
  if (language === 'en') {
    const word = ['', 'ONE', 'TWO', 'THREE'][level];
    return {
      title: `N-Back (${level}-back)`,
      paragraphs: [
        'You will see a continuous sequence of letters, one at a time.',
        `Press the SPACE BAR when the current letter is the same as the one shown ${word} ${level === 1 ? 'position' : 'positions'} back.`,
        'Do not press anything otherwise. The test is long: stay focused.',
      ],
      keyHints: [`SPACE BAR = the letter matches the one ${level} ${level === 1 ? 'step' : 'steps'} back`],
    };
  }
  const steps = level === 1 ? '1 passo fa' : `${level} passi fa`;
  return {
    title: `N-Back (${level}-back)`,
    paragraphs: [
      'Vedrai una sequenza continua di lettere, una alla volta.',
      `Premi la BARRA SPAZIATRICE quando la lettera attuale è identica a quella comparsa ${POSITION_WORDS[level]} prima.`,
      'Non premere nulla in tutti gli altri casi. Il test è lungo: mantieni la concentrazione.',
    ],
    keyHints: [`BARRA SPAZIATRICE = la lettera è uguale a ${steps}`],
  };
}

/** Istruzioni del SART per la cifra bersaglio `digit`: il testo segue il parametro, non è fisso a 3. */
export function sartInstruction(digit: number, language: Language = 'it'): Instruction {
  const target = Number.isInteger(digit) && digit >= 1 && digit <= 9 ? digit : 3;
  if (language === 'en') {
    return {
      title: 'SART — Sustained Attention to Response',
      paragraphs: [
        'Digits from 1 to 9 will appear on the screen one at a time, each followed by a crossed circle.',
        `Press the SPACE BAR for every digit EXCEPT ${target}: when the ${target} appears, do not press anything.`,
        'Respond quickly but carefully: errors on the target digit are the main measure. The test lasts about 4–5 minutes.',
      ],
      keyHints: [`SPACE BAR = any digit except ${target}`, `No key = ${target}`],
    };
  }
  return {
    title: 'SART — Attenzione sostenuta alla risposta',
    paragraphs: [
      'Sullo schermo compariranno cifre da 1 a 9, una alla volta, ciascuna seguita da un cerchio barrato.',
      `Premi la BARRA SPAZIATRICE a ogni cifra TRANNE al ${target}: quando compare il ${target}, non premere nulla.`,
      'Rispondi in fretta ma con attenzione: gli errori sul bersaglio sono la misura principale. Il test dura circa 4–5 minuti.',
    ],
    keyHints: ['BARRA SPAZIATRICE = qualsiasi cifra tranne il ' + target, `Nessun tasto = ${target}`],
  };
}

export const INSTRUCTIONS: Record<TestId, Instruction> = {
  stroop1: {
    title: 'Stroop 1 — Focus sulla Parola',
    paragraphs: [
      'Apparirà una parola che indica un colore, scritta in un colore che può coincidere o no col suo significato.',
      'Devi rispondere in base alla PAROLA che leggi, ignorando il colore con cui è scritta.',
      'Premi il tasto corrispondente all’iniziale della parola, il più rapidamente e accuratamente possibile.',
    ],
    keyHints: ['R = ROSSO', 'V = VERDE', 'B = BLU', 'G = GIALLO'],
  },
  stroop2: {
    title: 'Stroop 2 — Focus sul Colore',
    paragraphs: [
      'Apparirà una parola che indica un colore, scritta in un colore che può coincidere o no col suo significato.',
      'Devi rispondere in base al COLORE con cui è scritta la parola, ignorando ciò che la parola dice.',
      'Premi il tasto corrispondente all’iniziale del colore, il più rapidamente e accuratamente possibile.',
    ],
    keyHints: ['R = ROSSO', 'V = VERDE', 'B = BLU', 'G = GIALLO'],
  },
  gonogo: {
    title: 'Go / No-Go',
    paragraphs: [
      'Appariranno rapidamente dei cerchi colorati.',
      'Premi la BARRA SPAZIATRICE il più velocemente possibile quando vedi un cerchio VERDE (Go).',
      'NON premere nulla quando vedi un cerchio ROSSO (No-Go): devi trattenere la risposta.',
    ],
    keyHints: ['BARRA SPAZIATRICE = cerchio verde', 'Nessun tasto = cerchio rosso'],
  },
  corsi: {
    title: 'Corsi Block Task',
    paragraphs: [
      'Vedrai una configurazione fissa di 9 blocchi. Alcuni blocchi si illumineranno in sequenza, uno dopo l’altro.',
      'Quando la sequenza termina, riproducila cliccando i blocchi nello STESSO ordine in cui si sono illuminati.',
      'Le sequenze si allungano progressivamente. Concentrati e memorizza l’ordine.',
    ],
    keyHints: ['Usa il mouse per cliccare i blocchi'],
  },
  nback: nBackInstruction(2),
  wcst: {
    title: 'Wisconsin Card Sorting Test',
    paragraphs: [
      'In alto vedrai una carta. Devi abbinarla a una delle 4 carte in basso cliccandola.',
      'Puoi abbinare per colore, forma o numero dei simboli: NON ti verrà detto quale sia la regola giusta.',
      'Dopo ogni scelta vedrai solo “Corretto” o “Errato”. Usa il feedback per scoprire la regola. Attenzione: la regola può cambiare senza preavviso.',
    ],
    keyHints: ['Usa il mouse per cliccare la carta'],
  },
  pvt: {
    title: 'PVT — Vigilanza Psicomotoria',
    paragraphs: [
      'Fissa lo schermo. A intervalli imprevedibili, comparirà un contatore che parte da 0 e conta i millisecondi.',
      'Premi la BARRA SPAZIATRICE il più velocemente possibile NON APPENA il numero appare.',
      'Cerca di mantenere la concentrazione: il test dura circa 10 minuti. Il numero di lapse (risposte lente) è la misura principale.',
    ],
    keyHints: ['BARRA SPAZIATRICE = ferma il contatore il più velocemente possibile'],
  },
  flanker: {
    title: 'Flanker — Frecce di Eriksen',
    paragraphs: [
      'Al centro dello schermo comparirà una fila di cinque simboli.',
      'Rispondi alla direzione della freccia CENTRALE, ignorando i simboli ai lati.',
      'A volte i simboli ai lati indicano la direzione opposta: ignorali. Rispondi il più rapidamente e accuratamente possibile.',
    ],
    keyHints: ['← = freccia centrale a sinistra', '→ = freccia centrale a destra'],
  },
  sart: sartInstruction(3),
  mentalRotation: {
    title: 'Mental Rotation — Rotazione mentale',
    paragraphs: [
      'Compariranno due figure fatte di cubetti, affiancate.',
      'A volte la figura di destra è la stessa di quella di sinistra, solo ruotata. Altre volte è la sua immagine speculare e non potrai mai sovrapporla.',
      'Immagina di ruotare una figura per capire se sono uguali o diverse; rispondi il più rapidamente possibile, senza sbagliare.',
    ],
    keyHints: ['← = figure UGUALI (solo ruotate)', '→ = figure DIVERSE (speculari)'],
  },
  trailMaking: {
    title: 'Trail Making A/B',
    paragraphs: [
      'Sullo schermo ci sono dei cerchi sparsi. Nella parte A sono numerati: collegali in ordine, 1, 2, 3…',
      'Nella parte B ci sono numeri e lettere: collegali alternando, 1, A, 2, B, 3, C…',
      'Fai clic sui cerchi con il mouse o con il dito, il più velocemente possibile senza sbagliare. Se sbagli il tempo continua a scorrere.',
    ],
    keyHints: ['Mouse o tocco = clic sul cerchio successivo'],
  },
  visualSearch: {
    title: 'Visual Search — Ricerca visiva',
    paragraphs: [
      'Comparirà un campo con molte figure colorate. Il bersaglio è un CERCHIO ARANCIONE.',
      'A volte il bersaglio c’è, a volte no. Cercalo e rispondi il più rapidamente possibile, senza sbagliare.',
      'I distrattori cambiano: possono essere tutti diversi per colore, oppure assomigliare al bersaglio per forma o per colore.',
    ],
    keyHints: ['← = cerchio arancione PRESENTE', '→ = cerchio arancione ASSENTE'],
  },
};

/** Suggerimenti dei tasti dello Stroop: parole e tasti della lingua (i dati restano canonici). */
function stroopKeyHints(language: Language): string[] {
  return (Object.keys(STROOP_WORDS[language]) as StroopColor[]).map(
    (c) => `${STROOP_KEY_LABELS[language][c]} = ${STROOP_WORDS[language][c]}`,
  );
}

const INSTRUCTIONS_EN: Record<TestId, Instruction> = {
  stroop1: {
    title: 'Stroop 1 — Word Focus',
    paragraphs: [
      'A word naming a color will appear, printed in a color that may or may not match its meaning.',
      'Respond to the WORD you read, ignoring the color it is printed in.',
      'Press the key matching the first letter of the word, as quickly and accurately as possible.',
    ],
    keyHints: stroopKeyHints('en'),
  },
  stroop2: {
    title: 'Stroop 2 — Color Focus',
    paragraphs: [
      'A word naming a color will appear, printed in a color that may or may not match its meaning.',
      'Respond to the COLOR the word is printed in, ignoring what the word says.',
      'Press the key matching the first letter of the color, as quickly and accurately as possible.',
    ],
    keyHints: stroopKeyHints('en'),
  },
  gonogo: {
    title: 'Go / No-Go',
    paragraphs: [
      'Colored circles will appear in rapid succession.',
      'Press the SPACE BAR as quickly as possible when you see a GREEN circle (Go).',
      'Do NOT press anything when you see a RED circle (No-Go): you must withhold your response.',
    ],
    keyHints: ['SPACE BAR = green circle', 'No key = red circle'],
  },
  corsi: {
    title: 'Corsi Block Task',
    paragraphs: [
      'You will see a fixed arrangement of 9 blocks. Some blocks will light up one after another.',
      'When the sequence ends, reproduce it by clicking the blocks in the SAME order in which they lit up.',
      'The sequences get progressively longer. Concentrate and remember the order.',
    ],
    keyHints: ['Use the mouse to click the blocks'],
  },
  nback: nBackInstruction(2, 'en'),
  wcst: {
    title: 'Wisconsin Card Sorting Test',
    paragraphs: [
      'You will see a card at the top. Match it to one of the 4 cards below by clicking on it.',
      'You can match by color, shape, or number of symbols: you will NOT be told which rule is correct.',
      'After each choice you will only see “Correct” or “Incorrect”. Use the feedback to discover the rule. Note: the rule may change without warning.',
    ],
    keyHints: ['Use the mouse to click the card'],
  },
  pvt: {
    title: 'PVT — Psychomotor Vigilance',
    paragraphs: [
      'Keep your eyes on the screen. At unpredictable intervals, a counter will appear that starts at 0 and counts the milliseconds.',
      'Press the SPACE BAR as quickly as possible AS SOON AS the number appears.',
      'Try to stay focused: the test lasts about 10 minutes. The number of lapses (slow responses) is the main measure.',
    ],
    keyHints: ['SPACE BAR = stop the counter as quickly as possible'],
  },
  flanker: {
    title: 'Flanker — Eriksen Arrows',
    paragraphs: [
      'A row of five symbols will appear at the center of the screen.',
      'Respond to the direction of the CENTER arrow, ignoring the symbols on either side.',
      'Sometimes the side symbols point in the opposite direction: ignore them. Respond as quickly and accurately as possible.',
    ],
    keyHints: ['← = center arrow points left', '→ = center arrow points right'],
  },
  sart: sartInstruction(3, 'en'),
  mentalRotation: {
    title: 'Mental Rotation',
    paragraphs: [
      'Two figures made of cubes will appear side by side.',
      'Sometimes the figure on the right is the same as the one on the left, only rotated. Other times it is its mirror image and can never be superimposed on it.',
      'Mentally rotate one figure to decide whether they are the same or different; respond as quickly as possible without making errors.',
    ],
    keyHints: ['← = SAME figures (only rotated)', '→ = DIFFERENT figures (mirror images)'],
  },
  trailMaking: {
    title: 'Trail Making A/B',
    paragraphs: [
      'Circles are scattered on the screen. In Part A they are numbered: connect them in order, 1, 2, 3…',
      'In Part B there are numbers and letters: connect them alternating between the two, 1, A, 2, B, 3, C…',
      'Click the circles with the mouse or your finger as quickly as possible without making errors. If you make a mistake, the clock keeps running.',
    ],
    keyHints: ['Mouse or touch = click the next circle'],
  },
  visualSearch: {
    title: 'Visual Search',
    paragraphs: [
      'A field with many colored shapes will appear. The target is an ORANGE CIRCLE.',
      'Sometimes the target is present, sometimes it is not. Search for it and respond as quickly as possible without making errors.',
      'The distractors vary: they may all differ from the target in color, or resemble it in shape or in color.',
    ],
    keyHints: ['← = orange circle PRESENT', '→ = orange circle ABSENT'],
  },
};

/** Istruzioni di un test, adattate ai parametri scelti (livello n dell'N-Back, cifra bersaglio del SART). */
export function instructionsFor(testId: TestId, params?: Record<string, unknown>, language: Language = 'it'): Instruction {
  if (testId === 'nback') return nBackInstruction(Number(params?.n), language);
  if (testId === 'sart') return sartInstruction(Number(params?.targetDigit), language);
  return language === 'en' ? INSTRUCTIONS_EN[testId] : INSTRUCTIONS[testId];
}
