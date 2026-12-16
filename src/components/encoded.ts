'use client';

import {useEffect, useRef, useState} from 'react';

/**
 * Email, postal address and phone number, encoded so that they are not readable in the HTML or the scripts.
 * The browser decodes them when they come into view. This keeps simple address collectors away;
 * it is no real encryption, since visitors must be able to read them.
 * To encode a new value: [...text].map((c, i) => (c.charCodeAt(0) ^ 43) + i)
 */
const CODE = {
  email: [70, 79, 74, 67, 78, 94, 85, 102, 115, 79, 88, 16, 84, 81, 84],
  street: [109, 67, 90, 75, 71, 83, 95, 13, 101, 77, 79, 17, 122, 102, 85, 89, 88, 84, 24, 139, 115, 110, 27, 34, 52, 104],
  city: [19, 28, 31, 22, 22, 16, 108, 222, 77, 81, 77, 89, 81],
  phone: [0, 32, 20, 14, 30, 33, 33, 18, 27, 36, 40, 36, 38, 44, 40],
};

export const decode = (key: keyof typeof CODE) => CODE[key].map((n, i) => String.fromCharCode((n - i) ^ 43)).join('');

/** True once the element has come into view. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setSeen(true);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return {ref, seen};
}
