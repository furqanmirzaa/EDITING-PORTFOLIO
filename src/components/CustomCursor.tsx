"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const mounted = useRef(false);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 250 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 250 });

  useEffect(() => {
    mounted.current = true;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor], input, textarea, select"
      );
      if (interactive) {
        setIsHovering(true);
        const text = interactive.getAttribute("data-cursor");
        setCursorText(text || "");
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor], input, textarea, select"
      );
      if (interactive) {
        setIsHovering(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY]);

  // Hide on touch devices
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window);
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="contents [body:has(.project-card:hover):not(:has(.project-card_a:hover))_&]:invisible">
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: isHovering ? (cursorText ? 100 : 56) : 32,
          height: isHovering ? (cursorText ? 100 : 56) : 32,
          scale: isClicking ? 0.85 : 1,
          borderColor: isHovering
            ? "rgba(180, 196, 65, 0.6)"
            : "rgba(240, 240, 236, 0.3)",
          backgroundColor: isHovering
            ? "rgba(180, 196, 65, 0.08)"
            : "transparent",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <div
          className="rounded-full border-[1.5px] w-full h-full flex items-center justify-center"
          style={{ borderColor: "inherit" }}
        >
          {cursorText && (
            <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
              {cursorText}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
