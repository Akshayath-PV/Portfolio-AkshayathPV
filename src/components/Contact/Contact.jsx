import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, GitBranch, Link2, Send, ArrowRight } from "lucide-react";

const SOCIALS = [
  {
    icon: Mail,
    label: "Email",
    value: "akshayath660@gmail.com",
    href: "mailto:akshayath660@gmail.com",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/Akshayath-PV",
    href: "https://github.com/Akshayath-PV",
  },
  {
    icon: Link2,
    label: "LinkedIn",
    value: "linkedin.com/in/akshayath-pv",
    href: "https://linkedin.com/in/akshayath-pv",
  },
];

function FloatingInput({ label, id, type = "text", rows }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const commonProps = {
    id,
    value,
    onChange: (e) => setValue(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className:
      "w-full bg-transparent text-sm text-white placeholder-transparent outline-none resize-none",
    placeholder: label,
  };

  return (
    <div className="relative">
      <div
        className="px-4 pt-5 pb-3 rounded-xl border transition-all duration-300"
        style={{
          borderColor: focused ? "rgba(99,102,241,0.6)" : "rgba(255,255,255,0.08)",
          background: focused ? "rgba(99,102,241,0.04)" : "rgba(255,255,255,0.02)",
          boxShadow: focused ? "0 0 20px rgba(99,102,241,0.1)" : "none",
        }}
      >
        <label
          htmlFor={id}
          className="absolute text-xs font-medium transition-all duration-200 pointer-events-none"
          style={{
            top: focused || value ? "8px" : "50%",
            transform: focused || value ? "translateY(0)" : "translateY(-50%)",
            color: focused ? "rgba(129,140,248,0.8)" : "rgba(255,255,255,0.3)",
            fontSize: focused || value ? "10px" : "13px",
            left: 16,
          }}
        >
          {label}
        </label>
        {rows ? (
          <textarea rows={rows} {...commonProps} style={{ paddingTop: "12px" }} />
        ) : (
          <input type={type} {...commonProps} style={{ paddingTop: "12px" }} />
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section bg-bg-secondary relative overflow-hidden">
      {/* Large background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Large cinematic text */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="mb-20 text-center"
        >
          <div className="section-label mb-6 mx-auto">09 / CONTACT</div>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-8">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block gradient-text"
            >
              LET'S BUILD
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block text-white"
            >
              SOMETHING
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block text-white/15"
            >
              INTELLIGENT.
            </motion.span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-white/40 text-base max-w-md mx-auto"
          >
            Have an idea, opportunity, or project in mind? Let's connect.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-6">
              Connect Directly
            </h3>
            {SOCIALS.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                className="flex items-center gap-5 p-5 glass rounded-2xl border border-white/5 hover:border-white/10 group transition-all duration-300 block"
                data-cursor="button"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(99,102,241,0.12)" }}>
                  <social.icon size={18} className="text-accent-glow" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold tracking-widest uppercase text-white/30 mb-0.5">{social.label}</p>
                  <p className="text-sm text-white/70 group-hover:text-white transition-colors truncate">{social.value}</p>
                  {social.note && <p className="text-[10px] text-white/20 mt-0.5">{social.note}</p>}
                </div>
                <ArrowRight size={14} className="text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0" />
              </motion.a>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-6">
                  Send a Message
                </h3>
                <FloatingInput label="Your Name" id="contact-name" />
                <FloatingInput label="Your Email" id="contact-email" type="email" />
                <FloatingInput label="Your Message" id="contact-message" rows={5} />

                <motion.button
                  type="submit"
                  className="btn-primary w-full justify-center mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-cursor="button"
                >
                  <span>Send Message</span>
                  <Send size={15} />
                </motion.button>

              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass rounded-2xl p-12 text-center border border-emerald-500/20"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
                  <Send size={24} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Message Received!</h3>
                <p className="text-white/40 text-sm mb-6">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-ghost text-xs"
                  data-cursor="button"
                >
                  Send Another
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
