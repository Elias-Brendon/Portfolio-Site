import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Hobbies from "../components/Hobbies";
import Resume from "../components/Resume";
import Contact from "../components/Contact";
import SectionTitle from "../components/SectionTitle";
import ProjectGrid from "../components/ProjectGrid";
import { getFeaturedProjects } from "../data/projects";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <Hero />
      <About />

      <section id="projects" className="bg-navy-950 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle
            eyebrow="Featured Work"
            title="Selected Projects"
            description="A selection of embedded, robotics, automation, and AI vision projects I've built and shipped."
          />
          <div className="mt-12">
            <ProjectGrid projects={featured} />
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-ink-50 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Skills />
      <Hobbies />
      <Resume />
      <Contact />
    </motion.div>
  );
}
