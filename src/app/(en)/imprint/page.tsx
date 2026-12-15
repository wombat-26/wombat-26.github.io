import {Legal, legalMetadata} from '@/components/LegalText';

export const metadata = legalMetadata('en', 'imprint');

export default function Page() {
  return <Legal lang="en" page="imprint" />;
}
