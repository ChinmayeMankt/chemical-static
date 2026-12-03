# Chemical Static

How to tell the difference between your actual life and a biological bottleneck.

A single page educational web app by Chinmaye Mankatalia (B.Tech Biotechnology, Delhi Technological University). It teaches Indian readers to read ferritin, vitamin B12 and vitamin D on their lab reports, explains where lab ranges and the evidence disagree, and helps them prepare questions for a physician.

**Education only. Not medical advice. Discuss lab values with a physician.**

## Stack

Next.js 15 (App Router, TypeScript), Tailwind CSS 4, no backend. Everything runs in the browser; checklist ticks are saved in `localStorage` on the reader's device only.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, must pass before any deploy
npm start          # serve the production build
```

Open Graph tags use `https://chemical-static.vercel.app` by default (via `metadataBase`). Override with `NEXT_PUBLIC_SITE_URL` only if the project name has to change. WhatsApp needs this absolute URL.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/thresholds.ts` | **The audit file.** Every decoder band, unit conversion and its source URL. |
| `src/data/sources.ts` | Numbered source list used by inline citations and the Sources section. |
| `src/data/checklist.ts` | Reset checklist items with their sources. |
| `src/components/Decoder.tsx` | Interactive decoder: sex toggle, sliders, unit conversion, summary, copy questions. |
| `src/components/Checklist.tsx` | localStorage checklist. |
| `src/components/ShareButtons.tsx` | Web Share API with WhatsApp, X and clipboard fallbacks. |
| `src/components/Cite.tsx` | Inline `[n]` citation markers. |
| `src/app/page.tsx` | Page copy and layout. |
| `src/app/opengraph-image.tsx` | Generated 1200 x 630 preview image (also used for X). |

## Editorial rules

1. Every threshold and scientific claim needs a real source in `sources.ts` and an inline marker.
2. Label evidence honestly: guideline cutoff, trial evidence, guidelines disagree, no outcome evidence, or mechanism only.
3. When guidelines disagree, show each one.
4. Calm, clinical tone. No analogies in scientific explanations. Avoid hyphens and em dashes in page copy.
5. Every line of code carries a plain language comment.

## Not done yet

Public repository: [ChinmayeMankt/chemical-static](https://github.com/ChinmayeMankt/chemical-static). Live site: [chemical-static.vercel.app](https://chemical-static.vercel.app).
