import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/motion/Preloader";
import { ToastBanner } from "@/components/ui/ToastBanner";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://face-meta.vercel.app"
  ),
  title: {
    default: "Face-Meta — Calm, Ingredient-Led Skin Analysis",
    template: "%s | Face-Meta",
  },
  description:
    "Scan your face privately in your browser to receive visible skin insights and a personalised morning and evening routine explained in plain language.",
  openGraph: {
    title: "Face-Meta — Calm, Ingredient-Led Skin Analysis",
    description:
      "Private, in-browser skin insights and personalised ingredient routines. Nothing stored.",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-ivory-100 text-charcoal-900">
        <Preloader />
        <ToastBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}