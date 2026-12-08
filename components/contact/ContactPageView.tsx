"use client";

import { Suspense } from "react";
import { Building2, Store, Wrench, Users, ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ContactForm } from "@/components/shared/ContactForm";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { IsometricSunlitBackdrop } from "@/components/shared/Clay3DPrimitives";

export function ContactPageView() {
  const { locale } = useLanguage();
  const c = UI_STRINGS[locale].contactPage;
  const icons = [Building2, Store, Wrench, Users];

  return (
    <>
      {/* Hero Banner Matching SmartGali Logo Color Palette & Clean Pastel Studio Flow */}
      <section
        className="relative overflow-hidden border-b border-stone-200/80 pt-14 pb-16 sm:pt-20 sm:pb-20"
        style={{
          background:
            "linear-gradient(122deg, #EFFAF3 0%, #F9FCFA 48%, #FFF7EE 100%)",
        }}
      >
        <IsometricSunlitBackdrop tone="warm" />

        {/* Subtle Brand Orange & Green Diagonal Accent Capsules */}
        <div
          className="pointer-events-none hidden sm:block absolute -right-12 bottom-10 h-14 w-56 -rotate-[42deg] rounded-full bg-gradient-to-r from-[#EA7C24] via-[#F97316] to-[#FB923C] opacity-90 shadow-[0_14px_30px_-10px_rgba(234,124,36,0.35)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute right-14 -bottom-8 h-14 w-48 -rotate-[42deg] rounded-full bg-gradient-to-r from-[#22C55E] to-[#16A34A] opacity-85"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#C2410C] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-green)]" />
              {c.eyebrow}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:leading-[1.08]">
              {c.title}
            </h1>
            <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
              {c.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Demo Request Form & Audience Sidebar */}
      <section className="relative overflow-hidden py-14 lg:py-20 bg-[#F7F5F0]">
        <IsometricSunlitBackdrop tone="orange" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="clay-card rounded-[26px] p-6 space-y-4">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                {c.whoHeading}
              </h2>
              <div className="space-y-3.5 text-sm text-slate-600">
                {c.whoItems.map((item, idx) => {
                  const Icon = icons[idx % icons.length];
                  const isOrange = idx % 2 === 0;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isOrange
                            ? "border-orange-200/80 bg-orange-50 text-[var(--brand-orange)]"
                            : "border-emerald-200/80 bg-emerald-50 text-[var(--brand-green)]"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <div className="font-bold text-[#0F172A]">
                          {item.title}
                        </div>
                        <p className="text-xs leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="clay-card rounded-[26px] p-6 space-y-4">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                {locale === "hi"
                  ? "आधिकारिक संपर्क और कार्यालय"
                  : locale === "hinglish"
                    ? "Official Contact & Offices"
                    : "Official Contact & Offices"}
              </h2>

              <div className="space-y-3.5 text-sm text-slate-600">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-start gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3 transition-colors hover:border-orange-200"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[var(--brand-orange)] border border-orange-200/80">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Official Email
                    </div>
                    <div className="font-bold text-[#0F172A] break-all">
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[var(--brand-green)] border border-emerald-200/80">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#0F172A]">
                      {SITE_CONFIG.contact.headOffice.label}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {SITE_CONFIG.contact.headOffice.address}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.headOffice.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-orange)] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {SITE_CONFIG.contact.headOffice.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[var(--brand-orange)] border border-orange-200/80">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#0F172A]">
                      {SITE_CONFIG.contact.regionalOffice.label}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {SITE_CONFIG.contact.regionalOffice.address}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.regionalOffice.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-orange)] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {SITE_CONFIG.contact.regionalOffice.phone}
                    </a>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl("demo", locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300/80 bg-emerald-50/75 px-4 py-2.5 text-xs font-extrabold text-[#0F172A] transition-colors hover:bg-emerald-100/80"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Chat on WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})</span>
                </a>
              </div>
            </div>

            <div className="rounded-[24px] border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-white p-5 text-xs leading-relaxed text-emerald-950 shadow-xs space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-[#0F172A]">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--brand-green)] text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <span>{c.demoModeHeading}</span>
              </div>
              <p className="text-slate-600">{c.demoModeDesc}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="clay-card rounded-[28px] p-8 text-sm text-slate-500">
                  ...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* FAQ Section Transitioning Cleanly to Footer */}
      <section className="py-16 lg:py-20 bg-[#FDFCFA] border-t border-stone-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading eyebrow={c.faqEyebrow} title={c.faqTitle} />
          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
