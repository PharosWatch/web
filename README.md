# web

[![ci](https://github.com/PharosWatch/web/actions/workflows/ci.yml/badge.svg)](https://github.com/PharosWatch/web/actions/workflows/ci.yml)

The public dashboard for [PharosWatch](https://github.com/PharosWatch). It shows which Zcash light-wallet servers are healthy.

## Quick start

Needs Node 22.18 or newer and a running [monitor](https://github.com/PharosWatch/monitor).

```sh
npm ci
cp .env.example .env.local   # set MONITOR_URL
npm run dev                  # http://localhost:3000
```

## How it works

Next.js (App Router, TypeScript) dashboard for [monitor](https://github.com/PharosWatch/monitor). It fetches `/api/status` on the server, so the monitor never needs to be public or allow cross-origin requests.

- **Server detail:** each server name links to `/server/<name>`, with its problems in plain words, uptime and its latest 30 probes. The table can be filtered to servers with problems.
- **Pages:** `/` is a full landing page: hero with a live tearsheet, ticker, then eight numbered sections (live status, what we check, who it is for, check a server, first findings, how it is built, roadmap, FAQ), a call to action and an official footer with link map, policies and legal notices. `/about`, `/api/health`.
- **Design:** flat square boxes, 1px rules, gold on near-black, serif italic accents, mono labels, hard drop shadows. Pixel-art cast (sentry, racks, coin, shield, phone, hourglass) in `public/logo/pixel/`. Motion: rise on load, scroll reveal, ticker, uptime bars, animated pixel sprites; all of it stops for visitors who prefer reduced motion.
- **Branding in one place:** `lib/brand.ts` (name, tagline, GitHub organisation). Copy lives in `lib/content.ts`. Colours are tokens at the top of `app/globals.css`; the gold approximates the Zcash yellow and is not an official asset.
- **No third-party scripts, fonts or analytics.** System fonts only; security headers in `next.config.mjs`.
- Sections that need live data show a plain error if the monitor is unreachable, and the rest of the page still renders. Nothing is guessed.

## Development

```sh
npm run lint && npm test && npm run build
```

## Not done yet
The server page lists probes but has no chart. Uptime bars show 0% or 100% until enough probes exist; they should be read together with the data age. Not yet checked with a screen reader.

## License

MIT
