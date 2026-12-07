# Repository instructions for Claude

## Git workflow

- Commit directly to the `main` branch and push every change to `origin main` automatically.
- Do not create feature branches or pull requests unless explicitly asked.

## Stack

- Next.js (App Router, TypeScript), deployed on Vercel. `npm run dev`, `npm run build`.
- Sanity CMS will be added later. Until then all content lives in `lib/content/*.ts`, typed in
  `lib/content/types.ts` with the shape of the future Sanity documents. Pages and components read it
  only through the async functions in `lib/content/index.ts`, which will become GROQ queries.
  Keep new content in that layer, never hard-coded in components.
- Styles: `app/styles/base.css` is the design system from the landing pages (omd-lp2);
  `app/styles/site.css` holds the site's own components (header, hero); `app/styles/home.css` the
  homepage sections, each with its own class prefix (`gl-`, `lr-`, `pa-`, …) so nothing collides with
  base.css or the hero (the hero already uses `.lt`, `.fc`, `.pin`). Static files are in `public/assets/`; homepage images are webp in `public/assets/home/`.
- `_research/` is the study of the old site, for reference only (not deployed).

## Search engine indexing

- This site must stay **no-indexed**. `vercel.json` and `next.config.ts` send
  `X-Robots-Tag: noindex, nofollow, noarchive` on every path; never remove either.
- `app/layout.tsx` sets `robots: { index: false, follow: false }` in the root metadata, which puts
  `<meta name="robots" content="noindex, nofollow">` on every page. No page may override it.
- Do not add a `robots.txt` (or `app/robots.ts`) that disallows crawling: crawlers that can't fetch a
  page never see its noindex tag, so the URL can still get indexed.
- Do not add a sitemap (no `app/sitemap.ts`).
