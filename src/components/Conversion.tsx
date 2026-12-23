'use client';

import {useState, type ReactNode} from 'react';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {asciidocLanguage, writersideLanguage} from './codeLanguages';
import type {Copy} from './copy';
import {asciidoc, flare, writerside} from './sampleTopic';

/** The Flare topic above, the converter's output below. On phones both are cut short with a fade. */
export function Conversion({t, caption}: {t: Copy['converter']; caption: ReactNode}) {
  const [format, setFormat] = useState('asciidoc');
  return (
    <figure className="conversion">
      <div className="conversion-side">
        <div className="conversion-head conversion-source">MadCap Flare</div>
        <CodeBlock code={flare} language="html" title={`${t.source}: CreateActivity.htm`} hasLanguageLabel={false} hasCopyButton={false} size="sm" width="100%" />
      </div>
      <div className="conversion-side">
        <div className="conversion-head">
          <SegmentedControl value={format} onChange={setFormat} label={t.formats}>
            <SegmentedControlItem value="asciidoc" label="AsciiDoc" />
            <SegmentedControlItem value="writerside" label="Writerside" />
          </SegmentedControl>
        </div>
        <CodeBlock
          code={format === 'asciidoc' ? asciidoc : writerside}
          language={format === 'asciidoc' ? asciidocLanguage : writersideLanguage}
          title={format === 'asciidoc' ? 'CreateActivity.adoc' : 'create-an-activity.md'}
          hasLanguageLabel={false}
          hasCopyButton={false}
          size="sm"
          width="100%"
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
