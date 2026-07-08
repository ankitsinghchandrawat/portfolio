import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { nav, profile } from "../../data/content";
import { useTheme } from "../../hooks/useTheme";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "var(--bg)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="wrap container-px flex items-center justify-between h-16">
        <a href="#top" className="font-display font-semibold text-ink tracking-tight">
          Ankit<span className="text-accent">.</span>dev
        </a>

        <div className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            aria-label="Toggle color theme"
            onClick={toggle}
            className="w-9 h-9 rounded-full border border-base flex items-center justify-center text-muted hover:text-accent transition-colors"
            style={{ borderColor: "var(--border)" }}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost text-sm py-2 px-4">
            GitHub
          </a>
          <a href="#contact" className="btn-primary text-sm py-2 px-4">
            Hire me <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t"
            style={{ borderColor: "var(--border)", background: "var(--bg)" }}
          >
            <div className="container-px py-6 flex flex-col gap-5">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-ink font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={toggle}
                  className="w-9 h-9 rounded-full border flex items-center justify-center text-muted"
                  style={{ borderColor: "var(--border)" }}
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary text-sm py-2 px-4">
                  Hire me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
