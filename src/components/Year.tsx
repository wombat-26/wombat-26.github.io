'use client';
import {useEffect, useState} from 'react';

/** Current year. The page is static, so it starts with the year of the build and is corrected in the browser. */
export function Year({built}: {built: number}) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
