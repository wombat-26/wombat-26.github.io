import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {ConverterFigure} from './ConverterFigure';
import {CatFigure} from './CatFigure';
import {Conversion} from './Conversion';
import {asset, copy, faqPath, links, projectsPath, type Lang} from './copy';
import {Email} from './Email';
import {Frame} from './Frame';
import {LazyFigure} from './LazyFigure';
import {Particles} from './Particles';
import {Facts, Head, WebApp} from './Parts';
import {ProjectTable} from './Tables';
import {ResultsFigure} from './ResultsFigure';
import {TeamFigure} from './TeamFigure';

export function Site({lang}: {lang: Lang}) {
  const t = copy[lang];
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang}>
        <section className="wrap hero">
          <div className="hero-text">
            <Heading level={1}>{t.hero.head.join(' ')}</Heading>
            <p className="lead">{t.hero.lede}</p>
            <div className="actions">
              <Button label={t.hero.projects} variant="primary" href="#projects" />
              <Email label={t.hero.primary} />
              <Button label={t.hero.secondary} href={t.cv} />
            </div>
            <p className="hero-news">{t.blog.news} <Link href={links.blog[lang]} hasUnderline>{t.blog.newsTitle}</Link></p>
          </div>
          <div className="hero-sample">
            <Conversion t={t.converter} caption={<>{t.hero.sample} <a href="#flareconverter">{t.hero.sampleLink}</a></>} />
          </div>
        </section>

        <section className="wrap split" id="results" aria-labelledby="results-title">
          <ResultsFigure label={t.results.figure} />
          <div>
            <Head id="results" title={t.results.head} />
            <Facts rows={t.results.rows} />
            <Link href={links.samples[lang]} hasUnderline>{t.results.samples}</Link>
          </div>
        </section>

        <section className="wrap" id="beyond" aria-labelledby="beyond-title">
          <Head id="beyond" title={t.beyond.head}>{t.beyond.lead}</Head>
          <Facts rows={t.beyond.rows} hrefs={{'MadCap Converter': '#flareconverter', 'llms.txt': asset('/llms.txt')}} />
        </section>

        <section className="wrap tools" id="tools" aria-labelledby="tools-title">
          <TeamFigure label={t.tools.figure} />
          <div>
            <Head id="tools" title={t.tools.head}>{t.tools.lead}</Head>
            <Facts rows={t.tools.rows} hrefs={{manni: links.blogManni[lang]}} />
          </div>
        </section>

        <section className="band" id="flareconverter" aria-labelledby="converter-title">
          {/* Old links to #converter still land here. */}
          <span id="converter" />
          <div className="wrap">
            <div className="converter-intro">
              <div>
                <Head id="converter" title={t.converter.head}>{t.converter.lead}</Head>
                <p className="lead converter-answer">{t.converter.answer} <strong>{t.converter.licence}</strong></p>
                <div className="converter-start">
                  <Button label={t.converter.primary} variant="primary" href={links.converterApp} {...ext} />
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
          </div>
        </section>

        <section className="wrap" id="projects" aria-labelledby="projects-title">
          <Head id="projects" title={t.index.head} />
          {(['tools', 'apps'] as const).map(group => (
            <div key={group} className="project-group" id={group === 'tools' ? 'writing-tools' : 'app-projects'}>
              <Heading level={3}>
                <Link href={asset(`${projectsPath[lang]}#${group === 'tools' ? 'converter' : 'eintracht'}`)} hasUnderline>{t.nav[group]}</Link>
              </Heading>
              <ProjectTable t={t.index} group={group} newTab={t.newTab} projects={asset(projectsPath[lang])} />
            </div>
          ))}
        </section>

        <section className="wrap blog" id="blog" aria-labelledby="blog-title">
          <div>
            <Head id="blog" title={t.blog.head}>{t.blog.lead}</Head>
            <Button label={t.blog.primary} variant="primary" href={links.blog[lang]} />
            <p className="blog-earlier">{t.blog.earlier} <Link href={links.blogManni[lang]} hasUnderline>{t.blog.earlierTitle}</Link></p>
            <p className="blog-earlier"><Link href={links.blogIndex[lang]} hasUnderline>{t.blog.all}</Link></p>
          </div>
          <figure className="toy-figure">
            <Particles>
              <LazyFigure name="format" label={t.hero.figure} intensity={1} />
            </Particles>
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
            <CatFigure label={t.close.figure} purr={t.close.purr} />
          </div>
        </section>
    </Frame>
  );
}
