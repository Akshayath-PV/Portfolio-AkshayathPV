import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CustomCursor from "./components/Cursor/CustomCursor";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import AILab from "./components/AILab/AILab";
import Terminal from "./components/Terminal/Terminal";
import Journey from "./components/Journey/Journey";
import GitHubSection from "./components/GitHub/GitHubSection";
import Resume from "./components/Resume/Resume";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import EasterEgg from "./components/EasterEgg/EasterEgg";

// Scroll progress indicator
function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = (scrollTop / docHeight) * 100;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent pointer-events-none">
      <div
        ref={barRef}
        className="h-full rounded-full"
        style={{ background: "linear-gradient(90deg, #6366f1, #22d3ee, #a855f7)", width: "0%" }}
      />
    </div>
  );
}

// Cinematic page load overlay
function LoadScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed inset-0 z-[300] flex items-center justify-center pointer-events-none"
      style={{ background: "#050508" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="text-xs font-mono tracking-[0.4em] text-white/30 mb-2">INITIALIZING</div>
        <div className="text-2xl font-black tracking-[0.3em] gradient-text">AKSHAYATH.DEV</div>
        <motion.div
          className="h-0.5 mt-4 rounded-full"
          style={{ background: "linear-gradient(90deg, #6366f1, #22d3ee)" }}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="noise">
      {/* Load screen */}
      <LoadScreen />

      {/* Global UI */}
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <EasterEgg />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AILab />
        <Terminal />
        <Journey />
        <GitHubSection />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
