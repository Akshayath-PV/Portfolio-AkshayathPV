import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GitBranch, ExternalLink } from "lucide-react";

export default function GitHubSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });
  const GH_URL = "https://github.com/Akshayath-PV";

  const repos = [
    {
      name: "Portfolio-AkshayathPV",
      desc: "Personal portfolio website — AI & Data Science Engineer",
      lang: "JavaScript",
      color: "#f7df1e",
      url: "https://akshayath-pv.github.io/Portfolio-AkshayathPV/",
    },
    {
      name: "ai-phishing-detection",
      desc: "Real-time URL phishing detection system using machine learning",
      lang: "Python",
      color: "#3b82f6",
      url: "https://aiphishguard.onrender.com/",
    },
    {
      name: "smart-agriculture",
      desc: "AI-powered smart agriculture application providing crop recommendations",
      lang: "Python",
      color: "#3b82f6",
      url: "https://github.com/Akshayath-PV/smart-agriculture",
    },
    {
      name: "TypeSpeed",
      desc: "Typing speed testing application measuring speed and accuracy",
      lang: "JavaScript",
      color: "#f7df1e",
      url: "https://github.com/Akshayath-PV/TypeSpeed",
    },
  ];

  return (
    <section id="github" className="section bg-bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">07 / BUILDING IN PUBLIC</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            GitHub{" "}
            <span className="gradient-text">Activity</span>
          </h2>
          <p className="text-white/40 mt-3 text-sm">
            Open source, always building.{" "}
            <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">
              @Akshayath-PV
            </a>
          </p>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass rounded-2xl p-6 border border-white/5 mb-8 flex items-center gap-6"
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.05)" }}>
            <GitBranch size={32} className="text-white/60" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-white text-lg">Akshayath-PV</p>
            <p className="text-sm text-white/40">B.Tech AI & Data Science · Building AI-powered applications</p>
            <p className="text-xs text-white/25 mt-1">github.com/Akshayath-PV</p>
          </div>
          <a
            href={GH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs py-2 px-5 flex-shrink-0 hidden sm:flex"
            data-cursor="button"
          >
            <ExternalLink size={13} />
            <span>Visit Profile</span>
          </a>
        </motion.div>

        {/* Repo cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 block"
              data-cursor="card"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <GitBranch size={14} className="text-white/40" />
                  <span className="text-sm font-semibold text-white">{repo.name}</span>
                </div>
                <ExternalLink size={12} className="text-white/20" />
              </div>
              <p className="text-xs text-white/40 leading-relaxed mb-4">{repo.desc}</p>
              <div className="flex items-center gap-4 text-xs text-white/30">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: repo.color }} />
                  {repo.lang}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-xs text-white/20 text-center mt-6"
        >
          Repository stats reflect actual project information — no fabricated metrics.
        </motion.p>
      </div>
    </section>
  );
}
