import type {ReactNode} from 'react';
import {asset, copy, type Lang} from './copy';
import {legal, legalPath, type LegalPage} from './legal';

/** Header and footer, shared by the main page and the legal pages. */
export function Frame({lang, page, children}: {lang: Lang; page?: LegalPage; children: ReactNode}) {
  const t = copy[lang];
  const home = asset(lang === 'en' ? '/' : '/de/');
  const section = (id: string) => (page ? `${home}#${id}` : `#${id}`);
  const other = page ? legalPath[lang === 'en' ? 'de' : 'en'][page] : t.nav.otherHref;
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="wordmark" href={home}>Matthias Eckardt</a>
          <nav aria-label={t.nav.label}>
            <a href={section('projects')}>{t.nav.projects}</a>
            <a href={section('blog')}>{t.nav.blog}</a>
            <a href={section('contact')}>{t.nav.contact}</a>
            <a className="nav-cv" href={t.cv}>{t.nav.cv}</a>
            <a className="nav-lang" href={asset(other)} lang={t.nav.otherLang} hrefLang={t.nav.otherLang}>{t.nav.other}</a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="wrap footer">
        <nav className="footer-legal" aria-label={t.legalNav}>
          {(['imprint', 'privacy'] as const).map(id => (
            <a key={id} href={asset(legalPath[lang][id])} aria-current={page === id ? 'page' : undefined}>{legal[lang][id].title}</a>
          ))}
        </nav>
        <p>{t.colophon}</p>
      </footer>
    </>
  );
}
