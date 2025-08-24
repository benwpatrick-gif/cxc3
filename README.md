# codeXcroma

**Micro-tagline:** A codex of color at the threshold.  
**Monogram:** cXc (favicon included as `/public/favicon.svg`).

This is a minimal Next.js (App Router) + Tailwind site that presents your epigraph and artist statement. It’s designed for quick deployment on Vercel and easy updates.

## Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Add your hero image
Place an image at `public/hero.jpg` and the homepage will display it automatically.
- Recommended sizes: 1600–2400px wide (JPG/PNG/WebP).

## Deploy on Vercel
1. Push this folder to a new GitHub repo (e.g., `codexcroma`).
2. In Vercel, **New Project → Import** that repo.
3. Deploy with defaults. After deploy, update `metadataBase` in `app/layout.tsx` to your live URL.

## Customize
- Brand lockup: `CODEXCROMA` (header). Text references use `codeXcroma`.
- Micro-tagline appears under the hero title.
- Colors and shadows are defined in `tailwind.config.ts` and `app/globals.css`.
- Statement text is in `components/Statement.tsx` (and included for copy/download actions).

---

© 2025 codeXcroma — cXc
