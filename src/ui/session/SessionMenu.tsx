/**
 * Menu della modalità Sessione: modelli salvati (avvia/modifica/elimina), nuovo
 * protocollo, e ripresa di un run in corso.
 * @see docs/superpowers/specs/2026-07-07-feature-sessione-design.md
 */
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { PageHeading } from '../components/PageHeading';
import { useI18n, type Translations } from '../../i18n/I18nProvider';
import { flattenPins, type SessionTemplate, type SessionRun } from '../../engine/session/model';

const TEXT: Translations<{
  eyebrow: string;
  title: string;
  home: string;
  intro: JSX.Element;
  inProgress: string;
  resume: string;
  saved: string;
  newSession: string;
  emptyTitle: string;
  emptyBody: string;
  counts: (phases: number, pins: number) => string;
  start: string;
  edit: string;
  remove: string;
}> = {
  it: {
    eyebrow: 'Modalità Sessione',
    title: 'Sessione',
    home: '← Home',
    intro: (
      <>
        Un protocollo a tempo: fasi con pin <span className="font-mono text-ink">t</span> in cui somministrare una
        batteria di test. Fuori dai <span className="font-mono text-ink">t</span> il partecipante vede solo la fase e il
        conto alla rovescia.
      </>
    ),
    inProgress: 'Sessione in corso',
    resume: 'Riprendi sessione',
    saved: 'Modelli salvati',
    newSession: '+ Nuova sessione',
    emptyTitle: 'Nessun modello salvato',
    emptyBody: 'Crea il tuo primo protocollo: scegli la durata, aggiungi le fasi e colloca i pin t con le batterie di test.',
    counts: (phases, pins) => `${phases} fasi · ${pins} pin t`,
    start: 'Avvia',
    edit: 'Modifica',
    remove: 'Elimina',
  },
  en: {
    eyebrow: 'Session mode',
    title: 'Session',
    home: '← Home',
    intro: (
      <>
        A timed protocol: phases with <span className="font-mono text-ink">t</span> pins at which a battery of tests is
        administered. Between the <span className="font-mono text-ink">t</span> pins the participant sees only the phase
        and the countdown.
      </>
    ),
    inProgress: 'Session in progress',
    resume: 'Resume session',
    saved: 'Saved templates',
    newSession: '+ New session',
    emptyTitle: 'No saved templates',
    emptyBody: 'Create your first protocol: set the duration, add phases and place t pins with test batteries.',
    counts: (phases, pins) => `${phases} ${phases === 1 ? 'phase' : 'phases'} · ${pins} t ${pins === 1 ? 'pin' : 'pins'}`,
    start: 'Start',
    edit: 'Edit',
    remove: 'Delete',
  },
};

interface SessionMenuProps {
  templates: SessionTemplate[];
  runInProgress: SessionRun | null;
  onNew: () => void;
  onEdit: (t: SessionTemplate) => void;
  onDelete: (id: string) => void;
  onStart: (t: SessionTemplate) => void;
  onResume: () => void;
  onHome: () => void;
}

export function SessionMenu(props: SessionMenuProps): JSX.Element {
  const { templates, runInProgress } = props;
  const t = useI18n(TEXT);
  return (
    <div className="min-h-full bg-paper">
      <Header />
      <main className="mx-auto max-w-content px-6 py-12">
        <PageHeading
          eyebrow={t.eyebrow}
          title={t.title}
          actions={
            <Button variant="secondary" onClick={props.onHome}>
              {t.home}
            </Button>
          }
        >
          {t.intro}
        </PageHeading>

        {runInProgress && !runInProgress.finished && (
          <div className="mt-8 border border-accent bg-accent-soft px-6 py-5">
            <p className="eyebrow text-accent-glow">{t.inProgress}</p>
            <p className="mt-2 text-sm text-ink">
              {runInProgress.template.name} <span className="font-mono text-xs text-muted">({runInProgress.runId})</span>
            </p>
            <div className="mt-4">
              <Button onClick={props.onResume}>{t.resume}</Button>
            </div>
          </div>
        )}

        <div className="mt-12 flex items-center justify-between gap-3 border-b border-line pb-4">
          <h2 className="eyebrow text-accent-glow">{t.saved}</h2>
          <Button onClick={props.onNew}>{t.newSession}</Button>
        </div>

        {templates.length === 0 ? (
          <div className="mt-6 border border-dashed border-line p-8 text-center">
            <p className="font-display text-2xl font-bold uppercase tracking-wide text-ink">{t.emptyTitle}</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
              {t.emptyBody}
            </p>
          </div>
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {templates.map((tpl) => {
              const pins = flattenPins(tpl);
              return (
                <li key={tpl.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div>
                    <p className="font-display text-3xl font-bold uppercase leading-none tracking-wide text-ink">{tpl.name}</p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {t.counts(tpl.phases.length, pins.length)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => props.onStart(tpl)}>{t.start}</Button>
                    <Button variant="secondary" onClick={() => props.onEdit(tpl)}>
                      {t.edit}
                    </Button>
                    <Button variant="ghost" onClick={() => props.onDelete(tpl.id)}>
                      {t.remove}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
