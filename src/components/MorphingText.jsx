import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

export default function MorphingText({ texts = [], className = "", onComplete }) {
  const [index, setIndex] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    if (texts.length === 0) return;
    let cancelled = false;

    async function runCycle(i) {
      if (cancelled) return;
      if (i >= texts.length) {
        onComplete?.();
        return;
      }

      setIndex(i);

      await controls.start({
        opacity: 1,
        filter: "blur(0px)",
        transition: { duration: 0.4, ease: "easeOut" },
      });
      if (cancelled) return;

      await new Promise((r) => setTimeout(r, 900));
      if (cancelled) return;

      await controls.start({
        opacity: 0,
        filter: "blur(10px)",
        transition: { duration: 0.3, ease: "easeIn" },
      });
      if (cancelled) return;

      runCycle(i + 1);
    }

    controls.set({ opacity: 0, filter: "blur(10px)" });
    runCycle(0);

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.span className={className} animate={controls}>
      {texts[index]}
    </motion.span>
  );
}
