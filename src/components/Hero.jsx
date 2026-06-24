import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";

function randomPointsInSphere(count, radius) {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = radius * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

function ParticleField() {
  const points = useMemo(() => randomPointsInSphere(1200, 5), []);
  return (
    <Points positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color="#38e0e0" size={0.012} sizeAttenuation depthWrite={false} opacity={0.6} />
    </Points>
  );
}

function RotatingShapes({ spin }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (spin && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x += delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial color="#38e0e0" wireframe emissive="#38e0e0" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[2.4, -1, -1]} rotation={[0.6, 0.4, 0]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#ff8a4c" wireframe emissive="#ff8a4c" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-2.2, 1.2, -2]} rotation={[0.2, 0.8, 0]}>
        <torusGeometry args={[0.5, 0.12, 16, 64]} />
        <meshStandardMaterial color="#22c5d6" wireframe />
      </mesh>
    </group>
  );
}

function HeroScene() {
  const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#38e0e0" />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#ff8a4c" />
      <RotatingShapes spin={!reducedMotion} />
      <ParticleField />
    </Canvas>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <HeroScene />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-navy-950/70 to-navy-950" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400"
        >
          Robotics & Mechatronics Engineer
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl font-extrabold text-ink-50 sm:text-6xl"
        >
          Elias Brendon Kufakunesu
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base text-ink-200 sm:text-lg"
        >
          I design and build embedded, robotic, automation, and intelligent systems that combine hardware,
          firmware, CAD, AI vision, and real-time user interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-navy-950 shadow-glow transition-transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="/resume/Elias-Brendon-Kufakunesu-Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-ink-50 transition-colors hover:border-cyan-400 hover:text-cyan-400"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-ink-50 transition-colors hover:border-cyan-400 hover:text-cyan-400"
          >
            <Mail className="h-4 w-4" /> Contact Me
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll down"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
