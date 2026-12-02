/**
 * Runner condiviso per i test a tempo di reazione (Stroop, Go/No-Go, N-Back).
 * Orchestra: pratica (skippabile) → countdown → test, gestendo tastiera,
 * interruzioni (perdita focus) e interruzione volontaria con ripresa.
 * @see docs/architettura.md — sezione "Timing e runtime dei trial"
 */
import { canonicalResponseKey } from './keys';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createSequencer, type SequencerState, type TrialSpec } from './sequencer';
import { StimulusStage } from './StimulusStage';
import { Button } from '../components/Button';
import { useI18n, type Translations } from '../../i18n/I18nProvider';
import { performanceClock, realScheduler } from '../../engine/clock';
import type { SummaryMetric, TestId, TestResult, TrialResult } from '../../engine/types';

export interface RtTiming {
  fixationMs: number;
  stimulusVisibleMs: number;
  responseWindowMs: number;
  isiMs: number;
  endOnResponse: boolean;
  /** Durata del feedback in pratica (ms). */
  practiceFeedbackMs: number;
}

export interface RtTestPlan {
  testId: TestId;
  sessionId: string;
  params: Record<string, unknown>;
  practiceTrials: TrialSpec[];
  testTrials: TrialSpec[];
  timing: RtTiming;
  responseKeys: string[];
  /** Tasto fisico → tasto canonico, quando la disposizione dipende dalla lingua (Stroop in inglese). */
  keyAliases?: Readonly<Record<string, string>>;
  expectsResponse: (t: TrialSpec) => boolean;
  evaluate: (t: TrialSpec, key: string | null) => boolean;
  renderStimulus: (trial: TrialSpec, showStimulus: boolean) => ReactNode;
  statusHint: string;
  score: (trials: TrialResult[]) => SummaryMetric[];
}

interface RtTestRunnerProps {
  plan: RtTestPlan;
  startedAt: string;
  /** Se false, salta la fase di pratica (usato in modalità Sessione). Default true. */
  practice?: boolean;
  /** Se true, mostra "Corretto"/"Errato" anche durante il test (non solo in pratica). */
  feedbackDuringTest?: boolean;
  onComplete: (result: TestResult) => void;
  onAbort: () => void;
}

const TEXT: Translations<{
  pauseTitle: string;
  pauseBody: string;
  resume: string;
  exitSave: string;
  exitDiscard: string;
  getReady: string;
  correct: string;
  incorrect: string;
  practice: string;
  test: string;
  progress: (phase: string, n: number, total: number) => string;
  skipPractice: string;
  escHint: string;
}> = {
  it: {
    pauseTitle: 'Test in pausa',
    pauseBody: 'Puoi riprendere dal punto in cui eri, uscire salvando i dati raccolti finora, oppure uscire senza salvare.',
    resume: 'Riprendi il test',
    exitSave: 'Esci ed esporta i dati parziali',
    exitDiscard: 'Esci senza salvare',
    getReady: 'Preparati…',
    correct: 'Corretto',
    incorrect: 'Errato',
    practice: 'Pratica',
    test: 'Test',
    progress: (phase, n, total) => `${phase} · trial ${n}/${total}`,
    skipPractice: 'Salta pratica →',
    escHint: 'Esc per interrompere',
  },
  en: {
    pauseTitle: 'Test paused',
    pauseBody: 'You can resume where you left off, exit and save the data collected so far, or exit without saving.',
    resume: 'Resume test',
    exitSave: 'Exit and export partial data',
    exitDiscard: 'Exit without saving',
    getReady: 'Get ready…',
    correct: 'Correct',
    incorrect: 'Incorrect',
    practice: 'Practice',
    test: 'Test',
    progress: (phase, n, total) => `${phase} · trial ${n}/${total}`,
    skipPractice: 'Skip practice →',
    escHint: 'Press Esc to stop',
  },
};

type Stage = 'practice' | 'countdown' | 'test' | 'paused';

const KEY_SPACE = ' ';
/** Durata del feedback opzionale durante il test (più breve di quello di pratica). */
const TEST_FEEDBACK_MS = 450;

export function RtTestRunner({
  plan,
  startedAt,
  practice = true,
  feedbackDuringTest = false,
  onComplete,
  onAbort,
}: RtTestRunnerProps): JSX.Element {
  const t = useI18n(TEXT);
  const [stage, setStage] = useState<Stage>(
    practice && plan.practiceTrials.length > 0 ? 'practice' : 'countdown',
  );
  const [seqState, setSeqState] = useState<SequencerState | null>(null);
  const [countdown, setCountdown] = useState(3);

  // Riferimenti stabili al sequencer attivo e agli accumulatori.
  const seqRef = useRef<ReturnType<typeof createSequencer> | null>(null);
  const allTrialsRef = useRef<TrialResult[]>([]);
  const testCollectedRef = useRef<TrialResult[]>([]);
  const practiceCollectedRef = useRef<TrialResult[]>([]);
  const stageRef = useRef<Stage>(stage);
  stageRef.current = stage;
  // Fase da cui si è entrati in pausa: la ripresa torna lì (la pratica non salta nel test).
  const pausedFromRef = useRef<'practice' | 'test'>('test');

  const buildResult = useCallback((): TestResult => {
    const trials = allTrialsRef.current;
    return {
      testId: plan.testId,
      sessionId: plan.sessionId,
      startedAt,
      params: plan.params,
      trials,
      summary: plan.score(trials),
    };
  }, [plan, startedAt]);

  const finishTest = useCallback(() => {
    onComplete(buildResult());
  }, [buildResult, onComplete]);

  // Avvia un blocco (pratica o test) a partire da un offset di trial (per la ripresa).
  const startBlock = useCallback(
    (phase: 'practice' | 'test', fromIndex: number) => {
      const trials = phase === 'practice' ? plan.practiceTrials : plan.testTrials;
      const slice = trials.slice(fromIndex);
      const collectInto = phase === 'test' ? testCollectedRef : practiceCollectedRef;
      const seq = createSequencer({
        testId: plan.testId,
        sessionId: plan.sessionId,
        phase,
        trials: slice,
        fixationMs: plan.timing.fixationMs,
        stimulusVisibleMs: plan.timing.stimulusVisibleMs,
        responseWindowMs: plan.timing.responseWindowMs,
        isiMs: plan.timing.isiMs,
        endOnResponse: plan.timing.endOnResponse,
        feedbackMs:
          phase === 'practice'
            ? plan.timing.practiceFeedbackMs
            : feedbackDuringTest
              ? TEST_FEEDBACK_MS
              : 0,
        responseKeys: plan.responseKeys,
        expectsResponse: plan.expectsResponse,
        evaluate: plan.evaluate,
        clock: performanceClock,
        scheduler: realScheduler(),
        onState: setSeqState,
        onTrialResult: (r) => {
          // Reindicizza in modo continuo (robusto alla ripresa parziale).
          const reindexed = { ...r, trialIndex: collectInto.current.length };
          collectInto.current.push(reindexed);
          allTrialsRef.current.push(reindexed);
        },
        onDone: () => {
          if (phase === 'practice') {
            setStage('countdown');
          } else {
            finishTest();
          }
        },
      });
      seqRef.current = seq;
      seq.start();
    },
    [plan, finishTest, feedbackDuringTest],
  );

  // Gestione delle transizioni di stage.
  useEffect(() => {
    if (stage === 'practice') {
      startBlock('practice', practiceCollectedRef.current.length); // dopo una pausa riparte dal trial successivo, senza duplicare
      return () => seqRef.current?.cancel();
    }
    if (stage === 'test') {
      startBlock('test', testCollectedRef.current.length);
      return () => seqRef.current?.cancel();
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // Countdown 3-2-1 → test.
  useEffect(() => {
    if (stage !== 'countdown') return undefined;
    setCountdown(3);
    const sched = realScheduler();
    const cancels = [
      sched.timeout(700, () => setCountdown(2)),
      sched.timeout(1400, () => setCountdown(1)),
      sched.timeout(2100, () => setStage('test')),
    ];
    return () => cancels.forEach((c) => c());
  }, [stage]);

  // Listener tastiera (fuori dal percorso di re-render del timing).
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent): void {
      if (e.repeat) return; // ignora auto-repeat
      if (e.key === 'Escape') {
        if (stageRef.current === 'practice' || stageRef.current === 'test') {
          pausedFromRef.current = stageRef.current;
          seqRef.current?.cancel();
          setStage('paused');
        }
        return;
      }
      const key = canonicalResponseKey(e.key === KEY_SPACE ? KEY_SPACE : e.key.toLowerCase(), plan.responseKeys, plan.keyAliases);
      if (key !== null) {
        if (key === KEY_SPACE) e.preventDefault(); // evita lo scroll di pagina
        seqRef.current?.handleKey(key, performanceClock.now());
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan.responseKeys, plan.keyAliases]);

  // Interruzione da perdita di focus/visibilità.
  useEffect(() => {
    function onInterrupt(): void {
      if (stageRef.current === 'practice' || stageRef.current === 'test') {
        seqRef.current?.handleInterrupt();
      }
    }
    function onVisibility(): void {
      if (document.hidden) onInterrupt();
    }
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onInterrupt);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onInterrupt);
    };
  }, []);

  // ---- Rendering per stage ----

  if (stage === 'paused') {
    return (
      <StimulusStage>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rt-pause-title"
          className="mx-auto max-w-md rounded-card border border-line bg-surface p-8 text-center"
        >
          <h2 id="rt-pause-title" className="text-lg font-semibold text-ink">
            {t.pauseTitle}
          </h2>
          <p className="mt-3 text-sm text-muted">
            {t.pauseBody}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button autoFocus onClick={() => setStage(pausedFromRef.current)}>
              {t.resume}
            </Button>
            <Button variant="secondary" onClick={() => onComplete(buildResult())}>
              {t.exitSave}
            </Button>
            <Button variant="ghost" onClick={onAbort}>
              {t.exitDiscard}
            </Button>
          </div>
        </div>
      </StimulusStage>
    );
  }

  if (stage === 'countdown') {
    return (
      <StimulusStage>
        <div className="text-center">
          <div className="text-6xl font-bold text-ink">{countdown}</div>
          <p className="mt-4 text-sm text-muted">{t.getReady}</p>
        </div>
      </StimulusStage>
    );
  }

  function skipPractice(): void {
    seqRef.current?.cancel();
    setStage('countdown');
  }

  // practice o test
  const currentTrials = stage === 'practice' ? plan.practiceTrials : plan.testTrials;
  const idx = seqState?.index ?? 0;
  const trial = currentTrials[idx];
  const showStimulus = seqState?.showStimulus ?? false;
  const isFixation = seqState?.phase === 'fixation';

  let content: ReactNode;
  if (seqState?.phase === 'feedback') {
    content = (
      <div
        className={`text-3xl font-semibold ${seqState.feedback === 'correct' ? 'text-accent' : 'text-danger'}`}
      >
        {seqState.feedback === 'correct' ? t.correct : t.incorrect}
      </div>
    );
  } else if (isFixation) {
    content = <div className="text-4xl text-ink">+</div>;
  } else if (trial) {
    content = plan.renderStimulus(trial, showStimulus);
  } else {
    content = null;
  }

  const progress = t.progress(stage === 'practice' ? t.practice : t.test, Math.min(idx + 1, currentTrials.length), currentTrials.length);

  return (
    <StimulusStage
      statusBar={
        <div className="flex items-center justify-between">
          <span>{plan.statusHint}</span>
          <span className="tabular-nums">{progress}</span>
        </div>
      }
    >
      {stage === 'practice' && (
        <div className="absolute right-6 top-6">
          <Button variant="secondary" onClick={skipPractice}>
            {t.skipPractice}
          </Button>
        </div>
      )}
      <div className="absolute left-6 top-6 text-xs text-muted">{t.escHint}</div>
      {content}
    </StimulusStage>
  );
}
