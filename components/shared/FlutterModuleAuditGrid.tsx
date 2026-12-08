"use client";

import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { IsometricSunlitBackdrop } from "@/components/shared/Clay3DPrimitives";
import type { Locale } from "@/data/i18n/types";
import { cn } from "@/lib/utils";

export interface AuditedModuleItem {
  id: string;
  icon: LucideIcon;
  title: Record<Locale, string>;
  bullets: Record<Locale, string[]>;
}

interface FlutterModuleAuditGridProps {
  id?: string;
  eyebrow: Record<Locale, string>;
  heading: Record<Locale, string>;
  subheading?: Record<Locale, string>;
  items: AuditedModuleItem[];
  accent?: "orange" | "green";
}

export function FlutterModuleAuditGrid({
  id,
  eyebrow,
  heading,
  items,
  accent = "orange",
}: FlutterModuleAuditGridProps) {
  const { locale } = useLanguage();

  return (
    <section
      id={id}
      className="relative overflow-hidden border-t border-stone-200/80 bg-[#F7F5F0] py-10 sm:py-12"
    >
      <IsometricSunlitBackdrop tone={accent} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="mx-auto max-w-2xl text-center space-y-1.5">
          <p
            className={cn(
              "text-[11px] font-extrabold uppercase tracking-[0.18em]",
              accent === "green"
                ? "text-[var(--brand-green)]"
                : "text-[var(--brand-orange)]"
            )}
          >
            {eyebrow[locale]}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[36px] lg:leading-[1.15]">
            {heading[locale]}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const useOrange =
              accent === "orange" ? idx % 2 === 0 : idx % 2 === 1;

            return (
              <article
                key={item.id}
                className="clay-card flex flex-col gap-3 rounded-[24px] p-5"
              >
                <div className="flex items-center gap-3.5">
                  {/* Circle 3D Tactile Icon */}
                  <span
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white text-white shadow-[0_10px_20px_-6px_rgba(15,23,42,0.22),inset_0_2px_2px_rgba(255,255,255,0.45)]",
                      useOrange
                        ? "bg-gradient-to-br from-[#fb923c] to-[#ea7c24]"
                        : "bg-gradient-to-br from-[#4ade80] to-[#16a34a]"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="text-sm font-extrabold tracking-tight text-[#0F172A] leading-snug">
                    {item.title[locale]}
                  </h3>
                </div>

                {/* Clean Concise Bullet Points Only */}
                <ul className="space-y-1.5 pl-1">
                  {item.bullets[locale].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          useOrange
                            ? "bg-[var(--brand-orange)]"
                            : "bg-[var(--brand-green)]"
                        )}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
