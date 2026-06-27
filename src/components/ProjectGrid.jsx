import ScrollReveal from "./ScrollReveal";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <ScrollReveal key={project.slug} delay={index * 0.12}>
          <ProjectCard project={project} />
        </ScrollReveal>
      ))}
    </div>
  );
}
