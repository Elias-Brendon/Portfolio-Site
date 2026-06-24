import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const homeLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Hobbies", href: "/#hobbies" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg font-bold text-ink-50">
          Elias <span className="text-cyan-400">Brendon</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {homeLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-ink-200 transition-colors hover:text-cyan-400">
              {link.label}
            </a>
          ))}
          <Link
            to="/projects"
            className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
              location.pathname === "/projects" ? "text-cyan-400" : "text-ink-200"
            }`}
          >
            All Projects
          </Link>
        </div>

        <button
          className="text-ink-50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/5 bg-navy-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {homeLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-medium text-ink-200 hover:text-cyan-400">
                {link.label}
              </a>
            ))}
            <Link to="/projects" className="text-sm font-medium text-ink-200 hover:text-cyan-400">
              All Projects
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
