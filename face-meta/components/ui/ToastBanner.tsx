"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScanStore } from "@/store/useScanStore";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function ToastBanner() {
  const toastMessage = useScanStore((s) => s.toastMessage);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed left-1/2 top-4 z-50 -translate-x-1/2 px-4"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE_OUT }}
            className="pointer-events-auto rounded-control bg-charcoal-900 px-4 py-3 text-sm text-ivory-100 shadow-elevation-2"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}