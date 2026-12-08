"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MessageCircle,
  ShieldCheck,
  Store,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";
import { WorkflowTimeline } from "@/components/workflows/WorkflowTimeline";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";
import {
  IsometricSunlitBackdrop,
  Solution3DHeroStage,
} from "@/components/shared/Clay3DPrimitives";
import { FlutterModuleAuditGrid } from "@/components/shared/FlutterModuleAuditGrid";
import { CROSS_APP_AUDITED_SUITE } from "@/data/i18n/flutterModules";
import { cn } from "@/lib/utils";

interface SuiteTabItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

interface HowItWorksEditorialCopy {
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
  journeyHeading: string;
  journeySub: string;
  trustTitle: string;
  trustP1: string;
  trustP2: string;
  trustLink: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const HOW_COPY: Record<Locale, HowItWorksEditorialCopy> = {
  en: {
    eyebrow: "HOW SMARTGALI WORKS → EVERYDAY NEIGHBOURHOOD FLOW",
    heroTitle: "Everything in your gali, connected simply",
    heroSubtitle:
      "No switching between messy chat groups or unknown phone numbers. See how families, local shop owners, service experts and societies work together effortlessly on one app.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "Har Gali Smart",
    floatingBadgeDesc: "Residents · Shops · Pros · Societies",
    floatingBadgeTag: "4-In-1 App",
    whyHeading: "Four simple steps from joining your street to daily peace of mind",
    metrics: [
      {
        figure: "Verify",
        label: "Confirm your street or apartment unit just once",
      },
      {
        figure: "Discover",
        label: "See genuine shops, services & events nearby",
      },
      {
        figure: "Connect",
        label: "Order groceries, book repairs & chat directly",
      },
      {
        figure: "Safe PIN",
        label: "Confirm arrivals with your 4-digit Safety PIN",
      },
    ],
    suiteTitleLine1: "Every part of neighbourhood life.",
    suiteTitleLine2: "All in one flow.",
    suiteTabs: [
      {
        id: "discover",
        label: "Local Discovery",
        headline: "See everything happening right around your street",
        description:
          "Browse verified local news, festive mohalla events, nearby kirana shops and trusted technicians matched strictly to your own locality.",
        highlights: [
          "Street & society matched updates",
          "Zero noise from across town",
          "One home screen for daily life",
        ],
      },
      {
        id: "commerce",
        label: "Shops & Home Help",
        headline: "Order daily essentials and book repairs in taps",
        description:
          "Compare nearby shops and home service packages upfront, select convenient delivery or visit hours and track live progress.",
        highlights: [
          "Home delivery or counter pickup",
          "Fixed service slots & warranty",
          "Pay online or Cash on Delivery",
        ],
      },
      {
        id: "chat",
        label: "Neighbourhood Chat",
        headline: "Friendly 1:1 & community chat without leaking numbers",
        description:
          "Message shopkeepers about stock, check in with booked repair pros, or participate in society polls cleanly inside SmartGali.",
        highlights: [
          "Private spam-free conversations",
          "Share repair photos or lists",
          "Instant notification updates",
        ],
      },
      {
        id: "society",
        label: "Society & Gate Safety",
        headline: "Digital notices, visitor approvals & smart parking",
        description:
          "Apartment committees broadcast circular notices, residents approve visitors from their phone, and guards welcome verified pros smoothly.",
        highlights: [
          "One-tap gate visitor approval",
          "Shared society polls & notices",
          "Digital parking & helper logs",
        ],
      },
    ],
    happyTitle: "Calm everyday living for families and busy societies",
    happyDesc:
      "Approve a grocery delivery at the gate, message your corner medical store, or schedule an electrician visit — every daily task moves cleanly without stress.",
    happyCallout:
      "Every resident, shop owner, service expert and society committee sees clear tools made specifically for their daily role — while staying connected on one shared local network.",
    happyCardTitle: "SmartGali Society & Home",
    happyCardSub: "Gate visitor approved · Grocery order out for delivery",
    happyCardBtn: "OPEN IN APP",
    journeyHeading: "Walk Through Each Role's Journey Step by Step",
    journeySub:
      "Select Resident, Business Owner, Service Partner or Society Admin below and click any stage to preview what happens.",
    trustTitle: "Built on everyday community trust",
    trustP1:
      "Your street should feel connected, welcoming and safe. By combining genuine member verification, honest local reviews and our 4-digit doorstep Safety PIN, SmartGali keeps daily errands effortless.",
    trustP2:
      "Neighbours stay close, local shopkeepers retain nearby families, and apartment committees keep everything organized with zero paper clutter.",
    trustLink: "Read the full SmartGali story",
    ctaTitle: "See how SmartGali fits your neighbourhood or apartment society.",
    ctaSubtitle:
      "Download the SmartGali app or schedule a quick guided walkthrough for your community.",
  },
  hi: {
    eyebrow: "SMARTGALI कैसे काम करता है → मोहल्ले की आसान प्रक्रिया",
    heroTitle: "आपकी पूरी गली, सरल तरीके से एक साथ जुड़ी",
    heroSubtitle:
      "बिखरे चैट ग्रुप या अनजान फ़ोन नंबरों की झंझट छोड़ें। जानें कि परिवार, स्थानीय दुकानदार, कारीगर और सोसाइटी एक ही ऐप पर कैसे आसानी से साथ काम करते हैं।",
    demoBtn: "डेमो बुक करें",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "हर गली स्मार्ट",
    floatingBadgeDesc: "परिवार · दुकानें · कारीगर · सोसाइटी",
    floatingBadgeTag: "4-इन-1 ऐप",
    whyHeading: "मोहल्ले से जुड़ने से लेकर सुरक्षित सेवा तक चार सरल कदम",
    metrics: [
      {
        figure: "सत्यापित",
        label: "एक बार अपना मोहल्ला या फ़्लैट पता कन्फर्म करें",
      },
      {
        figure: "खोजें",
        label: "अपने आस-पास की असली दुकानें, कारीगर और इवेंट देखें",
      },
      {
        figure: "जुड़ें",
        label: "सामान मंगाएं, रिपेयर बुक करें और सीधे चैट करें",
      },
      {
        figure: "सेफ़्टी PIN",
        label: "4-अंकों के PIN से दरवाज़े पर सुरक्षित विज़िट पाएं",
      },
    ],
    suiteTitleLine1: "मोहल्ले के जीवन का हर ज़रूरी हिस्सा।",
    suiteTitleLine2: "एक सरल प्रवाह में।",
    suiteTabs: [
      {
        id: "discover",
        label: "स्थानीय खोज",
        headline: "अपने आस-पास होने वाली हर ज़रूरी बात एक जगह देखें",
        description:
          "अपने मोहल्ले से जुड़े समाचार, कार्यक्रम, किराना दुकानें और सत्यापित कारीगर केवल अपने क्षेत्र के भीतर देखें।",
        highlights: [
          "आपके पते के अनुसार सही जानकारी",
          "बाहरी शोर और स्पैम से पूरी तरह दूर",
          "रोज़मर्रा के लिए एक साफ़ होम स्क्रीन",
        ],
      },
      {
        id: "commerce",
        label: "दुकानें और होम सर्विस",
        headline: "कुछ ही सेकंड में सामान ऑर्डर और रिपेयर बुक करें",
        description:
          "पास की दुकानों और सर्विस पैकेज की साफ़ कीमतें देखें, डिलीवरी या विज़िट का समय चुनें और लाइव स्थिति ट्रैक करें।",
        highlights: [
          "होम डिलीवरी या काउंटर पिकअप",
          "तय समय स्लॉट और कार्य वारंटी",
          "ऑनलाइन या कैश ऑन डिलीवरी विकल्प",
        ],
      },
      {
        id: "chat",
        label: "मोहल्ला चैट",
        headline: "फ़ोन नंबर साझा किए बिना सुरक्षित सीधी बातचीत",
        description:
          "सामान पूछने के लिए दुकानदार को संदेश भेजें, कारीगर से समय तय करें या सोसाइटी मतदान में तुरंत भाग लें।",
        highlights: [
          "निजी और स्पैम-मुक्त चैट रूम्स",
          "फ़ोटो या सामान की सूची साझा करें",
          "तुरंत लाइव अपडेट नोटिफ़िकेशन",
        ],
      },
      {
        id: "society",
        label: "सोसाइटी और गेट सुरक्षा",
        headline: "डिजिटल नोटिस, गेट पास और स्मार्ट पार्किंग",
        description:
          "सोसाइटी कमेटी नोटिस भेजे, परिवार फ़ोन से विज़िटर को अनुमति दें और गार्ड्स सत्यापित पार्टनर्स को तेज़ी से अंदर आने दें।",
        highlights: [
          "एक टैप में विज़िटर गेट अप्रूवल",
          "साझा सोसाइटी नोटिस और पोल",
          "डिजिटल पार्किंग व स्टाफ़ रिकॉर्ड",
        ],
      },
    ],
    happyTitle: "हर परिवार और व्यस्त सोसाइटी के लिए शांत दैनिक जीवन",
    happyDesc:
      "गेट पर डिलीवरी को अनुमति दें, मेडिकल स्टोर से चैट करें या इलेक्ट्रीशियन का समय तय करें — घर का हर काम बिना किसी तनाव के पूरा होता है।",
    happyCallout:
      "परिवार, दुकानदार, कारीगर और सोसाइटी एडमिन — हर किसी को अपनी ज़रूरत के अनुसार साफ़ विकल्प मिलते हैं और सभी एक साझा नेटवर्क पर जुड़े रहते हैं।",
    happyCardTitle: "SmartGali सोसाइटी और होम",
    happyCardSub: "गेट विज़िटर स्वीकृत · किराना ऑर्डर डिलीवरी पर है",
    happyCardBtn: "ऐप खोलें",
    journeyHeading: "हर भूमिका की यात्रा चरण-दर-चरण लाइव देखें",
    journeySub:
      "नीचे से निवासी, दुकानदार, सर्विस पार्टनर या सोसाइटी एडमिन चुनें और हर चरण पर क्लिक करके अनुभव देखें।",
    trustTitle: "दैनिक सामुदायिक भरोसे पर आधारित",
    trustP1:
      "सच्ची पहचान जांच, ईमानदार स्थानीय रिव्यू और 4-अंकों के डोरस्टेप सेफ़्टी PIN के साथ SmartGali हर रोज़ के कामों को सुरक्षित और सहज बनाता है।",
    trustP2:
      "पड़ोसी जुड़े रहते हैं, स्थानीय दुकानदार अपने आस-पास के परिवारों की सेवा करते हैं और सोसाइटी काम बिना कागज़ी झंझट के चलते हैं।",
    trustLink: "SmartGali की पूरी कहानी पढ़ें",
    ctaTitle: "जानें SmartGali आपके मोहल्ले या सोसाइटी के लिए कैसे काम करता है।",
    ctaSubtitle:
      "SmartGali ऐप डाउनलोड करें या अपनी सोसाइटी व टीम के लिए एक आसान डेमो बुक करें।",
  },
  hinglish: {
    eyebrow: "HOW SMARTGALI WORKS → EVERYDAY NEIGHBOURHOOD FLOW",
    heroTitle: "Aapki poori gali, ek simple flow mein judi hui",
    heroSubtitle:
      "Scattered WhatsApp groups aur unknown calls ko chhodein. Dekhein kaise families, local shops, experts aur societies ek hi app par aasani se saath chalte hain.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "Har Gali Smart",
    floatingBadgeDesc: "Families · Shops · Pros · Societies",
    floatingBadgeTag: "4-In-1 App",
    whyHeading: "Street se judne se safe doorstep delivery tak 4 aasaan steps",
    metrics: [
      {
        figure: "Verify",
        label: "Ek baar apni street ya flat details confirm karein",
      },
      {
        figure: "Discover",
        label: "Aas-paas ke verified shops, experts aur events dekhein",
      },
      {
        figure: "Connect",
        label: "Grocery order karein, repair book karein & direct chat",
      },
      {
        figure: "Safe PIN",
        label: "Doorstep par 4-digit Safety PIN se work start karwayein",
      },
    ],
    suiteTitleLine1: "Mohalle ke rozmarra ka har kaam.",
    suiteTitleLine2: "Ek hi clean flow mein.",
    suiteTabs: [
      {
        id: "discover",
        label: "Local Discovery",
        headline: "Apne aas-paas ki har zaroori update ek jagah dekhein",
        description:
          "Verified local khabar, mohalla events, paas ke kirana stores aur bharosemand technicians dekhein jo sirf aapke area ke hon.",
        highlights: [
          "Street aur society matched updates",
          "Door ke shahar ka koi shor nahi",
          "Rozmarra ke liye ek clean home screen",
        ],
      },
      {
        id: "commerce",
        label: "Shops & Services",
        headline: "Seconds mein rashan order karein aur home repair book karein",
        description:
          "Nearby stores aur service packages ke pakke rates dekhein, pasand ka delivery ya visit slot chunein aur live status track karein.",
        highlights: [
          "Home delivery ya shop pickup options",
          "Fixed service slots & assurance",
          "Online pay karein ya Cash on Delivery",
        ],
      },
      {
        id: "chat",
        label: "Neighbourhood Chat",
        headline: "Personal number share kiye bina direct aur safe chat",
        description:
          "Dukaandaar se stock poochein, repair pro se time confirm karein ya society polls mein seedha hissa lein.",
        highlights: [
          "Private aur spam-free conversations",
          "Repair photos ya list aasani se bhejein",
          "Instant real-time alert notifications",
        ],
      },
      {
        id: "society",
        label: "Society & Gate Safety",
        headline: "Digital notices, visitor gate entry aur smart parking",
        description:
          "Society committees notices bhejti hain, families phone se visitor approve karti hain aur guards verified pros ko gate par check karte hain.",
        highlights: [
          "One-tap visitor gate approval",
          "Official RWA polls & circular archive",
          "Digital parking & helper check-ins",
        ],
      },
    ],
    happyTitle: "Har family aur busy society ke liye tension-free zindagi",
    happyDesc:
      "Gate par delivery approve karein, corner medical store par message karein ya electrician visit book karein — roz ke sabhi kaam bina tension ke poore hote hain.",
    happyCallout:
      "Har resident, shopkeeper, service expert aur RWA admin ko unke kaam ke mutabik easy screen milti hai — sabhi ek trusted neighbourhood network par connected.",
    happyCardTitle: "SmartGali Society & Home",
    happyCardSub: "Gate visitor approved · Kirana order out for delivery",
    happyCardBtn: "OPEN IN APP",
    journeyHeading: "Har Role Ka Step-by-Step Experience Live Dekhein",
    journeySub:
      "Neeche Resident, Business Owner, Service Partner ya Society Admin choose karein aur har stage par click karke flow inspect karein.",
    trustTitle: "Rozmarra ke bharose par bana platform",
    trustP1:
      "Aapki gali judi hui aur safe honi chahiye. Real verification, imandar local reviews aur 4-digit doorstep Safety PIN ke saath SmartGali har kaam ko simple rakhta hai.",
    trustP2:
      "Padosi paas rehte hain, corner dukaanein aas-paas ke families se judi rehti hain aur society management paper-free rehta hai.",
    trustLink: "SmartGali ki poori kahani padhein",
    ctaTitle: "Dekhein SmartGali aapki gali aur society ke liye kaise kaam karta hai.",
    ctaSubtitle:
      "SmartGali app download karein ya apni community ke liye ek simple walkthrough book karein.",
  },
};

const SUITE_ICONS = [Compass, Store, MessageCircle, Building2];

export function HowItWorksPageView() {
  const { locale } = useLanguage();
  const c = HOW_COPY[locale];
  const [activeSuiteIndex, setActiveSuiteIndex] = useState(0);
  const currentSuite = c.suiteTabs[activeSuiteIndex] || c.suiteTabs[0];

  return (
    <>
      {/* SECTION 1: Sunlit 3D Clay Hero + Interactive SmartGali Neighbourhood Diorama */}
      <section
        id="how-overview"
        className="relative overflow-hidden bg-[#F7F5F0] pt-6 pb-10 sm:pt-8 sm:pb-12"
      >
        <IsometricSunlitBackdrop tone="warm" />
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
                href="/contact"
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

          {/* 3D Sunlit Neighbourhood Dioramas <-> Real Home & Society Screens */}
          <Solution3DHeroStage
            dioramaSrc="/images/3d/business-store-3d.jpg"
            dioramaAlt="SmartGali 3D Isometric Neighbourhood Storefront Flow"
            dioramaScenes={[
              {
                id: "shops",
                label: "Local Shops",
                src: "/images/3d/business-store-3d.jpg",
                alt: "SmartGali 3D Isometric Local Shop & Parcel Flow",
              },
              {
                id: "services",
                label: "Home Services",
                src: "/images/3d/services-workshop-3d.jpg",
                alt: "SmartGali 3D Isometric Home Care & Service Hub",
              },
              {
                id: "society",
                label: "Society Gate",
                src: "/images/3d/society-gate-3d.jpg",
                alt: "SmartGali 3D Isometric Gated Housing Society & Parking",
              },
            ]}
            accent="orange"
            floatingTitle={c.floatingBadgeTitle}
            floatingDesc={c.floatingBadgeDesc}
            floatingTag={c.floatingBadgeTag}
            coinLabel="4-IN-1"
            conveyorLabel="Verify Street -> Discover Shops -> Book Pros -> 4-Digit Safety PIN"
            leftPhoneSrc="/images/hero-reel/screen-1-home.jpg"
            leftPhoneAlt="SmartGali Unified Home Screen"
            rightPhoneSrc="/images/hero-reel/screen-4-society.png"
            rightPhoneAlt="SmartGali Society Security Committee Console"
          />
        </div>
      </section>

      {/* SECTION 2: 4-Step Flow Summary */}
      <section
        id="how-steps"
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

      {/* SECTION 3: 4-Tab Interactive Neighbourhood Suite */}
      <section className="bg-white py-9 sm:py-11 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
            {c.suiteTitleLine1}
            <br />
            {c.suiteTitleLine2}
          </h2>

          <div
            role="tablist"
            aria-label="SmartGali everyday workflow pillars"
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

      {/* SECTION 4: Happy Resident Using Phone & Notification Overlay Left + Narrative Right */}
      <section className="bg-[#FAF9F6] py-10 sm:py-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px]">
                <div className="relative h-[340px] sm:h-[390px] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#DDF1FE] via-[#EDF8F3] to-[#FFF2E5] shadow-sm">
                  <Image
                    src="/images/problem-solution/society-lady-cutout.png"
                    alt="Happy resident approving gate entry & shop delivery on SmartGali"
                    fill
                    className="object-contain object-bottom pt-4"
                  />
                </div>

                {/* Overlapping SmartGali Notification Card */}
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

      {/* SECTION 5: Retained Interactive Role Journey Explorer (Logo Colored & Branded!) */}
      <section
        id="how-interactive"
        className="py-10 sm:py-12 bg-gradient-to-b from-white to-[#FFF7F0]/55 border-b border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {c.journeyHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{c.journeySub}</p>
          </div>

          <WorkflowTimeline />
        </div>
      </section>

      {/* SECTION 6: Trust Story Left + Dual Community Chat & Review Screens Right */}
      <section id="how-trust" className="bg-[#FAF9F6] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.trustTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.trustP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.trustP2}
              </p>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-green)] hover:text-[#15803D] transition-colors"
                >
                  <span>{c.trustLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-[2rem] border border-emerald-100/80 bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF9] to-[#FFF2E5] px-5 py-7 sm:px-10 sm:py-9">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
                  <div className="w-[210px] sm:w-[248px] overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:-translate-y-1">
                    <Image
                      src="/images/hero-reel/screen-5-chats.png"
                      alt="SmartGali Direct Neighbourhood Messages"
                      width={380}
                      height={760}
                      className="h-auto w-full object-contain scale-[1.03]"
                    />
                  </div>

                  <div className="w-[210px] sm:w-[248px] sm:translate-y-5 overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:translate-y-3">
                    <Image
                      src="/images/services-screens/resident-4-review.png"
                      alt="Verified Local Ratings & Feedback"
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

      {/* SECTION 7: Complete Audited Shared Flutter App Capabilities */}
      <FlutterModuleAuditGrid
        id="how-all-modules"
        eyebrow={CROSS_APP_AUDITED_SUITE.eyebrow}
        heading={CROSS_APP_AUDITED_SUITE.heading}
        subheading={CROSS_APP_AUDITED_SUITE.subheading}
        items={CROSS_APP_AUDITED_SUITE.items}
        accent="orange"
      />

      {/* SECTION 8: Enterprise CTA */}
      <div id="how-cta">
        <EnterpriseCTA title={c.ctaTitle} subtitle={c.ctaSubtitle} />
      </div>
    </>
  );
}
