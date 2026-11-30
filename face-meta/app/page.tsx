"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Shield, Sparkles, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroPhoneMockup } from "@/components/landing/HeroPhoneMockup";
import {
  EDITORIAL_EASE_OUT,
  HairlineDraw,
  SectionReveal,
} from "@/components/motion/MotionPrimitives";
import { FAQ_ITEMS, FEATURE_ITEMS } from "@/data/content";
import * as Accordion from "@radix-ui/react-accordion";

export default function LandingPage() {
  const prefersReduced = useReducedMotion();

  return (
    <div>
      <section className="border-b border-hairline bg-sage-400 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-editorial grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE_OUT }}
              className="text-label uppercase text-charcoal-900"
            >
              In-Browser Skin Companion · Zero Storage
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06, ease: EDITORIAL_EASE_OUT }}
              className="mt-4 font-editorial text-display-mobile text-charcoal-900 sm:text-display-desktop"
            >
              Understand what your skin is asking for today.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12, ease: EDITORIAL_EASE_OUT }}
              className="mt-5 max-w-[58ch] text-base leading-relaxed text-charcoal-900 sm:text-lg"
            >
              One calm scan estimates surface shine, dryness, and redness right
              on your device—then builds a morning and evening routine with
              plain-language ingredient reasons.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.18, ease: EDITORIAL_EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/scan"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800"
              >
                <span>Start your skin scan</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/privacy"
                className="inline-flex min-h-[48px] items-center rounded-control border border-forest-700 px-5 py-3 text-base font-medium text-charcoal-900 transition-colors duration-150 hover:bg-forest-700/10"
              >
                How privacy works
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroPhoneMockup />
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto max-w-editorial px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <SectionReveal>
          <p className="text-label uppercase text-ink-600">How It Works</p>
          <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
            Three quiet steps, under ten seconds.
          </h2>
        </SectionReveal>

        <div className="mt-12">
          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              01
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Scan in natural light
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Use your live camera with real-time framing hints or upload a
              clear photo. Quality checks catch dim lighting, blur, or multiple
              faces before analysis starts.
            </p>
          </div>

          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              02
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Understand visible zones
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Landmark mapping reads your forehead, cheeks, nose, and chin
              separately—highlighting oiliness, dryness, redness, uneven tone,
              and breakouts with clear confidence levels.
            </p>
          </div>

          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              03
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Follow an ingredient routine
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Receive a structured morning and evening routine built around
              product categories and active ingredients—filtered for your
              sensitivities and explained in plain language.
            </p>
          </div>
          <HairlineDraw />
        </div>
      </section>

      <section className="border-t border-hairline bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-label uppercase text-ink-600">Capabilities</p>
            <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
              Built for clarity today, thoughtfully expanding.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURE_ITEMS.map((item, idx) => (
              <SectionReveal key={item.title} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between rounded-card border border-hairline bg-ivory-100/40 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label uppercase text-ink-600">
                        {item.status === "available" ? "Available" : "Roadmap"}
                      </span>
                      {item.status === "coming_soon" && (
                        <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-[11px] font-medium text-charcoal-900">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-charcoal-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-700 py-16 text-ivory-100 sm:py-24">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-label uppercase text-sage-100">
              <Shield size={14} strokeWidth={1.5} />
              <span>Privacy by Architecture</span>
            </div>
            <h2 className="mt-4 font-editorial text-h1-mobile text-ivory-100 sm:text-h1-desktop">
              Your face never leaves your device.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ivory-100/90 sm:text-lg">
              Most skin apps upload your selfies to remote cloud buckets.
              Face-Meta runs landmark detection and skin estimation directly in
              your browser’s temporary memory. No accounts, no databases, and no
              hidden retention.
            </p>
            <div className="mt-8">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-control border border-ivory-100 px-5 py-2.5 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-ivory-100/10"
              >
                Read our plain-language privacy page
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-card border border-ivory-100/20 bg-forest-800 p-6">
              <ul className="space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>In-memory pixel math:</strong> Images are analyzed
                    on an offscreen canvas and wiped automatically.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>Unchecked by default:</strong> Optional consent
                    toggles are never pre-selected.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>Instant wipe:</strong> Closing the tab or retaking
                    a photo clears all session results.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Medical disclaimer"
        className="border-y border-hairline bg-sage-100 py-5"
      >
        <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-label uppercase text-charcoal-900">
            Wellness Guidance Only
          </p>
          <p className="text-sm text-charcoal-900">
            Face-Meta offers general skincare guidance and is not a medical
            diagnosis. Consult a dermatologist for persistent skin concerns.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-editorial px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-label uppercase text-ink-600">Questions</p>
            <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
              Common questions, answered plainly.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion.Root
              type="single"
              collapsible
              className="divide-y divide-hairline border-y border-hairline"
            >
              {FAQ_ITEMS.map((faq, idx) => (
                <Accordion.Item key={idx} value={`faq-${idx}`}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-charcoal-900 transition-colors hover:text-forest-700 sm:text-lg">
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        className="shrink-0 text-ink-600 transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden pb-5 text-base leading-relaxed text-ink-600">
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </section>
    </div>
  );
}