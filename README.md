# Aaryan Shrestha — Portfolio

Source of **[www.aaryanshrestha00.com.np](https://www.aaryanshrestha00.com.np)** — the portfolio of Aaryan Shrestha, a full stack developer in Kathmandu, Nepal.

Single-page site covering selected work (nepXpress, Task Management API, GharBato), experience, education, toolkit and contact.

## Stack

- [Next.js](https://nextjs.org) 15 (App Router) with React 18 and TypeScript
- Tailwind CSS 4, `next/font` for the Newsreader + IBM Plex Mono pairing
- `next-themes` for the light/dark toggle, `lucide-react` for icons
- All page content comes from one file: [`lib/content.ts`](lib/content.ts)
- `@vercel/analytics` for traffic; no cookies, no third-party scripts

## SEO layer

[`app/layout.tsx`](app/layout.tsx) exports the metadata (canonical, Open Graph profile, Twitter card, `googlebot` directives) plus `Person` / `WebSite` / `ProfilePage` JSON-LD generated from `lib/content.ts`. [`app/sitemap.ts`](app/sitemap.ts) and [`app/robots.ts`](app/robots.ts) produce `/sitemap.xml` and `/robots.txt`. The favicon set (`favicon.ico` 16/32/48, `icon.png` 512, `apple-icon.png` 180) and `opengraph-image.png` are generated from `public/images/aaryan-profile.png` with [sharp](https://sharp.pixelplumbing.com). Preview builds are noindexed so only the production URL competes in search.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploying

`git push origin main` builds the project on Vercel (`v0-portfolio-with-profile`). DNS is at Cloudflare, where `www` is a CNAME to `cname.vercel-dns.com`.
