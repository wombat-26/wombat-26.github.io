import {homeMetadata, structuredData} from '@/components/seo';
import {Site} from '@/components/Site';

export const metadata = homeMetadata('en');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData('en')).replaceAll('<', '\\u003c')}} />
      <Site lang="en" />
    </>
  );
}
