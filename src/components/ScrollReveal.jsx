import { motion, useReducedMotion } from "framer-motion";

// Wraps children in a fade + rise reveal that triggers once when scrolled into view.
// Skips the motion entirely under prefers-reduced-motion, per WCAG 2.3.3 / Apple HIG.
export default function ScrollReveal({ children, delay = 0, y = 24, once = true, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
