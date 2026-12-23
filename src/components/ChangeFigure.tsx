'use client';

import {useEffect, useRef} from 'react';
import {whenNear} from './lazyHairline';

/** How far the move has come at the end of the scroll: well under way, both sides still standing. */
const END = 0.66;

/**
 * A change in stages beside "Is your team facing this move?": a crooked stack is taken apart, and its slabs travel
 * over steps to a raised platform where they stand in order. Scrolling runs the move; a real pointer takes
 * over, left is before and right is after. No particles: so near the end of the page they would never settle.
 */
export function ChangeFigure({label}: {label: string}) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = el.current;
    if (!stage) return;
    return whenNear(stage, h => {
      const figure = h.shift(stage, {label, intensity: 0.6});
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => figure.destroy();

      let hovered = false, frame = 0, back = 0;
      const enter = () => { clearTimeout(back); hovered = true; };
      // The figure lets go in a timer of its own (mouse 0 ms, touch 1400 ms): return to the scroll state after it
      const leave = (e: PointerEvent) => {
        hovered = false;
        clearTimeout(back);
        back = window.setTimeout(update, e.pointerType === 'mouse' ? 0 : 1450);
      };
      function update() {
        frame = 0;
        if (hovered || !stage) return;
        const r = stage.getBoundingClientRect(), vh = window.innerHeight;
        const left = document.documentElement.scrollHeight - vh - window.scrollY; // Scroll still to come
        const from = vh - r.height * 0.4; // The figure's top edge when the change starts and when it ends
        const to = Math.max(vh * 0.2, r.top - left);
        const q = END * Math.min(1, Math.max(0, (from - r.top) / Math.max(1, from - to)));
        h.steer(stage, [40 + 320 * q, 160]);
      }
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
      stage.addEventListener('pointerenter', enter);
      stage.addEventListener('pointerleave', leave);
      window.addEventListener('scroll', onScroll, {passive: true});
      window.addEventListener('resize', onScroll);
      update();
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(back);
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
    </figure>
  );
}
