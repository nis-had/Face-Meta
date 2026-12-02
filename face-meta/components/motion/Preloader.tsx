"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE_OUT } from "./MotionPrimitives";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const seen = sessionStorage.getItem("fm_preloader_seen");
    if (seen) return;

    setVisible(true);

    const fadeTimer = setTimeout(() => setFading(true), 850);
    // Mark as seen only on completion: Strict Mode runs this effect twice in dev.
    const removeTimer = setTimeout(() => {
      sessionStorage.setItem("fm_preloader_seen", "1");
      setVisible(false);
    }, 1200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory-100 transition-opacity duration-300 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <motion.span
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE_OUT }}
          className="font-editorial text-2xl tracking-tight text-charcoal-900"
        >
          Face-Meta
        </motion.span>
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { scaleX: 0 }}
          animate={prefersReduced ? { opacity: 1 } : { scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EDITORIAL_EASE_OUT }}
          style={{ transformOrigin: "left center" }}
          className="mt-2 h-[1px] w-32 bg-forest-700"
        />
      </div>
    </div>
  );
}