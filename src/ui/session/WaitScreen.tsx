/**
 * Schermata di attesa tra i pin: fase corrente, avanzamento, countdown alla
 * prossima batteria e test in arrivo. Allo scadere mostra l'alert e "Inizia".
 * @see docs/superpowers/specs/2026-07-07-feature-sessione-design.md
 */
import { Button } from '../components/Button';
import { testMeta } from '../../i18n/catalog';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import type { TestId } from '../../engine/types';
import type { SessionState } from '../../engine/session/model';

const TEXT: Translations<{
  phase: string;
  session: (elapsed: string, total: string, position: number, count: number) => string;
  exit: string;
  due: string;
  incoming: string;
  start: string;
  nextIn: string;
  upcoming: string;
  away: string;
}> = {
  it: {
    phase: 'Fase:',
    session: (e, t, p, n) => `Sessione ${e} / ${t} · batteria ${p} di ${n}`,
    exit: 'Esci',
    due: 'È ora dei test',
    incoming: 'Batteria in arrivo:',
    start: 'Inizia',
    nextIn: 'Prossima batteria tra',
    upcoming: 'In arrivo:',
    away: 'Puoi allontanarti: un avviso sonoro ti richiamerà quando è il momento dei test.',
  },
  en: {
    phase: 'Phase:',
    session: (e, t, p, n) => `Session ${e} / ${t} · battery ${p} of ${n}`,
    exit: 'Exit',
    due: 'Time for the tests',
    incoming: 'Upcoming battery:',
    start: 'Start',
    nextIn: 'Next battery in',
    upcoming: 'Coming up:',
    away: 'You can step away: a sound alert will call you back when it is time for the tests.',
  },
};

interface WaitScreenProps {
  state: SessionState;
  elapsedMs: number;
  totalMs: number;
  onStart: () => void;
  onExit: () => void;
}

function fmt(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function WaitScreen({ state, elapsedMs, totalMs, onStart, onExit }: WaitScreenProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const upcoming = state.upcomingTests.map((id) => testMeta(id as TestId, language).title).join(' → ');

  return (
    <div className="fixed inset-0 flex flex-col bg-paper">
      <div className="flex items-center justify-between border-b border-line px-6 py-3 text-sm">
        <span className="text-muted">
          {t.phase} <span className="font-medium text-ink">{state.currentPhaseName}</span>
        </span>
        <span className="tabular-nums text-muted">
          {t.session(fmt(elapsedMs), fmt(totalMs), Math.min(state.positionIndex + 1, state.total), state.total)}
        </span>
        <button onClick={onExit} className="text-xs text-muted hover:text-ink">
          {t.exit}
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center">
        {state.due ? (
          <div className="text-center">
            <div className="font-display text-[clamp(3.5rem,10vw,6.5rem)] font-extrabold uppercase leading-none text-accent-glow">{t.due}</div>
            <p className="mt-3 text-muted">{t.incoming}</p>
            <p className="mt-1 text-lg font-medium text-ink">{upcoming}</p>
            <div className="mt-8">
              <Button onClick={onStart}>{t.start}</Button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="eyebrow">{t.nextIn}</p>
            <div className="mt-3 font-display text-[clamp(6rem,22vw,13rem)] font-extrabold leading-none tabular-nums text-ink">{fmt(state.countdownMs)}</div>
            <p className="mt-6 text-muted">{t.upcoming}</p>
            <p className="mt-1 text-base font-medium text-ink">{upcoming}</p>
            <p className="mt-8 max-w-md text-xs text-muted">
              {t.away}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
