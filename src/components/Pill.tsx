'use client';

import {useEffect, useRef, type ReactNode} from 'react';

type Edge = {at: number; speed: number};

/** One step of a spring that pulls an edge towards its goal. */
function pull(edge: Edge, goal: number, stiffness: number, damping: number, dt: number) {
  edge.speed += ((goal - edge.at) * stiffness - edge.speed * damping) * dt;
  edge.at += edge.speed * dt;
}

/**
 * A glass pill behind the selected tab. Its two edges hang on separate springs: the front one
 * hurries ahead and the back one follows, so the pill stretches, thins and settles like a drop.
 */
export function Pill({value, children}: {value: string; children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const edges = useRef<{left: Edge; right: Edge} | null>(null);

  useEffect(() => {
    const box = root.current;
    const drop = pill.current;
    if (!box || !drop) return;
    let frame = 0;
    let last = 0;

    const goal = () => {
      const tab = box.querySelector('[role=tab][aria-selected=true]');
      if (!tab) return null;
      const from = box.getBoundingClientRect().left + box.clientLeft;
      const r = tab.getBoundingClientRect();
      return {left: r.left - from, right: r.right - from};
    };
    const paint = (left: number, right: number, rest: number) => {
      const width = Math.max(24, right - left);
      const stretch = width / rest;
      drop.style.width = `${width}px`;
      // Same volume: longer means thinner, squeezed means thicker.
      drop.style.transform = `translateX(${left}px) scaleY(${Math.min(1.1, Math.max(0.74, stretch ** -0.42)).toFixed(4)})`;
      drop.dataset.on = '';
    };
    const settle = () => {
      const to = goal();
      if (!to) return;
      edges.current = {left: {at: to.left, speed: 0}, right: {at: to.right, speed: 0}};
      paint(to.left, to.right, to.right - to.left);
    };
    const tick = (now: number) => {
      frame = 0;
      const to = goal();
      const e = edges.current;
      if (!to || !e) return;
      const dt = Math.min(0.032, (now - last) / 1000) / 4;
      last = now;
      const forward = to.left + to.right > e.left.at + e.right.at;
      for (let i = 0; i < 4; i++) {
        pull(e.left, to.left, forward ? 150 : 420, forward ? 19 : 29, dt);
        pull(e.right, to.right, forward ? 420 : 150, forward ? 29 : 19, dt);
      }
      const still = [e.left.at - to.left, e.right.at - to.right].every(d => Math.abs(d) < 0.2)
        && Math.abs(e.left.speed) < 4 && Math.abs(e.right.speed) < 4;
      if (still) return settle();
      paint(e.left.at, e.right.at, to.right - to.left);
      frame = requestAnimationFrame(tick);
    };

    if (!edges.current || matchMedia('(prefers-reduced-motion: reduce)').matches) settle();
    else {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    // Fonts and the window can change the tabs' widths.
    const size = new ResizeObserver(() => { if (!frame) settle(); });
    size.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
    };
  }, [value]);

  return (
    <div className="device-switch" ref={root}>
      <span className="pill" ref={pill} aria-hidden="true" />
      {children}
    </div>
  );
}
