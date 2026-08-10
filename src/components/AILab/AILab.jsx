import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Upload, Loader2, CheckCircle, AlertTriangle, X } from "lucide-react";

const PHASES = [
  { pct: 0, label: "Initializing analysis pipeline..." },
  { pct: 25, label: "Extracting frequency-domain features..." },
  { pct: 50, label: "Running anomaly detection model..." },
  { pct: 75, label: "Computing authenticity scores..." },
  { pct: 100, label: "Analysis complete." },
];

export default function AILab() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });
  const [phase, setPhase] = useState(-1); // -1 idle, 0-4 analyzing, 5 done
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const runAnalysis = useCallback(() => {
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
  }, []);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setPhase(-1);
    setTimeout(runAnalysis, 300);
  }, [runAnalysis]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  }, [handleFile]);

  const reset = () => {
    setPhase(-1);
    setPreviewUrl(null);
  };

  const progress = phase >= 0 && phase < 5 ? PHASES[phase].pct : phase === 5 ? 100 : 0;
  const phaseLabel = phase >= 0 && phase < 5 ? PHASES[phase].label : "";

  return (
    <section id="ailab" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 0%, rgba(168,85,247,0.06) 0%, transparent 60%)",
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
            Explore hands-on AI demonstrations inspired by my projects.
          </p>
        </motion.div>

        {/* Lab Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-strong rounded-2xl overflow-hidden border border-purple-500/10"
        >
          {/* Header bar */}
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between" style={{ background: "rgba(168,85,247,0.06)" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="text-xs font-mono text-white/40">media-forensics-demo.py</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs font-mono text-white/30 uppercase tracking-wider">INTERACTIVE DEMO</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-0 min-h-[420px]">
            {/* Left: Upload */}
            <div className="p-8 border-r border-white/5 flex flex-col gap-5">
              <h3 className="text-sm font-bold text-white tracking-wider uppercase">Media Analyzer</h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Upload any image to run a simulated forensic analysis. This is an{" "}
                <span className="text-purple-400 font-semibold">interactive demo</span> — results are for
                visualization purposes only and do not represent real AI detection.
              </p>

              {/* Drop zone */}
              {!previewUrl ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex-1 min-h-[180px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${
                    dragging
                      ? "border-purple-400 bg-purple-500/10"
                      : "border-white/10 hover:border-purple-400/40 hover:bg-purple-500/5"
                  }`}
                  data-cursor="button"
                >
                  <Upload size={24} className="text-white/30" />
                  <div className="text-center">
                    <p className="text-xs text-white/50 font-medium">Drop image here</p>
                    <p className="text-xs text-white/25 mt-1">or click to select</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </div>
              ) : (
                <div className="flex-1 relative">
                  <img
                    src={previewUrl}
                    alt="Uploaded for analysis"
                    className="w-full h-full object-cover rounded-xl"
                    style={{ maxHeight: 200 }}
                  />
                  <button
                    onClick={reset}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 flex items-center justify-center text-white/70 hover:text-white"
                  >
                    <X size={12} />
                  </button>
                  {/* Scan line overlay */}
                  {phase >= 0 && phase < 5 && (
                    <motion.div
                      animate={{ y: ["0%", "100%"] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 opacity-80 rounded-full"
                      style={{ background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.9), transparent)" }}
                    />
                  )}
                </div>
              )}

              {/* Progress */}
              {phase >= 0 && phase < 5 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span className="font-mono">{phaseLabel}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, #a855f7, #6366f1)" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right: Results */}
            <div className="p-8 flex flex-col gap-5">
              <h3 className="text-sm font-bold text-white tracking-wider uppercase">Analysis Output</h3>

              {phase === -1 && !previewUrl && (
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-xs text-white/20 font-mono text-center">
                    Upload an image to begin analysis...
                  </p>
                </div>
              )}

              {phase >= 0 && phase < 5 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                  <Loader2 size={32} className="text-purple-400 animate-spin" />
                  <p className="text-xs font-mono text-white/40">ANALYZING MEDIA...</p>
                  <div className="space-y-1 text-xs font-mono text-white/20 text-center">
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
                    className="flex-1 space-y-4"
                  >
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                      <CheckCircle size={14} />
                      MEDIA ANALYSIS COMPLETE
                    </div>

                    {/* Demo result bars */}
                    {[
                      { label: "Authenticity Score", val: 34, color: "#ef4444", note: "Low" },
                      { label: "AI Generated Probability", val: 78, color: "#f59e0b", note: "High" },
                      { label: "Anomaly Score", val: 82, color: "#a855f7", note: "High" },
                    ].map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-white/50">{item.label}</span>
                          <span className="font-bold" style={{ color: item.color }}>{item.val}% — {item.note}</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: item.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${item.val}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}

                    <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 flex gap-2">
                      <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-400/80 leading-relaxed">
                        <strong>Demo Only:</strong> These are simulated results for visualization purposes. Not actual AI detection output.
                      </p>
                    </div>

                    <button
                      onClick={reset}
                      className="btn-ghost text-xs py-2 px-5 w-full justify-center"
                      data-cursor="button"
                    >
                      Analyze Another Image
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
