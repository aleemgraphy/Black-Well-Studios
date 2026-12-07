# Black Well Studios

A modern, editorial marketing site for **Black Well Studios** — a film and visual storytelling studio based in Kampala, Uganda, working across East Africa.

> Stories. Brands. Africa.

![Black Well Studios homepage](preview/home-desktop.png)

---

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- Hand-written CSS with design tokens — no UI framework, no runtime styling library
- Self-hosted variable fonts through `next/font/local`
- [Lucide](https://lucide.dev) icons
- Fully static pages with one dynamic contact endpoint

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, selected work, studio, services, process, quote, CTA |
| `/work` | Filterable portfolio index with animated grid |
| `/work/[slug]` | Six statically generated case-study pages |
| `/studio` | Approach, values, capabilities and locations |
| `/services` | Six service cards plus workflow and FAQs |
| `/services/[slug]` | Six statically generated service detail pages |
| `/contact` | Contact details, validated project brief form, FAQs |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated SEO and PWA routes |

## Run it locally

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck   # strict TypeScript check
npm run build       # production build
npm run start       # serve the production build
```

## Editing content

Most copy, services, projects, FAQs and contact details live in one typed file:

- **`lib/site.ts`** — site config, navigation, projects, services, values, process, FAQs, budget/timeline options.

Other useful files:

- `app/globals.css` — design tokens and the complete responsive visual system.
- `components/` — header, footer, artwork, work grid, contact form and shared sections.
- `app/` — routes and page-level metadata.
- `scripts/make-assets.py` — regenerates `public/og.png` and the app icons with Pillow. Adjust the Windows font paths if you run it elsewhere.

### Portfolio artwork

The project artwork is intentionally generated in CSS (`components/artwork.tsx` + the `.artwork--*` styles in `app/globals.css`) so the site is complete without stock imagery. It is **not** a substitute for real project stills.

When stills are ready:

1. Add images under `public/images/`.
2. Replace the `<Artwork />` in `components/work-card.tsx` and the case-study hero gallery with `next/image`.
3. Keep the artwork component as a fallback for projects without imagery.

## Contact form

The form validates on the client, then posts JSON to `app/api/contact/route.ts`. The API validates again, filters honeypot submissions and forwards the brief to a webhook.

Create `.env.local` and point `CONTACT_WEBHOOK_URL` at a form service or automation endpoint (Formspree, Make, Zapier, a CRM, or your own handler):

```bash
CONTACT_WEBHOOK_URL=https://example.com/hooks/blackwell-brief
```

If no webhook is configured, the route logs a short line to the server console so the complete flow can still be tested in development. **Connect a real delivery service before launch.**

The submitted payload contains: `name`, `email`, `organisation`, `service`, `budget`, `timeline`, `brief`, `submittedAt`.

## SEO and metadata

- Update `site.url` in `lib/site.ts` to the production domain — it drives canonical URLs, Open Graph metadata, `sitemap.xml` and `robots.txt`.
- Page metadata is defined in each `page.tsx`; the root template, default Open Graph image and organisation JSON-LD live in `app/layout.tsx` and `app/page.tsx`.
- Replace the placeholder social URLs in `site.socials` before publishing.
- `public/og.png` is a 1200×630 branded share image.

## Accessibility and motion

- Skip link, semantic landmarks, one `<h1>` per page and visible focus states.
- Keyboard-accessible mobile menu with a focus trap, Escape to close and body-scroll locking.
- Native `<details>` FAQs.
- Form errors are associated with inputs, and focus moves to the first invalid field.
- `prefers-reduced-motion` disables marquee, reveal and decorative motion.
- Responsive from 320px upward; no horizontal overflow at tested breakpoints.

## Project structure

```text
app/
  api/contact/route.ts   Contact form endpoint
  work/[slug]/           Case-study template
  services/[slug]/       Service template
  globals.css            Design system and responsive styles
  layout.tsx             Fonts, metadata, header/footer shell
components/              UI and interactive components
lib/site.ts              Typed content model
public/fonts/            Self-hosted fonts + OFL license
public/                  OG image, icons
preview/                 Desktop and mobile screenshots
scripts/make-assets.py   Brand asset generator
```

## Design system

- **Palette:** near-black `#0a0a09`, warm ivory `#f2efe6`, acid lime `#d9ff43`, warm grey neutrals.
- **Type:** Space Grotesk (display), DM Sans (body), Instrument Serif (italic accents).
- **Layout:** 12-column editorial grid, oversized display type, hairline rules, grain and gradient artwork.
- **Motion:** restrained reveals, a slow marquee and a rotating studio badge — all reduced-motion aware.

## Before launch

- [ ] Set the production domain in `lib/site.ts`.
- [ ] Confirm the email address and replace placeholder Instagram/Vimeo URLs.
- [ ] Replace the CSS artwork with real project stills and film embeds.
- [ ] Confirm client names, project descriptions and deliverables — sample presentation copy.
- [ ] Connect `CONTACT_WEBHOOK_URL` and test a live submission.
- [ ] Add a privacy page if you collect and store briefs.
- [ ] Set the real social share image/OG copy if the brand changes.

## Deploy

Deploys cleanly to Vercel or any Node host that supports Next.js. Import the repository, set `CONTACT_WEBHOOK_URL` in the project environment, then deploy. No external image domains are required.

## Credits

- Typefaces: Space Grotesk, DM Sans and Instrument Serif, licensed under the SIL Open Font License 1.1. Full license text is in [`public/fonts/OFL.txt`](public/fonts/OFL.txt).
- Icons: [Lucide](https://lucide.dev), ISC License.
- Photography: none — all artwork is CSS-generated.
