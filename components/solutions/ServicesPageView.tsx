"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";
import {
  IsometricSunlitBackdrop,
  Solution3DHeroStage,
} from "@/components/shared/Clay3DPrimitives";
import { FlutterModuleAuditGrid } from "@/components/shared/FlutterModuleAuditGrid";
import { SERVICES_AUDITED_SUITE } from "@/data/i18n/flutterModules";
import { cn } from "@/lib/utils";

interface SuiteTabItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

interface ServicesEditorialCopy {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  demoBtn: string;
  getItOn: string;
  googlePlay: string;
  floatingBadgeTitle: string;
  floatingBadgeDesc: string;
  floatingBadgeTag: string;
  whyHeading: string;
  metrics: { figure: string; label: string }[];
  suiteTitleLine1: string;
  suiteTitleLine2: string;
  suiteTabs: SuiteTabItem[];
  happyTitle: string;
  happyDesc: string;
  happyCallout: string;
  happyCardTitle: string;
  happyCardSub: string;
  happyCardBtn: string;
  providerTitle: string;
  providerP1: string;
  providerP2: string;
  providerBullets: string[];
  residentTitle: string;
  residentP1: string;
  residentP2: string;
  residentLink: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const SERVICES_COPY: Record<Locale, ServicesEditorialCopy> = {
  en: {
    eyebrow: "SMARTGALI SERVICES → HOMES & LOCAL EXPERTS",
    heroTitle: "Trusted home services at your doorstep",
    heroSubtitle:
      "Connect neighbourhood families with background-checked electricians, plumbers, AC pros and technicians — transparent packages, confirmed slots and fair local income.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Home Services",
    floatingBadgeDesc: "Checked Experts · 30-Day Work Warranty",
    floatingBadgeTag: "Available Nearby",
    whyHeading: "Why SmartGali Services stands apart from regular directories",
    metrics: [
      {
        figure: "4-Digit",
        label: "Doorstep Safety PIN before any work starts",
      },
      {
        figure: "30-Day",
        label: "Work assurance with background-checked pros",
      },
      {
        figure: "Zero",
        label: "Hidden charges — compare package rates upfront",
      },
      {
        figure: "Society+",
        label: "Pre-approved digital gate entry for technicians",
      },
    ],
    suiteTitleLine1: "Everything you need for safe repairs.",
    suiteTitleLine2: "All in one place.",
    suiteTabs: [
      {
        id: "repairs",
        label: "Home Care Suite",
        headline: "Every household repair covered by verified street pros",
        description:
          "Find background-checked electricians, plumbers, AC technicians, carpenters and deep cleaners active around your society and neighbourhood.",
        highlights: [
          "Area-matched local experts",
          "Upfront starting rate & duration",
          "Live chat before booking",
        ],
      },
      {
        id: "booking",
        label: "Easy Slot & Packages",
        headline: "Compare fixed packages and pick a convenient time",
        description:
          "Every package shows an exact checklist of included tasks so families pick what fits best with zero awkward doorstep bargaining.",
        highlights: [
          "Standard, Gold & Premium plans",
          "Morning to evening time slots",
          "Real-time visit updates",
        ],
      },
      {
        id: "safety",
        label: "Doorstep PIN Suite",
        headline: "Safety verification built right into every arrival",
        description:
          "Approved technicians enter society gates smoothly and work begins only once the resident confirms their 4-digit doorstep Safety PIN.",
        highlights: [
          "4-digit PIN before start",
          "30-day work warranty cover",
          "Fast digital RWA gate approval",
        ],
      },
      {
        id: "partner",
        label: "Partner Growth Suite",
        headline: "Tools built for independent pros & service agencies",
        description:
          "Technicians choose their preferred areas, set lunch breaks and daily limits, add optional material add-ons and build local 5-star reviews.",
        highlights: [
          "Full rate & timing control",
          "Serve societies or public streets",
          "Transparent direct payouts",
        ],
      },
    ],
    happyTitle: "Deliver home service experiences families love",
    happyDesc:
      "Turn stressful last-minute repair phone calls into calm, predictable home visits. SmartGali connects residents directly with trusted pros, upfront pricing and instant booking confirmation.",
    happyCallout:
      "Search electricians, plumbers, AC repairs or cleaners around your street—compare packages, message verified pros, approve gate entry automatically and verify arrival with a 4-digit PIN.",
    happyCardTitle: "SmartGali Services",
    happyCardSub: "Electrician confirmed for 4 PM · Safety PIN ready",
    happyCardBtn: "BOOK IN APP",
    providerTitle: "Manage bookings & service areas cleanly",
    providerP1:
      "Independent technicians and multi-person agencies manage active services, base rates, warranty rules and realistic visit times (30 to 120 mins) directly from one phone dashboard.",
    providerP2:
      "Choose whether you serve public streets, gated housing societies or both — cutting travel waste and turning nearby requests into steady daily work.",
    providerBullets: [
      "Toggle availability live anytime",
      "Control exact radius, locality or pincode",
      "Create Standard, Premium & add-on plans",
    ],
    residentTitle: "Make every home visit worry-free",
    residentP1:
      "Guide families straight to clear packages with every check listed upfront — no awkward price arguments at your door once the technician arrives.",
    residentP2:
      "After every visit, quick Hindi and English reviews help honest local experts build lasting reputation across nearby streets.",
    residentLink: "Explore how everyday booking works",
    ctaTitle: "Grow steady home service bookings across your neighbourhood.",
    ctaSubtitle:
      "Download the SmartGali app or book a quick demo for your service team and apartment society.",
  },
  hi: {
    eyebrow: "SMARTGALI सेवाएं → परिवार और स्थानीय विशेषज्ञ",
    heroTitle: "हर घर के लिए भरोसेमंद सेवाएं",
    heroSubtitle:
      "मोहल्ले के परिवारों को जांचे-परखे इलेक्ट्रीशियन, प्लंबर और AC तकनीशियनों से जोड़ें — साफ़ पैकेज दाम, तय समय और सुरक्षित काम।",
    demoBtn: "डेमो बुक करें",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali होम सर्विसेज़",
    floatingBadgeDesc: "सत्यापित विशेषज्ञ · 30-दिन कार्य वारंटी",
    floatingBadgeTag: "पास उपलब्ध",
    whyHeading: "SmartGali की होम सर्विसेज़ बाकी सबसे अलग और बेहतर क्यों हैं",
    metrics: [
      {
        figure: "4-अंक",
        label: "काम शुरू होने से पहले दरवाज़े पर सेफ़्टी PIN",
      },
      {
        figure: "30-दिन",
        label: "सत्यापित कारीगरों के काम पर भरोसेमंद वारंटी",
      },
      {
        figure: "शून्य",
        label: "छिपा खर्च — बुकिंग से पहले साफ़ दाम देखें",
      },
      {
        figure: "सोसाइटी+",
        label: "गेट पर तेज़ और प्री-अप्रूव्ड डिजिटल एंट्री",
      },
    ],
    suiteTitleLine1: "घर की हर मरम्मत के लिए ज़रूरी सब कुछ।",
    suiteTitleLine2: "एक ही भरोसेमंद जगह पर।",
    suiteTabs: [
      {
        id: "repairs",
        label: "होम केयर सूट",
        headline: "पास के सत्यापित कारीगरों द्वारा हर घरेलू मरम्मत",
        description:
          "अपने मोहल्ले और सोसाइटी के पास सक्रिय जांचे-परखे इलेक्ट्रीशियन, प्लंबर, AC कारीगर, बढ़ई और क्लीनर आसानी से खोजें।",
        highlights: [
          "आपके क्षेत्र के अनुसार विशेषज्ञ",
          "शुरुआती दाम और समय की स्पष्टता",
          "बुकिंग से पहले सीधी चैट",
        ],
      },
      {
        id: "booking",
        label: "आसान स्लॉट और पैकेज",
        headline: "साफ़ पैकेज तुलना करें और सही समय चुनें",
        description:
          "हर पैकेज में शामिल काम की सूची पहले से दिखती है ताकि परिवार अपनी सुविधा से सही विकल्प चुन सकें।",
        highlights: [
          "स्टैंडर्ड, गोल्ड और प्रीमियम प्लान",
          "सुबह से शाम तक पसंदीदा स्लॉट",
          "लाइव विज़िट स्थिति की जानकारी",
        ],
      },
      {
        id: "safety",
        label: "दरवाज़ा सुरक्षा PIN",
        headline: "हर विज़िट में बिल्ट-इन सुरक्षा जांच",
        description:
          "स्वीकृत तकनीशियन सोसाइटी गेट से आसानी से आते हैं और ग्राहक के 4-अंकों वाले PIN के बाद ही काम शुरू होता है।",
        highlights: [
          "शुरू करने से पहले 4-अंकों का PIN",
          "30-दिन कार्य वारंटी सुरक्षा",
          "सोसाइटी गेट पर तेज़ डिजिटल एंट्री",
        ],
      },
      {
        id: "partner",
        label: "पार्टनर ग्रोथ टूल्स",
        headline: "स्वतंत्र कारीगरों और एजेंसियों के लिए आसान कंट्रोल",
        description:
          "पार्टनर अपना कार्य क्षेत्र, लंच ब्रेक, दैनिक सीमा और अतिरिक्त सामग्री के दाम खुद तय कर 5-स्टार रिव्यू बढ़ाते हैं।",
        highlights: [
          "दाम और समय पर पूरा नियंत्रण",
          "सोसाइटी व पब्लिक एरिया चुनें",
          "सीधे और साफ़ भुगतान",
        ],
      },
    ],
    happyTitle: "ऐसा होम सर्विस अनुभव जिस पर हर परिवार भरोसा करे",
    happyDesc:
      "अंतिम समय की घबराहट और अनजान फ़ोन कॉल को शांत, भरोसेमंद अनुभव में बदलें। SmartGali परिवारों को सीधे सत्यापित विशेषज्ञों और पक्के समय से जोड़ता है।",
    happyCallout:
      "अपनी गली के पास इलेक्ट्रीशियन, प्लंबर या AC मैकेनिक चुनें — तय पैकेज देखें, चैट करें, सोसाइटी गेट अप्रूव करें और 4-अंकों के PIN से सुरक्षित काम पाएं।",
    happyCardTitle: "SmartGali सर्विसेज़",
    happyCardSub: "इलेक्ट्रीशियन 4 PM कन्फ़र्म · सेफ़्टी PIN तैयार",
    happyCardBtn: "ऐप में बुक करें",
    providerTitle: "बुकिंग और अपना कार्य क्षेत्र आसानी से संभालें",
    providerP1:
      "व्यक्तिगत कारीगर और सर्विस एजेंसियाँ अपनी सक्रिय सेवाएं, शुरुआती कीमत, वारंटी और विज़िट का समय एक ही फ़ोन से आसानी से सेट करती हैं।",
    providerP2:
      "तय करें कि आप खुले मोहल्ले, गेटेड सोसाइटी या दोनों में काम करेंगे — ताकि कम दूरी में ज़्यादा पक्का काम मिल सके।",
    providerBullets: [
      "सेवा को तुरंत चालू या बंद करें",
      "पिनकोड, मोहल्ला या दूरी खुद चुनें",
      "स्टैंडर्ड, प्रीमियम और अतिरिक्त विकल्प जोड़ें",
    ],
    residentTitle: "हर होम विज़िट को निश्चिंत और सुरक्षित बनाएं",
    residentP1:
      "बुकिंग से पहले ही शामिल काम की पूरी सूची दिखती है, जिससे दरवाज़े पर दाम को लेकर कोई उलझन नहीं होती।",
    residentP2:
      "काम के बाद आसान हिन्दी और अंग्रेज़ी रिव्यू अच्छे स्थानीय कारीगरों का भरोसा पूरे मोहल्ले में बढ़ाते हैं।",
    residentLink: "जानें पूरी प्रक्रिया कैसे काम करती है",
    ctaTitle: "अपने आस-पास के घरों और सोसाइटियों से नियमित बुकिंग पाएं।",
    ctaSubtitle:
      "SmartGali ऐप डाउनलोड करें या अपनी सर्विस टीम के लिए आसान डेमो बुक करें।",
  },
  hinglish: {
    eyebrow: "SMARTGALI SERVICES → HOMES & LOCAL EXPERTS",
    heroTitle: "Har ghar ke liye bharosemand home services",
    heroSubtitle:
      "Mohalle ke families ko checked electricians, plumbers, AC pros aur technicians se jodein — saaf package rates, fixed slots aur doorstep safety ke saath.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Home Services",
    floatingBadgeDesc: "Verified Pros · 30-Day Work Warranty",
    floatingBadgeTag: "Paas Available",
    whyHeading: "Kyun SmartGali Services baaki sab se alag aur behtar hai",
    metrics: [
      {
        figure: "4-Digit",
        label: "Kaam shuru hone se pehle Doorstep Safety PIN",
      },
      {
        figure: "30-Day",
        label: "Background checked pros aur work guarantee",
      },
      {
        figure: "Zero",
        label: "Hidden charges — book karne se pehle pakke rates",
      },
      {
        figure: "Society+",
        label: "Approved technicians ke liye fast society gate entry",
      },
    ],
    suiteTitleLine1: "Ghar ki har repair ke liye sab kuch.",
    suiteTitleLine2: "Ek hi bharosemand jagah par.",
    suiteTabs: [
      {
        id: "repairs",
        label: "Home Care Suite",
        headline: "Apne street aur society ke paas har zaroori expert",
        description:
          "Verified electricians, plumbers, AC mechanics, carpenters aur home cleaners easily dhoondhein jo sach mein aapke area mein kaam karte hain.",
        highlights: [
          "Area-matched local professionals",
          "Starting rate aur time pehle clear",
          "Booking se pehle direct chat",
        ],
      },
      {
        id: "booking",
        label: "Slots & Packages",
        headline: "Clear packages compare karein aur apna time chunein",
        description:
          "Har option ke andar kaunsa kaam hoga ye saaf likha hota hai taaki customer tension-free best plan choose kar sakein.",
        highlights: [
          "Standard, Gold & Premium options",
          "Subah se shaam pasandida slots",
          "Real-time booking progress",
        ],
      },
      {
        id: "safety",
        label: "Doorstep PIN Suite",
        headline: "Har home visit ke saath poori doorstep safety",
        description:
          "Approved technicians bina paper register ke society gate se aate hain aur kaam sirf resident ke 4-digit Safety PIN se shuru hota hai.",
        highlights: [
          "Kaam se pehle 4-digit Safety PIN",
          "30-day work warranty protection",
          "Smooth society gate approval",
        ],
      },
      {
        id: "partner",
        label: "Partner Growth Tools",
        headline: "Independent pros aur agencies ke liye simple management",
        description:
          "Experts apne rate, work timing, preferred pincodes aur add-ons set kar sakte hain aur local 5-star reviews grow kar sakte hain.",
        highlights: [
          "Rate aur timing par poora control",
          "Societies ya public areas select karein",
          "Fair aur seedha payout tracking",
        ],
      },
    ],
    happyTitle: "Aisa service experience jise har family pasand kare",
    happyDesc:
      "Last-minute phone calls ki bhaag-daud ko shant aur reliable home visits mein badlein. SmartGali residents ko seedha verified pros, fixed rates aur pakke slot confirmation se joddta hai.",
    happyCallout:
      "Apne area ke electricians, plumbers ya AC technicians dhoondhein — packages dekhein, seedha chat karein, society gate approve karein aur 4-digit PIN ke saath kaam shuru karwayein.",
    happyCardTitle: "SmartGali Services",
    happyCardSub: "Electrician confirmed 4 PM · Safety PIN ready",
    happyCardBtn: "BOOK IN APP",
    providerTitle: "Har booking aur apna service area aasani se chalayein",
    providerP1:
      "Technicians aur agencies apni active services, starting rates, work warranty aur visit timings (30 se 120 mins) ek hi mobile dashboard se handle karte hain.",
    providerP2:
      "Public streets, gated societies ya dono mein se apna work zone chunein — travel time bachayein aur roz steady kamai paayein.",
    providerBullets: [
      "Listing live ya off kabhi bhi switch karein",
      "Apna area, locality ya pincode set karein",
      "Standard, Premium aur add-on plans banayein",
    ],
    residentTitle: "Har home visit ko tension-free aur bharosemand banayein",
    residentP1:
      "Book karne se pehle hi clear checklist aur rate dikhte hain — technician aane par darwaze par koi behas nahi.",
    residentP2:
      "Visit ke baad aasaan Hindi aur English reviews honest local experts ko poore mohalle mein pehchan dilate hain.",
    residentLink: "Poori booking process dekhein",
    ctaTitle: "Apne area ke gharon aur societies se regular bookings paayein.",
    ctaSubtitle:
      "SmartGali app download karein ya apni service team aur society ke liye demo book karein.",
  },
};

const SUITE_ICONS = [Wrench, CalendarClock, KeyRound, SlidersHorizontal];

export function ServicesPageView() {
  const { locale } = useLanguage();
  const c = SERVICES_COPY[locale];
  const [activeSuiteIndex, setActiveSuiteIndex] = useState(0);
  const currentSuite = c.suiteTabs[activeSuiteIndex] || c.suiteTabs[0];

  return (
    <>
      {/* SECTION 1: Sunlit 3D Clay Hero + Isometric Home Services Diorama */}
      <section
        id="services-overview"
        className="relative overflow-hidden bg-[#F7F5F0] pt-6 pb-10 sm:pt-8 sm:pb-12"
      >
        <IsometricSunlitBackdrop tone="orange" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
              {c.eyebrow}
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:leading-[1.08]">
              {c.heroTitle}
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {c.heroSubtitle}
            </p>

            {/* Request a Demo + Google Play Store Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1.5">
              <Link
                href="/contact?type=partner&role=Service+Provider"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                {c.demoBtn}
              </Link>

              <a
                href={SITE_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.getItOn} ${c.googlePlay}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-[#0F172A] shadow-2xs transition-colors hover:border-[var(--brand-orange)] hover:bg-[#FFF9F4]"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#00D2FF"
                    d="M3.6 2.1c-.4.4-.6 1-.6 1.7v16.4c0 .7.2 1.3.6 1.7l.1.1 9.2-9.2v-.2L3.7 2l-.1.1z"
                  />
                  <path
                    fill="#00F076"
                    d="M16 15.8l-3.1-3.1v-.2L16 9.4l.1.1 3.6 2.1c1 .6 1 1.6 0 2.2l-3.6 2.1-.1-.1z"
                  />
                  <path
                    fill="#FF3A44"
                    d="M16.1 15.9L12.9 12.7 3.6 22c.3.4.9.4 1.6 0l10.9-6.1z"
                  />
                  <path
                    fill="#FFC900"
                    d="M16.1 9.3L5.2 3.2c-.7-.4-1.3-.3-1.6 0l9.3 9.3 3.2-3.2z"
                  />
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                    {c.getItOn}
                  </span>
                  <span className="mt-0.5 text-xs font-extrabold tracking-tight text-[#0F172A]">
                    {c.googlePlay}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* 3D Sunlit Services Workshop Diorama <-> Real App Screens */}
          <Solution3DHeroStage
            dioramaSrc="/images/3d/services-workshop-3d.jpg"
            dioramaAlt="SmartGali 3D Isometric Home Services & Verified Toolkit Hub"
            accent="orange"
            floatingTitle={c.floatingBadgeTitle}
            floatingDesc={c.floatingBadgeDesc}
            floatingTag={c.floatingBadgeTag}
            coinLabel="30D"
            conveyorLabel="Verified Electrician · Plumber · AC Pro · 4-Digit Doorstep PIN"
            leftPhoneSrc="/images/services-screens/resident-1-marketplace.jpg"
            leftPhoneAlt="SmartGali Nearby Services Marketplace"
            rightPhoneSrc="/images/services-screens/resident-2-details.jpg"
            rightPhoneAlt="SmartGali Service Details & Warranty Assurance"
          />
        </div>
      </section>

      {/* SECTION 2: 4-Card Trust & Differentiation Strip */}
      <section
        id="services-categories"
        className="border-y border-slate-200/80 bg-[#F9FAFB] py-8 sm:py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
              {c.whyHeading}
            </h2>
            <ShieldCheck className="hidden sm:block h-5 w-5 text-[var(--brand-green)] shrink-0" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.metrics.map((m, idx) => (
              <div
                key={m.figure}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs"
              >
                <div
                  className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
                    idx % 2 === 0
                      ? "text-[#0F172A]"
                      : "text-[var(--brand-orange)]"
                  }`}
                >
                  {m.figure}
                </div>
                <p className="mt-2 text-xs sm:text-sm font-medium leading-snug text-slate-600">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 (NEW): Everything Home Services Need — Clean 4-Tab Interactive Module Bar */}
      <section className="bg-white py-9 sm:py-11 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
            {c.suiteTitleLine1}
            <br />
            {c.suiteTitleLine2}
          </h2>

          {/* Clean 4 Horizontal Tabs With Crisp Bottom Indicator Line */}
          <div
            role="tablist"
            aria-label="SmartGali service capabilities"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200"
          >
            {c.suiteTabs.map((tab, idx) => {
              const Icon = SUITE_ICONS[idx % SUITE_ICONS.length];
              const isActive = idx === activeSuiteIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSuiteIndex(idx)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-4 text-left transition-all border-b-2 -mb-px cursor-pointer",
                    isActive
                      ? "border-[#0F172A] text-[#0F172A]"
                      : "border-transparent text-slate-500 hover:text-[#0F172A]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isActive
                        ? "bg-[#0F172A] text-white shadow-xs"
                        : "bg-slate-100 text-slate-500"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs sm:text-sm font-bold leading-tight">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Crisp Active Suite Panel */}
          <div className="rounded-2xl border border-orange-100/90 bg-gradient-to-r from-[#FFF7F0] via-white to-[#EFFBF4] p-5 sm:p-7">
            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  {currentSuite.headline}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {currentSuite.description}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 gap-2 sm:pl-4 sm:border-l sm:border-slate-200/80">
                {currentSuite.highlights.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F172A]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-green)]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (NEW): Happy Resident With Phone & Service Booking Card Left + Story Right */}
      <section className="bg-[#FAF9F6] py-10 sm:py-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Happy Resident Holding Smartphone + Floating Service Booking Card */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px]">
                <div className="relative h-[340px] sm:h-[390px] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#DDF1FE] via-[#EDF8F3] to-[#FFF2E5] shadow-sm">
                  <Image
                    src="/images/problem-solution/resident-cutout.png"
                    alt="Happy resident smiling while booking SmartGali home services on phone"
                    fill
                    className="object-contain object-bottom pt-4"
                  />
                </div>

                {/* Overlapping Clean Notification Card (Matching Screenshot Style in Brand Colors) */}
                <div className="relative z-10 -mt-12 mx-3 sm:mx-0 sm:-ml-6 sm:w-[410px] rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-4 shadow-[0_20px_45px_-12px_rgba(15,23,42,0.18)] flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4EB] border border-orange-200 p-1.5">
                    <Image
                      src="/images/logo-mark.png"
                      alt="SmartGali"
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                      {c.happyCardTitle}
                    </div>
                    <p className="truncate text-[11px] sm:text-xs font-medium text-slate-500">
                      {c.happyCardSub}
                    </p>
                  </div>
                  <a
                    href={SITE_CONFIG.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-xl bg-[var(--brand-orange)] px-3 py-2 text-[11px] font-extrabold text-white shadow-xs hover:brightness-95 transition-all"
                  >
                    {c.happyCardBtn}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Clean Narrative + Subtle Tinted Callout */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.happyTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.happyDesc}
              </p>

              <div className="rounded-2xl border border-orange-200/70 bg-gradient-to-b from-white to-[#FFF3E8] p-5 text-xs sm:text-sm leading-relaxed text-slate-700 shadow-2xs">
                {c.happyCallout}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Visual 2x2 Provider Dashboard Left + Clear Copy Right */}
      <section id="services-preview" className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-orange-100/80 bg-gradient-to-br from-[#FFF3E8] via-[#FFFCF9] to-[#EAF9F0] p-5 sm:p-7">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {[
                    {
                      src: "/images/services-screens/provider-5-my-services.png",
                      alt: "Manage active & paused services",
                    },
                    {
                      src: "/images/services-screens/provider-6-pricing.png",
                      alt: "Configure base rate & visit timing",
                    },
                    {
                      src: "/images/services-screens/provider-7-coverage.jpg",
                      alt: "Choose nearby public streets or societies",
                    },
                    {
                      src: "/images/services-screens/provider-8-packages.png",
                      alt: "Create Standard & Premium service packages",
                    },
                  ].map((screen, idx) => (
                    <div
                      key={screen.src}
                      className={`overflow-hidden rounded-2xl bg-white p-1.5 shadow-md transition-transform duration-300 hover:-translate-y-1 ${
                        idx % 2 === 1 ? "sm:translate-y-4" : ""
                      }`}
                    >
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={320}
                        height={640}
                        className="h-64 sm:h-[300px] w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.providerTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.providerP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.providerP2}
              </p>

              <ul className="space-y-2 pt-1">
                {c.providerBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-green)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Clear Copy Left + Real Dual Resident Experience Right */}
      <section
        id="services-safety"
        className="border-t border-slate-200/80 bg-[#FAF9F6] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.residentTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.residentP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.residentP2}
              </p>

              <div className="pt-1">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-orange)] hover:text-[#C2410C] transition-colors"
                >
                  <span>{c.residentLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-[2rem] border border-emerald-100/80 bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF9] to-[#FFF2E5] px-5 py-7 sm:px-10 sm:py-9">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
                  <div className="w-[210px] sm:w-[248px] overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:-translate-y-1">
                    <Image
                      src="/images/services-screens/resident-3-packages.png"
                      alt="Choose Standard, Gold or Premium service package"
                      width={380}
                      height={760}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="w-[210px] sm:w-[248px] sm:translate-y-5 overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:translate-y-3">
                    <Image
                      src="/images/services-screens/resident-4-review.png"
                      alt="Share quick English & Hindi service rating"
                      width={380}
                      height={760}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Complete Audited Flutter Services & Partner KYC Capabilities */}
      <FlutterModuleAuditGrid
        id="services-full-suite"
        eyebrow={SERVICES_AUDITED_SUITE.eyebrow}
        heading={SERVICES_AUDITED_SUITE.heading}
        subheading={SERVICES_AUDITED_SUITE.subheading}
        items={SERVICES_AUDITED_SUITE.items}
        accent="orange"
      />

      {/* SECTION 8: Enterprise CTA With App Download & Demo */}
      <EnterpriseCTA title={c.ctaTitle} subtitle={c.ctaSubtitle} />
    </>
  );
}
