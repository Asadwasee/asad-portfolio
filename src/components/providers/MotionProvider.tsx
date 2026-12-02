"use client";

import { MotionConfig } from "motion/react";

/**
 * Honors the visitor's OS "reduce motion" setting for every Motion component
 * (transform animations are disabled). Using the config instead of branching
 * on useReducedMotion() keeps server and client markup identical.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
