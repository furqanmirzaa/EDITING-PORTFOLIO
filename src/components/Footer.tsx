"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const reduceMotion = useReducedMotion();
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    const updateVisibility = () => setShowTop(window.scrollY > 64);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <footer className="border-t border-border relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="inline-flex items-center gap-3 mb-4 group">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-accent rounded-lg rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
                <span className="absolute inset-0 flex items-center justify-center text-background font-black text-sm">
                  F
                </span>
              </div>
              <span className="text-lg font-bold tracking-tight">
                FURQAN<span className="text-accent">CUTS</span>
              </span>
            </a>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Professional video editor crafting cinematic stories for brands,
              filmmakers, and creators worldwide. Every frame tells a story.
            </p>
          </div>

          {/* Nav */}
          <div className="md:justify-self-end">
            <h4 className="text-xs font-mono text-accent tracking-[0.2em] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Work", href: "#work" },
                { name: "Services", href: "#services" },
                { name: "About", href: "#about" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-foreground text-sm transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-accent transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:justify-self-center">
            <h4 className="text-xs font-mono text-accent tracking-[0.2em] uppercase mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "YouTube", href: "https://www.youtube.com/@furqanmirzaa" },
                { name: "Instagram", href: "https://www.instagram.com/furqanmirzaa_/" },
                { name: "LinkedIn", href: "https://www.linkedin.com/in/muhammadfurqan-js/" },
                { name: "Twitter / X", href: "https://x.com/furqanmirzaa" },
              ].map(
                ({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-foreground text-sm transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-accent transition-all duration-300" />
                      {name}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs font-mono">
            © {currentYear} FurqanCuts — All rights reserved
          </p>
        </div>
      </div>
      {showTop && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })}
          className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] sm:right-8 sm:bottom-8 z-40 grid size-12 place-items-center rounded-full bg-accent text-background shadow-[0_4px_24px_rgba(185,205,60,0.22)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <motion.span
            animate={reduceMotion ? { y: 0 } : { y: [0, -3, 0] }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.6 }}
          >
            <ArrowUp aria-hidden="true" className="size-6" />
          </motion.span>
        </motion.button>
      )}
    </footer>
  );
}
