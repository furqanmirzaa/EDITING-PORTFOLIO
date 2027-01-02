"use client";

import { useProjectPlayer } from "./useProjectPlayer";
import { showreelProject } from "./showreelProject";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Play } from "lucide-react";

// ── Showreel configuration ──────────────────────────────────────
// Replace with your actual showreel video URL
const SHOWREEL_VIDEO_URL = "/videos/showreel.mp4";
const SHOWREEL_POSTER = "/images/showreel-poster.jpg";

export default function ShowreelPlayer() {
  const { preview: previewVideoRef, openPlayer, player } = useProjectPlayer(showreelProject);

  // ── Magnetic play button ──────────────────────────────────────
  const btnRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { damping: 15, stiffness: 200 });
  const springY = useSpring(my, { damping: 15, stiffness: 200 });

  const handleBtnMove = useCallback(
    (e: React.MouseEvent) => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
      my.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
    },
    [mx, my]
  );

  const handleBtnLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  // ── 3D Perspective tilt for floating foreground depth ─────────
  const cardRef = useRef<HTMLDivElement>(null);
  const cardX = useMotionValue(0.5);
  const cardY = useMotionValue(0.5);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Resting 3D angle on desktop (-5deg Y, +1.5deg X) so it floats over the text
  const tiltRotateX = useSpring(useTransform(cardY, [0, 1], [4.5, -1.5]), {
    damping: 24,
    stiffness: 180,
  });
  const tiltRotateY = useSpring(useTransform(cardX, [0, 1], [-8, -2]), {
    damping: 24,
    stiffness: 180,
  });
  const glareX = useTransform(cardX, [0, 1], [0, 100]);
  const glareY = useTransform(cardY, [0, 1], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(180,196,65,0.12) 0%, transparent 55%)`
  );

  const handleCardMove = useCallback(
    (e: React.MouseEvent) => {
      if (!cardRef.current || !isDesktop) return;
      const rect = cardRef.current.getBoundingClientRect();
      cardX.set((e.clientX - rect.left) / rect.width);
      cardY.set((e.clientY - rect.top) / rect.height);
    },
    [cardX, cardY, isDesktop]
  );

  const handleCardLeave = useCallback(() => {
    cardX.set(0.5);
    cardY.set(0.5);
  }, [cardX, cardY]);

  // ── Autoplay on mount ─────────────────────────────────────────
  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;
    // Browsers require muted for autoplay — already set
    video.play().catch(() => {});
  }, [previewVideoRef]);

  return (
    <>
      {/* ── Showreel Preview (always visible, autoplay) ────────── */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleCardMove}
        onMouseLeave={handleCardLeave}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={
          isDesktop
            ? {
                rotateX: tiltRotateX,
                rotateY: tiltRotateY,
                transformPerspective: 1100,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative w-full group"
      >
        {/* Soft cast shadow behind left edge to separate showreel from underlying text */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute -inset-2 -left-8 rounded-3xl bg-black/75 blur-2xl pointer-events-none -z-10"
        />

        {/* Video Container */}
        <div
          className="showreel-container relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition-all duration-700 hover:border-accent/40"
          onClick={openPlayer}
          role="button"
          tabIndex={0}
          aria-label="Play showreel"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openPlayer();
            }
          }}
        >
          {/* 16:9 aspect ratio — fits naturally in the viewport */}
          <div className="relative w-full aspect-video bg-[#0a0a0a]">
            {/* Fallback gradient if no video yet (placed behind <video>) */}
            <div className="absolute inset-0 showreel-fallback-gradient" />

            {/* Autoplay video preview (muted, loops continuously) */}
            <video
              ref={previewVideoRef}
              src={SHOWREEL_VIDEO_URL}
              poster={SHOWREEL_POSTER}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Subtle 3D specular glare */}
            <motion.div
              className="hidden lg:block absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: glareBackground }}
            />

            {/* Left-edge 3D rim light */}
            <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-white/25 via-accent/30 to-transparent pointer-events-none" />

            {/* Film grain overlay */}
            <div className="absolute inset-0 showreel-grain pointer-events-none" />

            {/* Hover glow border */}
            <div className="absolute inset-0 rounded-2xl transition-all duration-700 opacity-0 group-hover:opacity-100 pointer-events-none ring-1 ring-inset ring-accent/20 shadow-[inset_0_0_60px_rgba(180,196,65,0.04)]" />

            {/* Scanlines on hover */}
            <div className="absolute inset-0 showreel-scanlines opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Center play button — appears on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <motion.div
                ref={btnRef}
                onMouseMove={handleBtnMove}
                onMouseLeave={handleBtnLeave}
                style={{ x: springX, y: springY }}
              >
                <motion.button
                  className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-accent/90 text-background backdrop-blur-sm transition-all duration-500 group-hover:bg-accent group-hover:shadow-[0_0_60px_rgba(180,196,65,0.4)]"
                  whileTap={{ scale: 0.95 }}
                  aria-label="Play showreel"
                >
                  <Play
                    className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 ml-0.5"
                    fill="currentColor"
                  />
                  {/* Pulse ring */}
                  <span className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-20" />
                </motion.button>
              </motion.div>
            </div>

            {/* Bottom info bar */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden sm:flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-accent/60" />
                  <span className="w-2 h-2 rounded-full bg-accent/30" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-white/80 tracking-wide">
                  FurqanCuts — Director&apos;s Reel
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-white/50 font-mono">
                <span>4K</span>
                <span className="w-px h-3 bg-white/20" />
                <span className="hidden sm:inline">2:35</span>
                <span className="hidden sm:inline w-px h-3 bg-white/20" />
                <span className="text-accent/80">▶ PLAY</span>
              </div>
            </div>

            {/* Top-right REC indicator — always visible */}
            <div className="absolute top-2 right-2 sm:top-4 sm:right-4 flex items-center gap-1.5 sm:gap-2">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[8px] sm:text-[10px] font-mono text-white/60 tracking-widest">
                REC
              </span>
            </div>

            {/* Top-left timecode — always visible */}
            <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
              <span className="text-[8px] sm:text-[10px] font-mono text-white/40 tracking-widest">
                00:00:00:00
              </span>
            </div>
          </div>
        </div>

        {/* Label beneath the video */}
        <div className="flex items-center gap-3 mt-3 sm:mt-4">
          <div className="w-6 sm:w-8 h-px bg-accent/60" />
          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-accent/70">
            Showreel 2027
          </span>
        </div>
      </motion.div>

      {player}
    </>
  );
}
