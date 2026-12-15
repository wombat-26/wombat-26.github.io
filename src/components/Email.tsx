'use client';

import {useEffect, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';

/**
 * The email address, encoded so that it is not readable in the HTML or the scripts.
 * The browser decodes it when the link comes into view. This keeps simple
 * address collectors away; it is no real encryption, since visitors must be able to read it.
 */
const CODE = [70, 79, 74, 67, 78, 94, 85, 102, 115, 79, 88, 16, 84, 81, 84];
const decode = () => CODE.map((n, i) => String.fromCharCode((n - i) ^ 43)).join('');

function useAddress() {
  const ref = useRef<HTMLSpanElement>(null);
  const [address, setAddress] = useState<string>();

  useEffect(() => {
    if (!ref.current) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      setAddress(decode());
    });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  return {ref, address};
}

/** "Write an email": the link target appears only once the address is decoded. */
export function Email({label}: {label: string}) {
  const {ref, address} = useAddress();
  return (
    <span ref={ref}>
      {address
        ? <Button label={label} href={`mailto:${address}`} />
        : <Button label={label} onClick={() => location.assign(`mailto:${decode()}`)} />}
    </span>
  );
}

/** The address itself, as a link inside running text. */
export function EmailLink() {
  const {ref, address} = useAddress();
  return <span ref={ref}>{address ? <a href={`mailto:${address}`}>{address}</a> : '…'}</span>;
}
