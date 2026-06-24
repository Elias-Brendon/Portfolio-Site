import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Github, PlayCircle } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import PlaceholderImage from "../components/PlaceholderImage";
import { getProjectBySlug } from "../data/projects";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-navy-950 px-6 text-center">
      <h1 className="font-display text-2xl font-bold text-ink-50">Project not found</h1>
      <p className="text-ink-400">The project you're looking for doesn't exist.</p>
      <Link to="/projects" className="text-cyan-400 hover:underline">
        Back to all projects
      </Link>
    </div>
  );
}

function InfoBlock({ title, children }) {
  return (
    <ScrollReveal>
      <h2 className="font-display mb-3 text-xl font-bold text-ink-50">{title}</h2>
      <div className="text-ink-200">{children}</div>
    </ScrollReveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFound />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      {/* Hero */}
      <div className="relative">
        <div className="aspect-[16/7] w-full overflow-hidden bg-navy-800">
          {project.coverImage ? (
            <img src={project.coverImage} alt={project.title} className="h-full w-full object-cover" />
          ) : (
            <PlaceholderImage label={project.title} className="h-full w-full" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-5xl px-6 pb-10">
            <Link to="/projects" className="mb-4 inline-flex items-center gap-2 text-sm text-ink-200 hover:text-cyan-400">
              <ArrowLeft className="h-4 w-4" /> All Projects
            </Link>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-400">{project.hook}</p>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-ink-50 sm:text-4xl">{project.title}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <ScrollReveal>
          <p className="text-lg text-ink-200">{project.shortDescription}</p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <InfoBlock title="Problem">
              <p>{project.problem}</p>
            </InfoBlock>
            <InfoBlock title="Solution">
              <p>{project.solution}</p>
            </InfoBlock>
            <InfoBlock title="My Role">
              <p>{project.myRole}</p>
            </InfoBlock>
            <InfoBlock title="Key Features">
              <ul className="list-inside list-disc space-y-1">
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </InfoBlock>
            <InfoBlock title="Challenges">
              <p>{project.challenges}</p>
            </InfoBlock>
            <InfoBlock title="Result">
              <p>{project.result}</p>
            </InfoBlock>
          </div>

          <div className="space-y-8">
            <ScrollReveal>
              <div className="rounded-2xl border border-white/10 bg-navy-800/60 p-6">
                <h3 className="font-display mb-3 text-sm font-bold uppercase tracking-wide text-ink-50">
                  Tools & Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-navy-700/50 px-3 py-1 text-xs text-ink-200">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="rounded-2xl border border-white/10 bg-navy-800/60 p-6">
                <h3 className="font-display mb-3 text-sm font-bold uppercase tracking-wide text-ink-50">
                  Skills Demonstrated
                </h3>
                <ul className="space-y-1.5 text-sm text-ink-200">
                  {project.skillsDemonstrated.map((skill) => (
                    <li key={skill}>· {skill}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="flex flex-col gap-3">
                {project.demoVideo ? (
                  <a
                    href={project.demoVideo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-105"
                  >
                    <PlayCircle className="h-4 w-4" /> Watch Demo
                  </a>
                ) : null}
                {project.reportLink ? (
                  <a
                    href={project.reportLink}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-ink-50 transition-colors hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <Download className="h-4 w-4" /> {project.reportLinkLabel || "Download Report"}
                  </a>
                ) : null}
                {project.githubLink ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-ink-50 transition-colors hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <Github className="h-4 w-4" /> View Code
                  </a>
                ) : null}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Gallery */}
        {project.gallery?.length ? (
          <div className="mt-20">
            <h2 className="font-display mb-6 text-xl font-bold text-ink-50">Gallery</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((item, index) => (
                <ScrollReveal key={item.src} delay={index * 0.05}>
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-navy-800/60">
                    {item.type === "video" ? (
                      <video className="aspect-[4/3] w-full object-cover" src={item.src} controls />
                    ) : (
                      <img src={item.src} alt={item.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
