# Pocketti landing page (staging)

React + TypeScript + Vite + Tailwind.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Deploy

Hosted on Cloudflare Pages, connected to this repo.

- Build command: `npm run build`
- Output directory: `dist`

Every push to `main` redeploys. This is a staging site, so `public/robots.txt` and `public/_headers` stop search engines from indexing it. Remove both before going live.
