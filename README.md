# Florent Tariolle Portfolio

Personal research portfolio built with Astro and deployed on Vercel at [tariolle.com](https://tariolle.com).

## Development

```bash
pnpm install
pnpm dev
pnpm build
pnpm test   # builds, serves and checks the site with Playwright
```

`BASE_URL=https://<deployment>.vercel.app pnpm test` runs the same checks against a deployment (set `VERCEL_AUTOMATION_BYPASS_SECRET` for protected previews). Each run saves full-page screenshots under `test-results/`.

Projects live in `src/content/work/` (one Markdown file each, validated by `src/content.config.ts`), the introduction in `src/content/about.md`, and contact details in `src/data/profile.ts`; the CV is synchronized from `Tariolle/curriculum-vitae` at build time. Pushes to `main` deploy to production, other branches get a Vercel preview URL, and each new CV build in `Tariolle/curriculum-vitae` triggers a redeploy through a Vercel deploy hook. `/dash-vmc/` is proxied from the `Tariolle/dash-vmc` GitHub Pages site.
