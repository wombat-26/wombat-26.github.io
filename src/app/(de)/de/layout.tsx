import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import '@/app/globals.css';
import {Providers} from '@/components/Providers';
import {siteMetadata} from '@/components/seo';

export const metadata: Metadata = siteMetadata;

export default function Layout({children}: {children: ReactNode}) {
  return (
    <html lang="de">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
