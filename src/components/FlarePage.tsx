import type {Metadata} from 'next';
import {Button} from '@astryxdesign/core/Button';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {ChangeFigure} from './ChangeFigure';
import {Conversion} from './Conversion';
import {ConverterFigure} from './ConverterFigure';
import {asset, copy, faqPath, flarePath, links, projectsPath, type Lang} from './copy';
import {Email} from './Email';
import {Frame} from './Frame';
import {Facts, Head, WebApp} from './Parts';
import {flareData, pageOpenGraph} from './seo';

export const flareMetadata = (lang: Lang): Metadata => {
  const {title, seo} = copy[lang].flarePage;
  return {
    title: `${title} · Matthias Eckardt`,
    description: seo,
    alternates: {canonical: flarePath[lang], languages: {en: flarePath.en, de: flarePath.de, 'x-default': flarePath.en}},
    robots: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1},
    ...pageOpenGraph(lang, flarePath[lang], `${title} · Matthias Eckardt`, seo),
  };
};

const command = `git clone https://github.com/wombat-26/madcap-converter
cd madcap-converter
npm install
npx tsx src/flare2adoc/cli.ts \\
  "/path/to/Flare Project" out --validate`;

/** Text with `code` in backticks. */
const coded = (text: string) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

/** MadCap Converter on a page of its own, for people who search for a way out of Flare. */
export function FlarePage({lang}: {lang: Lang}) {
  const {converter: c, flarePage: t, newTab, cv, close} = copy[lang];
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang} other={flarePath[lang === 'en' ? 'de' : 'en']}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(flareData(lang)).replaceAll('<', '\\u003c')}} />
      <section className="wrap flare-intro" aria-labelledby="page-title">
        <div className="converter-intro">
          <div>
            <Head id="page" level={1} title={t.head}>{c.answer} <strong>{c.licence}</strong></Head>
            <div className="converter-start">
              <Button label={c.primary} variant="primary" href={links.converterApp} {...ext} />
              <p className="converter-server">
                <WebApp text={c.server[0]} newTab={newTab} />
                <Link href={links.converterLocal} hasUnderline isExternalLink newTabLabel={newTab}>{c.server[1]}</Link>
                {c.server[2]}
                <Link href="#command-line" hasUnderline>{c.server[3]}</Link>
                {c.server[4]}
              </p>
            </div>
          </div>
          <ConverterFigure t={c} />
        </div>
      </section>

      <section className="wrap" id="sample" aria-labelledby="sample-title">
        <Head id="sample" title={t.sampleHead} />
        <Conversion t={c} caption={c.caption} />
      </section>

      <section className="wrap" id="mapping" aria-labelledby="mapping-title">
        <Head id="mapping" title={t.mapHead} />
        <table className="flare-map">
          <thead>
            <tr>{t.mapCols.map(col => <th key={col} scope="col">{col}</th>)}</tr>
          </thead>
          <tbody>
            {t.map.map(([term, asciidoc, writerside]) => (
              <tr key={term}>
                <th scope="row">{term}</th>
                <td data-label="AsciiDoc">{coded(asciidoc)}</td>
                <td data-label="Writerside">{coded(writerside)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="wrap" id="steps" aria-labelledby="steps-title">
        <Head id="steps" title={t.stepsHead} />
        <div className="flare-steps">
          <div>
            <ol className="steps">
              {t.steps.map(([step, text]) => <li key={step}><strong>{step}</strong><p>{text}</p></li>)}
            </ol>
            <div className="actions">
              <Button label={c.primary} variant="primary" href={links.converterApp} {...ext} />
            </div>
          </div>
          <div id="command-line">
            <Heading level={3}>{t.cliHead}</Heading>
            <p>{t.cli}</p>
            <CodeBlock code={command} language="bash" hasLanguageLabel={false} hasCopyButton={false} size="sm" width="100%" />
            <p>
              {coded(t.cliNote[0])}
              <Link href={links.converterCli} hasUnderline isExternalLink newTabLabel={newTab}>{t.cliNote[1]}</Link>
              {t.cliNote[2]}
            </p>
          </div>
        </div>
      </section>

      <section className="wrap" id="variables" aria-labelledby="variables-title">
        <Head id="variables" title={c.migration.head} />
        <div className="flare-variables">
          <div className="converter-migration">
            {c.migration.text.map(text => <p key={text}><WebApp text={text} newTab={newTab} /></p>)}
          </div>
          <figure className="converter-vars">
            <figcaption>{c.migration.example}</figcaption>
            <dl>
              {c.migration.rows.map(([format, code]) => (
                <div key={format}>
                  <dt>{format}</dt>
                  <dd><code>{code}</code></dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      <section className="wrap" id="limits" aria-labelledby="limits-title">
        <Head id="limits" title={t.limitsHead}>{t.limitsLead}</Head>
        <Facts rows={t.limits} />
        <div className="flare-test">
          <Heading level={3}>{t.testHead}</Heading>
          {t.test.map(text => <p key={text}>{text}</p>)}
        </div>
        <div className="actions">
          <Link href={links.blog[lang]} hasUnderline>{t.why}</Link>
          <Link href={asset(faqPath[lang])} hasUnderline>{c.faqHead}</Link>
          <Link href={links.converterSource} hasUnderline isExternalLink newTabLabel={newTab}>{c.secondary}</Link>
          <Link href={asset(projectsPath[lang])} hasUnderline>{t.all}</Link>
        </div>
      </section>

      <section className="band" id="move" aria-labelledby="move-title">
        <div className="wrap flare-close">
          <div>
            <Head id="move" title={t.closeHead}>{t.close}</Head>
            <div className="actions">
              <Button label={close.primary} variant="primary" href={cv} />
              <Email label={close.email} />
            </div>
          </div>
          <ChangeFigure label={t.closeFigure} />
        </div>
      </section>
    </Frame>
  );
}
