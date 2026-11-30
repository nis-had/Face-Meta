import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Commitment",
  description:
    "How Face-Meta processes skin scans in browser memory without storing images or personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex items-center gap-2 text-label uppercase text-forest-700">
        <ShieldCheck size={16} strokeWidth={1.5} />
        <span>Plain-Language Privacy Policy</span>
      </div>

      <h1 className="mt-3 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Built so we never hold your face.
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-ink-600">
        Face-Meta is designed around data minimization. You do not create an
        account, enter your name, or upload photos to a cloud database.
      </p>

      <div className="mt-10 space-y-8 border-t border-hairline pt-8">
        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            1. What happens during a scan
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            When you enable your camera or upload an image, Face-Meta loads a
            facial landmark model directly into your browser. Pixel brightness,
            surface sheen, and colour variation are measured on an offscreen
            HTML5 canvas in temporary RAM. As soon as your scores are computed,
            the pixel buffer is released.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            2. Three explicit consent choices
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            Before any camera stream opens, you choose whether to keep a
            temporary preview on your own screen during the session, share
            anonymous quality metrics, or receive product notes. All three
            switches start turned off, and “Continue without saving images” is
            always available with one tap.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            3. Optional server vision mode
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            By default, server-side image analysis is switched off. If an
            operator enables the optional vision API environment variable, the
            consent screen discloses this clearly before capture, and images
            are processed transiently over encrypted HTTPS without disk logging.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            4. Wellness boundary
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            Face-Meta provides general cosmetic skincare insights and is not a
            medical device. It does not generate health records or medical
            diagnoses.
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-hairline pt-8">
        <Link
          href="/scan"
          className="inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Proceed to private scan
        </Link>
      </div>
    </div>
  );
}