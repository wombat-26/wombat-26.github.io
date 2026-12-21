'use client';

import {useEffect, useRef} from 'react';
import {Particles} from './Particles';
import {whenNear} from './lazyHairline';

/** Tour (viewBox units): from a leaf package up through the tree to its root. */
const TOUR: [number, number][] = [[47, 236], [276, 172], [181, 106]];

/**
 * Results in teams as a tree of packages beside "What I have done in teams": touch one and everything
 * that depends on it rises after it. Scrolling past walks the tour once; a real pointer takes over.
 */
export function ResultsFigure({label}: {label: string}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h.rebuild(stage, {label, intensity: 0.8});
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => figure.destroy();

      let hovered = false, frame = 0;
      const enter = () => { hovered = true; };
      const leave = () => { hovered = false; update(); };
      function update() {
        frame = 0;
        if (hovered || !stage) return;
        const r = stage.getBoundingClientRect(), vh = window.innerHeight;
        const p = (vh - r.top) / (vh + r.height); // 0: just below the viewport, 1: just above it
        const q = (p - 0.15) / 0.7;
        if (q <= 0 || q >= 1) return h.steer(stage, null);
        const f = q * (TOUR.length - 1), i = Math.min(TOUR.length - 2, Math.floor(f)), k = f - i;
        h.steer(stage, [TOUR[i][0] + (TOUR[i + 1][0] - TOUR[i][0]) * k, TOUR[i][1] + (TOUR[i + 1][1] - TOUR[i][1]) * k]);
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
  }, [label]);
  return (
    <figure className="team-figure">
      <Particles>
        <div ref={el} style={{aspectRatio: '5 / 4'}} />
      </Particles>
    </figure>
  );
}
