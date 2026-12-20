'use client';

import {useState} from 'react';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {asset, type Copy, type Lang} from './copy';
import {Gallery} from './Gallery';
import {Pill} from './Pill';

type View = {folder: string; width: number; height: number};
type Film = {name: string; caption: string; label: string};

/** The iPhone Duo shows each screen twice: on the front display and unfolded. */
const devices: {id: string; name: string; views: View[]}[] = [
  {id: 'air', name: 'iPhone Air', views: [{folder: 'air', width: 672, height: 1459}]},
  {id: 'duo', name: 'iPhone Duo', views: [{folder: 'duo-front', width: 770, height: 1120}, {folder: 'duo-half', width: 1592, height: 1120}]},
  {id: 'ipad', name: 'iPad', views: [{folder: 'ipad', width: 1080, height: 1440}]},
];

/** How many screens show before "Show all". */
const FIRST = 4;

/** Screenshots of one app, with a tab for each device. A film, if there is one, comes first on the iPhone Air. */
export function Devices({app, shots, label, film, lang, t}: {
  app: string; shots: string[][]; label: string; film?: Film; lang: Lang; t: Copy['gallery'];
}) {
  const [id, setId] = useState('air');
  const [all, setAll] = useState(false);
  const visible = all ? shots : shots.slice(0, FIRST);
  const device = devices.find(d => d.id === id) ?? devices[0];
  const panel = `${app}-devices`;
  return (
    <>
      <Pill value={id}>
        <TabList role="tablist" aria-label={t.devices} value={id} onChange={setId} size="lg" edge="bleed">
          {devices.map(d => <Tab key={d.id} value={d.id} label={d.name} panelId={panel} />)}
        </TabList>
      </Pill>
      <div id={panel} role="tabpanel" aria-label={device.name} className={`device device-${device.id}`}>
        <Gallery key={device.id} label={`${label}, ${device.name}`} t={t}>
          {film && device.id === 'air' && (
            <figure>
              <div className="frame">
                <video
                  controls muted loop playsInline preload="none" aria-label={film.label}
                  width={672} height={1460} poster={asset(`/img/${app}/${film.name}-${lang}.webp`)}
                  src={asset(`/img/${app}/${film.name}-${lang}.mp4`)}
                />
              </div>
              <figcaption>{film.caption}</figcaption>
            </figure>
          )}
          {visible.flatMap(([name, caption]) => [
            ...device.views.map((view, i) => (
              <figure key={view.folder + name} className={`shot-${view.folder}`}>
                <div className="frame">
                  <img
                    src={asset(`/img/${app}/${view.folder}-${name}-${lang}.webp`)} alt=""
                    width={view.width} height={view.height} loading="lazy" decoding="async"
                  />
                </div>
                <figcaption>{i === 0 ? caption : t.halfOpen}</figcaption>
              </figure>
            )),
          ])}
          {!all && shots.length > FIRST && (
            <figure className="gallery-more">
              <button type="button" onClick={() => setAll(true)}>{t.more} ({shots.length})</button>
            </figure>
          )}
        </Gallery>
      </div>
    </>
  );
}
