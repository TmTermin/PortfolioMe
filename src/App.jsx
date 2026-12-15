import { lazy, Suspense } from "react";
import Intro from "./components/Intro.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";

// Below-the-fold sections are code-split so the first paint only
// downloads the intro, navigation and hero.
const About = lazy(() => import("./components/About.jsx"));
const Services = lazy(() => import("./components/Services.jsx"));
const WorkGallery = lazy(() => import("./components/WorkGallery.jsx"));
const Experience = lazy(() => import("./components/Experience.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const Footer = lazy(() => import("./components/Footer.jsx"));

// TmTermin portfolio — prt template design, personalized.
// BEYOND CODE. BEYOND LIMITS.
function BrandMarquee() {
  const items = ["BEYOND CODE", "BEYOND LIMITS", "TMTERMIN", "CYBERSECURITY", "TELEGRAM BOTS", "MINI APPS"];
  const group = (
    <div className="tm-marquee-group" aria-hidden="true">
      {items.map((item) => (
        <span key={item}>{item} <b>✦</b></span>
      ))}
    </div>
  );
  return (
    <div className="tm-marquee">
      <div className="tm-marquee-track">{group}{group}</div>
    </div>
  );
}

function SectionFallback() {
  return <div className="tm-section-fallback" aria-hidden="true">TMTERMIN</div>;
}

export default function App() {
  return (
    <>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <Suspense fallback={<SectionFallback />}><About /></Suspense>
        <Suspense fallback={<SectionFallback />}><Services /></Suspense>
        <Suspense fallback={<SectionFallback />}><WorkGallery /></Suspense>
        <BrandMarquee />
        <Suspense fallback={<SectionFallback />}><Experience /></Suspense>
        <Suspense fallback={<SectionFallback />}><Contact /></Suspense>
      </main>
      <Suspense fallback={<SectionFallback />}><Footer /></Suspense>
    </>
  );
}
