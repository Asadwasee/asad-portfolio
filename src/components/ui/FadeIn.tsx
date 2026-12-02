"use client";

import { motion } from "motion/react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  /** Vertical travel in px. Kept small so reveals feel subtle. */
  y?: number;
  className?: string;
}

/**
 * Scroll-reveal wrapper: opacity + a small translate only (no layout shift).
 * Reduced-motion is handled globally by <MotionProvider>.
 */
export function FadeIn({ children, delay = 0, y = 18, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
