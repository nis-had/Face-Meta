"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function ScoreRing({ score }: { score: number }) {
  const prefersReduced = useReducedMotion();
  const [displayScore, setDisplayScore] = useState(prefersReduced ? score : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayScore(score);
      return;
    }
    let frame = 0;
    const totalFrames = 28;
    const interval = setInterval(() => {
      frame++;
      const next = Math.round((frame / totalFrames) * score);
      setDisplayScore(next);
      if (frame >= totalFrames) clearInterval(interval);
    }, 22);
    return () => clearInterval(interval);
  }, [score, prefersReduced]);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg
        className="h-28 w-28 -rotate-90"
        viewBox="0 0 100 100"
        aria-label={`Overall skin wellness estimate ${score} out of 100`}
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#E4E9DA"
          strokeWidth="3.5"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#234B3A"
          strokeWidth="3.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-editorial text-3xl text-charcoal-900">
          {displayScore}
        </span>
        <span className="text-[10px] uppercase tracking-[0.08em] text-ink-600">
          Estimate
        </span>
      </div>
    </div>
  );
}