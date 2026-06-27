import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-base py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <p className="font-display text-lg font-bold text-ink">Elias Brendon</p>
        <p className="text-sm text-ink-muted">Robotics & Mechatronics Engineer</p>
        <div className="flex items-center gap-4">
          <a
            href="mailto:eliaskufakunesu3@gmail.com"
            className="rounded-full border border-line p-2 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/elias-brendon-kufakunesu-a549611a9"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line p-2 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/elias-Brendon"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line p-2 text-ink-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
        <p className="text-xs text-ink-muted">© {new Date().getFullYear()} Elias Brendon Kufakunesu. All rights reserved.</p>
      </div>
    </footer>
  );
}
