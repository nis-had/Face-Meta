import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-ivory-100 pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-editorial text-xl text-charcoal-900">
              Face-Meta
            </span>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-ink-600">
              Calm, ingredient-led skin analysis processed transiently in your
              browser. Built for clarity, never stored.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-label uppercase text-ink-600">Explore</p>
            <ul className="mt-3 space-y-2 text-base">
              <li>
                <Link
                  href="/scan"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Start a skin scan
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Privacy commitment
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Questions & answers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-label uppercase text-ink-600">Wellness Notice</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Face-Meta offers general skincare guidance and is not a medical
              diagnosis. Always consult a qualified dermatologist for medical
              concerns.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-600 sm:flex-row">
          <span>© {new Date().getFullYear()} Face-Meta Skincare Companion</span>
          <span>Zero-Storage Client Architecture · WCAG 2.1 AA</span>
        </div>
      </div>
    </footer>
  );
}