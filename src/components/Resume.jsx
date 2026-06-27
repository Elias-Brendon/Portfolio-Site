import { Download } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function Resume() {
  return (
    <section id="resume" className="bg-base py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Resume</h2>
          <p className="mt-4 text-ink-muted">
            Download my full resume for a detailed look at my experience, education, and technical skills.
          </p>
          <a
            href="/resume/Elias-Brendon-Kufakunesu-Resume.pdf"
            download
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-deep px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
