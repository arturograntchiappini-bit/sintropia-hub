import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Settings } from './Settings';
import { Instructions } from './Instructions';
import { I18nProvider } from '../../i18n/I18nProvider';
import { DEFAULTS } from '../../config/defaults';
import { DEFAULT_PREFERENCES } from '../preferences';

const noop = (): void => {};
const settings = (): JSX.Element => <Settings settings={DEFAULTS} prefs={DEFAULT_PREFERENCES} onSave={noop} onBack={noop} />;

describe('Settings', () => {
  it('in inglese mostra testi inglesi e il selettore di lingua', () => {
    render(<I18nProvider initial="en">{settings()}</I18nProvider>);
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByText('Lingua / Language')).toBeInTheDocument();
    expect(screen.getAllByText(/Number of trials/).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('in italiano resta invariato', () => {
    render(settings());
    expect(screen.getByRole('heading', { name: 'Impostazioni' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Salva' })).toBeInTheDocument();
  });
});

describe('Instructions', () => {
  it('segue la lingua', () => {
    render(
      <I18nProvider initial="en">
        <Instructions testId="stroop1" onStart={vi.fn()} onBack={noop} />
      </I18nProvider>,
    );
    expect(screen.getByText('Instructions')).toBeInTheDocument();
    expect(screen.getByText('G = GREEN')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });
});
