import type { Locale, LocalizedText } from "@/data/i18n/types";
import type { SolutionCapability } from "@/data/solutions";

export interface LocalizedCapability {
  id: string;
  number: string;
  group: LocalizedText;
  title: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  howItWorks: LocalizedText;
  benefit: LocalizedText;
}

export function mapCapabilities(
  items: LocalizedCapability[],
  locale: Locale
): SolutionCapability[] {
  return items.map((c) => ({
    id: c.id,
    number: c.number,
    group: c.group[locale],
    title: c.title[locale],
    problem: c.problem[locale],
    solution: c.solution[locale],
    howItWorks: c.howItWorks[locale],
    benefit: c.benefit[locale],
  }));
}

const RESIDENT_ITEMS: LocalizedCapability[] = [
  {
    id: "res-01",
    number: "01",
    group: { en: "Discovery & Location", hi: "खोज और लोकेशन", hinglish: "Discovery & Location" },
    title: { en: "Unified Home Dashboard", hi: "एकीकृत होम डैशबोर्ड", hinglish: "Unified Home Dashboard" },
    problem: {
      en: "Residents have to open different apps for shopping, home repairs, society notices, and local updates.",
      hi: "खरीदारी, होम रिपेयर, सोसाइटी नोटिस और स्थानीय खबरों के लिए अलग-अलग ऐप खोलने पड़ते हैं।",
      hinglish: "Shopping, ghar ki repair, society notices aur local updates ke liye alag-alag apps kholne padte hain.",
    },
    solution: {
      en: "One personalized home dashboard surfacing nearby shops, services, society circulars, and community feed.",
      hi: "एक ही होम स्क्रीन जो नज़दीकी दुकानें, सेवाएँ, सोसाइटी सूचनाएँ और कम्युनिटी फ़ीड दिखाती है।",
      hinglish: "Ek personalized home dashboard jo aas-paas ki shops, services, society notices aur community feed ek saath dikhata hai.",
    },
    howItWorks: {
      en: "Loads locality-aware widgets tailored to your active address and approved society membership.",
      hi: "आपके सक्रिय पते और स्वीकृत सोसाइटी सदस्यता के आधार पर स्थानीय विजेट दिखाता है।",
      hinglish: "Aapke active address aur approved society membership ke hisaab se local widgets load karta hai.",
    },
    benefit: {
      en: "Everything needed for daily neighbourhood life in one opening screen.",
      hi: "दैनिक मोहल्ला जीवन की हर ज़रूरत एक ही शुरुआती स्क्रीन पर।",
      hinglish: "Rozana ki mohalla life ki har zaroorat ek hi opening screen par.",
    },
  },
  {
    id: "res-02",
    number: "02",
    group: { en: "Discovery & Location", hi: "खोज और लोकेशन", hinglish: "Discovery & Location" },
    title: { en: "Location and Saved Addresses", hi: "लोकेशन और सेव पते", hinglish: "Location & Saved Addresses" },
    problem: {
      en: "Re-entering full flat, tower, and landmark details on every order wastes time.",
      hi: "हर ऑर्डर पर फ़्लैट, टॉवर और लैंडमार्क दोबारा लिखने में समय बर्बाद होता है।",
      hinglish: "Har order par flat, tower aur landmark dobara type karne mein time waste hota hai.",
    },
    solution: {
      en: "Normalized saved addresses linked to locality pins for home, family, and society units.",
      hi: "घर, परिवार और सोसाइटी यूनिट के लिए लोकेशन पिन से जुड़े मानकीकृत सेव पते।",
      hinglish: "Home, family aur society units ke liye locality pins se linked saved addresses.",
    },
    howItWorks: {
      en: "Switch saved addresses or map pins anytime to dynamically refresh eligible shops and services.",
      hi: "पात्र दुकानों और सेवाओं को तुरंत रीफ़्रेश करने के लिए कभी भी सेव पता या मैप पिन बदलें।",
      hinglish: "Eligible shops aur services turant refresh karne ke liye kabhi bhi saved address ya map pin switch karein.",
    },
    benefit: {
      en: "Faster checkouts and accurate hyperlocal matching across multiple neighbourhoods.",
      hi: "कई मोहल्लों में तेज़ चेकआउट और सटीक स्थानीय मिलान।",
      hinglish: "Fast checkouts aur multiple neighbourhoods mein accurate hyperlocal matching.",
    },
  },
  {
    id: "res-03",
    number: "03",
    group: { en: "Hyperlocal Commerce", hi: "स्थानीय कॉमर्स", hinglish: "Hyperlocal Commerce" },
    title: { en: "Local Shops Marketplace", hi: "स्थानीय दुकानों का मार्केटप्लेस", hinglish: "Local Shops Marketplace" },
    problem: {
      en: "Trusted neighbourhood kiranas, hardware stores, and pharmacies are invisible online.",
      hi: "भरोसेमंद मोहल्ला किराना, हार्डवेयर और मेडिकल स्टोर ऑनलाइन आसानी से नहीं दिखते।",
      hinglish: "Bharosemand mohalle ki kirana, hardware aur medical shops online nazar nahi aatin.",
    },
    solution: {
      en: "Pin-matched digital directory and storefront marketplace of verified nearby shops.",
      hi: "सत्यापित नज़दीकी दुकानों की पिन-आधारित डिजिटल डायरेक्टरी और स्टोरफ्रंट मार्केटप्लेस।",
      hinglish: "Verified nearby shops ki pin-matched digital directory aur storefront marketplace.",
    },
    howItWorks: {
      en: "Browse categories or search local storefronts filtered by your delivery radius and availability.",
      hi: "अपनी डिलीवरी दूरी और उपलब्धता के अनुसार श्रेणी या नाम से दुकानें खोजें।",
      hinglish: "Delivery radius aur availability ke hisaab se categories browse karein ya local shops search karein.",
    },
    benefit: {
      en: "Support local neighbourhood shops with modern digital convenience.",
      hi: "आधुनिक डिजिटल सुविधा के साथ अपने मोहल्ले की दुकानों को सहयोग दें।",
      hinglish: "Modern digital suvidha ke saath apne mohalle ki local shops ko support karein.",
    },
  },
  {
    id: "res-04",
    number: "04",
    group: { en: "Hyperlocal Commerce", hi: "स्थानीय कॉमर्स", hinglish: "Hyperlocal Commerce" },
    title: { en: "Product Discovery and Dynamic Variants", hi: "प्रोडक्ट खोज और डायनामिक वेरिएंट्स", hinglish: "Product Discovery & Dynamic Variants" },
    problem: {
      en: "Text-only ordering leads to wrong pack sizes, missing variants, and price surprises.",
      hi: "सिर्फ़ लिखकर ऑर्डर करने से गलत पैक साइज़ और कीमत की ग़लतफ़हमियाँ होती हैं।",
      hinglish: "Sirf message likh kar order karne se galat pack size aur rate ki confusion hoti hai.",
    },
    solution: {
      en: "Structured product pages showing images, category specifications, and selectable variants.",
      hi: "फ़ोटो, श्रेणी विवरण और चुनने योग्य वेरिएंट्स दिखाने वाले सुव्यवस्थित उत्पाद पेज।",
      hinglish: "Images, category specs aur selectable variants dikhane wale structured product pages.",
    },
    howItWorks: {
      en: "Pick exact pack weights, brands, colors, or sizes from a dynamic variant selector with clear GST pricing.",
      hi: "स्पष्ट GST मूल्य के साथ डायनामिक वेरिएंट चयनकर्ता से सटीक वजन, ब्रांड या आकार चुनें।",
      hinglish: "Clear GST pricing ke saath dynamic variant selector se exact pack weight, brand, color ya size choose karein.",
    },
    benefit: {
      en: "Zero guesswork when ordering everyday essentials or specialty neighbourhood items.",
      hi: "रोज़मर्रा की सामग्री या विशेष वस्तुएँ मँगवाते समय कोई अनिश्चितता नहीं।",
      hinglish: "Daily essentials ya specialty items order karte waqt zero guesswork.",
    },
  },
  {
    id: "res-05",
    number: "05",
    group: { en: "Hyperlocal Commerce", hi: "स्थानीय कॉमर्स", hinglish: "Hyperlocal Commerce" },
    title: { en: "Cart and Checkout", hi: "कार्ट और चेकआउट", hinglish: "Cart & Checkout" },
    problem: {
      en: "Informal phone or chat orders lack itemized totals, offer application, or payment clarity.",
      hi: "अनौपचारिक फ़ोन या चैट ऑर्डर में आइटम-वार बिल, ऑफ़र छूट या भुगतान विकल्प स्पष्ट नहीं होते।",
      hinglish: "Phone ya chat orders mein itemized total, offers aur payment clarity nahi hoti.",
    },
    solution: {
      en: "Structured cart and checkout supporting storefront offers, Razorpay online payments, and COD.",
      hi: "स्टोर ऑफ़र, Razorpay ऑनलाइन भुगतान और कैश ऑन डिलीवरी (COD) समर्थन वाला सुव्यवस्थित चेकआउट।",
      hinglish: "Storefront offers, Razorpay online payments aur COD support karne wala structured cart & checkout.",
    },
    howItWorks: {
      en: "Review items, apply eligible offers, select your saved address, and confirm via Razorpay or Cash on Delivery.",
      hi: "सामान जाँचें, पात्र ऑफ़र लागू करें, पता चुनें और Razorpay या COD से ऑर्डर पक्का करें।",
      hinglish: "Items check karein, offers apply karein, saved address chunein aur Razorpay ya COD se confirm karein.",
    },
    benefit: {
      en: "Transparent billing with flexible payment options suited to local commerce.",
      hi: "स्थानीय खरीदारी के अनुकूल लचीले भुगतान विकल्पों के साथ पारदर्शी बिलिंग।",
      hinglish: "Local commerce ke hisaab se flexible payment options aur transparent billing.",
    },
  },
  {
    id: "res-06",
    number: "06",
    group: { en: "Hyperlocal Commerce", hi: "स्थानीय कॉमर्स", hinglish: "Hyperlocal Commerce" },
    title: { en: "Home Delivery and Store Pickup", hi: "होम डिलीवरी और स्टोर पिकअप", hinglish: "Home Delivery & Store Pickup" },
    problem: {
      en: "Waiting at home for quick local items or queuing at the shop counter reduces flexibility.",
      hi: "छोटे सामान के लिए घर पर इंतज़ार या दुकान के काउंटर पर कतार समय लेती है।",
      hinglish: "Chhote items ke liye ghar par wait karna ya dukaan par line lagana time leta hai.",
    },
    solution: {
      en: "Dual fulfillment options letting residents choose doorstep delivery or express store pickup.",
      hi: "दोहरा विकल्प जिससे निवासी डोरस्टेप डिलीवरी या एक्सप्रेस स्टोर पिकअप चुन सकते हैं।",
      hinglish: "Dual fulfillment jisse residents doorstep delivery ya quick store pickup choose kar sakte hain.",
    },
    howItWorks: {
      en: "Select delivery or pickup at checkout and receive real-time readiness updates from the merchant.",
      hi: "चेकआउट पर डिलीवरी या पिकअप चुनें और दुकानदार से ऑर्डर तैयार होने का तुरंत अलर्ट पाएँ।",
      hinglish: "Checkout par delivery ya pickup select karein aur merchant se real-time readiness alert paayein.",
    },
    benefit: {
      en: "Fulfillment on your schedule whether you want doorstep convenience or quick walk-in pickup.",
      hi: "आपकी सुविधा के अनुसार डोरस्टेप डिलीवरी या तेज़ काउंटर पिकअप।",
      hinglish: "Aapke schedule ke hisaab se ghar par delivery ya walk-in store pickup.",
    },
  },
  {
    id: "res-07",
    number: "07",
    group: { en: "Home Services", hi: "होम सर्विसेज़", hinglish: "Home Services" },
    title: { en: "Home Services Discovery", hi: "होम सर्विसेज़ खोज", hinglish: "Home Services Discovery" },
    problem: {
      en: "Finding reliable electricians, plumbers, cleaners, or technicians takes repeated local referrals.",
      hi: "भरोसेमंद इलेक्ट्रिशियन, प्लंबर या क्लीनर खोजने के लिए बार-बार पूछना पड़ता है।",
      hinglish: "Reliable electricians, plumbers, cleaners ya technicians dhoondhne mein baar-baar referrals lene padte hain.",
    },
    solution: {
      en: "Verified home services directory categorized by trade and filtered by your locality or society approval.",
      hi: "काम की श्रेणी, मोहल्ले और सोसाइटी अनुमति के अनुसार फ़िल्टर की गई सत्यापित होम सर्विस डायरेक्टरी।",
      hinglish: "Trade category, locality aur society approval ke hisaab se filtered verified home services directory.",
    },
    howItWorks: {
      en: "Search service listings, inspect KYC-verified badges, portfolio work, highlights, and safe terms.",
      hi: "सेवाएँ खोजें, KYC-सत्यापित बैज, पिछले कार्य फ़ोटो, मुख्य बिंदु और सुरक्षा शर्तें देखें।",
      hinglish: "Service listings search karein, KYC-verified badges, portfolio work aur safe terms check karein.",
    },
    benefit: {
      en: "Peace of mind when inviting service technicians into your home.",
      hi: "घर में सेवा तकनीशियन बुलाते समय पूरा मानसिक सुकून और भरोसा।",
      hinglish: "Ghar par service technician bulate waqt poora bharosa aur peace of mind.",
    },
  },
  {
    id: "res-08",
    number: "08",
    group: { en: "Home Services", hi: "होम सर्विसेज़", hinglish: "Home Services" },
    title: { en: "Service Packages and Add-ons", hi: "सर्विस पैकेज और ऐड-ऑन", hinglish: "Service Packages & Add-ons" },
    problem: {
      en: "Vague inspection quotes often escalate unexpectedly once work starts.",
      hi: "शुरू में अस्पष्ट अनुमान काम शुरू होने के बाद अचानक बढ़ जाते हैं।",
      hinglish: "Pehle diye gaye vague quotes kaam shuru hone ke baad achanak badh jaate hain.",
    },
    solution: {
      en: "Itemized service packages with clear scope definitions and optional add-on tasks.",
      hi: "स्पष्ट कार्य विवरण और वैकल्पिक ऐड-ऑन कार्यों वाले आइटम-वार सर्विस पैकेज।",
      hinglish: "Clear scope aur optional add-on tasks wale itemized service packages.",
    },
    howItWorks: {
      en: "Select a base package, include any extra add-ons needed, and review an upfront cost breakdown.",
      hi: "बेस पैकेज चुनें, ज़रूरत के अनुसार ऐड-ऑन जोड़ें और पहले से कुल लागत देखें।",
      hinglish: "Base package select karein, zaroori add-ons jodein aur booking se pehle cost breakdown dekhein.",
    },
    benefit: {
      en: "Clear pricing expectations before booking a visit.",
      hi: "विज़िट बुक करने से पहले ही स्पष्ट और पारदर्शी कीमत की जानकारी।",
      hinglish: "Visit book karne se pehle hi clear pricing expectations.",
    },
  },
  {
    id: "res-09",
    number: "09",
    group: { en: "Home Services", hi: "होम सर्विसेज़", hinglish: "Home Services" },
    title: { en: "Booking and Slot Selection", hi: "बुकिंग और स्लॉट चयन", hinglish: "Booking & Slot Selection" },
    problem: {
      en: "Back-and-forth calls to coordinate technician timing lead to missed visits.",
      hi: "तकनीशियन के साथ समय तय करने के लिए बार-बार कॉल करने पर भी विज़िट छूट जाती हैं।",
      hinglish: "Technician ke saath timing fix karne ke calls mein aksar visits miss ho jaati hain.",
    },
    solution: {
      en: "Live time-slot selection reflecting the provider's working hours, breaks, and daily booking capacity.",
      hi: "प्रोवाइडर के कार्य समय, लंच ब्रेक और दैनिक क्षमता को दर्शाने वाला लाइव टाइम-स्लॉट चयन।",
      hinglish: "Provider ke working hours, lunch breaks aur daily capacity dikhane wala live time-slot selection.",
    },
    howItWorks: {
      en: "Choose an open date and slot, confirm your address, and receive a 4-digit Doorstep Safety PIN.",
      hi: "उपलब्ध तारीख और स्लॉट चुनें, पता पक्का करें और 4-अंकों का डोरस्टेप सेफ़्टी PIN पाएँ।",
      hinglish: "Open date aur slot chunein, address confirm karein aur 4-digit Doorstep Safety PIN paayein.",
    },
    benefit: {
      en: "Confirmed appointments with physical safety verification at your doorstep.",
      hi: "दरवाज़े पर भौतिक सुरक्षा सत्यापन के साथ सुनिश्चित अपॉइंटमेंट।",
      hinglish: "Doorstep physical safety verification ke saath confirmed appointments.",
    },
  },
  {
    id: "res-10",
    number: "10",
    group: { en: "Home Services", hi: "होम सर्विसेज़", hinglish: "Home Services" },
    title: { en: "Order and Booking Tracking", hi: "ऑर्डर और बुकिंग ट्रैकिंग", hinglish: "Order & Booking Tracking" },
    problem: {
      en: "Customers remain in the dark once an order or service request is placed.",
      hi: "ऑर्डर या सर्विस बुक करने के बाद ग्राहकों को प्रगति की स्पष्ट जानकारी नहीं मिलती।",
      hinglish: "Order ya service request karne ke baad customers ko live progress nahi dikhti.",
    },
    solution: {
      en: "Real-time status timelines powered by Socket.IO and push notifications from acceptance to completion.",
      hi: "स्वीकृति से पूर्णता तक Socket.IO और पुश अलर्ट द्वारा संचालित रीयल-टाइम स्थिति टाइमलाइन।",
      hinglish: "Acceptance se completion tak Socket.IO aur push notifications par chalne wali real-time status timeline.",
    },
    howItWorks: {
      en: "Follow live order packing/dispatch states or 8-stage service milestones directly in the app.",
      hi: "ऐप में सीधे ऑर्डर पैकिंग/डिस्पैच चरण या 8-चरणीय सर्विस प्रगति देखें।",
      hinglish: "App mein seedhe live order packing/dispatch ya 8-stage service milestones track karein.",
    },
    benefit: {
      en: "Complete visibility without making repeated follow-up calls.",
      hi: "बार-बार फ़ोन किए बिना हर चरण की पूरी जानकारी।",
      hinglish: "Baar-baar follow-up calls kiye bina complete visibility.",
    },
  },
  {
    id: "res-11",
    number: "11",
    group: { en: "Community & Social", hi: "कम्युनिटी और सोशल", hinglish: "Community & Social" },
    title: { en: "Neighbourhood Social Feed", hi: "मोहल्ला सोशल फ़ीड", hinglish: "Neighbourhood Social Feed" },
    problem: {
      en: "Relevant local updates get buried in global social algorithms or noisy forwards.",
      hi: "ज़रूरी स्थानीय अपडेट वैश्विक सोशल मीडिया एल्गोरिद्म या फ़ॉरवर्ड में दब जाते हैं।",
      hinglish: "Kaam ki local updates global social feeds ya noisy forwards ke neeche dab jaati hain.",
    },
    solution: {
      en: "Geo-fenced neighbourhood feed for local recommendations, civic alerts, photos, and questions.",
      hi: "स्थानीय सिफारिशों, नागरिक अलर्ट, फ़ोटो और सवालों के लिए जियो-फ़ेंस्ड मोहल्ला फ़ीड।",
      hinglish: "Local recommendations, civic alerts, photos aur questions ke liye geo-fenced mohalla feed.",
    },
    howItWorks: {
      en: "Post updates, like, comment, share, save posts, or report inappropriate content within your locality.",
      hi: "अपने मोहल्ले में अपडेट पोस्ट करें, लाइक, कमेंट, शेयर, सेव या अनुचित सामग्री की रिपोर्ट करें।",
      hinglish: "Apni locality mein updates post karein, like, comment, share, save karein ya report karein.",
    },
    benefit: {
      en: "Stay informed about what actually matters on your street and sector.",
      hi: "अपनी गली और सेक्टर से जुड़ी महत्वपूर्ण बातों से हमेशा अवगत रहें।",
      hinglish: "Apni gali aur sector ki asli zaroori baaton se hamesha updated rahein.",
    },
  },
  {
    id: "res-12",
    number: "12",
    group: { en: "Community & Social", hi: "कम्युनिटी और सोशल", hinglish: "Community & Social" },
    title: { en: "Nearby Residents and Communities", hi: "नज़दीकी निवासी और कम्युनिटी", hinglish: "Nearby Residents & Communities" },
    problem: {
      en: "New residents and families struggle to meet neighbours with shared interests.",
      hi: "नए निवासियों और परिवारों को समान रुचियों वाले पड़ोसियों से जुड़ने में कठिनाई होती है।",
      hinglish: "Naye residents aur families ko same-interest wale padosiyon se milne mein mushkil hoti hai.",
    },
    solution: {
      en: "Location-aware community groups and resident discovery with privacy controls.",
      hi: "गोपनीयता नियंत्रण के साथ लोकेशन-आधारित कम्युनिटी समूह और पड़ोसी खोज।",
      hinglish: "Privacy controls ke saath location-aware community groups aur resident discovery.",
    },
    howItWorks: {
      en: "Join public or approval-gated hobby groups, RWA boards, and local circles.",
      hi: "सार्वजनिक या एडमिन-स्वीकृत हॉबी ग्रुप्स, RWA बोर्ड और स्थानीय समूहों से जुड़ें।",
      hinglish: "Public ya approval-gated hobby groups, RWA boards aur local circles join karein.",
    },
    benefit: {
      en: "Stronger neighbourhood trust and genuine local connections.",
      hi: "मज़बूत पड़ोसी विश्वास और सार्थक स्थानीय संबंध।",
      hinglish: "Stronger mohalla trust aur genuine local connections.",
    },
  },
  {
    id: "res-13",
    number: "13",
    group: { en: "Community & Social", hi: "कम्युनिटी और सोशल", hinglish: "Community & Social" },
    title: { en: "Events and RSVP", hi: "इवेंट्स और RSVP", hinglish: "Events & RSVP" },
    problem: {
      en: "Workshops, festivals, and apartment meets lack a central local calendar and headcount tracker.",
      hi: "कार्यशालाओं, त्योहारों और अपार्टमेंट आयोजनों के लिए कोई साझा स्थानीय कैलेंडर नहीं होता।",
      hinglish: "Workshops, festivals aur apartment meets ke liye koi central local calendar aur RSVP tracker nahi hota.",
    },
    solution: {
      en: "Nearby events directory with invitations, attendee lists, and one-tap RSVP.",
      hi: "निमंत्रण, प्रतिभागी सूची और एक-टैप RSVP वाली नज़दीकी कार्यक्रम निर्देशिका।",
      hinglish: "Invitations, attendee lists aur one-tap RSVP wali nearby events directory.",
    },
    howItWorks: {
      en: "Discover upcoming events near your pin, RSVP your attendance, and receive event reminders.",
      hi: "अपने पिन के पास आगामी इवेंट खोजें, RSVP करें और समय पर रिमाइंडर पाएँ।",
      hinglish: "Apne pin ke paas upcoming events dekhein, RSVP karein aur reminders paayein.",
    },
    benefit: {
      en: "Never miss meaningful community gatherings around your neighbourhood.",
      hi: "अपने आस-पास के किसी भी महत्वपूर्ण सामुदायिक आयोजन को न चूकें।",
      hinglish: "Apne aas-paas ki koi bhi meaningful community gathering miss na karein.",
    },
  },
  {
    id: "res-14",
    number: "14",
    group: { en: "Community & Social", hi: "कम्युनिटी और सोशल", hinglish: "Community & Social" },
    title: { en: "Group Communication", hi: "समूह संवाद", hinglish: "Group Communication" },
    problem: {
      en: "Unmoderated messaging groups expose personal phone numbers to strangers.",
      hi: "अनियंत्रित मैसेजिंग ग्रुप्स में अनजान लोगों को व्यक्तिगत फ़ोन नंबर दिख जाते हैं।",
      hinglish: "Unmoderated messaging groups mein personal phone numbers strangers ko dikh jaate hain.",
    },
    solution: {
      en: "Synchronized community group chats with admin moderation, announcements, and polls.",
      hi: "एडमिन मॉडरेशन, घोषणाओं और मतदान के साथ समन्वित कम्युनिटी ग्रुप चैट।",
      hinglish: "Admin moderation, announcements aur polls ke saath synced community group chats.",
    },
    howItWorks: {
      en: "Approved community members automatically join moderated group chat channels.",
      hi: "स्वीकृत कम्युनिटी सदस्य स्वतः मॉडरेट किए गए ग्रुप चैट चैनल में जुड़ जाते हैं।",
      hinglish: "Approved community members automatically moderated group chat channels mein join ho jaate hain.",
    },
    benefit: {
      en: "Organized, respectful local group conversations without exposing personal contacts.",
      hi: "निजी नंबर साझा किए बिना व्यवस्थित और मर्यादित समूह बातचीत।",
      hinglish: "Personal contacts expose kiye bina organized aur respectful group conversations.",
    },
  },
  {
    id: "res-15",
    number: "15",
    group: { en: "Community & Social", hi: "कम्युनिटी और सोशल", hinglish: "Community & Social" },
    title: { en: "One-to-One Real-Time Chat", hi: "1:1 रीयल-टाइम चैट", hinglish: "One-to-One Real-Time Chat" },
    problem: {
      en: "Coordinating with a neighbour, shopkeeper, or provider shouldn't require sharing personal numbers upfront.",
      hi: "पड़ोसी, दुकानदार या प्रोवाइडर से तालमेल करने के लिए पहले ही मोबाइल नंबर देना ज़रूरी नहीं होना चाहिए।",
      hinglish: "Padosi, dukandaar ya provider se baat karne ke liye personal number share karna zaroori nahi hona chahiye.",
    },
    solution: {
      en: "Socket.IO powered 1:1 messaging with media sharing, read receipts, and presence indicators.",
      hi: "मीडिया शेयरिंग, रीड रसीद और ऑनलाइन स्थिति के साथ Socket.IO आधारित 1:1 चैट।",
      hinglish: "Media sharing, read receipts aur online presence ke saath Socket.IO powered 1:1 messaging.",
    },
    howItWorks: {
      en: "Start private conversations directly from storefronts, profiles, or events inside SmartGali.",
      hi: "SmartGali के अंदर स्टोरफ्रंट, प्रोफ़ाइल या इवेंट्स से सीधे निजी बातचीत शुरू करें।",
      hinglish: "SmartGali ke andar storefronts, profiles ya events se seedhe private chat start karein.",
    },
    benefit: {
      en: "Fast, private neighbourhood coordination in real time.",
      hi: "रीयल-टाइम में तेज़ और गोपनीय स्थानीय समन्वय।",
      hinglish: "Real time mein fast aur private neighbourhood coordination.",
    },
  },
];

const BUSINESS_ITEMS: LocalizedCapability[] = [
  {
    id: "biz-01",
    number: "01",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Business Registration", hi: "बिज़नेस पंजीकरण", hinglish: "Business Registration" },
    problem: {
      en: "Local shopkeepers avoid digital platforms when registration demands complex enterprise paperwork upfront.",
      hi: "शुरुआत में जटिल कागज़ी प्रक्रिया होने पर स्थानीय दुकानदार डिजिटल प्लेटफ़ॉर्म से कतराते हैं।",
      hinglish: "Starting mein complex paperwork hone par local dukandaar digital platforms se door rehte hain.",
    },
    solution: {
      en: "Accessible merchant registration integrated directly inside the SmartGali ecosystem.",
      hi: "सीधे SmartGali इकोसिस्टम में जुड़ा सरल और सुलभ मर्चेंट पंजीकरण।",
      hinglish: "Seedhe SmartGali ecosystem ke andar integrated simple merchant registration.",
    },
    howItWorks: {
      en: "Register your business account and launch the guided merchant setup flow.",
      hi: "अपना बिज़नेस अकाउंट बनाएँ और चरणबद्ध मर्चेंट सेटअप शुरू करें।",
      hinglish: "Apna business account register karein aur guided merchant setup launch karein.",
    },
    benefit: {
      en: "Fast digital entry for neighbourhood stores of every size.",
      hi: "हर आकार की मोहल्ला दुकान के लिए तेज़ डिजिटल शुरुआत।",
      hinglish: "Har size ki local shop ke liye fast digital entry.",
    },
  },
  {
    id: "biz-02",
    number: "02",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Six-Step Business Onboarding", hi: "6-चरणीय बिज़नेस ऑनबोर्डिंग", hinglish: "Six-Step Business Onboarding" },
    problem: {
      en: "Unstructured profile forms leave merchants confused about what is required to go live.",
      hi: "अव्यवस्थित फ़ॉर्म दुकानदारों को भ्रमित करते हैं कि लाइव होने के लिए क्या ज़रूरी है।",
      hinglish: "Unstructured profile forms merchants ko confuse karte hain ki live hone ke liye kya chahiye.",
    },
    solution: {
      en: "Guided 6-step onboarding capturing profile, tax, location, documents, banking, and review status.",
      hi: "प्रोफ़ाइल, टैक्स, लोकेशन, दस्तावेज़, बैंकिंग और समीक्षा को सँभालने वाली 6-चरणीय प्रक्रिया।",
      hinglish: "Profile, tax, location, documents, banking aur review status capture karne wali guided 6-step onboarding.",
    },
    howItWorks: {
      en: "Progress clearly step by step with draft persistence until submission.",
      hi: "सबमिट करने तक ड्राफ़्ट सेव रहते हुए चरण दर चरण आगे बढ़ें।",
      hinglish: "Submission tak draft save rakhte hue step by step aage badhein.",
    },
    benefit: {
      en: "Higher completion quality and fewer verification rejections.",
      hi: "बेहतर प्रोफ़ाइल गुणवत्ता और कम सत्यापन अस्वीकृति।",
      hinglish: "Better completion quality aur kam verification rejections.",
    },
  },
  {
    id: "biz-03",
    number: "03",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Business Identity and Tax Details", hi: "बिज़नेस पहचान और कर विवरण", hinglish: "Business Identity & Tax Details" },
    problem: {
      en: "Missing GSTIN or shop classification creates billing and compliance mismatches.",
      hi: "GSTIN या दुकान श्रेणी न होने से बिलिंग और अनुपालन में त्रुटियाँ आती हैं।",
      hinglish: "GSTIN ya shop category na hone se billing aur compliance mein mismatches aate hain.",
    },
    solution: {
      en: "Structured business identity and tax configuration supporting registered and small merchants.",
      hi: "पंजीकृत और छोटे व्यापारियों दोनों के लिए संरचित बिज़नेस पहचान व कर सेटअप।",
      hinglish: "Registered aur small merchants dono ke liye structured business identity aur tax configuration.",
    },
    howItWorks: {
      en: "Capture legal store name, business category, and applicable tax/GST registration metadata.",
      hi: "दुकान का कानूनी नाम, श्रेणी और लागू कर/GST पंजीकरण विवरण दर्ज करें।",
      hinglish: "Store ka legal name, category aur applicable tax/GST metadata enter karein.",
    },
    benefit: {
      en: "Compliant digital invoices and transparent customer trust.",
      hi: "नियम-सम्मत डिजिटल बिल और स्पष्ट ग्राहक विश्वास।",
      hinglish: "Compliant digital invoices aur transparent customer trust.",
    },
  },
  {
    id: "biz-04",
    number: "04",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Map Pin and Delivery Coverage", hi: "मैप पिन और डिलीवरी कवरेज", hinglish: "Map Pin & Delivery Coverage" },
    problem: {
      en: "Receiving orders from outside your practical delivery zone wastes merchant time.",
      hi: "व्यावहारिक डिलीवरी सीमा से बाहर के ऑर्डर आने से समय और संसाधन बर्बाद होते हैं।",
      hinglish: "Practical delivery zone ke bahar se orders aane par merchant ka time waste hota hai.",
    },
    solution: {
      en: "Exact storefront map pin placement with configurable delivery radius and coverage areas.",
      hi: "निर्धारित डिलीवरी दायरे और कवरेज क्षेत्रों के साथ सटीक स्टोरफ्रंट मैप पिन।",
      hinglish: "Configurable delivery radius aur coverage areas ke saath exact storefront map pin.",
    },
    howItWorks: {
      en: "Drop your storefront pin and specify localities, pincodes, or radial distance you serve.",
      hi: "अपनी दुकान का पिन सेट करें और वे मोहल्ले, पिनकोड या किमी दूरी चुनें जहाँ आप डिलीवरी करते हैं।",
      hinglish: "Storefront pin set karein aur localities, pincodes ya radial km distance specify karein.",
    },
    benefit: {
      en: "Only receive orders you can reliably fulfill on time.",
      hi: "केवल वे ऑर्डर पाएँ जिन्हें आप समय पर भरोसेमंद तरीके से पूरा कर सकें।",
      hinglish: "Sirf wahi orders receive karein jo aap time par reliably fulfill kar sakein.",
    },
  },
  {
    id: "biz-05",
    number: "05",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Dynamic Two-Layer KYC Workflow", hi: "डायनामिक दो-स्तरीय KYC कार्यप्रवाह", hinglish: "Dynamic Two-Layer KYC Workflow" },
    problem: {
      en: "Generic listings without verified ownership reduce buyer confidence.",
      hi: "सत्यापित स्वामित्व के बिना सामान्य लिस्टिंग ग्राहकों का भरोसा कम करती हैं।",
      hinglish: "Verified ownership ke bina generic listings buyer confidence kam karti hain.",
    },
    solution: {
      en: "Two-layer KYC combining identity verification and business/store documentation review.",
      hi: "पहचान सत्यापन और दुकान/व्यापार दस्तावेज़ समीक्षा को जोड़ने वाला दो-स्तरीय KYC।",
      hinglish: "Identity verification aur business/store document review combine karne wala two-layer KYC.",
    },
    howItWorks: {
      en: "Upload KYC documents securely; platform admins verify both layers with clear status updates.",
      hi: "सुरक्षित रूप से KYC दस्तावेज़ अपलोड करें; एडमिन दोनों स्तरों का सत्यापन करते हैं।",
      hinglish: "Securely KYC documents upload karein; admins clear status updates ke saath dono layers verify karte hain.",
    },
    benefit: {
      en: "Verified merchant credibility across the neighbourhood marketplace.",
      hi: "मोहल्ला मार्केटप्लेस में सत्यापित व्यापारी विश्वसनीयता।",
      hinglish: "Neighbourhood marketplace mein verified merchant credibility.",
    },
  },
  {
    id: "biz-06",
    number: "06",
    group: { en: "Onboarding & Compliance", hi: "ऑनबोर्डिंग और अनुपालन", hinglish: "Onboarding & Compliance" },
    title: { en: "Bank and UPI Details", hi: "बैंक और UPI विवरण", hinglish: "Bank & UPI Details" },
    problem: {
      en: "Fragmented payment tracking across personal UPI apps complicates reconciliation.",
      hi: "व्यक्तिगत UPI ऐप्स में बिखरे भुगतान मिलान और हिसाब को जटिल बनाते हैं।",
      hinglish: "Personal UPI apps mein bikhre payments track aur reconcile karna mushkil hota hai.",
    },
    solution: {
      en: "Structured merchant bank account and UPI payout configuration inside onboarding.",
      hi: "ऑनबोर्डिंग के अंदर ही संरचित व्यापारी बैंक खाता और UPI पेआउट सेटअप।",
      hinglish: "Onboarding ke andar hi structured merchant bank account aur UPI payout configuration.",
    },
    howItWorks: {
      en: "Link settlement account details alongside Razorpay online and COD payment modes.",
      hi: "Razorpay ऑनलाइन और COD भुगतान माध्यमों के साथ अपना निपटान खाता लिंक करें।",
      hinglish: "Razorpay online aur COD payment modes ke saath settlement account link karein.",
    },
    benefit: {
      en: "Clean settlement setup ready for digital neighbourhood commerce.",
      hi: "डिजिटल स्थानीय व्यापार के लिए तैयार साफ़-सुथरा भुगतान निपटान।",
      hinglish: "Digital mohalla commerce ke liye ready clean settlement setup.",
    },
  },
  {
    id: "biz-07",
    number: "07",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Digital Storefront", hi: "डिजिटल स्टोरफ्रंट", hinglish: "Digital Storefront" },
    problem: {
      en: "Building and maintaining a standalone e-commerce website is costly for local shops.",
      hi: "स्थानीय दुकानों के लिए अलग ई-कॉमर्स वेबसाइट बनाना और सँभालना खर्चीला होता है।",
      hinglish: "Local shops ke liye alag e-commerce website banana aur chalana mehenga padta hai.",
    },
    solution: {
      en: "Dedicated SmartGali digital storefront displaying timings, catalog, offers, and reviews.",
      hi: "दुकान का समय, कैटलॉग, ऑफ़र और समीक्षाएँ दिखाने वाला समर्पित डिजिटल स्टोरफ्रंट।",
      hinglish: "Timings, catalog, offers aur reviews dikhane wala dedicated SmartGali digital storefront.",
    },
    howItWorks: {
      en: "Once verified, your storefront becomes discoverable to nearby pin-matched residents.",
      hi: "सत्यापित होते ही आपका स्टोरफ्रंट नज़दीकी पिन-आधारित निवासियों को दिखने लगता है।",
      hinglish: "Verify hote hi aapka storefront nearby pin-matched residents ko discoverable ho jaata hai.",
    },
    benefit: {
      en: "Instant online storefront presence without web development overhead.",
      hi: "बिना वेबसाइट निर्माण खर्च के तुरंत ऑनलाइन दुकान उपस्थिति।",
      hinglish: "Web development ke kharch ke bina instant online storefront presence.",
    },
  },
  {
    id: "biz-08",
    number: "08",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Seven-Step Product Creation Wizard", hi: "7-चरणीय उत्पाद निर्माण विज़ार्ड", hinglish: "Seven-Step Product Creation Wizard" },
    problem: {
      en: "Listing complex retail products in a single cramped form leads to incomplete product data.",
      hi: "एक ही छोटे फ़ॉर्म में जटिल उत्पाद जोड़ने से अधूरी जानकारी रह जाती है।",
      hinglish: "Ek hi congested form mein products list karne se adhoore details reh jaate hain.",
    },
    solution: {
      en: "Guided 7-step product wizard covering basics, media, specs, variants, pricing, stock, and publish checks.",
      hi: "मूल जानकारी, फ़ोटो, विशेषताएँ, वेरिएंट, मूल्य, स्टॉक और प्रकाशन जांच वाला 7-चरणीय विज़ार्ड।",
      hinglish: "Basics, media, specs, variants, pricing, stock aur publish checks cover karne wala 7-step product wizard.",
    },
    howItWorks: {
      en: "Add products smoothly through structured stages with category-aware validation.",
      hi: "श्रेणी-आधारित जांच के साथ व्यवस्थित चरणों में आसानी से उत्पाद जोड़ें।",
      hinglish: "Category-aware validation ke saath structured stages mein smoothly products add karein.",
    },
    benefit: {
      en: "Clean, high-converting product pages across groceries, electronics, hardware, and more.",
      hi: "किराना, इलेक्ट्रॉनिक्स और हार्डवेयर सहित सभी श्रेणियों के लिए स्पष्ट उत्पाद पेज।",
      hinglish: "Grocery, electronics aur hardware ke liye clean aur high-converting product pages.",
    },
  },
  {
    id: "biz-09",
    number: "09",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Product Media Management", hi: "उत्पाद मीडिया प्रबंधन", hinglish: "Product Media Management" },
    problem: {
      en: "Blurry single-photo listings fail to showcase product quality.",
      hi: "एक धुँधली तस्वीर से उत्पाद की गुणवत्ता समझ नहीं आती।",
      hinglish: "Single blurry photo se product ki quality customers ko samajh nahi aati.",
    },
    solution: {
      en: "Multi-image product gallery management with primary cover selection and ordered views.",
      hi: "प्राथमिक कवर चयन और क्रमबद्ध दृश्यों के साथ मल्टी-इमेज उत्पाद गैलरी प्रबंधन।",
      hinglish: "Primary cover selection aur ordered views ke saath multi-image product gallery management.",
    },
    howItWorks: {
      en: "Upload, reorder, and update product imagery cleanly for each catalog item.",
      hi: "हर कैटलॉग आइटम के लिए फ़ोटो आसानी से अपलोड, क्रमबद्ध और अपडेट करें।",
      hinglish: "Har catalog item ke liye images upload, reorder aur update karein.",
    },
    benefit: {
      en: "Visual clarity that builds customer confidence before checkout.",
      hi: "चेकआउट से पहले ग्राहक का विश्वास बढ़ाने वाली स्पष्ट दृश्य प्रस्तुति।",
      hinglish: "Visual clarity jo checkout se pehle customer confidence badhati hai.",
    },
  },
  {
    id: "biz-10",
    number: "10",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Category-Based Specifications", hi: "श्रेणी-आधारित विशेषताएँ", hinglish: "Category-Based Specifications" },
    problem: {
      en: "Hardware, grocery, and apparel items require completely different product attributes.",
      hi: "हार्डवेयर, किराना और कपड़ों के लिए बिल्कुल अलग उत्पाद विशेषताओं की ज़रूरत होती है।",
      hinglish: "Hardware, grocery aur apparel items ke liye bilkul alag product attributes chahiye hote hain.",
    },
    solution: {
      en: "Dynamic category-driven specification fields tailored to each product taxonomy.",
      hi: "हर उत्पाद श्रेणी के अनुरूप डायनामिक विशेषता फ़ील्ड।",
      hinglish: "Har product category ke hisaab se tailored dynamic specification fields.",
    },
    howItWorks: {
      en: "Select a product category and fill in structured specifications relevant to that item type.",
      hi: "श्रेणी चुनें और उस उत्पाद से जुड़ी संरचित विशेषताएँ भरें।",
      hinglish: "Product category select karein aur us item se jude structured specs bharein.",
    },
    benefit: {
      en: "Better search filtering and fewer pre-purchase customer queries.",
      hi: "बेहतर खोज फ़िल्टर और खरीदारी से पहले कम ग्राहक सवाल।",
      hinglish: "Better search filtering aur kharidari se pehle kam customer confusion.",
    },
  },
  {
    id: "biz-11",
    number: "11",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Dynamic Variant Matrix", hi: "डायनामिक वेरिएंट मैट्रिक्स", hinglish: "Dynamic Variant Matrix" },
    problem: {
      en: "Creating separate listings for every size, weight, or color clutters store catalogs.",
      hi: "हर वजन, आकार या रंग के लिए अलग लिस्टिंग बनाने से स्टोर कैटलॉग अव्यवस्थित हो जाता है।",
      hinglish: "Har size, weight ya color ke liye alag listing banane se catalog messy ho jaata hai.",
    },
    solution: {
      en: "Dynamic variant matrix managing SKUs across pack sizes, colors, or capacities under one product.",
      hi: "एक ही उत्पाद के नीचे सभी पैक साइज़, रंग या क्षमता के SKU संभालने वाला वेरिएंट मैट्रिक्स।",
      hinglish: "Ek hi product ke andar pack sizes, colors ya capacities ke SKUs manage karne wala dynamic variant matrix.",
    },
    howItWorks: {
      en: "Combine variant attributes to generate per-variant pricing and inventory rows automatically.",
      hi: "वेरिएंट गुण जोड़ें और हर वेरिएंट के लिए मूल्य व स्टॉक पंक्तियाँ स्वतः तैयार करें।",
      hinglish: "Variant attributes combine karke har variant ke liye pricing aur stock rows auto-generate karein.",
    },
    benefit: {
      en: "Clean storefront browsing and streamlined SKU maintenance.",
      hi: "साफ़ स्टोरफ्रंट ब्राउज़िंग और आसान SKU प्रबंधन।",
      hinglish: "Clean storefront browsing aur streamlined SKU maintenance.",
    },
  },
  {
    id: "biz-12",
    number: "12",
    group: { en: "Catalog & Merchandising", hi: "कैटलॉग और उत्पाद", hinglish: "Catalog & Merchandising" },
    title: { en: "Pricing, GST and Bulk Pricing", hi: "मूल्य, GST और बल्क प्राइसिंग", hinglish: "Pricing, GST & Bulk Pricing" },
    problem: {
      en: "Local stores often offer tiered rates for families, events, or bulk buyers that static price tags miss.",
      hi: "स्थानीय दुकानें परिवारों या थोक खरीदारों को जो छूट देती हैं, वह स्थिर प्राइस टैग में नहीं दिखती।",
      hinglish: "Local shops families ya bulk buyers ko jo tiered rates deti hain wo static price tags mein miss ho jaati hain.",
    },
    solution: {
      en: "Per-variant pricing controls supporting MRP, selling price, GST slabs, and bulk tier pricing.",
      hi: "MRP, विक्रय मूल्य, GST स्लैब और मात्रा-आधारित बल्क दरों वाला प्रति-वेरिएंट मूल्य नियंत्रण।",
      hinglish: "MRP, selling price, GST slabs aur bulk tier pricing support karne wala per-variant pricing control.",
    },
    howItWorks: {
      en: "Configure tax rates and quantity-based bulk pricing tiers directly inside the pricing step.",
      hi: "मूल्य चरण के भीतर ही कर दरें और मात्रा-आधारित बल्क टियर सेट करें।",
      hinglish: "Pricing step ke andar hi tax rates aur quantity-based bulk tiers set karein.",
    },
    benefit: {
      en: "Supports both single-unit retail and larger neighbourhood/society orders.",
      hi: "खुदरा एकल खरीदारी और बड़े सोसाइटी/आयोजन ऑर्डर दोनों का समर्थन।",
      hinglish: "Single-unit retail aur bade mohalla/society bulk orders dono ko support karta hai.",
    },
  },
  {
    id: "biz-13",
    number: "13",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Inventory Management", hi: "स्टॉक (इन्वेंट्री) प्रबंधन", hinglish: "Inventory Management" },
    problem: {
      en: "Accepting orders for out-of-stock items frustrates regular neighbourhood customers.",
      hi: "स्टॉक में न होने वाले सामान का ऑर्डर लेने से नियमित ग्राहक निराश होते हैं।",
      hinglish: "Out-of-stock items ke orders lene se regular local customers disappoint hote hain.",
    },
    solution: {
      en: "Variant-level stock tracking and availability toggles synchronized with storefront visibility.",
      hi: "स्टोरफ्रंट दृश्यता से जुड़ा वेरिएंट-स्तरीय स्टॉक और उपलब्धता टॉगल।",
      hinglish: "Storefront visibility se synced variant-level stock tracking aur availability toggles.",
    },
    howItWorks: {
      en: "Update stock quantities or pause out-of-stock variants in real time from the dashboard.",
      hi: "डैशबोर्ड से रीयल-टाइम में स्टॉक संख्या अपडेट करें या अनुपलब्ध वेरिएंट रोकें।",
      hinglish: "Dashboard se real time mein stock update karein ya out-of-stock variants pause karein.",
    },
    benefit: {
      en: "Fewer cancellations and dependable storefront accuracy.",
      hi: "कम रद्दीकरण और विश्वसनीय स्टोरफ्रंट सटीकता।",
      hinglish: "Kam cancellations aur dependable storefront accuracy.",
    },
  },
  {
    id: "biz-14",
    number: "14",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Offers and Campaigns", hi: "ऑफ़र और प्रचार अभियान", hinglish: "Offers & Campaigns" },
    problem: {
      en: "Printed flyers and status posts rarely reach nearby buyers when they are actively shopping.",
      hi: "छपे पर्चे और स्टेटस पोस्ट खरीदारी के समय ग्राहकों तक कम ही पहुँचते हैं।",
      hinglish: "Printed pamphlets aur status posts tab buyers tak nahi pahunchte jab wo shopping kar rahe hote hain.",
    },
    solution: {
      en: "Hyperlocal offers, discount campaigns, and sponsored storefront promotions.",
      hi: "हाइपरलोकल ऑफ़र, छूट अभियान और प्रायोजित स्टोरफ्रंट प्रचार।",
      hinglish: "Hyperlocal offers, discount campaigns aur sponsored storefront promotions.",
    },
    howItWorks: {
      en: "Launch date-bound percentage or flat offers targeted to your nearby locality audience.",
      hi: "अपने नज़दीकी क्षेत्र के ग्राहकों के लिए समयबद्ध प्रतिशत या फ़्लैट छूट शुरू करें।",
      hinglish: "Apni locality audience ke liye date-bound percentage ya flat offers launch karein.",
    },
    benefit: {
      en: "Drive local footfall and repeat basket orders around festivals and weekends.",
      hi: "त्योहारों और सप्ताहांत पर स्थानीय ग्राहक और दोबारा ऑर्डर बढ़ाएँ।",
      hinglish: "Festivals aur weekends par local footfall aur repeat orders badhayein.",
    },
  },
  {
    id: "biz-15",
    number: "15",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Order Management", hi: "ऑर्डर प्रबंधन", hinglish: "Order Management" },
    problem: {
      en: "Tracking incoming delivery and pickup orders on paper pads creates fulfillment mistakes.",
      hi: "कागज़ की पर्ची पर डिलीवरी और पिकअप ऑर्डर संभालने से गड़बड़ियाँ होती हैं।",
      hinglish: "Paper pads par delivery aur pickup orders track karne se fulfillment mistakes hoti hain.",
    },
    solution: {
      en: "Centralized order pipeline tracking status, fulfillment type, payment mode, and customer details.",
      hi: "ऑर्डर स्थिति, डिलीवरी/पिकअप प्रकार, भुगतान माध्यम और ग्राहक विवरण दिखाने वाली एकीकृत पाइपलाइन।",
      hinglish: "Status, fulfillment type, payment mode aur customer details track karne wali centralized order pipeline.",
    },
    howItWorks: {
      en: "Accept, pack, mark ready for pickup, or dispatch orders with instant customer notifications.",
      hi: "ऑर्डर स्वीकार करें, पैक करें, पिकअप-तैयार चिह्नित करें या ग्राहक को तुरंत सूचना के साथ भेजें।",
      hinglish: "Orders accept, pack, pickup-ready mark karein ya instant customer alert ke saath dispatch karein.",
    },
    benefit: {
      en: "Faster turnaround and organized daily order fulfillment.",
      hi: "तेज़ निपटान और सुव्यवस्थित दैनिक ऑर्डर पूर्ति।",
      hinglish: "Faster turnaround aur organized daily order fulfillment.",
    },
  },
  {
    id: "biz-16",
    number: "16",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Customer Enquiries and Leads", hi: "ग्राहक पूछताछ और लीड्स", hinglish: "Customer Enquiries & Leads" },
    problem: {
      en: "Custom item questions and bulk quote requests slip through missed phone calls.",
      hi: "कस्टम सामान या थोक कोटेशन के सवाल मिस्ड कॉल में छूट जाते हैं।",
      hinglish: "Custom item queries aur bulk quote requests missed calls mein chhoot jaati hain.",
    },
    solution: {
      en: "Dedicated lead and enquiry management linked directly to real-time customer chat.",
      hi: "रीयल-टाइम ग्राहक चैट से सीधे जुड़ा समर्पित लीड और पूछताछ प्रबंधन।",
      hinglish: "Real-time customer chat se seedhe juda dedicated lead aur enquiry management.",
    },
    howItWorks: {
      en: "Receive structured product/store enquiries, respond promptly, and convert leads into orders.",
      hi: "सुव्यवस्थित पूछताछ प्राप्त करें, तुरंत उत्तर दें और लीड्स को ऑर्डर में बदलें।",
      hinglish: "Structured enquiries receive karein, turant reply dein aur leads ko orders mein convert karein.",
    },
    benefit: {
      en: "Capture high-intent local demand instead of losing inquiries.",
      hi: "पूछताछ खोने के बजाय गंभीर स्थानीय माँग को ऑर्डर में बदलें।",
      hinglish: "Inquiries khone ke bajay high-intent local demand capture karein.",
    },
  },
  {
    id: "biz-17",
    number: "17",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Repeat Customer Management", hi: "नियमित ग्राहक प्रबंधन", hinglish: "Repeat Customer Management" },
    problem: {
      en: "Shops lack visibility into loyal neighbourhood families and returning buyers.",
      hi: "दुकानों को अपने नियमित मोहल्ला परिवारों और लौटकर आने वाले ग्राहकों का स्पष्ट डेटा नहीं मिलता।",
      hinglish: "Shops ko loyal mohalla families aur returning buyers ki visibility nahi milti.",
    },
    solution: {
      en: "Customer interaction and repeat-buyer tracking across orders and enquiries.",
      hi: "ऑर्डर और पूछताछ में ग्राहक संवाद तथा नियमित खरीदार ट्रैकिंग।",
      hinglish: "Orders aur enquiries ke across customer interaction aur repeat-buyer tracking.",
    },
    howItWorks: {
      en: "Review returning neighbourhood buyers and tailor service and offers to retain loyalty.",
      hi: "लौटकर आने वाले स्थानीय खरीदारों को देखें और बेहतर सेवा व ऑफ़र से जुड़ाव बढ़ाएँ।",
      hinglish: "Returning local buyers ko dekhein aur loyalty badhane ke liye relevant offers dein.",
    },
    benefit: {
      en: "Stronger long-term local relationships beyond one-off discounts.",
      hi: "सिर्फ़ एक बार की छूट से आगे बढ़कर दीर्घकालिक स्थानीय रिश्ते।",
      hinglish: "Sirf one-off discounts se aage badhkar strong long-term local relationships.",
    },
  },
  {
    id: "biz-18",
    number: "18",
    group: { en: "Orders & Growth", hi: "ऑर्डर और विकास", hinglish: "Orders & Growth" },
    title: { en: "Business Analytics", hi: "बिज़नेस एनालिटिक्स", hinglish: "Business Analytics" },
    problem: {
      en: "Store owners make stocking and promo decisions without clear performance metrics.",
      hi: "दुकानदार स्पष्ट प्रदर्शन आंकड़ों के बिना ही स्टॉक और प्रचार निर्णय लेते हैं।",
      hinglish: "Store owners clear metrics ke bina hi stocking aur promo decisions lete hain.",
    },
    solution: {
      en: "Merchant analytics summarizing views, enquiries, order trends, and top-performing catalog items.",
      hi: "स्टोर व्यू, पूछताछ, ऑर्डर रुझान और प्रमुख उत्पादों का सारांश दिखाने वाला मर्चेंट एनालिटिक्स।",
      hinglish: "Views, enquiries, order trends aur top-performing items dikhane wala merchant analytics.",
    },
    howItWorks: {
      en: "Track daily storefront events and conversion pipelines inside your merchant dashboard.",
      hi: "अपने मर्चेंट डैशबोर्ड में दैनिक स्टोरफ़्रंट गतिविधि और रूपांतरण ट्रैक करें।",
      hinglish: "Merchant dashboard mein daily storefront events aur conversion pipelines track karein.",
    },
    benefit: {
      en: "Smarter inventory planning and measurable local growth.",
      hi: "समझदारी भरा स्टॉक प्रबंधन और मापने योग्य स्थानीय विकास।",
      hinglish: "Smart inventory planning aur measurable local growth.",
    },
  },
];

export function getResidentCapabilities(locale: Locale): SolutionCapability[] {
  return mapCapabilities(RESIDENT_ITEMS, locale);
}

export function getBusinessCapabilities(locale: Locale): SolutionCapability[] {
  return mapCapabilities(BUSINESS_ITEMS, locale);
}
