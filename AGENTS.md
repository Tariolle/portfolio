# AGENTS.md

Personal portfolio at https://tariolle.com: static Astro + strict TypeScript, deployed on Vercel.

## Where things live
- Projects: `src/content/work/*.md`, one file each. The schema is in `src/content.config.ts`, the body is the description, and `order` sets the position.
- Introduction: `src/content/about.md`. Name, email and profile links: `src/data/profile.ts`.
- Each component styles itself in its `<style>` block. `src/styles/global.css` holds only tokens (`--bg`, `--text`, `--signal`, …) and resets.
- `public/cv.pdf` is fetched at build time from Tariolle/curriculum-vitae. Never edit or commit it.

## Verify every change
- Run `pnpm build` (type check + build), then `pnpm test` (Playwright, desktop + mobile).
- For visual changes, look at the screenshots in `test-results/`.
- Work on a branch. Each push gets a Vercel preview URL; `main` deploys to production.

## Public repository
- Everything committed is public. Only publish information that is already public and attributable to me. Ask before using anything from private repos or notes.
