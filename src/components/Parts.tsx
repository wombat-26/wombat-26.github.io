import type {ReactNode} from 'react';
import {Heading} from '@astryxdesign/core/Heading';

export function Head({id, title, level = 2, children}: {id: string; title: string; level?: 1 | 2; children?: ReactNode}) {
  return (
    <header className="head">
      <Heading level={level} id={`${id}-title`}>{title}</Heading>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

/** Term and text in rows. */
export function Facts({rows}: {rows: string[][]}) {
  return (
    <dl className="facts wide-facts">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
