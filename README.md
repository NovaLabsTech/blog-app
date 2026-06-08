# chrisblog

A clean personal blog built with React 18 and Vite, with a Sanity CMS studio for content management.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |

## Project structure

```
src/                  # React blog frontend
studio-chrisblog/     # Sanity Studio (content management)
```

## Routes

| Path          | Page                |
| ------------- | ------------------- |
| `/`           | Welcome page        |
| `/blog`       | All posts           |
| `/blog/:slug` | Single post         |

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite — no extra config needed
4. Add environment variables (when Sanity is connected):
   - `VITE_SANITY_PROJECT_ID`
   - `VITE_SANITY_DATASET` (usually `production`)
   - `VITE_SANITY_API_VERSION` (e.g. `2024-01-01`)

`vercel.json` is included for React Router client-side routing.

## Sanity Studio

The CMS lives in `studio-chrisblog/`:

```bash
cd studio-chrisblog
npm install
npm run dev
```

Deploy the studio with `npm run deploy` from that folder.

## Environment variables

Copy `.env.example` to `.env` and fill in your Sanity project details for local development.
