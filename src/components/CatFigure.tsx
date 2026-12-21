'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';

/**
 * A British Shorthair on the floor of the contact section. Its head follows the pointer anywhere in the
 * section, and a press on the cat makes it blink slowly. No particles: they would hold it back as a cloud
 * until the very end of the page.
 */
export function CatFigure({label}: {label: string}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    const section = stage?.closest('section');
    if (!stage || !section) return;
    return whenNear(stage, h => {
      const figure = h.cat(stage, {label, intensity: 0.6});
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || stage.contains(e.target as Node)) return; // The figure sees to its own
        const r = stage.getBoundingClientRect();
        h.steer(stage, [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 320]);
      };
      const leave = () => h.steer(stage, null);
      section.addEventListener('pointermove', move);
      section.addEventListener('pointerleave', leave);
      return () => {
        section.removeEventListener('pointermove', move);
        section.removeEventListener('pointerleave', leave);
        figure.destroy();
      };
    });
  }, [label]);
  return (
    <figure className="cat-figure">
      <div ref={el} style={{aspectRatio: '5 / 4'}} />
    </figure>
  );
}
