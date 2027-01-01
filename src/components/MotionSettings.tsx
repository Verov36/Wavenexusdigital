"use client";
import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Drops movement (slides, scaling) for visitors whose device is set to reduce motion. */
export default function MotionSettings({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
