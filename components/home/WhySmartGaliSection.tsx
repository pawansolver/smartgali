"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { Reveal } from "@/components/shared/MotionPrimitives";
import type { Locale } from "@/data/i18n/types";

interface ReasonPoint {
  number: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

const SECTION_COPY: Record<
  Locale,
  { eyebrow: string; title: string; cta: string }
> = {
  en: {
    eyebrow: "BUILT FOR EVERYDAY LIVING",
    title: "10 reasons neighbourhoods & societies love SmartGali.",
    cta: "See how SmartGali works",
  },
  hi: {
    eyebrow: "रोज़मर्रा की ज़िंदगी के लिए",
    title: "10 कारण जिनसे हर मोहल्ला और सोसाइटी SmartGali पसंद करती है।",
    cta: "जानें SmartGali कैसे काम करता है",
  },
  hinglish: {
    eyebrow: "BUILT FOR EVERYDAY LIVING",
    title: "10 reasons jinki wajah se har mohalla & society SmartGali pasand karti hai.",
    cta: "Dekhein SmartGali kaise kaam karta hai",
  },
};

const REASONS: ReasonPoint[] = [
  {
    number: "01",
    title: {
      en: "Made for Your Street",
      hi: "आपके मोहल्ले के लिए",
      hinglish: "Aapke Mohalle ke Liye",
    },
    detail: {
      en: "See nearby shops, trusted helpers, and local updates from your own gali and society.",
      hi: "अपनी ही गली और सोसाइटी की पास वाली दुकानें, मददगार और स्थानीय अपडेट एक साथ देखें।",
      hinglish: "Apni gali aur society ki nearby shops, helpers aur local updates ek saath dekhein.",
    },
  },
  {
    number: "02",
    title: {
      en: "One App for Everything",
      hi: "हर ज़रूरत के लिए एक ऐप",
      hinglish: "Har Zaroorat ke Liye Ek App",
    },
    detail: {
      en: "Shop locally, book home repairs, chat with neighbours, and handle society tasks in one place.",
      hi: "लोकल शॉपिंग, होम रिपेयर, पड़ोसियों से बात और सोसाइटी के काम—सब एक ही जगह।",
      hinglish: "Local shopping, home repairs, padosiyon se chat aur society ke kaam ek hi jagah.",
    },
  },
  {
    number: "03",
    title: {
      en: "Verified Local Partners",
      hi: "भरोसेमंद स्थानीय पार्टनर्स",
      hinglish: "Verified Local Partners",
    },
    detail: {
      en: "Every shopkeeper, electrician, and technician is identity-checked before joining SmartGali.",
      hi: "हर दुकानदार, इलेक्ट्रीशियन और तकनीशियन की पहचान जांचने के बाद ही उन्हें जोड़ा जाता है।",
      hinglish: "Har shopkeeper, electrician aur technician ki ID check hone ke baad hi unhe add kiya jata hai.",
    },
  },
  {
    number: "04",
    title: {
      en: "Doorstep Safety PIN",
      hi: "दरवाज़े पर सेफ़्टी PIN",
      hinglish: "Doorstep Safety PIN",
    },
    detail: {
      en: "Home service work begins only after you share a 4-digit PIN right at your doorstep.",
      hi: "होम सर्विस का काम तभी शुरू होता है जब आप दरवाज़े पर 4-अंकों का PIN साझा करते हैं।",
      hinglish: "Home service kaam tabhi shuru hota hai jab aap doorstep par 4-digit PIN share karte hain.",
    },
  },
  {
    number: "05",
    title: {
      en: "Easy Local Shopping",
      hi: "आसान लोकल शॉपिंग",
      hinglish: "Easy Local Shopping",
    },
    detail: {
      en: "Browse available items from neighbourhood stores with clear prices, delivery, or quick pickup.",
      hi: "पास की दुकानों का सामान साफ़ कीमतों के साथ देखें—होम डिलीवरी या तुरंत पिकअप चुनें।",
      hinglish: "Paas ki dukaanon ka saaman clear prices ke saath dekhein — home delivery ya quick pickup.",
    },
  },
  {
    number: "06",
    title: {
      en: "Smarter Gate Entry",
      hi: "स्मार्ट और सुरक्षित गेट",
      hinglish: "Smarter Gate Entry",
    },
    detail: {
      en: "Approve guests, track deliveries, and manage daily helper entry straight from your phone.",
      hi: "अपने फ़ोन से ही मेहमानों को अनुमति दें, डिलीवरी देखें और घरेलू मददगारों की एंट्री संभालें।",
      hinglish: "Apne phone se hi guests approve karein, deliveries track karein aur helper entry manage karein.",
    },
  },
  {
    number: "07",
    title: {
      en: "Parking & Quick Fixes",
      hi: "पार्किंग और आसान शिकायतें",
      hinglish: "Parking & Quick Fixes",
    },
    detail: {
      en: "Find guest parking spots easily and follow society repair requests without chasing anyone.",
      hi: "मेहमानों की पार्किंग आसानी से देखें और सोसाइटी की शिकायतों का स्टेटस बिना भागदौड़ जानें।",
      hinglish: "Guest parking easily dekhein aur society complaints ka status bina kisi ko follow-up kiye jaanein.",
    },
  },
  {
    number: "08",
    title: {
      en: "Instant Neighbour Chat",
      hi: "पड़ोसियों से तुरंत संवाद",
      hinglish: "Instant Neighbour Chat",
    },
    detail: {
      en: "Message neighbours, join local groups, and never miss important society notices or events.",
      hi: "पड़ोसियों से जुड़ें, लोकल ग्रुप्स में बात करें और सोसाइटी के हर ज़रूरी नोटिस व इवेंट से अपडेट रहें।",
      hinglish: "Neighbours se chat karein, local groups join karein aur koi bhi society notice ya event miss na karein.",
    },
  },
  {
    number: "09",
    title: {
      en: "Simple Digital Payments",
      hi: "आसान डिजिटल पेमेंट",
      hinglish: "Simple Digital Payments",
    },
    detail: {
      en: "Pay smoothly for local store orders and home services right inside the app.",
      hi: "लोकल दुकान के ऑर्डर और होम सर्विसेज़ का भुगतान सीधे ऐप के अंदर आसानी से करें।",
      hinglish: "Local store orders aur home services ka payment seedhe app ke andar smoothly karein.",
    },
  },
  {
    number: "10",
    title: {
      en: "Built for RWA Teams",
      hi: "सोसाइटी कमिटी के लिए आसान",
      hinglish: "Built for RWA Teams",
    },
    detail: {
      en: "Give your society committee simple, clear tools to manage daily operations peacefully.",
      hi: "अपनी सोसाइटी कमिटी को रोज़मर्रा के काम शांति और साफ़ व्यवस्था से चलाने के आसान टूल दें।",
      hinglish: "Apni society committee ko roz ke kaam aasaani aur clarity se chalane ke simple tools dein.",
    },
  },
];

export function WhySmartGaliSection() {
  const { locale } = useLanguage();
  const copy = SECTION_COPY[locale];

  return (
    <section
      id="reasons"
      className="relative overflow-hidden py-10 lg:py-14 bg-[#FAFDFB] border-b border-slate-200"
    >
      <SectionBackdrop variant="contour" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {copy.title}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.025}>
              <div className="border-t border-slate-200 pt-4">
                <div className="font-mono text-xs font-semibold text-[var(--brand-green)]">
                  {item.number}
                </div>
                <h3 className="mt-1.5 text-base font-bold tracking-tight text-[var(--heading-color)]">
                  {item.title[locale]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--subheading-color)] sm:text-[13px]">
                  {item.detail[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-orange)] hover:text-[var(--brand-orange-hover)] transition-colors"
          >
            <span>{copy.cta}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
