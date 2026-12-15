import type {Metadata} from 'next';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {copy, type Lang} from './copy';
import {EmailLink} from './Email';
import {Frame} from './Frame';
import {legal, legalPath, owner, type LegalPage} from './legal';

/** Kept out of search results, so that the postal address does not turn up there. */
export const legalMetadata = (lang: Lang, page: LegalPage): Metadata => ({
  title: `${legal[lang][page].title} · ${owner.name}`,
  description: legal[lang][page].intro,
  robots: {index: false, follow: true},
});

function Contact({lang}: {lang: Lang}) {
  const t = legal[lang];
  return (
    <address>
      <p>{owner.name}<br />{owner.street}<br />{owner.city}<br />{t.country}</p>
      <p>
        {t.phone}: <a href={`tel:${owner.phone.replaceAll(' ', '')}`}>{owner.phone}</a><br />
        {t.email}: <EmailLink />
        <noscript>{t.noScript}</noscript>
      </p>
    </address>
  );
}

export function Legal({lang, page}: {lang: Lang; page: LegalPage}) {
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
            {s.contact && <Contact lang={lang} />}
            {s.list && <ul>{s.list.map(item => <li key={item}>{item}</li>)}</ul>}
            {s.links?.map(([label, href]) => (
              <p key={href}><Link href={href} hasUnderline isExternalLink newTabLabel={copy[lang].newTab}>{label}</Link></p>
            ))}
          </section>
        ))}
        {t.date && <p className="legal-date">{t.date}</p>}
      </article>
    </Frame>
  );
}
