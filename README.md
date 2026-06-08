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

## Sanity CMS

The blog fetches posts from Sanity project `al9s48yf` (dataset: `production`).

### 1. Run the studio locally

```bash
cd studio-chrisblog
npm install
npm run dev
```

Open the studio, create **Post** documents, and publish them.

### 2. Environment variables

Copy `.env.example` to `.env` for local dev:

```
VITE_SANITY_PROJECT_ID=al9s48yf
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
```

Add the same variables in **Vercel → Project Settings → Environment Variables**.

### 3. Allow your domain (CORS)

In [sanity.io/manage](https://www.sanity.io/manage) → your project → **API** → **CORS origins**, add:

- `http://localhost:5173`
- Your Vercel URL (e.g. `https://blog-app.vercel.app`)

Without this, the live site cannot fetch posts from the browser.

### 4. Deploy the studio (optional)

```bash
cd studio-chrisblog
npm run deploy
```

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add the Sanity env variables above
4. Configure CORS in Sanity

`vercel.json` is included for React Router client-side routing.

## Fallback content

If Sanity has no published posts yet, the blog shows placeholder posts until content is added in the studio.
