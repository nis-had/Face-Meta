"use client";

import React from "react";
import { ConsentGate } from "@/components/scan/ConsentGate";
import { ScannerViewport } from "@/components/scan/ScannerViewport";
import { useScanStore } from "@/store/useScanStore";

export default function ScanPage() {
  const consent = useScanStore((s) => s.consent);

  return (
    <div className="mx-auto max-w-editorial px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {!consent.acknowledged ? (
        <ConsentGate onComplete={() => {}} />
      ) : (
        <ScannerViewport />
      )}
    </div>
  );
}