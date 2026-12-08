"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight, X } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getNavGroups } from "@/data/i18n/navbar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { SmartGaliLogo } from "@/components/shared/SmartGaliLogo";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

const HOME_ITEM = {
  en: { label: "Home", summary: "Main SmartGali overview & connected neighbourhood platform" },
  hi: { label: "होम", summary: "SmartGali मुख्य परिचय और मोहल्ला नेटवर्क" },
  hinglish: { label: "Home", summary: "Main SmartGali homepage aur poora overview" },
} as const;

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const t = UI_STRINGS[locale].nav;
  const groups = [
    {
      id: "home",
      label: HOME_ITEM[locale].label,
      summary: HOME_ITEM[locale].summary,
      href: "/",
    },
    ...getNavGroups(locale),
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white text-[#0F172A] shadow-2xl border-l border-slate-200"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <Link href="/" onClick={onClose}>
                <SmartGaliLogo variant="light" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 py-3 border-b border-slate-200 bg-[#F7F7F8]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600">
                  {t.languageLabel}
                </span>
                <LanguageSwitcher variant="light" compact />
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-5 space-y-2.5">
              {groups.map((group) => {
                const isActive = pathname === group.href;
                return (
                  <Link
                    key={group.id}
                    href={group.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center justify-between gap-3 rounded-2xl border p-4 transition-all",
                      isActive
                        ? "border-[#0F172A] bg-[#0F172A] text-white"
                        : "border-slate-200 bg-[#F7F7F8] text-[#0F172A] hover:border-slate-300 hover:bg-white"
                    )}
                  >
                    <div>
                      <div
                        className={cn(
                          "text-sm font-bold",
                          isActive ? "text-white" : "text-[#0F172A]"
                        )}
                      >
                        {group.label}
                      </div>
                      <p
                        className={cn(
                          "mt-0.5 text-xs",
                          isActive ? "text-slate-300" : "text-slate-600"
                        )}
                      >
                        {group.summary}
                      </p>
                    </div>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isActive
                          ? "text-[var(--brand-orange)]"
                          : "text-slate-400 group-hover:text-[var(--brand-orange)]"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 p-5 bg-[#F7F7F8]">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                {t.requestDemo}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
