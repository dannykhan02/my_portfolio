# Daniel Kemboi, portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Motion.

The hero is a split-flap departures board that flips in on load (and again on hover).
Projects are listed like a departures board: each row opens into a short case study.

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

- The board respects `prefers-reduced-motion` and shows the final text with no flipping.
- Project rows are buttons with `aria-expanded`; everything works with the keyboard.
