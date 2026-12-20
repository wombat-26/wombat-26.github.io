import type {MetadataRoute} from 'next';
import {origin} from '@/components/seo';

export const dynamic = 'force-static';

/** The legal pages are left out on purpose: they are marked noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {en: `${origin}/`, de: `${origin}/de/`, 'x-default': `${origin}/`};
  const lastModified = new Date().toISOString().slice(0, 10); // Every build is a publication
  const faq = {en: `${origin}/faq/`, de: `${origin}/de/faq/`, 'x-default': `${origin}/faq/`};
  const projects = {en: `${origin}/projects/`, de: `${origin}/de/projekte/`, 'x-default': `${origin}/projects/`};
  return [
    ...[projects.en, projects.de].map(url => ({url, lastModified, alternates: {languages: projects}})),
    ...[languages.en, languages.de].map(url => ({url, lastModified, alternates: {languages}})),
    ...[faq.en, faq.de].map(url => ({url, lastModified, alternates: {languages: faq}})),
  ];
}
