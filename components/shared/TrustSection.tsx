"use client";

import {
  MapPin,
  ShieldCheck,
  KeyRound,
  CreditCard,
  BellRing,
  FileLock2,
} from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getTrustCapabilities } from "@/data/i18n/platform";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/shared/SectionHeading";

const ICONS = [MapPin, ShieldCheck, KeyRound, CreditCard, BellRing, FileLock2];

export function TrustSection() {
  const { locale } = useLanguage();
  const h = UI_STRINGS[locale].home;
  const items = getTrustCapabilities(locale);

  return (
    <section className="py-20 lg:py-24 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={h.trustEyebrow}
          title={h.trustTitle}
          description={h.trustDesc}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
