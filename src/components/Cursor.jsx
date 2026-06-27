import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const ringX = useSpring(-100, { stiffness: 200, damping: 22, mass: 0.4 });
  const ringY = useSpring(-100, { stiffness: 200, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.style.cursor = "none";

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      setIsVisible(true);
    };

    const onHover = (e) => {
      setIsHovering(!!e.target.closest("a, button, [role='button'], input, textarea, select, label"));
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onHover);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onHover);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [ringX, ringY]);

  return (
    <>
      {/* Dot — moves instantly with the cursor */}
      <motion.div
        className="pointer-events-none fixed z-[999] rounded-full bg-accent"
        style={{ left: pos.x, top: pos.y, x: "-50%", y: "-50%", width: 8, height: 8 }}
        animate={{
          scale: isClicking ? 0.5 : isHovering ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
      />
      {/* Ring — lags behind with spring physics */}
      <motion.div
        className="pointer-events-none fixed z-[998] rounded-full border border-accent/60"
        style={{ left: ringX, top: ringY, x: "-50%", y: "-50%", width: 30, height: 30 }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.6 : 1,
          opacity: isVisible ? (isClicking ? 0.4 : 0.55) : 0,
        }}
        transition={{ duration: 0.18 }}
      />
    </>
  );
}
