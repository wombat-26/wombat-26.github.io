'use client';

import {Link} from '@astryxdesign/core/Link';
import {Table} from '@astryxdesign/core/Table';
import type {Copy} from './copy';

type Project = Copy['index']['rows'][number];

/** The projects that are tools for technical writers; all others are app projects. */
const writingTools = ['converter', 'remargin'];

export function ProjectTable({t, group, newTab, projects, converter}: {t: Copy['index']; group: 'tools' | 'apps'; newTab: string; projects: string; converter: string}) {
  return (
    <div className="projects">
      <Table<Project>
        data={t.rows.filter(row => writingTools.includes(row.id) === (group === 'tools'))}
        idKey="id"
        density="spacious"
        columns={[
          {key: 'name', header: t.cols.name, renderCell: p => <Link href={p.id === 'converter' ? converter : `${projects}#${p.id}`} weight="semibold" hasUnderline>{p.name}</Link>},
          {key: 'what', header: t.cols.what},
          {key: 'on', header: t.cols.on},
          {key: 'since', header: t.cols.since, renderCell: p => <span className="num">{p.since}</span>},
          {
            key: 'get',
            header: t.cols.get,
            renderCell: p => p.href.startsWith('#')
              ? <Link href={`${projects}${p.href}`} hasUnderline>{p.get}</Link>
              : p.href ? (
                <span className="get">
                  <Link href={p.href} isExternalLink newTabLabel={newTab} hasUnderline>{p.get}</Link>
                  {p.also && <Link href={p.also.href} isExternalLink newTabLabel={newTab} hasUnderline>{p.also.get}</Link>}
                </span>
              ) : p.get,
          },
        ]}
      />
    </div>
  );
}

export function ClassTable({t}: {t: Copy['burst']}) {
  return (
    <div className="classes"><Table
      data={t.rows}
      idKey="id"
      density="spacious"
      columns={[
        {key: 'kind', header: t.cols.kind},
        {key: 'score', header: t.cols.score, renderCell: r => <span className="num">{r.score}</span>},
        {key: 'nice', header: t.cols.nice, align: 'end', renderCell: r => <span className="num">{r.nice}</span>},
      ]}
    /></div>
  );
}
