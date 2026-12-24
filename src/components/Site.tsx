import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {ConverterFigure} from './ConverterFigure';
import {CatFigure} from './CatFigure';
import {Conversion} from './Conversion';
import {asset, copy, faqPath, flarePath, links, projectsPath, type Lang} from './copy';
import {Email} from './Email';
import {Frame} from './Frame';
import {LazyFigure} from './LazyFigure';
import {Particles} from './Particles';
import {Facts, Head} from './Parts';
import {ProjectTable} from './Tables';
import {ResultsFigure} from './ResultsFigure';
import {StructureFigure} from './StructureFigure';
import {TeamFigure} from './TeamFigure';

export function Site({lang}: {lang: Lang}) {
  const t = copy[lang];
  const converterPage = asset(flarePath[lang]);
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang}>
        <section className="wrap hero">
          <div className="hero-text">
            <Heading level={1}>{t.hero.head.join(' ')}</Heading>
            <p className="lead">{t.hero.lede}</p>
            <div className="actions">
              <Button label={t.hero.secondary} variant="primary" href={t.cv} />
              <Button label={t.hero.projects} href="#projects" />
              <Email label={t.hero.primary} />
            </div>
            <p className="hero-news">{t.blog.news} <Link href={links.blog[lang]} hasUnderline>{t.blog.newsTitle}</Link></p>
          </div>
          <div className="hero-sample">
            <Conversion t={t.converter} caption={<>{t.hero.sample} <a href="#flareconverter">{t.hero.sampleLink}</a></>} />
          </div>
        </section>

        <section className="band" id="structured-content" aria-labelledby="structured-content-title">
          <div className="wrap structure-intro">
            <Head id="structured-content" title={t.structure.head}>{t.structure.lead}</Head>
            <StructureFigure t={t.structure} />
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
          <Facts rows={t.beyond.rows} hrefs={{'MadCap Converter': converterPage, 'llms.txt': asset('/llms.txt')}} />
        </section>

        <section className="wrap tools" id="tools" aria-labelledby="tools-title">
          <TeamFigure label={t.tools.figure} />
          <div>
            <Head id="tools" title={t.tools.head}>{t.tools.lead}</Head>
            <div className="quote-panel">
              <blockquote className="lead tools-gain">
                {t.tools.gain}
                <footer>Matthias Eckardt</footer>
              </blockquote>
            </div>
            <Facts rows={t.tools.rows} hrefs={{Vale: links.vale, manni: links.blogManni[lang]}} newTab={t.newTab} />
          </div>
        </section>

        <section className="band" id="flareconverter" aria-labelledby="converter-title">
          {/* Old links to #converter still land here. */}
          <span id="converter" />
          <div className="wrap">
            <div className="converter-intro">
              <div>
                <Head id="converter" title={t.converter.head}>{t.converter.answer} {t.converter.licence}</Head>
                <div className="actions">
                  <Button label={t.converter.primary} variant="primary" href={links.converterApp} {...ext} />
                  <Link href={converterPage} hasUnderline>{t.converter.more}</Link>
                  <Link href={asset(faqPath[lang])} hasUnderline>{t.converter.faqHead}</Link>
                </div>
              </div>
              <ConverterFigure t={t.converter} />
            </div>
          </div>
        </section>

        <section className="wrap" id="projects" aria-labelledby="projects-title">
          <Head id="projects" title={t.index.head} />
          {(['tools', 'apps'] as const).map(group => (
            <div key={group} className="project-group" id={group === 'tools' ? 'writing-tools' : 'app-projects'}>
              <Heading level={3}>
                <Link href={asset(`${projectsPath[lang]}${group === 'tools' ? '' : '#eintracht'}`)} hasUnderline>{t.nav[group]}</Link>
              </Heading>
              <ProjectTable t={t.index} group={group} newTab={t.newTab} projects={asset(projectsPath[lang])} converter={converterPage} />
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
