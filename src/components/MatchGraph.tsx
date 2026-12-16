'use client';

import {useEffect, useRef, type ComponentProps} from 'react';
import {IconButton} from '@astryxdesign/core/IconButton';
import {JSONCrack, type JSONCrackRef} from 'jsoncrack-react';
import 'jsoncrack-react/style.css';
import type {Copy} from './copy';

type ViewPort = Parameters<NonNullable<ComponentProps<typeof JSONCrack>['onViewportCreate']>>[0];

const step = 1.35;
const margin = 24;

const colors = {
  '--bg-color': 'var(--color-paper)',
  '--line-color-1': 'var(--color-paper-2)',
  '--line-color-2': 'transparent',
  '--edge-stroke': 'var(--color-line-soft)',
  '--node-fill': 'var(--color-paper)',
  '--node-stroke': 'var(--color-ink-2)',
  '--interactive-normal': 'var(--color-ink)',
  '--node-text': 'var(--color-ink)',
  '--node-key': 'var(--color-muted)',
  '--node-value': 'var(--color-ink)',
  '--node-integer': 'var(--color-ink)',
  '--node-null': 'var(--color-muted)',
} as React.CSSProperties;

const Icon = ({d}: {d: string}) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** JSON Crack's canvas. It only draws: the component has no way to edit or save the data. */
export default function MatchGraph({json, title, t}: {json: object; title: string; t: Copy['json']}) {
  const box = useRef<HTMLDivElement>(null);
  const graph = useRef<JSONCrackRef>(null);
  const view = useRef<ViewPort>(null);
  const zoom = (factor: number) => view.current && graph.current?.setZoom(view.current.zoomFactor * factor);

  // JSON Crack fits the whole graph, which can be too small to read. Once its layout stands still,
  // show the first object in full size instead, starting at the left edge.
  useEffect(() => {
    let before = '';
    const timer = setInterval(() => {
      const root = box.current?.querySelector("g[id$='node-1']");
      const port = view.current;
      if (!root || !port) return;
      const rect = root.getBoundingClientRect();
      const now = [rect.left - box.current!.getBoundingClientRect().left, rect.width, port.zoomFactor].map(Math.round).join();
      if (!rect.width || now !== before) {
        before = now;
        return;
      }
      clearInterval(timer);
      if (port.zoomFactor >= 1) return;
      port.updateContainerSize();
      const first = port.translateClientRectToVirtualSpace(rect);
      const {width, height} = box.current!.getBoundingClientRect();
      const y = first.height + 2 * margin > height ? first.top - margin + height / 2 : first.top + first.height / 2;
      port.camera?.recenter(first.left - margin + width / 2, y, 1);
    }, 120);
    return () => clearInterval(timer);
  }, [json]);

  return (
    <div className="json-canvas" ref={box} role="group" aria-label={`${t.graph}: ${title}`}>
      <JSONCrack
        ref={graph} json={json} theme="light" showControls={false} trackpadZoom style={colors}
        onViewportCreate={port => { view.current = port; }}
      />
      <div className="json-zoom">
        <IconButton label={t.zoomOut} icon={<Icon d="M5 12h14" />} onClick={() => zoom(1 / step)} />
        <IconButton label={t.zoomIn} icon={<Icon d="M5 12h14M12 5v14" />} onClick={() => zoom(step)} />
        <IconButton label={t.fit} icon={<Icon d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />} onClick={() => graph.current?.centerView()} />
      </div>
    </div>
  );
}
