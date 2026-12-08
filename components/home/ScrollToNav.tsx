"use client";

import {
  Award,
  Building2,
  Compass,
  HelpCircle,
  Layers,
  Smartphone,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";

interface QuickAnchor {
  id: string;
  targetId: string;
  icon: typeof Compass;
  label: Record<Locale, string>;
}

const ANCHORS: QuickAnchor[] = [
  {
    id: "modules",
    targetId: "modules",
    icon: Compass,
    label: { en: "Modules", hi: "मॉड्यूल्स", hinglish: "Modules" },
  },
  {
    id: "roles",
    targetId: "ecosystem-roles",
    icon: Building2,
    label: { en: "Ecosystem", hi: "इकोसिस्टम", hinglish: "Ecosystem" },
  },
  {
    id: "screens",
    targetId: "screens",
    icon: Smartphone,
    label: { en: "App Screens", hi: "ऐप स्क्रीन", hinglish: "App Screens" },
  },
  {
    id: "solutions",
    targetId: "solutions",
    icon: Layers,
    label: { en: "The Solution", hi: "समाधान", hinglish: "The Solution" },
  },
  {
    id: "advantage",
    targetId: "advantage",
    icon: Award,
    label: { en: "Why SmartGali", hi: "क्यों SmartGali", hinglish: "Why SmartGali" },
  },
  {
    id: "team",
    targetId: "team",
    icon: Users,
    label: { en: "Leadership", hi: "टीम", hinglish: "Leadership" },
  },
  {
    id: "faq",
    targetId: "faq",
    icon: HelpCircle,
    label: { en: "FAQ", hi: "सवाल-जवाब", hinglish: "FAQ" },
  },
];

const LABEL_TITLE: Record<Locale, string> = {
  en: "Scroll To",
  hi: "सीधे जाएँ",
  hinglish: "Scroll To",
};

function smoothScrollToTarget(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.scrollIntoView();
    return;
  }

  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - 88
  );
  const distance = targetY - startY;
  const duration = Math.min(850, Math.max(420, Math.abs(distance) * 0.22));
  const startTime = performance.now();
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    window.scrollTo({
      top: startY + distance * easeOutCubic(t),
      behavior: "instant" as ScrollBehavior,
    });
    if (t < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

/**
 * Compact "Scroll To" floating pill dock inspired by the Startup India layout,
 * providing smooth eased navigation across every homepage section.
 */
export function ScrollToNav() {
  const { locale } = useLanguage();

  return (
    <div className="relative z-20 -mt-5 mb-1 flex flex-col items-center justify-center px-4">
      <span className="mb-1.5 rounded-full border border-orange-200/80 bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-2xs">
        {LABEL_TITLE[locale]}
      </span>

      <nav
        aria-label="Quick section jump"
        className="inline-flex flex-wrap items-center justify-center gap-1 sm:gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.2)]"
      >
        {ANCHORS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => smoothScrollToTarget(item.targetId)}
              title={item.label[locale]}
              aria-label={`Scroll to ${item.label[locale]}`}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--brand-orange)] hover:bg-orange-50 hover:text-[var(--brand-green)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-orange)]"
            >
              <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0F172A] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                {item.label[locale]}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
