import type {HairlineFigure} from '@/vendor/hairline/index.js';

type Hairline = typeof import('@/vendor/hairline/index.js');

/**
 * Loads the hairline engine only when el comes near the viewport, then calls start.
 * Keeps about 250 KB of script out of the first load. Returns a disposer for useEffect.
 */
export function whenNear(el: HTMLElement, start: (h: Hairline) => (() => void) | void): () => void {
  let stop: (() => void) | void, gone = false;
  const io = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    io.disconnect();
    import('@/vendor/hairline/index.js').then(h => { if (!gone) stop = start(h); });
  }, {rootMargin: '600px 0px'});
  io.observe(el);
  return () => { gone = true; io.disconnect(); stop?.(); };
}

export type {HairlineFigure};
