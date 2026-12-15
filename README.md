# PortfolioMe

My portfolio site, built with React and Vite. A motion-led,
section-based design (intro, hero, about, services, work, journey,
contact) presenting my path as a first-year cybersecurity student who
builds Telegram bots, Mini Apps and websites.

**BEYOND CODE. BEYOND LIMITS.**

## Features

- Animated intro and hero with my real metallic TT logo and avatar
  character (optimized WebP, embedded — no hotlinked images),
  floating/glow motions with reduced-motion support
- Brand palette: Cyber Cyan #00E5FF on Deep Black #0A0A0F,
  animated marquee dividers, social-share card at /api/og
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
