import { useEffect, useRef } from "react";
import "./App.css";

// TmTermin — Atajan Jumayev. Lean portfolio: one page, no template bloat.
// BEYOND CODE. BEYOND LIMITS.

const services = [
  {
    n: "01",
    title: "Telegram order bots",
    text: "Menu, cart and instant order notifications for cafes and small shops. Customers order inside Telegram — no app to install, no website to maintain.",
    tags: ["Telegram Bot API", "Node.js", "Automation"],
  },
  {
    n: "02",
    title: "Telegram Mini Apps",
    text: "A real app inside Telegram: live data, clean interface, secrets kept server-side. My signal dashboard with real-time prices is the proof.",
    tags: ["Mini App", "Vercel", "APIs"],
  },
  {
    n: "03",
    title: "Portfolio & landing sites",
    text: "Fast React sites with character and motion — this page is the demo — shipped with tests and automatic deployment.",
    tags: ["React", "Vite", "CSS motion"],
  },
  {
    n: "04",
    title: "Cybersecurity, learning in public",
    text: "First-year cybersecurity student studying pentesting and Red Team methodology. Honest level: learning fast, building secure-by-default systems.",
    tags: ["Linux", "Python", "Pentesting"],
  },
];

const projects = [
  {
    n: "01",
    title: "News-Signal-bot",
    status: "Live system",
    text: "Telegram bot that watches the economic calendar, compares each release with the previous reading, sends XAUUSD and forex signals, then checks how the price actually moved.",
    stack: ["Node.js", "GitHub Actions", "Upstash Redis"],
    meta: "12 unit tests · CI on every push",
    link: "https://github.com/TmTermin/News-Signal-bot",
  },
  {
    n: "02",
    title: "TmTermin Signal",
    status: "Live system",
    text: "Telegram Mini App showing the bot's signals with live Twelve Data prices. Every token stays server-side behind Vercel functions — nothing secret reaches the browser.",
    stack: ["JavaScript", "Vercel", "Twelve Data"],
    meta: "13 unit tests · CI on every push",
    link: "https://github.com/TmTermin/TmTermin_Signal",
  },
  {
    n: "03",
    title: "PortfolioMe",
    status: "You are here",
    text: "This site: a lean, animated React portfolio documenting my path into cybersecurity and development. Rebuilt clean after the template version proved too heavy.",
    stack: ["React", "Vite", "CI"],
    meta: "11 unit tests · auto-deployed",
    link: "https://github.com/TmTermin/PortfolioMe",
  },
  {
    n: "04",
    title: "Telegram order bot",
    status: "Available to build",
    text: "My offer for cafes and small businesses: a Telegram bot that takes orders, shows the menu and notifies the owner instantly. First clients welcome.",
    stack: ["Telegram Bot API", "Node.js", "Mini App"],
    meta: "Built on my live bot stack",
    link: "https://t.me/tmvectorsec",
  },
];

const journey = [
  {
    when: "NOW",
    title: "Cybersecurity student, year one",
    text: "Studying cybersecurity while shipping real systems — signal bot, Mini App, portfolio — all with tests and CI.",
  },
  {
    when: "2026",
    title: "Built a connected Telegram system",
    text: "News-Signal-bot plus TmTermin_Signal: economic-calendar signals, follow-up price checks, live prices, server-side tokens.",
  },
  {
    when: "2026",
    title: "Engineering habits",
    text: "Unit tests, CI on every push, secrets kept out of git and out of the browser. Small systems, done properly.",
  },
  {
    when: "NEXT",
    title: "First clients",
    text: "Taking on Telegram order bots and sites for small businesses. If you run a cafe or shop, let's talk.",
  },
];

const skills = [
  "Python", "Linux", "JavaScript", "React", "Node.js", "Telegram Bots",
  "Mini Apps", "Vercel", "Git & CI", "Pentesting (learning)",
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const items = root.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function SectionHead({ index, label, title }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow"><span>{index}</span> {label}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function App() {
  const ref = useReveal();
  return (
    <div className="page" ref={ref}>
      <header className="nav">
        <a className="brand" href="#top" aria-label="TmTermin home">
          <img src="/api/logo" alt="" width="40" height="40" />
          <span>TmTermin<small>Atajan Jumayev</small></span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
        </nav>
        <a className="btn btn-small" href="#contact">Contact</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" />
              Available for first clients
            </p>
            <h1>
              TmTermin
              <span className="hero-sub">
                Cybersecurity student.
                <br />
                Bot &amp; web developer.
              </span>
            </h1>
            <p className="lede">
              I'm Atajan. I learn by building real systems: a Telegram signal
              bot, a Mini App with live prices, and order bots and sites for
              small businesses.
            </p>
            <p className="slogan">BEYOND CODE. BEYOND LIMITS.</p>
            <div className="hero-cta">
              <a className="btn" href="https://t.me/tmvectorsec">
                Message me on Telegram
              </a>
              <a className="btn btn-ghost" href="https://github.com/TmTermin">
                GitHub
              </a>
            </div>
            <dl className="stats">
              <div><dt>36</dt><dd>unit tests passing</dd></div>
              <div><dt>3</dt><dd>live projects</dd></div>
              <div><dt>CI</dt><dd>on every push</dd></div>
            </dl>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="avatar-frame">
              <img className="avatar" src="/api/avatar" alt="" width="520" height="650" fetchPriority="high" />
              <img className="hero-logo" src="/api/logo" alt="" width="104" height="104" />
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>BEYOND CODE — BEYOND LIMITS — TMTERMIN —&nbsp;</span>
            <span>BEYOND CODE — BEYOND LIMITS — TMTERMIN —&nbsp;</span>
          </div>
        </div>

        <section className="section" id="about">
          <SectionHead index="01" label="About" title="Learning by building real systems" />
          <div className="about-grid">
            <div className="about-visual reveal">
              <img src="/api/logo" alt="TmTermin logo" width="280" height="280" loading="lazy" />
            </div>
            <div className="reveal">
              <p>
                I'm a first-year cybersecurity student from Turkmenistan,
                studying in China. My direction is pentesting and Red Team
                thinking — and my way of learning is to ship: every project
                here runs live, with tests, CI and secrets kept server-side.
              </p>
              <p>
                Right now I'm also taking first client work: Telegram order
                bots and sites for cafes and small businesses, built on the
                same stack as my own live systems.
              </p>
              <ul className="chips" aria-label="Skills">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <SectionHead index="02" label="Services" title="What I can build for you" />
          <div className="grid">
            {services.map((service) => (
              <article className="card reveal" key={service.n}>
                <p className="card-num">{service.n}</p>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul className="chips">
                  {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="work">
          <SectionHead index="03" label="Work" title="Projects that actually run" />
          <div className="grid">
            {projects.map((project) => (
              <article className="card reveal" key={project.n}>
                <div className="project-top">
                  <p className="card-num">{project.n}</p>
                  <p className="status">{project.status}</p>
                </div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <ul className="chips">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="project-foot">
                  <span>{project.meta}</span>
                  <a href={project.link} target="_blank" rel="noreferrer">Open →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="journey">
          <SectionHead index="04" label="Journey" title="The road so far" />
          <ol className="timeline">
            {journey.map((item) => (
              <li className="reveal" key={item.title}>
                <span className="when">{item.when}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow reveal"><span>05</span> Contact</p>
          <h2 className="contact-title reveal">
            Let's build
            <br />
            something real.
          </h2>
          <p className="lede reveal">
            A Telegram order bot for your cafe, a Mini App, or a site that
            loads fast and looks sharp — message me and we'll scope it.
          </p>
          <div className="contact-rows reveal">
            <a href="https://t.me/tmvectorsec">
              <span>Telegram</span><strong>@tmvectorsec</strong>
            </a>
            <a href="mailto:tmvector.sec@protonmail.com">
              <span>Email</span><strong>tmvector.sec@protonmail.com</strong>
            </a>
            <a href="https://github.com/TmTermin">
              <span>GitHub</span><strong>github.com/TmTermin</strong>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src="/api/logo" alt="" width="44" height="44" loading="lazy" />
        <p>
          TmTermin — BEYOND CODE. BEYOND LIMITS.
          <small>Built by Atajan Jumayev · React + Vite · tested, CI, auto-deployed</small>
        </p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
