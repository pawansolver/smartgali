"use client";

import Link from "next/link";
import { ShieldCheck, ArrowLeft, Building2, Mail, Phone, Scale } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";

const REFUND_COPY: Record<
  Locale,
  {
    title: string;
    intro: string;
    sections: { heading: string; body: string }[];
  }
> = {
  en: {
    title: "Refund & Cancellation Policy",
    intro:
      "Issued in compliance with the Consumer Protection Act, 2019, Consumer Protection (E-Commerce) Rules, 2020, and Reserve Bank of India (RBI) Payment Aggregator Settlement Guidelines for SmartGali operated by NighwanTech.",
    sections: [
      {
        heading: "1. Home Service Bookings & Safety PIN Protocol",
        body: "Customers may cancel or reschedule a home service booking at zero cancellation fee prior to technician dispatch or before sharing the 4-digit Doorstep Safety PIN. Once the technician arrives and verified work commences using the Safety PIN, actual inspection or completed service charges apply unless a documented workmanship defect is upheld under SmartGali's quality review.",
      },
      {
        heading: "2. Local Storefront & Kirana Orders",
        body: "Orders placed with local neighbourhood merchants may be cancelled free of charge prior to seller acceptance, packing, or Out for Delivery dispatch. Under Consumer Protection (E-Commerce) Rules, 2020, defective, damaged, expired, tampered, or missing items reported with supporting order evidence within the eligible return window qualify for full replacement or source refund.",
      },
      {
        heading: "3. RBI-Aligned Refund Processing Timeline (TAT)",
        body: "Approved refunds for UPI, NetBanking, Debit/Credit Cards, and wallets processed via authorized payment partners (Razorpay / RBI-licensed aggregators) are initiated automatically within 24–48 hours and credited back to the original source payment method within 5 to 7 working days as per RBI banking turnaround norms. Cash-on-Delivery refunds are credited directly to verified UPI or bank accounts.",
      },
      {
        heading: "4. Society & Digital Subscription Charges",
        body: "Society RWA SaaS plans and partner onboarding verification fees follow agreed commercial schedules. Duplicate debit or technical transaction failures are reconciled automatically within T+3 business days upon UTR verification.",
      },
      {
        heading: "5. Escalation & Statutory Consumer Redressal",
        body: "If a merchant/provider dispute remains unresolved within 48 hours, residents may escalate directly to SmartGali's Grievance Officer with the Order/Booking Reference ID. Complaints are acknowledged within 24 hours and resolved within 15 days under Indian law.",
      },
    ],
  },
  hi: {
    title: "रिफंड और कैंसिलेशन नीति",
    intro:
      "उपभोक्ता संरक्षण अधिनियम 2019, ई-कॉमर्स नियम 2020 और भारतीय रिज़र्व बैंक (RBI) के भुगतान निपटान दिशानिर्देशों के अनुरूप NighwanTech द्वारा संचालित SmartGali के लिए आधिकारिक नीति।",
    sections: [
      {
        heading: "1. होम सर्विस बुकिंग और 4-अंक सेफ़्टी PIN नियम",
        body: "तकनीशियन के निकलने या 4-अंकों का डोरस्टेप सेफ़्टी PIN साझा करने से पहले ग्राहक बिना किसी शुल्क के बुकिंग रद्द या री-शेड्यूल कर सकते हैं। PIN सत्यापन और कार्य शुरू होने के बाद केवल सेवा गुणवत्ता विवाद मान्य होने पर ही रिफंड लागू होगा।",
      },
      {
        heading: "2. लोकल दुकान और किराना ऑर्डर",
        body: "दुकानदार द्वारा ऑर्डर पैक करने या डिलीवरी के लिए भेजने से पहले कैंसिलेशन निःशुल्क है। क्षतिग्रस्त, एक्सपायर्ड, गलत या कम सामान प्राप्त होने पर साक्ष्य सहित रिपोर्ट करने पर रिप्लेसमेंट या पूर्ण रिफंड दिया जाता है।",
      },
      {
        heading: "3. RBI दिशानिर्देशानुसार रिफंड समयसीमा",
        body: "स्वीकृत UPI, कार्ड व नेटबैंकिंग रिफंड (Razorpay व RBI-अधिकृत पेमेंट गेटवे द्वारा) 24–48 घंटे में शुरू किए जाते हैं और RBI बैंकिंग नियमों के तहत 5 से 7 कार्यदिवसों में मूल खाते में वापस जमा हो जाते हैं।",
      },
      {
        heading: "4. सोसाइटी व प्लेटफ़ॉर्म शुल्क",
        body: "सोसाइटी सब्सक्रिप्शन या दोहरे तकनीकी भुगतान (Duplicate Debit) की स्थिति में UTR सत्यापन के बाद T+3 कार्यदिवसों के भीतर स्वचालित समायोजन किया जाता है।",
      },
      {
        heading: "5. उपभोक्ता शिकायत निवारण",
        body: "48 घंटे में समाधान न होने पर ग्राहक अपनी ऑर्डर/बुकिंग ID के साथ शिकायत अधिकारी (connect@smartgali.com) से संपर्क कर सकते हैं। भारतीय कानून के अनुसार 24 घंटे में पावती और 15 दिनों में निपटान सुनिश्चित किया जाता है।",
      },
    ],
  },
  hinglish: {
    title: "Refund & Cancellation Policy",
    intro:
      "Consumer Protection Act 2019, Consumer Protection (E-Commerce) Rules 2020 aur Reserve Bank of India (RBI) Settlement Guidelines ke anusaar NighwanTech dwara sanchalit SmartGali ki official policy.",
    sections: [
      {
        heading: "1. Home Service Bookings & Safety PIN Protocol",
        body: "Technician dispatch ya 4-digit Doorstep Safety PIN share karne se pehle customer zero charge par booking cancel ya reschedule kar sakte hain. PIN verify hone aur kaam shuru hone ke baad valid workmanship complaint par hi refund review kiya jata hai.",
      },
      {
        heading: "2. Local Storefront & Kirana Orders",
        body: "Merchant ke order pack karne ya Out for Delivery bhejne se pehle order free mein cancel ho sakta hai. Damaged, expired, wrong ya missing items report karne par replacement ya source refund diya jata hai.",
      },
      {
        heading: "3. RBI-Aligned Refund Processing Timeline",
        body: "Approved UPI, Cards aur NetBanking refunds (Razorpay / RBI-licensed gateway ke zariye) 24–48 hours mein initiate hote hain aur RBI norms ke mutabik 5 se 7 working days mein original payment source mein credit ho jaate hain.",
      },
      {
        heading: "4. Society & Duplicate Transaction Settlement",
        body: "Society plans ya duplicate technical debit ke cases UTR verification ke baad T+3 working days mein reconcile aur refund kiye jaate hain.",
      },
      {
        heading: "5. Escalation & Grievance Redressal",
        body: "Agar merchant ya service provider dispute 48 hours mein solve na ho, toh apna Order/Booking ID ke saath connect@smartgali.com par contact karein. 24 hours mein acknowledgement aur 15 days mein resolution kiya jata hai.",
      },
    ],
  },
};

export function LegalPageView({ doc }: { doc: "privacy" | "terms" | "refund" }) {
  const { locale } = useLanguage();
  const legal = UI_STRINGS[locale].legal;
  const content =
    doc === "privacy"
      ? legal.privacy
      : doc === "terms"
        ? legal.terms
        : REFUND_COPY[locale];

  return (
    <section className="py-12 lg:py-16 bg-[#F7F5F0]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-orange)] hover:text-[#C2410C]"
        >
          <ArrowLeft className="h-4 w-4" />
          {legal.backHome}
        </Link>

        <article className="clay-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-stone-200/80 pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-900">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-green)]" />
              {legal.draftBadge}
            </span>
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl pt-1">
              {content.title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">{content.intro}</p>
          </div>

          <div className="space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            {content.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-[#0F172A]">{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          {/* Mandatory Statutory Grievance Officer & Registered Offices Box (IT Rules 2021 & DPDP Act 2023) */}
          <div className="mt-8 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#0F172A]">
              <Scale className="h-4 w-4 text-[var(--brand-orange)]" />
              <span>Grievance Redressal Officer &amp; Statutory Entity (Rule 3(2), IT Rules 2021)</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Operated by{" "}
              <a
                href={SITE_CONFIG.parentCompanyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0F172A] underline decoration-stone-300 underline-offset-2 hover:text-[var(--brand-orange)]"
              >
                {SITE_CONFIG.parentCompanyName} ({SITE_CONFIG.parentCompanyUrl})
              </a>
              . Complaints or data-principal requests are acknowledged within{" "}
              <strong>24 hours</strong> and disposed of within{" "}
              <strong>15 days</strong> as mandated under applicable Indian law.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs text-slate-700">
              <div className="rounded-xl border border-stone-200/80 bg-white p-3.5 space-y-1">
                <div className="font-extrabold text-[#0F172A] flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[var(--brand-green)]" />
                  {SITE_CONFIG.contact.headOffice.label}
                </div>
                <p>{SITE_CONFIG.contact.headOffice.address}</p>
                <a
                  href={SITE_CONFIG.contact.headOffice.phoneHref}
                  className="inline-flex items-center gap-1 font-bold text-[var(--brand-orange)] hover:underline"
                >
                  <Phone className="h-3 w-3" />
                  {SITE_CONFIG.contact.headOffice.phone}
                </a>
              </div>

              <div className="rounded-xl border border-stone-200/80 bg-white p-3.5 space-y-1">
                <div className="font-extrabold text-[#0F172A] flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
                  {SITE_CONFIG.contact.regionalOffice.label}
                </div>
                <p>{SITE_CONFIG.contact.regionalOffice.address}</p>
                <a
                  href={SITE_CONFIG.contact.regionalOffice.phoneHref}
                  className="inline-flex items-center gap-1 font-bold text-[var(--brand-orange)] hover:underline"
                >
                  <Phone className="h-3 w-3" />
                  {SITE_CONFIG.contact.regionalOffice.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-700">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-1.5 text-[var(--brand-orange)] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Grievance Email: {SITE_CONFIG.contact.email}
              </a>
              <span className="text-slate-400">·</span>
              <Link href="/privacy-policy" className="hover:text-[#0F172A]">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-[#0F172A]">
                Terms of Service
              </Link>
              <Link href="/refund-policy" className="hover:text-[#0F172A]">
                Refund Policy
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
