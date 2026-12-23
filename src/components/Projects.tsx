import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {LazyFigure} from './LazyFigure';
import {ConverterFigure} from './ConverterFigure';
import {asset, copy, faqPath, links, projectsPath, type Lang} from './copy';
import {Devices} from './Devices';
import {DraftCheck} from './DraftCheck';
import {Frame} from './Frame';
import {MatchJson} from './MatchJson';
import {MoonDistance} from './MoonDistance';
import {Particles} from './Particles';
import {Head, WebApp} from './Parts';
import {pageOpenGraph, projectsData} from './seo';
import {ClassTable} from './Tables';

export const projectsMetadata = (lang: Lang): Metadata => ({
  title: `${copy[lang].projectsPage.title} · Matthias Eckardt`,
  description: copy[lang].projectsPage.seo,
  alternates: {canonical: projectsPath[lang], languages: {en: projectsPath.en, de: projectsPath.de, 'x-default': projectsPath.en}},
  robots: {index: true, follow: true, 'max-image-preview': 'large'},
  ...pageOpenGraph(lang, projectsPath[lang], `${copy[lang].projectsPage.title} · Matthias Eckardt`, copy[lang].projectsPage.seo),
});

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

/** The apps and tools on a page of their own, so that the main page stays about the job. */
export function Projects({lang}: {lang: Lang}) {
  const t = copy[lang];
  const home = lang === 'en' ? '/' : '/de/';
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang} other={projectsPath[lang === 'en' ? 'de' : 'en']}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(projectsData(lang)).replaceAll('<', '\\u003c')}} />
        <section className="wrap page-head" aria-labelledby="page-title">
          <Head id="page" level={1} title={t.projectsPage.title}>{t.projectsPage.lead}</Head>
          <Link href={asset(`${home}#projects`)} hasUnderline>{t.projectsPage.back}</Link>
        </section>

        <section className="wrap" id="flareconverter" aria-labelledby="converter-title">
          {/* Old links to #converter still land here. */}
          <span id="converter" />
          <div className="converter-intro">
            <div>
              <Head id="converter" title={t.converter.head}>{t.converter.lead}</Head>
              <p className="lead converter-answer">{t.converter.answer} <strong>{t.converter.licence}</strong></p>
              <div className="converter-start">
                <Button label={t.converter.primary} href={links.converterApp} {...ext} />
                <p className="converter-server">
                  <WebApp text={t.converter.server[0]} newTab={t.newTab} />
                  <Link href={links.converterLocal} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.converter.server[1]}</Link>
                  {t.converter.server[2]}
                  <Link href={links.converterCli} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.converter.server[3]}</Link>
                  {t.converter.server[4]}
                </p>
              </div>
            </div>
            <ConverterFigure t={t.converter} />
          </div>
          <dl className="facts converter-facts">
            {t.converter.facts.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <div className="converter-migration" id="flare-migration">
            <Heading level={3}>{t.converter.migration.head}</Heading>
            {t.converter.migration.text.map((text) => <p key={text}><WebApp text={text} newTab={t.newTab} /></p>)}
            <figure className="converter-vars">
              <figcaption>{t.converter.migration.example}</figcaption>
              <dl>
                {t.converter.migration.rows.map(([format, code]) => (
                  <div key={format}>
                    <dt>{format}</dt>
                    <dd><code>{code}</code></dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
          <div className="actions">
            <Link href={asset(faqPath[lang])} hasUnderline>{t.converter.faqHead}</Link>
            <Link href={links.converterSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.converter.secondary}</Link>
          </div>
        </section>

        <section className="wrap" id="remargin" aria-labelledby="remargin-title">
          <Head id="remargin" title={t.remargin.head}>{t.remargin.lead}</Head>
          <DraftCheck t={t.remargin.demo} />
          <p className="draft-popclip">
            {t.remargin.popclip[0]}
            <Link href={links.popclip} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.remargin.popclip[1]}</Link>
            {t.remargin.popclip[2]}
          </p>
          <div className="draft-start" id="remargin-start">
            <div>
              <Heading level={3}>{t.remargin.startHead}</Heading>
              <ol className="steps">
                {t.remargin.steps.map(([step, text], i) => (
                  <li key={step}>
                    <strong>{step}</strong>
                    {text && (
                      <p>
                        {text.split(/(Setapp)/).map((part, n) => part === 'Setapp'
                          ? <Link key={n} href={links.setapp[lang]} hasUnderline isExternalLink newTabLabel={t.newTab}>{part}</Link>
                          : part)}
                      </p>
                    )}
                    {i === 0 && (
                      <div className="actions">
                        <Button label={t.remargin.getPopclip} href={links.popclipDownload} {...ext} />
                      </div>
                    )}
                    {i === 1 && (
                      <div className="actions">
                        <Button label={t.remargin.primary} href={links.remarginDownload} />
                        <Button label={t.remargin.map} href={links.sentenceMapDownload} />
                      </div>
                    )}
                    {i === 2 && t.remargin.needs.map(([name, before, console, after]) => (
                      <p key={name}>
                        <b>{name}</b>{before}
                        {console && <Link href={links.claudeConsole} hasUnderline isExternalLink newTabLabel={t.newTab}>{console}</Link>}
                        {after}
                      </p>
                    ))}
                  </li>
                ))}
              </ol>
              <Link href={links.remargin[lang]} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.remargin.secondary}</Link>
            </div>
            <dl className="facts">
              {t.remargin.facts.map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap" id="eintracht" aria-labelledby="eintracht-title">
          <Head id="eintracht" title={t.eintracht.head}>{t.eintracht.lead}</Head>
          <Particles className="phones">
            <Devices app="eintracht" shots={t.eintracht.shots} label={t.eintracht.gallery} lang={lang} t={t.gallery} />
          </Particles>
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
          <MatchJson t={t.json} locale={t.locale} />
        </section>

        <section className="wrap" id="moon" aria-labelledby="moon-title">
          <Head id="moon" title={t.moon.head} />
          <MoonDistance t={t.moon} locale={t.locale} />
          <div className="moon-app">
            <Particles>
              <Shot src={`moontoolx-${lang}`} alt={t.moon.alt} width={914} height={706} />
            </Particles>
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
            <Particles className="phones">
              <Devices
                app="mycologia" shots={t.mycologia.shots} label={t.mycologia.gallery} lang={lang} t={t.gallery}
                film={{name: 'film', caption: t.mycologia.film, label: t.mycologia.filmLabel}}
              />
            </Particles>
            <div className="actions">
              <Button label={t.mycologia.primary} href={links.mycologiaStore[lang]} {...ext} />
              <Link href={links.mycologiaSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.mycologia.secondary}</Link>
            </div>
          </div>
        </section>

        <section className="wrap burst" id="burstmanager" aria-labelledby="burstmanager-title">
          <figure className="burst-figure">
            <Particles>
              <LazyFigure name="terminal" label={t.burst.figure} intensity={0.7} />
            </Particles>
          </figure>
          <div>
            <Head id="burstmanager" title={t.burst.head}>{t.burst.lead}</Head>
            <ClassTable t={t.burst} />
            <p className="burst-note">{t.burst.note}</p>
          </div>
        </section>
    </Frame>
  );
}
