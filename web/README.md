# Post-Disaster Damage Assessment — Mentor Demo

Interactive Next.js research prototype for the B.Tech minor project:

**AI-Assisted Post-Disaster Infrastructure Damage Assessment and Decision Support using Multi-Temporal Satellite Imagery**

Team: Akanksha, Janvi, Bhoomi · Guide: Dr. Tripti Rathee · IT, MSIT New Delhi

## Quick start (local)

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server (port **3000**) |
| `npm run build` | Production build |
| `npm run start` | Serve production build (port **3000**) |

## Demo mode

Inference uses **precomputed** predictions on 9 curated pre/post satellite pairs. The UI labels this as “Demo inference” — there is no live neural forward pass in this build.

## Mentor walkthrough (≈ 3–5 min)

1. **Landing** — brand + problem framing; note team / guide.
2. **Dataset** — 162,787 → 149,221 · 2,222 pairs · image-level split / leakage note.
3. **Model** — Siamese ResNet18 diagram (shared weights, abs-diff, 512→256→4).
4. **Inference (core)** — click Samples 01–09; show PRE|POST, class, confidence, probability bars.
5. **GIS Map** — Iran port study area (~27.1618, 56.2251); class-colored markers + legend.
6. **Results** — baseline vs improved Acc / Macro-F1; confusion matrix; status table.

## Sample pairs

Images live in `web/public/samples/` as `sample-XX-pre.png` / `sample-XX-post.png`. Pairing from UUID uploads is documented in `web/src/data/samples.ts`.

## Stack

Next.js 15 · TypeScript · Tailwind · MapLibre (`react-map-gl`) · next/font (Syne + DM Sans)
