import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../../data/skills";

const CENTER = { x: 0, y: 0 };
const CANVAS_SIZE = 520;

// Lay out nodes in a rough circle with some variation
function computeLayout() {
  const angleStep = (2 * Math.PI) / skills.length;
  return skills.map((skill, i) => {
    const baseR = 175;
    const r = baseR + (i % 3 === 0 ? 20 : i % 3 === 1 ? -20 : 0);
    const angle = i * angleStep - Math.PI / 2;
    return {
      ...skill,
      x: CANVAS_SIZE / 2 + r * Math.cos(angle),
      y: CANVAS_SIZE / 2 + r * Math.sin(angle),
    };
  });
}

const nodeLayout = computeLayout();

const skillInfo = {
  python: { used: "Machine Learning · Web Backends · Scripting · Data Processing" },
  java: { used: "OOP · Data Structures · Algorithms · Core Logic" },
  javascript: { used: "Frontend Dev · Web Interactivity · Dynamic Applications" },
  html: { used: "Semantic Structure · Web Standards · Page Layouts" },
  css: { used: "Responsive Styling · Animations · UI Design Systems" },
  sql: { used: "Database Design · Querying · Relational Data Modeling" },
  flask: { used: "Python Web APIs · Backend Services · ML Deployment" },
  react: { used: "Component UI · Modern Web Development · Single Page Apps" },
  ml: { used: "Model Training · Feature Extraction · Prediction Algorithms" },
  git: { used: "Version Control · Code Management · Collaboration" },
  github: { used: "Code Hosting · Open Source · Portfolio Management" },
};

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(null);
  const [infoCard, setInfoCard] = useState(null);
  const [infoPos, setInfoPos] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);

  const handleNodeHover = useCallback((node, e) => {
    setHovered(node.id);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setInfoPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setInfoCard(node);
  }, []);

  const handleNodeLeave = useCallback(() => {
    setHovered(null);
    setInfoCard(null);
  }, []);

  const isRelated = (node) => {
    if (!hovered) return true;
    if (node.id === hovered) return true;
    const hNode = skills.find((s) => s.id === hovered);
    return hNode?.related?.includes(node.id);
  };

  return (
    <section id="skills" className="section relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 50%, rgba(168,85,247,0.05) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">02 / SKILLS</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Tech{" "}
            <span className="gradient-text">Constellation</span>
          </h2>
          <p className="text-white/40 mt-3 text-sm">
            Hover a technology to explore connections
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* SVG Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex-shrink-0"
            style={{ width: CANVAS_SIZE, maxWidth: "100%", height: CANVAS_SIZE }}
          >
            <svg
              ref={svgRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
              style={{ width: "100%", height: "100%" }}
            >
              {/* Connection lines */}
              {nodeLayout.map((node) =>
                node.related?.map((relId) => {
                  const relNode = nodeLayout.find((n) => n.id === relId);
                  if (!relNode) return null;
                  const active = hovered && (node.id === hovered || relId === hovered);
                  return (
                    <line
                      key={`${node.id}-${relId}`}
                      x1={node.x}
                      y1={node.y}
                      x2={relNode.x}
                      y2={relNode.y}
                      stroke={active ? node.color : "rgba(99,102,241,0.15)"}
                      strokeWidth={active ? 1.5 : 0.8}
                      style={{ transition: "all 0.3s" }}
                    />
                  );
                })
              )}

              {/* Center node */}
              <circle cx={CANVAS_SIZE / 2} cy={CANVAS_SIZE / 2} r={36} fill="rgba(99,102,241,0.12)" stroke="rgba(99,102,241,0.4)" strokeWidth={1} />
              <circle cx={CANVAS_SIZE / 2} cy={CANVAS_SIZE / 2} r={26} fill="rgba(99,102,241,0.2)" />
              <text
                x={CANVAS_SIZE / 2}
                y={CANVAS_SIZE / 2 + 5}
                textAnchor="middle"
                fill="#818cf8"
                fontSize="11"
                fontWeight="700"
                fontFamily="Space Grotesk, sans-serif"
                letterSpacing="1"
              >
                AKSHAYATH
              </text>

              {/* Skill nodes */}
              {nodeLayout.map((node) => {
                const active = isRelated(node);
                const isHov = node.id === hovered;
                return (
                  <g
                    key={node.id}
                    onMouseEnter={(e) => handleNodeHover(node, e)}
                    onMouseLeave={handleNodeLeave}
                    style={{ cursor: "pointer" }}
                  >
                    {/* Glow ring */}
                    {isHov && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={28}
                        fill="none"
                        stroke={node.color}
                        strokeWidth={1}
                        opacity={0.3}
                      />
                    )}
                    {/* Node circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHov ? 16 : 12}
                      fill={isHov ? node.color : `${node.color}22`}
                      stroke={node.color}
                      strokeWidth={isHov ? 2 : 1}
                      opacity={active ? 1 : 0.2}
                      style={{ transition: "all 0.3s" }}
                    />
                    {/* Label */}
                    <text
                      x={node.x}
                      y={node.y + 26}
                      textAnchor="middle"
                      fill={active ? "#f8fafc" : "rgba(248,250,252,0.2)"}
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="Space Grotesk, sans-serif"
                      letterSpacing="0.5"
                      style={{ transition: "all 0.3s" }}
                    >
                      {node.name.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Info card */}
            {infoCard && (
              <div
                className="absolute z-20 glass rounded-xl p-4 border border-white/10 pointer-events-none w-52"
                style={{
                  left: Math.min(infoPos.x + 20, CANVAS_SIZE - 220),
                  top: Math.max(infoPos.y - 60, 0),
                }}
              >
                <p className="text-xs font-bold text-white mb-1" style={{ color: infoCard.color }}>
                  {infoCard.name.toUpperCase()}
                </p>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-widest mb-2">
                  {infoCard.category}
                </p>
                <p className="text-xs text-white/60 leading-relaxed">
                  {skillInfo[infoCard.id]?.used}
                </p>
              </div>
            )}
          </motion.div>

          {/* Skill list by category */}
          <div className="flex-1 space-y-8">
            {[
              { key: "language", label: "Languages", color: "#6366f1" },
              { key: "framework", label: "Frameworks & Tools", color: "#22d3ee" },
              { key: "ai", label: "AI / ML Libraries", color: "#a855f7" },
              { key: "tool", label: "Dev Tools", color: "#f59e0b" },
            ].map((cat) => (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: cat.color }}>
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.filter((s) => s.category === cat.key).map((skill) => (
                    <motion.span
                      key={skill.id}
                      onMouseEnter={() => setHovered(skill.id)}
                      onMouseLeave={() => setHovered(null)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200"
                      style={{
                        borderColor: hovered === skill.id ? skill.color : "rgba(255,255,255,0.08)",
                        color: hovered === skill.id ? skill.color : "rgba(248,250,252,0.6)",
                        background: hovered === skill.id ? `${skill.color}15` : "transparent",
                        cursor: "default",
                      }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
