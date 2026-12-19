'use client';

import {useEffect, useState} from 'react';
import {Exploded, Settle} from '@lucasmarkes/hairline/react';
import {Particles} from './Particles';
import type {Copy} from './copy';

/** A/B preview: ?figure=b shows the second design. Remove the switch once one is chosen. */
export function ConverterFigure({t}: {t: Copy['converter']}) {
  const [variant, setVariant] = useState<'a' | 'b'>('a');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('figure') === 'b') setVariant('b');
  }, []);
  return (
    <figure className="converter-figure">
      <Particles>
        {variant === 'a'
          ? <Settle key="a" label={t.figureSettle} intensity={0.8} />
          : <Exploded key="b" label={t.figureExploded} intensity={0.8} />}
      </Particles>
    </figure>
  );
}
