"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FAQItem } from "@/data/faqs";
import { getFaqItems } from "@/data/i18n/faqs";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  items?: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const { locale } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const localizedItems = items ?? getFaqItems(locale);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
      {localizedItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left group"
            >
              <h3 className="text-base font-semibold tracking-tight text-[var(--heading-color)] group-hover:text-[var(--brand-orange)] transition-colors sm:text-[17px]">
                {item.question}
              </h3>
              <span
                className={cn(
                  "inline-flex h-7 w-7 shrink-0 items-center justify-center text-slate-500 transition-transform duration-200",
                  isOpen && "rotate-45 text-[var(--brand-orange)]"
                )}
              >
                <Plus className="h-5 w-5" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-8 text-sm leading-relaxed text-[var(--subheading-color)] sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
