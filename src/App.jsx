import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Numbers from "./sections/Numbers";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { initSmoothScroll, refreshScroll } from "./lib/scroll";

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    // Fonts and images change layout after first paint; re-measure triggers.
    const onLoad = () => refreshScroll();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(refreshScroll);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return (
    <>
      {import.meta.env.PROD && <Analytics />}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Numbers />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
