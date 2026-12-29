# Project instructions

## Commit and push completed work

The user requests automatic commits after each meaningful completed change and applicable validation. Use author and committer **Tran Tuan Nghia <trantuannghia2457@gmail.com>**, matching this repository's original user-authored email. Never use Codex/OpenAI as author and never add an AI co-author trailer. Commit task-related files only; exclude unrelated local settings, secrets, and generated output. Use truthful commit messages, no empty/backdated activity commits. Report the commit hash and actual publication status. **Push automatically:** on 25 October 2026 Nghia asked that every completed change be committed and then pushed to GitHub without asking first. After the validation passes, push the commit to `origin` on the current branch (normally `main`, which Vercel deploys), and report the pushed range. Fetch first; if the remote has new commits, integrate them by fast-forward or a normal merge, never a rebase of published history. Do not push if validation fails for a reason the change caused, if the push would need `--force`, or if secrets or unrelated files would be included: stop and report instead. A failure that already exists on clean `main` does not block the push, but say so. Never force-push or rewrite history without explicit instruction. This preference also lives in the user's global Codex AGENTS.md for other projects.

## One page

On 27 December 2026 Nghia asked for the whole site to be redesigned as one minimal page. This replaces the five-page structure, Neon Dark and Neon Light, the theme toggle, the TOM wordmark, the page-transition curtain and the Smile to Collaborate demo. Do not bring any of them back unless Nghia asks.

- The public site is a single page with anchor links: introduction, research and projects, experience and education, achievements, contact. Nghia asked for the full set to stay listed: the UAV localization research, Innate, Movago and AquaGuard, the internship, all five competition prizes, Dean's List and Class Representative. On 29 December 2026 Nghia asked to remove the pothole surface reconstruction project from the homepage; do not add it back unless Nghia asks. Do not add pages, routes, cards or badges. When something new goes in, something weaker comes out: the page should take one to two minutes to read.
- `/43030` is a separate web: submitted UTS coursework that a report links to. It has its own entry (`43030.html`) and folder (`coursework/`). Nghia asked for it to stay as detailed as it was, so do not trim it; keep its evidence sections and its certificate files. On 27 December 2026 Nghia asked for it to look exactly like the homepage, so it loads `src/styles.css`, with extras in `coursework/coursework.css`. The length limit here does not apply to it. Never link to it from the homepage.
- `/admin` is Nghia's sign-in to view or delete photos saved by the retired Smile demo. It is not linked either.
- Old addresses redirect to the matching anchor in `vercel.json`. Keep those anchors when editing.

## Content

- Nghia is first an AI student and researcher (computer vision, robotics, trustworthy AI, UAV localization and perception). Odylytics supports that identity and does not lead it.
- The name is **Tuan Nghia (Trần Tuấn Nghĩa)**. On 30 December 2026 Nghia asked for this in place of "Nghia Tran"; do not change it back.
- All homepage copy lives in `src/content.js` and `src/App.jsx`. Do not invent results, publication links, testimonials or profile URLs. The UAV localization paper is a manuscript in preparation: never call it submitted, accepted or published.
- The CV link opens `public/Resume_TranTuanNghia.pdf`, a copy of the master CV in `../Resume`. Nghia chose the full CV over the research one. Copy it again when the master changes.
- `scholarUrl` in `src/content.js` is null until Nghia supplies it. Never use a dead link. Email links open drafts and never send.

## Design

Read [DESIGN.md](DESIGN.md) before styling. Homepage color tokens live only in `src/styles.css`; light and dark follow the visitor's system setting.

## Validation

Run `npm test`, `npm run test:browser` and `npm run build` after every change. The browser tests use Google Chrome. No lint or TypeScript command is configured; do not claim otherwise. Keep the dev server running during requested live review.
