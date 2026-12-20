'use client';

import {useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import {IconButton} from '@astryxdesign/core/IconButton';
import type {Copy} from './copy';

const Chevron = ({d}: {d: string}) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Which way a click turns the row: the outer thirds of its visible part do. The film and the captions keep their own clicks. */
function side(event: MouseEvent<HTMLElement>): 1 | -1 | 0 {
  if ((event.target as Element).closest('video, figcaption, button')) return 0;
  const row = event.currentTarget.getBoundingClientRect();
  const at = (event.clientX - row.left) / row.width;
  return at < 1 / 3 ? -1 : at > 2 / 3 ? 1 : 0;
}

/**
 * A row of figures that scrolls sideways. The arrows appear only when the row is wider than the page.
 * A click or tap on a picture near the edge turns the row too; the keyboard has the arrows for that.
 */
export function Gallery({label, t, children}: {label: string; t: Copy['gallery']; children: ReactNode}) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({overflows: false, start: true, end: false});

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => {
      const max = el.scrollWidth - el.clientWidth;
      const next = {overflows: max > 2, start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2};
      setEdge(old => (old.overflows === next.overflows && old.start === next.start && old.end === next.end ? old : next));
    };
    read();
    const size = new ResizeObserver(read);
    size.observe(el);
    el.addEventListener('scroll', read, {passive: true});
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', read);
    };
  }, []);

  const turn = (direction: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild;
    if (!el || !first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({left: direction * step, behavior: still ? 'auto' : 'smooth'});
  };

  return (
    <div className="gallery">
      <div className="gallery-arrows" data-on={edge.overflows ? '' : undefined}>
        <IconButton label={t.back} icon={<Chevron d="M15 5l-7 7 7 7" />} isDisabled={edge.start} onClick={() => turn(-1)} />
        <IconButton label={t.forward} icon={<Chevron d="M9 5l7 7-7 7" />} isDisabled={edge.end} onClick={() => turn(1)} />
      </div>
      <div
        className="gallery-track" ref={track} role="group" aria-label={label} tabIndex={0}
        data-back={edge.start ? undefined : ''} data-forward={edge.end ? undefined : ''}
        onClick={event => {
          const direction = side(event);
          if (direction) turn(direction);
        }}
        onMouseMove={event => {
          event.currentTarget.dataset.side = String(side(event)); // For the cursor only, see globals.css
        }}
      >
        {children}
      </div>
    </div>
  );
}
