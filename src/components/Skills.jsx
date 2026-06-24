import * as Icons from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";
import skillCategories from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="bg-navy-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Skills & Technologies"
          title="Tools I build with"
          description="A cross-section of embedded, robotics, AI vision, and CAD tools used across the projects below."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.id} delay={index * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-navy-800/60 p-6 backdrop-blur">
                <h3 className="font-display mb-4 text-lg font-bold text-ink-50">{category.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const Icon = Icons[skill.icon];
                    return (
                      <span
                        key={skill.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-navy-700/50 px-3 py-1.5 text-sm text-ink-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
                      >
                        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
