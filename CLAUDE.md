# Repository instructions for Claude

## Git workflow

- Commit directly to the `main` branch and push every change to `origin main` automatically.
- Do not create feature branches or pull requests unless explicitly asked.

## Search engine indexing

- This site must stay **no-indexed**. `vercel.json` sends `X-Robots-Tag: noindex, nofollow, noarchive` on every path; never remove it.
- Every HTML page must also include `<meta name="robots" content="noindex, nofollow">` in its `<head>`.
- Do not add a `robots.txt` that disallows crawling: crawlers that can't fetch a page never see its noindex tag, so the URL can still get indexed.
- Do not add a sitemap.
