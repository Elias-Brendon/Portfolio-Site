import { Component, Suspense, lazy, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import MorphingText from "./MorphingText";

const Spline = lazy(() => import("@splinetool/react-spline"));

// Swap this URL when a custom Spline scene is ready.
const SPLINE_SCENE_URL = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

function Spotlight({ className = "" }) {
  return (
    <svg
      className={`animate-spotlight pointer-events-none absolute z-[1] h-[169%] w-[138%] opacity-0 lg:w-[84%] ${className}`}
      viewBox="0 0 3787 2842"
      fill="none"
      aria-hidden="true"
    >
      <g filter="url(#hero-spotlight-blur)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="#FCA5A5"
          fillOpacity="0.4"
        />
      </g>
      <defs>
        <filter id="hero-spotlight-blur" x="0" y="0" width="3787" height="2842" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="151" />
        </filter>
      </defs>
    </svg>
  );
}


class SplineErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/15 via-surface to-base" />;
    }
    return this.props.children;
  }
}

function SplineScene({ reduceMotion }) {
  if (reduceMotion) {
    return <div className="h-full w-full bg-gradient-to-br from-accent/15 via-surface to-base" />;
  }
  return (
    <SplineErrorBoundary>
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-surface">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
          </div>
        }
      >
        <Spline scene={SPLINE_SCENE_URL} className="h-full w-full" />
      </Suspense>
    </SplineErrorBoundary>
  );
}

function HeroIntro({ onDone, reduceMotion }) {
  useEffect(() => {
    if (reduceMotion) onDone();
  }, [reduceMotion, onDone]);

  if (reduceMotion) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-base"
      exit={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <MorphingText
        texts={["Hi, I'm Elias"]}
        className="font-display text-center text-5xl font-extrabold text-ink sm:text-6xl lg:text-7xl"
        onComplete={onDone}
      />
    </motion.div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [introComplete, setIntroComplete] = useState(
    () => !!sessionStorage.getItem("intro-seen")
  );

  const handleIntroDone = () => {
    sessionStorage.setItem("intro-seen", "1");
    setIntroComplete(true);
  };

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : -80]);

  const fadeUp = (delay) =>
    reduceMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay } };

  return (
    <>
      <AnimatePresence>
        {!introComplete && (
          <HeroIntro
            key="hero-intro"
            onDone={handleIntroDone}
            reduceMotion={!!reduceMotion}
          />
        )}
      </AnimatePresence>

      <motion.section
        className="relative min-h-screen overflow-hidden bg-base"
        {...(!reduceMotion && {
          initial: { opacity: 0, scale: 0.97 },
          animate: introComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 },
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        })}
      >
        <Spotlight className="-top-40 left-0 lg:left-1/3 lg:-top-20" />

        {/* Ambient floating orbs — depth without distraction */}
        {!reduceMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <motion.div
              className="absolute -left-[10%] top-[20%] h-80 w-80 rounded-full bg-accent/[0.07] blur-[90px]"
              animate={{ y: [0, -40, 0], x: [0, 18, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-[8%] top-[35%] h-64 w-64 rounded-full bg-accent-glow/[0.05] blur-[70px]"
              animate={{ y: [0, 30, 0], x: [0, -14, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            />
            <motion.div
              className="absolute left-[35%] bottom-[12%] h-52 w-52 rounded-full bg-accent/[0.05] blur-[80px]"
              animate={{ y: [0, -22, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            />
          </div>
        )}

        <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
          <div className="flex flex-1 items-center px-6 py-28 lg:py-0">
            <motion.div style={{ y: heroY }} className="mx-auto w-full max-w-xl text-center">
              <motion.p
                {...fadeUp(0)}
                className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent"
              >
                Robotics & Mechatronics Engineer
              </motion.p>
              <motion.h1
                {...fadeUp(0.1)}
                className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl"
              >
                Elias Brendon Kufakunesu
              </motion.h1>
              <motion.p
                {...fadeUp(0.2)}
                className="mx-auto mt-6 max-w-lg text-base text-ink-muted sm:text-lg"
              >
                I design and build embedded, robotic, automation, and intelligent systems that combine
                hardware, firmware, CAD, AI vision, and real-time user interfaces.
              </motion.p>

              <motion.div
                {...fadeUp(0.35)}
                className="mt-10 flex flex-wrap items-center justify-center gap-6"
              >
                <a
                  href="#projects"
                  className="rounded-full bg-accent-deep px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105 active:scale-95"
                >
                  View Projects
                </a>
                <a
                  href="/resume/Elias-Brendon-Kufakunesu-Resume.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  <Download className="h-3.5 w-3.5" /> Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" /> Contact
                </a>
              </motion.div>
            </motion.div>
          </div>

          <div className="relative h-[45vh] flex-1 lg:h-auto">
            <SplineScene reduceMotion={reduceMotion} />
          </div>
        </div>

        <motion.a
          href="#about"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-muted transition-colors hover:text-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: introComplete || !!reduceMotion ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          aria-label="Scroll down"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </motion.section>
    </>
  );
}
