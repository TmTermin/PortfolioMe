import { useEffect, useRef, useState } from "react";
import { profile, projects, capabilities, experience } from "./data/portfolio";
import { logoImage, avatarImage } from "./assets/images.js";

/* TmTermin — clean rebuild for desktop and phone.
   Brand: black / cyan / slate / ice. BEYOND CODE. BEYOND LIMITS. */

const ROLES = [
  "Cybersecurity student",
  "Telegram bot developer",
  "Mini App builder",
  "Web developer",
  "Linux & Python",
];

const TOOLS = [
  "Python", "Linux", "JavaScript", "React", "Node.js", "Git",
  "GitHub", "Vercel", "Telegram API", "Redis", "HTML / CSS", "MQL5",
];

const SKILLS = [
  "Pentesting basics", "Web security", "Network security", "Bug bounty learning",
  "Telegram bots", "Mini Apps", "React sites", "Automation",
];

const NAV = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Journey", "#experience"],
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Marquee() {
  const items = ["BEYOND CODE", "BEYOND LIMITS", "TMTERMIN", "CYBERSECURITY", "TELEGRAM BOTS", "MINI APPS"];
  const group = (
    <div className="marquee-group" aria-hidden="true">
      {items.map((item) => (
        <span key={item}>{item} <b>✦</b></span>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{group}{group}</div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src={logoImage} alt="TmTermin logo" width="44" height="44" />
          <span>TmTermin</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          {NAV.map(([name, href], i) => (
            <a key={href} href={href}>
              <small>0{i + 1}</small> {name}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-primary btn-small" href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile">
          {[...NAV, ["Contact", "#contact"]].map(([name, href], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small> {name} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> System online — available for selected projects</p>
          <h1>
            Tm<span className="accent">Termin</span>
          </h1>
          <p className="hero-role" aria-live="polite">
            <span className="role-prefix">Current mode</span>
            <strong key={role} className="role-word">{ROLES[role]}</strong>
          </p>
          <p className="hero-intro">{profile.intro}</p>
          <p className="slogan">Beyond code. Beyond limits.</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#work">View work</a>
            <a className="btn btn-ghost" href="https://t.me/tmvectorsec" target="_blank" rel="noreferrer">
              Start a project ↗
            </a>
          </div>
          <dl className="stats">
            <div><dt>Live systems</dt><dd>03</dd></div>
            <div><dt>Unit tests</dt><dd>25+</dd></div>
            <div><dt>CI on push</dt><dd>Yes</dd></div>
            <div><dt>Focus</dt><dd>Security</dd></div>
          </dl>
        </div>
        <div className="hero-visual">
          <div className="avatar-card">
            <img
              className="avatar-img"
              src={avatarImage}
              alt="TmTermin avatar character"
              loading="eager"
              fetchPriority="high"
            />
            <img className="avatar-logo" src={logoImage} alt="" aria-hidden="true" />
            <p className="avatar-caption">Atajan Jumayev — TmTermin</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ index, eyebrow, title, copy }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">{index} — {eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead
          index="01"
          eyebrow="About"
          title="I build real projects while learning security."
          copy="First-year cybersecurity student. I learn by shipping: a live signal bot, a Mini App with real prices, and this portfolio — all tested, all deployed automatically."
        />
        <div className="about-grid">
          <div className="card reveal">
            <h3>Approach</h3>
            <p>Design it, build it, test it, ship it. Small systems that actually run beat big plans that never launch.</p>
          </div>
          <div className="card reveal">
            <h3>Focus</h3>
            <p>Cybersecurity first — pentesting, web and network security — with the development skills to build secure systems myself.</p>
          </div>
          <div className="card reveal">
            <h3>Currently</h3>
            <p>Open for first clients: Telegram order bots and Mini Apps for cafes and small businesses.</p>
          </div>
        </div>
        <ul className="chips reveal" aria-label="Skills">
          {SKILLS.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState(0);
  const service = capabilities[active];
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          index="02"
          eyebrow="Services & capabilities"
          title="What I can do."
          copy="Four things, done honestly at my current level — with live systems as proof."
        />
        <div className="services-grid">
          <div className="service-list reveal" role="tablist" aria-label="Services">
            {capabilities.map((c, i) => (
              <button
                key={c.number}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`service-item ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="service-num">{c.number}</span>
                <span className="service-label">{c.label}</span>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <article className="card service-feature" key={service.number}>
            <p className="eyebrow">Service / {service.number}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="chips">
              {service.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <a className="btn btn-primary" href="https://t.me/tmvectorsec" target="_blank" rel="noreferrer">
              Discuss a project ↗
            </a>
          </article>
        </div>

        <h3 className="tools-title reveal">Tools I work with</h3>
        <ul className="tools-grid reveal">
          {TOOLS.map((tool, i) => (
            <li key={tool} className="tool">
              <span className="tool-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="tool-name">{tool}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Work() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const move = (dir) => setIndex((i) => (i + dir + projects.length) % projects.length);
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          index="03"
          eyebrow="Selected work"
          title="Real systems, live now."
          copy="Every project below is real, tested and deployed. Use Prev / Next to browse."
        />
        <article className="card work-card" key={project.index}>
          <div className="work-main">
            <p className="eyebrow">{project.index} / {String(projects.length).padStart(2, "0")} — {project.status}</p>
            <h3 className="work-title">{project.title}</h3>
            <p className="work-desc">{project.description}</p>
            <ul className="chips">
              {project.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">
              Open project ↗
            </a>
          </div>
          <div className="work-visual" aria-hidden="true">
            <img src={logoImage} alt="" loading="lazy" />
            <span>{project.index}</span>
          </div>
        </article>
        <div className="work-controls">
          <button type="button" className="btn btn-ghost work-btn" onClick={() => move(-1)}>
            ← Prev
          </button>
          <div className="work-dots" aria-label={`Project ${index + 1} of ${projects.length}`}>
            {projects.map((p, i) => (
              <button
                key={p.index}
                type="button"
                aria-label={`Show ${p.title}`}
                aria-current={i === index}
                className={`dot-btn ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button type="button" className="btn btn-ghost work-btn" onClick={() => move(1)}>
            Next →
          </button>
        </div>
        <p className="work-counter">{index + 1} / {projects.length} — {project.title}</p>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="Journey"
          title="Work history."
          copy="Short history, real output. The goal: professional cybersecurity specialist — pentesting, Red Team, bug bounty."
        />
        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.role} className="card timeline-card reveal">
              <p className="timeline-year">{item.year}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <p>{item.description}</p>
                <ul className="chips">
                  {item.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const cards = [
    ["Email", "Direct communication", profile.email, `mailto:${profile.email}`],
    ["GitHub", "Code & repositories", profile.github, "https://github.com/TmTermin"],
    ["Telegram", "Fastest reply", profile.telegram, "https://t.me/tmvectorsec"],
  ];
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead
          index="05"
          eyebrow="Contact"
          title="Let's work together."
          copy="Have a cafe or small business that needs orders inside Telegram? Message me — first clients get my full attention."
        />
        <div className="contact-grid">
          {cards.map(([label, note, value, href]) => (
            <a key={label} className="card contact-card reveal" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <small>{note}</small>
              <strong>{label}</strong>
              <span>{value}</span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <a className="btn btn-primary btn-big reveal" href="https://t.me/tmvectorsec" target="_blank" rel="noreferrer">
          Start a project on Telegram ↗
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-title reveal">See you <em>soon.</em></p>
        <div className="footer-grid">
          <div>
            <img className="footer-logo" src={logoImage} alt="TmTermin logo" loading="lazy" width="72" height="72" />
            <p><strong>TmTermin</strong><br />Beyond code. Beyond limits.</p>
          </div>
          <div>
            <small>Identity</small>
            <p>Atajan Jumayev<br />Cybersecurity student</p>
          </div>
          <div>
            <small>Status</small>
            <p>Available for selected projects<br />Telegram bots & Mini Apps</p>
          </div>
          <div>
            <small>Year</small>
            <p>2026<br />Built with React + Vite</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TmTermin</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
      <Marquee />
    </footer>
  );
}

export default function App() {
  const ref = useReveal();
  return (
    <div ref={ref}>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Marquee />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
