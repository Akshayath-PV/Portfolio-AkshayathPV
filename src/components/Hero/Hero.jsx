import { useRef, useEffect, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ChevronDown, Download, ArrowRight } from "lucide-react";
import NeuralCore from "./NeuralCore";

// Character-by-character text reveal
function RevealText({ text, className, delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

// Animated particle canvas for background
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 40 : 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: ["#6366f1", "#22d3ee", "#a855f7"][Math.floor(Math.random() * 3)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#6366f1";
            ctx.globalAlpha = (1 - dist / 120) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}

export default function Hero() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handler);
    setTimeout(() => setCanvasReady(true), 100);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const stagger = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid"
    >
      {/* Animated gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(168,85,247,0.08) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 10% 60%, rgba(34,211,238,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* 3D Neural Core */}
      <div className="absolute inset-0 pointer-events-none">
        {canvasReady && (
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 8], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: "transparent" }}
            >
              <NeuralCore mouseRef={mouseRef} />
            </Canvas>
          </Suspense>
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Status badge */}
        <motion.div
          {...stagger(0.3)}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 glass rounded-full border border-accent-violet/20"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium tracking-[0.15em] text-white/60 uppercase">
            4th Year · B.Tech AI & Data Science
          </span>
        </motion.div>

        {/* Name */}
        <h1 className="mb-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm font-medium tracking-[0.4em] text-white/40 uppercase mb-2"
          >
            AKSHAYATH P V
          </motion.div>
          <div className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
            <RevealText
              text="AI & DATA"
              className="block gradient-text"
              delay={0.6}
            />
            <RevealText
              text="SCIENCE"
              className="block text-white"
              delay={0.9}
            />
            <RevealText
              text="ENGINEER"
              className="block text-white/20"
              delay={1.1}
            />
          </div>
        </h1>

        {/* Description */}
        <motion.p
          {...stagger(1.5)}
          className="text-base sm:text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Building intelligent systems that turn data, ideas, and technology
          into real-world solutions.
        </motion.p>

        {/* Buttons */}
        <motion.div
          {...stagger(1.7)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            className="btn-primary"
            onClick={scrollToProjects}
            data-cursor="button"
          >
            <span>Explore My Work</span>
            <ArrowRight size={16} />
          </button>
          <a
            href="/resume.pdf"
            download
            className="btn-ghost"
            data-cursor="button"
          >
            <Download size={14} />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Tech tags */}
        <motion.div
          {...stagger(2.0)}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          {["Python", "TensorFlow", "React", "OpenCV", "Flask", "MediaPipe"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium tracking-widest uppercase text-white/30 border border-white/8 rounded-full"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
        data-cursor="button"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
