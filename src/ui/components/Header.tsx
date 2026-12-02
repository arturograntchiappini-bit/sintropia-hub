import { Brand } from './Brand';
import { GitHubButton } from './GitHubLink';
import { LanguageSwitch } from './LanguageSwitch';

/** Barra superiore delle schermate interne: marchio della piattaforma, codice sorgente e lingua. */
export function Header(): JSX.Element {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Brand />
        <div className="flex items-center gap-2">
          <GitHubButton />
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
}
