"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border-2 border-ink px-3 py-2 transition-all duration-300 md:grid md:grid-cols-[1fr_auto_1fr]",
          scrolled ? "bg-paper-2/80 backdrop-blur-md" : "bg-paper-2/40 backdrop-blur"
        )}
      >
        <span aria-hidden className="hidden md:block" />

        <ul className="hidden items-center gap-1 md:flex md:justify-self-center">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-ink-soft transition-colors hover:bg-ink hover:text-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:justify-self-end">
          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent-ink transition-colors hover:bg-ink hover:text-paper md:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-4 right-4 top-20 rounded-3xl border-2 border-ink bg-paper-2/95 p-3 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <li key={l.href} className="hair-b last:border-0">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 px-2 py-3.5 font-mono text-sm uppercase tracking-widest hover:text-accent"
                  >
                    <span className="text-accent">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
