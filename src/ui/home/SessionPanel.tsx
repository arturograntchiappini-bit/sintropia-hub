import { SessionDemo } from './SessionDemo';
import { useI18n, type Translations } from '../../i18n/I18nProvider';

interface SessionPanelProps {
  onOpenSession: () => void;
}

const TEXT: Translations<{
  eyebrow: string;
  title: string;
  lead: string;
  steps: ReadonlyArray<{ title: string; text: string }>;
  open: string;
}> = {
  it: {
    eyebrow: '03 / 05 — Modalità Sessione',
    title: 'Decidi quando far svolgere i test',
    lead: 'La modalità Sessione trasforma un esperimento in un protocollo a tempo: tu stabilisci durata, fasi e istanti precisi, il partecipante deve solo seguire il conto alla rovescia.',
    steps: [
      {
        title: 'Fissa durata e fasi',
        text: 'Scegli quanto dura la sessione e dividila in fasi con un nome: per esempio Baseline, Esposizione, Recupero.',
      },
      {
        title: 'Colloca i pin t',
        text: 'Un pin è un istante preciso in cui il partecipante svolge una batteria: uno o più test, con i parametri che scegli.',
      },
      {
        title: 'Il partecipante aspetta, poi parte',
        text: 'Fuori dai pin vede solo la fase e un conto alla rovescia. Allo scadere suona un avviso, compare «Inizia» e parte la batteria.',
      },
      {
        title: 'Esporti tutto',
        text: 'A fine protocollo scarichi un JSON di sessione e un CSV combinato con fase, pin e test per ogni risposta. Se il browser si chiude, la sessione riprende.',
      },
    ],
    open: 'Apri la modalità sessione',
  },
  en: {
    eyebrow: '03 / 05 — Session mode',
    title: 'Decide when the tests run',
    lead: 'Session mode turns an experiment into a timed protocol: you set the duration, phases and exact moments, and the participant only has to follow the countdown.',
    steps: [
      {
        title: 'Set duration and phases',
        text: 'Choose how long the session lasts and split it into named phases: for example Baseline, Exposure, Recovery.',
      },
      {
        title: 'Place the t pins',
        text: 'A pin is an exact moment when the participant completes a battery: one or more tests, with the parameters you choose.',
      },
      {
        title: 'The participant waits, then starts',
        text: 'Between pins they see only the phase and a countdown. When it runs out an alert sounds, “Start” appears and the battery begins.',
      },
      {
        title: 'Export everything',
        text: 'At the end of the protocol you download a session JSON and a combined CSV with phase, pin and test for every response. If the browser closes, the session resumes.',
      },
    ],
    open: 'Open session mode',
  },
};

/** Pannello "carta" (sfondo chiaro) che copre la scena 3D: cos'è una sessione e come funziona, con una simulazione. */
export function SessionPanel({ onOpenSession }: SessionPanelProps): JSX.Element {
  const t = useI18n(TEXT);
  return (
    <section
      id="sessione"
      aria-labelledby="session-title"
      data-brain-cover
      className="relative z-10 bg-sheet px-6 py-24 text-sheet-ink sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.28em] text-sheet-muted">{t.eyebrow}</p>
        <h2 id="session-title" className="reveal mt-5 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,5.6rem)] font-extrabold uppercase leading-[0.9]">
          {t.title}<span className="text-accent-ink">.</span>
        </h2>
        <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-sheet-muted">
          {t.lead}
        </p>

        <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
          <div>
            <ol className="space-y-7">
              {t.steps.map((step, index) => (
                <li key={step.title} className="reveal grid grid-cols-[2.5rem_1fr] gap-4" style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}>
                  <span className="font-display text-4xl font-extrabold leading-none text-accent-ink">{index + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-wide">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sheet-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <button
              onClick={onOpenSession}
              className="reveal mt-10 inline-flex min-h-[48px] items-center gap-3 bg-sheet-ink px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-sheet transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              {t.open} <span aria-hidden>→</span>
            </button>
          </div>

          <div className="reveal">
            <SessionDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
