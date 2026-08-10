import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Target, Code2, Rocket } from "lucide-react";

const cards = [
  { icon: GraduationCap, label: "EDUCATION", value: "B.Tech – AI & Data Science", sub: "Vel Tech Multi Tech Engineering College, Chennai" },
  { icon: Target, label: "FOCUS", value: "AI • ML • Data Science • Full Stack", sub: "Computer Vision · AI Security" },
  { icon: Code2, label: "CURRENTLY BUILDING", value: "AI-Powered Applications", sub: "Intelligent systems for real-world problems" },
  { icon: Rocket, label: "GOAL", value: "AI / Software Engineer", sub: "Placements · Internships · Innovation" },
];

function InfoCard({ card, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(99,102,241,0.15)" }}>
            <card.icon size={16} className="text-accent-glow" />
          </div>
          <span className="section-label text-[10px]">{card.label}</span>
        </div>
        <p className="text-sm font-semibold text-white mb-1">{card.value}</p>
        <p className="text-xs text-white/40">{card.sub}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section bg-bg-secondary relative overflow-hidden">
      {/* Bg accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 0% 50%, rgba(99,102,241,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section label */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">01 / ABOUT</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            A Little{" "}
            <span className="gradient-text">About Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-white/70 leading-relaxed"
            >
              I am{" "}
              <span className="text-white font-semibold">AKSHAYATH P V</span>, a
              fourth-year B.Tech Artificial Intelligence & Data Science student focused on
              building practical solutions using AI, machine learning, data analytics,
              computer vision, and full-stack technologies.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base text-white/50 leading-relaxed"
            >
              I enjoy turning ideas into working applications and exploring how intelligent
              systems can solve real-world problems — whether it's detecting phishing URLs,
              recognizing sign language, or analyzing AI-generated media.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-base text-white/50 leading-relaxed"
            >
              I'm continuously improving my programming, problem-solving, and AI skills
              through hands-on projects, coding practice, academic work, and technical
              exploration.
            </motion.p>

            {/* Area tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {[
                "Artificial Intelligence",
                "Machine Learning",
                "Computer Vision",
                "Full-Stack Dev",
                "Data Analytics",
                "AI Security",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-accent-glow/80 border border-accent-violet/20 rounded-full bg-accent-violet/5"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <InfoCard key={i} card={card} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
