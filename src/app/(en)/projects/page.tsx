import {Projects, projectsMetadata} from '@/components/Projects';

export const metadata = projectsMetadata('en');

export default function Page() {
  return <Projects lang="en" />;
}
