'use client';

import {useEffect, useRef} from 'react';
import {help} from '@/vendor/hairline/index.js';
import {Particles} from './Particles';
import type {Copy} from './copy';

/** An online help page in layers beside the converter intro: window, contents, topic, breadcrumbs. */
export function ConverterFigure({t}: {t: Copy['converter']}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!el.current) return;
    const figure = help(el.current, {label: t.figure, intensity: 0.8});
    return () => figure.destroy();
  }, [t.figure]);
  return (
    <figure className="converter-figure">
      <Particles>
        <div ref={el} style={{aspectRatio: '5 / 4'}} />
      </Particles>
    </figure>
  );
}
