'use client';

import {useEffect} from 'react';

/**
 * Safari prints lazy pictures that were never near the window as empty frames, and beforeprint comes too
 * late to load them. So they are fetched once the page has loaded and the browser is idle.
 */
export function PrintImages() {
  useEffect(() => {
    let timer = 0;
    const fetchAll = () => {
      timer = window.setTimeout(() => {
        document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
      }, 1500);
    };
    if (document.readyState === 'complete') fetchAll();
    else window.addEventListener('load', fetchAll, {once: true});
    return () => {
      window.removeEventListener('load', fetchAll);
      clearTimeout(timer);
    };
  }, []);
  return null;
}
