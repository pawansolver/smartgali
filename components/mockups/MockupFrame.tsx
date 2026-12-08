"use client";

import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

interface MockupFrameProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children: ReactNode;
  className?: string;
  darkHeader?: boolean;
}

export function MockupFrame({
  title,
  subtitle,
  badge,
  children,
  className,
  darkHeader = false,
}: MockupFrameProps) {
  const { locale } = useLanguage();
  const displayBadge = badge || MOCKUP_COPY[locale].illustrativeBadge;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/6",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5",
          darkHeader
            ? "border-slate-800 bg-[#0F172A] text-white"
            : "border-slate-200 bg-slate-50/90 text-[#0F172A]"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <div>
            <div className="text-xs font-bold tracking-tight sm:text-sm">{title}</div>
            {subtitle && (
              <div
                className={cn(
                  "text-[11px]",
                  darkHeader ? "text-slate-400" : "text-slate-500"
                )}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
            darkHeader
              ? "bg-amber-500/15 text-[#F59E0B] border border-amber-400/25"
              : "bg-amber-50 text-amber-800 border border-amber-200"
          )}
        >
          <ShieldCheck className="h-3 w-3" />
          {displayBadge}
        </span>
      </div>

      <div className="p-4 sm:p-6 bg-[#F8FAFC]">{children}</div>
    </div>
  );
}
