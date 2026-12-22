import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import '@/app/globals.css';
import {Providers} from '@/components/Providers';
import {siteMetadata} from '@/components/seo';

export const metadata: Metadata = siteMetadata;

export default function Layout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="ard" type="application/json" href="https://quelltext-klartext.de/.well-known/ard.json" title="Agentic Resource Discovery" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
