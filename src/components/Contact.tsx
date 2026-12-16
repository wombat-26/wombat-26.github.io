'use client';

import {decode, useSeen} from './encoded';

type Labels = {phone: string; email: string; country: string; noScript: string};

/** Postal address, phone and email of the legal pages, decoded in the browser. */
export function Contact({name, t}: {name: string; t: Labels}) {
  const {ref, seen} = useSeen<HTMLElement>();
  const show = (key: 'street' | 'city' | 'phone' | 'email') => (seen ? decode(key) : '…');
  return (
    <address ref={ref}>
      <p>{name}<br />{show('street')}<br />{show('city')}<br />{t.country}</p>
      <p>
        {t.phone}: {seen ? <a href={`tel:${decode('phone').replaceAll(' ', '')}`}>{decode('phone')}</a> : '…'}<br />
        {t.email}: {seen ? <a href={`mailto:${decode('email')}`}>{decode('email')}</a> : '…'}
      </p>
      <noscript>{t.noScript}</noscript>
    </address>
  );
}
