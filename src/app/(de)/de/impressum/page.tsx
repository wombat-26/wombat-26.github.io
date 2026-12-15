import {Legal, legalMetadata} from '@/components/LegalText';

export const metadata = legalMetadata('de', 'imprint');

export default function Page() {
  return <Legal lang="de" page="imprint" />;
}
