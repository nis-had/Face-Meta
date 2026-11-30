"use client";

import React, { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useScanStore } from "@/store/useScanStore";

export function ConsentGate({ onComplete }: { onComplete: () => void }) {
  const setConsent = useScanStore((s) => s.setConsent);
  const [storeImages, setStoreImages] = useState(false);
  const [improveModels, setImproveModels] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const serverVisionEnabled =
    process.env.NEXT_PUBLIC_ENABLE_SERVER_VISION === "true";

  const handleProceedWithPreferences = () => {
    setConsent({
      storeImages,
      improveModels,
      marketing,
      acknowledged: true,
    });
    onComplete();
  };

  const handleContinueWithoutSaving = () => {
    setConsent({
      storeImages: false,
      improveModels: false,
      marketing: false,
      acknowledged: true,
    });
    onComplete();
  };

  return (
    <div className="mx-auto max-w-2xl rounded-card border border-hairline bg-white p-6 sm:p-10">
      <div className="flex items-center gap-2 text-label uppercase text-forest-700">
        <ShieldCheck size={16} strokeWidth={1.5} />
        <span>Before We Scan</span>
      </div>

      <h1 className="mt-3 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Your privacy comes first.
      </h1>

      <p className="mt-4 text-base leading-relaxed text-ink-600">
        Images are processed directly in your browser’s temporary memory and
        are <strong>never saved</strong>. Face-Meta has no user accounts or
        image database.
      </p>

      {serverVisionEnabled && (
        <div className="mt-4 rounded-control border border-hairline bg-sage-100/60 p-4 text-sm text-charcoal-900">
          <strong>Optional Vision API Mode Active:</strong> When server
          analysis is enabled, a downscaled frame is sent securely over HTTPS
          for immediate scoring and discarded right after the response.
        </div>
      )}

      <div className="mt-8 divide-y divide-hairline border-y border-hairline">
        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-store"
              className="text-base font-medium text-charcoal-900"
            >
              Store images locally in this session
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Keep a temporary preview alongside your results until you close
              the tab (off by default).
            </p>
          </div>
          <Switch.Root
            id="toggle-store"
            checked={storeImages}
            onCheckedChange={setStoreImages}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-improve"
              className="text-base font-medium text-charcoal-900"
            >
              Help improve skin estimators (anonymous metrics)
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Share non-image quality scores (brightness & blur averages only)
              if telemetry is enabled.
            </p>
          </div>
          <Switch.Root
            id="toggle-improve"
            checked={improveModels}
            onCheckedChange={setImproveModels}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-marketing"
              className="text-base font-medium text-charcoal-900"
            >
              Product & seasonal skincare updates
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Show occasional educational notes about upcoming Face-Meta tools.
            </p>
          </div>
          <Switch.Root
            id="toggle-marketing"
            checked={marketing}
            onCheckedChange={setMarketing}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleContinueWithoutSaving}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-control border border-forest-700 bg-white px-5 py-3 text-base font-medium text-forest-700 transition-colors duration-150 hover:bg-sage-100/50"
        >
          Continue without saving images
        </button>

        <button
          type="button"
          onClick={handleProceedWithPreferences}
          className="group flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control bg-forest-700 px-5 py-3 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800"
        >
          <span>Confirm & open scanner</span>
          <ArrowRight
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
}