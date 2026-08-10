import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Search, Loader2, CheckCircle, ShieldAlert, AlertTriangle, X } from "lucide-react";

const PHASES = [
  { pct: 0, label: "Parsing URL structure & lexical patterns..." },
  { pct: 25, label: "Checking SSL/HTTPS certificates & domain age..." },
  { pct: 50, label: "Evaluating ML classification model (Random Forest)..." },
  { pct: 75, label: "Calculating threat probability & risk score..." },
  { pct: 100, label: "Threat analysis complete." },
];

export default function AILab() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });
  const [phase, setPhase] = useState(-1); // -1 idle, 0-4 analyzing, 5 done
  const [inputUrl, setInputUrl] = useState("http://secure-login-update-account.suspicious-domain.xyz");

  const runAnalysis = useCallback(() => {
    if (!inputUrl.trim()) return;
    setPhase(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= PHASES.length) {
        clearInterval(interval);
        setPhase(5);
      } else {
        setPhase(step);
      }
    }, 700);
  }, [inputUrl]);

  const reset = () => {
    setPhase(-1);
  };

  const progress = phase >= 0 && phase < 5 ? PHASES[phase].pct : phase === 5 ? 100 : 0;
  const phaseLabel = phase >= 0 && phase < 5 ? PHASES[phase].label : "";

  return (
    <section id="ailab" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 0%, rgba(34,211,238,0.06) 0%, transparent 60%)",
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
          <div className="section-label mb-3">04 / AI LAB</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Interactive{" "}
            <span className="gradient-text">AI Lab</span>
          </h2>
          <p className="text-white/40 mt-3 text-sm">
            Interactive demonstration inspired by my AI Phishing Detection System.
          </p>
        </motion.div>

        {/* Lab Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-strong rounded-2xl overflow-hidden border border-cyan-500/20"
        >
          {/* Header bar */}
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between" style={{ background: "rgba(34,211,238,0.06)" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="text-xs font-mono text-white/40">phishing-detection-scanner.py</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider">INTERACTIVE DEMO</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-0 min-h-[420px]">
            {/* Left: Input & Controls */}
            <div className="p-8 border-r border-white/5 flex flex-col gap-5 justify-between">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-2">
                  <ShieldAlert size={16} className="text-cyan-400" />
                  URL Phishing Scanner
                </h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Test a URL to analyze structural risk factors, lexical anomalies, and machine learning risk score. This is an{" "}
                  <span className="text-cyan-400 font-semibold">interactive demonstration</span> inspired by my live project.
                </p>

                {/* Input box */}
                <div className="space-y-2 pt-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">
                    Target URL to Scan
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={inputUrl}
                      onChange={(e) => { setInputUrl(e.target.value); setPhase(-1); }}
                      placeholder="Enter suspicious URL..."
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500/50 transition-colors pr-10"
                    />
                    {inputUrl && (
                      <button
                        onClick={() => { setInputUrl(""); setPhase(-1); }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block">Sample Test URLs:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "Suspicious Phishing URL", url: "http://secure-login-update-account.suspicious-domain.xyz" },
                      { label: "Legitimate URL", url: "https://akshayath-pv.github.io/Portfolio-AkshayathPV/" }
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => { setInputUrl(preset.url); setPhase(-1); }}
                        className="px-2.5 py-1 rounded text-[9px] font-mono bg-white/5 border border-white/10 text-white/60 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Start Scan Button */}
              {phase === -1 && (
                <button
                  onClick={runAnalysis}
                  className="btn-primary w-full justify-center py-3 text-xs"
                  data-cursor="button"
                >
                  <Search size={14} />
                  <span>Run Phishing Scan</span>
                </button>
              )}

              {/* Scanning progress */}
              {phase >= 0 && phase < 5 && (
                <div className="space-y-2 pt-4">
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span className="font-mono text-[10px] truncate max-w-[200px]">{phaseLabel}</span>
                    <span className="font-mono text-cyan-300 font-bold">{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, #22d3ee, #6366f1)" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right: Results */}
            <div className="p-8 flex flex-col gap-5 justify-between">
              <h3 className="text-sm font-bold text-white tracking-wider uppercase">Scanner Output</h3>

              {phase === -1 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
                  <Search size={36} className="text-white/15" />
                  <p className="text-xs text-white/30 font-mono">
                    Click "Run Phishing Scan" to analyze the URL...
                  </p>
                </div>
              )}

              {phase >= 0 && phase < 5 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                  <Loader2 size={36} className="text-cyan-400 animate-spin" />
                  <p className="text-xs font-mono text-cyan-300 font-bold tracking-widest">ANALYZING URL THREAT ENGINE...</p>
                  <div className="space-y-1 text-xs font-mono text-white/30 text-center">
                    {PHASES.slice(0, phase + 1).map((p, i) => (
                      <p key={i}>{">"} {p.label}</p>
                    ))}
                  </div>
                </div>
              )}

              <AnimatePresence>
                {phase === 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-red-400 text-xs font-bold font-mono border-b border-red-500/20 pb-2">
                        <AlertTriangle size={16} />
                        THREAT DETECTION COMPLETE
                      </div>

                      {/* URL Risk Breakdown */}
                      <div className="glass rounded-xl p-3 border border-red-500/30 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-white/40">CLASSIFICATION</span>
                          <span className="font-mono font-extrabold text-red-400 bg-red-500/20 px-2 py-0.5 rounded text-[10px]">
                            SUSPICIOUS PHISHING
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-white/40">RISK SCORE</span>
                          <span className="font-mono font-extrabold text-red-400 text-base">
                            87.4%
                          </span>
                        </div>
                      </div>

                      {/* Feature risk indicators */}
                      <div className="space-y-1.5 text-[10px] font-mono">
                        {[
                          { label: "URL Length (>75 chars)", risk: "HIGH", color: "text-red-400" },
                          { label: "Suspicious Keyword Tokens", risk: "FOUND (3)", color: "text-red-400" },
                          { label: "HTTPS Security Status", risk: "MISSING", color: "text-amber-400" },
                          { label: "Domain Age & Registrar", risk: "< 30 DAYS", color: "text-red-400" },
                        ].map((item) => (
                          <div key={item.label} className="flex justify-between items-center px-2 py-1 rounded bg-white/5">
                            <span className="text-white/40">{item.label}</span>
                            <span className={`font-bold ${item.color}`}>{item.risk}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 flex gap-2">
                        <CheckCircle size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                        <p className="text-[10px] text-cyan-300/80 leading-relaxed">
                          <strong>Interactive Demo:</strong> For complete live URL scans with ML models, visit my hosted project:{" "}
                          <a href="https://aiphishguard.onrender.com/" target="_blank" rel="noopener noreferrer" className="underline font-bold text-cyan-200">
                            aiphishguard.onrender.com
                          </a>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={reset}
                      className="btn-ghost text-xs py-2 px-5 w-full justify-center mt-2"
                      data-cursor="button"
                    >
                      Scan Another URL
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
