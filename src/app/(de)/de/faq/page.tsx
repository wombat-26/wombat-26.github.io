import {Faq, faqMetadata} from '@/components/Faq';

export const metadata = faqMetadata('de');

export default function Page() {
  return <Faq lang="de" />;
}
