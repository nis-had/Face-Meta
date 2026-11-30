"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, RefreshCw, SlidersHorizontal } from "lucide-react";
import { useScanStore } from "@/store/useScanStore";
import { generateRoutinePlan } from "@/data/rules";
import { ScoreRing } from "@/components/results/ScoreRing";
import { FaceMapOverlay } from "@/components/results/FaceMapOverlay";
import { RoutineSection } from "@/components/results/RoutineSection";
import { Sensitivity, Severity } from "@/types/skin";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

const CONCERN_LABELS: Record<string, string> = {
  oiliness: "Surface Oiliness",
  dryness: "Dryness & Texture",
  redness: "Visible Redness",
  uneven_tone: "Uneven Tone",
  acne: "Breakouts & Congestion",
};

const SENSITIVITY_OPTIONS: { id: Sensitivity; label: string }[] = [
  { id: "fragrance", label: "Fragrance" },
  { id: "retinoids", label: "Retinoids" },
  { id: "salicylic_acid", label: "Salicylic Acid" },
  { id: "niacinamide", label: "Niacinamide" },
];

function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === "none") {
    return (
      <span className="rounded-chip border border-hairline bg-white px-2.5 py-0.5 text-xs text-ink-600">
        Minimal
      </span>
    );
  }
  if (severity === "mild") {
    return (
      <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-xs font-medium text-charcoal-900">
        Mild
      </span>
    );
  }
  if (severity === "moderate") {
    return (
      <span className="rounded-chip bg-amber-500 px-2.5 py-0.5 text-xs font-medium text-charcoal-900">
        Moderate
      </span>
    );
  }
  return (
    <span className="rounded-chip bg-terracotta-600 px-2.5 py-0.5 text-xs font-medium text-ivory-100">
      High
    </span>
  );
}

export default function ResultsPage() {
  const prefersReduced = useReducedMotion();
  const analysis = useScanStore((s) => s.analysis);
  const previewImageUrl = useScanStore((s) => s.previewImageUrl);
  const preferences = useScanStore((s) => s.preferences);
  const setPreferences = useScanStore((s) => s.setPreferences);
  const clearSessionData = useScanStore((s) => s.clearSessionData);

  const [selectedConcernId, setSelectedConcernId] = useState<string | null>(
    null
  );

  const routinePlan = useMemo(() => {
    if (!analysis) return null;
    return generateRoutinePlan(analysis, preferences);
  }, [analysis, preferences]);

  if (!analysis || !routinePlan) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-label uppercase text-ink-600">No Active Scan</p>
        <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900">
          Your results live only in memory.
        </h1>
        <p className="mt-3 text-base text-ink-600">
          Because Face-Meta never stores scans, refreshing or arriving directly
          starts fresh. Run a quick scan to generate your insight.
        </p>
        <Link
          href="/scan"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Start a skin scan
        </Link>
      </div>
    );
  }

  const toggleSensitivity = (item: Sensitivity) => {
    const exists = preferences.sensitivities.includes(item);
    const next = exists
      ? preferences.sensitivities.filter((s) => s !== item)
      : [...preferences.sensitivities, item];
    setPreferences({ ...preferences, sensitivities: next });
  };

  return (
    <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-3 rounded-card border border-hairline bg-sage-100/70 px-5 py-3.5 sm:flex-row sm:items-center">
        <p className="text-sm text-charcoal-900">
          <strong>Estimate only:</strong> Face-Meta offers general skincare
          guidance and is not a medical diagnosis.
        </p>
        <Link
          href="/scan"
          onClick={() => clearSessionData()}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-forest-700 underline-offset-4 hover:underline"
        >
          <RefreshCw size={14} strokeWidth={1.5} />
          <span>New scan</span>
        </Link>
      </div>

      {analysis.uncertain && (
        <div className="mb-6 flex items-start justify-between gap-4 rounded-card border border-hairline bg-amber-500/25 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={18}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-charcoal-900"
            />
            <p className="text-sm text-charcoal-900">
              <strong>Result uncertain:</strong> Lighting or angle made parts of
              this photo harder to read. A retake near a bright window may give a
              clearer estimate.
            </p>
          </div>
          <Link
            href="/scan"
            className="shrink-0 rounded-control border border-forest-700 bg-white px-3 py-1.5 text-xs font-medium text-forest-700"
          >
            Retake
          </Link>
        </div>
      )}

      {analysis.widespreadPatternFlag && (
        <div className="mb-6 rounded-card border border-hairline bg-white p-4 text-sm text-charcoal-900">
          We noticed pronounced patterns across multiple zones. If your skin
          feels uncomfortable or persistent, a licensed dermatologist can offer
          personalized clinical care.
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="flex flex-col gap-6 rounded-card border border-hairline bg-white p-6 sm:flex-row sm:items-center">
            <ScoreRing score={analysis.overallScore} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-label uppercase text-ink-600">
                  Visual Skin Profile
                </span>
                <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-xs font-medium capitalize text-charcoal-900">
                  {analysis.skinType} type
                </span>
              </div>
              <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900">
                Your complexion snapshot
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                Tap any insight below to highlight its observed region on the
                zone map.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {analysis.concerns.map((concern, idx) => {
              const isSelected = selectedConcernId === concern.id;
              return (
                <motion.button
                  key={concern.id}
                  type="button"
                  onClick={() =>
                    setSelectedConcernId(isSelected ? null : concern.id)
                  }
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: 0.25 + idx * 0.06,
                    ease: EDITORIAL_EASE_OUT,
                  }}
                  className={`flex w-full flex-col justify-between gap-3 rounded-card border p-4 text-left transition-colors sm:flex-row sm:items-center ${
                    isSelected
                      ? "border-forest-700 bg-sage-100/40"
                      : "border-hairline bg-white hover:border-forest-700/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base font-medium text-charcoal-900">
                        {CONCERN_LABELS[concern.id] || concern.id}
                      </span>
                      <SeverityBadge severity={concern.severity} />
                    </div>
                    <p className="mt-1 text-sm text-ink-600">{concern.note}</p>
                  </div>

                  <div className="shrink-0 text-left sm:text-right">
                    <span className="text-xs text-ink-600">
                      Confidence {Math.round(concern.confidence * 100)}%
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="rounded-card border border-hairline bg-white p-5">
            <div className="flex items-center gap-2 text-label uppercase text-ink-600">
              <SlidersHorizontal size={14} strokeWidth={1.5} />
              <span>Filter Out Sensitivities</span>
            </div>
            <p className="mt-1 text-sm text-ink-600">
              Toggle any ingredient you avoid to update your routine immediately:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SENSITIVITY_OPTIONS.map((opt) => {
                const active = preferences.sensitivities.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSensitivity(opt.id)}
                    className={`min-h-[44px] rounded-control border px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "border-forest-700 bg-forest-700 text-ivory-100"
                        : "border-hairline bg-ivory-100/60 text-charcoal-900 hover:border-forest-700"
                    }`}
                  >
                    {active ? `Avoiding ${opt.label}` : opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <FaceMapOverlay
            concerns={analysis.concerns}
            selectedConcernId={selectedConcernId}
            previewImageUrl={previewImageUrl}
          />
        </div>
      </div>

      <RoutineSection plan={routinePlan} />
    </div>
  );
}