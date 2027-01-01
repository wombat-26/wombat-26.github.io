import type {Metadata} from 'next';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {asset, copy, type Lang} from './copy';
import {Contact} from './Contact';
import {Frame} from './Frame';
import {Particles} from './Particles';
import {Year} from './Year';
import {legal, legalPath, owner, type LegalPage} from './legal';

/** Kept out of search results, so that the postal address does not turn up there. */
export const legalMetadata = (lang: Lang, page: LegalPage): Metadata => ({
  title: `${legal[lang][page].title} · ${owner.name}`,
  description: legal[lang][page].intro,
  alternates: {canonical: legalPath[lang][page], languages: {en: legalPath.en[page], de: legalPath.de[page]}},
  robots: {index: false, follow: true},
});

export function Legal({lang, page}: {lang: Lang; page: LegalPage}) {
  const {phone, email, country, noScript} = legal[lang];
  const contact = <Contact name={owner.name} t={{phone, email, country, noScript}} />;
  const t = legal[lang][page];
  return (
    <Frame lang={lang} page={page}>
      <article className="wrap legal">
        <Heading level={1}>{t.title}</Heading>
        <p className="lead">{t.intro}</p>
        {t.sections.map(s => (
          <section key={s.head}>
            <Heading level={2}>{s.head}</Heading>
            {s.text.map(p => <p key={p}>{p}</p>)}
            {s.contact && page === 'privacy' && contact}
            {s.contact && page === 'imprint' && (
              <div className="legal-contact">
                <Particles timed>
                  <div className="frame">
                    <img src={asset('/img/portrait.webp')} alt={owner.name} width={735} height={980} decoding="async" />
                  </div>
                </Particles>
                {contact}
              </div>
            )}
            {s.list && <ul>{s.list.map(item => <li key={item}>{item}</li>)}</ul>}
            {s.links?.map(([label, href]) => (
              <p key={href}><Link href={href} hasUnderline isExternalLink newTabLabel={copy[lang].newTab}>{label}</Link></p>
            ))}
          </section>
        ))}
        {t.date && <p className="legal-date">{t.date}</p>}
        {page === 'privacy' && <p className="legal-date">© <Year built={new Date().getFullYear()} /> {owner.name}</p>}
      </article>
    </Frame>
  );
}
