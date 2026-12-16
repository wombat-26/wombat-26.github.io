import type {Metadata} from 'next';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import '@/app/globals.css';
import {asset} from '@/components/copy';
import {Frame} from '@/components/Frame';
import {Providers} from '@/components/Providers';
import {siteMetadata} from '@/components/seo';

export const metadata: Metadata = {...siteMetadata, title: 'Page not found · Matthias Eckardt', robots: {index: false, follow: true}};

/** One page for both languages: GitHub Pages serves it for every unknown address. */
export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Frame lang="en">
            <section className="wrap not-found">
              <Heading level={1}>Page not found</Heading>
              <p className="lead">This address does not exist.</p>
              <p className="lead" lang="de">Diese Adresse gibt es nicht.</p>
              <div className="actions">
                <Button label="Home page" variant="primary" href={asset('/')} />
                <Button label="Zur Startseite" href={asset('/de/')} />
              </div>
            </section>
          </Frame>
        </Providers>
      </body>
    </html>
  );
}
