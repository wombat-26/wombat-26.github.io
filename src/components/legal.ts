/**
 * Legal notice and privacy policy. Update both languages together, and check the policy
 * again before adding anything that stores data or loads from another server.
 */
/** Street, city, phone and email are kept encoded in encoded.ts. */
export const owner = {
  name: 'Matthias Eckardt',
};

export type LegalPage = 'imprint' | 'privacy';
type Section = {head: string; text: string[]; contact?: true; list?: string[]; links?: [string, string][]};
type Page = {title: string; intro: string; sections: Section[]; date?: string};

const github = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';
const apple = 'https://www.apple.com/legal/privacy/';

const en: Record<LegalPage, Page> & {phone: string; email: string; country: string; noScript: string} = {
  phone: 'Phone',
  email: 'Email',
  country: 'Germany',
  noScript: 'Street, phone number and email address need JavaScript. Please switch it on to see them.',
  imprint: {
    title: 'Legal notice',
    intro: 'Information according to section 5 of the German Digital Services Act (DDG).',
    sections: [{head: 'Provider and contact', text: [], contact: true}],
  },
  privacy: {
    title: 'Privacy',
    intro: 'No cookies, no tracking, no advertising. This website collects only what is technically needed to deliver it.',
    date: 'Last updated: December 2026',
    sections: [
      {head: 'Controller', text: ['Responsible under the General Data Protection Regulation (GDPR):'], contact: true},
      {
        head: 'No cookies and no tracking',
        text: [
          'This website sets no cookies and stores nothing in your browser’s local storage. It uses no analytics, no advertising, no contact forms and no embedded content from social networks. That is why there is no cookie banner.',
          'Fonts, images and scripts come from the same server as the page. The Moon distance and the scroll effects are calculated in your browser; nothing is sent.',
          'One exception: if you select “Open the match JSON”, your browser fetches the match data from raw.githubusercontent.com, a server of GitHub. GitHub then receives your IP address, as described under “Hosting on GitHub Pages”.',
        ],
      },
      {
        head: 'Hosting on GitHub Pages',
        text: [
          'The website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. In the EU, GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands, is the contact.',
          'When you open a page, your browser sends technical data such as your IP address, the time, the page requested and the browser type. GitHub states that it logs and stores visitors’ IP addresses for security purposes. I have no access to these logs and cannot say how long GitHub keeps them.',
          'The legal basis is Article 6(1)(f) GDPR. The legitimate interest is to provide this website reliably and securely.',
          'Data may be transferred to the USA. GitHub is certified under the EU-U.S. Data Privacy Framework, for which the European Commission has adopted an adequacy decision (Article 45 GDPR), and also uses the Commission’s standard contractual clauses.',
        ],
        links: [['GitHub privacy statement', github]],
      },
      {
        head: 'Contact by email or phone',
        text: [
          'If you write or call, I use your details only to deal with your request. The legal basis is Article 6(1)(b) GDPR where it concerns a contract or steps towards one, otherwise Article 6(1)(f) GDPR, the legitimate interest in answering you.',
          'I delete the messages when they are no longer needed, unless the law requires me to keep them longer.',
          'My mailbox is with Apple (iCloud). For people in the European Economic Area, Apple Distribution International Limited, Ireland, is responsible. Apple covers transfers to countries outside the EEA with standard contractual clauses.',
        ],
        links: [['Apple privacy policy', apple]],
      },
      {
        head: 'Links to other websites',
        text: ['Links lead to GitHub, LinkedIn, the App Store and Netlify, among others. Data goes to those providers only when you follow a link. Their own privacy policies apply there.'],
      },
      {
        head: 'Your rights',
        text: ['Under the GDPR you have the right to:'],
        list: [
          'access to your data (Article 15)',
          'rectification (Article 16)',
          'erasure (Article 17)',
          'restriction of processing (Article 18)',
          'data portability (Article 20)',
        ],
      },
      {
        head: 'Right to object',
        text: ['Where processing is based on Article 6(1)(f) GDPR, you may object to it at any time on grounds relating to your particular situation (Article 21 GDPR). An informal message is enough.'],
      },
      {
        head: 'Right to complain',
        text: ['You may complain to a data protection authority (Article 77 GDPR). The one responsible for me is the Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach, Germany.'],
        links: [['Data protection authority for Bavaria', 'https://www.lda.bayern.de/']],
      },
      {
        head: 'No obligation, no automated decisions',
        text: ['You are not obliged to provide personal data. Without the IP address, however, the page cannot be delivered. There is no automated decision-making or profiling.'],
      },
    ],
  },
};

const de: typeof en = {
  phone: 'Telefon',
  email: 'E-Mail',
  country: 'Deutschland',
  noScript: 'Anschrift, Telefonnummer und E-Mail-Adresse brauchen JavaScript. Bitte schalten Sie es ein, um sie zu sehen.',
  imprint: {
    title: 'Impressum',
    intro: 'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).',
    sections: [{head: 'Anbieter und Kontakt', text: [], contact: true}],
  },
  privacy: {
    title: 'Datenschutz',
    intro: 'Keine Cookies, kein Tracking, keine Werbung. Diese Website erhebt nur, was für ihre Auslieferung technisch nötig ist.',
    date: 'Stand: Dezember 2026',
    sections: [
      {head: 'Verantwortlicher', text: ['Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO):'], contact: true},
      {
        head: 'Keine Cookies, kein Tracking',
        text: [
          'Diese Website setzt keine Cookies und legt nichts im lokalen Speicher Ihres Browsers ab. Sie verwendet keine Besucherstatistik, keine Werbung, keine Kontaktformulare und keine eingebetteten Inhalte sozialer Netzwerke. Deshalb gibt es auch kein Cookie-Banner.',
          'Schriften, Bilder und Skripte kommen vom selben Server wie die Seite. Die Mondentfernung und die Scroll-Effekte berechnet Ihr Browser selbst; dabei wird nichts übertragen.',
          'Eine Ausnahme: Wenn Sie „Spiel-JSON öffnen“ wählen, holt Ihr Browser die Spieldaten von raw.githubusercontent.com, einem Server von GitHub. GitHub erhält dabei Ihre IP-Adresse, wie unter „Hosting bei GitHub Pages“ beschrieben.',
        ],
      },
      {
        head: 'Hosting bei GitHub Pages',
        text: [
          'Die Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. Ansprechpartner in der EU ist die GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande.',
          'Beim Aufruf einer Seite übermittelt Ihr Browser technische Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp. GitHub gibt an, die IP-Adressen der Besucher aus Sicherheitsgründen zu protokollieren und zu speichern. Ich habe keinen Zugriff auf diese Protokolle und kann nicht angeben, wie lange GitHub sie aufbewahrt.',
          'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt darin, diese Website zuverlässig und sicher bereitzustellen.',
          'Dabei können Daten in die USA übermittelt werden. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert, für das ein Angemessenheitsbeschluss der Europäischen Kommission besteht (Art. 45 DSGVO), und verwendet zusätzlich die Standardvertragsklauseln der Kommission.',
        ],
        links: [['Datenschutzerklärung von GitHub (Englisch)', github]],
      },
      {
        head: 'Kontakt per E-Mail oder Telefon',
        text: [
          'Wenn Sie mir schreiben oder mich anrufen, verwende ich Ihre Angaben nur, um Ihr Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um einen Vertrag oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 lit. f DSGVO, das berechtigte Interesse an der Beantwortung.',
          'Ich lösche die Nachrichten, sobald sie nicht mehr gebraucht werden, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
          'Mein Postfach liegt bei Apple (iCloud). Für Personen im Europäischen Wirtschaftsraum ist die Apple Distribution International Limited, Irland, verantwortlich. Übermittlungen in Länder außerhalb des EWR sichert Apple über Standardvertragsklauseln ab.',
        ],
        links: [['Datenschutzrichtlinie von Apple', apple]],
      },
      {
        head: 'Links zu anderen Websites',
        text: ['Links führen unter anderem zu GitHub, LinkedIn, zum App Store und zu Netlify. Daten gehen erst dann an diese Anbieter, wenn Sie einem Link folgen. Dort gelten deren eigene Datenschutzerklärungen.'],
      },
      {
        head: 'Ihre Rechte',
        text: ['Nach der DSGVO haben Sie das Recht auf:'],
        list: [
          'Auskunft über Ihre Daten (Art. 15)',
          'Berichtigung (Art. 16)',
          'Löschung (Art. 17)',
          'Einschränkung der Verarbeitung (Art. 18)',
          'Datenübertragbarkeit (Art. 20)',
        ],
      },
      {
        head: 'Widerspruchsrecht',
        text: ['Soweit die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht, können Sie ihr aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO). Eine formlose Nachricht genügt.'],
      },
      {
        head: 'Beschwerderecht',
        text: ['Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO). Für mich zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.'],
        links: [['Bayerisches Landesamt für Datenschutzaufsicht', 'https://www.lda.bayern.de/']],
      },
      {
        head: 'Keine Pflicht, keine automatisierten Entscheidungen',
        text: ['Sie sind nicht verpflichtet, personenbezogene Daten bereitzustellen. Ohne IP-Adresse kann die Seite allerdings nicht ausgeliefert werden. Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.'],
      },
    ],
  },
};

export const legal = {en, de};
export const legalPath = {
  en: {imprint: '/imprint/', privacy: '/privacy/'},
  de: {imprint: '/de/impressum/', privacy: '/de/datenschutz/'},
} as const;
