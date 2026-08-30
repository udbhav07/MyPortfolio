# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # dev server (Vite, HMR)
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint (flat config, react-hooks + react-refresh rules)
```

There are no tests. Verify changes with `npm run lint` and `npm run build`.

## What this is

Personal portfolio of Udbhav Sai Kukkadapu (React 19 + Vite, plain JavaScript, vanilla CSS — no Tailwind, no TypeScript). Deployed on Vercel; every push to `main` auto-deploys. The owner is learning React with this project — when making changes, explain the *why* and prefer guiding over silently rewriting.

## Architecture: everything is data-driven

The core rule: **content lives in `src/data/*.json`, never in components.** Components import a JSON file and `.map()` over it. Resume updates, new trips, new links = JSON edits only. Keep it that way — don't hardcode content strings into JSX.

- `profile.json` — name, roles (hero rotates these), about, email, `links` (resume/github/linkedin/instagram). Phone number is deliberately excluded (privacy).
- `experience.json`, `education.json`, `projects.json`, `skills.json`, `achievements.json`, `leadership.json`, `hobbies.json` — one section component each in `src/sections/`.
- `life.json` — powers the `/life` page (see below).

Empty-string fields (e.g. a project's `link`) mean "hide that UI" — components use `{value && <element>}` conditionals.

## Structure

- `src/pages/` — `Home.jsx` (composes all sections, each wrapped in `<Reveal>`) and `Life.jsx`. Routes live in `App.jsx`: `/`, `/life`, and `/trips` → redirect to `/life`.
- `src/sections/` — one component + CSS file per home-page section.
- `src/components/` — shared: `Navbar` (sticky glass, hash-links like `/#projects`, mobile hamburger), `Footer`, `SectionHeading`, `Reveal` (IntersectionObserver fade-up), `PhotoTile` (image with placeholder fallback via `onError`), `Lightbox`, `MomentModal`.
- `src/index.css` — **design tokens** (`:root` CSS custom properties: colors, gradient, fonts, radius) plus shared utilities (`.container`, `.card`, `.chip`, `.btn`, `.section`, `.reveal`, `.gradient-text`). Change theme here, not in component CSS. Section anchors rely on `scroll-margin-top` + the `ScrollManager` component in `App.jsx` (scrolls to `location.hash` after route changes).

## The Life page system

`/life` is a bento grid of "moments" (trips, work, competitions) from `life.json`:

- Each moment: `slug`, `category` (free text — **filter chips are generated from the set of categories in the data**), `title`, `place`, `date`, `story`, `photos[]`, optional `size` (`"big"` = 2×2 tile, `"wide"` = 2×1), optional `cover` (defaults to first photo), optional `coverPosition` (CSS object-position for the tile crop, e.g. `"50% 32%"`).
- Photos live in `public/photos/life/<slug>/` and are referenced by bare filename in the JSON. A listed-but-missing photo renders as a styled placeholder tile (`PhotoTile`'s `onError` state), so entries can exist before photos do.
- Interaction stack: tile click → `MomentModal` (story + gallery) → photo click → `Lightbox` on top. Esc closes one layer at a time (the modal ignores Esc while its lightbox is open). Both overlays save/restore `document.body.style.overflow` — preserve that when touching them.

## Photos

- Browsers can't show HEIC — convert to JPG before adding (a `heic-convert` script was used previously in the Claude scratchpad).
- Downscale anything wider than 1920px / heavier than ~600 KB (a `sharp` script exists in the scratchpad: reads file into memory with `sharp.cache(false)` — required on Windows to overwrite in place; OneDrive can also briefly lock freshly-added files).
- Name photo files by content (`gurudongmar-lake.jpg`), not camera names.

## Deployment

Two targets, both fed by `npm run build` (output: `dist/`):

- **Vercel** (live): every push to `main` auto-deploys. `vercel.json` has the SPA rewrite (all routes → `index.html`, needed for `/life` deep links) **and security headers including a CSP** (`script-src 'self'`; styles allow Google Fonts + `'unsafe-inline'` because React inline `style` attributes need it). If you add any external script/font/image source, the CSP must be updated in the same change or the deployed site silently blocks it — local dev won't show this because headers only apply on Vercel.
- **Cloudflare Workers**: `wrangler.jsonc` serves `dist/` as static assets (`not_found_handling: "single-page-application"` is the rewrite equivalent); `public/_headers` carries the same security headers, since Cloudflare ignores `vercel.json`. Deploy with `npx wrangler deploy` after a build.

**The CSP is duplicated in `vercel.json` and `public/_headers` — change both together.**
