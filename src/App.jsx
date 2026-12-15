import Intro from "./components/Intro.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import WorkGallery from "./components/WorkGallery.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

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

export default function App() {
  return (
    <>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <About />
        <Services />
        <WorkGallery />
        <BrandMarquee />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
