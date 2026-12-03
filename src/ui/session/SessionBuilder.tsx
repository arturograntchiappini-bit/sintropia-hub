/**
 * Costruttore di sessione (flusso Ibrido): durata totale → fasi (con durata e
 * distribuzione automatica) → pin "t" collocati per offset RELATIVO alla fase e
 * trascinabili sulla linea temporale. Salva come modello riutilizzabile.
 * @see docs/superpowers/specs/2026-07-07-feature-sessione-design.md
 */
import { useRef, useState } from 'react';
import { Header } from '../components/Header';
import { PageHeading } from '../components/PageHeading';
import { Button } from '../components/Button';
import { BatteryEditor } from './BatteryEditor';
import { SessionTimeline } from './SessionTimeline';
import { DurationInput } from './DurationInput';
import { exportTemplateJson, importTemplateJson } from './storage';
import { triggerDownload } from '../download';
import { testMeta } from '../../i18n/catalog';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import type { Language } from '../../i18n/language';
import {
  makeLocalId,
  phaseSpans,
  phaseIndexAtOffset,
  movePinById,
  distributePhasesEvenly,
  type SessionTemplate,
  type SessionPhase,
  type BatteryItem,
  type TimePin,
} from '../../engine/session/model';

const TEXT: Translations<{
  phaseName: (n: number) => string;
  needName: string;
  needTotal: string;
  needPhase: string;
  phaseDuration: (name: string) => string;
  overAllocated: string;
  needPin: string;
  pinOutside: (name: string) => string;
  needTest: string;
  importFailed: string;
  eyebrow: string;
  title: string;
  exportJson: string;
  importJson: string;
  sessionName: string;
  namePlaceholder: string;
  totalDuration: string;
  timeline: string;
  allocated: (a: string, total: string) => string;
  phasesAndPins: string;
  distribute: string;
  up: string;
  down: string;
  removePhase: string;
  noPins: string;
  pinT: (time: string) => string;
  at: string;
  inPhase: string;
  offsetAria: string;
  emptyBattery: string;
  removePin: string;
  addPin: string;
  addPhase: string;
  save: string;
  cancel: string;
}> = {
  it: {
    phaseName: (n) => `Fase ${n}`,
    needName: 'Assegna un nome alla sessione.',
    needTotal: 'Imposta una durata totale maggiore di zero.',
    needPhase: 'Aggiungi almeno una fase.',
    phaseDuration: (name) => `La fase "${name}" deve avere una durata maggiore di zero.`,
    overAllocated: 'La somma delle durate delle fasi supera la durata totale.',
    needPin: 'Aggiungi almeno un pin "t".',
    pinOutside: (name) => `Un pin della fase "${name}" cade fuori dal suo intervallo temporale.`,
    needTest: 'Ogni pin deve avere almeno un test nella batteria.',
    importFailed: 'Import non riuscito.',
    eyebrow: 'Modalità Sessione',
    title: 'Costruttore sessione',
    exportJson: 'Esporta JSON',
    importJson: 'Importa JSON',
    sessionName: 'Nome della sessione',
    namePlaceholder: 'es. Protocollo affaticamento cognitivo',
    totalDuration: 'Durata totale',
    timeline: 'Linea temporale',
    allocated: (a, total) => `Fasi allocate: ${a} / ${total}`,
    phasesAndPins: 'Fasi e pin',
    distribute: 'Riparti durate equamente',
    up: 'Su',
    down: 'Giù',
    removePhase: 'Elimina fase',
    noPins: 'Nessun pin: clicca sulla timeline o «+ pin».',
    pinT: (time) => `pin t = ${time}`,
    at: 'a',
    inPhase: 'nella fase',
    offsetAria: 'Offset pin nella fase',
    emptyBattery: 'batteria vuota',
    removePin: 'Rimuovi pin',
    addPin: '+ pin "t" in questa fase',
    addPhase: '+ Aggiungi fase',
    save: 'Salva modello',
    cancel: 'Annulla',
  },
  en: {
    phaseName: (n) => `Phase ${n}`,
    needName: 'Give the session a name.',
    needTotal: 'Set a total duration greater than zero.',
    needPhase: 'Add at least one phase.',
    phaseDuration: (name) => `Phase "${name}" must have a duration greater than zero.`,
    overAllocated: 'The phase durations add up to more than the total duration.',
    needPin: 'Add at least one "t" pin.',
    pinOutside: (name) => `A pin in phase "${name}" falls outside its time range.`,
    needTest: 'Every pin must have at least one test in its battery.',
    importFailed: 'Import failed.',
    eyebrow: 'Session mode',
    title: 'Session builder',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    sessionName: 'Session name',
    namePlaceholder: 'e.g. Cognitive fatigue protocol',
    totalDuration: 'Total duration',
    timeline: 'Timeline',
    allocated: (a, total) => `Allocated phases: ${a} / ${total}`,
    phasesAndPins: 'Phases and pins',
    distribute: 'Distribute durations evenly',
    up: 'Up',
    down: 'Down',
    removePhase: 'Delete phase',
    noPins: 'No pins: click the timeline or "+ pin".',
    pinT: (time) => `pin t = ${time}`,
    at: 'at',
    inPhase: 'into the phase',
    offsetAria: 'Pin offset within the phase',
    emptyBattery: 'empty battery',
    removePin: 'Remove pin',
    addPin: '+ "t" pin in this phase',
    addPhase: '+ Add phase',
    save: 'Save template',
    cancel: 'Cancel',
  },
};

interface SessionBuilderProps {
  initial: SessionTemplate | null;
  onSave: (template: SessionTemplate) => void;
  onBack: () => void;
}

const DEFAULT_TOTAL_MS = 30 * 60_000;

function emptyTemplate(language: Language): SessionTemplate {
  return {
    id: makeLocalId('tpl'),
    name: '',
    createdAt: new Date().toISOString(),
    totalMs: DEFAULT_TOTAL_MS,
    phases: [{ id: makeLocalId('ph'), name: TEXT[language].phaseName(1), durationMs: DEFAULT_TOTAL_MS, pins: [] }],
  };
}

function fmtMs(ms: number): string {
  const t = Math.round(ms / 1000);
  return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, '0')}`;
}

/** Errore di validazione, o null se il protocollo è valido. */
export function validateTemplate(t: SessionTemplate, language: Language = 'it'): string | null {
  const x = TEXT[language];
  if (!t.name.trim()) return x.needName;
  if (t.totalMs <= 0) return x.needTotal;
  if (t.phases.length === 0) return x.needPhase;
  for (const p of t.phases) {
    if (p.durationMs <= 0) return x.phaseDuration(p.name);
  }
  const allocated = t.phases.reduce((acc, p) => acc + p.durationMs, 0);
  if (allocated > t.totalMs) return x.overAllocated;
  const pins = t.phases.flatMap((p) => p.pins);
  if (pins.length === 0) return x.needPin;
  const spans = phaseSpans(t);
  for (const s of spans) {
    for (const pin of s.phase.pins) {
      if (pin.offsetMs < s.startMs || pin.offsetMs > s.endMs) {
        return x.pinOutside(s.phase.name);
      }
      if (pin.battery.length === 0) return x.needTest;
    }
  }
  return null;
}

export function SessionBuilder({ initial, onSave, onBack }: SessionBuilderProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const [draft, setDraft] = useState<SessionTemplate>(() =>
    initial ? (JSON.parse(JSON.stringify(initial)) as SessionTemplate) : emptyTemplate(language),
  );
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function update(mut: (d: SessionTemplate) => void): void {
    setDraft((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as SessionTemplate;
      mut(next);
      return next;
    });
  }

  const spans = phaseSpans(draft);
  const allocated = draft.phases.reduce((acc, p) => acc + p.durationMs, 0);
  const overAllocated = allocated > draft.totalMs;

  // --- durata totale ---
  const setTotalMs = (ms: number): void => update((d) => void (d.totalMs = ms));

  // --- fasi ---
  const addPhase = (): void =>
    update((d) => {
      const remaining = Math.max(0, d.totalMs - d.phases.reduce((a, p) => a + p.durationMs, 0));
      d.phases.push({ id: makeLocalId('ph'), name: t.phaseName(d.phases.length + 1), durationMs: remaining, pins: [] });
    });
  const removePhase = (pi: number): void => update((d) => d.phases.splice(pi, 1));
  const renamePhase = (pi: number, name: string): void =>
    update((d) => void ((d.phases[pi] as SessionPhase).name = name));
  const setPhaseDurationMs = (pi: number, ms: number): void =>
    update((d) => void ((d.phases[pi] as SessionPhase).durationMs = ms));
  const movePhase = (pi: number, dir: -1 | 1): void =>
    update((d) => {
      const j = pi + dir;
      if (j < 0 || j >= d.phases.length) return;
      const tmp = d.phases[pi] as SessionPhase;
      d.phases[pi] = d.phases[j] as SessionPhase;
      d.phases[j] = tmp;
    });
  const distributeEvenly = (): void => setDraft((prev) => distributePhasesEvenly(prev));

  // --- pin ---
  const addPin = (pi: number): void =>
    update((d) => {
      const s = phaseSpans(d)[pi];
      const pin: TimePin = { id: makeLocalId('pin'), offsetMs: s ? s.startMs : 0, battery: [] };
      (d.phases[pi] as SessionPhase).pins.push(pin);
      queueMicrotask(() => setSelectedPinId(pin.id));
    });
  /** Crea un pin all'offset assoluto indicato dalla timeline, nella fase che lo contiene. */
  const addPinAt = (offsetMs: number): void =>
    update((d) => {
      const pi = phaseIndexAtOffset(d, offsetMs);
      if (pi < 0) return;
      const pin: TimePin = { id: makeLocalId('pin'), offsetMs, battery: [] };
      (d.phases[pi] as SessionPhase).pins.push(pin);
      queueMicrotask(() => setSelectedPinId(pin.id));
    });
  const removePin = (pi: number, ti: number): void =>
    update((d) => (d.phases[pi] as SessionPhase).pins.splice(ti, 1));
  /** Offset del pin RELATIVO all'inizio della fase (niente aritmetica per l'operatore). */
  const setPinOffsetRelMs = (pi: number, ti: number, relMs: number): void =>
    update((d) => {
      const s = phaseSpans(d)[pi];
      if (!s) return;
      const clamped = Math.max(s.startMs, Math.min(s.endMs, s.startMs + relMs));
      (d.phases[pi] as SessionPhase).pins[ti]!.offsetMs = clamped;
    });
  const setPinBattery = (pi: number, ti: number, battery: BatteryItem[]): void =>
    update((d) => void ((d.phases[pi] as SessionPhase).pins[ti]!.battery = battery));
  /** Trascinamento dal componente timeline (per id stabile): può cambiare fase. */
  const onMovePinFromTimeline = (pinId: string, offsetMs: number): void =>
    setDraft((prev) => movePinById(prev, pinId, offsetMs));

  function doExport(): void {
    triggerDownload(`protocollo_${draft.name || 'senza-nome'}.json`, exportTemplateJson(draft), 'application/json');
  }
  function onImportFile(e: React.ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setDraft(importTemplateJson(String(reader.result), language));
        setImportError(null);
      } catch (err) {
        setImportError(err instanceof Error ? err.message : t.importFailed);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  const error = validateTemplate(draft, language);

  return (
    <div className="touch-targets min-h-full bg-paper">
      <Header />
      <main className="mx-auto max-w-content px-6 py-12">
        <PageHeading
          eyebrow={t.eyebrow}
          title={t.title}
          actions={
            <>
              <Button variant="secondary" onClick={doExport}>{t.exportJson}</Button>
              <Button variant="secondary" onClick={() => fileRef.current?.click()}>{t.importJson}</Button>
              <input ref={fileRef} type="file" accept="application/json" onChange={onImportFile} className="hidden" />
            </>
          }
        />
        {importError && <p className="mt-3 text-sm text-danger">{importError}</p>}

        {/* 1. Nome + durata totale */}
        <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="flex flex-col gap-1">
            <span className="eyebrow">{t.sessionName}</span>
            <input
              value={draft.name}
              onChange={(e) => update((d) => void (d.name = e.target.value))}
              placeholder={t.namePlaceholder}
              className="w-80 rounded-card border border-line px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </label>
          <div className="flex flex-col gap-1">
            <span className="eyebrow">{t.totalDuration}</span>
            <DurationInput valueMs={draft.totalMs} onChange={setTotalMs} ariaPrefix={t.totalDuration} />
          </div>
        </div>

        {/* 2. Timeline interattiva */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <p className="eyebrow text-accent-glow">{t.timeline}</p>
            <span className={`text-xs ${overAllocated ? 'text-danger' : 'text-muted'}`}>
              {t.allocated(fmtMs(allocated), fmtMs(draft.totalMs))}
            </span>
          </div>
          <SessionTimeline
            template={draft}
            editable
            selectedPinId={selectedPinId}
            onSelectPin={(pi, ti) => setSelectedPinId(draft.phases[pi]?.pins[ti]?.id ?? null)}
            onMovePin={onMovePinFromTimeline}
            onAddPinAt={addPinAt}
          />
        </div>

        {/* 3. Fasi */}
        <div className="mt-8 flex items-center justify-between">
          <p className="eyebrow text-accent-glow">{t.phasesAndPins}</p>
          <button onClick={distributeEvenly} className="text-xs text-accent hover:underline">
            {t.distribute}
          </button>
        </div>

        <div className="mt-3 space-y-4">
          {draft.phases.map((phase, pi) => {
            const span = spans[pi];
            const sortedPins = phase.pins
              .map((pin, ti) => ({ pin, ti }))
              .sort((a, b) => a.pin.offsetMs - b.pin.offsetMs);
            return (
              <section key={phase.id} className="rounded-card border border-line">
                {/* Header fase compatto */}
                <div className="flex flex-wrap items-center gap-2 border-b border-line bg-accent-soft/50 px-4 py-2.5">
                  <span className="text-xs text-muted">{pi + 1}.</span>
                  <input
                    value={phase.name}
                    onChange={(e) => renamePhase(pi, e.target.value)}
                    className="min-w-32 flex-1 rounded border border-line px-2 py-1 text-sm font-semibold text-ink focus:border-accent focus:outline-none"
                  />
                  <DurationInput valueMs={phase.durationMs} onChange={(ms) => setPhaseDurationMs(pi, ms)} compact ariaPrefix={language === 'en' ? `Duration ${phase.name}` : `Durata ${phase.name}`} />
                  {span && <span className="text-[11px] text-muted">{fmtMs(span.startMs)}–{fmtMs(span.endMs)}</span>}
                  <span className="ml-auto flex gap-1">
                    <button onClick={() => movePhase(pi, -1)} aria-label={t.up} className="rounded border border-line px-1.5 py-0.5 text-xs text-muted hover:border-accent">↑</button>
                    <button onClick={() => movePhase(pi, 1)} aria-label={t.down} className="rounded border border-line px-1.5 py-0.5 text-xs text-muted hover:border-accent">↓</button>
                    <button onClick={() => removePhase(pi)} aria-label={t.removePhase} className="rounded border border-line px-1.5 py-0.5 text-xs text-danger hover:border-danger">✕</button>
                  </span>
                </div>

                {/* Pin della fase */}
                <div className="space-y-2 px-4 py-3">
                  {sortedPins.length === 0 && (
                    <p className="text-xs text-muted">{t.noPins}</p>
                  )}
                  {sortedPins.map(({ pin, ti }) => {
                    const relMs = pin.offsetMs - (span ? span.startMs : 0);
                    const open = selectedPinId === pin.id;
                    return (
                      <div
                        key={pin.id}
                        className={`rounded-card border ${open ? 'border-accent bg-accent-soft/40' : 'border-line'}`}
                      >
                        {/* Riga compatta del pin */}
                        <div className="flex flex-wrap items-center gap-2 px-3 py-2">
                          <button
                            onClick={() => setSelectedPinId(open ? null : pin.id)}
                            className="flex items-center gap-1.5 text-sm font-medium text-ink"
                            aria-expanded={open}
                          >
                            <span className={`transition-transform ${open ? 'rotate-90' : ''}`}>▸</span>
                            {t.pinT(fmtMs(pin.offsetMs))}
                          </button>
                          <span className="flex flex-wrap items-center gap-1 text-xs text-muted">
                            {t.at}
                            <DurationInput valueMs={relMs} onChange={(ms) => setPinOffsetRelMs(pi, ti, ms)} compact ariaPrefix={t.offsetAria} />
                            <span className="whitespace-nowrap">{t.inPhase}</span>
                          </span>
                          {/* Riepilogo batteria */}
                          <span className="flex flex-wrap items-center gap-1">
                            {pin.battery.length === 0 ? (
                              <span className="text-[11px] text-danger">{t.emptyBattery}</span>
                            ) : (
                              pin.battery.map((b, k) => (
                                <span key={k} className="rounded-sm bg-elevated px-2 py-0.5 text-[11px] text-ink">
                                  {testMeta(b.testId, language).title}
                                </span>
                              ))
                            )}
                          </span>
                          <button onClick={() => removePin(pi, ti)} aria-label={t.removePin} className="ml-auto rounded border border-line px-1.5 py-0.5 text-xs text-danger hover:border-danger">✕</button>
                        </div>
                        {/* Editor batteria (espanso) */}
                        {open && (
                          <div className="border-t border-line px-3 py-3">
                            <BatteryEditor battery={pin.battery} onChange={(b) => setPinBattery(pi, ti, b)} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <button onClick={() => addPin(pi)} className="text-xs text-accent hover:underline">
                    {t.addPin}
                  </button>
                </div>
              </section>
            );
          })}
          <Button variant="secondary" onClick={addPhase}>{t.addPhase}</Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={() => onSave(draft)} disabled={error !== null}>{t.save}</Button>
          <Button variant="ghost" onClick={onBack}>{t.cancel}</Button>
          {error && <span className="w-full text-sm text-muted sm:w-auto">{error}</span>}
        </div>
      </main>
    </div>
  );
}
