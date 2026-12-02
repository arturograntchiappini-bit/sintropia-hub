/**
 * Schermata dei risultati: metriche da trascrivere, ID sessione, export CSV/JSON.
 * @see docs/architettura.md — sezione "Export dei dati"
 */
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { PageHeading } from '../components/PageHeading';
import { toCsv, toJson, exportFilename } from '../../engine/export';
import { toEventsTsv, toHtmlReport, toSummaryCsv, toTrialsCsv, formatFilename } from '../../engine/exportFormats';
import { triggerDownload } from '../download';
import type { TestResult } from '../../engine/types';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import { testMeta } from '../../i18n/catalog';
import { metricLabel, metricUnit } from '../../i18n/metricLabels';

const TEXT: Translations<{
  eyebrow: string;
  sessionCode: string;
  metric: string;
  value: string;
  downloadCsv: string;
  downloadJson: string;
  home: string;
  otherFormats: string;
  download: string;
  downloadNamed: (label: string) => string;
  note: string;
  formats: { intl: [string, string]; summary: [string, string]; events: [string, string]; html: [string, string] };
}> = {
  it: {
    eyebrow: 'Risultati',
    sessionCode: 'Codice sessione',
    metric: 'Metrica',
    value: 'Valore',
    downloadCsv: 'Scarica CSV',
    downloadJson: 'Scarica JSON',
    home: '← Torna alla home',
    otherFormats: 'Altri formati',
    download: 'Scarica',
    downloadNamed: (label) => `Scarica ${label}`,
    note: 'Il CSV contiene una riga per trial (pratica inclusa) con i flag di validazione. Il JSON include anche i parametri usati per questa sessione.',
    formats: {
      intl: ['CSV internazionale', 'virgola e punto decimale: R, Python, Excel inglese'],
      summary: ['Riepilogo metriche (CSV)', 'una riga per metrica, per tabelle pivot e confronti tra sessioni'],
      events: ['Eventi TSV (stile BIDS)', 'onset e tempi in secondi, colonne dei file _events.tsv'],
      html: ['Report HTML', 'pagina leggibile da aprire, stampare o salvare in PDF'],
    },
  },
  en: {
    eyebrow: 'Results',
    sessionCode: 'Session code',
    metric: 'Metric',
    value: 'Value',
    downloadCsv: 'Download CSV',
    downloadJson: 'Download JSON',
    home: '← Back to home',
    otherFormats: 'Other formats',
    download: 'Download',
    downloadNamed: (label) => `Download ${label}`,
    note: 'The CSV has one row per trial (practice included) with the validation flags. The JSON also includes the parameters used for this session.',
    formats: {
      intl: ['International CSV', 'comma separator and decimal point: R, Python, US Excel'],
      summary: ['Metrics summary (CSV)', 'one row per metric, for pivot tables and comparisons across sessions'],
      events: ['Events TSV (BIDS-style)', 'onset and times in seconds, columns of _events.tsv files'],
      html: ['HTML report', 'readable page to open, print or save as PDF'],
    },
  },
};

interface ResultsProps {
  result: TestResult;
  onHome: () => void;
}

export function Results({ result, onHome }: ResultsProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();

  function downloadCsv(): void {
    triggerDownload(exportFilename(result, 'csv'), toCsv(result), 'text/csv');
  }
  function downloadJson(): void {
    triggerDownload(exportFilename(result, 'json'), toJson(result), 'application/json');
  }

  const title = testMeta(result.testId, language).title;
  const otherFormats = [
    { label: t.formats.intl[0], hint: t.formats.intl[1], run: () => triggerDownload(formatFilename(result, 'csv-intl'), toTrialsCsv(result, 'intl'), 'text/csv') },
    { label: t.formats.summary[0], hint: t.formats.summary[1], run: () => triggerDownload(formatFilename(result, 'summary-csv'), toSummaryCsv(result, 'it'), 'text/csv') },
    { label: t.formats.events[0], hint: t.formats.events[1], run: () => triggerDownload(formatFilename(result, 'events-tsv'), toEventsTsv(result), 'text/tab-separated-values') },
    { label: t.formats.html[0], hint: t.formats.html[1], run: () => triggerDownload(formatFilename(result, 'html'), toHtmlReport(result, title, undefined, language), 'text/html') },
  ];

  return (
    <div className="min-h-full bg-paper">
      <Header />
      <main className="mx-auto max-w-content px-6 py-12">
        <PageHeading eyebrow={t.eyebrow} title={title} />

        <div className="mt-6 inline-flex items-center gap-3 border border-accent bg-accent-soft px-5 py-3">
          <span className="eyebrow">{t.sessionCode}</span>
          <span className="font-mono text-base font-medium tracking-wider text-ink">{result.sessionId}</span>
        </div>

        <div className="panel mt-8 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="eyebrow px-5 py-3 font-normal">{t.metric}</th>
                <th className="eyebrow px-5 py-3 font-normal">{t.value}</th>
              </tr>
            </thead>
            <tbody>
              {result.summary.map((m, i) => (
                <tr key={i} className="border-t border-line first:border-t-0">
                  <td className="px-5 py-3 text-ink">{metricLabel(m.label, language)}</td>
                  <td className="px-5 py-3 font-mono tabular-nums text-ink">
                    {m.value}
                    {m.unit ? <span className="text-muted"> {metricUnit(m.unit, language)}</span> : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={downloadCsv}>{t.downloadCsv}</Button>
          <Button variant="secondary" onClick={downloadJson}>
            {t.downloadJson}
          </Button>
          <Button variant="ghost" onClick={onHome}>
            {t.home}
          </Button>
        </div>
        <section aria-labelledby="altri-formati" className="mt-10">
          <h2 id="altri-formati" className="eyebrow">{t.otherFormats}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {otherFormats.map((f) => (
              <li key={f.label} className="panel flex items-center justify-between gap-4 px-4 py-3">
                <div>
                  <div className="text-sm text-ink">{f.label}</div>
                  <div className="text-xs text-muted">{f.hint}</div>
                </div>
                <Button variant="secondary" onClick={f.run} aria-label={t.downloadNamed(f.label)}>{t.download}</Button>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-5 max-w-2xl text-xs leading-relaxed text-muted">
          {t.note}
        </p>
      </main>
    </div>
  );
}
