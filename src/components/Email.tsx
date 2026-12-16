'use client';

import {Button} from '@astryxdesign/core/Button';
import {decode, useSeen} from './encoded';

/** "Write an email": the link target appears only once the address is decoded. */
export function Email({label}: {label: string}) {
  const {ref, seen} = useSeen<HTMLSpanElement>();
  return (
    <span ref={ref}>
      {seen
        ? <Button label={label} href={`mailto:${decode('email')}`} />
        : <Button label={label} onClick={() => location.assign(`mailto:${decode('email')}`)} />}
    </span>
  );
}
