"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { ConcernFinding, FaceRegion } from "@/types/skin";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

const REGION_COORDS: Record<
  FaceRegion,
  { cx: number; cy: number; rx: number; ry: number; label: string }
> = {
  forehead: { cx: 120, cy: 66, rx: 46, ry: 20, label: "Forehead" },
  left_cheek: { cx: 74, cy: 146, rx: 24, ry: 26, label: "Left Cheek" },
  right_cheek: { cx: 166, cy: 146, rx: 24, ry: 26, label: "Right Cheek" },
  nose: { cx: 120, cy: 138, rx: 14, ry: 28, label: "Nose" },
  chin: { cx: 120, cy: 204, rx: 28, ry: 16, label: "Chin" },
};

export function FaceMapOverlay({
  concerns,
  selectedConcernId,
  previewImageUrl,
}: {
  concerns: ConcernFinding[];
  selectedConcernId: string | null;
  previewImageUrl: string | null;
}) {
  const [showTints, setShowTints] = useState(true);

  const activeConcerns = selectedConcernId
    ? concerns.filter((c) => c.id === selectedConcernId && c.severity !== "none")
    : concerns.filter((c) => c.severity !== "none");

  const highlightedRegions = new Set<FaceRegion>();
  activeConcerns.forEach((c) => c.regions.forEach((r) => highlightedRegions.add(r)));

  return (
    <div className="rounded-card border border-hairline bg-white p-5">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <p className="text-label uppercase text-ink-600">Zone Map</p>
          <p className="mt-0.5 text-sm font-medium text-charcoal-900">
            Observed surface regions
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTints((v) => !v)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-hairline px-3 py-1.5 text-xs font-medium text-charcoal-900 transition-colors hover:border-forest-700"
        >
          {showTints ? (
            <>
              <EyeOff size={14} strokeWidth={1.5} />
              <span>Hide tints</span>
            </>
          ) : (
            <>
              <Eye size={14} strokeWidth={1.5} />
              <span>Show tints</span>
            </>
          )}
        </button>
      </div>

      <div className="relative mx-auto mt-4 flex h-64 w-60 items-center justify-center overflow-hidden rounded-card bg-ivory-100">
        {previewImageUrl && (
          <img
            src={previewImageUrl}
            alt="Temporary local scan preview"
            className="h-full w-full object-cover opacity-85"
          />
        )}

        <svg
          viewBox="0 0 240 250"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label="Diagram of facial regions highlighting observed skin zones"
        >
          <path
            d="M120 22 C68 22, 46 66, 48 124 C50 182, 82 226, 120 228 C158 226, 190 182, 192 124 C194 66, 172 22, 120 22 Z"
            fill={previewImageUrl ? "none" : "#FFFFFF"}
            stroke="#234B3A"
            strokeWidth="1.5"
          />
          <path
            d="M72 96 Q92 90 106 96 M134 96 Q148 90 168 96"
            fill="none"
            stroke="#DDD7CC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {(Object.keys(REGION_COORDS) as FaceRegion[]).map((regionKey) => {
            const coords = REGION_COORDS[regionKey];
            const isActive = highlightedRegions.has(regionKey);

            return (
              <motion.ellipse
                key={regionKey}
                cx={coords.cx}
                cy={coords.cy}
                rx={coords.rx}
                ry={coords.ry}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: showTints && isActive ? 0.55 : 0.12,
                }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE_OUT }}
                fill={isActive ? "#C9973F" : "#E4E9DA"}
                stroke={isActive ? "#234B3A" : "#DDD7CC"}
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </div>

      <p className="mt-3 text-center text-xs text-ink-600">
        {highlightedRegions.size > 0
          ? `Highlighted: ${Array.from(highlightedRegions)
              .map((r) => REGION_COORDS[r].label)
              .join(", ")}`
          : "All zones appear balanced."}
      </p>
    </div>
  );
}