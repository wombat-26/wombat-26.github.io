'use client';

import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import type {Copy} from './copy';

type Part = 'topic' | 'title' | 'intro' | 'steps' | 'step1' | 'step2' | 'step3' | 'note';
type Row = [depth: number, element: string, part: Part];

/** The same topic as an element tree: a DITA task and a DocBook section. */
const TREES: Record<'dita' | 'docbook', Row[]> = {
  dita: [
    [0, 'task', 'topic'],
    [1, 'title', 'title'],
    [1, 'shortdesc', 'intro'],
    [1, 'taskbody', 'steps'],
    [2, 'steps', 'steps'],
    [3, 'step', 'step1'],
    [4, 'cmd', 'step1'],
    [3, 'step', 'step2'],
    [4, 'cmd', 'step2'],
    [3, 'step', 'step3'],
    [4, 'cmd', 'step3'],
    [4, 'info', 'note'],
    [5, 'note', 'note'],
  ],
  docbook: [
    [0, 'section', 'topic'],
    [1, 'title', 'title'],
    [1, 'para', 'intro'],
    [1, 'procedure', 'steps'],
    [2, 'step', 'step1'],
    [3, 'para', 'step1'],
    [2, 'step', 'step2'],
    [3, 'para', 'step2'],
    [2, 'step', 'step3'],
    [3, 'para', 'step3'],
    [3, 'note', 'note'],
    [4, 'para', 'note'],
  ],
};

/** Sets **user interface texts** in semibold. */
const withUi = (text: string) => text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const TOUR: Part[] = ['title', 'intro', 'step1', 'step2', 'step3', 'note'];
const TOUR_STEP = 750; // six steps, so the tour ends within five seconds

/**
 * One topic twice: as readers see it and as its elements. Pointing at a paragraph marks its elements and the
 * other way round. The first time it scrolls into view, the mark walks through the topic once.
 */
export function StructureFigure({t}: {t: Copy['structure']}) {
  const el = useRef<HTMLElement>(null);
  const touched = useRef(false);
  const [format, setFormat] = useState<'dita' | 'docbook'>('dita');
  const [active, setActive] = useState<Part | null>(null);

  useEffect(() => {
    const figure = el.current;
    if (!figure || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const walk = (i: number) => {
      if (touched.current) return;
      setActive(TOUR[i] ?? null);
      if (i < TOUR.length) timer = window.setTimeout(walk, TOUR_STEP, i + 1);
    };
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      seen.disconnect();
      walk(0);
    }, {threshold: 0.35});
    seen.observe(figure);
    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const mark = (part: Part) => ({
    'data-on': active === part || undefined,
    onPointerOver: (event: {stopPropagation: () => void}) => {
      event.stopPropagation();
      touched.current = true;
      setActive(part);
    },
  });

  return (
    <figure className="structure" ref={el} onPointerLeave={() => touched.current && setActive(null)}>
      <div className="structure-side">
        <div className="conversion-head structure-label">{t.reader}</div>
        <div className="structure-page" {...mark('topic')}>
          <p className="structure-title" {...mark('title')}>{t.topic.title}</p>
          <p {...mark('intro')}>{t.topic.intro}</p>
          <ol {...mark('steps')}>
            <li {...mark('step1')}>{withUi(t.topic.steps[0])}</li>
            <li {...mark('step2')}>{withUi(t.topic.steps[1])}</li>
            <li {...mark('step3')}>
              {withUi(t.topic.steps[2])}
              <p className="structure-note" {...mark('note')}>{t.topic.note}</p>
            </li>
          </ol>
          <p className="structure-reuse">{t.reuse}</p>
        </div>
      </div>
      <div className="structure-side">
        <div className="conversion-head">
          <SegmentedControl value={format} onChange={value => setFormat(value as 'dita' | 'docbook')} label={t.formats}>
            <SegmentedControlItem value="dita" label="DITA" />
            <SegmentedControlItem value="docbook" label="DocBook" />
          </SegmentedControl>
        </div>
        <ul className="structure-tree">
          {TREES[format].map(([depth, element, part], i) => (
            <li key={`${format}-${i}`} style={{'--depth': depth} as CSSProperties} {...mark(part)}>
              <code>{element}</code>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
