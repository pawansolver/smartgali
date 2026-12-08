"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Floating scroll-to-top button with a live circular brand scroll-progress ring
 * and custom eased requestAnimationFrame upward scrolling.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const { locale } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollTop > 320);
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const smoothScrollToTop = useCallback(() => {
    const startY = window.scrollY;
    if (startY <= 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, 0);
      return;
    }

    const duration = Math.min(900, Math.max(450, startY * 0.16));
    const startTime = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const nextY = startY * (1 - easeOutCubic(t));
      window.scrollTo({ top: nextY, behavior: "instant" as ScrollBehavior });
      if (t < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, []);

  if (!visible) return null;

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={smoothScrollToTop}
      aria-label={UI_STRINGS[locale].backToTop}
      title={UI_STRINGS[locale].backToTop}
      className="group fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-[0_12px_30px_-8px_rgba(15,23,42,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:bg-[#FFF7ED] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-orange)]"
    >
      {/* Live Scroll Progress Ring */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--brand-orange)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>

      <ArrowUp className="relative z-10 h-4 w-4 text-[var(--brand-orange)] transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
