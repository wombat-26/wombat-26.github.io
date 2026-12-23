'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';

/**
 * A metamorphosis beside "Is your team facing this move?": a bookworm of old manuals, a chrysalis and a butterfly
 * with a commit graph in its wings. Scrolling opens the wings, the worm looks at the pointer, and a click sends the butterfly
 * on a round. No particles: so near the end of the page they would never settle.
 */
export function ChangeFigure({label, fly}: {label: string; fly: string}) {
  const el = useRef<HTMLDivElement>(null);
  const takeOff = useRef<() => void>(undefined);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h.morph(stage, {label, intensity: 0.8});
      takeOff.current = () => h.press(stage, [300, 100]);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => figure.destroy();

      let hovered = false, frame = 0;
      const enter = () => { hovered = true; };
      const leave = () => { hovered = false; update(); };
      function update() {
        frame = 0;
        if (hovered || !stage) return;
        const r = stage.getBoundingClientRect(), vh = window.innerHeight;
        const left = document.documentElement.scrollHeight - vh - window.scrollY; // Scroll still to come
        const from = vh - r.height * 0.4; // The figure's top edge when the change starts and when it ends
        const to = Math.max(vh * 0.2, r.top - left);
        const q = Math.min(1, Math.max(0, (from - r.top) / Math.max(1, from - to)));
        h.steer(stage, [400 * q, 160]);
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
    <figure className="converter-figure change-figure">
      <div ref={el} style={{aspectRatio: '5 / 4'}} />
      <button type="button" className="cat-purr" onClick={() => takeOff.current?.()}>{fly}</button>
    </figure>
  );
}
