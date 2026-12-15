import type {ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Format, Terminal} from '@lucasmarkes/hairline/react';
import {Conversion} from './Conversion';
import {asset, copy, links, type Lang} from './copy';
import {MoonDistance} from './MoonDistance';
import {ClassTable, ProjectTable} from './Tables';

function Head({id, title, children}: {id: string; title: string; children?: ReactNode}) {
  return (
    <header className="head">
      <Heading level={2} id={`${id}-title`}>{title}</Heading>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

function Shot({src, alt, width, height, caption, className}: {
  src: string; alt: string; width: number; height: number; caption?: ReactNode; className?: string;
}) {
  return (
    <figure className={className}>
      <div className="frame">
        <img src={asset(`/img/${src}.webp`)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const home = (lang: Lang) => asset(lang === 'en' ? '/' : '/de/');

export function Site({lang}: {lang: Lang}) {
  const t = copy[lang];
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="wordmark" href={home(lang)}>Matthias Eckardt</a>
          <nav aria-label={t.nav.label}>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a className="nav-cv" href={t.cv}>{t.nav.cv}</a>
            <a href={asset(t.nav.otherHref)} lang={t.nav.otherLang} hrefLang={t.nav.otherLang}>{t.nav.other}</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap hero">
          <div className="hero-text">
            <Heading level={1}>{t.hero.head[0]} <br />{t.hero.head[1]}</Heading>
            <p className="lead">{t.hero.lede}</p>
            <div className="actions">
              <Button label={t.hero.primary} variant="primary" href="#projects" />
              <Button label={t.hero.secondary} href={t.cv} />
            </div>
          </div>
          <figure className="hero-figure">
            <Format label={t.hero.figure} intensity={1} />
            <figcaption>{t.hero.caption}</figcaption>
          </figure>
        </section>

        <section className="wrap" id="projects" aria-labelledby="projects-title">
          <Head id="projects" title={t.index.head} />
          <ProjectTable t={t.index} newTab={t.newTab} />
        </section>

        <section className="band" id="converter" aria-labelledby="converter-title">
          <div className="wrap">
            <Head id="converter" title={t.converter.head}>{t.converter.lead}</Head>
            <Conversion t={t.converter} />
            <div className="actions">
              <Button label={t.converter.primary} href={links.converterApp} {...ext} />
              <Link href={links.converterSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.converter.secondary}</Link>
            </div>
          </div>
        </section>

        <section className="wrap" id="eintracht" aria-labelledby="eintracht-title">
          <Head id="eintracht" title={t.eintracht.head}>{t.eintracht.lead}</Head>
          <div className="phones">
            {t.eintracht.shots.map(([name, caption]) => (
              <Shot key={name} src={`eintracht-${name}-${lang}`} alt="" width={640} height={1391} caption={caption} />
            ))}
          </div>
          <div className="aside-row">
            <div className="actions">
              <Button label={t.eintracht.primary} href={links.eintrachtStore} {...ext} />
              <Link href={links.eintrachtData} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.eintracht.secondary}</Link>
            </div>
            <div className="prose">
              <p>{t.eintracht.data}</p>
              <Text as="p" display="block" color="secondary">{t.eintracht.note}</Text>
            </div>
          </div>
        </section>

        <section className="wrap" id="moon" aria-labelledby="moon-title">
          <Head id="moon" title={t.moon.head} />
          <MoonDistance t={t.moon} locale={t.locale} />
          <div className="moon-app">
            <Shot src="moontoolx" alt={t.moon.alt} width={914} height={706} />
            <div>
              <p className="lead">{t.moon.lead}</p>
              <dl className="facts">
                {t.moon.facts.map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="actions">
                <Button label={t.moon.primary} href={links.moonDownload} {...ext} />
                <Link href={links.moonSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.moon.secondary}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="band band-deep" id="mycologia" aria-labelledby="mycologia-title">
          <div className="wrap">
            <Head id="mycologia" title={t.mycologia.head}>{t.mycologia.lead}</Head>
            <div className="plates">
              <Shot src="plate-12" alt={t.mycologia.plateAlt} width={1200} height={1543}
                caption={<>{t.mycologia.plate[0]} <i lang="la">{t.mycologia.plate[1]}</i></>} />
              <Shot src={`mycologia-lens-${lang}`} alt={t.mycologia.lensAlt} width={1398} height={2034} caption={t.mycologia.lens} />
              <Shot src={`mycologia-herbarium-${lang}`} alt={t.mycologia.herbAlt} width={1398} height={2034} caption={t.mycologia.herb} />
            </div>
            <div className="actions">
              <Link href={links.mycologiaSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.mycologia.secondary}</Link>
            </div>
          </div>
        </section>

        <section className="wrap burst" id="burstmanager" aria-labelledby="burstmanager-title">
          <figure className="burst-figure">
            <Terminal label={t.burst.figure} intensity={0.7} />
          </figure>
          <div>
            <Head id="burstmanager" title={t.burst.head}>{t.burst.lead}</Head>
            <ClassTable t={t.burst} />
            <p className="burst-note">{t.burst.note}</p>
          </div>
        </section>

        <section className="band" id="contact" aria-labelledby="contact-title">
          <div className="wrap close">
            <Head id="contact" title={t.close.head}>{t.close.lead}</Head>
            <div className="actions">
              <Button label={t.close.primary} href={t.cv} />
              <Button label="LinkedIn" href={links.linkedin} {...ext} />
              <Button label="GitHub" href={links.github} {...ext} />
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <p>Matthias Eckardt, {lang === 'en' ? 'Munich' : 'München'}</p>
        <p>{t.colophon}</p>
      </footer>
    </>
  );
}
