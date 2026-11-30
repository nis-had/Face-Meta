import React from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/content";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Face-Meta skin estimates, privacy, camera lighting, and ingredient routines.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-label uppercase text-ink-600">Help & Transparency</p>
      <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Frequently asked questions.
      </h1>

      <div className="mt-10 divide-y divide-hairline border-y border-hairline">
        {FAQ_ITEMS.map((item) => (
          <article key={item.question} className="py-6">
            <h2 className="font-editorial text-xl text-charcoal-900">
              {item.question}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-600">
              {item.answer}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/scan"
          className="inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Start your skin scan
        </Link>
      </div>
    </div>
  );
}