# mysite

Portfolio of five software projects. Static site in English (`/`) and German (`/de/`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static files in out/
npm run preview    # serves out/
```

* **Texts and links:** `src/components/copy.ts`, both languages side by side. TypeScript reports a missing translation.
* **Page:** `src/components/Site.tsx`, styles in `src/app/globals.css`.
* **Astryx theme:** `src/theme/sheet.ts`. After a change run `npx astryx theme build src/theme/sheet.ts`.
* **Moon distance:** `src/components/moon.ts` reads `public/data/moon.bin`, a ten year excerpt (until December 2036) of
  MoonToolX's `moon_de440.bin`. Without the file or after that date the page shows a fixed, dated reading.
* **Below a domain root** (for example a GitHub project page): `BASE_PATH=/mysite npm run build`.

## Scroll effects and galleries

- `src/components/Particles.tsx` forms pictures and line drawings from a particle cloud (canvas) as they scroll into view.
- Headings and panels appear through a grid of dots, in CSS only (`from-dots` in `src/app/globals.css`). Browsers without scroll-driven animations show them at once.
- With reduced motion, or without JavaScript, everything is simply there.
- `src/components/Gallery.tsx` shows the back and forward arrows only when a row is wider than the page.
