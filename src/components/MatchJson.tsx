'use client';

import dynamic from 'next/dynamic';
import {useMemo, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Selector} from '@astryxdesign/core/Selector';
import {links, type Copy} from './copy';

type Match = {id: string; date: string; homeTeam: string; awayTeam: string; homeScore: number | null; awayScore: number | null; isFinished: boolean};
const two = (n: number) => String(n).padStart(2, '0');

/** JSON Crack and its layout engine are large, so they load only when someone opens the data. */
const MatchGraph = dynamic(() => import('./MatchGraph'), {ssr: false, loading: () => <div className="json-canvas" />});

/**
 * Opens the match data of EintrachtHeute at the last match played; any other calendar day can be chosen.
 * Read-only: one GET request to the public data repository, no token, and nothing that could send data back.
 */
export function MatchJson({t, locale}: {t: Copy['json']; locale: string}) {
  const [matches, setMatches] = useState<Match[]>();
  const [state, setState] = useState<'closed' | 'loading' | 'open' | 'failed'>('closed');
  const [day, setDay] = useState({month: 1, date: 1});
  const [pick, setPick] = useState('');

  const open = async () => {
    setState('loading');
    try {
      let all = matches;
      if (!all) {
        const response = await fetch(links.eintrachtJson, {credentials: 'omit', referrerPolicy: 'no-referrer'});
        if (!response.ok) throw new Error(String(response.status));
        all = (await response.json()).matches as Match[];
        setMatches(all);
      }
      // Always start with the last match played; the data also holds fixtures still to come.
      const latest = all.filter(m => m.isFinished).reduce((a, b) => (b.date > a.date ? b : a));
      setDay({month: Number(latest.date.slice(5, 7)), date: Number(latest.date.slice(8, 10))});
      setPick(latest.id);
      setState('open');
    } catch {
      setState('failed');
    }
  };

  const months = useMemo(() => {
    const name = new Intl.DateTimeFormat(locale, {month: 'long', timeZone: 'UTC'});
    return Array.from({length: 12}, (_, i) => ({value: String(i + 1), label: name.format(Date.UTC(2024, i, 1))}));
  }, [locale]);
  // 2024 is a leap year, so 29 February can be chosen.
  const last = (month: number) => new Date(Date.UTC(2024, month, 0)).getUTCDate();
  const shown = useMemo(
    () => (matches ?? []).filter(m => m.date.slice(5, 10) === `${two(day.month)}-${two(day.date)}`).reverse(),
    [matches, day],
  );
  // One match fills the canvas in readable size; a whole day is an overview to zoom into.
  const chosen = pick === 'all' && shown.length > 1 ? 'all' : (shown.find(m => m.id === pick) ?? shown[0])?.id;
  const games = shown.map(m => ({
    value: m.id,
    label: `${m.date.slice(0, 4)}: ${m.homeTeam} ${m.homeScore ?? '–'}:${m.awayScore ?? '–'} ${m.awayTeam}`,
  }));

  const match = shown.find(m => m.id === chosen);
  const json = useMemo(() => match ?? {matches: shown}, [match, shown]);
  const on = new Intl.DateTimeFormat(locale, {day: 'numeric', month: 'long', year: match && 'numeric', timeZone: 'UTC'})
    .format(match ? Date.parse(`${match.date.slice(0, 10)}T00:00Z`) : Date.UTC(2024, day.month - 1, day.date));
  const title = match ? games.find(g => g.value === match.id)!.label.slice(6) : t.all;
  const head = (
    <header className="json-head">
      <Heading level={3}>{t.head}</Heading>
      <p>{t.lead}</p>
    </header>
  );

  if (state !== 'open') {
    return (
      <div className="json">
        {head}
        <div className="actions">
          <Button label={t.open} isLoading={state === 'loading'} onClick={open} />
          <p className="json-note" role="status">{state === 'failed' ? t.failed : t.note}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="json">
      {head}
      <div className="json-bar">
        <Selector
          label={t.day} value={String(day.date)} onChange={v => setDay(d => ({...d, date: Number(v)}))}
          options={Array.from({length: last(day.month)}, (_, i) => String(i + 1))}
        />
        <Selector
          label={t.month} value={String(day.month)} options={months}
          onChange={v => setDay(d => ({month: Number(v), date: Math.min(d.date, last(Number(v)))}))}
        />
        <div className="json-pick">
          {chosen
            ? <Selector label={t.match} value={chosen} onChange={v => setPick(v ?? '')} width="100%"
                options={games.length > 1 ? [...games, {value: 'all', label: t.all}] : games} />
            : <p role="status">{t.none}</p>}
        </div>
        <Button label={t.close} onClick={() => setState('closed')} />
      </div>
      {chosen && (
        <div className="json-sheet">
          <p className="json-title"><strong>{title}</strong> <span>{on}</span></p>
          <MatchGraph key={`${day.month}-${day.date}-${chosen}`} json={json} title={`${title}, ${on}`} t={t} />
        </div>
      )}
      <p className="json-note">{t.note}</p>
    </div>
  );
}
