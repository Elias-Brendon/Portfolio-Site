import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageGlow({ size = 520 }) {
  const [isVisible, setIsVisible] = useState(false);
  const mouseX = useSpring(0, { stiffness: 120, damping: 20, mass: 0.5 });
  const mouseY = useSpring(0, { stiffness: 120, damping: 20, mass: 0.5 });
  const left = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const top = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[5] rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_75%)] from-accent/[0.28] via-accent-glow/[0.12] to-transparent blur-2xl"
      style={{ width: size, height: size, left, top }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden="true"
    />
  );
}
