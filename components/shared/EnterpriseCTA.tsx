"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import type { Locale } from "@/data/i18n/types";

interface EnterpriseCTAProps {
  title?: string;
  subtitle?: string;
}

const DOWNLOAD_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    getItOn: string;
    googlePlay: string;
    demo: string;
    scanPrompt: string;
  }
> = {
  en: {
    eyebrow: "SmartGali Mobile App",
    title: "Download the SmartGali app now!",
    subtitle:
      "Shop nearby, book verified home services, chat with neighbours & manage your society in one app.",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    demo: "Request a Demo",
    scanPrompt: "Scan the QR code to explore SmartGali",
  },
  hi: {
    eyebrow: "SmartGali मोबाइल ऐप",
    title: "अभी SmartGali ऐप डाउनलोड करें!",
    subtitle:
      "पास की दुकानों से खरीदारी, सत्यापित होम सर्विस, पड़ोसी चैट और सोसाइटी प्रबंधन—सब एक ही ऐप में।",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    demo: "डेमो अनुरोध करें",
    scanPrompt: "SmartGali देखने के लिए QR कोड स्कैन करें",
  },
  hinglish: {
    eyebrow: "SmartGali Mobile App",
    title: "Abhi SmartGali app download karein!",
    subtitle:
      "Paas ki shops se shopping, verified home services, neighbour chat aur society management ek hi app mein.",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    demo: "Request a Demo",
    scanPrompt: "SmartGali explore karne ke liye QR code scan karein",
  },
};

export function EnterpriseCTA({ title, subtitle }: EnterpriseCTAProps) {
  const { locale } = useLanguage();
  const copy = DOWNLOAD_COPY[locale];

  return (
    <section
      id="download"
      className="relative overflow-hidden py-10 lg:py-14 bg-[#FDFCFA]"
    >
      <SectionBackdrop variant="organic" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/15 px-6 pt-9 pb-9 sm:px-10 lg:px-14 lg:py-11 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)]"
          style={{
            background:
              "radial-gradient(62% 95% at 4% 8%, rgba(245, 138, 42, 0.94) 0%, rgba(234, 124, 36, 0.5) 35%, transparent 72%), radial-gradient(50% 80% at 88% 35%, rgba(22, 163, 74, 0.42) 0%, rgba(10, 46, 36, 0.65) 55%, transparent 82%), radial-gradient(58% 78% at 46% 62%, rgba(148, 163, 184, 0.25) 0%, transparent 70%), linear-gradient(118deg, #d96b16 0%, #6b4c33 22%, #20383e 52%, #0a2923 80%, #051314 100%)",
          }}
        >
          {/* Glossy Specular Sheen & Rim Reflection */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_2px_rgba(0,0,0,0.4)]"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 30%, transparent 55%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & Download Badges */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-4xl lg:text-[42px] leading-[1.12]">
                {title || copy.title}
              </h2>
              <p className="max-w-lg text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
                {subtitle || copy.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={SITE_CONFIG.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${copy.getItOn} ${copy.googlePlay}`}
                  className="inline-flex items-center gap-3 rounded-full bg-slate-950/90 border border-white/20 px-6 py-3 text-white shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-black hover:border-white/35"
                >
                  <svg
                    className="h-7 w-7 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#00D2FF"
                      d="M3.6 2.1c-.4.4-.6 1-.6 1.7v16.4c0 .7.2 1.3.6 1.7l.1.1 9.2-9.2v-.2L3.7 2l-.1.1z"
                    />
                    <path
                      fill="#00F076"
                      d="M16 15.8l-3.1-3.1v-.2L16 9.4l.1.1 3.6 2.1c1 .6 1 1.6 0 2.2l-3.6 2.1-.1-.1z"
                    />
                    <path
                      fill="#FF3A44"
                      d="M16.1 15.9L12.9 12.7 3.6 22c.3.4.9.4 1.6 0l10.9-6.1z"
                    />
                    <path
                      fill="#FFC900"
                      d="M16.1 9.3L5.2 3.2c-.7-.4-1.3-.3-1.6 0l9.3 9.3 3.2-3.2z"
                    />
                  </svg>
                  <div className="flex flex-col text-left leading-none">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-slate-300">
                      {copy.getItOn}
                    </span>
                    <span className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                      {copy.googlePlay}
                    </span>
                  </div>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-gradient-to-r from-[#ff9638] via-[#ea7c24] to-[#d96b16] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(234,124,36,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>{copy.demo}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Phone QR Mockup Peeking From Bottom */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end lg:-mb-11">
              <div className="relative w-full max-w-[290px]">
                {/* Ambient backlight halo behind phone */}
                <div
                  className="pointer-events-none absolute -inset-4 rounded-t-[3.5rem] bg-gradient-to-tr from-[var(--brand-orange)]/25 via-white/10 to-[var(--brand-green)]/30 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative rounded-t-[2.75rem] border-[7px] border-b-0 border-[#0F172A] ring-1 ring-white/25 bg-white px-6 pt-8 pb-10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  {/* Notch */}
                  <div
                    className="mx-auto mb-6 h-5 w-24 rounded-full bg-[#0F172A]"
                    aria-hidden="true"
                  />

                  <p className="mx-auto max-w-[190px] text-center text-sm font-semibold leading-snug text-[var(--subheading-color)]">
                    {copy.scanPrompt}
                  </p>

                  {/* Real Official SmartGali Play Store QR Code */}
                  <div className="mt-5 mx-auto w-[176px] rounded-2xl border border-emerald-200/80 bg-white p-3 shadow-sm">
                    <Image
                      src="/images/smartgali-playstore-qr.png"
                      alt="Scan QR code to download SmartGali from Google Play"
                      width={160}
                      height={160}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
