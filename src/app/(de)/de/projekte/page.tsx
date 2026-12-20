import {Projects, projectsMetadata} from '@/components/Projects';

export const metadata = projectsMetadata('de');

export default function Page() {
  return <Projects lang="de" />;
}
