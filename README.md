# Udbhav Sai Kukkadapu — Portfolio

Personal portfolio built with **React + Vite**. Dark developer theme, fully
data-driven: all content lives in JSON files, so updating the site never
requires touching component code.

## Run locally

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # production build → dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## Where things live

| What | Where |
|---|---|
| All text content (resume, hobbies, life moments) | `src/data/*.json` |
| Design tokens (colors, fonts, spacing) | `src/index.css` `:root` block |
| Reusable components (Navbar, Lightbox, …) | `src/components/` |
| Home page sections (Hero, Experience, …) | `src/sections/` |
| Pages (`/` and `/life`) | `src/pages/` |
| Life page photos | `public/photos/life/<slug>/` |

## Updating content

- **Resume changes** → edit the matching file in `src/data/` (e.g. a new
  internship goes in `experience.json`). The UI renders whatever is there.
- **New life moment** (trip, hackathon, competition…) → add an entry to
  `src/data/life.json`, create `public/photos/life/<slug>/`, drop photos in,
  list their filenames in the entry's `photos` array. Missing photos render
  as placeholder tiles.

## Deploying (Vercel)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import this repo
3. Vercel auto-detects Vite — accept the defaults and deploy

Every push to `main` auto-deploys after that. `vercel.json` contains the SPA
rewrite so direct links to `/life` work.
