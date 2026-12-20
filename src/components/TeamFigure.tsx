'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';
import {Particles} from './Particles';

/** Far corner and hub (viewBox units): the nearer the pointer is to the hub, the more the tiles fall into order. */
const FAR: [number, number] = [380, 20], HUB: [number, number] = [203, 155];

/**
 * A team as twelve tiles round a hub beside "How I like to work": loose at first, they slide into a tree.
 * Scrolling past brings them into order and lets them go again; a real pointer takes over.
 */
export function TeamFigure({label}: {label: string}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h.settle(stage, {label, intensity: 0.8});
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
        const k = Math.min(1, 1.6 * Math.sin(Math.PI * q)); // in order through the middle of the pass
        h.steer(stage, [FAR[0] + (HUB[0] - FAR[0]) * k, FAR[1] + (HUB[1] - FAR[1]) * k]);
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
