import type {ReactNode} from 'react';
import {asset, copy, links, type Lang} from './copy';
import {legal, legalPath, type LegalPage} from './legal';
import {PrintImages} from './PrintImages';

/** Header and footer, shared by the main page and the legal pages. */
export function Frame({lang, page, other: otherPage, children}: {lang: Lang; page?: LegalPage; other?: string; children: ReactNode}) {
  const t = copy[lang];
  const home = asset(lang === 'en' ? '/' : '/de/');
  const sub = Boolean(page || otherPage); // Not the main page: section links go back to it
  const section = (id: string) => (sub ? `${home}#${id}` : `#${id}`);
  const other = otherPage ?? (page ? legalPath[lang === 'en' ? 'de' : 'en'][page] : t.nav.otherHref);
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="wordmark" href={home}>Matthias Eckardt</a>
          <nav aria-label={t.nav.label}>
            <a href={section('writing-tools')}><span className="nav-long">{t.nav.tools}</span><span className="nav-short">{t.nav.toolsShort}</span></a>
            <a href={section('app-projects')}><span className="nav-long">{t.nav.apps}</span><span className="nav-short">{t.nav.appsShort}</span></a>
            <a href={links.blogIndex[lang]}>{t.nav.blog}</a>
            <a href={section('contact')}>{t.nav.contact}</a>
            <a className="nav-cv" href={t.cv}>{t.nav.cv}</a>
            <a className="nav-lang" href={asset(other)} lang={t.nav.otherLang} hrefLang={t.nav.otherLang}>{t.nav.other}</a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>
      <PrintImages />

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
