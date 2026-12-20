'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';
import {Particles} from './Particles';
import type {Copy} from './copy';

/**
 * An online help page in layers beside the converter intro: window, contents, topic, breadcrumbs.
 * Scrolling past runs it once: the layers open, the pointer walks up through them, and they close again.
 * A real pointer on the figure takes over.
 */
export function ConverterFigure({t}: {t: Copy['converter']}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h.help(stage, {label: t.figure, intensity: 0.8});
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => figure.destroy();

      let hovered = false, frame = 0;
      const enter = () => { hovered = true; };
      const leave = () => { hovered = false; update(); };
      function update() {
        frame = 0;
        if (hovered || !stage) return;
        const r = stage.getBoundingClientRect(), vh = window.innerHeight;
        const p = (vh - r.top) / (vh + r.height); // 0: just below the viewport, 1: just above it
        if (p <= 0 || p >= 1) return h.steer(stage, null);
        const open = Math.sin(Math.PI * Math.min(1, Math.max(0, (p - 0.1) / 0.8)));
        h.steer(stage, [60 + 280 * open, 250 - 170 * p]);
      }
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
      stage.addEventListener('pointerenter', enter);
      stage.addEventListener('pointerleave', leave);
      window.addEventListener('scroll', onScroll, {passive: true});
      window.addEventListener('resize', onScroll);
      update();
      return () => {
        cancelAnimationFrame(frame);
        stage.removeEventListener('pointerenter', enter);
        stage.removeEventListener('pointerleave', leave);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        figure.destroy();
      };
    });
  }, [t.figure]);
  return (
    <figure className="converter-figure">
      <Particles>
        <div ref={el} style={{aspectRatio: '5 / 4'}} />
      </Particles>
    </figure>
  );
}
