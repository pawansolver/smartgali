"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import {
  buildWhatsAppUrl,
  getWhatsAppPreset,
  resolveWhatsAppModuleFromPath,
} from "@/lib/whatsapp";

/**
 * Direct 1-click WhatsApp action button fixed cleanly above BackToTop.
 * Automatically pre-fills the WhatsApp message for +91 9523922090 matching
 * the active SmartGali page / module (Societies, Businesses, Services, Residents, etc.).
 */
export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const activeModule = resolveWhatsAppModuleFromPath(pathname);
  const preset = getWhatsAppPreset(activeModule);
  const whatsappUrl = buildWhatsAppUrl(activeModule, locale);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${preset.label[locale]})`}
      title={`WhatsApp SmartGali — ${preset.label[locale]}`}
      className="group fixed bottom-20 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.45)] ring-1 ring-emerald-200 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
    >
      <WhatsAppIcon className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
    </a>
  );
}
