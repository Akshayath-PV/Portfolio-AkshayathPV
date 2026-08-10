import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { BookOpen, Code2, FlaskConical, Lightbulb, TrendingUp, Cpu } from "lucide-react";
import { timeline } from "../../data/timeline";

const iconMap = { BookOpen, Code2, FlaskConical, Lightbulb, TrendingUp, Cpu };

function TimelineItem({ item, index, inView }) {
  const isLeft = index % 2 === 0;
  const Icon = iconMap[item.icon] || Code2;

  return (
    <div className={`flex items-start gap-6 sm:gap-0 ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden sm:w-[calc(50%-2.5rem)] w-full`}
      >
        {/* Color gradient accent */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
          style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
        />

        <div className="flex items-start gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}
          >
            <Icon size={18} style={{ color: item.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-[10px] font-black tracking-[0.2em] uppercase"
                style={{ color: item.color }}
              >
                {item.phase}
              </span>
              <span className="text-[10px] text-white/20">· {item.year}</span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
            <p className="text-xs text-white/50 leading-relaxed mb-3">{item.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[9px] rounded font-semibold uppercase tracking-wide"
                  style={{ background: `${item.color}15`, color: item.color }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Center timeline dot (desktop) */}
      <div className="hidden sm:flex flex-col items-center" style={{ width: "5rem" }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.2, type: "spring", stiffness: 300 }}
          className="w-5 h-5 rounded-full border-2 flex-shrink-0"
          style={{
            background: item.color,
            borderColor: item.color,
            boxShadow: `0 0 16px ${item.color}60`,
          }}
        />
      </div>

      {/* Mobile dot */}
      <div
        className="sm:hidden w-3 h-3 rounded-full flex-shrink-0 mt-5"
        style={{ background: item.color, boxShadow: `0 0 10px ${item.color}60` }}
      />

      {/* Empty side */}
      <div className="hidden sm:block sm:w-[calc(50%-2.5rem)]" />
    </div>
  );
}

export default function Journey() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 80%", "end 20%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3 mx-auto">06 / JOURNEY</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            My{" "}
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-white/40 mt-3 text-sm">
            From learning to engineering — every step building toward something greater.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Glowing vertical line (desktop) */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 -translate-x-px w-px bg-white/5">
            <motion.div
              className="absolute top-0 left-0 right-0 rounded-full"
              style={{
                height: lineHeight,
                background: "linear-gradient(180deg, #6366f1, #22d3ee, #a855f7)",
                boxShadow: "0 0 12px rgba(99,102,241,0.5)",
              }}
            />
          </div>

          {/* Mobile line */}
          <div className="sm:hidden absolute left-4 top-0 bottom-0 w-px bg-white/5">
            <motion.div
              className="absolute top-0 left-0 right-0 rounded-full"
              style={{
                height: lineHeight,
                background: "linear-gradient(180deg, #6366f1, #22d3ee)",
              }}
            />
          </div>

          <div className="space-y-10 sm:space-y-12">
            {timeline.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
