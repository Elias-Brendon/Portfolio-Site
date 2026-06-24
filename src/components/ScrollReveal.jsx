import { motion } from "framer-motion";

// Wraps children in a fade + rise reveal that triggers once when scrolled into view.
export default function ScrollReveal({ children, delay = 0, y = 24, once = true, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
