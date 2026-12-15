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
export default function App() {
  return (
    <>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WorkGallery />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
