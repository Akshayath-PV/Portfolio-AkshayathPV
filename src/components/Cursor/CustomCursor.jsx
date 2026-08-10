import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState("default"); // default | button | card
  const [label, setLabel] = useState("");
  const dotX = useSpring(0, { stiffness: 800, damping: 50 });
  const dotY = useSpring(0, { stiffness: 800, damping: 50 });
  const ringX = useSpring(0, { stiffness: 200, damping: 30 });
  const ringY = useSpring(0, { stiffness: 200, damping: 30 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    if (isTouchDevice) return;

    const moveCursor = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseEnter = (e) => {
      const el = e.target.closest("[data-cursor]");
      if (el) {
        const type = el.dataset.cursor;
        setCursorState(type);
        setLabel(type === "button" ? "VIEW" : type === "card" ? "EXPLORE" : "");
      }
    };

    const handleMouseLeave = (e) => {
      const el = e.target.closest("[data-cursor]");
      if (el) {
        setCursorState("default");
        setLabel("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseEnter);
    document.addEventListener("mouseout", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseEnter);
      document.removeEventListener("mouseout", handleMouseLeave);
    };
  }, [dotX, dotY, ringX, ringY]);

  const isExpanded = cursorState !== "default";

  return (
    <>
      {/* Dot */}
      <motion.div
        className="cursor-dot pointer-events-none"
        style={{ left: dotX, top: dotY }}
        animate={{
          width: isExpanded ? 0 : 6,
          height: isExpanded ? 0 : 6,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Ring */}
      <motion.div
        className={`cursor-ring pointer-events-none ${isExpanded ? "expanded" : ""}`}
        style={{ left: ringX, top: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {isExpanded && (
          <span className="cursor-label">{label}</span>
        )}
      </motion.div>
    </>
  );
}
