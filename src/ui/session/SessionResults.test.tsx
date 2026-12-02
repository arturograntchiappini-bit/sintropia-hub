import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SessionResults } from './SessionResults';
import { I18nProvider } from '../../i18n/I18nProvider';
import type { SessionRun } from '../../engine/session/model';
import type { TestResult } from '../../engine/types';

function result(testId: TestResult['testId']): TestResult {
  return {
    testId,
    sessionId: 'S-AAAA-1000',
    startedAt: '2026-07-07T10:00:00.000Z',
    params: {},
    trials: [],
    summary: [{ label: 'Accuratezza', value: 92, unit: '%' }],
  };
}

function run(): SessionRun {
  return {
    runId: 'S-AAAA-1000',
    template: { id: 't', name: 'Protocollo affaticamento', createdAt: '', totalMs: 0, phases: [] },
    startedAtEpoch: 1,
    startedAtIso: '2026-07-07T10:00:00.000Z',
    completedPinIds: ['pin-a'],
    finished: true,
    results: [
      { phaseId: 'p1', phaseName: 'Baseline', pinId: 'pin-a', offsetMs: 0, indexInBattery: 0, result: result('stroop1') },
    ],
  };
}

function withLabel(r: SessionRun): SessionRun {
  const first = r.results[0];
  if (first) first.result.summary = [{ label: 'Accuratezza complessiva', value: 92, unit: '%' }];
  return r;
}

describe('SessionResults', () => {
  beforeEach(() => {
    globalThis.URL.createObjectURL = vi.fn(() => 'blob:mock');
    globalThis.URL.revokeObjectURL = vi.fn();
  });

  it('mostra nome, codice e la riga di risultato', () => {
    render(<SessionResults run={run()} onExit={vi.fn()} />);
    expect(screen.getByText('Protocollo affaticamento')).toBeInTheDocument();
    expect(screen.getByText('S-AAAA-1000')).toBeInTheDocument();
    expect(screen.getByText('Baseline')).toBeInTheDocument();
    expect(screen.getByText(/Accuratezza: 92/)).toBeInTheDocument();
  });

  it('scarica il JSON di sessione', () => {
    render(<SessionResults run={run()} onExit={vi.fn()} />);
    screen.getByText('Scarica JSON di sessione').click();
    expect(globalThis.URL.createObjectURL).toHaveBeenCalledOnce();
  });

  it('in inglese traduce etichette e metriche ma non i nomi inseriti', () => {
    render(
      <I18nProvider initial="en">
        <SessionResults run={withLabel(run())} onExit={vi.fn()} />
      </I18nProvider>,
    );
    expect(screen.getByText('Protocollo affaticamento')).toBeInTheDocument();
    expect(screen.getByText('Session code')).toBeInTheDocument();
    expect(screen.getByText(/Overall accuracy: 92/)).toBeInTheDocument();
  });
});
