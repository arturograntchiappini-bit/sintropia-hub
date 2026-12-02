/**
 * Schermata "pronti" prima di ogni test della batteria.
 */
import { Button } from '../components/Button';
import { instructionsFor } from '../content/instructions';
import { testMeta } from '../../i18n/catalog';
import { useI18n, useLanguage, type Translations } from '../../i18n/I18nProvider';
import type { TestId } from '../../engine/types';

const TEXT: Translations<{ progress: (index: number, total: number) => string; start: string }> = {
  it: { progress: (i, n) => `Test ${i} di ${n}`, start: 'Inizia il test' },
  en: { progress: (i, n) => `Test ${i} of ${n}`, start: 'Start the test' },
};

interface BatteryReadyProps {
  testId: TestId;
  params?: Record<string, unknown>;
  index: number;
  total: number;
  onStart: () => void;
}

export function BatteryReady({ testId, params, index, total, onStart }: BatteryReadyProps): JSX.Element {
  const t = useI18n(TEXT);
  const { language } = useLanguage();
  const ins = instructionsFor(testId, params, language);
  const title = testMeta(testId, language).title;
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-paper px-6">
      <p className="eyebrow">
        {t.progress(index + 1, total)}
      </p>
      <h1 className="page-title mt-3 text-center">{title}</h1>
      <div className="mt-6 border border-line bg-accent-soft px-6 py-4">
        <ul className="flex flex-wrap gap-x-8 gap-y-1 font-mono text-sm text-ink">
          {ins.keyHints.map((k, i) => (
            <li key={i} className="font-medium">
              {k}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <Button onClick={onStart}>{t.start}</Button>
      </div>
    </div>
  );
}
