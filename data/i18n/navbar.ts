import type { Locale, LocalizedText } from "./types";

export type NavGroupId =
  | "about"
  | "services"
  | "business"
  | "society"
  | "how-it-works";

export interface NavSubModule {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  href: string;
}

export interface NavGroupItem {
  id: NavGroupId;
  label: LocalizedText;
  summary: LocalizedText;
  href: string;
  overviewTitle: LocalizedText;
  children: NavSubModule[];
}

export const NAV_GROUPS: NavGroupItem[] = [
  {
    id: "about",
    label: {
      en: "About",
      hi: "हमारे बारे में",
      hinglish: "About",
    },
    summary: {
      en: "Our story, purpose, leadership & neighbourhood vision",
      hi: "हमारी कहानी, उद्देश्य, टीम और मोहल्ले का विज़न",
      hinglish: "Hamari kahani, mission, team aur neighbourhood vision",
    },
    href: "/about",
    overviewTitle: {
      en: "About SmartGali",
      hi: "SmartGali के बारे में",
      hinglish: "About SmartGali",
    },
    children: [
      {
        id: "about-mission",
        label: {
          en: "Why We Built SmartGali",
          hi: "हमने SmartGali क्यों बनाया",
          hinglish: "Hamne SmartGali Kyun Banaya",
        },
        description: {
          en: "Ending scattered phone numbers, unverified contacts and disconnected local shops.",
          hi: "बिखरे फ़ोन नंबरों और असत्यापित संपर्कों की परेशानी खत्म करने की हमारी पहल।",
          hinglish: "Scattered phone numbers aur unverified contacts ki dikkat khatam karne ki pehel.",
        },
        href: "/about#about-mission",
      },
      {
        id: "about-values",
        label: {
          en: "Our Core Values",
          hi: "हमारे मूल्य और सिद्धांत",
          hinglish: "Hamare Values",
        },
        description: {
          en: "Neighbourhood-first trust, honest local commerce and warmth in daily life.",
          hi: "मोहल्ला सबसे पहले, ईमानदार स्थानीय व्यापार और रोज़मर्रा में अपनापन।",
          hinglish: "Neighbourhood first trust, honest local trade aur rozmarra mein apnapan.",
        },
        href: "/about#about-values",
      },
      {
        id: "about-story",
        label: {
          en: "Our Story & Team",
          hi: "हमारी कहानी और टीम",
          hinglish: "Our Story & Team",
        },
        description: {
          en: "Get to know the builders and founders shaping India's neighbourhood network.",
          hi: "भारत के सबसे भरोसेमंद मोहल्ला नेटवर्क को बनाने वाली टीम से मिलें।",
          hinglish: "India ka trusted neighbourhood network banane wali team se milein.",
        },
        href: "/about#about-story",
      },
    ],
  },
  {
    id: "services",
    label: {
      en: "Services",
      hi: "सेवाएं",
      hinglish: "Services",
    },
    summary: {
      en: "Verified home experts, easy bookings & steady local jobs",
      hi: "सत्यापित होम एक्सपर्ट्स, आसान बुकिंग और नियमित काम",
      hinglish: "Verified home experts, easy booking aur regular kaam",
    },
    href: "/solutions/service-partners",
    overviewTitle: {
      en: "Trusted Home Services",
      hi: "भरोसेमंद होम सर्विसेज़",
      hinglish: "Trusted Home Services",
    },
    children: [
      {
        id: "svc-categories",
        label: {
          en: "Everyday Repair & Home Care",
          hi: "रोज़मर्रा की मरम्मत और देखभाल",
          hinglish: "Rozmarra Repair & Home Care",
        },
        description: {
          en: "Verified electricians, plumbers, AC pros and carpenters near your home.",
          hi: "आपके घर के पास सत्यापित इलेक्ट्रीशियन, प्लंबर, AC और बढ़ई सेवाएं।",
          hinglish: "Ghar ke paas verified electricians, plumbers, AC aur carpenter.",
        },
        href: "/solutions/service-partners#services-categories",
      },
      {
        id: "svc-preview",
        label: {
          en: "Simple Time Slots & Tracking",
          hi: "आसान टाइम स्लॉट और ट्रैकिंग",
          hinglish: "Easy Time Slots & Tracking",
        },
        description: {
          en: "Pick your preferred visit hour and follow status from acceptance to completion.",
          hi: "अपनी सुविधा का समय चुनें और काम पूरा होने तक लाइव स्थिति देखें।",
          hinglish: "Apna preferred time choose karein aur kaam complete hone tak track karein.",
        },
        href: "/solutions/service-partners#services-preview",
      },
      {
        id: "svc-safety",
        label: {
          en: "Doorstep Safety & Fixed Prices",
          hi: "दरवाज़े पर सुरक्षा और तय कीमतें",
          hinglish: "Doorstep Safety & Fixed Rates",
        },
        description: {
          en: "Know charges upfront, confirm arrival with a 4-digit PIN, and allow smooth gate entry.",
          hi: "काम से पहले सही दाम जानें और 4-अंकों के PIN से सुरक्षित विज़िट पाएं।",
          hinglish: "Kaam se pehle clear rate dekhein aur 4-digit PIN se safe visit paayein.",
        },
        href: "/solutions/service-partners#services-safety",
      },
    ],
  },
  {
    id: "business",
    label: {
      en: "Business",
      hi: "बिज़नेस",
      hinglish: "Business",
    },
    summary: {
      en: "Take your local shop online & reach nearby families",
      hi: "अपनी लोकल दुकान ऑनलाइन लाएं और पास के ग्राहकों तक पहुंचें",
      hinglish: "Apni local shop online laayein aur aas-paas ke customers paayein",
    },
    href: "/solutions/businesses",
    overviewTitle: {
      en: "Grow Your Local Shop",
      hi: "अपनी दुकान को आगे बढ़ाएं",
      hinglish: "Grow Your Local Shop",
    },
    children: [
      {
        id: "biz-types",
        label: {
          en: "Built for Every Neighbourhood Store",
          hi: "हर मोहल्ले की दुकान के लिए उपयुक्त",
          hinglish: "Har Mohalle Ki Shop Ke Liye",
        },
        description: {
          en: "Made for kirana, medical stores, bakeries, hardware shops and local retailers.",
          hi: "किराना, मेडिकल स्टोर, बेकरी, हार्डवेयर और स्थानीय दुकानदारों के लिए तैयार।",
          hinglish: "Kirana, medical store, bakery, hardware aur local dukaan ke liye best.",
        },
        href: "/solutions/businesses#business-types",
      },
      {
        id: "biz-preview",
        label: {
          en: "Easy Storefront & Daily Orders",
          hi: "आसान डिजिटल दुकान और ऑर्डर",
          hinglish: "Easy Storefront & Daily Orders",
        },
        description: {
          en: "List items, share monthly offers and accept delivery or pickup without hassle.",
          hi: "सामान जोड़ें, मासिक ऑफ़र चलाएं और डिलीवरी या पिकअप ऑर्डर संभालें।",
          hinglish: "Items list karein, offers daalein aur delivery ya pickup orders lein.",
        },
        href: "/solutions/businesses#business-preview",
      },
      {
        id: "biz-benefits",
        label: {
          en: "Loyal Buyers & Direct Customer Chat",
          hi: "नियमित ग्राहक और सीधा संवाद",
          hinglish: "Regular Customers & Direct Chat",
        },
        description: {
          en: "Connect directly with families in your delivery area and turn buyers into regulars.",
          hi: "अपने क्षेत्र के परिवारों से सीधे जुड़ें और नियमित ग्राहक बनाएं।",
          hinglish: "Apne area ke families se seedha judein aur repeat buyers badhaayein.",
        },
        href: "/solutions/businesses#business-benefits",
      },
    ],
  },
  {
    id: "society",
    label: {
      en: "Society",
      hi: "सोसाइटी",
      hinglish: "Society",
    },
    summary: {
      en: "Gate security, committee tools, smart parking & complaint helpdesk",
      hi: "गेट सुरक्षा, कमेटी टूल्स, स्मार्ट पार्किंग और शिकायत समाधान",
      hinglish: "Gate security, committee tools, smart parking aur complaint helpdesk",
    },
    href: "/solutions/societies",
    overviewTitle: {
      en: "Modern Society Living",
      hi: "आधुनिक सोसाइटी प्रबंधन",
      hinglish: "Modern Society Living",
    },
    children: [
      {
        id: "soc-gate",
        label: {
          en: "Gate & Visitor Entry Control",
          hi: "गेट और विज़िटर प्रवेश नियंत्रण",
          hinglish: "Gate & Visitor Entry Control",
        },
        description: {
          en: "Verify guests, cabs and deliveries cleanly on guard tablets & resident phones.",
          hi: "मेहमान, कैब और डिलीवरी को गार्ड टैबलेट व निवासी फ़ोन से तुरंत जांचें।",
          hinglish: "Guests, cabs aur deliveries ko guard desk aur phone se instant verify karein.",
        },
        href: "/solutions/societies#society-operations",
      },
      {
        id: "soc-parking",
        label: {
          en: "Smart Parking & Committee Desk",
          hi: "स्मार्ट पार्किंग और कमेटी डेस्क",
          hinglish: "Smart Parking & Committee Desk",
        },
        description: {
          en: "Track EV slots, resident vehicles, committees & approved service helpers.",
          hi: "EV स्लॉट, निवासी वाहन, समितियाँ और स्वीकृत सर्विस हेल्पर्स आसानी से संभालें।",
          hinglish: "EV slots, vehicles, committees aur helper passes ek jagah manage karein.",
        },
        href: "/solutions/societies#society-operations",
      },
      {
        id: "soc-helpdesk",
        label: {
          en: "Complaints & Quick Worker Assign",
          hi: "शिकायत डेस्क और कारीगर असाइनमेंट",
          hinglish: "Complaints & Worker Assignment",
        },
        description: {
          en: "Residents raise issues in seconds and committees assign checked workers right away.",
          hi: "निवासी तुरंत शिकायत दर्ज करें और कमेटी सत्यापित कारीगर को काम सौंपे।",
          hinglish: "Residents complaint daalein aur committee checked workers ko turant assign karein.",
        },
        href: "/solutions/societies#society-helpdesk",
      },
    ],
  },
  {
    id: "how-it-works",
    label: {
      en: "How It Works",
      hi: "कैसे काम करता है",
      hinglish: "How It Works",
    },
    summary: {
      en: "4 easy everyday steps for families, shops & societies",
      hi: "परिवारों, दुकानों और सोसाइटी के लिए 4 आसान कदम",
      hinglish: "Families, shops aur societies ke liye 4 aasaan steps",
    },
    href: "/how-it-works",
    overviewTitle: {
      en: "Simple Step-by-Step Guide",
      hi: "आसान चरण-दर-चरण मार्गदर्शिका",
      hinglish: "Simple Step-by-Step Guide",
    },
    children: [
      {
        id: "how-steps",
        label: {
          en: "4 Simple Everyday Steps",
          hi: "4 आसान रोज़मर्रा के कदम",
          hinglish: "4 Simple Everyday Steps",
        },
        description: {
          en: "See how joining your street, finding trusted help and ordering work smoothly.",
          hi: "जानें कि अपने मोहल्ले से जुड़ना, मदद पाना और ऑर्डर करना कितना आसान है।",
          hinglish: "Dekhein apne mohalle se judna, help bulana aur order karna kitna easy hai.",
        },
        href: "/how-it-works#how-steps",
      },
      {
        id: "how-interactive",
        label: {
          en: "Interactive Journey for Every Role",
          hi: "हर भूमिका के लिए इंटरैक्टिव यात्रा",
          hinglish: "Har Role Ka Interactive Flow",
        },
        description: {
          en: "Preview how residents, shopkeepers, service pros and society admins use the app.",
          hi: "देखें निवासी, दुकानदार, एक्सपर्ट और सोसाइटी एडमिन ऐप कैसे इस्तेमाल करते हैं।",
          hinglish: "Dekhein residents, shopkeepers, pros aur society admins app kaise chalate hain.",
        },
        href: "/how-it-works#how-interactive",
      },
      {
        id: "how-trust",
        label: {
          en: "Built Around Safety & Privacy",
          hi: "सुरक्षा और निजता का भरोसा",
          hinglish: "Safety & Privacy First",
        },
        description: {
          en: "Every step protects your family with verified profiles and private street access.",
          hi: "सत्यापित प्रोफ़ाइल और सुरक्षित लोकल नेटवर्क हर कदम पर सुरक्षा सुनिश्चित करता है।",
          hinglish: "Verified profiles aur safe street access har step par security dete hain.",
        },
        href: "/how-it-works#how-trust",
      },
    ],
  },
];

export function getNavGroups(locale: Locale) {
  return NAV_GROUPS.map((group) => ({
    id: group.id,
    label: group.label[locale],
    summary: group.summary[locale],
    href: group.href,
    overviewTitle: group.overviewTitle[locale],
    children: group.children.map((child) => ({
      id: child.id,
      label: child.label[locale],
      description: child.description[locale],
      href: child.href,
    })),
  }));
}
