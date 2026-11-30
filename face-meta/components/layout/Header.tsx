"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Camera, FileText, Home, ShieldCheck } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-hairline bg-ivory-100/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-editorial text-xl tracking-tight text-charcoal-900"
          >
            Face-Meta
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            <Link
              href="/#how-it-works"
              className="text-label uppercase text-ink-600 transition-colors duration-150 hover:text-charcoal-900"
            >
              How it works
            </Link>
            <Link
              href="/privacy"
              className={`text-label uppercase transition-colors duration-150 ${
                pathname === "/privacy"
                  ? "text-forest-700 font-semibold"
                  : "text-ink-600 hover:text-charcoal-900"
              }`}
            >
              Privacy
            </Link>
            <Link
              href="/faq"
              className={`text-label uppercase transition-colors duration-150 ${
                pathname === "/faq"
                  ? "text-forest-700 font-semibold"
                  : "text-ink-600 hover:text-charcoal-900"
              }`}
            >
              FAQ
            </Link>
          </nav>

          <div className="hidden md:block">
            <Link
              href="/scan"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-control bg-forest-700 px-5 py-2.5 text-sm font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800 active:bg-forest-800"
            >
              <span>Start skin scan</span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline bg-ivory-100 px-2 pb-safe md:hidden"
      >
        <div className="mx-auto flex h-16 max-w-md items-center justify-around">
          <Link
            href="/"
            className={`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] ${
              pathname === "/" ? "text-forest-700 font-semibold" : "text-ink-600"
            }`}
          >
            <Home size={18} strokeWidth={1.5} />
            <span>Home</span>
          </Link>

          <Link
            href="/scan"
            aria-label="Start skin scan"
            className="-mt-6 flex min-h-[56px] min-w-[56px] flex-col items-center justify-center rounded-full border-2 border-ivory-100 bg-forest-700 px-4 text-ivory-100 shadow-elevation-1 transition-colors duration-150 hover:bg-forest-800"
          >
            <Camera size={20} strokeWidth={1.5} />
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.08em]">
              Scan
            </span>
          </Link>

          <Link
            href="/privacy"
            className={`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] ${
              pathname === "/privacy"
                ? "text-forest-700 font-semibold"
                : "text-ink-600"
            }`}
          >
            <ShieldCheck size={18} strokeWidth={1.5} />
            <span>Privacy</span>
          </Link>

          <Link
            href="/faq"
            className={`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] ${
              pathname === "/faq"
                ? "text-forest-700 font-semibold"
                : "text-ink-600"
            }`}
          >
            <FileText size={18} strokeWidth={1.5} />
            <span>FAQ</span>
          </Link>
        </div>
      </nav>
    </>
  );
}