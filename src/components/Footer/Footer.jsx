import { motion } from "framer-motion";
import { GitBranch, Link2, Mail } from "lucide-react";

const socials = [
  { icon: GitBranch, label: "GitHub", href: "https://github.com/Akshayath-PV" },
  { icon: Link2, label: "LinkedIn", href: "https://linkedin.com/in/akshayath-pv" },
  { icon: Mail, label: "Email", href: "mailto:akshayath660@gmail.com" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-white/5" style={{ background: "#050508" }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <button
              onClick={scrollToTop}
              className="text-sm font-bold tracking-[0.2em] uppercase"
              data-cursor="button"
            >
              <span className="gradient-text">AKSHAYATH P V</span>
            </button>
            <p className="text-xs text-white/25 mt-1 tracking-wider">
              AI & DATA SCIENCE · SOFTWARE DEVELOPMENT
            </p>
          </div>

          {/* Status indicator */}
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 px-4 py-2 glass rounded-full border border-emerald-500/15"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium tracking-wider text-emerald-400/80">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </motion.div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white border border-white/5 hover:border-white/15 transition-all"
                data-cursor="button"
              >
                <s.icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-white/20">
            © 2026 AKSHAYATH P V. All rights reserved. · Designed & Built with React · Three.js · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
