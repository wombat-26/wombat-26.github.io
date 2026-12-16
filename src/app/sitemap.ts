import type {MetadataRoute} from 'next';
import {origin} from '@/components/seo';

export const dynamic = 'force-static';

/** The legal pages are left out on purpose: they are marked noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {en: `${origin}/`, de: `${origin}/de/`, 'x-default': `${origin}/`};
  const lastModified = new Date().toISOString().slice(0, 10); // Every build is a publication
  return [languages.en, languages.de].map(url => ({url, lastModified, alternates: {languages}}));
}
