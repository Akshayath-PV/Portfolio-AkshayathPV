import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";

// Project-Specific Visual Components
function ProjectVisual({ type, accent, featured }) {
  if (type === "portfolio") return (
    <div className="w-full h-full flex flex-col justify-between p-4 font-mono text-xs select-none" style={{ background: "rgba(10,10,18,0.7)" }}>
      {/* Browser Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="px-3 py-0.5 rounded-md glass text-[10px] text-white/50 border border-white/5 font-mono truncate max-w-[180px]">
          akshayath-pv.github.io
        </div>
        <div className="w-4" />
      </div>

      {/* Developer Portfolio UI Wireframe */}
      <div className="my-2 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-[10px] text-indigo-300 font-semibold tracking-wider uppercase">PORTFOLIO ENGINE</span>
        </div>
        <div className="glass rounded-md p-2.5 border border-indigo-500/20 space-y-1.5">
          <div className="h-2 w-3/4 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded" />
          <div className="h-1.5 w-1/2 bg-white/20 rounded" />
          <div className="flex gap-1.5 pt-1">
            <span className="px-1.5 py-0.5 rounded text-[8px] bg-indigo-500/20 text-indigo-300">REACT</span>
            <span className="px-1.5 py-0.5 rounded text-[8px] bg-cyan-500/20 text-cyan-300">THREE.JS</span>
            <span className="px-1.5 py-0.5 rounded text-[8px] bg-violet-500/20 text-violet-300">TAILWIND</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-white/30 pt-1 border-t border-white/5">
        <span>STATUS: LIVE</span>
        <span className="text-indigo-400 font-bold">PORTFOLIO v2.0</span>
      </div>
    </div>
  );

  if (type === "phishing") return (
    <div className="w-full h-full flex flex-col justify-between p-4 font-mono text-xs select-none relative overflow-hidden" style={{ background: "rgba(5,15,25,0.7)" }}>
      {/* Animated Scan Line */}
      <motion.div
        animate={{ y: ["0%", "200%", "0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-0 right-0 h-1 opacity-70 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, #22d3ee, transparent)" }}
      />

      <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-[10px] text-cyan-300 font-bold tracking-wider">URL SCANNER // THREAT ANALYSIS</span>
        </div>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">LIVE ML</span>
      </div>

      <div className="my-2 space-y-2">
        <div className="glass rounded-md p-2 border border-cyan-500/20">
          <div className="flex items-center justify-between text-[9px] text-white/40 mb-1">
            <span>TARGET URL</span>
            <span className="text-red-400 font-bold">ANALYZING</span>
          </div>
          <p className="text-[10px] text-cyan-300 truncate">https://aiphishguard.onrender.com/scan</p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[9px]">
          <div className="glass rounded p-1.5 border border-white/5">
            <span className="text-white/30 block">RISK SCORE</span>
            <span className="text-cyan-400 font-extrabold text-xs">87% SUSPICIOUS</span>
          </div>
          <div className="glass rounded p-1.5 border border-white/5">
            <span className="text-white/30 block">AI SECURITY</span>
            <span className="text-emerald-400 font-extrabold text-xs">ACTIVE ML</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-cyan-400/60 pt-1 border-t border-cyan-500/20">
        <span>MODEL: RANDOM FOREST</span>
        <span className="text-cyan-300 font-bold">FLASK BACKEND</span>
      </div>
    </div>
  );

  if (type === "agriculture") return (
    <div className="w-full h-full flex flex-col justify-between p-4 font-mono text-xs select-none" style={{ background: "rgba(10,20,10,0.7)" }}>
      <div className="flex items-center justify-between pb-2 border-b border-lime-500/20">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse" />
          <span className="text-[10px] text-lime-300 font-bold tracking-wider">CROP AI RECOMMENDATION</span>
        </div>
        <span className="text-[9px] text-lime-400/60">SMART AGRI</span>
      </div>

      <div className="my-2 grid grid-cols-3 gap-1 text-[9px]">
        <div className="glass rounded p-1.5 border border-lime-500/20 text-center">
          <span className="text-white/30 block">SOIL</span>
          <span className="text-lime-300 font-bold">pH 6.5</span>
        </div>
        <div className="glass rounded p-1.5 border border-lime-500/20 text-center">
          <span className="text-white/30 block">RAINFALL</span>
          <span className="text-lime-300 font-bold">850 mm</span>
        </div>
        <div className="glass rounded p-1.5 border border-lime-500/20 text-center">
          <span className="text-white/30 block">TEMP</span>
          <span className="text-lime-300 font-bold">26°C</span>
        </div>
      </div>

      <div className="glass rounded-md p-2 border border-lime-500/20 flex items-center justify-between">
        <span className="text-[9px] text-white/40">RECOMMENDED CROP</span>
        <span className="text-xs text-lime-300 font-extrabold tracking-wider">RICE / MAIZE AI</span>
      </div>

      <div className="flex items-center justify-between text-[9px] text-lime-400/60 pt-1 border-t border-lime-500/20">
        <span>DATA-DRIVEN DECISIONS</span>
        <span className="text-lime-300 font-bold">PYTHON ML</span>
      </div>
    </div>
  );

  if (type === "typespeed") return (
    <div className="w-full h-full flex flex-col justify-between p-4 font-mono text-xs select-none" style={{ background: "rgba(20,15,5,0.7)" }}>
      <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[10px] text-amber-300 font-bold tracking-wider">TYPE SPEED TEST</span>
        </div>
        <span className="text-[9px] text-amber-400/60">KEYBOARD AI</span>
      </div>

      <div className="my-2 space-y-2">
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="glass rounded p-2 border border-amber-500/20">
            <span className="text-[9px] text-white/30 block">SPEED</span>
            <span className="text-amber-400 font-extrabold text-base">84 <span className="text-[9px] font-normal text-white/40">WPM</span></span>
          </div>
          <div className="glass rounded p-2 border border-amber-500/20">
            <span className="text-[9px] text-white/30 block">ACCURACY</span>
            <span className="text-emerald-400 font-extrabold text-base">98.5%</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-amber-400/60 pt-1 border-t border-amber-500/20">
        <span>INTERACTIVE TYPING TEST</span>
        <span className="text-amber-300 font-bold">JS • FRONTEND</span>
      </div>
    </div>
  );

  return null;
}

// Card component - Complete card is a clickable anchor link
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: "-50px" });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)";
    }
  };

  return (
    <motion.a
      ref={cardRef}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass rounded-2xl overflow-hidden border group relative flex flex-col justify-between transition-all duration-200 block ${
        project.featured
          ? "border-cyan-500/40 shadow-lg shadow-cyan-500/10"
          : "border-white/10 hover:border-white/25"
      }`}
      style={{ transition: "transform 0.15s ease, border-color 0.3s ease" }}
      data-cursor="card"
    >
      {/* Background Hover Gradient */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${project.gradient} pointer-events-none`}
      />

      {/* Featured Badge if AI Phishing Detection */}
      {project.featured && (
        <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-[9px] font-extrabold tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase backdrop-blur-md">
          ★ FEATURED PROJECT
        </div>
      )}

      {/* Top Visual Box */}
      <div className="relative h-44 w-full overflow-hidden border-b border-white/5">
        <ProjectVisual type={project.visual} accent={project.accent} featured={project.featured} />
        {/* Subtle Number Tag */}
        <div className="absolute bottom-2 left-3 text-3xl font-black opacity-10 text-white leading-none font-mono">
          {project.id}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between relative z-10 space-y-4">
        <div>
          {/* Header Row: Title + Arrow */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-white tracking-wide group-hover:gradient-text transition-all duration-300">
              {project.title}
            </h3>
            <ArrowUpRight size={18} className="text-white/40 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 flex-shrink-0 mt-0.5" />
          </div>

          {/* Description */}
          <p className="text-xs text-white/50 leading-relaxed mb-4">
            {project.shortDesc}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 mb-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-medium border tracking-wider uppercase transition-colors"
                style={{
                  borderColor: `${project.accent}30`,
                  color: project.accent,
                  background: `${project.accent}0D`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.accent }} />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button Link Bar */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-mono text-white/30 group-hover:text-white/60 transition-colors">
            CLICK TO OPEN
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase transition-all duration-300 group-hover:translate-x-1"
            style={{ color: project.accent }}
          >
            {project.buttonText}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section id="projects" className="section bg-bg-secondary relative overflow-hidden">
      {/* Background Accent Light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="section-label mb-3">03 / PROJECTS</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            FEATURED <span className="gradient-text">PROJECTS</span>
          </h2>
          <p className="text-white/50 mt-3 text-sm max-w-xl leading-relaxed">
            A selection of projects where I turn ideas into practical software, AI, and data-driven solutions.
          </p>
          {/* Subtle animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 w-32 bg-gradient-to-r from-accent-cyan via-accent-violet to-transparent mt-4 origin-left rounded-full"
          />
        </motion.div>

        {/* 2-Column Grid Layout for Desktop & Tablet, 1-Column for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
