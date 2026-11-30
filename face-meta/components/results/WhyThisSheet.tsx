"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { RoutineStep } from "@/types/skin";

export function WhyThisSheet({
  step,
  open,
  onOpenChange,
}: {
  step: RoutineStep | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!step) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal-900/40 transition-opacity duration-200" />
        <Dialog.Content
          aria-describedby="why-sheet-desc"
          className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-h-[85vh] max-w-xl overflow-y-auto rounded-t-sheet border-t border-hairline bg-white p-6 shadow-elevation-2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:rounded-card sm:border"
        >
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
            <div>
              <p className="text-label uppercase text-forest-700">
                Why This Step · {step.slot}
              </p>
              <Dialog.Title className="mt-1 font-editorial text-2xl text-charcoal-900">
                {step.category}
              </Dialog.Title>
            </div>
            <Dialog.Close
              aria-label="Close explanation"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border border-hairline text-charcoal-900 hover:border-forest-700"
            >
              <X size={18} strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div id="why-sheet-desc" className="mt-5 space-y-5 text-base">
            <div>
              <p className="text-label uppercase text-ink-600">
                Matched to your scan
              </p>
              <p className="mt-1.5 leading-relaxed text-charcoal-900">
                {step.reason}
              </p>
            </div>

            <div className="rounded-control border border-hairline bg-ivory-100/70 p-4">
              <p className="text-label uppercase text-ink-600">
                How the key ingredients work
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-900">
                {step.scienceSummary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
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

            <div>
              <p className="text-label uppercase text-ink-600">How to apply</p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-900">
                {step.howToUse}
              </p>
            </div>

            {step.cautions.length > 0 && (
              <div>
                <p className="text-label uppercase text-terracotta-600">
                  Good to know
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-600">
                  {step.cautions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}