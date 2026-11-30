"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import MagneticButton from "./MagneticButton";
import MarqueeText from "./MarqueeText";
import ShowreelPlayer from "./ShowreelPlayer";

const roles = [
  "Video Editor",
  "Colorist",
  "Motion Designer",
  "Visual Storyteller",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.92]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 100]);

  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];

    if (!isDeleting && displayText === role) {
      const pauseTimeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pauseTimeout);
    }

    if (isDeleting && displayText === "") {
      const nextWordTimeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }, 300);
      return () => clearTimeout(nextWordTimeout);
    }

    const tickTimeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(role.slice(0, displayText.length + 1));
        } else {
          setDisplayText(role.slice(0, Math.max(0, displayText.length - 1)));
        }
      },
      isDeleting ? 40 : 75
    );

    return () => clearTimeout(tickTimeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/[0.02] rounded-full blur-[100px]" />

      {/* Decorative lines */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent hidden lg:block" />
      <div className="absolute right-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent hidden lg:block" />

      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 sm:pt-28 lg:pt-32 flex-1 flex flex-col"
      >
        {/* ── Top Row: Badge + Heading + Showreel ─────────────── */}
        <div className="flex-1 flex flex-col lg:flex-row lg:items-center lg:gap-10 xl:gap-14">
          {/* Left column — text content (z-10 so long single-line role tucks behind showreel) */}
          <div className="relative z-10 flex-1 flex flex-col justify-center min-w-0 mb-8 lg:mb-0">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-6 sm:mb-8"
            >
              <div className="inline-flex items-center gap-3 glass-accent rounded-full px-4 py-2 sm:px-5 sm:py-2.5">
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-accent" />
                </span>
                <span className="text-xs sm:text-sm text-accent font-medium tracking-wide">
                  Available for projects
                </span>
              </div>
            </motion.div>

            {/* Main heading */}
            <div className="mb-5 sm:mb-6">
              <motion.h1
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 0.4,
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[1.85rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter leading-[0.95]"
              >
                <span className="block">Creative</span>
                <span className="block w-max whitespace-nowrap gradient-text leading-[1.05] pb-1 sm:pb-2">
                  {"\u200B"}
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="inline-block w-[2px] sm:w-[3px] h-[0.82em] bg-accent ml-1 align-middle"
                  />
                </span>
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-muted text-sm sm:text-base md:text-lg max-w-md leading-relaxed mb-5 sm:mb-6"
            >
              I transform raw footage into compelling visual narratives —
              blending precise editing, cinematic color, and dynamic motion to
              create content that resonates.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <MagneticButton
                href="#work"
                strength={0.25}
                data-cursor="View"
                className="group flex items-center gap-2 sm:gap-3 bg-accent text-background px-5 py-3 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-semibold transition-all hover:shadow-[0_0_30px_rgba(180,196,65,0.3)] hover:scale-105"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-y-1 transition-transform" />
              </MagneticButton>
              <MagneticButton
                href="#contact"
                strength={0.25}
                className="flex items-center gap-2 sm:gap-3 border border-border hover:border-accent/40 px-5 py-3 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-medium transition-all hover:bg-accent/5"
              >
                Contact
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right column — showreel (shifted right & elevated above text for 3D overlap) */}
          <div className="relative z-20 w-full lg:w-[49%] xl:w-[50%] shrink-0 lg:translate-x-3 xl:translate-x-6">
            <ShowreelPlayer />
          </div>
        </div>

        {/* ── Stats row (below the split) ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-10 border-t border-border pt-6 sm:pt-8 mt-6 sm:mt-8 mb-16 sm:mb-20"
        >
          {[
            { label: "Projects Delivered", value: "150+" },
            { label: "Years of Craft", value: "8+" },
            { label: "Global Clients", value: "80+" },
            { label: "Awards Won", value: "12" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-muted mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Marquee at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-0 left-0 right-0 border-t border-border bg-background/50 py-3 sm:py-4"
      >
        <MarqueeText
          text="PREMIERE PRO ✦ DAVINCI RESOLVE ✦ AFTER EFFECTS ✦ CINEMA 4D ✦ FINAL CUT PRO ✦ PRO TOOLS ✦ NUKE ✦ MOCHA PRO"
          className="text-xs sm:text-sm font-medium text-muted/40 tracking-[0.2em]"
        />
      </motion.div>
    </section>
  );
}
