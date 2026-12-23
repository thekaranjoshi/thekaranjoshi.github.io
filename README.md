# Karan Joshi — Portfolio

Next.js (App Router, static export), React, TypeScript and Tailwind CSS. No UI, icon or animation libraries.

## Features

- Interactive terminal and `Ctrl K` command menu, both fully keyboard driven
- Dark and light themes with a View Transitions reveal
- Scroll-driven progress bar, scroll reveal and cursor spotlight
- Pre-rendered HTML, SEO metadata, JSON-LD, sitemap and social image
- Skip link, visible focus states and reduced-motion support

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ at http://localhost:4173
```

## Edit content

All text, projects, jobs and skills are in `src/data/profile.ts`.
To replace the résumé, overwrite `public/Karan_Joshi_Resume.pdf`.

## Deploy to GitHub Pages

1. Create a repository named `thekaranjoshi.github.io`.
2. Push this folder to its `main` branch (including `.github/`).
3. In the repository, open Settings → Pages and set Source to **GitHub Actions**.

The workflow builds and publishes to `https://thekaranjoshi.github.io/` on every push.
