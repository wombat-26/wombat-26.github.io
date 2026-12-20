import {Faq, faqMetadata} from '@/components/Faq';

export const metadata = faqMetadata('en');

export default function Page() {
  return <Faq lang="en" />;
}
