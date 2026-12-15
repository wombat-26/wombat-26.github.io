import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import '@/app/globals.css';
import {copy} from '@/components/copy';
import {Providers} from '@/components/Providers';

export const metadata: Metadata = {title: copy.de.title, description: copy.de.description};

export default function Layout({children}: {children: ReactNode}) {
  return (
    <html lang="de">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
