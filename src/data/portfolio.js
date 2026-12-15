// TmTermin — Atajan Jumayev. Real profile, projects and services.
// Portrait is an inline SVG TT monogram: no binary assets, no hotlinks.
const monogram = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23050707'/%3E%3Cstop offset='1' stop-color='%230a1620'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1000' fill='url(%23g)'/%3E%3Cg stroke='%23155e6b' stroke-width='1' opacity='.55'%3E%3Cpath d='M0 0V1000'/%3E%3Cpath d='M80 0V1000'/%3E%3Cpath d='M160 0V1000'/%3E%3Cpath d='M240 0V1000'/%3E%3Cpath d='M320 0V1000'/%3E%3Cpath d='M400 0V1000'/%3E%3Cpath d='M480 0V1000'/%3E%3Cpath d='M560 0V1000'/%3E%3Cpath d='M640 0V1000'/%3E%3Cpath d='M720 0V1000'/%3E%3Cpath d='M800 0V1000'/%3E%3Cpath d='M00H800'/%3E%3Cpath d='M080H800'/%3E%3Cpath d='M0160H800'/%3E%3Cpath d='M0240H800'/%3E%3Cpath d='M0320H800'/%3E%3Cpath d='M0400H800'/%3E%3Cpath d='M0480H800'/%3E%3Cpath d='M0560H800'/%3E%3Cpath d='M0640H800'/%3E%3Cpath d='M0720H800'/%3E%3Cpath d='M0800H800'/%3E%3Cpath d='M0880H800'/%3E%3Cpath d='M0960H800'/%3E%3C/g%3E%3Ccircle cx='400' cy='430' r='215' fill='none' stroke='%2322d3ee' stroke-width='2' opacity='.8'/%3E%3Ccircle cx='400' cy='430' r='255' fill='none' stroke='%2322d3ee' stroke-width='1' opacity='.35'/%3E%3Ctext x='400' y='510' font-family='Arial,Helvetica,sans-serif' font-size='230' font-weight='800' fill='%23e8f6f9' text-anchor='middle' letter-spacing='-12'%3ETT%3C/text%3E%3Ctext x='400' y='760' font-family='Arial,Helvetica,sans-serif' font-size='34' letter-spacing='10' fill='%2322d3ee' text-anchor='middle'%3ETMTERMIN%3C/text%3E%3Ctext x='400' y='812' font-family='Arial,Helvetica,sans-serif' font-size='19' letter-spacing='5' fill='%239fb6bd' text-anchor='middle'%3EBEYOND CODE. BEYOND LIMITS.%3C/text%3E%3C/svg%3E";

export const profile = {
  name: "Tm",
  surname: "Termin",
  fullName: "Atajan Jumayev",
  role: "Cybersecurity student / bot & web developer",
  label: "BEYOND CODE. BEYOND LIMITS.",
  intro:
    "I'm Atajan (TmTermin), a first-year cybersecurity student learning by building real systems: a Telegram signal bot, a Mini App with live prices, and bots and sites for small businesses.",
  portrait: monogram,
  portraitAlt: monogram,
  email: "tmvector.sec@protonmail.com",
  github: "github.com/TmTermin",
  telegram: "t.me/tmvectorsec",
};

export const projects = [
  {
    index: "01",
    title: "News-Signal-bot",
    description:
      "Telegram bot that watches the economic calendar, compares each release with the previous reading, sends heuristic XAUUSD and forex signals, then checks how the price actually moved. 12 unit tests, CI on every push.",
    stack: ["Node.js", "GitHub Actions", "Upstash Redis"],
    status: "Live system",
    link: "https://github.com/TmTermin/News-Signal-bot",
  },
  {
    index: "02",
    title: "TmTermin_Signal",
    description:
      "Telegram Mini App that displays the bot's signals with live Twelve Data prices. Every token stays server-side behind Vercel serverless functions. 13 unit tests, CI on every push.",
    stack: ["JavaScript", "Vercel", "Twelve Data"],
    status: "Live system",
    link: "https://github.com/TmTermin/TmTermin_Signal",
  },
  {
    index: "03",
    title: "PortfolioMe",
    description:
      "This site: a motion-led React portfolio documenting my path into cybersecurity and development, tested and deployed automatically.",
    stack: ["React", "Vite", "CI"],
    status: "Live system",
    link: "https://github.com/TmTermin/PortfolioMe",
  },
  {
    index: "04",
    title: "Telegram order bot",
    description:
      "My offer for cafes and small businesses: a Telegram bot that takes orders, shows the menu and notifies the owner — no app install needed for customers.",
    stack: ["Telegram Bot API", "Node.js", "Mini App"],
    status: "Available to build",
    link: "https://t.me/tmvectorsec",
  },
];

export const capabilities = [
  {
    number: "01",
    label: "Telegram order bots",
    title: "Orders inside Telegram.",
    description:
      "Menu, cart and order notifications for cafes and small shops, built on the same stack as my live signal bot.",
    tags: ["Telegram Bot API", "Node.js", "Automation"],
  },
  {
    number: "02",
    label: "Telegram Mini Apps",
    title: "A real app, no install.",
    description:
      "Mini Apps with live data and server-side secrets, like my signal dashboard with real-time prices.",
    tags: ["Mini App", "Vercel", "APIs"],
  },
  {
    number: "03",
    label: "Portfolio & landing sites",
    title: "Fast, animated, yours.",
    description:
      "React sites with motion and character — this page is the demo — deployed with tests and CI.",
    tags: ["React", "Vite", "CSS motion"],
  },
  {
    number: "04",
    label: "Cybersecurity learning",
    title: "Learning to break, to defend.",
    description:
      "First-year cybersecurity student studying pentesting and Red Team methodology. Honest level: learning in public, building secure-by-default systems.",
    tags: ["Linux", "Python", "Pentesting"],
  },
];

export const experience = [
  {
    year: "NOW",
    role: "Cybersecurity student, year 01",
    company: "Learning by building",
    description:
      "Studying cybersecurity while shipping real systems: signal bot, Mini App, portfolio — all with tests and CI.",
    tags: ["Cybersecurity", "Linux", "Python"],
  },
  {
    year: "2026",
    role: "Telegram systems builder",
    company: "News-Signal-bot + TmTermin_Signal",
    description:
      "Built a connected bot and Mini App: economic-calendar signals, follow-up checks, live prices, server-side tokens.",
    tags: ["Node.js", "Telegram", "Vercel"],
  },
];
