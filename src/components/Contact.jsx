import { Mail, Linkedin, Github } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionTitle from "./SectionTitle";

const contactLinks = [
  {
    label: "Email",
    value: "eliaskufakunesu3@gmail.com",
    href: "mailto:eliaskufakunesu3@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "elias-brendon-kufakunesu",
    href: "https://www.linkedin.com/in/elias-brendon-kufakunesu-a549611a9",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "elias-Brendon",
    href: "https://github.com/elias-Brendon",
    icon: Github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-navy-900 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="Get In Touch" title="Let's build something together" />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {contactLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <ScrollReveal key={link.label} delay={index * 0.1}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-navy-800/60 p-6 text-center backdrop-blur transition-colors hover:border-cyan-400"
                >
                  <Icon className="h-6 w-6 text-cyan-400" />
                  <span className="text-sm font-semibold text-ink-50">{link.label}</span>
                  <span className="break-all text-xs text-ink-400">{link.value}</span>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
