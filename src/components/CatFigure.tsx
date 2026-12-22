'use client';

import {useEffect, useRef, useState} from 'react';
import {whenNear} from './lazyHairline';

/**
 * A British Shorthair on the floor of the contact section. Its head follows the pointer anywhere in the
 * section, and a click on the cat makes it blink slowly and purr; a second click
 * stops the purring. The recording is only loaded on the first click. No particles: they would hold it back as a cloud
 * until the very end of the page.
 */
export function CatFigure({label, purr}: {label: string; purr: string}) {
  const el = useRef<HTMLDivElement>(null);
  const sound = useRef<HTMLAudioElement | null>(null);
  const [purring, setPurring] = useState(false);
  const toggle = () => {
    let audio = sound.current;
    if (!audio) {
      audio = sound.current = new Audio('/audio/luzie-purr.mp3');
      audio.onplay = () => setPurring(true);
      audio.onpause = () => setPurring(false); // Also fires at the end
    }
    if (audio.paused) {
      audio.currentTime = 0;
      audio.play().catch(() => setPurring(false));
    } else {
      audio.pause();
    }
  };
  useEffect(() => () => sound.current?.pause(), []);
  useEffect(() => {
    const stage = el.current;
    const section = stage?.closest('section');
    if (!stage || !section) return;
    return whenNear(stage, h => {
      const figure = h.cat(stage, {label, intensity: 0.6});
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || stage.contains(e.target as Node)) return; // The figure sees to its own
        const r = stage.getBoundingClientRect();
        h.steer(stage, [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 320]);
      };
      const leave = () => h.steer(stage, null);
      section.addEventListener('pointermove', move);
      section.addEventListener('pointerleave', leave);
      return () => {
        section.removeEventListener('pointermove', move);
        section.removeEventListener('pointerleave', leave);
        figure.destroy();
      };
    });
  }, [label]);
  return (
    <figure className="cat-figure">
      <div ref={el} style={{aspectRatio: '5 / 4'}} onClick={toggle} />
      <button type="button" className="cat-purr" aria-pressed={purring} onClick={toggle}>{purr}</button>
    </figure>
  );
}
