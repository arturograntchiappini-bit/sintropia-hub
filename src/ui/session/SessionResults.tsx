/**
 * Risultati di sessione: panoramica per fase/t/test + download JSON e CSV.
 * @see docs/superpowers/specs/2026-07-07-feature-sessione-design.md
 */
import { Header } from '../components/Header';
import { PageHeading } from '../components/PageHeading';
import { Button } from '../components/Button';
import { toSessionJson, toSessionCsv, toSessionSummaryCsv, sessionFilename } from '../../engine/session/export';
import { triggerDownload } from '../download';
import { testMeta } from '../../i18n/catalog';
import { metricLabel, metricUnit } from '../../i18n/metricLabels';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import type { TestId } from '../../engine/types';
import type { SessionRun } from '../../engine/session/model';

const TEXT: Translations<{
  partial: string;
  complete: string;
  code: string;
  phase: string;
  test: string;
  firstMetric: string;
  none: string;
  json: string;
  csv: string;
  summary: string;
  back: string;
  note: string;
}> = {
  it: {
    partial: 'Sessione interrotta — dati parziali',
    complete: 'Sessione completata',
    code: 'Codice sessione',
    phase: 'Fase',
    test: 'Test',
    firstMetric: 'Prima metrica',
    none: 'Nessun test completato.',
    json: 'Scarica JSON di sessione',
    csv: 'Scarica CSV combinato',
    summary: 'Scarica riepilogo metriche',
    back: '← Torna al menu',
    note: 'Il CSV combina tutti i trial della sessione con colonne di contesto fase / t / test. Il riepilogo ha una riga per metrica di ogni test. Il JSON contiene il protocollo usato e ogni risultato per esteso.',
  },
  en: {
    partial: 'Session interrupted — partial data',
    complete: 'Session completed',
    code: 'Session code',
    phase: 'Phase',
    test: 'Test',
    firstMetric: 'First metric',
    none: 'No tests completed.',
    json: 'Download session JSON',
    csv: 'Download combined CSV',
    summary: 'Download metrics summary',
    back: '← Back to menu',
    note: 'The CSV combines all trials of the session with phase / t / test context columns. The summary has one row per metric of each test. The JSON contains the protocol used and every result in full.',
  },
};

interface SessionResultsProps {
  run: SessionRun;
  partial?: boolean;
  onExit: () => void;
}

function fmtOffset(ms: number): string {
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, '0')}`;
}

export function SessionResults({ run, partial, onExit }: SessionResultsProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  function downloadJson(): void {
    triggerDownload(sessionFilename(run, 'json'), toSessionJson(run), 'application/json');
  }
  function downloadSummary(): void {
    triggerDownload(sessionFilename(run, 'csv').replace(/.csv$/, '_riepilogo.csv'), toSessionSummaryCsv(run), 'text/csv');
  }
  function downloadCsv(): void {
    triggerDownload(sessionFilename(run, 'csv'), toSessionCsv(run), 'text/csv');
  }

  return (
    <div className="min-h-full bg-paper">
      <Header />
      <main className="mx-auto max-w-content px-6 py-12">
        <PageHeading eyebrow={partial ? t.partial : t.complete} title={run.template.name} />
        <div className="mt-6 inline-flex items-center gap-3 border border-accent bg-accent-soft px-5 py-3">
          <span className="eyebrow">{t.code}</span>
          <span className="font-mono text-base font-medium tracking-wider text-ink">{run.runId}</span>
        </div>

        <div className="panel mt-8 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line">
              <tr>
                <th className="eyebrow px-5 py-3 font-normal">{t.phase}</th>
                <th className="eyebrow px-5 py-3 font-normal">t</th>
                <th className="eyebrow px-5 py-3 font-normal">{t.test}</th>
                <th className="eyebrow px-5 py-3 font-normal">{t.firstMetric}</th>
              </tr>
            </thead>
            <tbody>
              {run.results.length === 0 ? (
                <tr>
                  <td className="px-4 py-3 text-muted" colSpan={4}>
                    {t.none}
                  </td>
                </tr>
              ) : (
                run.results.map((r, i) => {
                  const first = r.result.summary[0];
                  return (
                    <tr key={i} className="border-t border-line">
                      <td className="px-4 py-2 text-ink">{r.phaseName}</td>
                      <td className="px-4 py-2 tabular-nums text-ink">{fmtOffset(r.offsetMs)}</td>
                      <td className="px-4 py-2 text-ink">{testMeta(r.result.testId as TestId, language).title}</td>
                      <td className="px-4 py-2 text-ink">
                        {first ? `${metricLabel(first.label, language)}: ${first.value}${first.unit ? ` ${metricUnit(first.unit, language)}` : ''}` : '—'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={downloadJson}>{t.json}</Button>
          <Button variant="secondary" onClick={downloadCsv}>
            {t.csv}
          </Button>
          <Button variant="secondary" onClick={downloadSummary}>
            {t.summary}
          </Button>
          <Button variant="ghost" onClick={onExit}>
            {t.back}
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted">
          {t.note}
        </p>
      </main>
    </div>
  );
}
