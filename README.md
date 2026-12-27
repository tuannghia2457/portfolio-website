# Nghia Tran, personal website

One page built with React 18 and Vite, deployed by Vercel from `main` to https://tuannghia.odylytics.com.

## Run

Node.js 20.19+ and npm are required.

```bash
npm install
npm run dev
```

```bash
npm test               # links, redirect targets and color contrast
npm run test:browser   # desktop and phone checks in Google Chrome
npm run build
```

## Structure

- `src/content.js`: projects, timeline, achievements and profile links. Edit this to update the site.
- `src/App.jsx`: the page. `src/styles.css`: all styling and color tokens.
- `vercel.json`: redirects from the old multi-page addresses to anchors.
- `public/Resume_TranTuanNghia.pdf`: copy of the master CV in `../Resume`. Replace it when that file changes.
- `43030.html` and `coursework/`: the separate web at `/43030` for UTS coursework, not linked from the homepage.
- `src/pages/AdminPage.jsx`, `src/lib/smile-store.js`, `supabase/`: `/admin`, the owner's sign-in to view or delete photos saved by the retired Smile demo. It needs the two variables in `.env.example`.

To add a Google Scholar profile, set `scholarUrl` in `src/content.js`. The multi-page version of the site is in the git history before 27 December 2026.
