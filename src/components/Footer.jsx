import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <p className="font-display text-lg font-bold text-ink-50">Elias Brendon</p>
        <p className="text-sm text-ink-400">Robotics & Mechatronics Engineer</p>
        <div className="flex items-center gap-4">
          <a
            href="mailto:eliaskufakunesu3@gmail.com"
            className="rounded-full border border-white/10 p-2 text-ink-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/elias-brendon-kufakunesu-a549611a9"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-ink-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/elias-Brendon"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-ink-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
        <p className="text-xs text-ink-400">© {new Date().getFullYear()} Elias Brendon Kufakunesu. All rights reserved.</p>
      </div>
    </footer>
  );
}
