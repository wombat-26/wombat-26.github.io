'use client';

import {useEffect, useState} from 'react';
import {Text} from '@astryxdesign/core/Text';
import {asset, type Copy} from './copy';
import {distance, extremes, loadEphemeris} from './moon';

type Point = {km: number; at: number};
type Live = {now: number; near: Point; far: Point};

/** Shown until the script runs, and without it: the reading in the MoonToolX screenshot. */
const FIXED_KM = 364263.034;

export function MoonDistance({t, locale}: {t: Copy['moon']; locale: string}) {
  const [live, setLive] = useState<Live>();

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let stopped = false;
    loadEphemeris(asset('/data/moon.bin'))
      .then(e => {
        if (stopped) return;
        const range = extremes(e, Date.now());
        const tick = () => {
          const now = distance(e, Date.now());
          if (now !== undefined) setLive({now, ...range});
        };
        tick();
        timer = setInterval(tick, 1000);
      })
      .catch(() => undefined); // The fixed reading stays.
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, []);

  const number = (km: number, digits: number) =>
    km.toLocaleString(locale, {minimumFractionDigits: digits, maximumFractionDigits: digits});
  const day = (at: number) => new Date(at).toLocaleDateString(locale, {day: 'numeric', month: 'long', year: 'numeric'});
  const share = live ? Math.min(1, Math.max(0, (live.now - live.near.km) / (live.far.km - live.near.km))) : 0;

  return (
    <div className="distance">
      <p className="distance-value">
        {number(live?.now ?? FIXED_KM, 3)} <span className="distance-unit">km</span>
      </p>
      <Text as="p" display="block" color="secondary">
        {live ? t.live : t.fixed}
      </Text>
      <div className="distance-scale" data-live={live ? '' : undefined}>
        <div className="dim" role="img" aria-label={t.scale}>
          <span className="dim-run" style={{transform: `translateX(${share * 100}%)`}}>
            <span className="dim-mark" />
          </span>
        </div>
        {live && (
          <dl className="distance-ends">
            {([[t.near, live.near], [t.far, live.far]] as const).map(([label, point]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span className="num">{number(point.km, 0)} km</span>
                  <br />
                  {day(point.at)}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <Text as="p" display="block" color="secondary">{t.method}</Text>
    </div>
  );
}
