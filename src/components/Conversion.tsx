'use client';

import {useState} from 'react';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import type {Copy} from './copy';
import {asciidocLanguage, writersideLanguage} from './codeLanguages';
import {asciidoc, flare, writerside} from './sampleTopic';

export function Conversion({t}: {t: Copy['converter']}) {
  const [format, setFormat] = useState('asciidoc');
  return (
    <figure className="conversion">
      <div className="conversion-side">
        <div className="conversion-head">
          <Text type="label">{t.source}</Text>
        </div>
        <CodeBlock code={flare} language="html" title="CreateActivity.htm" hasLanguageLabel={false} hasCopyButton={false} width="100%" />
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
          width="100%"
        />
      </div>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
