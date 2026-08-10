import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  { text: "SYSTEM ONLINE", delay: 0.2, color: "#22d3ee", bold: true },
  { text: "", delay: 0.5 },
  { text: "PYTHON ............... ONLINE", delay: 0.6, color: "#3b82f6" },
  { text: "JAVA ................. ONLINE", delay: 0.8, color: "#f59e0b" },
  { text: "SQL .................. ONLINE", delay: 1.0, color: "#06b6d4" },
  { text: "REACT ................ ONLINE", delay: 1.2, color: "#38bdf8" },
  { text: "MACHINE LEARNING ..... ONLINE", delay: 1.4, color: "#a855f7" },
  { text: "COMPUTER VISION ...... ONLINE", delay: 1.6, color: "#22d3ee" },
  { text: "FULL-STACK DEV ....... ONLINE", delay: 1.8, color: "#4ade80" },
  { text: "", delay: 2.0 },
  { text: "STATUS:", delay: 2.1, color: "#818cf8", bold: true },
  { text: "BUILDING INTELLIGENT SYSTEMS", delay: 2.3, color: "#f8fafc", bold: true },
];

export default function EasterEgg() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "a" || e.key === "A") {
        if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;
        setShow((v) => !v);
      }
      if (e.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-cyan-500/20 p-8 max-w-md w-full font-mono"
            style={{ background: "#020205" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="text-xs text-white/30 ml-2">AKSHAYATH // DEVELOPER MODE</span>
            </div>

            {/* Boot lines */}
            <div className="space-y-1">
              {bootLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: line.delay || 0 }}
                  className="text-xs"
                  style={{
                    color: line.color || "rgba(255,255,255,0.4)",
                    fontWeight: line.bold ? 700 : 400,
                    letterSpacing: "0.05em",
                    minHeight: "16px",
                  }}
                >
                  {line.text}
                </motion.div>
              ))}
            </div>

            {/* Blinking cursor */}
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-2 h-4 bg-cyan-400 mt-3 inline-block"
            />

            <p className="text-[10px] text-white/15 mt-6">
              Press <kbd className="px-1 border border-white/10 rounded">A</kbd> or{" "}
              <kbd className="px-1 border border-white/10 rounded">Esc</kbd> to exit developer mode.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
