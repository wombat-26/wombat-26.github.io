'use client';

import {Button} from '@astryxdesign/core/Button';
import {decode, useSeen} from './encoded';

/** "Write an email": the link target appears only once the address is decoded. */
export function Email({label, variant}: {label: string; variant?: 'primary'}) {
  const {ref, seen} = useSeen<HTMLSpanElement>();
  return (
    <span ref={ref}>
      {seen
        ? <Button label={label} variant={variant} href={`mailto:${decode('email')}`} />
        : <Button label={label} variant={variant} onClick={() => location.assign(`mailto:${decode('email')}`)} />}
    </span>
  );
}
