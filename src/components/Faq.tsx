import type {Metadata} from 'next';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {asset, copy, faqPath, links, type Lang} from './copy';
import {WebApp} from './Parts';
import {Frame} from './Frame';
import {origin, pageOpenGraph} from './seo';

export const faqMetadata = (lang: Lang): Metadata => ({
  title: `${copy[lang].converter.faqHead} · Matthias Eckardt`,
  description: copy[lang].converter.faqSeo,
  alternates: {canonical: faqPath[lang], languages: {en: faqPath.en, de: faqPath.de, 'x-default': faqPath.en}},
  robots: {index: true, follow: true, 'max-snippet': -1},
  ...pageOpenGraph(lang, faqPath[lang], `${copy[lang].converter.faqHead} · Matthias Eckardt`, copy[lang].converter.faqSeo),
});

function faqData(lang: Lang) {
  const t = copy[lang].converter;
  const url = `${origin}${faqPath[lang]}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage', '@id': `${url}#faq`, url, name: t.faqHead, description: t.faqSeo, inLanguage: lang,
    isPartOf: {'@id': `${origin}/#website`}, about: {'@id': `${origin}/#converter`}, author: {'@id': `${origin}/#person`},
    mainEntity: t.faq.map(([question, answer]) => ({'@type': 'Question', name: question, acceptedAnswer: {'@type': 'Answer', text: answer}})),
  };
}

/** The converter questions on a page of their own, so that the main page stays short. */
export function Faq({lang}: {lang: Lang}) {
  const t = copy[lang].converter;
  const home = lang === 'en' ? '/' : '/de/';
  const ext = {target: '_blank', rel: 'noopener noreferrer'} as const;
  return (
    <Frame lang={lang} other={faqPath[lang === 'en' ? 'de' : 'en']}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqData(lang)).replaceAll('<', '\\u003c')}} />
      <article className="wrap legal faq-page">
        <Heading level={1}>{t.faqHead}</Heading>
        <p className="lead">{t.faqLead}</p>
        {/* Native details: the answers stay in the page source, and find in page opens them. */}
        <div className="facts faq-list">
          {t.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p><WebApp text={answer} newTab={copy[lang].newTab} /></p>
            </details>
          ))}
        </div>
        <div className="actions">
          <Button label={t.primary} variant="primary" href={links.converterApp} {...ext} />
          <Link href={asset(`${home}#flareconverter`)} hasUnderline>{t.faqBack}</Link>
        </div>
      </article>
    </Frame>
  );
}
