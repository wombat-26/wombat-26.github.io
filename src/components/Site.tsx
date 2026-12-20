import type {ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Format, Terminal} from '@lucasmarkes/hairline/react';
import {ConverterFigure} from './ConverterFigure';
import {Conversion} from './Conversion';
import {asset, copy, faqPath, links, type Lang} from './copy';
import {Devices} from './Devices';
import {Email} from './Email';
import {Frame} from './Frame';
import {MatchJson} from './MatchJson';
import {MoonDistance} from './MoonDistance';
import {Particles} from './Particles';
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

export function Site({lang}: {lang: Lang}) {
  const t = copy[lang];
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang}>
        <section className="wrap hero">
          <div className="hero-text">
            <Heading level={1}>{t.hero.head[0]} <br />{t.hero.head[1]}</Heading>
            <p className="lead">{t.hero.lede}</p>
            <div className="actions">
              <Button label={t.hero.primary} variant="primary" href="#projects" />
              <Button label={t.hero.secondary} href={t.cv} />
            </div>
          </div>
          <div className="hero-sample">
            <Conversion t={t.converter} caption={<>{t.hero.sample} <a href="#converter">{t.hero.sampleLink}</a></>} />
          </div>
        </section>

        <section className="wrap" id="projects" aria-labelledby="projects-title">
          <Head id="projects" title={t.index.head} />
          <ProjectTable t={t.index} newTab={t.newTab} />
        </section>

        <section className="band" id="converter" aria-labelledby="converter-title">
          <div className="wrap">
            <div className="converter-intro">
              <div>
                <Head id="converter" title={t.converter.head}>{t.converter.lead}</Head>
                <p className="lead converter-answer">{t.converter.answer} <strong>{t.converter.licence}</strong></p>
                <div className="converter-start">
                  <Button label={t.converter.primary} variant="primary" href={links.converterApp} {...ext} />
                  <p className="converter-server">
                    {t.converter.server[0]}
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
            <div className="actions">
              <Button label={t.converter.primary} href={links.converterApp} {...ext} />
              <Link href={asset(faqPath[lang])} hasUnderline>{t.converter.faqHead}</Link>
              <Link href={links.converterSource} hasUnderline isExternalLink newTabLabel={t.newTab}>{t.converter.secondary}</Link>
            </div>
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
              <Terminal label={t.burst.figure} intensity={0.7} />
            </Particles>
          </figure>
          <div>
            <Head id="burstmanager" title={t.burst.head}>{t.burst.lead}</Head>
            <ClassTable t={t.burst} />
            <p className="burst-note">{t.burst.note}</p>
          </div>
        </section>

        <section className="wrap blog" id="blog" aria-labelledby="blog-title">
          <div>
            <Head id="blog" title={t.blog.head}>{t.blog.lead}</Head>
            <Button label={t.blog.primary} href={links.blog[lang]} />
          </div>
          <figure className="toy-figure">
            <Format label={t.hero.figure} intensity={1} />
            <figcaption>{t.hero.caption}</figcaption>
          </figure>
        </section>

        <section className="band" id="contact" aria-labelledby="contact-title">
          <div className="wrap close">
            <Particles className="portrait">
              <div className="frame">
                <img src={asset('/img/portrait.webp')} alt="Matthias Eckardt" width={735} height={980} loading="lazy" decoding="async" />
              </div>
            </Particles>
            <Head id="contact" title={t.close.head}>{t.close.lead}</Head>
            <div className="actions">
              <Email label={t.close.email} />
              <Button label={t.close.primary} href={t.cv} />
              <Button label="LinkedIn" href={links.linkedin} {...ext} />
              <Button label="GitHub" href={links.github} {...ext} />
            </div>
          </div>
        </section>
    </Frame>
  );
}
