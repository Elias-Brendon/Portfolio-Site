import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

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

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-base/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg font-bold text-ink">
          Elias <span className="text-accent">Brendon</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {homeLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-ink-muted transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
          <Link
            to="/projects"
            className={`text-sm font-medium transition-colors hover:text-accent ${
              location.pathname === "/projects" ? "text-accent" : "text-ink-muted"
            }`}
          >
            All Projects
          </Link>
        </div>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-t border-white/5 bg-base px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {homeLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/projects"
                className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                onClick={() => setOpen(false)}
              >
                All Projects
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
