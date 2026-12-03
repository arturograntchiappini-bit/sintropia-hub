import { afterEach, describe, it, expect, vi } from 'vitest';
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

  it('in italiano mostra la frase sulla pratica, non il segnaposto', () => {
    render(<Instructions testId="stroop1" onStart={vi.fn()} onBack={noop} />);
    expect(screen.getByText(/breve pratica con feedback/)).toBeInTheDocument();
    expect(screen.queryByText('{t.practice}')).not.toBeInTheDocument();
  });

  describe('su un dispositivo solo touch', () => {
    const touchOnly = (matches: boolean): void => {
      vi.stubGlobal('matchMedia', (query: string) => ({ matches: matches && query.includes('pointer: coarse'), media: query, addEventListener: noop, removeEventListener: noop }));
    };
    afterEach(() => vi.unstubAllGlobals());

    it('avvisa che i test da tastiera richiedono una tastiera', () => {
      touchOnly(true);
      render(<Instructions testId="stroop1" onStart={vi.fn()} onBack={noop} />);
      expect(screen.getByRole('note')).toHaveTextContent(/tastiera/);
    });

    it('non avvisa per i test che si fanno toccando', () => {
      touchOnly(true);
      render(<Instructions testId="corsi" onStart={vi.fn()} onBack={noop} />);
      expect(screen.queryByRole('note')).not.toBeInTheDocument();
    });

    it('non avvisa con mouse e tastiera', () => {
      touchOnly(false);
      render(<Instructions testId="stroop1" onStart={vi.fn()} onBack={noop} />);
      expect(screen.queryByRole('note')).not.toBeInTheDocument();
    });
  });
});
