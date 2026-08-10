import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, X, ChevronRight, ArrowRight } from "lucide-react";
import { projects } from "../../data/projects";

// Cinematic project visuals
function ProjectVisual({ type, accent }) {
  if (type === "phishing") return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 font-mono" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-2 text-xs text-white/40 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>URL ANALYSIS ENGINE</span>
        </div>
        <div className="glass rounded-lg p-3 border border-white/10">
          <p className="text-[10px] text-white/40 mb-1">ANALYZING URL</p>
          <p className="text-xs text-cyan-400 font-mono truncate">http://secure-bank-login.suspicious-domain.xyz/...</p>
        </div>
        <div className="space-y-2">
          {[
            { label: "URL LENGTH", val: "89 chars", risk: "HIGH" },
            { label: "SUSPICIOUS KEYWORDS", val: "3 found", risk: "HIGH" },
            { label: "HTTPS STATUS", val: "Missing", risk: "HIGH" },
            { label: "DOMAIN AGE", val: "2 days", risk: "HIGH" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between text-[10px]">
              <span className="text-white/30">{item.label}</span>
              <span className="text-red-400 font-semibold">{item.val}</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg p-3 text-center" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}>
          <p className="text-[10px] text-white/40">RISK SCORE</p>
          <p className="text-2xl font-bold text-red-400">87%</p>
          <p className="text-xs font-bold tracking-widest text-red-400 mt-1">⚠ SUSPICIOUS</p>
        </div>
      </div>
    </div>
  );

  if (type === "forensics") return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          <span className="font-mono">MEDIA FORENSICS ENGINE</span>
        </div>
        <div className="glass rounded-lg overflow-hidden border border-purple-500/20">
          <div className="h-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1e0533, #0d0520)" }}>
            {/* Scan lines */}
            <motion.div
              animate={{ y: ["0%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-1 opacity-60"
              style={{ background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.8), transparent)" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-purple-400 text-xs font-mono">SCANNING...</p>
            </div>
          </div>
          <div className="p-3 space-y-2">
            {[
              { label: "AUTHENTICITY SCORE", val: "34%", color: "text-red-400" },
              { label: "AI GENERATED PROB.", val: "78%", color: "text-orange-400" },
              { label: "ANOMALY SCORE", val: "HIGH", color: "text-red-400" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between text-[10px]">
                <span className="text-white/30">{item.label}</span>
                <span className={`font-bold ${item.color}`}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (type === "signlang") return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono">CV INFERENCE ENGINE</span>
        </div>
        <div className="glass rounded-lg p-3 border border-emerald-500/20 space-y-3">
          <div className="relative h-28 rounded-md overflow-hidden flex items-center justify-center" style={{ background: "#071a12" }}>
            {/* Hand landmark dots */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400"
                style={{
                  left: `${20 + (i % 4) * 18}%`,
                  top: `${20 + Math.floor(i / 4) * 25}%`,
                }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity }}
              />
            ))}
            <p className="text-emerald-400 font-mono text-xs z-10 bg-black/50 px-2 py-1 rounded">HAND DETECTED</p>
          </div>
          <div className="space-y-2 text-[10px]">
            <div className="flex justify-between"><span className="text-white/30">LANDMARKS</span><span className="text-emerald-400 font-bold">21 DETECTED</span></div>
            <div className="flex justify-between"><span className="text-white/30">GESTURE</span><span className="text-white font-bold">HELLO</span></div>
            <div className="flex justify-between"><span className="text-white/30">CONFIDENCE</span><span className="text-emerald-400 font-bold">94%</span></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (type === "agriculture") return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
          <div className="w-2 h-2 rounded-full bg-lime-500 animate-pulse" />
          <span className="font-mono">CROP ANALYSIS ENGINE</span>
        </div>
        <div className="glass rounded-lg p-3 border border-lime-500/20 space-y-2">
          {[
            { label: "SOIL pH", val: "6.5", icon: "🌱" },
            { label: "RAINFALL", val: "800mm/yr", icon: "🌧" },
            { label: "TEMPERATURE", val: "25°C avg", icon: "🌡" },
            { label: "NITROGEN", val: "Medium", icon: "⚗" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between text-[10px]">
              <span className="text-white/30">{item.icon} {item.label}</span>
              <span className="text-lime-400 font-semibold">{item.val}</span>
            </div>
          ))}
          <div className="pt-2 border-t border-white/10">
            <p className="text-[10px] text-white/30 mb-1">RECOMMENDATION</p>
            <div className="flex gap-2">
              {["Rice", "Wheat", "Maize"].map((crop) => (
                <span key={crop} className="px-2 py-0.5 rounded text-[9px] font-bold bg-lime-500/20 text-lime-400">{crop}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (type === "edge") return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2 text-xs text-white/40 mb-3">
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono">EDGE DETECTION TOOL</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["ORIGINAL", "SOBEL", "PREWITT", "CANNY"].map((label, i) => (
            <div key={label} className="rounded-md overflow-hidden border border-white/10">
              <div
                className="h-14 flex items-center justify-center text-[8px] font-bold tracking-widest"
                style={{
                  background: i === 0
                    ? "linear-gradient(135deg, #2a2a2a, #1a1a1a)"
                    : `linear-gradient(135deg, ${["#1a1a2e", "#0f1729", "#1a1529", "#1a1a1a"][i]}, #000)`,
                  color: ["#ffffff55", "#f59e0b", "#f59e0b", "#f59e0b"][i],
                }}
              >
                {i > 0 && (
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `repeating-linear-gradient(${[45, 0, 90, 135][i]}deg, ${["#f59e0b", "#f59e0b", "#f59e0b", "#fbbf24"][i]} 0px, transparent 1px, transparent 4px, ${["#f59e0b", "#f59e0b", "#f59e0b", "#fbbf24"][i]} 4px)`,
                  }} />
                )}
              </div>
              <p className="text-[8px] font-bold text-center py-1 text-white/40 bg-black/40">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return null;
}

// Project Case Study Modal
function ProjectModal({ project, onClose }) {
  const steps = [
    { num: "01", label: "PROBLEM", content: project.problem },
    { num: "02", label: "APPROACH", content: project.approach },
    { num: "03", label: "TECHNOLOGY", content: project.technologies.join(" · ") },
    { num: "04", label: "IMPLEMENTATION", content: project.implementation },
    { num: "05", label: "RESULT", content: project.result },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(5,5,8,0.95)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 40, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="p-8 pb-6 border-b border-white/5 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${project.accent}18, transparent)` }}
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-colors"
            data-cursor="button"
          >
            <X size={16} />
          </button>
          <div className="section-label mb-3" style={{ color: project.accent }}>PROJECT {project.id}</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">{project.title}</h3>
          <p className="text-white/50 text-sm">{project.shortDesc}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 text-[10px] font-semibold rounded border uppercase tracking-wider"
                style={{ borderColor: `${project.accent}40`, color: project.accent, background: `${project.accent}10` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Case Study Steps */}
        <div className="p-8 space-y-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-5"
            >
              <div className="flex-shrink-0">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: `${project.accent}20`, color: project.accent }}
                >
                  {step.num}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: project.accent }}>
                  {step.label}
                </p>
                <p className="text-sm text-white/70 leading-relaxed">{step.content}</p>
              </div>
            </motion.div>
          ))}

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t border-white/5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs py-2 px-5"
              data-cursor="button"
            >
              <GitBranch size={14} />
              <span>GitHub</span>
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-5"
                data-cursor="button"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Tilt card
function ProjectCard({ project, index, onClick }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: "-80px" });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass rounded-2xl overflow-hidden border border-white/5 group relative"
      style={{ transition: "transform 0.1s ease" }}
      data-cursor="card"
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${project.gradient}`}
      />

      <div className="grid md:grid-cols-2 gap-0 relative z-10">
        {/* Visual side */}
        <div className="relative h-56 md:h-full overflow-hidden" style={{ minHeight: 240 }}>
          <ProjectVisual type={project.visual} accent={project.accent} />
          {/* Number overlay */}
          <div className="absolute top-4 left-4 text-6xl font-black opacity-10 text-white leading-none">
            {project.id}
          </div>
        </div>

        {/* Content side */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="section-label mb-3" style={{ color: project.accent }}>
              PROJECT {project.id}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-all">
              {project.title}
            </h3>
            <p className="text-sm text-white/50 leading-relaxed mb-5">
              {project.shortDesc}
            </p>

            {/* Tech chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10px] rounded border font-semibold uppercase tracking-wider"
                  style={{ borderColor: `${project.accent}40`, color: project.accent, background: `${project.accent}10` }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Features preview */}
            <ul className="space-y-1 mb-6">
              {project.features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-white/40">
                  <ChevronRight size={10} style={{ color: project.accent }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClick}
              className="btn-primary text-xs py-2 px-5"
              data-cursor="button"
            >
              <span>View Project</span>
              <ArrowRight size={14} />
            </button>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all border border-white/10"
              data-cursor="button"
            >
              <GitBranch size={14} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section bg-bg-secondary relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">03 / PROJECTS</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Featured{" "}
            <span className="gradient-text">Work</span>
          </h2>
          <p className="text-white/40 mt-3 text-sm max-w-md">
            Real-world AI and software engineering projects — click to explore the full case study.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
