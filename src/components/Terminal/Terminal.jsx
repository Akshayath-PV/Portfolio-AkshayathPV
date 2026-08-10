import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const COMMANDS = [
  {
    cmd: "whoami",
    output: [
      "AKSHAYATH P V",
      "B.Tech AI & Data Science — 4th Year (Final Year)",
      "AI / ML / Full-Stack Developer",
      "Vel Tech Multi Tech Engineering College, Chennai",
    ],
  },
  {
    cmd: "skills --list",
    output: [
      "Languages  → Python, Java, JavaScript, HTML, CSS, SQL",
      "Frameworks → Flask, React.js",
      "AI / ML    → Machine Learning",
      "Tools      → Git, GitHub",
    ],
  },
  {
    cmd: "projects --featured",
    output: [
      "[01] Portfolio Website",
      "[02] AI Phishing Detection System",
      "[03] Smart Agriculture AI",
      "[04] TypeSpeed Testing Application",
    ],
  },
  {
    cmd: "interests --areas",
    output: [
      "▸ Artificial Intelligence & Machine Learning",
      "▸ Computer Vision & Image Processing",
      "▸ Full-Stack Web Development",
      "▸ Data Analytics",
      "▸ AI Security",
      "▸ Intelligent Automation",
    ],
  },
];

function useTypewriter(text, speed = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timer);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

function CommandBlock({ command, isActive, isComplete, delay }) {
  const [showOutput, setShowOutput] = useState(false);
  const { displayed: typedCmd, done } = useTypewriter(
    isActive || isComplete ? command.cmd : "",
    45,
    delay
  );

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setShowOutput(true), 150);
      return () => clearTimeout(t);
    }
  }, [done]);

  return (
    <div className="mb-6">
      {/* Command line */}
      <div className="flex items-center gap-2 font-mono text-sm">
        <span className="text-accent-cyan select-none">❯</span>
        <span className="text-white">{typedCmd}</span>
        {isActive && !done && (
          <span className="w-2 h-4 bg-accent-cyan inline-block animate-blink" />
        )}
      </div>

      {/* Output */}
      {showOutput && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="mt-2 pl-4 border-l border-white/10 space-y-1"
        >
          {command.output.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="font-mono text-xs text-white/50"
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default function Terminal() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeCmd, setActiveCmd] = useState(-1);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    setActiveCmd(0);

    const timers = COMMANDS.map((cmd, i) => {
      const wordCount = cmd.cmd.length + cmd.output.join("").length;
      const time = wordCount * 20 + 1500;
      return setTimeout(() => {
        setActiveCmd(i + 1);
      }, COMMANDS.slice(0, i + 1).reduce((acc, c) => {
        return acc + c.cmd.length * 45 + 400 + c.output.length * 100;
      }, 0));
    });

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section id="terminal" className="section bg-bg-secondary relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 40% 40% at 80% 50%, rgba(34,211,238,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">05 / TERMINAL</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Developer{" "}
            <span className="gradient-text-cyan">Terminal</span>
          </h2>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-2xl overflow-hidden border border-white/5 shadow-2xl"
          style={{ background: "#0a0a0f" }}
        >
          {/* Title bar */}
          <div className="px-5 py-3 flex items-center gap-3 border-b border-white/5" style={{ background: "#111118" }}>
            <div className="flex gap-1.5">
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <div className="flex-1 flex items-center justify-center">
              <span className="text-xs font-mono text-white/30">AKSHAYATH.DEV — bash</span>
            </div>
          </div>

          {/* Terminal body */}
          <div className="p-6 sm:p-8 min-h-[360px] scanlines relative">
            {/* Boot text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4 }}
              className="mb-6 text-xs font-mono text-white/20 space-y-0.5"
            >
              <p>AKSHAYATH.DEV v2025.0 — Portfolio Terminal</p>
              <p>Type a command to explore. Session started at {new Date().toLocaleTimeString()}.</p>
              <p className="mb-4" />
            </motion.div>

            {/* Commands */}
            {COMMANDS.map((cmd, i) => (
              <CommandBlock
                key={i}
                command={cmd}
                isActive={activeCmd === i}
                isComplete={activeCmd > i}
                delay={0}
              />
            ))}

            {/* Final cursor */}
            {activeCmd >= COMMANDS.length && (
              <div className="flex items-center gap-2 font-mono text-sm">
                <span className="text-accent-cyan">❯</span>
                <span className="w-2 h-4 bg-accent-cyan inline-block animate-blink" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
