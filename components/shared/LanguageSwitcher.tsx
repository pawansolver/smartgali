"use client";

import { Languages } from "lucide-react";
import { LOCALE_OPTIONS } from "@/data/i18n/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function LanguageSwitcher({
  variant = "light",
  compact = false,
  className,
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();
  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label="Language switcher: English, Hindi, Hinglish"
      className={cn(
        "inline-flex items-center rounded-xl border p-0.5",
        isDark
          ? "border-slate-700 bg-slate-800/80"
          : "border-slate-200 bg-slate-100/90",
        className
      )}
    >
      {!compact && (
        <span
          className={cn(
            "pl-2 pr-1.5 hidden xl:inline-flex items-center",
            isDark ? "text-slate-400" : "text-slate-500"
          )}
          aria-hidden="true"
        >
          <Languages className="h-3.5 w-3.5" />
        </span>
      )}
      {LOCALE_OPTIONS.map((option) => {
        const active = locale === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setLocale(option.id)}
            aria-pressed={active}
            title={option.label}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap",
              active
                ? "bg-[var(--brand-orange)] text-white shadow-xs"
                : isDark
                ? "text-slate-300 hover:text-white hover:bg-slate-700/70"
                : "text-slate-600 hover:text-[#0F172A] hover:bg-white/80"
            )}
          >
            {compact ? option.shortLabel : option.label}
          </button>
        );
      })}
    </div>
  );
}
