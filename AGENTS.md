# Webino — agent notes

Persian RTL marketing site + customer dashboard + admin console for the "وبینو / webino" brand.
Next.js App Router (15), React 19, TypeScript, hand-written CSS in `styles/`.

## Running in the sandbox

- `docker compose -f docker-compose.base44.yml up -d` — one `web` service (node:22, `npm run dev` on 0.0.0.0:3000).
- Dependencies install on first boot into the named volume `web_node_modules`; source is bind-mounted from `${BASE44_PROJECT_ROOT}` so edits hot-reload.
- Type check inside the container: `docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit`.
- No database and no server-side secrets. All app state is client-side (`localStorage`, key `webino.state.v1`).

## Non-obvious things worth knowing

- **No backend.** Leads, orders, testimonials, stats, settings and projects live in `lib/store.tsx` (React context + localStorage). Public pages that must reflect admin edits (`/portfolio`, case-study pages) read that store on the client and fall back to the seed data in `lib/projects.ts`. Anything persisted only shows up in the browser that wrote it — a real deployment needs a database behind these actions.
- **Store persistence order matters.** The store reads localStorage exactly once (guarded by a ref) and only persists after hydration; a naive "write on every state change" effect let React StrictMode's double-run overwrite saved leads. Keep the `booted` ref guard.
- **Login is a demo.** `/login` offers "ورود مشتری نمونه" and "ورود مدیر (نمایشی)". Navigation after login is deferred ~60ms and the console guards wait 250ms before redirecting, because the guard used to bounce a just-signed-in user back to `/login`.
- **Brand mark.** The uploaded logo PNG had the wordmark in near-black on a black background, so only the mark is usable. `public/brand/webino-mark.png` is that mark flood-filled to transparency; `app/icon.png` is the padded square variant. `components/Logo.tsx` renders it plus a Latin "webino" wordmark; on dark surfaces it sits on a paper tile so the black cursor stays visible.
- **Fonts** come from `@fontsource-variable/vazirmatn` (self-hosted, imported in `app/layout.tsx`). Never add `letter-spacing` to Persian text — it breaks joining.
- **Preview origin gate.** `next.config.mjs` adds `3000-${BASE44_PUBLIC_HOST_SUFFIX}` to `allowedDevOrigins` only when `BASE44_PREVIEW_MODE === "1"`; the compose service passes that variable through.
- **No fake data.** Results, client names, testimonials and metrics are deliberately empty/pending and are labelled «نمونه» or «در انتظار داده تأییدشده». Admin panels for testimonials and stats only publish entries flagged as verified.

## Where content lives

- Services, industries, plans, FAQ, process, values: `lib/content.ts`
- Blog posts: `lib/blog.ts`
- Case studies (seed): `lib/projects.ts`
- Shop catalogue + coupon codes (`WEBINO10`, `GROWTH15`): `lib/products.ts`
- Site metadata / JSON-LD: `app/layout.tsx`; sitemap & robots: `app/sitemap.ts`, `app/robots.ts`

- **Light "Apple" theme + 3D layer.** `styles/scene3d.css` is imported last and re-skins the public chrome (hero, header, footer, CTA band, metrics, pricing, portfolio/blog cover art) to light glass surfaces. The landing 3D lives in `components/HeroScene3D.tsx` (pointer-parallax panels), `components/SpatialShowcase.tsx` (four-card 3D fan) and `components/FilmBand.tsx` (video + play/pause, paused off-screen via IntersectionObserver). Both scenes respect `prefers-reduced-motion`.
- **Brand film asset.** `public/media/webino-film.mp4` is a generated 16s seamless loop (ffmpeg `gradients` layers, forward + reversed concat) with `webino-film.jpg` as poster. Regenerate the poster whenever the film changes; keep it light and small (<1 MB) so autoplay stays cheap.

## Verification

- All routes return 200 with server-rendered `<h1>`; `/dashboard` and `/admin` are client shells guarded by the store session.
- The consultation form validates Iranian mobile numbers, has a honeypot, and writes a lead that appears under `/admin/leads`.
- Playwright-style checks are not configured; use the preview tools and `curl` for route smoke tests.
