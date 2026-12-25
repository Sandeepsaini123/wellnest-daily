# WellNest Daily

A static wellness blog built with Next.js 15 and Tailwind CSS, covering practical health guides across 6 topics.

🌐 **Live site:** [wellnestdaily.pages.dev](https://wellnestdaily.pages.dev)

---

## Topics Covered

- **Gut Health** — digestion, food habits, everyday gut care
- **Weight Loss & Detox Drinks** — hydration, healthy drinks, sustainable routines
- **Ear Health & Ear Pain Relief** — ear symptoms, safe ear care
- **Teeth Whitening & Oral Care** — stain prevention, whitening basics
- **Blood Sugar Support** — balanced eating and lifestyle habits
- **Nail Fungus Treatment** — foot and nail care, treatment options

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 | Framework (static export / SSG) |
| React 19 | UI |
| TypeScript | Type safety |
| Tailwind CSS 3 | Styling |
| Cloudflare Pages | Hosting |

---

## Project Structure

```
wellnest/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Homepage
│   ├── [category]/       # Category listing pages
│   │   └── [slug]/       # Individual article pages
│   ├── about/
│   ├── contact/
│   ├── topics/
│   └── ...legal pages
├── components/           # Reusable UI components
├── data/
│   ├── articles/         # Article content per category
│   │   ├── gut-health.ts
│   │   ├── teeth-whitening.ts
│   │   ├── nail-fungus.ts
│   │   └── ...
│   ├── articles.ts       # Combined export + helpers
│   └── categories.ts     # Category definitions
├── lib/
│   ├── site.ts           # Site name, URL, tagline
│   └── images.ts         # Image registry
└── public/images/        # All static images
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

---

## Deployment

Deployed on **Cloudflare Pages** via GitHub auto-deploy.

Every push to `main` triggers a new build automatically.

Build settings:
- **Build command:** `npx next build`
- **Output directory:** `out`
- **Node version:** 20

---

## Adding New Articles

Open the matching file in `data/articles/` (e.g. `gut-health.ts`) and append a new entry to the `inputs` array. The article will automatically appear on the category page, sitemap, and homepage feed.
