"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  strength?: number;
  "data-cursor"?: string;
}

export default function MagneticButton({
  children,
  className = "",
  wrapperClassName = "inline-block",
  href,
  type,
  onClick,
  strength = 0.3,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 200 });
  const springY = useSpring(y, { damping: 15, stiffness: 200 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={wrapperClassName}
    >
      {href ? (
        <a href={href} onClick={onClick} className={className} {...rest}>
          {children}
        </a>
      ) : type ? (
        <button type={type} onClick={onClick} className={className} {...rest}>
          {children}
        </button>
      ) : (
        <div onClick={onClick} className={className} {...rest}>
          {children}
        </div>
      )}
    </motion.div>
  );
}
