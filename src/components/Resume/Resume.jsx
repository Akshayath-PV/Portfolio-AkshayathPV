import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";

export default function Resume() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });

  return (
    <section id="resume" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label mb-4 mx-auto">08 / RESUME</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Want to Know{" "}
            <span className="gradient-text">More?</span>
          </h2>
          <p className="text-white/40 text-base mb-10 max-w-md mx-auto">
            My resume covers my education, technical skills, and projects in detail.
          </p>

          {/* Resume preview card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass rounded-2xl border border-white/5 p-8 mb-8 max-w-sm mx-auto relative overflow-hidden"
          >
            {/* Shimmer */}
            <div className="absolute inset-0 shimmer opacity-30" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl glass mx-auto mb-6 flex items-center justify-center border border-accent-violet/30">
                <FileText size={28} className="text-accent-glow" />
              </div>
              <p className="text-white font-bold text-lg mb-1">AKSHAYATH P V</p>
              <p className="text-xs text-white/40 mb-2">AI & Data Science Engineer</p>
              <div className="h-px bg-white/5 my-4" />
              <div className="space-y-2 text-left">
                {["Education · B.Tech AI & DS", "Skills · Python, React, ML, CV", "Projects · 5 AI/ML Projects", "Focus · AI / Full-Stack Dev"].map((line) => (
                  <div key={line} className="flex items-center gap-2 text-xs text-white/30">
                    <div className="w-1 h-1 rounded-full bg-accent-glow" />
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              data-cursor="button"
            >
              <Eye size={15} />
              <span>View Resume</span>
            </a>
            <a
              href="/resume.pdf"
              download="Akshayath_PV_Resume.pdf"
              className="btn-ghost"
              data-cursor="button"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
          </motion.div>


        </motion.div>
      </div>
    </section>
  );
}
