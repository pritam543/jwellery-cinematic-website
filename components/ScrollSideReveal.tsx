"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ScrollSideRevealProps {
  children: ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}

export default function ScrollSideReveal({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: ScrollSideRevealProps) {
  const initialX = direction === "left" ? -90 : direction === "right" ? 90 : 0;
  const initialY = direction === "up" ? 45 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.025,
        transition: { duration: 0.28, ease: "easeOut" },
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
