"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CarFront,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Users,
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
import { SOCIETY_AUDITED_SUITE } from "@/data/i18n/flutterModules";
import { cn } from "@/lib/utils";

interface SuiteTabItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

interface SocietyEditorialCopy {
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
  guardTitle: string;
  guardDesc: string;
  guardCallout: string;
  guardCardTitle: string;
  guardCardSub: string;
  guardCardBtn: string;
  opsTitle: string;
  opsP1: string;
  opsP2: string;
  opsBullets: string[];
  helpdeskTitle: string;
  helpdeskP1: string;
  helpdeskP2: string;
  helpdeskLink: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const SOCIETY_COPY: Record<Locale, SocietyEditorialCopy> = {
  en: {
    eyebrow: "SMARTGALI SOCIETY → RESIDENTS, COMMITTEES & GATE SECURITY",
    heroTitle: "Peaceful gated societies, managed effortlessly",
    heroSubtitle:
      "Replace paper gate registers, buried chat notices and messy parking sheets with one calm society app connecting RWA committees, families, guards and verified technicians.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Society",
    floatingBadgeDesc: "Verified Gated Communities · Fast Joining",
    floatingBadgeTag: "135+ Societies",
    whyHeading: "Why residential societies and RWA teams choose SmartGali",
    metrics: [
      {
        figure: "1-Tap",
        label: "Verify visitors, guests & deliveries right from resident phones",
      },
      {
        figure: "24×7",
        label: "Live guard duty overview, check-in times & gate alerts",
      },
      {
        figure: "Smart P",
        label: "Track EV charging spots, flat vehicles & visitor parking",
      },
      {
        figure: "Assign",
        label: "Send society maintenance issues straight to checked pros",
      },
    ],
    suiteTitleLine1: "Everything a modern society needs.",
    suiteTitleLine2: "All in one place.",
    suiteTabs: [
      {
        id: "gate",
        label: "Gate & Visitor Desk",
        headline: "Safe, fast society entry with zero paper register delays",
        description:
          "Guards check in guests, deliveries and cabs in seconds while families see clear In/Out timestamps and vehicle plate details.",
        highlights: [
          "Live Guards On Duty & Gate status",
          "Guest, Delivery & Cab logs",
          "Instant emergency gate hotlines",
        ],
      },
      {
        id: "committees",
        label: "Committees & Governance",
        headline: "Give safety, cultural and maintenance teams their own desk",
        description:
          "Delegate focused workspace powers to Safety Teams, Maintenance Leaders and Cultural Committees without sharing full admin access.",
        highlights: [
          "Separate Safety & Maintenance teams",
          "Clear member lists & invites",
          "Official notices & community polls",
        ],
      },
      {
        id: "parking",
        label: "Smart Parking Slots",
        headline: "Clear visibility across 2-wheeler, 4-wheeler & EV slots",
        description:
          "Inspect available and allocated parking bays by tower and flat number, tag EV fast-charging spots and check vehicle plates fast.",
        highlights: [
          "Search by slot, flat or vehicle plate",
          "Spot free vs allocated bays instantly",
          "Dedicated guest & EV bay tracking",
        ],
      },
      {
        id: "complaints",
        label: "Complaints & Helpdesk",
        headline: "Resolve lift, plumbing or light tickets faster than ever",
        description:
          "Residents pick a category and flat premise in taps to raise a ticket, and society teams assign verified local technicians immediately.",
        highlights: [
          "Raise issues in 4 easy category taps",
          "Open, Assigned & Resolved tracking",
          "Assign checked SmartGali pros directly",
        ],
      },
    ],
    guardTitle: "Every gate entry logged cleanly and shared instantly",
    guardDesc:
      "Security guards welcome guests, delivery riders and cabs smoothly from one easy console while residents stay informed at home—no noisy intercom confusion or torn gate slips.",
    guardCallout:
      "From onboarding society families by flat number to running parking committees and assigning trusted maintenance technicians, SmartGali keeps the entire complex running calmly.",
    guardCardTitle: "SmartGali Society Gate",
    guardCardSub: "Delivery approved at Main Gate · Flat B-402",
    guardCardBtn: "OPEN IN APP",
    opsTitle: "Run gates, committees & parking from one phone",
    opsP1:
      "Committee leaders get dedicated Quick Actions for Guards, Visitors, Announcements, Parking, Complaints and Documents—cleanly tailored to each team's responsibility.",
    opsP2:
      "Check how many guards are on duty, monitor checked-in visitors, filter allocated EV slots by tower and flat, and keep society records tidy year-round.",
    opsBullets: [
      "Real-time Visitor & Guard Gate Console",
      "Delegated Safety, Maintenance & Event teams",
      "Slot-level Resident & EV Parking map",
    ],
    helpdeskTitle: "From raising a ticket to verified repair resolution",
    helpdeskP1:
      "When a flat leak, lift check or common light issue comes up, residents log a complaint cleanly by category and exact location without hunting for committee numbers.",
    helpdeskP2:
      "Society managers filter open tickets, pick checked marketplace partners right inside the app, and close jobs with full accountability.",
    helpdeskLink: "See how verified service pros join SmartGali",
    ctaTitle: "Bring organized living & calm gate security to your society.",
    ctaSubtitle:
      "Download the SmartGali app or book a guided walkthrough for your RWA committee and security team.",
  },
  hi: {
    eyebrow: "SMARTGALI सोसाइटी → परिवार, कमेटी और गेट सुरक्षा",
    heroTitle: "सुरक्षित और व्यवस्थित सोसाइटी जीवन — बिना किसी झंझट के",
    heroSubtitle:
      "कागज़ी गेट रजिस्टर, खोए हुए नोटिस और पार्किंग की उलझनों को छोड़ें। RWA कमेटी, परिवारों, गेट गार्ड्स और सत्यापित कारीगरों को एक शांत सोसाइटी ऐप से जोड़ें।",
    demoBtn: "डेमो बुक करें",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali सोसाइटी",
    floatingBadgeDesc: "सत्यापित गेटेड कम्युनिटी · आसान जॉइनिंग",
    floatingBadgeTag: "135+ सोसाइटी",
    whyHeading: "आवासीय सोसाइटियाँ और RWA कमेटियाँ SmartGali को क्यों चुनती हैं",
    metrics: [
      {
        figure: "1-टैप",
        label: "निवासी फ़ोन से मेहमान, कैब व डिलीवरी तुरंत स्वीकार करें",
      },
      {
        figure: "24×7",
        label: "गार्ड ड्यूटी, गेट एंट्री और एग्ज़िट का लाइव समय देखें",
      },
      {
        figure: "स्मार्ट P",
        label: "EV स्लॉट, फ़्लैट वाहन और गेस्ट पार्किंग की साफ़ स्थिति",
      },
      {
        figure: "असाइन",
        label: "सोसाइटी शिकायतें सीधे जांचे-परखे कारीगरों को सौंपें",
      },
    ],
    suiteTitleLine1: "आधुनिक सोसाइटी के लिए ज़रूरी हर सुविधा।",
    suiteTitleLine2: "एक ही भरोसेमंद जगह पर।",
    suiteTabs: [
      {
        id: "gate",
        label: "गेट और विज़िटर डेस्क",
        headline: "बिना कागज़ी देरी के तेज़ और सुरक्षित सोसाइटी प्रवेश",
        description:
          "गार्ड्स मेहमान, डिलीवरी व कैब को सेकंडों में दर्ज करते हैं और परिवार वाहन नंबर व आने-जाने का सही समय देखते हैं।",
        highlights: [
          "ड्यूटी पर गार्ड और गेट स्थिति",
          "मेहमान, डिलीवरी व कैब लॉग",
          "तुरंत इमरजेंसी गेट सहायता",
        ],
      },
      {
        id: "committees",
        label: "कमेटी और संचालन",
        headline: "सुरक्षा, मेंटेनेंस और कल्चरल टीम को अलग डेस्क दें",
        description:
          "पूरा एडमिन कंट्रोल साझा किए बिना सेफ़्टी टीम, मेंटेनेंस व इवेंट कमेटियों को उनके काम के अधिकार दें।",
        highlights: [
          "अलग सुरक्षा व मेंटेनेंस टीमें",
          "सदस्य सूची व आसान आमंत्रण",
          "आधिकारिक नोटिस और सोसाइटी पोल",
        ],
      },
      {
        id: "parking",
        label: "स्मार्ट पार्किंग स्लॉट",
        headline: "दोपहिया, कार और EV चार्जिंग स्लॉट की पूरी जानकारी",
        description:
          "टावर और फ़्लैट नंबर के हिसाब से खाली या आवंटित पार्किंग देखें तथा गाड़ी नंबर से तुरंत मालिक पहचानें।",
        highlights: [
          "स्लॉट, फ़्लैट या गाड़ी नंबर से खोज",
          "खाली व आवंटित जगह तुरंत देखें",
          "EV और गेस्ट पार्किंग ट्रैकिंग",
        ],
      },
      {
        id: "complaints",
        label: "शिकायत और हेल्पडेस्क",
        headline: "लिफ़्ट, पानी या बिजली की शिकायतें तेज़ी से सुलझाएं",
        description:
          "निवासी आसानी से श्रेणी व स्थान चुनकर शिकायत दर्ज करें और कमेटी सीधे सत्यापित कारीगर को काम सौंपे।",
        highlights: [
          "सरल श्रेणियों में तुरंत शिकायत दर्ज",
          "ओपन से समाधान तक पूरा रिकॉर्ड",
          "सत्यापित कारीगरों को तुरंत कार्य सौंपें",
        ],
      },
    ],
    guardTitle: "हर गेट एंट्री साफ़ दर्ज हो और परिवार तुरंत जानें",
    guardDesc:
      "सुरक्षा गार्ड एक आसान कंसोल से मेहमानों, डिलीवरी राइडर्स और कैब का स्वागत करते हैं, जबकि निवासी घर बैठे तुरंत पुष्टि पाते हैं।",
    guardCallout:
      "फ़्लैट सदस्य जोड़ने से लेकर पार्किंग कमेटी चलाने और मेंटेनेंस कारीगर भेजने तक, SmartGali पूरी सोसाइटी को शांतिपूर्ण ढंग से चलाता है।",
    guardCardTitle: "SmartGali सोसाइटी गेट",
    guardCardSub: "मेन गेट पर डिलीवरी स्वीकृत · फ़्लैट B-402",
    guardCardBtn: "ऐप में खोलें",
    opsTitle: "गेट, कमेटी और पार्किंग को एक ही फ़ोन से संभालें",
    opsP1:
      "कमेटी लीडर्स को गार्ड्स, विज़िटर, सूचनाएँ, पार्किंग, शिकायतें और दस्तावेज़ों के लिए तुरंत क्विक-एक्शन बटन मिलते हैं।",
    opsP2:
      "ड्यूटी पर तैनात गार्ड, अंदर आए मेहमान, टावर अनुसार पार्किंग स्लॉट और सोसाइटी रिकॉर्ड पूरे साल व्यवस्थित रखें।",
    opsBullets: [
      "लाइव विज़िटर और गार्ड गेट कंसोल",
      "सुरक्षा, रखरखाव व इवेंट कमेटियाँ",
      "फ़्लैट-स्तरीय वाहन और EV पार्किंग सूची",
    ],
    helpdeskTitle: "शिकायत दर्ज होने से लेकर सत्यापित समाधान तक",
    helpdeskP1:
      "पाइप लीकेज, लिफ़्ट या कॉमन लाइट की समस्या होने पर निवासी किसी का नंबर ढूंढे बिना सीधे ऐप से शिकायत दर्ज करते हैं।",
    helpdeskP2:
      "सोसाइटी मैनेजर खुली शिकायतें देखते हैं, ऐप के भीतर से ही सत्यापित पार्टनर चुनते हैं और काम पूरा कर टिकट बंद करते हैं।",
    helpdeskLink: "जानें सत्यापित कारीगर SmartGali से कैसे जुड़ते हैं",
    ctaTitle: "अपनी सोसाइटी में व्यवस्थित प्रबंधन और शांत गेट सुरक्षा लाएं।",
    ctaSubtitle:
      "SmartGali ऐप डाउनलोड करें या अपनी RWA कमेटी व सुरक्षा टीम के लिए डेमो बुक करें।",
  },
  hinglish: {
    eyebrow: "SMARTGALI SOCIETY → RESIDENTS, COMMITTEES & GATE SECURITY",
    heroTitle: "Safe aur organized society life, bina kisi tension ke",
    heroSubtitle:
      "Paper gate registers, ghum hue notices aur parking confusion chhodein. RWA committee, families, gate guards aur verified technicians ko ek calm society app par saath laayein.",
    demoBtn: "Get a Demo",
    getItOn: "GET IT ON",
    googlePlay: "Google Play",
    floatingBadgeTitle: "SmartGali Society",
    floatingBadgeDesc: "Verified Gated Communities · Easy Joining",
    floatingBadgeTag: "135+ Societies",
    whyHeading: "Kyun housing societies aur RWA teams SmartGali chunti hain",
    metrics: [
      {
        figure: "1-Tap",
        label: "Residents phone se hi guests, cabs & deliveries approve karein",
      },
      {
        figure: "24×7",
        label: "Guard duty, gate In/Out time aur visitor logs live dekhein",
      },
      {
        figure: "Smart P",
        label: "EV slots, flat vehicles aur guest parking saaf dikhe",
      },
      {
        figure: "Assign",
        label: "Society ki complaints seedhe verified pros ko assign karein",
      },
    ],
    suiteTitleLine1: "Modern society ki har zaroorat.",
    suiteTitleLine2: "Ek hi bharosemand app par.",
    suiteTabs: [
      {
        id: "gate",
        label: "Gate & Visitor Desk",
        headline: "Bina paper register ke fast aur safe gate entry",
        description:
          "Guards guests, deliveries aur cabs ko seconds mein check-in karte hain aur families vehicle plate aur exact time dekh sakti hain.",
        highlights: [
          "Guards On Duty & live gate updates",
          "Guest, Delivery & Cab entry logs",
          "One-tap emergency desk hotlines",
        ],
      },
      {
        id: "committees",
        label: "Committees & Teams",
        headline: "Safety, maintenance aur cultural teams ko alag workspace dein",
        description:
          "Full admin access diye bina Safety Team, Maintenance aur Event Committees ko unke kaam ki responsibility dein.",
        highlights: [
          "Dedicated Safety & Maintenance desks",
          "Active member lists & invites",
          "Official announcements aur polls",
        ],
      },
      {
        id: "parking",
        label: "Smart Parking Slots",
        headline: "2-wheeler, car aur EV slots ki poori clean clarity",
        description:
          "Tower aur flat ke hisab se available aur allocated bays dekhein, EV fast bays mark karein aur gaadi number se search karein.",
        highlights: [
          "Slot, flat ya plate number se search",
          "Available vs Allocated instant status",
          "Guest aur EV fast bay tracking",
        ],
      },
      {
        id: "complaints",
        label: "Complaints & Helpdesk",
        headline: "Lift, water aur lighting issues tez aur clear solve karein",
        description:
          "Residents category aur flat area select karke ticket daalte hain aur committee verified marketplace workers ko assign karti hai.",
        highlights: [
          "Category & area chips se easy ticket",
          "Open se Resolved tak clean tracking",
          "Verified pros ko turant assign karein",
        ],
      },
    ],
    guardTitle: "Har gate entry cleanly record aur instantly share ho",
    guardDesc:
      "Guards easy tablet console se guests, delivery partners aur cabs ko entry dete hain jabki families ghar baithe instant update dekhti hain—bina shor ya lost slips ke.",
    guardCallout:
      "Flats onboard karne se lekar parking committee chalane aur checked maintenance partners bhejne tak, SmartGali poori society ko calmly manage karta hai.",
    guardCardTitle: "SmartGali Society Gate",
    guardCardSub: "Main Gate par delivery approved · Flat B-402",
    guardCardBtn: "OPEN IN APP",
    opsTitle: "Gates, committees aur parking ek hi phone se chalayein",
    opsP1:
      "Committee leaders ko Guards, Visitors, Notices, Parking, Complaints aur Documents ke seedhe Quick Actions ek screen par milte hain.",
    opsP2:
      "Duty guards dekhein, checked-in visitors check karein, allocated EV slots filter karein aur poore saal society records saaf rakhein.",
    opsBullets: [
      "Real-time Visitor & Guard Gate Console",
      "Delegated Safety, Maintenance & Event teams",
      "Slot-level Resident & EV Parking map",
    ],
    helpdeskTitle: "Complaint raise karne se verified repair complete hone tak",
    helpdeskP1:
      "Agar pipe leak, lift ya common light ki dikkat ho to residents bina kisi ko bar-bar phone kiye aasani se ticket daal sakte hain.",
    helpdeskP2:
      "Managers open tickets filter karke app ke andar hi verified local workers ko assign karte hain aur kaam complete hone par close karte hain.",
    helpdeskLink: "Dekhein verified pros SmartGali se kaise judte hain",
    ctaTitle: "Apni society mein calm gate security aur organized living laayein.",
    ctaSubtitle:
      "SmartGali app download karein ya apni RWA committee aur guard team ke liye demo book karein.",
  },
};

const SUITE_ICONS = [ShieldCheck, Users, CarFront, ClipboardCheck];

export function SocietyPageView() {
  const { locale } = useLanguage();
  const c = SOCIETY_COPY[locale];
  const [activeSuiteIndex, setActiveSuiteIndex] = useState(0);
  const currentSuite = c.suiteTabs[activeSuiteIndex] || c.suiteTabs[0];

  return (
    <>
      {/* SECTION 1: Sunlit 3D Clay Hero + Isometric Gated Society Diorama */}
      <section
        id="society-overview"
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
                href="/contact?role=RWA"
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

          {/* 3D Sunlit Society Gate, Tower & EV Parking Diorama <-> App Screens */}
          <Solution3DHeroStage
            dioramaSrc="/images/3d/society-gate-3d.jpg"
            dioramaAlt="SmartGali 3D Isometric Housing Society, Gate Booth & Smart Parking Diorama"
            accent="green"
            floatingTitle={c.floatingBadgeTitle}
            floatingDesc={c.floatingBadgeDesc}
            floatingTag={c.floatingBadgeTag}
            coinLabel="24x7"
            conveyorLabel="Gate Security · Committee Desk · Smart EV & Visitor Parking"
            leftPhoneSrc="/images/society-screens/society-1-select.png"
            leftPhoneAlt="SmartGali Select & Join Housing Society"
            rightPhoneSrc="/images/society-screens/society-2-committee-desk.png"
            rightPhoneAlt="SmartGali Society Quick Actions & Committee Desk"
          />
        </div>
      </section>

      {/* SECTION 2: 4-Card Trust & Society Advantages Strip */}
      <section className="border-y border-slate-200/80 bg-[#F9FAFB] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
              {c.whyHeading}
            </h2>
            <Building2 className="hidden sm:block h-5 w-5 text-[var(--brand-orange)] shrink-0" />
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

      {/* SECTION 3: 4-Tab Interactive Society Suite */}
      <section className="bg-white py-9 sm:py-11 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
            {c.suiteTitleLine1}
            <br />
            {c.suiteTitleLine2}
          </h2>

          <div
            role="tablist"
            aria-label="SmartGali society operations capabilities"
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

      {/* SECTION 4: Happy Security Guard With Gate Tablet Photo Left + Gate Notification Card */}
      <section className="bg-[#FAF9F6] py-10 sm:py-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px]">
                <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
                  <Image
                    src="/images/problem-solution/gate-security.jpg"
                    alt="Society gate guard verifying visitor entry with digital tablet"
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Overlapping Gate Notification Card */}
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
                      {c.guardCardTitle}
                    </div>
                    <p className="truncate text-[11px] sm:text-xs font-medium text-slate-500">
                      {c.guardCardSub}
                    </p>
                  </div>
                  <a
                    href={SITE_CONFIG.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-xl bg-[var(--brand-green)] px-3 py-2 text-[11px] font-extrabold text-white shadow-xs hover:brightness-95 transition-all"
                  >
                    {c.guardCardBtn}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.guardTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.guardDesc}
              </p>

              <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-b from-white to-[#ECFDF5] p-5 text-xs sm:text-sm leading-relaxed text-slate-700 shadow-2xs">
                {c.guardCallout}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Visual 2x2 Society Operations Left (Screens 3-6) + Story Right */}
      <section id="society-operations" className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-orange-100/80 bg-gradient-to-br from-[#FFF3E8] via-[#FFFCF9] to-[#EAF9F0] p-5 sm:p-7">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {[
                    {
                      src: "/images/society-screens/society-3-visitor-console.jpg",
                      alt: "Security & Visitor Gate Console",
                    },
                    {
                      src: "/images/society-screens/society-4-committees.png",
                      alt: "Society Committees & Governance Workspace",
                    },
                    {
                      src: "/images/society-screens/society-5-parking.png",
                      alt: "Smart Parking Slots & EV Charging Bays",
                    },
                    {
                      src: "/images/society-screens/society-6-gate-visitors.png",
                      alt: "Resident Gate Delivery & Cab Check-in Logs",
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
                {c.opsTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.opsP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.opsP2}
              </p>

              <ul className="space-y-2 pt-1">
                {c.opsBullets.map((item) => (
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

      {/* SECTION 6: Complaints & Worker Assignment Copy Left + Screens 7-9 Right */}
      <section
        id="society-helpdesk"
        className="border-t border-slate-200/80 bg-[#FAF9F6] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:leading-[1.15]">
                {c.helpdeskTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.helpdeskP1}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {c.helpdeskP2}
              </p>

              <div className="pt-1">
                <Link
                  href="/solutions/service-partners"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-orange)] hover:text-[#C2410C] transition-colors"
                >
                  <span>{c.helpdeskLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-[2rem] border border-emerald-100/80 bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF9] to-[#FFF2E5] px-4 py-7 sm:px-8 sm:py-9">
                <div className="grid grid-cols-3 gap-3 sm:gap-5 items-center">
                  <div className="overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] bg-white shadow-[0_20px_45px_-14px_rgba(15,23,42,0.2)] transition-transform duration-300 hover:-translate-y-1">
                    <Image
                      src="/images/society-screens/society-9-raise-complaint.png"
                      alt="Raise Society Complaint With Category & Area"
                      width={300}
                      height={600}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="sm:-translate-y-3 overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] bg-white shadow-[0_24px_50px_-14px_rgba(15,23,42,0.24)] transition-transform duration-300 hover:-translate-y-4">
                    <Image
                      src="/images/society-screens/society-7-complaints.png"
                      alt="Society Operations Complaints Desk"
                      width={320}
                      height={640}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div className="sm:translate-y-3 overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] bg-white shadow-[0_20px_45px_-14px_rgba(15,23,42,0.2)] transition-transform duration-300 hover:translate-y-1">
                    <Image
                      src="/images/society-screens/society-8-assign-worker.png"
                      alt="Assign Checked Worker to Society Ticket"
                      width={300}
                      height={600}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Complete Audited Flutter Society, Guard & Parking Suite */}
      <FlutterModuleAuditGrid
        id="society-full-suite"
        eyebrow={SOCIETY_AUDITED_SUITE.eyebrow}
        heading={SOCIETY_AUDITED_SUITE.heading}
        subheading={SOCIETY_AUDITED_SUITE.subheading}
        items={SOCIETY_AUDITED_SUITE.items}
        accent="green"
      />

      {/* SECTION 8: Enterprise CTA */}
      <EnterpriseCTA title={c.ctaTitle} subtitle={c.ctaSubtitle} />
    </>
  );
}
