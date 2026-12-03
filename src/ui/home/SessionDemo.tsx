import { useEffect, useRef, useState } from 'react';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import {
  DEMO_MINUTES_PER_SECOND,
  DEMO_PHASES,
  DEMO_PINS,
  DEMO_TOTAL_MINUTES,
  demoFrameAt,
  formatClock,
  phaseLabel,
  staticDemoFrame,
  type DemoFrame,
} from './demoTimeline';

const TEXT: Translations<{
  alert: string;
  timeForTests: string;
  upcoming: string;
  start: string;
  running: string;
  finished: string;
  dataReady: string;
  dataFiles: string;
  endIn: string;
  nextIn: string;
  coming: string;
  noMore: string;
  simulation: (perSecond: number) => string;
  example: (minutes: number) => string;
  experimenter: string;
  participant: string;
  phase: string;
  min: string;
}> = {
  it: {
    alert: 'Suona un avviso',
    timeForTests: 'È ora dei test',
    upcoming: 'Batteria in arrivo: ',
    start: 'Inizia',
    running: 'Batteria in corso',
    finished: 'Protocollo concluso',
    dataReady: 'Dati pronti',
    dataFiles: 'JSON di sessione e CSV combinato',
    endIn: 'Fine sessione tra',
    nextIn: 'Prossima batteria tra',
    coming: 'In arrivo: ',
    noMore: 'Nessuna altra batteria',
    simulation: (n) => `Simulazione · ${n} minuti al secondo`,
    example: (n) => `Sessione di esempio · ${n} min`,
    experimenter: 'Cosa imposta lo sperimentatore',
    participant: 'Cosa vede il partecipante',
    phase: 'Fase: ',
    min: 'min',
  },
  en: {
    alert: 'An alert sounds',
    timeForTests: 'Time for the tests',
    upcoming: 'Battery coming up: ',
    start: 'Start',
    running: 'Battery in progress',
    finished: 'Protocol complete',
    dataReady: 'Data ready',
    dataFiles: 'Session JSON and combined CSV',
    endIn: 'Session ends in',
    nextIn: 'Next battery in',
    coming: 'Coming up: ',
    noMore: 'No more batteries',
    simulation: (n) => `Simulation · ${n} minutes per second`,
    example: (n) => `Example session · ${n} min`,
    experimenter: 'What the experimenter sets',
    participant: 'What the participant sees',
    phase: 'Phase: ',
    min: 'min',
  },
};

const TICK_MS = 100;
const percent = (minute: number): number => (minute / DEMO_TOTAL_MINUTES) * 100;

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Avanza la simulazione solo mentre è visibile; con movimento ridotto resta sul fotogramma esplicativo. */
function useDemoFrame(rootRef: React.RefObject<HTMLElement>): DemoFrame {
  const [frame, setFrame] = useState<DemoFrame>(() => (prefersReducedMotion() ? staticDemoFrame() : demoFrameAt(0)));

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;
    let elapsed = 0;
    let timer = 0;
    const run = (): void => {
      let last = performance.now();
      timer = window.setInterval(() => {
        const now = performance.now();
        elapsed += (now - last) / 1000;
        last = now;
        setFrame(demoFrameAt(elapsed));
      }, TICK_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) run();
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [rootRef]);

  return frame;
}

function ParticipantScreen({ frame }: { frame: DemoFrame }): JSX.Element {
  const t = useI18n(TEXT);
  const pin = DEMO_PINS[frame.pinIndex] ?? DEMO_PINS[0];
  const battery = (pin?.tests ?? []).join(' → ');
  if (frame.stage === 'due') {
    return (
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-glow">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-accent-glow" />
          {t.alert}
        </p>
        <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold uppercase leading-none text-ink">{t.timeForTests}</p>
        <p className="mt-3 text-sm text-muted">{t.upcoming}<span className="text-ink">{battery}</span></p>
        <span className="mt-5 inline-flex min-h-[40px] items-center border border-accent px-6 font-mono text-[12px] uppercase tracking-[0.18em] text-accent-glow">{t.start}</span>
      </div>
    );
  }
  if (frame.stage === 'test') {
    return (
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-glow">{t.running}</p>
        <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold uppercase leading-none text-ink">{battery}</p>
        <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-line"><div className="demo-progress h-px w-full bg-accent-glow" /></div>
      </div>
    );
  }
  if (frame.stage === 'done') {
    return (
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-glow">{t.finished}</p>
        <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold uppercase leading-none text-ink">{t.dataReady}</p>
        <p className="mt-3 text-sm text-muted">{t.dataFiles}</p>
      </div>
    );
  }
  return (
    <div className="text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        {frame.pinIndex >= DEMO_PINS.length || frame.completedPins >= DEMO_PINS.length ? t.endIn : t.nextIn}
      </p>
      <p className="mt-2 font-display text-[clamp(3.6rem,9vw,6rem)] font-extrabold leading-none tabular-nums text-ink">{formatClock(frame.countdownSeconds)}</p>
      <p className="mt-2 text-sm text-muted">{frame.completedPins < DEMO_PINS.length ? <>{t.coming}<span className="text-ink">{battery}</span></> : t.noMore}</p>
    </div>
  );
}

/** Simulazione animata e accelerata: linea temporale dello sperimentatore e schermo del partecipante. */
export function SessionDemo(): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const frame = useDemoFrame(rootRef);

  return (
    <div ref={rootRef} className="chamfer bg-sheet-ink p-5 text-ink sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span>{t.simulation(DEMO_MINUTES_PER_SECOND)}</span>
        <span>{t.example(DEMO_TOTAL_MINUTES)}</span>
      </div>

      <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-glow">{t.experimenter}</p>
      <div aria-hidden className="relative mt-4 pb-9 pt-9">
        <div className="relative h-12">
          {DEMO_PHASES.map((phase) => {
            const active = frame.phaseName === phase.name;
            return (
              <div
                key={phase.name}
                className={`absolute top-0 flex h-full flex-col justify-center overflow-hidden border-l px-1.5 transition-colors sm:px-3 duration-300 ${active ? 'border-accent bg-accent/20' : 'border-line bg-elevated/60'}`}
                style={{ left: `${percent(phase.from)}%`, width: `${percent(phase.to - phase.from)}%` }}
              >
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.04em] text-ink sm:tracking-[0.14em]">{phaseLabel(phase.name, language)}</span>
                <span className="truncate font-mono text-[10px] text-muted">{phase.from}–{phase.to} {t.min}</span>
              </div>
            );
          })}
          <div className="absolute -top-2 bottom-0 w-px bg-accent-glow" style={{ left: `${percent(frame.minute)}%`, transition: `left ${TICK_MS}ms linear` }} />
        </div>
        {DEMO_PINS.map((pin, index) => {
          const reached = index < frame.completedPins || (index === frame.pinIndex && frame.stage !== 'wait');
          return (
            <div key={pin.label} className="absolute top-0 -translate-x-1/2" style={{ left: `${percent(pin.minute)}%` }}>
              <div className="flex flex-col items-center">
                <span className={`font-mono text-[12px] ${reached ? 'text-accent-glow' : 'text-ink'}`}>{pin.label}</span>
                <span className={`mt-1 h-2.5 w-2.5 rotate-45 border border-accent-glow ${reached ? 'bg-accent-glow' : 'bg-transparent'}`} />
              </div>
              <span className="absolute left-1/2 top-[88px] -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{t.min} {pin.minute}</span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-glow">{t.participant}</p>
      <div aria-hidden className="mt-4 border border-line bg-paper/60 px-5 py-8">
        <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>{t.phase}<span className="text-ink">{phaseLabel(frame.phaseName, language)}</span></span>
          <span className="tabular-nums">{formatClock(frame.minute * 60)} / {formatClock(DEMO_TOTAL_MINUTES * 60)}</span>
        </div>
        <ParticipantScreen frame={frame} />
      </div>
    </div>
  );
}
