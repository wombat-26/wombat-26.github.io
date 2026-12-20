'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {decode, useSeen} from './encoded';

/**
 * "Write an email" and "Copy address": the link target appears only once the address is decoded.
 * Copying helps where no mail app is set up; the address then shows as text, in case the clipboard is blocked.
 */
export function Email({label, copyLabel, copiedLabel}: {label: string; copyLabel: string; copiedLabel: string}) {
  const {ref, seen} = useSeen<HTMLSpanElement>();
  const [shown, setShown] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const address = decode('email');
    setShown(address);
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <span ref={ref}>
        {seen
          ? <Button label={label} href={`mailto:${decode('email')}`} />
          : <Button label={label} onClick={() => location.assign(`mailto:${decode('email')}`)} />}
      </span>
      <Button label={copied ? copiedLabel : copyLabel} onClick={copy} />
      {shown && <span className="email-shown" aria-live="polite">{shown}</span>}
    </>
  );
}
