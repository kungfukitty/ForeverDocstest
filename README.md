# ForeverDocs — Frontend (Vercel) + Backend (Render)

This repo is organized for:
- **Frontend**: Vite + React + Tailwind on **Vercel**
- **Backend**: Minimal Express server on **Render** (optional; no API required).

## Structure
```
frontend/   # Vite React SPA with routes and embedded Google Forms
server/     # Minimal Express server with /health
```

## Frontend: Local Dev
```bash
cd frontend
npm i
npm run dev
```

### Deploy to Vercel
1. Push this repo to GitHub.
2. In Vercel: **New Project → Import from GitHub**.
3. Framework preset: **Vite**. Build command auto-detected (`vite build`). Output: `dist`.
4. Root directory: `frontend/`.
5. `vercel.json` already includes SPA rewrites.

## Backend: Deploy to Render (optional)
1. Push repo to GitHub.
2. In Render: **New → Web Service**.
3. Root directory: `server/`.
4. Build command: _none required_.
5. Start command: `npm start`.
6. Node version: default is fine.
7. Health check path: `/health`.

## Editing Content
- Update copy in the page files under `frontend/src/pages/*`.
- Replace Google Form URLs in:
  - `src/pages/Waitlist.tsx`
  - `src/pages/Ambassador.tsx`
  - `src/pages/Sponsor.tsx`

## Mobile
The layout is mobile-first using Tailwind; header nav scrolls horizontally on small screens.

---
