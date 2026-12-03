import { useState } from 'react';
import { REPOSITORY_URL } from '../components/AuthorCard';
import { useI18n, type Translations } from '../../i18n/I18nProvider';

export const RELEASES_URL = `${REPOSITORY_URL}/releases/latest`;
// Relativi: i file sono serviti dallo stesso sito (public/download), così il download parte senza passare da GitHub.
export const INSTALLER_URL = './download/Sintropia-Setup-x64.msi';
export const PORTABLE_URL = './download/Sintropia-Desktop-x64.zip';
export const CHECKSUMS_URL = './download/SHA256SUMS.txt';
const INSTALL_SCRIPT_URL = 'https://raw.githubusercontent.com/arturograntchiappini-bit/sintropia-hub/main/scripts/install.ps1';

/** Con il sito servito in https il comando PowerShell scarica da qui (script e MSI sono in public/); altrimenti da GitHub. */
export function installCommands(siteBase: string | null): ReadonlyArray<{ label: string; command: string }> {
  const powershell = siteBase
    ? `$env:SINTROPIA_BASE_URL='${siteBase}/download'; irm ${siteBase}/install.ps1 | iex`
    : `irm ${INSTALL_SCRIPT_URL} | iex`;
  return [
    { label: 'PowerShell', command: powershell },
    { label: 'Rust (cargo)', command: `cargo install --git ${REPOSITORY_URL} sintropia-desktop` },
  ];
}

export const INSTALL_COMMANDS = installCommands(null);

const TEXT: Translations<{
  copy: string;
  copied: string;
  copyLabel: (label: string) => string;
  eyebrow: string;
  title: string;
  intro: string;
  option1: string;
  option1Text: string;
  option2: string;
  installer: string;
  portable: string;
  requirements: string;
  checksums: string;
  releases: string;
}> = {
  it: {
    copy: 'Copia',
    copied: 'Copiato',
    copyLabel: (label) => `Copia il comando ${label}`,
    eyebrow: 'App per Windows',
    title: 'Sintropia sul tuo computer',
    intro:
      'La stessa dashboard dei test, come programma nativo scritto in Rust: stessi motori, stessi test, nessuna connessione necessaria. I dati restano sul tuo computer. Il programma per ora non è firmato digitalmente (la firma arriverà a breve): Windows può mostrare un avviso di SmartScreen alla prima esecuzione. Il progetto è in sviluppo e sperimentale, molte parti devono ancora essere testate.',
    option1: 'Opzione 1 · dal terminale (consigliata)',
    option1Text: 'Il comando PowerShell scarica l\'installer, verifica lo SHA-256 e installa per utente, senza permessi di amministratore.',
    option2: 'Opzione 2 · scarica l\'installer',
    installer: 'Scarica l\'installer',
    portable: 'Versione portatile (.zip)',
    requirements: 'Windows 10/11 a 64 bit, installazione per utente senza permessi di amministratore.',
    checksums: 'Checksum SHA-256',
    releases: 'Note di rilascio (nuova scheda)',
  },
  en: {
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (label) => `Copy the ${label} command`,
    eyebrow: 'Windows app',
    title: 'Sintropia on your computer',
    intro:
      'The same test dashboard as a native program written in Rust: same engines, same tests, no connection needed. Your data stays on your computer. The program is not digitally signed yet (signing is coming soon): Windows may show a SmartScreen warning on first run. The project is under development and experimental; many parts still need testing.',
    option1: 'Option 1 · from the terminal (recommended)',
    option1Text: 'The PowerShell command downloads the installer, verifies its SHA-256 and installs per user, without administrator rights.',
    option2: 'Option 2 · download the installer',
    installer: 'Download the installer',
    portable: 'Portable version (.zip)',
    requirements: '64-bit Windows 10/11, per-user installation without administrator rights.',
    checksums: 'SHA-256 checksums',
    releases: 'Release notes (new tab)',
  },
};

function currentSiteBase(): string | null {
  if (window.location.protocol !== 'https:') return null;
  return new URL('.', window.location.href).href.replace(/\/$/, '');
}

function CopyableCommand({ label, command }: { label: string; command: string }): JSX.Element {
  const t = useI18n(TEXT);
  const [copied, setCopied] = useState(false);
  function copy(): void {
    void navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }
  return (
    <div className="border border-line bg-paper">
      <div className="flex items-center justify-between border-b border-line py-0 pl-4 pr-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={t.copyLabel(label)}
          className="min-h-[44px] min-w-[44px] px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-glow hover:text-ink"
        >
          {copied ? t.copied : t.copy}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-all px-4 py-3 font-mono text-[12px] leading-relaxed text-ink" tabIndex={0}>
        <code>{command}</code>
      </pre>
    </div>
  );
}

/** App desktop per Windows: stessi motori e stessi test della versione web, per chi preferisce un programma installato. */
export function DesktopDownload(): JSX.Element {
  const t = useI18n(TEXT);
  return (
    <section id="app-desktop" aria-labelledby="desktop-title" className="reveal mt-20 scroll-mt-8 border border-line bg-surface/60 p-6 sm:p-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent-glow">{t.eyebrow}</p>
      <h3 id="desktop-title" className="mt-2 font-display text-4xl font-bold uppercase leading-none tracking-wide text-ink sm:text-5xl">
        {t.title}
      </h3>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        {t.intro}
      </p>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-accent-glow">{t.option1}</p>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {t.option1Text}
      </p>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {installCommands(currentSiteBase()).map((c) => (
          <CopyableCommand key={c.label} {...c} />
        ))}
      </div>
      <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">{t.option2}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <a
          href={INSTALLER_URL}
          className="inline-flex min-h-[48px] items-center gap-3 bg-accent px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-accent-glow"
        >
          {t.installer} <span aria-hidden>↓</span>
        </a>
        <a
          href={PORTABLE_URL}
          className="inline-flex min-h-[48px] items-center border border-line px-6 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-accent"
        >
          {t.portable}
        </a>
      </div>
      <p className="mt-3 font-mono text-[11px] text-muted">
        {t.requirements}{' '}
        <a href={CHECKSUMS_URL} className="underline hover:text-ink">{t.checksums}</a>
        {' · '}
        <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
          {t.releases}
        </a>
      </p>
    </section>
  );
}
