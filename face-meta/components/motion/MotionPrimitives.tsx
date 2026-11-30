"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EDITORIAL_EASE_IN: [number, number, number, number] = [0.64, 0, 0.78, 0];

export function SectionReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: EDITORIAL_EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineDraw({
  className = "",
  delay = 0.05,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 1 }}
      whileInView={prefersReduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: EDITORIAL_EASE_OUT,
      }}
      style={{ transformOrigin: "left center" }}
      className={`h-[1px] w-full bg-hairline ${className}`}
    />
  );
}