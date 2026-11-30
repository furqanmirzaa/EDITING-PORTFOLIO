"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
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
              {["YouTube", "Vimeo", "Instagram", "LinkedIn", "Twitter / X"].map(
                (name) => (
                  <li key={name}>
                    <a
                      href="#"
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
          <MagneticButton
            strength={0.3}
            className="flex items-center gap-2 text-muted hover:text-accent text-xs font-mono transition-colors group"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            <span>BACK TO TOP</span>
            <div className="w-8 h-8 rounded-full border border-border group-hover:border-accent/40 flex items-center justify-center group-hover:bg-accent/10 transition-all">
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
