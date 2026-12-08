"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ShieldCheck, Globe2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";
import {
  Diorama3DStage,
  IsometricSunlitBackdrop,
} from "@/components/shared/Clay3DPrimitives";

interface AboutEditorialCopy {
  heroTitle: string;
  heroCol1: string;
  heroCol2: string;
  milestoneTitle: string;
  milestones: { title: string; subtitle: string }[];
  expertiseTitle: string;
  expertiseP1: string;
  expertiseP2: string;
  expertiseCta: string;
  expertiseBadge: string;
  valuesTitle: string;
  values: { title: string; body: string }[];
  storyTitle: string;
  storyCol1P1: string;
  storyCol1P2: string;
  storyCol2P1: string;
  storyCol2P2: string;
  teamCta: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const ABOUT_COPY: Record<Locale, AboutEditorialCopy> = {
  en: {
    heroTitle: "We're changing the way Indian neighbourhoods connect every day",
    heroCol1:
      "Ever since day one, our goal has been simple — bring neighbours, trusted local shops, skilled repair pros, and apartment societies together in one warm digital space. That vision led us to design SmartGali around real streets and human trust.",
    heroCol2:
      "Instead of forcing families and shopkeepers to juggle disconnected apps, unverified phone numbers, and noisy chat threads, SmartGali turns every mohalla and housing society into a safe, helpful, and connected community.",
    milestoneTitle:
      "Committed to a neighbourhood-first mission that feels like home",
    milestones: [
      {
        title: "4 Connected Neighbourhood Pillars",
        subtitle: "Social · Local Shops · Home Services · Society",
      },
      {
        title: "Doorstep 4-Digit Safety PIN",
        subtitle: "Checked arrivals & verified local pros",
      },
      {
        title: "Built for Every Generation",
        subtitle: "Available in English, हिन्दी & Hinglish",
      },
      {
        title: "Made in India for Mohallas & RWAs",
        subtitle: "Supporting kiranas, technicians & societies",
      },
    ],
    expertiseTitle: "Our Neighbourhood Focus",
    expertiseP1:
      "Across busy towns and apartment complexes, honest neighbourhood shopkeepers and skilled technicians often lose customers simply because they aren't easy to find online right around their own street.",
    expertiseP2:
      "SmartGali bridges that everyday gap — helping local kiranas, medical stores, plumbers, electricians, and society committees serve families within walking distance with warmth, clear prices, and total peace of mind.",
    expertiseCta: "See How It Works",
    expertiseBadge: "Local First · Verified Network",
    valuesTitle: "Our values",
    values: [
      {
        title: "Neighbourhood first",
        body: "Every feature begins on your real street, kirana counter, and society gate — keeping connections genuinely local and useful.",
      },
      {
        title: "Trust at every doorstep",
        body: "Checked identities, clear upfront pricing, and our 4-digit Safety PIN give families complete confidence before opening the door.",
      },
      {
        title: "Empower local shops",
        body: "We stand behind honest corner stores and local tradespeople, helping them turn nearby residents into loyal lifelong buyers.",
      },
      {
        title: "Listen with humility",
        body: "Feedback from homemakers, elders, shop owners, technicians, and security guards guides every single improvement we ship.",
      },
      {
        title: "Better together",
        body: "Streets thrive when neighbours look out for one another, businesses stay accessible, and societies stay organized on one shared space.",
      },
      {
        title: "Simple for every age",
        body: "Uncluttered screens and everyday English, Hindi, and Hinglish make SmartGali comfortable for elders and youth alike.",
      },
      {
        title: "Honest & transparent",
        body: "Zero hidden surprises, spam notifications, or confusing steps — just clear communication between customer, store, and expert.",
      },
      {
        title: "Warmth in daily life",
        body: "From morning groceries to festive society gatherings, we design technology that feels friendly, respectful, and uplifting.",
      },
    ],
    storyTitle: "Our story",
    storyCol1P1:
      "SmartGali began with a simple observation across Indian cities and towns: even though neighbours live wall-to-wall and honest shops sit just two lanes away, finding reliable help or getting clear society updates felt unnecessarily chaotic.",
    storyCol1P2:
      "Led by product, engineering, and design founders Pawan Kumar, Niraj Kumar, and Sandeep Kumar, we set out to build one calm neighbourhood companion that works effortlessly for every household.",
    storyCol2P1:
      "Instead of copying generic big-city delivery templates, we listened closely to local shopkeepers, electricians, RWA admins, and apartment families — crafting features like 4-digit doorstep PINs, fixed service slots, and street-level shop visibility.",
    storyCol2P2:
      "Today, SmartGali brings all four pillars of everyday community living together under one promise: Har Gali Smart, Har Pados Connected.",
    teamCta: "Meet Our Leadership Team",
    ctaTitle: "Bring SmartGali to Your Society, Shop, or Street.",
    ctaSubtitle:
      "Connect with our team for a quick, friendly introduction to SmartGali.",
  },
  hi: {
    heroTitle: "हम भारत के मोहल्लों और सोसाइटियों के जुड़ने का तरीका बदल रहे हैं",
    heroCol1:
      "शुरुआत से ही हमारा लक्ष्य सरल रहा है — पड़ोसियों, भरोसेमंद स्थानीय दुकानों, कुशल कारीगरों और अपार्टमेंट सोसाइटियों को एक सुरक्षित डिजिटल मंच पर साथ लाना। इसी सोच ने SmartGali को जन्म दिया।",
    heroCol2:
      "अलग-अलग ऐप, अनजान फ़ोन नंबर और भीड़भाड़ वाले चैट ग्रुप में उलझने के बजाय, SmartGali हर गली और सोसाइटी को एक शांत, भरोसेमंद और जुड़े हुए समुदाय में बदलता है।",
    milestoneTitle: "एक ऐसे मिशन के लिए समर्पित जो अपने घर जैसा भरोसा दे",
    milestones: [
      {
        title: "4 जुड़े हुए मोहल्ला स्तंभ",
        subtitle: "कम्युनिटी · लोकल दुकान · होम सर्विस · सोसाइटी",
      },
      {
        title: "दरवाज़े पर 4-अंकों का सेफ़्टी PIN",
        subtitle: "सत्यापित पहचान और सुरक्षित विज़िट",
      },
      {
        title: "हर उम्र और भाषा के लिए सहज",
        subtitle: "English, हिन्दी और Hinglish में उपलब्ध",
      },
      {
        title: "भारतीय मोहल्लों और RWA के लिए निर्मित",
        subtitle: "किराना, कारीगरों और सोसाइटियों का सहयोगी",
      },
    ],
    expertiseTitle: "मोहल्ले पर हमारा विशेष ध्यान",
    expertiseP1:
      "शहरों और सोसाइटियों में पास की ईमानदार दुकानें और कुशल कारीगर अक्सर केवल इसलिए ग्राहकों से पीछे रह जाते हैं क्योंकि वे ऑनलाइन आसानी से दिखाई नहीं देते।",
    expertiseP2:
      "SmartGali इस दूरी को मिटाता है — किराना, मेडिकल स्टोर, प्लंबर, इलेक्ट्रीशियन और सोसाइटी कमेटियों को साफ़ कीमतों और पूरे भरोसे के साथ आस-पास के परिवारों से जोड़कर।",
    expertiseCta: "जानें कैसे काम करता है",
    expertiseBadge: "लोकल फर्स्ट · सत्यापित नेटवर्क",
    valuesTitle: "हमारे मूल्य",
    values: [
      {
        title: "मोहल्ला सबसे पहले",
        body: "हर सुविधा आपकी अपनी गली, दुकान और सोसाइटी गेट को ध्यान में रखकर बनाई जाती है।",
      },
      {
        title: "हर दरवाज़े पर सुरक्षा",
        body: "जांची हुई पहचान, पहले से साफ़ दाम और 4-अंकों का सेफ़्टी PIN हर परिवार को निश्चिंत रखते हैं।",
      },
      {
        title: "स्थानीय व्यापार का सम्मान",
        body: "हम पास के दुकानदारों और कारीगरों को मजबूत बनाते हैं ताकि उनके आस-पास के ग्राहक हमेशा जुड़े रहें।",
      },
      {
        title: "विनम्रता से सुनना",
        body: "परिवारों, बुज़ुर्गों, व्यापारियों, कारीगरों और गार्ड्स के सुझाव हर नए अपडेट की दिशा तय करते हैं।",
      },
      {
        title: "साथ मिलकर बेहतर",
        body: "जब पड़ोसी, दुकानदार और सोसाइटी समिति एक साथ आते हैं तो पूरा मोहल्ला सुरक्षित और खुशहाल बनता है।",
      },
      {
        title: "हर उम्र के लिए आसान",
        body: "साफ़ स्क्रीन और सरल हिन्दी, अंग्रेज़ी व हिंग्लिश भाषा इसे हर किसी के लिए सहज बनाती है।",
      },
      {
        title: "ईमानदार और पारदर्शी",
        body: "कोई छिपा शुल्क या अनचाहा स्पैम नहीं — ग्राहक, दुकान और सेवा प्रदाता के बीच सीधा और साफ़ संवाद।",
      },
      {
        title: "दैनिक जीवन में अपनापन",
        body: "सुबह की खरीदारी से लेकर सोसाइटी उत्सवों तक, हर अनुभव को सरल और सुखद बनाना हमारा उद्देश्य है।",
      },
    ],
    storyTitle: "हमारी कहानी",
    storyCol1P1:
      "SmartGali की शुरुआत भारत की गलियों और सोसाइटियों के एक आम अनुभव से हुई — पास में सब कुछ होते हुए भी सही कारीगर ढूंढना, लोकल दुकान से मंगाना या सोसाइटी नोटिस देखना बिखरा हुआ था।",
    storyCol1P2:
      "पवन कुमार, नीरज कुमार और संदीप कुमार के नेतृत्व में हमने एक ऐसा सरल साथी ऐप बनाने का संकल्प लिया जो हर घर और दुकान के काम आ सके।",
    storyCol2P1:
      "हमने बड़े बाज़ारों की नकल करने के बजाय सीधे दुकानदारों, इलेक्ट्रीशियनों, RWA टीमों और परिवारों से बात की — और 4-अंकों के सुरक्षा PIN, तय टाइम स्लॉट व लोकल स्टोरफ्रंट तैयार किए।",
    storyCol2P2:
      "आज SmartGali रोज़मर्रा के सामुदायिक जीवन के चारों स्तंभों को एक वादे के साथ जोड़ता है: हर गली स्मार्ट, हर पड़ोस कनेक्टेड।",
    teamCta: "हमारी लीडरशिप टीम से मिलें",
    ctaTitle: "अपनी सोसाइटी, दुकान या मोहल्ले में SmartGali लाएं।",
    ctaSubtitle:
      "हमारी टीम से जुड़ें और SmartGali का एक आसान परिचय देखें।",
  },
  hinglish: {
    heroTitle: "Ham Indian neighbourhoods ke connect hone ka tareeka badal rahe hain",
    heroCol1:
      "Shuruat se hamara ek hi goal raha hai — padosiyon, bharosemand local shops, skilled repair pros aur societies ko ek warm digital space par saath laana. Yahi soch SmartGali ke har feature ke peeche hai.",
    heroCol2:
      "Alag-alag apps, unverified phone numbers aur noisy chat groups ke bajay SmartGali har mohalle aur apartment society ko ek safe, helpful aur connected community banata hai.",
    milestoneTitle: "Ek neighbourhood-first mission jo apne ghar jaisa bharosa de",
    milestones: [
      {
        title: "4 Connected Neighbourhood Pillars",
        subtitle: "Social · Local Shops · Home Services · Society",
      },
      {
        title: "Doorstep 4-Digit Safety PIN",
        subtitle: "Checked arrivals aur verified local pros",
      },
      {
        title: "Har Generation Ke Liye Aasaan",
        subtitle: "English, हिन्दी aur Hinglish mein available",
      },
      {
        title: "India Ke Mohallon & RWAs Ke Liye",
        subtitle: "Kirana, technicians aur societies ka saathi",
      },
    ],
    expertiseTitle: "Hamara Neighbourhood Focus",
    expertiseP1:
      "Shahar aur societies mein paas ke imandar shopkeepers aur skilled technicians sirf isliye pichhe reh jaate hain kyunki aas-paas ke gharon ko wo online aasani se nahi dikhte.",
    expertiseP2:
      "SmartGali is gap ko khatam karta hai — local kiranas, medical stores, plumbers, electricians aur RWA teams ko clear pricing aur poore bharose ke saath nearby families se jodkar.",
    expertiseCta: "How It Works Dekhein",
    expertiseBadge: "Local First · Verified Network",
    valuesTitle: "Our values",
    values: [
      {
        title: "Neighbourhood first",
        body: "Har feature aapki apni gali, kirana counter aur society gate se shuru hota hai — taaki sab kuch sach mein local rahe.",
      },
      {
        title: "Har darwaze par safety",
        body: "Verified IDs, upfront rates aur 4-digit Safety PIN families ko har home visit par poora bharosa dete hain.",
      },
      {
        title: "Local dukaanon ka support",
        body: "Ham corner stores aur local pros ko empower karte hain taaki aas-paas ke families unke regular customers banein.",
      },
      {
        title: "Namrata se sunna",
        body: "Families, elders, dukaandaaron, technicians aur security guards ka feedback har naye update ko shape deta hai.",
      },
      {
        title: "Saath milkar behtar",
        body: "Mohalla tab aage badhta hai jab padosi, local business aur society committees ek hi shared space par saath chalte hain.",
      },
      {
        title: "Har age ke liye simple",
        body: "Clean layout aur rozmarra ki English, Hindi aur Hinglish ise elders aur youngsters sabke liye easy banati hai.",
      },
      {
        title: "Imandar aur transparent",
        body: "Koi hidden charges ya spam messages nahi — customer, dukaan aur expert ke beech seedha aur saaf rishta.",
      },
      {
        title: "Rozmarra mein apnapan",
        body: "Subah ke rashan se lekar society events tak, ham technology ko dostana aur tension-free banate hain.",
      },
    ],
    storyTitle: "Our story",
    storyCol1P1:
      "SmartGali ki shuruat ek simple baat dekhkar hui: Indian mohallon mein paas-pados sab kuch hote hue bhi sahi plumber dhoondhna, local dukaan se mangwana ya society notice dekhna mushkil tha.",
    storyCol1P2:
      "Pawan Kumar, Niraj Kumar aur Sandeep Kumar ne milkar ek aisa calm neighbourhood app banane ki thani jo har ghar aur local store ke liye kaam aaye.",
    storyCol2P1:
      "Bade templates copy karne ke bajay hamne seedhe local dukaandaaron, electricians, RWA admins aur families se baat ki — aur 4-digit Safety PIN, easy slots aur local storefronts design kiye.",
    storyCol2P2:
      "Aaj SmartGali rozmarra ki community life ke chaaron pillars ko ek hi vaade par joddta hai: Har Gali Smart, Har Pados Connected.",
    teamCta: "Leadership Team Se Milein",
    ctaTitle: "Apni Society, Dukaan Ya Gali Mein SmartGali Laane Ke Liye Taiyar?",
    ctaSubtitle:
      "Hamari team se baat karein aur SmartGali ka friendly demo dekhein.",
  },
};

function BrandValueGlyph({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <path d="M12 28c6-1 13-5 17-12-7 1-13 5-17 12Z" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 31h14c3 0 5-2 7-4l-7-1c-2 0-4-2-7-2H8v7Z" fill="#FFEDD5" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <path d="M8 18L31 9l-8 22-4-8-11-5Z" fill="#FFEDD5" stroke="#EA7C24" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M19 23L31 9" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="11" cy="30" r="2.2" fill="#16A34A" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <path d="M7 31L18 14l5 7 5-5 6 15H7Z" fill="#FFEDD5" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M18 14V7l9 3.5L18 14Z" fill="#EA7C24" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <path d="M20 33s-11-6.5-11-14.5C9 14.5 12 12 15.5 12c2.2 0 3.7 1.1 4.5 2.4.8-1.3 2.3-2.4 4.5-2.4 3.5 0 6.5 2.5 6.5 6.5C31 26.5 20 33 20 33Z" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
          <ellipse cx="20" cy="7.5" rx="7" ry="2.2" stroke="#EA7C24" strokeWidth="1.7" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <circle cx="15" cy="17" r="6" fill="#FFEDD5" stroke="#EA7C24" strokeWidth="1.8" />
          <circle cx="25" cy="21" r="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
          <path d="M9 32c2-3 10-3 12 0M19 32c2-3 10-3 12 0" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <path d="M13 8h14l-4 9h-6L13 8Z" fill="#FFEDD5" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="20" cy="25" r="7.5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
          <path d="M20 21.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4 1.2-2.4Z" fill="#EA7C24" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <rect x="11" y="10" width="14" height="21" rx="7" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.7" />
          <circle cx="27" cy="22" r="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <path d="M24.5 22l1.8 1.8 3.2-3.4" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
          <circle cx="16" cy="22" r="8" fill="#FFEDD5" stroke="#EA7C24" strokeWidth="1.8" />
          <path d="M13 23c1 1.8 5 1.8 6 0" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="13.5" cy="20" r="1" fill="#0F172A" />
          <circle cx="18.5" cy="20" r="1" fill="#0F172A" />
          <circle cx="26" cy="14" r="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
        </svg>
      );
  }
}

const MILESTONE_ICONS = [Sparkles, ShieldCheck, Globe2, Award];

export function AboutPageView() {
  const { locale } = useLanguage();
  const c = ABOUT_COPY[locale];

  return (
    <>
      {/* SECTION 1: Compact Sunlit 3D Clay Hero + Interactive SmartGali Neighbourhood Diorama */}
      <section
        id="about-hero"
        className="relative overflow-hidden bg-[#F7F5F0] pt-6 pb-8 sm:pt-8 sm:pb-10"
      >
        <IsometricSunlitBackdrop tone="warm" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                {c.heroTitle}
              </h1>
            </div>

            <div className="lg:col-span-6">
              <Diorama3DStage
                src="/images/3d/society-gate-3d.jpg"
                alt="SmartGali 3D Isometric Neighbourhood & Housing Society Scene"
                accent="orange"
                className="max-w-[400px] lg:max-w-[430px] py-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8 pt-1 border-t border-stone-200/70">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {c.heroCol1}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {c.heroCol2}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Centered Mission Heading + 2x2 Brand Milestone Proof Icons */}
      <section
        id="about-mission"
        className="border-t border-stone-200/80 bg-[#FDFCFA] py-9 sm:py-11"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="mx-auto max-w-xl text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:leading-[1.18]">
            {c.milestoneTitle}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-3xl mx-auto">
            {c.milestones.map((item, idx) => {
              const Icon = MILESTONE_ICONS[idx % MILESTONE_ICONS.length];
              const isOrange = idx % 2 === 0;
              return (
                <div
                  key={item.title}
                  className="clay-card flex items-start gap-3.5 rounded-2xl p-4"
                >
                  <span
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-2xs ${
                      isOrange
                        ? "border-orange-200 bg-orange-50 text-[var(--brand-orange)]"
                        : "border-emerald-200 bg-emerald-50 text-[var(--brand-green)]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-[13px]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Compact Brand-Tinted Rounded Expertise Showcase Card */}
      <section id="about-focus" className="bg-[#FDFCFA] py-5 sm:py-7">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-orange-200/60 bg-gradient-to-br from-[#FFF6EE] via-[#FFFCF8] to-[#F0FBF4] p-6 sm:p-9 lg:p-10 shadow-xs">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-3.5">
                <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  {c.expertiseTitle}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {c.expertiseP1}
                </p>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {c.expertiseP2}
                </p>

                <div className="pt-1.5">
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-orange)] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-95 transition-all"
                  >
                    <span>{c.expertiseCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative h-[220px] sm:h-[250px] w-full max-w-[400px] overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_18px_40px_-14px_rgba(15,23,42,0.14)]">
                  <Image
                    src="/images/problem-solution/shop-discovery.jpg"
                    alt="SmartGali local kirana shopkeeper serving nearby resident"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Centered "Our values" 2x4 Compact Icon Grid */}
      <section id="about-values" className="bg-[#FDFCFA] py-9 sm:py-11">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-7">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            {c.valuesTitle}
          </h2>

          <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
            {c.values.map((val, idx) => (
              <article
                key={val.title}
                className="flex items-start gap-3.5 rounded-2xl border border-stone-200/75 bg-white p-4 shadow-2xs"
              >
                <BrandValueGlyph index={idx} />
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                    {val.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: "Our story" Compact Warm Sand Backdrop + 2-Col Narrative + Bento Collage */}
      <section
        id="about-story"
        className="relative overflow-hidden border-t border-stone-200/80 bg-[#F4F1EA] py-9 sm:py-12"
      >
        {/* Subtle Architectural Brand Arc Accents (Right Background) */}
        <div
          className="pointer-events-none absolute -right-28 top-6 h-[320px] w-[320px] rounded-full border-[32px] border-[var(--brand-orange)]/[0.06]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 top-24 h-[190px] w-[190px] rounded-full border-[22px] border-[var(--brand-green)]/[0.06]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3.5">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {c.storyTitle}
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">
              <div className="space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <p>{c.storyCol1P1}</p>
                <p>{c.storyCol1P2}</p>
              </div>
              <div className="space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <p>{c.storyCol2P1}</p>
                <p>{c.storyCol2P2}</p>
              </div>
            </div>
          </div>

          {/* Editorial Asymmetric Bento Photo Collage (Compact Per-Screen Proportions) */}
          <div
            id="about-team"
            className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-3.5"
          >
            {/* Left Stacked Column (Col 1-3) */}
            <div className="col-span-2 sm:col-span-3 flex flex-col gap-3 sm:gap-3.5">
              <div className="relative h-28 sm:h-32 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/problem-solution/home-services.jpg"
                  alt="Verified home repair expert on SmartGali"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-28 sm:h-32 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/team/pawan-kumar.jpg"
                  alt="Pawan Kumar — SmartGali Lead"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Wide Center-Left Column (Col 4-7) */}
            <div className="col-span-2 sm:col-span-4 flex flex-col gap-3 sm:gap-3.5">
              <div className="relative h-32 sm:h-36 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/problem-solution/society-community.jpg"
                  alt="Residents connecting in housing society"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-24 sm:h-28 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/problem-solution/gate-security.jpg"
                  alt="Digital gate verification with society security guard"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Center-Right Portrait Split (Col 8-10) */}
            <div className="col-span-1 sm:col-span-3 flex flex-col gap-3 sm:gap-3.5">
              <div className="relative h-24 sm:h-28 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/team/niraj-kumar.jpg"
                  alt="Niraj Kumar — SmartGali CTO"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="relative h-32 sm:h-36 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/problem-solution/shop-discovery.jpg"
                  alt="Local store fulfilling neighbourhood order"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Tall Right Accent Column (Col 11-12) */}
            <div className="col-span-1 sm:col-span-2">
              <div className="relative h-full min-h-[160px] sm:min-h-[270px] overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src="/images/team/sandeep-kumar.jpg"
                  alt="Sandeep Kumar — SmartGali Founder"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-1">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] shadow-xs hover:border-[var(--brand-orange)] hover:text-[var(--brand-orange)] transition-colors"
            >
              <span>{c.teamCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <EnterpriseCTA title={c.ctaTitle} subtitle={c.ctaSubtitle} />
    </>
  );
}
