import {Legal, legalMetadata} from '@/components/LegalText';

export const metadata = legalMetadata('en', 'privacy');

export default function Page() {
  return <Legal lang="en" page="privacy" />;
}
