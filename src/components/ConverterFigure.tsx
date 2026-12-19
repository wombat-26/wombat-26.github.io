import {Exploded} from '@lucasmarkes/hairline/react';
import {Particles} from './Particles';
import type {Copy} from './copy';

/** An app window in layers beside the converter intro: topics, snippets, variables, conditions. */
export function ConverterFigure({t}: {t: Copy['converter']}) {
  return (
    <figure className="converter-figure">
      <Particles>
        <Exploded label={t.figure} intensity={0.8} />
      </Particles>
    </figure>
  );
}
