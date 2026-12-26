import type {Metadata} from 'next';
import {copy, flarePath, links, projectsPath, type Lang} from './copy';

/** Search engines and AI assistants: page metadata and structured data (schema.org). Facts here must also be visible on the page. */
export const origin = 'https://quelltext-klartext.de';
const home: Record<Lang, string> = {en: '/', de: '/de/'};
const languages = {en: home.en, de: home.de, 'x-default': home.en};

export function homeMetadata(lang: Lang): Metadata {
  const {title, shareTitle, description} = copy[lang]; // shareTitle: link cards (LinkedIn etc.)
  const image = {url: `/img/senior-technical-writer-${lang}.png`, width: 1200, height: 630, alt: shareTitle};
  return {
    title,
    description,
    alternates: {canonical: home[lang], languages},
    openGraph: {
      type: 'website', url: home[lang], siteName: 'Matthias Eckardt', title: shareTitle, description, images: [image],
      locale: lang === 'en' ? 'en_GB' : 'de_DE', alternateLocale: lang === 'en' ? 'de_DE' : 'en_GB',
    },
    twitter: {card: 'summary_large_image', title: shareTitle, description, images: [image]},
    robots: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1},
  };
}

/** Link cards for the pages beside the start page. */
export function pageOpenGraph(lang: Lang, path: string, title: string, description: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = {url: `/img/senior-technical-writer-${lang}.png`, width: 1200, height: 630, alt: copy[lang].shareTitle};
  return {
    openGraph: {type: 'website', url: path, siteName: 'Matthias Eckardt', title, description, images: [image], locale: lang === 'en' ? 'en_GB' : 'de_DE'},
    twitter: {card: 'summary_large_image', title, description, images: [image]},
  };
}

/** The projects page: a collection of the apps described in the start page's graph. */
export function projectsData(lang: Lang) {
  const t = copy[lang];
  const url = `${origin}${projectsPath[lang]}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage', '@id': `${url}#page`, url, name: t.projectsPage.title, description: t.projectsPage.seo, inLanguage: lang,
    isPartOf: {'@id': `${origin}/#website`}, author: {'@id': person},
    hasPart: ['converter', 'remargin', 'eintracht', 'moon', 'mycologia', 'burstmanager'].map(id => ({'@id': `${origin}/#${id}`})),
  };
}

/** The converter's own page, with its place in the site. */
export function flareData(lang: Lang) {
  const {converter, flarePage, projectsPage} = copy[lang];
  const url = `${origin}${flarePath[lang]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#page`, url, name: flarePage.title, description: flarePage.seo, inLanguage: lang,
        isPartOf: {'@id': `${origin}/#website`}, author: {'@id': person}, mainEntity: {'@id': `${origin}/#converter`}, breadcrumb: {'@id': `${url}#breadcrumb`},
      },
      {
        '@type': 'SoftwareApplication', '@id': `${origin}/#converter`, name: 'MadCap Converter', description: `${converter.answer} ${converter.licence}`, url,
        applicationCategory: 'DeveloperApplication', operatingSystem: 'Web, macOS, Windows, Linux', installUrl: links.converterApp, sameAs: links.converterSource,
        author: {'@type': 'Person', '@id': person, name: 'Matthias Eckardt', url: `${origin}/`}, offers: free,
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [[projectsPage.title, `${origin}${projectsPath[lang]}`], [flarePage.title, url]]
          .map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item})),
      },
    ],
  };
}

/** Applies to every page; addresses and previews belong to the single page. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{name: 'Matthias Eckardt', url: origin}],
  icons: {icon: [{url: '/img/symbol-64.png', sizes: '64x64', type: 'image/png'}, {url: '/img/symbol-192.png', sizes: '192x192', type: 'image/png'}, {url: '/favicon.ico', sizes: '48x48'}], apple: '/img/symbol-180.png'},
};

const person = `${origin}/#person`;
const free = {'@type': 'Offer', price: 0, priceCurrency: 'EUR'};

export function structuredData(lang: Lang) {
  const t = copy[lang];
  const url = origin + home[lang];
  const what = (id: string) => t.index.rows.find(row => row.id === id)!;
  const app = (id: string, more: object) => ({
    '@type': 'SoftwareApplication', '@id': `${origin}/#${id}`, name: what(id).name, description: what(id).what,
    url: `${origin}${id === 'converter' ? flarePath[lang] : `${projectsPath[lang]}#${id}`}`, author: {'@id': person}, ...more,
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', '@id': person, name: 'Matthias Eckardt', url: `${origin}/`, image: `${origin}/img/portrait.webp`,
        jobTitle: 'Senior Technical Writer', description: t.hero.lede,
        address: {'@type': 'PostalAddress', addressLocality: lang === 'en' ? 'Munich' : 'München', addressCountry: 'DE'},
        knowsAbout: ['Technical writing', 'Docs-as-code', 'Structured content', 'Documentation engineering', 'Information architecture', 'API documentation', 'Developer documentation', 'UX writing', 'Localization', 'Documentation for AI assistants', 'MadCap Flare', 'AsciiDoc', 'Writerside', 'SwiftUI'],
        knowsLanguage: ['de', 'en'],
        sameAs: [links.linkedin, links.github],
      },
      {'@type': 'WebSite', '@id': `${origin}/#website`, name: 'Matthias Eckardt', alternateName: ['Quelltext Klartext', 'quelltext-klartext.de'], url: `${origin}/`, inLanguage: ['en', 'de'], publisher: {'@id': person}},
      {
        '@type': 'ProfilePage', '@id': `${url}#page`, url, name: t.title, description: t.description, inLanguage: lang,
        isPartOf: {'@id': `${origin}/#website`}, mainEntity: {'@id': person},
        // Square, because Google crops the picture beside a search result to a square
        primaryImageOfPage: {'@type': 'ImageObject', url: `${origin}/img/matthias-eckardt.webp`, width: 735, height: 735},
        hasPart: t.index.rows.map(row => ({'@id': `${origin}/#${row.id}`})),
      },
      app('converter', {
        description: `${t.converter.answer} ${t.converter.licence}`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web, macOS, Windows, Linux',
        installUrl: links.converterApp, sameAs: links.converterSource, softwareVersion: '1.2.0', license: 'https://opensource.org/license/isc-license-txt',
        featureList: t.converter.facts.map(([term, text]) => `${term}: ${text}`), offers: free,
      }),
      app('remargin', {applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS', downloadUrl: links.remarginDownload, sameAs: [links.remargin.en, links.remargin.de], softwareVersion: '1.4', softwareRequirements: 'PopClip 2026.7.1 or later', inLanguage: ['en', 'de'], offers: free}),
      app('eintracht', {applicationCategory: 'SportsApplication', operatingSystem: 'iOS, iPadOS', installUrl: links.eintrachtStore, sameAs: links.eintrachtStore, inLanguage: ['de', 'en', 'fr', 'tr'], offers: free}),
      app('moon', {applicationCategory: 'EducationalApplication', operatingSystem: 'macOS 26 or later, tvOS 26 or later', downloadUrl: links.moonDownload, installUrl: links.moonStoreTv[lang], sameAs: [links.moonStoreTv[lang], links.moonSource], license: 'https://www.gnu.org/licenses/gpl-3.0.html', inLanguage: ['en', 'de', 'es', 'fr', 'it', 'nl', 'ja'], offers: free}),
      app('mycologia', {applicationCategory: 'EducationalApplication', operatingSystem: 'iOS, iPadOS', installUrl: links.mycologiaStore[lang], sameAs: [links.mycologiaStore.de, links.mycologiaSource], inLanguage: ['en', 'de']}),
      app('burstmanager', {applicationCategory: 'UtilitiesApplication', operatingSystem: 'macOS', softwareVersion: '1.1.0', creativeWorkStatus: 'Prototype'}),
      {
        '@type': 'BlogPosting', '@id': `${links.blog[lang]}#post`, url: links.blog[lang], headline: t.blog.head, description: t.blog.lead,
        inLanguage: lang, datePublished: '2026-12-20', author: {'@id': person},
      },
      {
        '@type': 'BlogPosting', '@id': `${links.blogManni[lang]}#post`, url: links.blogManni[lang], headline: t.blog.earlierTitle,
        inLanguage: lang, datePublished: '2026-09-14', author: {'@id': person},
      },
    ],
  };
}
