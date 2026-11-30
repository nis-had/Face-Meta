"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  HelpCircle,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { RoutinePlan, RoutineStep } from "@/types/skin";
import { useScanStore } from "@/store/useScanStore";
import { WhyThisSheet } from "./WhyThisSheet";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function RoutineSection({ plan }: { plan: RoutinePlan }) {
  const [period, setPeriod] = useState<"morning" | "evening">("morning");
  const [activeSheetStep, setActiveSheetStep] = useState<RoutineStep | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const feedback = useScanStore((s) => s.feedback);
  const setStepFeedback = useScanStore((s) => s.setStepFeedback);
  const showToast = useScanStore((s) => s.showToast);

  const steps = period === "morning" ? plan.morning : plan.evening;

  const handleVote = (stepId: string, vote: "up" | "down") => {
    const current = feedback[stepId];
    const next = current === vote ? null : vote;
    setStepFeedback(stepId, next);
    if (next) {
      showToast("Feedback noted for this session.");
    }
  };

  return (
    <section className="mt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-label uppercase text-ink-600">
            Personalised Regimen
          </p>
          <h2 className="mt-1 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
            Your daily ingredient routine.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Routine time of day"
          className="relative inline-flex rounded-control border border-hairline bg-white p-1"
        >
          {(["morning", "evening"] as const).map((tab) => {
            const selected = period === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setPeriod(tab)}
                className={`relative z-10 min-h-[44px] rounded-control px-5 py-2 text-sm font-medium capitalize transition-colors duration-150 ${
                  selected ? "text-ivory-100" : "text-charcoal-900"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="routine-segment-indicator"
                    transition={{
                      duration: prefersReduced ? 0 : 0.22,
                      ease: EDITORIAL_EASE_OUT,
                    }}
                    className="absolute inset-0 -z-10 rounded-control bg-forest-700"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {plan.conflictWarnings.length > 0 && (
        <div className="mt-6 rounded-card border border-hairline bg-amber-500/20 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle
              size={18}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-charcoal-900"
            />
            <div className="space-y-1 text-sm text-charcoal-900">
              {plan.conflictWarnings.map((warn, i) => (
                <p key={i}>{warn}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {steps.map((step) => {
          const currentVote = feedback[step.id] || null;
          return (
            <article
              key={step.id}
              className="rounded-card border border-hairline bg-white p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-editorial text-lg text-forest-700">
                      0{step.order}
                    </span>
                    <span className="text-label uppercase text-ink-600">
                      {step.slot}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-medium text-charcoal-900">
                    {step.category}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-charcoal-900">
                    {step.reason}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {step.keyIngredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-chip bg-sage-100 px-2.5 py-1 text-xs font-medium text-charcoal-900"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSheetStep(step)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-forest-700 px-3.5 py-2 text-sm font-medium text-forest-700 transition-colors hover:bg-sage-100/50"
                  >
                    <HelpCircle size={15} strokeWidth={1.5} />
                    <span>Why this?</span>
                  </button>

                  <button
                    type="button"
                    aria-label={`Helpful recommendation: ${step.category}`}
                    aria-pressed={currentVote === "up"}
                    onClick={() => handleVote(step.id, "up")}
                    className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border transition-colors ${
                      currentVote === "up"
                        ? "border-forest-700 bg-forest-700 text-ivory-100"
                        : "border-hairline bg-white text-ink-600 hover:border-forest-700"
                    }`}
                  >
                    <ThumbsUp size={15} strokeWidth={1.5} />
                  </button>

                  <button
                    type="button"
                    aria-label={`Not helpful recommendation: ${step.category}`}
                    aria-pressed={currentVote === "down"}
                    onClick={() => handleVote(step.id, "down")}
                    className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border transition-colors ${
                      currentVote === "down"
                        ? "border-charcoal-900 bg-charcoal-900 text-ivory-100"
                        : "border-hairline bg-white text-ink-600 hover:border-forest-700"
                    }`}
                  >
                    <ThumbsDown size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 rounded-card border border-hairline bg-ivory-100/70 p-6">
        <p className="text-label uppercase text-ink-600">Daily Habits</p>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plan.lifestyleTips.map((tip) => (
            <div key={tip.title}>
              <h3 className="text-base font-medium text-charcoal-900">
                {tip.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <WhyThisSheet
        step={activeSheetStep}
        open={Boolean(activeSheetStep)}
        onOpenChange={(open) => {
          if (!open) setActiveSheetStep(null);
        }}
      />
    </section>
  );
}