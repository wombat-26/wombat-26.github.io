import type {MetadataRoute} from 'next';
import {origin} from '@/components/seo';

export const dynamic = 'force-static';

/** Open to all crawlers, including those of AI assistants. The CV pages below /me/ come from their own repository. */
export default function robots(): MetadataRoute.Robots {
  return {rules: {userAgent: '*', allow: '/'}, sitemap: [`${origin}/sitemap.xml`, `${origin}/me/sitemap.xml`]};
}
