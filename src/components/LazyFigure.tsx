'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';

/** A hairline figure (format or terminal) that loads its engine only when it comes near the viewport. */
export function LazyFigure({name, label, intensity}: {name: 'format' | 'terminal'; label: string; intensity: number}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h[name](stage, {label, intensity});
      return () => figure.destroy();
    });
  }, [name, label, intensity]);
  return <div ref={el} style={{aspectRatio: '5 / 4'}} />;
}
