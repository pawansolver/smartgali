"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SmartGaliIsoStack } from "@/components/home/SmartGaliIsoStack";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/data/i18n/types";

const HERO_COPY: Record<
  Locale,
  {
    line1Lead: string;
    line1Accent: string;
    line2: string;
    subtitle: string;
    getDemo: string;
    googlePlay: string;
  }
> = {
  en: {
    line1Lead: "Har Gali",
    line1Accent: "Smart,",
    line2: "Har Pados Connected.",
    subtitle: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
    getDemo: "Get a Demo",
    googlePlay: "Google Play",
  },
  hi: {
    line1Lead: "हर गली",
    line1Accent: "स्मार्ट,",
    line2: "हर पड़ोस से जुड़ाव।",
    subtitle: "अपने मोहल्ले और सोसाइटी की हर ज़रूरत — एक ही ऐप पर।",
    getDemo: "डेमो बुक करें",
    googlePlay: "Google Play",
  },
  hinglish: {
    line1Lead: "Har Gali",
    line1Accent: "Smart,",
    line2: "Har Pados Connected.",
    subtitle: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
    getDemo: "Get a Demo",
    googlePlay: "Google Play",
  },
};

export function HeroSection() {
  const { locale } = useLanguage();
  const h = UI_STRINGS[locale].home;
  const copy = HERO_COPY[locale];

  return (
    <section
      className="relative overflow-hidden border-b border-stone-200/90 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
      style={{
        background:
          "linear-gradient(135deg, #F5F2EB 0%, #FAF9F6 52%, #F1F6F3 100%)",
      }}
    >
      {/* Crisp Vercel-style Architectural Isometric Grid + Soft Radial Depth */}
      <div
        className="isometric-floor-grid pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 58% at 72% 48%, rgba(234, 124, 36, 0.08) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Clean Bold 2-Line Typography + Get Demo & Google Play Pills */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[56px] lg:leading-[1.07]">
              <span className="block">
                {copy.line1Lead}{" "}
                <span className="text-[var(--brand-orange)]">
                  {copy.line1Accent}
                </span>
              </span>
              <span className="block text-[#0F172A]">{copy.line2}</span>
            </h1>

            <p className="max-w-lg text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
              {h.heroSubtitle || copy.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#EA7C24] to-[#D96B16] px-5 py-3 text-sm font-bold tracking-tight text-white shadow-[0_12px_26px_-8px_rgba(234,124,36,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap"
              >
                {copy.getDemo}
              </Link>

              <a
                href={SITE_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get SmartGali on ${copy.googlePlay}`}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#16A34A]/55 bg-white/85 px-4.5 py-2.5 text-sm font-bold tracking-tight text-[#0F172A] shadow-2xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[var(--brand-orange)] hover:bg-white whitespace-nowrap"
              >
                <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
                <span>{copy.googlePlay}</span>
              </a>

              <a
                href={buildWhatsAppUrl("general", locale)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with SmartGali on WhatsApp (+91 9523922090)"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300/80 bg-white/90 px-5 py-3 text-sm font-bold tracking-tight text-[#0F172A] shadow-2xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-emerald-50/70"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Side: Interactive 3D Isometric Exploding Stack (Hover -> Expands 5 SmartGali Steps) */}
          <div className="lg:col-span-7">
            <SmartGaliIsoStack />
          </div>
        </div>
      </div>
    </section>
  );
}
