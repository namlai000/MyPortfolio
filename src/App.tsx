import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Expertise from "./components/Expertise";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // --- scroll reveal (ported from the original static main.js) ---
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const revealEls = document.querySelectorAll<HTMLElement>(".reveal");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="blob blob-orange"></div>
        <div className="blob blob-violet"></div>
        <div className="blob blob-blue"></div>
        <div className="bg-grid"></div>
      </div>

      <Header />

      <main>
        <Hero />
        <Stats />
        <Work />
        <Skills />
        <Expertise />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}