import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PlaceholderImage from "./PlaceholderImage";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group h-full"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-800/60 shadow-glow/0 backdrop-blur transition-shadow hover:shadow-glow"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextSibling.style.display = "flex";
              }}
            />
          ) : null}
          <PlaceholderImage
            label={project.title}
            className="h-full w-full"
            style={{ display: project.coverImage ? "none" : "flex" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-400">{project.hook}</p>
          <h3 className="font-display text-lg font-bold text-ink-50">{project.title}</h3>
          <p className="flex-1 text-sm text-ink-400">{project.shortDescription}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-ink-50 transition-colors group-hover:text-cyan-400">
            View Project <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
