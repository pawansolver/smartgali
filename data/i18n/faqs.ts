import type { Locale, LocalizedText } from "@/data/i18n/types";

export interface LocalizedFAQItem {
  category: string;
  question: string;
  answer: string;
}

const LOCALIZED_FAQS: {
  category: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}[] = [
  {
    category: { en: "Platform", hi: "प्लेटफ़ॉर्म", hinglish: "Platform" },
    question: {
      en: "How does SmartGali connect residents, local shops, service partners, and societies in one platform?",
      hi: "SmartGali निवासियों, स्थानीय दुकानों, सर्विस पार्टनर्स और सोसाइटियों को एक ही प्लेटफ़ॉर्म पर कैसे जोड़ता है?",
      hinglish: "SmartGali residents, local shops, service partners aur societies ko ek hi platform par kaise connect karta hai?",
    },
    answer: {
      en: "SmartGali uses a unified multi-role architecture where location hierarchy, pin-based discovery, real-time messaging, payments, and society permissions work off a shared backend. Residents use a single interface for neighbourhood commerce, home services, social feeds, and society operations, while businesses, service providers, and RWA teams operate dedicated role-scoped dashboards.",
      hi: "SmartGali एक साझा बैकएंड और मल्टी-रोल आर्किटेक्चर पर काम करता है जहाँ लोकेशन पदानुक्रम, पिन-आधारित खोज, रीयल-टाइम चैट, पेमेंट और सोसाइटी अनुमतियाँ एक साथ जुड़ी हैं। निवासी एक ही ऐप से खरीदारी, सेवाएँ, फ़ीड और सोसाइटी कार्य करते हैं, जबकि व्यापारी, प्रोवाइडर और RWA अपने समर्पित डैशबोर्ड चलाते हैं।",
      hinglish: "SmartGali ek unified multi-role architecture use karta hai jahan location hierarchy, pin-based discovery, real-time messaging, payments aur society permissions ek shared backend par chalte hain. Residents ek hi interface se shopping, services, feed aur society tools use karte hain, jabki shops, providers aur RWA teams apne dedicated dashboards chalate hain.",
    },
  },
  {
    category: { en: "Residents", hi: "निवासी", hinglish: "Residents" },
    question: {
      en: "How does pin-based location matching work for shops and services?",
      hi: "दुकानों और सेवाओं के लिए पिन-आधारित लोकेशन मिलान कैसे काम करता है?",
      hinglish: "Shops aur services ke liye pin-based location matching kaise kaam karta hai?",
    },
    answer: {
      en: "SmartGali organizes locations across a normalized hierarchy (Country, State, City, Locality, and Pincode) combined with saved user addresses and map pins. Storefronts and service listings configure explicit coverage areas and service radii so residents only see businesses and providers that actively serve their locality or society.",
      hi: "SmartGali देश, राज्य, शहर, मोहल्ला और पिनकोड के मानकीकृत पदानुक्रम के साथ सेव पते और मैप पिन जोड़ता है। दुकानें और सेवा प्रदाता अपने सटीक कवरेज क्षेत्र और दूरी दायरे तय करते हैं, जिससे निवासियों को केवल वही विकल्प दिखते हैं जो उनके क्षेत्र में सेवा देते हैं।",
      hinglish: "SmartGali normalized location hierarchy (Country, State, City, Locality, Pincode) ko saved user addresses aur map pins ke saath combine karta hai. Shops aur providers apna exact coverage area aur radius configure karte hain taaki residents ko sirf wahi options dikhein jo unke area mein serve karte hain.",
    },
  },
  {
    category: { en: "Partners", hi: "पार्टनर्स", hinglish: "Partners" },
    question: {
      en: "How are local businesses and service partners verified before going live?",
      hi: "लाइव होने से पहले स्थानीय दुकानों और सर्विस पार्टनर्स का सत्यापन कैसे किया जाता है?",
      hinglish: "Live hone se pehle local businesses aur service partners ko kaise verify kiya jaata hai?",
    },
    answer: {
      en: "Both local businesses (6-step onboarding) and service providers (5-step onboarding for individuals or agencies) go through a configurable two-layer KYC workflow covering identity, business/tax documents, bank or UPI payout details, and location coverage review before listings are cleared by platform moderators.",
      hi: "स्थानीय दुकानें (6-चरणीय ऑनबोर्डिंग) और सर्विस पार्टनर्स (व्यक्तिगत या एजेंसी के लिए 5-चरणीय ऑनबोर्डिंग) दोनों दो-स्तरीय KYC प्रक्रिया से गुजरते हैं, जिसमें पहचान, व्यापार/कर दस्तावेज़, बैंक या UPI विवरण और कवरेज समीक्षा शामिल है।",
      hinglish: "Local businesses (6-step onboarding) aur service providers (individual ya agency ke liye 5-step onboarding) dono configurable two-layer KYC workflow se guzarte hain jismein identity, business/tax documents, bank/UPI details aur coverage review hota hai.",
    },
  },
  {
    category: { en: "Residents", hi: "निवासी", hinglish: "Residents" },
    question: {
      en: "What payment methods are supported for marketplace orders and home service bookings?",
      hi: "मार्केटप्लेस ऑर्डर और होम सर्विस बुकिंग के लिए कौन-से भुगतान विकल्प उपलब्ध हैं?",
      hinglish: "Marketplace orders aur home service bookings ke liye kaun-se payment options available hain?",
    },
    answer: {
      en: "SmartGali integrates with Razorpay for online payments alongside Cash on Delivery (COD) support for eligible hyperlocal orders and services, allowing neighbourhoods and local merchants to transact in the mode residents prefer.",
      hi: "SmartGali पात्र स्थानीय ऑर्डर और सेवाओं के लिए Razorpay ऑनलाइन भुगतान के साथ-साथ कैश ऑन डिलीवरी (COD) का भी समर्थन करता है।",
      hinglish: "SmartGali online payments ke liye Razorpay integration ke saath eligible hyperlocal orders aur services par Cash on Delivery (COD) bhi support karta hai.",
    },
  },
  {
    category: { en: "Societies", hi: "सोसाइटी", hinglish: "Societies" },
    question: {
      en: "Can RWAs control which external service providers operate inside their society?",
      hi: "क्या RWA यह नियंत्रित कर सकते हैं कि उनकी सोसाइटी के अंदर कौन-से बाहरी सर्विस प्रोवाइडर काम करें?",
      hinglish: "Kya RWAs control kar sakti hain ki unki society ke andar kaun-se external service providers kaam karein?",
    },
    answer: {
      en: "Yes. SmartGali includes a dedicated Society Service Access Approval module so RWA administrators can review and approve service providers for society-level access, separate from open public locality discovery. Societies also manage domestic worker passes, guard shifts, multi-gate visitor logs, and smart parking.",
      hi: "हाँ। SmartGali में समर्पित सोसाइटी सर्विस एक्सेस अनुमोदन मॉड्यूल है जिससे RWA एडमिन सार्वजनिक खोज से अलग अपनी सोसाइटी के लिए सेवा प्रदाताओं को स्वीकृत कर सकते हैं। इसके साथ घरेलू सहायक पास, गार्ड शिफ़्ट, गेट विज़िटर लॉग और स्मार्ट पार्किंग भी संचालित होते हैं।",
      hinglish: "Haan. SmartGali mein dedicated Society Service Access Approval module hai jisse RWA admins open locality discovery se alag apni society ke liye service providers review aur approve kar sakti hain. Societies helper passes, guard shifts, gate visitor logs aur smart parking bhi manage karti hain.",
    },
  },
  {
    category: { en: "Platform", hi: "प्लेटफ़ॉर्म", hinglish: "Platform" },
    question: {
      en: "Are the metrics, dashboards, and app screens shown on this website live customer data?",
      hi: "क्या इस वेबसाइट पर दिखाए गए डैशबोर्ड और ऐप स्क्रीन वास्तविक ग्राहक डेटा हैं?",
      hinglish: "Kya is website par dikhaye gaye dashboards aur app screens live customer data hain?",
    },
    answer: {
      en: "No. All product previews, mock dashboards, sample addresses, and interface flows on this public showcase website are illustrative frontend mockups created to demonstrate SmartGali's documented workflows. No fabricated customer counts, ratings, or partner metrics are used.",
      hi: "नहीं। इस सार्वजनिक शोकेस वेबसाइट पर दिखाए गए सभी प्रोडक्ट प्रीव्यू, डैशबोर्ड, नमूना पते और इंटरफ़ेस प्रवाह केवल SmartGali की कार्यप्रणाली समझाने के लिए बनाए गए उदाहरण हैं। कोई काल्पनिक ग्राहक संख्या या नकली रेटिंग नहीं जोड़ी गई है।",
      hinglish: "Nahi. Is public showcase website par dikhaye gaye sabhi product previews, mock dashboards, sample addresses aur flows sirf SmartGali ke documented workflows dikhane ke liye illustrative frontend mockups hain. Koi fake customer counts ya ratings add nahi kiye gaye hain.",
    },
  },
];

export function getFaqItems(locale: Locale): LocalizedFAQItem[] {
  return LOCALIZED_FAQS.map((item) => ({
    category: item.category[locale],
    question: item.question[locale],
    answer: item.answer[locale],
  }));
}
