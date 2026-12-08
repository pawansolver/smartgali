"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import type { Locale } from "@/data/i18n/types";

const FAQ_COPY: Record<Locale, { title: string; subtitle: string }> = {
  en: {
    title: "Questions, answered.",
    subtitle: "Everything you need to know about SmartGali.",
  },
  hi: {
    title: "आपके सवाल, हमारे जवाब।",
    subtitle: "SmartGali के बारे में वह सब कुछ जो आप जानना चाहते हैं।",
  },
  hinglish: {
    title: "Questions, answered.",
    subtitle: "SmartGali ke baare mein har zaroori jankari.",
  },
};

export function HomeFaqSection() {
  const { locale } = useLanguage();
  const copy = FAQ_COPY[locale];

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-10 lg:py-14 bg-[#FFFDF9]"
    >
      <SectionBackdrop variant="contour" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--subheading-color)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-7">
          <FAQAccordion />
        </div>
      </div>
    </section>
  );
}
