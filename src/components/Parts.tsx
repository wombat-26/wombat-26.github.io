import type {ReactNode} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {links} from './copy';

export function Head({id, title, level = 2, children}: {id: string; title: string; level?: 1 | 2; children?: ReactNode}) {
  return (
    <header className="head">
      <Heading level={level} id={`${id}-title`}>{title}</Heading>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

/** Turns the first occurrence of each word in `hrefs` into a link. */
function linked(text: string, hrefs: Record<string, string>) {
  const hit = Object.keys(hrefs).find((word) => text.includes(word));
  if (!hit) return text;
  const [before, ...after] = text.split(hit);
  return <>{before}<Link href={hrefs[hit]} hasUnderline>{hit}</Link>{after.join(hit)}</>;
}

/** Term and text in rows. */
export function Facts({rows, hrefs = {}}: {rows: string[][]; hrefs?: Record<string, string>}) {
  return (
    <dl className="facts wide-facts">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{linked(text, hrefs)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Links every "web app" / "Web-App" in a text: the local one to the setup notes, the hosted one to the app. */
export function WebApp({text, newTab}: {text: string; newTab: string}) {
  const parts = text.split(/(web app locally|Web-App lokal|web app|Web-App)/);
  return (
    <>
      {parts.map((part, i) => i % 2 === 0 ? part : (
        <Link key={i} href={/lo[ck]al/.test(part) ? links.converterLocal : links.converterApp} hasUnderline isExternalLink newTabLabel={newTab}>{part}</Link>
      ))}
    </>
  );
}
