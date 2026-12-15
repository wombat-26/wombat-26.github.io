import {Legal, legalMetadata} from '@/components/LegalText';

export const metadata = legalMetadata('de', 'privacy');

export default function Page() {
  return <Legal lang="de" page="privacy" />;
}
