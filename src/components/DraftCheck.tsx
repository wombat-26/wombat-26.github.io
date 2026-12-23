'use client';

import {useState} from 'react';
import type {Copy} from './copy';

/** Bar heights as in ReMargin's shared/analyze.ts: a sentence of n words gets one step for every threshold it reaches. */
const THRESHOLDS = [6, 11, 16, 21, 26, 31, 41];
const step = (words: number) => THRESHOLDS.filter(limit => words >= limit).length + 1;
/** Fills the {n} and {i} of a text. */
const fill = (text: string, n: number, i = 0) => text.replace('{n}', String(n)).replace('{i}', String(i));

/**
 * ReMargin and Sentence Map to try out on a sample draft, without PopClip.
 * The findings are part of the page: nothing is sent anywhere. It opens with them, so that they
 * are also there without a script and in print.
 */
export function DraftCheck({t}: {t: Copy['remargin']['demo']}) {
  const [tool, setTool] = useState<'review' | 'map'>('review');
  const [picked, setPicked] = useState<number>();
  const words = t.draft.map(sentence => sentence.split(' ').length);
  const longest = words.indexOf(Math.max(...words));
  const all = tool === 'review' || picked === undefined;

  return (
    <figure className="draft">
      <div className="draft-text">
        <div className="popbar" role="group" aria-label={t.bar}>
          <button type="button" aria-pressed={tool === 'review'} onClick={() => setTool('review')}>ReMargin</button>
          <button type="button" aria-pressed={tool === 'map'} onClick={() => { setTool('map'); setPicked(undefined); }}>Sentence Map</button>
        </div>
        {tool === 'map' && (
          <div className="popbar popbar-map" role="group" aria-label={t.bars}>
            {words.map((count, i) => (
              <button key={i} type="button" aria-pressed={picked === i} aria-label={fill(t.sentence, count, i + 1)} title={fill(t.words, count)} onClick={() => setPicked(i)}>
                <span style={{height: `${step(count) * 12.5}%`}} />
              </button>
            ))}
          </div>
        )}
        <p>
          {t.draft.map((sentence, i) => (
            <span key={sentence} className={all || picked === i ? 'marked' : undefined}>{sentence}{i < t.draft.length - 1 && ' '}</span>
          ))}
        </p>
      </div>
      <div className="draft-result">
        <div role="status">
          {tool === 'review' ? (
            <>
              <p className="draft-label">{fill(t.result, t.findings.length)}</p>
              <ol>
                {t.findings.map(finding => <li key={finding}>{finding}</li>)}
              </ol>
            </>
          ) : picked === undefined ? <p>{t.mapHint}</p> : (
            <>
              <p className="draft-label">{fill(t.sentence, words[picked], picked + 1)}</p>
              <p>{picked === longest ? t.mapLongest : t.mapOther}</p>
            </>
          )}
        </div>
      </div>
      <figcaption>{t.note}</figcaption>
    </figure>
  );
}
