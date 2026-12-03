import { Button } from '../components/Button';
import { instructionsFor } from '../content/instructions';
import type { TestId } from '../../engine/types';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';

const TEXT: Translations<{
  eyebrow: string;
  keys: string;
  start: string;
  back: string;
  science: string;
  practice: string;
  keyboardNeeded: string;
}> = {
  it: {
    eyebrow: 'Istruzioni',
    keys: 'Tasti',
    start: 'Inizia',
    back: '← Torna alla home',
    science: 'Base scientifica del test',
    practice: 'Prima del test vero c’è una breve pratica con feedback, che puoi saltare.',
    keyboardNeeded: 'Questo test si risponde con la tastiera e su questo dispositivo non ne vediamo una. Collega una tastiera o usa un computer: i tempi di reazione al tocco non sono confrontabili con quelli da tastiera.',
  },
  en: {
    eyebrow: 'Instructions',
    keys: 'Keys',
    start: 'Start',
    back: '← Back to home',
    science: 'Scientific background',
    practice: 'Before the actual test there is a short practice with feedback, which you can skip.',
    keyboardNeeded: 'This test is answered with the keyboard, and this device does not seem to have one. Connect a keyboard or use a computer: touch reaction times are not comparable with keyboard ones.',
  },
};

/** Test a cui si risponde toccando o cliccando; tutti gli altri richiedono la tastiera. */
const POINTER_TESTS: ReadonlySet<TestId> = new Set(['corsi', 'wcst', 'trailMaking']);

/** Puntatore principale impreciso (dito): telefoni e tablet. Una tastiera collegata non si può rilevare, l'avviso resta un consiglio. */
function isTouchDevice(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
}

interface InstructionsProps {
  testId: TestId;
  /** Parametri del test: le istruzioni ne seguono il valore (es. il livello n dell'N-Back). */
  params?: Record<string, unknown>;
  onStart: () => void;
  onBack: () => void;
  /** Apre il paper scientifico del test, se disponibile. */
  onOpenScience?: () => void;
}

/** Schermata di istruzioni con schema dei tasti. */
export function Instructions({ testId, params, onStart, onBack, onOpenScience }: InstructionsProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const ins = instructionsFor(testId, params, language);
  return (
    <div className="min-h-full bg-paper">
      <div className="mx-auto flex min-h-full max-w-content flex-col justify-center px-6 py-14">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="page-title mt-3">{ins.title}</h1>
        <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-ink">
          {ins.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {!POINTER_TESTS.has(testId) && isTouchDevice() && (
          <p role="note" className="mt-8 max-w-2xl border border-danger px-6 py-4 text-sm leading-relaxed text-ink">
            {t.keyboardNeeded}
          </p>
        )}
        <div className="mt-8 border border-line bg-accent-soft px-6 py-5">
          <p className="eyebrow mb-3 text-accent-glow">{t.keys}</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-2 font-mono text-sm text-ink">
            {ins.keyHints.map((k, i) => (
              <li key={i}>{k}</li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button onClick={onStart}>{t.start}</Button>
          <Button variant="ghost" onClick={onBack}>
            {t.back}
          </Button>
          {onOpenScience && (
            <Button variant="secondary" onClick={onOpenScience}>
              {t.science}
            </Button>
          )}
        </div>
        <p className="mt-6 text-sm text-muted">{t.practice}</p>
      </div>
    </div>
  );
}
