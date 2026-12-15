# PortfolioMe

My portfolio site, built with React and Vite. A lean single-page
design (hero, about, services, work, journey, contact) presenting my
path as a first-year cybersecurity student who builds Telegram bots,
Mini Apps and websites. Rebuilt clean and fast after a heavy template
version proved buggy and slow.

**BEYOND CODE. BEYOND LIMITS.**

## Features

- Hero with my real metallic TT logo and animated avatar character
  (optimized WebP served from /api/logo and /api/avatar — no hotlinks),
  float/glow motions with reduced-motion support
- Brand palette: Cyber Cyan #00E5FF on Deep Black #0A0A0F, Inter +
  JetBrains Mono typography, one marquee divider, share card at /api/og
- Lean bundle: ~201 KB JS / ~10 KB CSS, no template components
- Services aligned with what I offer: Telegram order bots for cafes
  and small businesses, Mini Apps, portfolio/landing sites
- Real projects: News-Signal-bot, TmTermin_Signal and this site
- Honest journey section — learning cybersecurity in public
- Unit tests, lint and build checked by CI on every push

## Tech stack

- React 19
- Vite
- CSS animations and effects
- Oxlint

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Tests

Password-scoring and terminal-response logic in `src/lib` is covered
by unit tests that need no network:

```bash
npm test
```

## Lint

```bash
npm run lint
```

## Related projects

- [News-Signal-bot](https://github.com/TmTermin/News-Signal-bot) —
  Telegram bot that watches the economic calendar and sends heuristic
  XAUUSD/forex signals, with follow-up price checks.
- [TmTermin_Signal](https://github.com/TmTermin/TmTermin_Signal) —
  Telegram Mini App and serverless API that display those signals with
  live Twelve Data prices.

## Security note

Never commit a real `.env` file or any API key. Environment files are
listed in `.gitignore`; keep real values in your hosting provider's
environment-variable settings.
