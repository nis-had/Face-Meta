"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function HeroPhoneMockup() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, prefersReduced ? 0 : -22]);

  return (
    <motion.div
      style={{ y: yParallax }}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: EDITORIAL_EASE_OUT }}
      className="mx-auto w-full max-w-[330px] rounded-[28px] border border-charcoal-900/20 bg-ivory-100 p-3 shadow-elevation-2"
      aria-label="Preview of Face-Meta skin insight results screen"
    >
      <div className="overflow-hidden rounded-[20px] border border-hairline bg-white p-4">
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <span className="text-label uppercase text-ink-600">
            Skin Insight
          </span>
          <span className="rounded-chip bg-sage-100 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
            Combination
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#E4E9DA"
                strokeWidth="3"
              />
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#234B3A"
                strokeWidth="3"
                strokeDasharray="169.6"
                strokeDashoffset="32"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-editorial text-xl text-charcoal-900">81</span>
          </div>
          <div>
            <p className="text-sm font-medium text-charcoal-900">
              Balanced with T-zone shine
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              Visual estimate · 84% confidence
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2 border-t border-hairline pt-3">
          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              T-zone Oiliness
            </span>
            <span className="rounded-chip bg-amber-500 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
              Moderate
            </span>
          </div>

          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              Cheek Dryness
            </span>
            <span className="rounded-chip bg-sage-100 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
              Mild
            </span>
          </div>

          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              Surface Redness
            </span>
            <span className="rounded-chip border border-hairline bg-white px-2 py-0.5 text-[11px] text-ink-600">
              Calm
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-control border border-hairline bg-sage-100/50 p-3">
          <p className="text-label uppercase text-ink-600">Morning Focus</p>
          <p className="mt-1 text-xs font-medium text-charcoal-900">
            Salicylic Gel Cleanser + SPF 30+
          </p>
          <p className="mt-0.5 text-[11px] text-ink-600">
            Because we noticed moderate shine on your T-zone.
          </p>
        </div>
      </div>
    </motion.div>
  );
}