# PortfolioMe

An animated cybersecurity-themed portfolio site built with React and Vite.
It presents my journey as a beginner in cybersecurity and backend
development through an interactive, terminal-inspired interface.

## Features

- Animated cyber-lab atmosphere with HUD-style interface elements
- Interactive sections for my background, skills and projects
- Voice greeting and command-console interactions
- Mobile touch interactions
- **Password Lab** — a password-strength checker that runs entirely in
  the browser. No password data leaves the visitor's device.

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

The Password Lab scoring and the Cyber Lab terminal responses are
covered by unit tests that need no network:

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
