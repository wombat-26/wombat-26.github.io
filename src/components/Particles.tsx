'use client';

import {useEffect, useRef, type ReactNode} from 'react';

/** Room around the content in which the cloud may drift, in px. */
const BLEED = 140;

/** How long the picture takes to form when it does not follow the scroll position, in ms. */
const DURATION = 1800;

type Particle = {x: number; y: number; dx: number; dy: number; bend: number; wait: number; size: number; color: string};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const c = clamp(v);
  return c * c * (3 - 2 * c);
};

function scatter(x: number, y: number, size: number, color: string): Particle {
  const angle = Math.random() * Math.PI * 2;
  const reach = 50 + Math.random() ** 1.6 * 240;
  return {x, y, size, color, dx: Math.cos(angle) * reach, dy: Math.sin(angle) * reach + 40, bend: (Math.random() - 0.5) * 120, wait: Math.random()};
}

/** Picture: one particle per grid cell, in the colour of the picture at that point. */
function fromImage(img: HTMLImageElement, box: DOMRect, cell: number, out: Particle[]) {
  const r = img.getBoundingClientRect();
  const cols = Math.round(r.width / cell);
  const rows = Math.round(r.height / cell);
  if (cols < 1 || rows < 1 || r.right < box.left || r.left > box.right) return;
  const small = document.createElement('canvas');
  small.width = cols;
  small.height = rows;
  const ctx = small.getContext('2d', {willReadFrequently: true});
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, cols, rows);
  const {data} = ctx.getImageData(0, 0, cols, rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = r.left + (col + 0.5) * cell;
      if (x < box.left || x > box.right) continue; // Outside the visible part of a gallery
      const i = (row * cols + col) * 4;
      out.push(scatter(x - box.left, r.top - box.top + (row + 0.5) * cell, cell, `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`));
    }
  }
}

/** Line drawing: particles along every stroke. */
function fromDrawing(svg: SVGSVGElement, box: DOMRect, out: Particle[]) {
  const color = getComputedStyle(svg).getPropertyValue('--color-ink-2') || 'white';
  svg.querySelectorAll('path').forEach(path => {
    const matrix = path.getScreenCTM();
    const length = path.getTotalLength();
    if (!matrix || !length) return;
    const step = 2.5 / Math.hypot(matrix.a, matrix.b);
    for (let at = 0; at < length; at += step) {
      const p = path.getPointAtLength(at).matrixTransform(matrix);
      out.push(scatter(p.x - box.left, p.y - box.top, 1.6, color));
    }
  });
}

/**
 * Forms its pictures and drawings out of a cloud of particles while they scroll into view,
 * and dissolves them again on the way back. Without a script, or with reduced motion,
 * the content is simply there.
 *
 * `timed`: for content at the top of a page, where there is nothing to scroll. It forms once, by itself.
 */
export function Particles({children, className, timed = false}: {children: ReactNode; className?: string; timed?: boolean}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const sheet = canvas.current;
    const ctx = sheet?.getContext('2d');
    if (!el || !sheet || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let particles: Particle[] = [];
    let shown = -1; // Progress on screen; follows the scroll position with a short lag
    let frame = 0;
    let stale = true;
    let ready = false;
    let gone = false;
    let start = 0; // Time of the first frame, for `timed`
    // After a jump to an anchor (a link in the bar, or a page opened at #section) everything on screen
    // is shown whole. The particles come back with the next scroll by the reader.
    let pinned = location.hash.length > 1;
    let settled = false; // The jump has come to rest
    let quiet = 0;
    const hasScrollEnd = 'onscrollend' in window;

    const progress = () => {
      if (timed) return start ? clamp((performance.now() - start) / DURATION) : 0;
      const page = document.documentElement;
      if (page.scrollTop + innerHeight >= page.scrollHeight - 2) return 1;
      if (pinned) return 1;
      return clamp((innerHeight * 0.98 - el.getBoundingClientRect().top) / (innerHeight * 0.62));
    };

    const build = () => {
      const box = el.getBoundingClientRect();
      const images = [...el.querySelectorAll('img')];
      const visible = images.reduce((sum, img) => {
        const r = img.getBoundingClientRect();
        return sum + Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) * r.height;
      }, 0);
      const cell = Math.max(4, Math.sqrt(visible / (innerWidth < 700 ? 5000 : 18000)));
      particles = [];
      images.forEach(img => img.complete && img.naturalWidth && fromImage(img, box, cell, particles));
      el.querySelectorAll<SVGSVGElement>('[data-hairline] svg').forEach(svg => fromDrawing(svg, box, particles));
      sheet.width = Math.round(box.width + BLEED * 2);
      sheet.height = Math.round(box.height + BLEED * 2);
      stale = false;
    };

    const draw = (p: number) => {
      el.style.setProperty('--form', smooth((p - 0.68) / 0.22).toFixed(3));
      ctx.clearRect(0, 0, sheet.width, sheet.height);
      const fade = smooth(p / 0.08) * (1 - smooth((p - 0.84) / 0.16));
      if (fade <= 0) return;
      if (stale) build();
      for (const q of particles) {
        const t = smooth((p - q.wait * 0.3) / 0.52);
        const away = 1 - t;
        const bow = Math.sin(t * Math.PI) * q.bend;
        const size = 1.4 + (q.size + 0.5 - 1.4) * t ** 3;
        const reach = Math.hypot(q.dx, q.dy);
        ctx.globalAlpha = fade * (0.35 + 0.65 * t);
        ctx.fillStyle = q.color;
        ctx.fillRect(
          BLEED + q.x + q.dx * away - (q.dy / reach) * bow - size / 2,
          BLEED + q.y + q.dy * away + (q.dx / reach) * bow - size / 2,
          size, size,
        );
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      frame = 0;
      start ||= performance.now();
      const goal = progress();
      const gap = goal - shown;
      shown = timed || pinned || shown < 0 || Math.abs(gap) < 0.002 ? goal : shown + gap * 0.16;
      draw(shown);
      if (shown !== goal || (timed && goal < 1)) wake();
    };
    const wake = () => {
      if (ready && !frame && (stale || shown !== progress() || (timed && shown < 1))) frame = requestAnimationFrame(tick);
    };
    const moved = () => {
      stale = true;
      wake();
    };

    // Prepare shortly before the content arrives. The pictures are lazy, so ask for them now.
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      await Promise.all([...el.querySelectorAll('img')].map(img => {
        img.loading = 'eager';
        return img.decode().catch(() => undefined);
      }));
      if (gone) return;
      ready = true;
      shown = progress();
      draw(shown);
      el.dataset.formed = '';
      wake();
    }, {rootMargin: '1200px 0px'});
    near.observe(el);

    const size = new ResizeObserver(moved);
    size.observe(el);
    const scrolled = () => {
      if (settled) pinned = settled = false; // The reader scrolls: back to following the scroll position
      clearTimeout(quiet);
      if (!hasScrollEnd) { // Safari: the jump has ended once the page is still for a moment
        quiet = window.setTimeout(() => { settled = pinned; }, 250);
      }
      wake();
    };
    const ended = () => {
      settled = pinned;
      wake();
    };
    const jumped = () => {
      pinned = true;
      settled = false;
      clearTimeout(quiet);
      quiet = window.setTimeout(() => { settled = pinned; }, 1000); // In case the page does not move at all
      wake();
    };
    const linked = jumped;
    if (pinned) quiet = window.setTimeout(() => { settled = pinned; }, 250);
    addEventListener('scroll', scrolled, {passive: true});
    addEventListener('hashchange', linked);
    const clicked = (e: MouseEvent) => { // Also a link to the anchor already in the address
      const link = (e.target as Element | null)?.closest?.('a');
      if (link && link.pathname === location.pathname && link.hash.length > 1 && document.getElementById(decodeURIComponent(link.hash.slice(1)))) jumped();
    };
    document.addEventListener('click', clicked);
    addEventListener('scrollend', ended);
    addEventListener('resize', moved);
    el.addEventListener('scroll', moved, {passive: true, capture: true}); // A gallery inside was turned
    el.addEventListener('load', moved, true); // Another tab brought new pictures
    return () => {
      gone = true;
      near.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(quiet);
      removeEventListener('scroll', scrolled);
      removeEventListener('hashchange', linked);
      document.removeEventListener('click', clicked);
      removeEventListener('scrollend', ended);
      removeEventListener('resize', moved);
      el.removeEventListener('scroll', moved, {capture: true});
      el.removeEventListener('load', moved, true);
      delete el.dataset.formed;
    };
  }, [timed]);

  return (
    <div data-timed={timed || undefined} className={`particles${className ? ` ${className}` : ''}`} ref={root}>
      {children}
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
