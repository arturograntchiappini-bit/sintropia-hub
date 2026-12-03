/**
 * Vista del Trail Making Test A e B: cerchi da collegare con il mouse (o il tocco) nell'ordine corretto.
 * @see docs/scientific/trail-making.md
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { StimulusStage } from '../runtime/StimulusStage';
import { Button } from '../components/Button';
import {
  MIN_DISTANCE,
  TrailRun,
  type TrailCircle,
  type TrailMakingParams,
  type TrailPart,
} from '../../engine/tests/trailMaking';
import { RngStream, scoreTrailMaking } from '../../engine/backend';
import { performanceClock } from '../../engine/clock';
import type { TestResult, TrialResult } from '../../engine/types';
import { useI18n, type Translations } from '../../i18n/I18nProvider';

interface TrailMakingViewProps {
  params: TrailMakingParams;
  sessionId: string;
  startedAt: string;
  seed: number;
  practice?: boolean;
  onComplete: (result: TestResult) => void;
  onAbort: () => void;
}

interface Block {
  part: TrailPart;
  phase: 'practice' | 'test';
  circles: TrailCircle[];
}

const FIELD_PX = 600;
const CIRCLE_PX = 46;
/** Sul campo ridotto dei telefoni il diametro resta sotto la distanza minima fra i centri: niente sovrapposizioni. */
const CIRCLE_MAX_FRACTION = MIN_DISTANCE * 0.9;
const ERROR_FLASH_MS = 350;

function buildBlocks(params: TrailMakingParams, seed: number, practice: boolean): Block[] {
  const stream = new RngStream(seed);
  const blocks: Block[] = [];
  if (practice && params.practiceTargets > 0) {
    for (const part of ['A', 'B'] as const) blocks.push({ part, phase: 'practice', circles: stream.trailCircles(part, params.practiceTargets) });
  }
  for (const part of ['A', 'B'] as const) blocks.push({ part, phase: 'test', circles: stream.trailCircles(part, params.nTargets) });
  return blocks;
}

const TEXT: Translations<{
  partText: Record<TrailPart, string>;
  practice: string;
  test: string;
  part: (p: TrailPart) => string;
  hint: string;
  start: string;
  exit: string;
  field: string;
  circle: (label: string) => string;
}> = {
  it: {
    partText: {
      A: 'Collega i cerchi in ordine numerico: 1 → 2 → 3 …',
      B: 'Collega alternando numeri e lettere in ordine: 1 → A → 2 → B → 3 …',
    },
    practice: 'Pratica',
    test: 'Test',
    part: (p) => `parte ${p}`,
    hint: "Fai clic il più velocemente possibile senza staccarti dall'ordine. Se sbagli, il cerchio lampeggia in rosso e devi cercare quello giusto: il tempo continua a scorrere.",
    start: 'Inizia',
    exit: 'Esci senza salvare',
    field: 'Campo dei cerchi',
    circle: (label) => `Cerchio ${label}`,
  },
  en: {
    partText: {
      A: 'Connect the circles in numerical order: 1 → 2 → 3 …',
      B: 'Connect the circles alternating numbers and letters in order: 1 → A → 2 → B → 3 …',
    },
    practice: 'Practice',
    test: 'Test',
    part: (p) => `Part ${p}`,
    hint: 'Click as fast as you can without breaking the sequence. If you make a mistake, the circle flashes red and you must find the correct one: the clock keeps running.',
    start: 'Start',
    exit: 'Exit without saving',
    field: 'Circle field',
    circle: (label) => `Circle ${label}`,
  },
};

export function TrailMakingView(props: TrailMakingViewProps): JSX.Element {
  const { params, sessionId, startedAt, seed } = props;
  const t = useI18n(TEXT);
  const blocks = useMemo(() => buildBlocks(params, seed, props.practice ?? true), [params, seed, props.practice]);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [reached, setReached] = useState(0); // collegamenti corretti nel blocco corrente
  const [wrong, setWrong] = useState<number | null>(null);
  const runRef = useRef<TrailRun | null>(null);
  const trialsRef = useRef<TrialResult[]>([]);
  const flashRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (flashRef.current) clearTimeout(flashRef.current); }, []);
  const block = blocks[index] as Block;

  function start(): void {
    runRef.current = new TrailRun(block.circles, block.part, block.phase, sessionId, performanceClock.now());
    setReached(0);
    setRunning(true);
  }

  function finishBlock(): void {
    setRunning(false);
    if (index + 1 < blocks.length) {
      setIndex(index + 1);
      return;
    }
    props.onComplete({
      testId: 'trailMaking',
      sessionId,
      startedAt,
      params: { ...params } as unknown as Record<string, unknown>,
      trials: trialsRef.current,
      summary: scoreTrailMaking(trialsRef.current, params.nTargets),
    });
  }

  function click(circleIndex: number): void {
    const run = runRef.current;
    const result = run?.click(circleIndex, performanceClock.now());
    if (!run || !result) return;
    trialsRef.current.push({ ...result, trialIndex: trialsRef.current.length });
    if (result.correct) {
      setReached((n) => n + 1);
      if (run.done) finishBlock();
    } else {
      setWrong(circleIndex);
      if (flashRef.current) clearTimeout(flashRef.current);
      flashRef.current = setTimeout(() => setWrong(null), ERROR_FLASH_MS);
    }
  }

  if (!running) {
    return (
      <StimulusStage>
        <div className="mx-auto max-w-md border border-line bg-surface p-8 text-center">
          <div className="eyebrow">{block.phase === 'practice' ? t.practice : t.test} · {t.part(block.part)}</div>
          <p className="mt-4 text-base text-ink">{t.partText[block.part]}</p>
          <p className="mt-3 text-sm text-muted">
            {t.hint}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button onClick={start}>{t.start}</Button>
            <Button variant="ghost" onClick={props.onAbort}>{t.exit}</Button>
          </div>
        </div>
      </StimulusStage>
    );
  }

  const links = block.circles.slice(0, reached);
  return (
    <StimulusStage
      statusBar={
        <div className="flex items-center justify-between">
          <span>{t.partText[block.part]}</span>
          <span className="tabular-nums">
            {block.phase === 'practice' ? t.practice : t.test} · {t.part(block.part)} · {reached}/{block.circles.length}
          </span>
        </div>
      }
    >
      {/* 600 px sul desktop; sui telefoni il campo si riduce in proporzione (coordinate normalizzate 0–1). */}
      <div className="relative" style={{ width: `min(${FIELD_PX}px, calc(100vw - 32px))`, aspectRatio: '1' }} role="group" aria-label={t.field}>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          {links.slice(1).map((c, i) => (
            <line key={i} x1={(links[i] as TrailCircle).x} y1={(links[i] as TrailCircle).y} x2={c.x} y2={c.y} stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" className="text-accent" />
          ))}
        </svg>
        {block.circles.map((c, i) => (
          <button
            key={i}
            type="button"
            // Il puntatore registra il tempo al contatto (solo tasto primario); Invio/Spazio da tastiera arrivano come click senza puntatore.
            onPointerDown={(e) => { if (e.button === 0) click(i); }}
            onClick={(e) => { if (e.detail === 0) click(i); }}
            aria-label={t.circle(c.label)}
            className={`absolute flex items-center justify-center rounded-full border-2 bg-paper font-semibold text-ink ${
              wrong === i ? 'border-danger text-danger' : i < reached ? 'border-accent bg-accent-soft' : 'border-ink'
            }`}
            style={{ width: `min(${CIRCLE_PX}px, ${CIRCLE_MAX_FRACTION * 100}%)`, aspectRatio: '1', left: `${c.x * 100}%`, top: `${c.y * 100}%`, transform: 'translate(-50%, -50%)' }}
          >
            {c.label}
          </button>
        ))}
      </div>
    </StimulusStage>
  );
}
