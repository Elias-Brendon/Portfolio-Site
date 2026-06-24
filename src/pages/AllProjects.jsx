import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import ProjectGrid from "../components/ProjectGrid";
import { getAllProjects } from "../data/projects";

export default function AllProjects() {
  const projects = getAllProjects();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-navy-950 py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Full Portfolio"
          title="All Projects"
          description="Every project I've built, from final-year embedded hardware to robotics, automation, AI vision, and CAD design work."
        />
        <div className="mt-12">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    </motion.div>
  );
}
