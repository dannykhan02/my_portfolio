# Daniel Kemboi, portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Motion.

Design: a light "inspection report" layout (paper, slate data panels, ice-mint highlights) with a generated glass terrain.
Sections: Hero, Work (project index that opens into case-study infographics), About (profile, timeline, certifications), Contact.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Edit content

All text, projects, experience and skills live in `content/site.ts`.
Adding a project is a data edit: add an entry to `projects` and drop its screenshot in `public/`.

## Deploy

The site builds to static files (`output: "export"`), so it can go on Netlify, Vercel or any static host.

- Netlify: build command `npm run build`, publish directory `out`.
- Vercel: import the repo; no settings needed.

## Accessibility and motion

- Four motions only: hero light sweep, scroll-driven word reveal, view transition between case studies, hotspot card.
  All turn off under `prefers-reduced-motion`.
- Native `<dialog>` menu, skip link, landmarks, one `h1`, 44px touch targets. axe reports no WCAG AA violations.
- Case studies live in `caseStudies` in `content/site.ts`; terrain images are in `public/terrain-*.webp`.

## Search engines and the custom domain

Every project in `content/site.ts` gets its own page at `/work/<slug>/` with its own
title, description, share image (`public/og/<slug>.png`) and structured data. The
sitemap (`/sitemap.xml`) and `robots.txt` are generated at build time.

When the custom domain is ready:

1. Add it in Netlify under Domain management.
2. Set `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) in Site settings > Environment variables, then redeploy. Canonical links, the sitemap, robots.txt, share previews and structured data all switch to it.
3. Uncomment the redirect at the bottom of `netlify.toml` and put in the domain, so the Netlify address forwards to it.
4. Add the domain to Google Search Console and submit `https://yourdomain.com/sitemap.xml`.
