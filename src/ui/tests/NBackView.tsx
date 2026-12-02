/**
 * Vista del test N-Back (2-back), costruita sul runner a tempo di reazione.
 * Lo stimolo (lettera) resta visibile letterMs; la finestra di risposta copre
 * l'intero trial (lettera + blank).
 * @see docs/scientific/nback.md
 */
import { RtTestRunner, type RtTestPlan } from '../runtime/RtTestRunner';
import type { TrialSpec } from '../runtime/sequencer';
import { type NBackParams, type NBackStimulus } from '../../engine/tests/nback';
import { generateNBackSeeded, scoreNBack } from '../../engine/backend';
import { nBackInstruction } from '../content/instructions';
import type { TestResult } from '../../engine/types';
import { useI18n, type Translations } from '../../i18n/I18nProvider';

const TEXT: Translations<{ hint: (n: number) => string }> = {
  it: { hint: (n) => nBackInstruction(n).keyHints[0] ?? '' },
  en: {
    hint: (n) => {
      const level = Number.isInteger(n) && n >= 1 && n <= 3 ? n : 2; // same clamp as nBackInstruction
      return `SPACE BAR = the letter is the same as ${level === 1 ? '1 step' : `${level} steps`} back`;
    },
  },
};

interface NBackViewProps {
  params: NBackParams;
  sessionId: string;
  startedAt: string;
  seed: number;
  practice?: boolean;
  feedbackDuringTest?: boolean;
  onComplete: (result: TestResult) => void;
  onAbort: () => void;
}

function toSpec(s: NBackStimulus): TrialSpec {
  const condition = s.isTarget ? 'target' : s.isLure ? 'lure' : 'nontarget';
  return { condition, stimulusLabel: s.letter, data: s };
}

export function NBackView(props: NBackViewProps): JSX.Element {
  const t = useI18n(TEXT);
  const { params, sessionId, startedAt, seed } = props;
  const practice = generateNBackSeeded({ ...params, nTrials: params.practiceTrials }, seed + 1).map(
    toSpec,
  );
  const test = generateNBackSeeded(params, seed).map(toSpec);

  const trialMs = params.letterMs + params.blankMs;

  const plan: RtTestPlan = {
    testId: 'nback',
    sessionId,
    params: { ...params } as unknown as Record<string, unknown>,
    practiceTrials: practice,
    testTrials: test,
    timing: {
      fixationMs: 0,
      stimulusVisibleMs: params.letterMs,
      responseWindowMs: trialMs,
      isiMs: 0, // il "blank" è già dentro la finestra di risposta
      endOnResponse: false,
      practiceFeedbackMs: 500,
    },
    responseKeys: [' '],
    expectsResponse: (t) => t.condition === 'target',
    evaluate: (t, key) => (t.condition === 'target' ? key !== null : key === null),
    renderStimulus: (t, show) => {
      if (!show) return null;
      const s = t.data as NBackStimulus;
      return <span className="text-8xl font-bold text-ink">{s.letter}</span>;
    },
    statusHint: t.hint(params.n),
    score: (trials) => scoreNBack(trials),
  };

  return (
    <RtTestRunner
      plan={plan}
      startedAt={startedAt}
      practice={props.practice}
      feedbackDuringTest={props.feedbackDuringTest}
      onComplete={props.onComplete}
      onAbort={props.onAbort}
    />
  );
}
