// TmTermin — Atajan Jumayev. Real profile, projects and services.
import { logoImage, avatarImage } from "../assets/images.js";

export const profile = {
  name: "Tm",
  surname: "Termin",
  fullName: "Atajan Jumayev",
  role: "Cybersecurity student / bot & web developer",
  label: "BEYOND CODE. BEYOND LIMITS.",
  intro:
    "I'm Atajan (TmTermin), a first-year cybersecurity student learning by building real systems: a Telegram signal bot, a Mini App with live prices, and bots and sites for small businesses.",
  portrait: avatarImage,
  logo: logoImage,
  portraitAlt: avatarImage,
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
