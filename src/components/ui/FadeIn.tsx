"use client";

import { motion, useReducedMotion } from "motion/react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  /** Vertical travel in px. Kept small so reveals feel subtle. */
  y?: number;
  className?: string;
}

/**
 * Scroll-reveal wrapper. Animates opacity + a small translate only (no layout
 * shift) and renders statically when the user prefers reduced motion.
 */
export function FadeIn({ children, delay = 0, y = 14, className }: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
