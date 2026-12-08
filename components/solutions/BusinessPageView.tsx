"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Store,
  Tag,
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
import { BUSINESS_AUDITED_SUITE } from "@/data/i18n/flutterModules";
import { cn } from "@/lib/utils";

interface SuiteTabItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

interface BusinessEditorialCopy {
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
  ownerTitle: string;
  ownerP1: string;
  ownerP2: string;
  ownerBullets: string[];
  residentTitle: string;
  residentP1: string;
  residentP2: string;
  residentLink: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const BUSINESS_COPY: Record<Locale, BusinessEditorialCopy> = {
  en: {
    eyebrow: "SMARTGALI BUSINESS → LOCAL SHOPS & NEIGHBOURHOOD FAMILIES",
    heroTitle: "Your local shop on every nearby phone",
    heroSubtitle:
      "Connect kirana stores, medical shops, bakeries, hardware stores and boutiques directly with nearby families — clear catalogs, home delivery or pickup, and zero distant competition.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Storefront",
    floatingBadgeDesc: "Support Local · Open Now & Verified",
    floatingBadgeTag: "Delivery & Pickup",
    whyHeading: "Why local shopkeepers prefer SmartGali over noisy listings",
    metrics: [
      {
        figure: "Local",
        label: "Visible first to families living around your street",
      },
      {
        figure: "2 Ways",
        label: "Home delivery or quick counter pickup — your choice",
      },
      {
        figure: "Monthly",
        label: "Easy store offers & coupons to win repeat orders",
      },
      {
        figure: "Direct",
        label: "Customers Call, Chat or WhatsApp your shop easily",
      },
    ],
    suiteTitleLine1: "Everything your local shop needs.",
    suiteTitleLine2: "All in one place.",
    suiteTabs: [
      {
        id: "storefront",
        label: "Digital Storefront",
        headline: "Turn your neighbourhood shop into a trusted daily destination",
        description:
          "Show store hours, street address, pack sizes, daily prices and direct Call, Chat or WhatsApp buttons inside one clean profile.",
        highlights: [
          "Open Now & distance badges",
          "Pack size choices & Add to Cart",
          "Direct shopping enquiry option",
        ],
      },
      {
        id: "map",
        label: "Area Map & Search",
        headline: "Help nearby families discover what you deliver quickly",
        description:
          "Customers view deliverable stores across 2 km to 25 km on a live street map or filter immediately by trending local searches.",
        highlights: [
          "Live 2 km–25 km delivery check",
          "Open Now & nearest store filters",
          "Trending neighbourhood item tags",
        ],
      },
      {
        id: "offers",
        label: "Monthly Deals & Loyalty",
        headline: "Keep local shoppers returning with clear store coupons",
        description:
          "Launch storewide festive deals or item discounts with one-tap promo codes customers apply without calling repeatedly.",
        highlights: [
          "One-tap copyable offer codes",
          "Toggle store discounts anytime",
          "Build loyal monthly family buyers",
        ],
      },
      {
        id: "inventory",
        label: "Stock & Profit Control",
        headline: "Manage items, low-stock alerts & live previews effortlessly",
        description:
          "Monitor store views, customer enquiries, available stock warnings, private profit margins and preview every card before going live.",
        highlights: [
          "Low-stock alerts before items run out",
          "Private cost & profit view for owners",
          "Preview customer cards before publishing",
        ],
      },
    ],
    happyTitle: "Deliver local shopping experiences families trust",
    happyDesc:
      "Give nearby households the comfort of buying from trusted corner stores they know—paired with clear digital convenience, live stock visibility and friendly personal service.",
    happyCallout:
      "Upload items from your counter, turn festive offers on in one tap, check stock alerts before running low and reply to nearby customers directly on Chat or WhatsApp.",
    happyCardTitle: "SmartGali Local Business",
    happyCardSub: "New grocery order · Ready for home delivery",
    happyCardBtn: "OPEN IN APP",
    ownerTitle: "Manage products, stock & store offers cleanly",
    ownerP1:
      "Shopkeepers view daily profile views, customer enquiries, low-stock thresholds, private profit margins and active storewide offers right from one calm owner dashboard.",
    ownerP2:
      "Before putting any new item live, preview exactly what customers see—price, discount, stock count, pickup and delivery options—then publish in seconds.",
    ownerBullets: [
      "One-tap Add Product & Create Offer shortcuts",
      "Automatic low-stock alerts & margin view",
      "Choose home delivery or store pickup per item",
    ],
    residentTitle: "Make everyday local shopping fast & friendly",
    residentP1:
      "Families spot open stores around their street on an interactive map, filter by quick home delivery or pickup, and add items from familiar local shops.",
    residentP2:
      "Direct Call, Chat and WhatsApp options keep everyday shopping warm and personal—just like stepping up to your trusted corner counter.",
    residentLink: "Explore how local ordering works",
    ctaTitle: "Open your digital local shopfront on SmartGali today.",
    ctaSubtitle:
      "Download the SmartGali app or book a guided onboarding demo for your store.",
  },
  hi: {
    eyebrow: "SMARTGALI बिज़नेस → लोकल दुकानें और आस-पास के परिवार",
    heroTitle: "आपकी लोकल दुकान, हर पड़ोसी के फ़ोन पर",
    heroSubtitle:
      "किराना, मेडिकल, बेकरी, हार्डवेयर और हर स्थानीय दुकान को सीधे पास के परिवारों से जोड़ें — साफ़ दाम, होम डिलीवरी या पिकअप के साथ।",
    demoBtn: "डेमो बुक करें",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali डिजिटल दुकान",
    floatingBadgeDesc: "पास उपलब्ध · सत्यापित लोकल स्टोर",
    floatingBadgeTag: "डिलीवरी और पिकअप",
    whyHeading: "स्थानीय दुकानदार SmartGali को क्यों पसंद करते हैं",
    metrics: [
      {
        figure: "लोकल",
        label: "आपकी गली और क्षेत्र के परिवारों को सबसे पहले दिखें",
      },
      {
        figure: "2 तरीके",
        label: "होम डिलीवरी भेजें या काउंटर से तुरंत पिकअप दें",
      },
      {
        figure: "मासिक",
        label: "खास ऑफ़र और कूपन चलाकर पक्के ग्राहक बनाएं",
      },
      {
        figure: "सीधा",
        label: "ग्राहक सीधे कॉल, चैट या WhatsApp से जुड़ें",
      },
    ],
    suiteTitleLine1: "आपकी लोकल दुकान के लिए ज़रूरी हर सुविधा।",
    suiteTitleLine2: "एक ही भरोसेमंद जगह पर।",
    suiteTabs: [
      {
        id: "storefront",
        label: "डिजिटल स्टोरफ्रंट",
        headline: "अपनी दुकान को मोहल्ले की पहली ऑनलाइन पसंद बनाएं",
        description:
          "दुकान का समय, पता, पैक साइज, दाम और कॉल, चैट व WhatsApp बटन एक साफ़ प्रोफ़ाइल पर दिखाएं।",
        highlights: [
          "खुली दुकान और दूरी का बैज",
          "आसान पैक साइज व कार्ट बटन",
          "ग्राहक की सीधी पूछताछ सुविधा",
        ],
      },
      {
        id: "map",
        label: "मैप और स्मार्ट सर्च",
        headline: "पास के परिवारों को आपकी डिलीवरी आसानी से दिखे",
        description:
          "ग्राहक लाइव मैप पर 2 किमी से 25 किमी के भीतर डिलीवरी करने वाली दुकानें देख और खोज सकते हैं।",
        highlights: [
          "लाइव दूरी और डिलीवरी जांच",
          "अभी खुली व नज़दीकी फ़िल्टर",
          "ट्रेंडिंग सामान के आसान सुझाव",
        ],
      },
      {
        id: "offers",
        label: "ऑफ़र और नियमित ग्राहक",
        headline: "मासिक छूट और कूपन से ग्राहक बार-बार लौटें",
        description:
          "त्योहारी कूपन और पूरे स्टोर की छूट शुरू करें जिन्हें ग्राहक एक क्लिक में कॉपी करके इस्तेमाल करें।",
        highlights: [
          "एक क्लिक में ऑफ़र कोड कॉपी",
          "पूरे स्टोर की छूट कभी भी ऑन/ऑफ़",
          "पक्के मासिक ग्राहक बनाएं",
        ],
      },
      {
        id: "inventory",
        label: "स्टॉक और मुनाफ़ा नियंत्रण",
        headline: "सामान का स्टॉक और लाइव झलक आसानी से संभालें",
        description:
          "दुकान के व्यू, ग्राहक पूछताछ, कम स्टॉक अलर्ट और निजी मुनाफ़ा जानकारी देखें तथा पब्लिश करने से पहले कार्ड जांचें।",
        highlights: [
          "स्टॉक खत्म होने से पहले अलर्ट",
          "केवल मालिक के लिए निजी बचत दृश्य",
          "पब्लिश से पहले ग्राहक कार्ड प्रीव्यू",
        ],
      },
    ],
    happyTitle: "ऐसा स्थानीय खरीदारी अनुभव जिस पर परिवार भरोसा करें",
    happyDesc:
      "मोहल्ले के परिवारों को अपनी जानी-पहचानी दुकान से डिजिटल सुविधा के साथ खरीदारी करने का भरोसा दें — साफ़ स्टॉक और अपनापन भरे संवाद के साथ।",
    happyCallout:
      "काउंटर से ही नए उत्पाद जोड़ें, एक बटन से छूट चालू करें, कम स्टॉक का अलर्ट देखें और ग्राहकों को चैट या WhatsApp पर तुरंत जवाब दें।",
    happyCardTitle: "SmartGali लोकल बिज़नेस",
    happyCardSub: "नया किराना ऑर्डर · होम डिलीवरी के लिए तैयार",
    happyCardBtn: "ऐप में खोलें",
    ownerTitle: "सामान, स्टॉक और दुकान के ऑफ़र आसानी से संभालें",
    ownerP1:
      "दुकानदार एक ही साफ़ डैशबोर्ड पर रोज़ के व्यू, ग्राहक पूछताछ, कम स्टॉक अलर्ट, मुनाफ़ा और सक्रिय ऑफ़र देख सकते हैं।",
    ownerP2:
      "कोई भी सामान लाइव करने से पहले ठीक वही कार्ड देखें जो ग्राहक को दिखेगा — दाम, छूट, स्टॉक और डिलीवरी विकल्प — और तुरंत पब्लिश करें।",
    ownerBullets: [
      "एक क्लिक में नया सामान और ऑफ़र जोड़ें",
      "कम स्टॉक अलर्ट और निजी मुनाफ़ा जानकारी",
      "हर आइटम पर डिलीवरी या पिकअप अलग चुनें",
    ],
    residentTitle: "रोज़मर्रा की स्थानीय खरीदारी को तेज़ और आसान बनाएं",
    residentP1:
      "परिवार लाइव मैप पर अपने पास की खुली दुकानें देखते हैं, डिलीवरी या पिकअप चुनते हैं और भरोसेमंद दुकानों से तुरंत सामान मंगाते हैं।",
    residentP2:
      "सीधी कॉल, चैट और WhatsApp सुविधा स्थानीय खरीदारी को पहले जितना ही सरल और भरोसेमंद रखती है।",
    residentLink: "जानें स्थानीय ऑर्डर कैसे काम करता है",
    ctaTitle: "आज ही SmartGali पर अपनी लोकल दुकान ऑनलाइन शुरू करें।",
    ctaSubtitle:
      "SmartGali ऐप डाउनलोड करें या अपनी दुकान जोड़ने के लिए आसान डेमो बुक करें।",
  },
  hinglish: {
    eyebrow: "SMARTGALI BUSINESS → LOCAL SHOPS & NEIGHBOURHOOD FAMILIES",
    heroTitle: "Aapki local dukaan, har padosi ke phone par",
    heroSubtitle:
      "Kirana stores, pharmacies, bakeries, hardware shops aur boutiques ko seedha aas-paas ke families se jodein — saaf items, delivery ya store pickup ke saath.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Storefront",
    floatingBadgeDesc: "Support Local · Open Now & Verified",
    floatingBadgeTag: "Delivery & Pickup",
    whyHeading: "Kyun local shopkeepers SmartGali par bharosa karte hain",
    metrics: [
      {
        figure: "Local",
        label: "Aapki gali aur area ke families ko sabse pehle dikhein",
      },
      {
        figure: "2 Ways",
        label: "Home delivery ya counter pickup — aapki marzi",
      },
      {
        figure: "Monthly",
        label: "Offers aur coupons se repeat customers badhayein",
      },
      {
        figure: "Direct",
        label: "Customers Call, Chat ya WhatsApp se seedha judein",
      },
    ],
    suiteTitleLine1: "Aapki local shop ke liye zaroori sab kuch.",
    suiteTitleLine2: "Ek hi bharosemand jagah par.",
    suiteTabs: [
      {
        id: "storefront",
        label: "Digital Storefront",
        headline: "Apni dukaan ko mohalle ki pehli pasand banayein",
        description:
          "Shop timings, address, pack sizes, daily rates aur Call, Chat ya WhatsApp buttons ek clean profile par dikhayein.",
        highlights: [
          "Open Now aur distance info",
          "Pack size choose & Add to Cart",
          "Seedha shopping enquiry option",
        ],
      },
      {
        id: "map",
        label: "Map & Smart Search",
        headline: "Paas ke families ko aapki delivery aasani se dikhe",
        description:
          "Customers live area map par 2 km se 25 km mein deliverable shops dekh sakte hain ya trending items search kar sakte hain.",
        highlights: [
          "Live 2 km–25 km delivery check",
          "Open Now aur nearest filters",
          "Trending local item suggestions",
        ],
      },
      {
        id: "offers",
        label: "Offers & Loyalty",
        headline: "Monthly deals aur coupons se customers wapas aayein",
        description:
          "Festive coupons aur storewide discounts lagayein jinhe customers ek tap mein copy karke use kar sakein.",
        highlights: [
          "One-tap copyable offer codes",
          "Storewide discount live switch",
          "Regular monthly buyers banayein",
        ],
      },
      {
        id: "inventory",
        label: "Stock & Profit Control",
        headline: "Stock warnings aur live card preview aasani se chalayein",
        description:
          "Daily views, enquiries, kam stock alert, private profit margin aur customer card preview ek hi app mein dekhein.",
        highlights: [
          "Kam stock hone se pehle alert",
          "Private cost & profit sirf owner ke liye",
          "Publish karne se pehle real card preview",
        ],
      },
    ],
    happyTitle: "Aisa local shopping experience jise har family pasand kare",
    happyDesc:
      "Mohalle ke gharon ko apni jani-pehchani corner shop se digital suvidha ke saath kharidari karne ka bharosa dein — clear rates aur friendly service ke saath.",
    happyCallout:
      "Counter se hi naye items add karein, ek click mein offers chalu karein, low stock alert check karein aur customer ko Chat ya WhatsApp par turant jawab dein.",
    happyCardTitle: "SmartGali Local Business",
    happyCardSub: "Naya grocery order · Delivery ke liye ready",
    happyCardBtn: "OPEN IN APP",
    ownerTitle: "Products, stock aur offers aasani se manage karein",
    ownerP1:
      "Shop owners ek hi clean dashboard par views, enquiries, stock alerts, profit margins aur active store discounts easily track karte hain.",
    ownerP2:
      "Koi bhi naya item live karne se pehle bilkul wahi customer card preview karein jo buyers ko dikhega—phir seconds mein publish karein.",
    ownerBullets: [
      "One-tap Add Product & Create Offer shortcuts",
      "Automatic low-stock warnings & margin view",
      "Har item par delivery ya pickup set karein",
    ],
    residentTitle: "Rozmarra ki local shopping ko fast aur personal banayein",
    residentP1:
      "Families live map par apne aas-paas ki open shops dekhti hain, delivery ya pickup filter karti hain aur bharosemand stores se order karti hain.",
    residentP2:
      "Direct Call, Chat aur WhatsApp options pados ki dukaan se kharidari ko hamesha aasaan aur apnapan bhara rakhte hain.",
    residentLink: "Poori local shopping flow dekhein",
    ctaTitle: "Aaj hi SmartGali par apni local dukaan online shuru karein.",
    ctaSubtitle:
      "SmartGali app download karein ya apni shop onboard karne ke liye demo book karein.",
  },
};

const SUITE_ICONS = [Store, MapPin, Tag, BarChart3];

export function BusinessPageView() {
  const { locale } = useLanguage();
  const c = BUSINESS_COPY[locale];
  const [activeSuiteIndex, setActiveSuiteIndex] = useState(0);
  const currentSuite = c.suiteTabs[activeSuiteIndex] || c.suiteTabs[0];

  return (
    <>
      {/* SECTION 1: Sunlit 3D Clay Hero + Isometric Kirana Store Diorama */}
      <section
        id="business-overview"
        className="relative overflow-hidden bg-[#F7F5F0] pt-6 pb-10 sm:pt-8 sm:pb-12"
      >
        <IsometricSunlitBackdrop tone="green" />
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
                href="/contact?type=partner&role=Business+Owner"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                {c.demoBtn}
              </Link>

              <a
                href={SITE_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.getItOn} ${c.googlePlay}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-[#0F172A] shadow-2xs transition-colors hover:border-[var(--brand-green)] hover:bg-[#F3FCF6]"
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

          {/* 3D Sunlit Kirana & Retail Shop Diorama <-> Real App Screens */}
          <Solution3DHeroStage
            dioramaSrc="/images/3d/business-store-3d.jpg"
            dioramaAlt="SmartGali 3D Isometric Local Shop & Conveyor Parcel Diorama"
            accent="green"
            floatingTitle={c.floatingBadgeTitle}
            floatingDesc={c.floatingBadgeDesc}
            floatingTag={c.floatingBadgeTag}
            coinLabel="0%"
            conveyorLabel="Online Catalog · Monthly Shop Offers · Delivery or Pickup"
            leftPhoneSrc="/images/business-screens/resident-shops.jpg"
            leftPhoneAlt="SmartGali Nearby Verified Businesses"
            rightPhoneSrc="/images/business-screens/resident-storefront.jpg"
            rightPhoneAlt="SmartGali Storefront Catalog & Direct Contact"
          />
        </div>
      </section>

      {/* SECTION 2: 4-Card Trust & Differentiation Strip */}
      <section
        id="business-types"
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
                      : "text-[var(--brand-green)]"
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

      {/* SECTION 3: Interactive 4-Tab Local Storefront Suite */}
      <section className="bg-white py-9 sm:py-11 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
            {c.suiteTitleLine1}
            <br />
            {c.suiteTitleLine2}
          </h2>

          <div
            role="tablist"
            aria-label="SmartGali local business capabilities"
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

          <div className="rounded-2xl border border-emerald-100/90 bg-gradient-to-r from-[#EFFBF4] via-white to-[#FFF7F0] p-5 sm:p-7">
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

      {/* SECTION 4: Happy Shopkeeper Holding Phone + Store Order Card Left + Narrative Right */}
      <section className="bg-[#FAF9F6] py-10 sm:py-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px]">
                <div className="relative h-[340px] sm:h-[390px] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#E0F5EA] via-[#F2FBF6] to-[#FFF2E5] shadow-sm">
                  <Image
                    src="/images/problem-solution/shopkeeper-cutout.png"
                    alt="Happy local shop owner managing nearby customer orders on SmartGali"
                    fill
                    className="object-contain object-bottom pt-4"
                  />
                </div>

                {/* Overlapping Store Order Notification Card */}
                <div className="relative z-10 -mt-12 mx-3 sm:mx-0 sm:-ml-6 sm:w-[410px] rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-4 shadow-[0_20px_45px_-12px_rgba(15,23,42,0.18)] flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] border border-emerald-200 p-1.5">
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
                    className="shrink-0 rounded-xl bg-[var(--brand-green)] px-3 py-2 text-[11px] font-extrabold text-white shadow-xs hover:brightness-95 transition-all"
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

              <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-b from-white to-[#ECFDF5] p-5 text-xs sm:text-sm leading-relaxed text-slate-700 shadow-2xs">
                {c.happyCallout}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Visual 2x2 Shop Owner Controls Left + Story Right */}
      <section id="business-preview" className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-emerald-100/80 bg-gradient-to-br from-[#EAF9F0] via-[#FFFCF9] to-[#FFF3E8] p-5 sm:p-7">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {[
                    {
                      src: "/images/business-screens/owner-dashboard.png",
                      alt: "Shop owner home dashboard with daily views & quick actions",
                    },
                    {
                      src: "/images/business-screens/owner-inventory.png",
                      alt: "Stock alerts, pricing & profit control",
                    },
                    {
                      src: "/images/business-screens/owner-publish.png",
                      alt: "Live storefront card preview before publishing",
                    },
                    {
                      src: "/images/business-screens/resident-offers.png",
                      alt: "Monthly deals and promo coupons inside local storefront",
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
                {c.ownerTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.ownerP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.ownerP2}
              </p>

              <ul className="space-y-2 pt-1">
                {c.ownerBullets.map((item) => (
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

      {/* SECTION 6: Clear Copy Left + Dual Resident Shopping Map & Search Right */}
      <section
        id="business-benefits"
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
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-green)] hover:text-[#15803D] transition-colors"
                >
                  <span>{c.residentLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-[2rem] border border-orange-100/80 bg-gradient-to-br from-[#FFF2E5] via-[#FFFCF9] to-[#ECFDF5] px-5 py-7 sm:px-10 sm:py-9">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
                  <div className="w-[210px] sm:w-[248px] overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:-translate-y-1">
                    <Image
                      src="/images/business-screens/resident-map.jpg"
                      alt="Explore deliverable neighbourhood shops on interactive map"
                      width={380}
                      height={760}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="w-[210px] sm:w-[248px] sm:translate-y-5 overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:translate-y-3">
                    <Image
                      src="/images/business-screens/resident-search.png"
                      alt="Search categories, Open Now stores & trending local picks"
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

      {/* SECTION 7: Complete Audited Flutter Business & Storefront Suite */}
      <FlutterModuleAuditGrid
        id="business-full-suite"
        eyebrow={BUSINESS_AUDITED_SUITE.eyebrow}
        heading={BUSINESS_AUDITED_SUITE.heading}
        subheading={BUSINESS_AUDITED_SUITE.subheading}
        items={BUSINESS_AUDITED_SUITE.items}
        accent="green"
      />

      {/* SECTION 8: Enterprise CTA */}
      <EnterpriseCTA title={c.ctaTitle} subtitle={c.ctaSubtitle} />
    </>
  );
}
