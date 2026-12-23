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

/** Turns the first occurrence of each word in `hrefs` into a link; other websites open in a new tab. */
function linked(text: string, hrefs: Record<string, string>, newTab: string): ReactNode {
  const [hit] = Object.keys(hrefs).filter(word => text.includes(word)).sort((a, b) => text.indexOf(a) - text.indexOf(b));
  if (!hit) return text;
  const at = text.indexOf(hit);
  const {[hit]: href, ...rest} = hrefs;
  const external = /^https?:/.test(href) && !href.startsWith('https://quelltext-klartext.de/');
  return (
    <>
      {text.slice(0, at)}
      <Link href={href} hasUnderline {...(external && {isExternalLink: true, newTabLabel: newTab})}>{hit}</Link>
      {linked(text.slice(at + hit.length), rest, newTab)}
    </>
  );
}

/** Term and text in rows. */
export function Facts({rows, hrefs = {}, newTab = ''}: {rows: string[][]; hrefs?: Record<string, string>; newTab?: string}) {
  return (
    <dl className="facts wide-facts">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{linked(text, hrefs, newTab)}</dd>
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
