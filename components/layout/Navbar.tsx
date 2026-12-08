"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, ChevronDown, Check } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getNavGroups } from "@/data/i18n/navbar";
import { LOCALE_OPTIONS } from "@/data/i18n/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SmartGaliLogo } from "@/components/shared/SmartGaliLogo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { cn } from "@/lib/utils";

const HOME_LABEL = {
  en: "Home",
  hi: "होम",
  hinglish: "Home",
} as const;

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const t = UI_STRINGS[locale].nav;
  const navGroups = getNavGroups(locale);
  const navLinks = [
    { id: "home", label: HOME_LABEL[locale], href: "/" },
    ...navGroups.map((g) => ({ id: g.id, label: g.label, href: g.href })),
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#FAF8F4]/92 backdrop-blur-md shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)]">
        <div
          ref={navRef}
          className="mx-auto flex h-[96px] sm:h-[112px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          {/* Left: Unified Full-Color SmartGali Logo Across Every Page */}
          <Link
            href="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-orange)] rounded-lg shrink-0"
          >
            <SmartGaliLogo variant="light" />
          </Link>

          {/* Center: Tactile 3D Clay Menu Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="clay-pill hidden md:flex items-center gap-1 rounded-full border border-white/95 bg-white/95 p-1"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.id === "about" && pathname === "/team");
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-tight transition-all whitespace-nowrap",
                    isActive
                      ? "bg-[#0F172A] text-white shadow-[0_6px_14px_-4px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]"
                      : "text-slate-600 hover:bg-stone-100/80 hover:text-[#0F172A]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Switcher + Request Demo + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <button
                type="button"
                aria-label="Select language"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                <Globe className="h-4 w-4" />
                <ChevronDown
                  className={cn(
                    "h-3 w-3 text-slate-500 transition-transform duration-200",
                    langOpen && "rotate-180 text-[#0F172A]"
                  )}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                  {LOCALE_OPTIONS.map((option) => {
                    const active = locale === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setLocale(option.id);
                          setLangOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                          active
                            ? "bg-orange-50 text-[#C2410C]"
                            : "text-slate-700 hover:bg-slate-100 hover:text-[#0F172A]"
                        )}
                      >
                        <span>{option.label}</span>
                        {active && (
                          <Check className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#1e293b] to-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_-6px_rgba(15,23,42,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap"
            >
              {t.requestDemo}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A] hover:bg-slate-200 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
