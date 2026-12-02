/**
 * Vista del test di Stroop (varianti 1 e 2), costruita sul runner a tempo di reazione.
 * @see docs/scientific/stroop.md
 */
import { RtTestRunner, type RtTestPlan } from '../runtime/RtTestRunner';
import type { TrialSpec } from '../runtime/sequencer';
import { correctKeyStroop, stroopStimulusLabel, type StroopParams, type StroopStimulus, type StroopVariant } from '../../engine/tests/stroop';
import { generateStroopSeeded, scoreStroop } from '../../engine/backend';
import { STIMULUS_COLORS } from '../theme';
import type { TestResult } from '../../engine/types';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import { STROOP_KEY_ALIASES, STROOP_KEY_LABELS, STROOP_WORDS } from '../../i18n/stroop';
import { STROOP_COLORS } from '../../engine/tests/stroop';

const TEXT: Translations<{ word: (keys: string) => string; color: (keys: string) => string }> = {
  it: { word: (keys) => `Rispondi alla PAROLA (${keys})`, color: (keys) => `Rispondi al COLORE (${keys})` },
  en: { word: (keys) => `Respond to the WORD (${keys})`, color: (keys) => `Respond to the INK COLOR (${keys})` },
};

interface StroopViewProps {
  variant: StroopVariant;
  params: StroopParams;
  sessionId: string;
  startedAt: string;
  seed: number;
  practice?: boolean;
  feedbackDuringTest?: boolean;
  onComplete: (result: TestResult) => void;
  onAbort: () => void;
}

function toSpec(s: StroopStimulus): TrialSpec {
  return {
    condition: s.congruent ? 'congruent' : 'incongruent',
    stimulusLabel: stroopStimulusLabel(s),
    data: s,
  };
}

export function StroopView(props: StroopViewProps): JSX.Element {
  const { variant, params, sessionId, startedAt, seed } = props;
  const { language } = useLanguage();
  const t = useI18n(TEXT);
  const keyLegend = STROOP_COLORS.map((c) => STROOP_KEY_LABELS[language][c]).join('/');
  const practice = generateStroopSeeded({ ...params, nTrials: params.practiceTrials }, seed + 1).map(
    toSpec,
  );
  const test = generateStroopSeeded(params, seed).map(toSpec);

  const plan: RtTestPlan = {
    testId: variant,
    sessionId,
    params: { ...params, variant } as unknown as Record<string, unknown>,
    practiceTrials: practice,
    testTrials: test,
    timing: {
      fixationMs: params.fixationMs,
      stimulusVisibleMs: params.timeoutMs,
      responseWindowMs: params.timeoutMs,
      isiMs: params.isiMs,
      endOnResponse: true,
      practiceFeedbackMs: 800,
    },
    responseKeys: ['r', 'v', 'b', 'g'],
    keyAliases: STROOP_KEY_ALIASES[language],
    expectsResponse: () => true,
    evaluate: (t, key) => {
      const s = t.data as StroopStimulus;
      return key !== null && key === correctKeyStroop(s, variant).toLowerCase();
    },
    renderStimulus: (t, show) => {
      if (!show) return null;
      const s = t.data as StroopStimulus;
      return (
        <span
          className="text-7xl font-bold"
          style={{ color: STIMULUS_COLORS.stroop[s.color] }}
        >
          {STROOP_WORDS[language][s.word]}
        </span>
      );
    },
    statusHint: variant === 'stroop1' ? t.word(keyLegend) : t.color(keyLegend),
    score: scoreStroop,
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
