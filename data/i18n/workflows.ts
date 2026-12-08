import type { Locale, LocalizedList, LocalizedText } from "@/data/i18n/types";
import type { RoleId } from "@/data/roles";
import type { HomeWorkflowStage, RoleJourney } from "@/data/workflows";

interface LocalizedHomeStage {
  id: string;
  step: string;
  title: LocalizedText;
  summary: LocalizedText;
  byRole: Record<RoleId, LocalizedText>;
}

const LOCALIZED_HOME_STAGES: LocalizedHomeStage[] = [
  {
    id: "discover",
    step: "01",
    title: { en: "Discover", hi: "खोजें (Discover)", hinglish: "Discover" },
    summary: {
      en: "Pin-matched local discovery brings nearby shops, services, neighbours, and societies together.",
      hi: "पिन-आधारित खोज नज़दीकी दुकानों, सेवाओं, पड़ोसियों और सोसाइटियों को साथ लाती है।",
      hinglish: "Pin-matched discovery aas-paas ki shops, services, padosiyon aur societies ko ek saath laati hai.",
    },
    byRole: {
      residents: {
        en: "Set your locality pin or saved flat address to view nearby shops, vetted trades, events, and posts.",
        hi: "अपना मोहल्ला पिन या सेव फ़्लैट पता सेट करें और नज़दीकी दुकानें, कारीगर, इवेंट्स और पोस्ट देखें।",
        hinglish: "Apna locality pin ya saved flat address set karein aur nearby shops, verified trades, events aur posts dekhein.",
      },
      businesses: {
        en: "Appear directly in pin-matched local search results within your configured delivery coverage.",
        hi: "अपने तय डिलीवरी दायरे में पिन-आधारित स्थानीय खोज परिणामों में सीधे दिखाई दें।",
        hinglish: "Apne configured delivery radius mein pin-matched local search results mein seedhe dikhein.",
      },
      "service-partners": {
        en: "Get discovered by residents and societies located inside your configured service radius.",
        hi: "अपने निर्धारित सेवा क्षेत्र के अंदर स्थित निवासियों और सोसाइटियों द्वारा खोजे जाएँ।",
        hinglish: "Apne service radius ke andar rehne wale residents aur societies dwara discover kiye jaayein.",
      },
      societies: {
        en: "Make your society directory, notices, and approved service options discoverable to verified flats.",
        hi: "सत्यापित फ़्लैट्स के लिए अपनी सोसाइटी निर्देशिका, नोटिस और स्वीकृत सेवाएँ उपलब्ध कराएँ।",
        hinglish: "Verified flats ke liye apni society directory, notices aur approved services discoverable banayein.",
      },
    },
  },
  {
    id: "select",
    step: "02",
    title: { en: "Select", hi: "चुनें (Select)", hinglish: "Select" },
    summary: {
      en: "Compare structured variants, packages, schedules, or society tools with transparent details.",
      hi: "पारदर्शी विवरण के साथ वेरिएंट्स, पैकेज, समय स्लॉट या सोसाइटी विकल्प चुनें।",
      hinglish: "Clear details ke saath product variants, service packages, slots ya society tools select karein.",
    },
    byRole: {
      residents: {
        en: "Choose product variants, service packages + add-ons, or select your preferred pickup/delivery slot.",
        hi: "उत्पाद वेरिएंट, सर्विस पैकेज + ऐड-ऑन या मनचाहा पिकअप/डिलीवरी समय चुनें।",
        hinglish: "Product variants, service packages + add-ons ya apna preferred pickup/delivery slot select karein.",
      },
      businesses: {
        en: "Present organized categories, variant matrices, GST breakdowns, bulk rates, and live stock.",
        hi: "सुव्यवस्थित श्रेणियाँ, वेरिएंट मैट्रिक्स, GST विवरण, बल्क दरें और लाइव स्टॉक दिखाएँ।",
        hinglish: "Organized categories, variant matrices, GST details, bulk rates aur live stock showcase karein.",
      },
      "service-partners": {
        en: "Offer tiered service packages, add-ons, work portfolios, and accurate time slots.",
        hi: "स्तरीय सेवा पैकेज, ऐड-ऑन, कार्य पोर्टफ़ोलियो और सटीक समय स्लॉट प्रस्तुत करें।",
        hinglish: "Tiered service packages, add-ons, work portfolio aur accurate time slots offer karein.",
      },
      societies: {
        en: "Select flat units, committee roles, complaint categories, or specific gate/parking bays.",
        hi: "फ़्लैट यूनिट, कमेटी भूमिकाएँ, शिकायत श्रेणियाँ या गेट/पार्किंग स्लॉट चुनें।",
        hinglish: "Flat units, committee roles, complaint categories ya specific gate/parking bays select karein.",
      },
    },
  },
  {
    id: "connect",
    step: "03",
    title: { en: "Connect", hi: "जुड़ें (Connect)", hinglish: "Connect" },
    summary: {
      en: "Real-time Socket.IO messaging, enquiries, and society approvals connect people without friction.",
      hi: "रीयल-टाइम चैट, पूछताछ और सोसाइटी अनुमोदन बिना रुकावट लोगों को जोड़ते हैं।",
      hinglish: "Real-time Socket.IO messaging, enquiries aur society approvals bina friction ke logon ko connect karte hain.",
    },
    byRole: {
      residents: {
        en: "Chat 1:1 with shopkeepers or neighbours, RSVP to local events, or respond to gate pings.",
        hi: "दुकानदारों या पड़ोसियों से 1:1 चैट करें, इवेंट्स में RSVP करें या गेट अनुरोध स्वीकृत करें।",
        hinglish: "Dukandaaron ya padosiyon se 1:1 chat karein, events par RSVP karein ya gate pings par tap karke approve karein.",
      },
      businesses: {
        en: "Receive direct customer enquiries and leads without losing messages in personal chats.",
        hi: "व्यक्तिगत चैट में संदेश खोए बिना सीधे ग्राहक पूछताछ और लीड्स प्राप्त करें।",
        hinglish: "Personal chats mein messages khoye bina direct customer enquiries aur leads receive karein.",
      },
      "service-partners": {
        en: "Coordinate pre-visit clarifications and request RWA society service access approvals.",
        hi: "विज़िट से पहले संवाद करें और RWA सोसाइटी सेवा प्रवेश की स्वीकृति प्राप्त करें।",
        hinglish: "Visit se pehle chat par details confirm karein aur RWA society service access ke liye apply karein.",
      },
      societies: {
        en: "Broadcast announcements, launch polls, and connect guards directly to resident phones.",
        hi: "नोटिस प्रसारित करें, मतदान चलाएँ और गेट गार्ड्स को सीधे निवासियों के फ़ोन से जोड़ें।",
        hinglish: "Announcements broadcast karein, polls launch karein aur guards ko seedhe resident phones se connect karein.",
      },
    },
  },
  {
    id: "book-order",
    step: "04",
    title: { en: "Book / Order", hi: "बुक / ऑर्डर करें", hinglish: "Book / Order" },
    summary: {
      en: "Complete checkouts via Razorpay or COD, lock time slots, or log gate & helpdesk requests.",
      hi: "Razorpay या COD से चेकआउट पूरा करें, स्लॉट लॉक करें या गेट/हेल्पडेस्क अनुरोध दर्ज करें।",
      hinglish: "Razorpay ya COD se checkout complete karein, slots lock karein ya gate & helpdesk requests log karein.",
    },
    byRole: {
      residents: {
        en: "Place local shop orders or book home services with locked slots and a 4-digit Doorstep Safety PIN.",
        hi: "सुरक्षित स्लॉट और 4-अंकों के डोरस्टेप PIN के साथ दुकान ऑर्डर या होम सर्विस बुक करें।",
        hinglish: "Locked slots aur 4-digit Doorstep Safety PIN ke saath shop orders ya home services book karein.",
      },
      businesses: {
        en: "Receive structured orders with itemized SKUs, payment mode, and pickup or delivery instructions.",
        hi: "स्पष्ट SKU सूची, भुगतान माध्यम और पिकअप/डिलीवरी निर्देशों के साथ ऑर्डर प्राप्त करें।",
        hinglish: "Itemized SKUs, payment mode aur pickup/delivery instructions ke saath structured orders paayein.",
      },
      "service-partners": {
        en: "Accept or manage booking requests within configured daily capacity and buffer rules.",
        hi: "निर्धारित दैनिक क्षमता और बफ़र नियमों के भीतर बुकिंग अनुरोध स्वीकार करें।",
        hinglish: "Configured daily capacity aur buffer rules ke andar booking requests accept ya manage karein.",
      },
      societies: {
        en: "Log complaints, reserve guest parking slots, or issue pre-approved visitor passes.",
        hi: "शिकायत दर्ज करें, गेस्ट पार्किंग आरक्षित करें या पूर्व-स्वीकृत विज़िटर पास जारी करें।",
        hinglish: "Complaints log karein, guest parking slots reserve karein ya pre-approved visitor passes issue karein.",
      },
    },
  },
  {
    id: "track",
    step: "05",
    title: { en: "Track", hi: "ट्रैक करें (Track)", hinglish: "Track" },
    summary: {
      en: "Live milestones, FCM push alerts, and SLA timelines keep every participant synchronized.",
      hi: "लाइव चरण, FCM पुश अलर्ट और SLA टाइमलाइन हर उपयोगकर्ता को सिंक रखती हैं।",
      hinglish: "Live milestones, FCM push alerts aur SLA timelines har user ko synchronized rakhte hain.",
    },
    byRole: {
      residents: {
        en: "Track order readiness, technician arrival status, complaint SLAs, and visitor gate logs.",
        hi: "ऑर्डर तैयारी, तकनीशियन आगमन, शिकायत SLA और विज़िटर गेट लॉग लाइव देखें।",
        hinglish: "Order readiness, technician arrival status, complaint SLAs aur visitor gate logs live track karein.",
      },
      businesses: {
        en: "Update packing, pickup-ready, or out-for-delivery milestones and view repeat buyer trends.",
        hi: "पैकिंग, पिकअप-तैयार या डिलीवरी स्थिति अपडेट करें और नियमित खरीदार रुझान देखें।",
        hinglish: "Packing, pickup-ready ya out-for-delivery updates bhejein aur repeat buyer trends dekhein.",
      },
      "service-partners": {
        en: "Advance 8-stage booking progress and verify arrival with the resident's 4-digit Safety PIN.",
        hi: "8-चरणीय बुकिंग स्थिति आगे बढ़ाएँ और निवासी के 4-अंकों के PIN से कार्य शुरू करें।",
        hinglish: "8-stage booking progress update karein aur resident ke 4-digit Safety PIN se arrival verify karein.",
      },
      societies: {
        en: "Monitor open helpdesk SLAs, multi-gate visitor entries, guard shifts, and parking occupancy.",
        hi: "खुले हेल्पडेस्क SLA, मल्टी-गेट विज़िटर प्रवेश, गार्ड शिफ़्ट और पार्किंग स्थिति पर नज़र रखें।",
        hinglish: "Open helpdesk SLAs, multi-gate visitor entries, guard shifts aur parking occupancy monitor karein.",
      },
    },
  },
  {
    id: "experience",
    step: "06",
    title: { en: "Experience", hi: "अनुभव पाएँ (Experience)", hinglish: "Experience" },
    summary: {
      en: "Verified reviews, transparent payouts, and calmer neighbourhood living compound over time.",
      hi: "सत्यापित समीक्षाएँ, पारदर्शी भुगतान और व्यवस्थित मोहल्ला जीवन समय के साथ भरोसा बढ़ाते हैं।",
      hinglish: "Verified reviews, transparent payouts aur organized mohalla living time ke saath trust badhate hain.",
    },
    byRole: {
      residents: {
        en: "Leave booking-verified reviews, save favourite local stores, and enjoy an organized community.",
        hi: "बुकिंग-सत्यापित समीक्षा दें, पसंदीदा दुकानें सेव करें और व्यवस्थित समुदाय का लाभ लें।",
        hinglish: "Booking-verified reviews dein, favourite local stores save karein aur organized community ka anand lein.",
      },
      businesses: {
        en: "Build repeat local patronage supported by storefront analytics and targeted offers.",
        hi: "स्टोर एनालिटिक्स और लक्षित ऑफ़र के ज़रिए मोहल्ले के नियमित ग्राहकों का विश्वास बढ़ाएँ।",
        hinglish: "Storefront analytics aur targeted offers ki madad se repeat local customers banayein.",
      },
      "service-partners": {
        en: "Track completed job earnings, payout summaries, and authentic customer reviews.",
        hi: "पूर्ण कार्यों की कमाई, पेआउट सारांश और प्रामाणिक ग्राहक समीक्षाएँ देखें।",
        hinglish: "Completed job earnings, payout summaries aur genuine customer reviews track karein.",
      },
      societies: {
        en: "Operate on clean, auditable society records across committees, residents, and gates.",
        hi: "कमेटी, निवासियों और गेट के बीच स्पष्ट व ऑडिट-योग्य सोसाइटी रिकॉर्ड के साथ संचालन करें।",
        hinglish: "Committee, residents aur gates ke beech clean aur auditable society records par kaam karein.",
      },
    },
  },
];

interface LocalizedJourneyStep {
  stepNumber: LocalizedText;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  uiFocusTitle: LocalizedText;
  uiFocusTag: LocalizedText;
  uiChecklist: LocalizedList;
}

interface LocalizedJourney {
  id: RoleId;
  title: LocalizedText;
  subtitle: LocalizedText;
  outcomeSummary: LocalizedText;
  steps: LocalizedJourneyStep[];
}

const LOCALIZED_JOURNEYS: LocalizedJourney[] = [
  {
    id: "residents",
    title: { en: "Resident Journey", hi: "निवासी यात्रा", hinglish: "Resident Journey" },
    subtitle: {
      en: "From setting your locality pin to doorstep fulfillment and community engagement",
      hi: "लोकेशन पिन सेट करने से लेकर डोरस्टेप सेवा और कम्युनिटी जुड़ाव तक",
      hinglish: "Locality pin set karne se lekar doorstep delivery aur community engagement tak",
    },
    outcomeSummary: {
      en: "One unified flow for local groceries, vetted home repairs, society notices, and neighbour chat.",
      hi: "स्थानीय किराना, सत्यापित होम रिपेयर, सोसाइटी नोटिस और पड़ोसी चैट के लिए एक साझा प्रवाह।",
      hinglish: "Local groceries, verified home repairs, society notices aur neighbour chat ke liye ek unified flow.",
    },
    steps: [
      {
        stepNumber: { en: "Step 1", hi: "चरण 1", hinglish: "Step 1" },
        label: { en: "Pin Location", hi: "लोकेशन पिन", hinglish: "Pin Location" },
        title: {
          en: "Verify Address & Join Locality",
          hi: "पता सेट करें और मोहल्ले से जुड़ें",
          hinglish: "Address Verify Karein & Locality Join Karein",
        },
        description: {
          en: "Set your saved home address or map pin and connect your apartment unit if you live in a registered society.",
          hi: "अपना सेव घर पता या मैप पिन चुनें और पंजीकृत सोसाइटी में रहने पर अपनी फ़्लैट यूनिट जोड़ें।",
          hinglish: "Apna saved home address ya map pin set karein aur registered society mein rehne par apna flat unit connect karein.",
        },
        uiFocusTitle: {
          en: "Address & Society Selector",
          hi: "पता और सोसाइटी चयनकर्ता",
          hinglish: "Address & Society Selector",
        },
        uiFocusTag: { en: "Step 1 · Location", hi: "चरण 1 · लोकेशन", hinglish: "Step 1 · Location" },
        uiChecklist: {
          en: [
            "Saved home/office addresses with locality & pincode",
            "Optional flat membership request to society admin",
            "Geo-matched home dashboard activated",
          ],
          hi: [
            "मोहल्ला व पिनकोड के साथ सेव घर/कार्यालय पते",
            "सोसाइटी एडमिन को वैकल्पिक फ़्लैट सदस्यता अनुरोध",
            "लोकेशन-आधारित होम डैशबोर्ड सक्रिय",
          ],
          hinglish: [
            "Locality & pincode ke saath saved home/office addresses",
            "Society admin ko optional flat membership request",
            "Geo-matched home dashboard activate",
          ],
        },
      },
      {
        stepNumber: { en: "Step 2", hi: "चरण 2", hinglish: "Step 2" },
        label: { en: "Discover & Compare", hi: "खोजें और तुलना करें", hinglish: "Discover & Compare" },
        title: {
          en: "Browse Nearby Shops, Services & Feed",
          hi: "नज़दीकी दुकानें, सेवाएँ और फ़ीड देखें",
          hinglish: "Nearby Shops, Services & Feed Browse Karein",
        },
        description: {
          en: "Explore verified neighbourhood shops with variants, home service packages, local events, and society notices.",
          hi: "वेरिएंट्स के साथ सत्यापित दुकानें, होम सर्विस पैकेज, स्थानीय कार्यक्रम और सोसाइटी नोटिस देखें।",
          hinglish: "Variants wali verified local shops, home service packages, local events aur society notices explore karein.",
        },
        uiFocusTitle: {
          en: "Hyperlocal Discovery Feed",
          hi: "हाइपरलोकल खोज फ़ीड",
          hinglish: "Hyperlocal Discovery Feed",
        },
        uiFocusTag: { en: "Step 2 · Discovery", hi: "चरण 2 · खोज", hinglish: "Step 2 · Discovery" },
        uiChecklist: {
          en: [
            "Filter storefronts by category & pickup/delivery",
            "Inspect service packages, add-ons & safe terms",
            "Read geo-fenced neighbourhood updates",
          ],
          hi: [
            "श्रेणी व पिकअप/डिलीवरी के अनुसार दुकान फ़िल्टर करें",
            "सर्विस पैकेज, ऐड-ऑन और सुरक्षा शर्तें देखें",
            "मोहल्ले के स्थानीय अपडेट पढ़ें",
          ],
          hinglish: [
            "Category aur pickup/delivery se storefronts filter karein",
            "Service packages, add-ons aur safe terms check karein",
            "Geo-fenced mohalla updates padhein",
          ],
        },
      },
      {
        stepNumber: { en: "Step 3", hi: "चरण 3", hinglish: "Step 3" },
        label: { en: "Order or Book", hi: "ऑर्डर या बुक", hinglish: "Order ya Book" },
        title: {
          en: "Select Variants or Slot & Checkout",
          hi: "वेरिएंट या स्लॉट चुनें और चेकआउट करें",
          hinglish: "Variants ya Slot Chunein & Checkout Karein",
        },
        description: {
          en: "Add items to cart or select an open service time slot, then pay online via Razorpay or opt for Cash on Delivery.",
          hi: "कार्ट में आइटम जोड़ें या उपलब्ध स्लॉट चुनें, फिर Razorpay या कैश ऑन डिलीवरी से भुगतान करें।",
          hinglish: "Cart mein items add karein ya open service slot select karein, phir Razorpay online ya Cash on Delivery se pay karein.",
        },
        uiFocusTitle: {
          en: "Checkout & Slot Confirmation",
          hi: "चेकआउट और स्लॉट पुष्टि",
          hinglish: "Checkout & Slot Confirmation",
        },
        uiFocusTag: { en: "Step 3 · Transaction", hi: "चरण 3 · लेनदेन", hinglish: "Step 3 · Transaction" },
        uiChecklist: {
          en: [
            "Variant & GST summary with active store offers",
            "Real-time provider slot respecting lunch/buffer caps",
            "4-digit Doorstep Safety PIN generated for service visit",
          ],
          hi: [
            "सक्रिय ऑफ़र के साथ वेरिएंट और GST सारांश",
            "लंच ब्रेक व क्षमता का पालन करते रीयल-टाइम स्लॉट",
            "सेवा विज़िट के लिए 4-अंकों का डोरस्टेप सेफ़्टी PIN",
          ],
          hinglish: [
            "Active store offers ke saath variant & GST summary",
            "Lunch break aur buffer limits respect karta real-time slot",
            "Service visit ke liye 4-digit Doorstep Safety PIN generate",
          ],
        },
      },
      {
        stepNumber: { en: "Step 4", hi: "चरण 4", hinglish: "Step 4" },
        label: { en: "Live Tracking", hi: "लाइव ट्रैकिंग", hinglish: "Live Tracking" },
        title: {
          en: "Track Delivery, Arrival & Safety PIN",
          hi: "डिलीवरी, आगमन और सेफ़्टी PIN ट्रैक करें",
          hinglish: "Delivery, Arrival & Safety PIN Track Karein",
        },
        description: {
          en: "Receive Socket.IO and FCM updates as your order packs or your technician arrives and verifies your Safety PIN.",
          hi: "ऑर्डर पैकिंग और तकनीशियन के आगमन पर रीयल-टाइम अपडेट पाएँ और दरवाज़े पर सेफ़्टी PIN सत्यापित करें।",
          hinglish: "Order pack hone ya technician ke aane par live Socket.IO aur FCM alerts paayein aur doorstep par Safety PIN verify karein.",
        },
        uiFocusTitle: {
          en: "Real-Time Status & PIN Handshake",
          hi: "रीयल-टाइम स्थिति और PIN मिलान",
          hinglish: "Real-Time Status & PIN Handshake",
        },
        uiFocusTag: { en: "Step 4 · Fulfillment", hi: "चरण 4 · पूर्ति", hinglish: "Step 4 · Fulfillment" },
        uiChecklist: {
          en: [
            "Instant order ready / out-for-delivery alerts",
            "Share 4-digit PIN only at the doorstep",
            "1:1 real-time chat if coordination is needed",
          ],
          hi: [
            "ऑर्डर तैयार / डिलीवरी पर निकलने के तुरंत अलर्ट",
            "केवल दरवाज़े पर 4-अंकों का PIN साझा करें",
            "तालमेल के लिए 1:1 रीयल-टाइम चैट",
          ],
          hinglish: [
            "Instant order ready / out-for-delivery alerts",
            "4-digit PIN sirf doorstep par share karein",
            "Coordination ke liye 1:1 real-time chat",
          ],
        },
      },
      {
        stepNumber: { en: "Completion", hi: "पूर्ण", hinglish: "Completion" },
        label: { en: "Completion", hi: "पूर्णता", hinglish: "Completion" },
        title: {
          en: "Review, Reorder & Stay Connected",
          hi: "समीक्षा दें, पुनः ऑर्डर करें और जुड़े रहें",
          hinglish: "Review Dein, Reorder Karein & Connected Rahein",
        },
        description: {
          en: "Confirm completion, submit an authentic post-job review, and stay engaged with community polls and events.",
          hi: "कार्य पूर्ण होने की पुष्टि करें, सत्यापित समीक्षा दें और सोसाइटी मतदान व कार्यक्रमों से जुड़े रहें।",
          hinglish: "Completion confirm karein, verified review submit karein aur community polls wa events se jude rahein.",
        },
        uiFocusTitle: {
          en: "Completed Lifecycle & Community",
          hi: "संपूर्ण प्रक्रिया और समुदाय",
          hinglish: "Completed Lifecycle & Community",
        },
        uiFocusTag: { en: "Completed", hi: "पूर्ण", hinglish: "Completed" },
        uiChecklist: {
          en: [
            "Verified review linked to completed transaction",
            "Saved storefront favourites for quick repeat orders",
            "Ongoing access to RWA vault, polls & events",
          ],
          hi: [
            "पूर्ण लेनदेन से जुड़ी सत्यापित समीक्षा",
            "त्वरित दोबारा ऑर्डर के लिए पसंदीदा दुकानें",
            "RWA वॉल्ट, मतदान और इवेंट्स तक निरंतर पहुँच",
          ],
          hinglish: [
            "Completed transaction se judi verified review",
            "Quick repeat orders ke liye saved storefront favourites",
            "RWA vault, polls & events tak continuous access",
          ],
        },
      },
    ],
  },
  {
    id: "businesses",
    title: { en: "Business Owner Journey", hi: "व्यापार मालिक यात्रा", hinglish: "Business Owner Journey" },
    subtitle: {
      en: "Bring your local store online cleanly with clear products, deals and nearby orders",
      hi: "साफ़ कैटलॉग, मासिक ऑफ़र और पास के ऑर्डर के साथ अपनी दुकान ऑनलाइन लाएँ",
      hinglish: "Clear catalog, monthly deals aur nearby orders ke saath apni shop online laayein",
    },
    outcomeSummary: {
      en: "Turn any local shop into a friendly storefront seen first by nearby households.",
      hi: "मोहल्ले की किसी भी दुकान को आस-पास के परिवारों की पसंदीदा डिजिटल दुकान में बदलें।",
      hinglish: "Apni local dukaan ko aas-paas ke families ki pehli pasand banayein.",
    },
    steps: [
      {
        stepNumber: { en: "Step 1", hi: "चरण 1", hinglish: "Step 1" },
        label: { en: "6-Step Onboarding", hi: "6-चरणीय सेटअप", hinglish: "6-Step Onboarding" },
        title: {
          en: "Register Store, Tax & Delivery Pin",
          hi: "दुकान, कर और डिलीवरी पिन दर्ज करें",
          hinglish: "Store, Tax & Delivery Pin Register Karein",
        },
        description: {
          en: "Complete the 6-step merchant setup with store identity, GST/tax details, bank/UPI account, and map coverage pin.",
          hi: "स्टोर पहचान, GST विवरण, बैंक/UPI खाते और मैप कवरेज पिन के साथ 6-चरणीय सेटअप पूरा करें।",
          hinglish: "Store identity, GST/tax details, bank/UPI account aur map coverage pin ke saath 6-step merchant setup complete karein.",
        },
        uiFocusTitle: {
          en: "6-Step Business Onboarding",
          hi: "6-चरणीय बिज़नेस ऑनबोर्डिंग",
          hinglish: "6-Step Business Onboarding",
        },
        uiFocusTag: { en: "Step 1 · Setup", hi: "चरण 1 · सेटअप", hinglish: "Step 1 · Setup" },
        uiChecklist: {
          en: [
            "Storefront identity, timings & category selection",
            "Map pin & locality/pincode coverage bounds",
            "Bank & UPI settlement configuration",
          ],
          hi: [
            "स्टोर का नाम, समय और श्रेणी चयन",
            "मैप पिन और मोहल्ला/पिनकोड डिलीवरी सीमा",
            "बैंक और UPI निपटान विवरण",
          ],
          hinglish: [
            "Storefront identity, timings & category selection",
            "Map pin & locality/pincode coverage bounds",
            "Bank & UPI settlement configuration",
          ],
        },
      },
      {
        stepNumber: { en: "Step 2", hi: "चरण 2", hinglish: "Step 2" },
        label: { en: "2-Layer KYC", hi: "2-स्तरीय KYC", hinglish: "2-Layer KYC" },
        title: {
          en: "Complete Dynamic Verification",
          hi: "दो-स्तरीय सत्यापन पूरा करें",
          hinglish: "Dynamic Verification Complete Karein",
        },
        description: {
          en: "Upload identity and business verification documents for structured two-layer review by platform operations.",
          hi: "दो-स्तरीय अनुपालन जांच के लिए पहचान और व्यापार दस्तावेज़ अपलोड करें।",
          hinglish: "Structured two-layer review ke liye identity aur business documents upload karein.",
        },
        uiFocusTitle: {
          en: "Two-Layer KYC Status Board",
          hi: "दो-स्तरीय KYC स्थिति बोर्ड",
          hinglish: "Two-Layer KYC Status Board",
        },
        uiFocusTag: { en: "Step 2 · Verification", hi: "चरण 2 · सत्यापन", hinglish: "Step 2 · Verification" },
        uiChecklist: {
          en: [
            "Layer 1: Owner identity verification",
            "Layer 2: Store/tax license verification",
            "Verified badge unlocked upon clearance",
          ],
          hi: [
            "स्तर 1: मालिक पहचान सत्यापन",
            "स्तर 2: दुकान/कर लाइसेंस सत्यापन",
            "स्वीकृति के बाद सत्यापित बैज सक्रिय",
          ],
          hinglish: [
            "Layer 1: Owner identity verification",
            "Layer 2: Store/tax license verification",
            "Clearance ke baad Verified badge unlock",
          ],
        },
      },
      {
        stepNumber: { en: "Step 3", hi: "चरण 3", hinglish: "Step 3" },
        label: { en: "7-Step Catalog", hi: "7-चरणीय कैटलॉग", hinglish: "7-Step Catalog" },
        title: {
          en: "Build Products, Variants & Pricing",
          hi: "उत्पाद, वेरिएंट और मूल्य जोड़ें",
          hinglish: "Products, Variants & Pricing Banayein",
        },
        description: {
          en: "Launch products through the 7-step wizard with multi-photo media, specs, variant matrix, GST, and bulk pricing.",
          hi: "मल्टी-फ़ोटो गैलरी, विशेषताएँ, वेरिएंट मैट्रिक्स, GST और बल्क मूल्य के साथ 7-चरणीय विज़ार्ड से उत्पाद जोड़ें।",
          hinglish: "Multi-photo media, specs, variant matrix, GST aur bulk pricing ke saath 7-step wizard se products launch karein.",
        },
        uiFocusTitle: {
          en: "7-Step Product & Variant Matrix",
          hi: "7-चरणीय उत्पाद व वेरिएंट मैट्रिक्स",
          hinglish: "7-Step Product & Variant Matrix",
        },
        uiFocusTag: { en: "Step 3 · Merchandising", hi: "चरण 3 · कैटलॉग", hinglish: "Step 3 · Merchandising" },
        uiChecklist: {
          en: [
            "Category-specific attribute fields",
            "Variant matrix across weights, sizes & packs",
            "Stock counts, GST & bulk tier discounts",
          ],
          hi: [
            "श्रेणी के अनुसार उत्पाद विशेषता फ़ील्ड",
            "वजन, आकार व पैक अनुसार वेरिएंट मैट्रिक्स",
            "स्टॉक संख्या, GST और बल्क छूट",
          ],
          hinglish: [
            "Category-specific attribute fields",
            "Weights, sizes aur packs ka variant matrix",
            "Stock counts, GST aur bulk tier discounts",
          ],
        },
      },
      {
        stepNumber: { en: "Step 4", hi: "चरण 4", hinglish: "Step 4" },
        label: { en: "Orders & Leads", hi: "ऑर्डर व लीड्स", hinglish: "Orders & Leads" },
        title: {
          en: "Fulfill Orders & Answer Enquiries",
          hi: "ऑर्डर पूरे करें और पूछताछ संभालें",
          hinglish: "Orders Fulfill Karein & Enquiries Handle Karein",
        },
        description: {
          en: "Process pickup and delivery orders, run local promotional offers, and reply to customer leads in real time.",
          hi: "पिकअप व डिलीवरी ऑर्डर पूरा करें, स्थानीय ऑफ़र चलाएँ और ग्राहकों के सवालों का तुरंत जवाब दें।",
          hinglish: "Pickup aur delivery orders process karein, local offers chalayein aur customer leads ka real-time reply dein.",
        },
        uiFocusTitle: {
          en: "Order & Enquiry Workspace",
          hi: "ऑर्डर और पूछताछ कार्यक्षेत्र",
          hinglish: "Order & Enquiry Workspace",
        },
        uiFocusTag: { en: "Step 4 · Operations", hi: "चरण 4 · संचालन", hinglish: "Step 4 · Operations" },
        uiChecklist: {
          en: [
            "Incoming Razorpay and COD order queue",
            "Direct enquiry chat with nearby buyers",
            "Time-bound neighbourhood offers & campaigns",
          ],
          hi: [
            "Razorpay और COD ऑर्डर कतार",
            "नज़दीकी ग्राहकों के साथ सीधी पूछताछ चैट",
            "समयबद्ध स्थानीय ऑफ़र और प्रचार अभियान",
          ],
          hinglish: [
            "Incoming Razorpay aur COD order queue",
            "Nearby buyers ke saath direct enquiry chat",
            "Time-bound local offers & campaigns",
          ],
        },
      },
      {
        stepNumber: { en: "Completion", hi: "पूर्ण", hinglish: "Completion" },
        label: { en: "Completion", hi: "पूर्णता", hinglish: "Completion" },
        title: {
          en: "Track Repeat Buyers & Store Analytics",
          hi: "रिपीट ग्राहक और स्टोर एनालिटिक्स देखें",
          hinglish: "Repeat Buyers & Store Analytics Track Karein",
        },
        description: {
          en: "Monitor storefront visibility, lead conversion, and repeat neighbourhood customers from one dashboard.",
          hi: "एक डैशबोर्ड से स्टोर विज़िबिलिटी, लीड रूपांतरण और नियमित मोहल्ला ग्राहकों की निगरानी करें।",
          hinglish: "Ek hi dashboard se storefront visibility, lead conversion aur repeat neighbourhood customers monitor karein.",
        },
        uiFocusTitle: {
          en: "Storefront Analytics Overview",
          hi: "स्टोरफ्रंट एनालिटिक्स सारांश",
          hinglish: "Storefront Analytics Overview",
        },
        uiFocusTag: { en: "Completed", hi: "पूर्ण", hinglish: "Completed" },
        uiChecklist: {
          en: [
            "Repeat customer insights across your locality",
            "Daily views, enquiries & order conversion trends",
            "Data-backed inventory restocking decisions",
          ],
          hi: [
            "मोहल्ले के नियमित ग्राहकों की जानकारी",
            "दैनिक व्यू, पूछताछ और ऑर्डर रूपांतरण रुझान",
            "डेटा-आधारित स्टॉक रीस्टॉक निर्णय",
          ],
          hinglish: [
            "Locality ke repeat customer insights",
            "Daily views, enquiries & order conversion trends",
            "Data-backed inventory restocking decisions",
          ],
        },
      },
    ],
  },
  {
    id: "service-partners",
    title: { en: "Service Provider Journey", hi: "सर्विस प्रोवाइडर यात्रा", hinglish: "Service Provider Journey" },
    subtitle: {
      en: "Set your rates, areas and work timings cleanly — and finish every job with a Safety PIN",
      hi: "अपनी कीमत, कार्य क्षेत्र और समय तय करें — तथा सेफ़्टी PIN से सुरक्षित काम पूरा करें",
      hinglish: "Apne rates, service area aur timings set karein — aur Safety PIN se har kaam poora karein",
    },
    outcomeSummary: {
      en: "Simple daily bookings and clear payouts for skilled local experts and agencies.",
      hi: "व्यक्तिगत कारीगरों और स्थानीय सेवा टीमों के लिए आसान बुकिंग और साफ़ कमाई।",
      hinglish: "Individual technicians aur local service teams ke liye easy bookings aur fair payouts.",
    },
    steps: [
      {
        stepNumber: { en: "Step 1", hi: "चरण 1", hinglish: "Step 1" },
        label: { en: "5-Step Setup", hi: "5-चरणीय सेटअप", hinglish: "5-Step Setup" },
        title: {
          en: "Create Individual or Agency Profile",
          hi: "व्यक्तिगत या एजेंसी प्रोफ़ाइल बनाएँ",
          hinglish: "Individual ya Agency Profile Banayein",
        },
        description: {
          en: "Complete the 5-step provider flow with personal/agency profile, trade documents, two-layer KYC, and service radius.",
          hi: "व्यक्तिगत/एजेंसी प्रोफ़ाइल, ट्रेड दस्तावेज़, दो-स्तरीय KYC और सेवा दायरे के साथ 5-चरणीय सेटअप पूरा करें।",
          hinglish: "Personal/agency profile, trade documents, two-layer KYC aur service radius ke saath 5-step provider setup complete karein.",
        },
        uiFocusTitle: {
          en: "5-Step Provider & KYC Setup",
          hi: "5-चरणीय प्रोवाइडर और KYC सेटअप",
          hinglish: "5-Step Provider & KYC Setup",
        },
        uiFocusTag: { en: "Step 1 · Onboarding", hi: "चरण 1 · ऑनबोर्डिंग", hinglish: "Step 1 · Onboarding" },
        uiChecklist: {
          en: [
            "Individual technician or multi-staff agency profile",
            "Trade certificates & confidential KYC uploads",
            "City, locality, pincode & radius configuration",
          ],
          hi: [
            "व्यक्तिगत तकनीशियन या मल्टी-स्टाफ़ एजेंसी प्रोफ़ाइल",
            "ट्रेड प्रमाणपत्र और गोपनीय KYC अपलोड",
            "शहर, मोहल्ला, पिनकोड और सेवा दायरा चयन",
          ],
          hinglish: [
            "Individual technician ya multi-staff agency profile",
            "Trade certificates aur confidential KYC uploads",
            "City, locality, pincode aur service radius setup",
          ],
        },
      },
      {
        stepNumber: { en: "Step 2", hi: "चरण 2", hinglish: "Step 2" },
        label: { en: "Packages & Slots", hi: "पैकेज व स्लॉट", hinglish: "Packages & Slots" },
        title: {
          en: "Configure Packages, Breaks & Capacity",
          hi: "पैकेज, ब्रेक और दैनिक क्षमता सेट करें",
          hinglish: "Packages, Breaks & Capacity Configure Karein",
        },
        description: {
          en: "Publish service packages, add-ons, portfolio photos, working hours, lunch breaks, buffers, and daily capacity.",
          hi: "सेवा पैकेज, ऐड-ऑन, पोर्टफ़ोलियो फ़ोटो, काम के घंटे, लंच ब्रेक, बफ़र और दैनिक बुकिंग क्षमता सेट करें।",
          hinglish: "Service packages, add-ons, portfolio photos, working hours, lunch breaks, buffers aur daily capacity publish karein.",
        },
        uiFocusTitle: {
          en: "Schedule, Lunch Break & Capacity Engine",
          hi: "शेड्यूल, लंच ब्रेक और क्षमता इंजन",
          hinglish: "Schedule, Lunch Break & Capacity Engine",
        },
        uiFocusTag: { en: "Step 2 · Configuration", hi: "चरण 2 · कॉन्फ़िगरेशन", hinglish: "Step 2 · Configuration" },
        uiChecklist: {
          en: [
            "Base packages + optional add-on pricing",
            "Weekly availability, lunch break & buffer minutes",
            "Daily concurrent booking capacity limits",
          ],
          hi: [
            "बेस पैकेज + वैकल्पिक ऐड-ऑन मूल्य",
            "साप्ताहिक उपलब्धता, लंच ब्रेक और बफ़र समय",
            "दैनिक अधिकतम बुकिंग क्षमता सीमा",
          ],
          hinglish: [
            "Base packages + optional add-on pricing",
            "Weekly availability, lunch break & buffer minutes",
            "Daily booking capacity limits",
          ],
        },
      },
      {
        stepNumber: { en: "Step 3", hi: "चरण 3", hinglish: "Step 3" },
        label: { en: "Society Access", hi: "सोसाइटी प्रवेश", hinglish: "Society Access" },
        title: {
          en: "Request Society Approval & Accept Jobs",
          hi: "सोसाइटी अनुमति लें और बुकिंग स्वीकार करें",
          hinglish: "Society Approval Maangein & Jobs Accept Karein",
        },
        description: {
          en: "Apply for society service access with RWAs and receive real-time booking requests with locked price snapshots.",
          hi: "RWA सोसाइटी सेवा प्रवेश के लिए आवेदन करें और निश्चित मूल्य के साथ रीयल-टाइम बुकिंग अनुरोध पाएँ।",
          hinglish: "RWA society service access ke liye apply karein aur locked price snapshots ke saath real-time booking requests paayein.",
        },
        uiFocusTitle: {
          en: "Society Access & Booking Queue",
          hi: "सोसाइटी प्रवेश और बुकिंग कतार",
          hinglish: "Society Access & Booking Queue",
        },
        uiFocusTag: { en: "Step 3 · Bookings", hi: "चरण 3 · बुकिंग", hinglish: "Step 3 · Bookings" },
        uiChecklist: {
          en: [
            "RWA society service approval request status",
            "Real-time booking request alerts via push/Socket.IO",
            "Accept/decline with full package & address summary",
          ],
          hi: [
            "RWA सोसाइटी सेवा अनुमति स्थिति",
            "पुश/Socket.IO से रीयल-टाइम बुकिंग अलर्ट",
            "पैकेज व पते के विवरण के साथ स्वीकार/अस्वीकार",
          ],
          hinglish: [
            "RWA society service approval request status",
            "Push/Socket.IO se real-time booking alerts",
            "Full package & address summary ke saath accept/decline",
          ],
        },
      },
      {
        stepNumber: { en: "Step 4", hi: "चरण 4", hinglish: "Step 4" },
        label: { en: "Doorstep PIN", hi: "डोरस्टेप PIN", hinglish: "Doorstep PIN" },
        title: {
          en: "Travel & Verify 4-Digit Safety PIN",
          hi: "पहुँचें और 4-अंकों का सेफ़्टी PIN सत्यापित करें",
          hinglish: "Pahunchein & 4-Digit Safety PIN Verify Karein",
        },
        description: {
          en: "Update live booking progress (On the Way) and verify the resident's 4-digit Safety PIN before starting work.",
          hi: "लाइव स्थिति (रास्ते में) अपडेट करें और काम शुरू करने से पहले निवासी के 4-अंकों का सेफ़्टी PIN दर्ज करें।",
          hinglish: "Live status (On the Way) update karein aur kaam shuru karne se pehle resident ka 4-digit Safety PIN verify karein.",
        },
        uiFocusTitle: {
          en: "8-Stage Execution & Safety PIN",
          hi: "8-चरणीय कार्य और सेफ़्टी PIN",
          hinglish: "8-Stage Execution & Safety PIN",
        },
        uiFocusTag: { en: "Step 4 · On-Site", hi: "चरण 4 · साइट पर", hinglish: "Step 4 · On-Site" },
        uiChecklist: {
          en: [
            "One-tap status progression on mobile",
            "Mandatory 4-digit Safety PIN check at doorstep",
            "Clear add-on scope confirmation",
          ],
          hi: [
            "मोबाइल पर एक-टैप स्थिति अपडेट",
            "दरवाज़े पर अनिवार्य 4-अंकों की PIN जांच",
            "ऐड-ऑन कार्य की स्पष्ट पुष्टि",
          ],
          hinglish: [
            "Mobile par one-tap status update",
            "Doorstep par mandatory 4-digit Safety PIN check",
            "Clear add-on scope confirmation",
          ],
        },
      },
      {
        stepNumber: { en: "Completion", hi: "पूर्ण", hinglish: "Completion" },
        label: { en: "Completion", hi: "पूर्णता", hinglish: "Completion" },
        title: {
          en: "Complete Job, Earn & Collect Reviews",
          hi: "कार्य पूरा करें, कमाएँ और समीक्षा पाएँ",
          hinglish: "Job Complete Karein, Kamayein & Reviews Paayein",
        },
        description: {
          en: "Mark service complete, track earnings and payout summaries, and grow credibility via verified job reviews.",
          hi: "सेवा पूर्ण चिह्नित करें, कमाई व पेआउट सारांश देखें और सत्यापित ग्राहक समीक्षाओं से भरोसा बढ़ाएँ।",
          hinglish: "Service complete mark karein, earnings aur payout summary dekhein aur verified job reviews se bharosa badhayein.",
        },
        uiFocusTitle: {
          en: "Earnings & Verified Reviews",
          hi: "कमाई और सत्यापित समीक्षाएँ",
          hinglish: "Earnings & Verified Reviews",
        },
        uiFocusTag: { en: "Completed", hi: "पूर्ण", hinglish: "Completed" },
        uiChecklist: {
          en: [
            "Completed job payout & Razorpay/COD breakdown",
            "Single verified review per completed booking",
            "Higher neighbourhood trust & repeat demand",
          ],
          hi: [
            "पूर्ण कार्यों का Razorpay/COD पेआउट विवरण",
            "प्रति पूर्ण बुकिंग एक सत्यापित समीक्षा",
            "मोहल्ले में अधिक भरोसा और बार-बार काम",
          ],
          hinglish: [
            "Completed job payout & Razorpay/COD breakdown",
            "Per completed booking ek verified review",
            "Zyada neighbourhood trust & repeat demand",
          ],
        },
      },
    ],
  },
  {
    id: "societies",
    title: { en: "Society Admin Journey", hi: "सोसाइटी एडमिन यात्रा", hinglish: "Society Admin Journey" },
    subtitle: {
      en: "Connect flats, shared notices, gate visitor checks and smart parking effortlessly",
      hi: "फ़्लैट जुड़ने, सोसाइटी नोटिस, गेट सुरक्षा और स्मार्ट पार्किंग को आसान बनाएँ",
      hinglish: "Flats, shared notices, gate checks aur smart parking ko easily manage karein",
    },
    outcomeSummary: {
      en: "One calm digital workspace connecting society committees, families and gate guards.",
      hi: "सोसाइटी कमेटी, परिवारों और गेट गार्ड्स को जोड़ने वाला एक साझा आसान मंच।",
      hinglish: "Society committee, families aur gate guards ko jodne wala ek clean workspace.",
    },
    steps: [
      {
        stepNumber: { en: "Step 1", hi: "चरण 1", hinglish: "Step 1" },
        label: { en: "Society Setup", hi: "सोसाइटी सेटअप", hinglish: "Society Setup" },
        title: {
          en: "Onboard Complex, Flats & Committees",
          hi: "कॉम्प्लेक्स, फ़्लैट और कमेटी सेट करें",
          hinglish: "Complex, Flats & Committees Onboard Karein",
        },
        description: {
          en: "Register your society profile, configure towers/flats, define parking areas, and set up RWA committee roles.",
          hi: "सोसाइटी प्रोफ़ाइल पंजीकृत करें, टॉवर/फ़्लैट जोड़ें, पार्किंग क्षेत्र बनाएँ और RWA कमेटी भूमिकाएँ तय करें।",
          hinglish: "Society profile register karein, towers/flats configure karein, parking areas banayein aur RWA committee roles set karein.",
        },
        uiFocusTitle: {
          en: "Society Structure & Committee Setup",
          hi: "सोसाइटी संरचना और कमेटी सेटअप",
          hinglish: "Society Structure & Committee Setup",
        },
        uiFocusTag: { en: "Step 1 · Onboarding", hi: "चरण 1 · ऑनबोर्डिंग", hinglish: "Step 1 · Onboarding" },
        uiChecklist: {
          en: [
            "Society address, pin & multi-gate definitions",
            "Tower/flat inventory and committee RBAC roles",
            "Emergency directory & document vault initialized",
          ],
          hi: [
            "सोसाइटी पता, पिन और मल्टी-गेट विवरण",
            "टॉवर/फ़्लैट सूची और कमेटी RBAC भूमिकाएँ",
            "आपातकालीन निर्देशिका व डॉक्यूमेंट वॉल्ट तैयार",
          ],
          hinglish: [
            "Society address, pin aur multi-gate definitions",
            "Tower/flat inventory aur committee RBAC roles",
            "Emergency directory & document vault ready",
          ],
        },
      },
      {
        stepNumber: { en: "Step 2", hi: "चरण 2", hinglish: "Step 2" },
        label: { en: "Verify Residents", hi: "निवासी सत्यापन", hinglish: "Verify Residents" },
        title: {
          en: "Approve Members, Vehicles & Staff",
          hi: "सदस्य, वाहन और स्टाफ़ अनुमोदित करें",
          hinglish: "Members, Vehicles & Staff Approve Karein",
        },
        description: {
          en: "Verify resident join requests, register flat vehicles, enroll domestic workers, and schedule guard rosters.",
          hi: "निवासी अनुरोध सत्यापित करें, वाहन पंजीकृत करें, घरेलू सहायकों को जोड़ें और गार्ड शिफ़्ट तय करें।",
          hinglish: "Resident join requests verify karein, flat vehicles register karein, domestic workers add karein aur guard rosters banayein.",
        },
        uiFocusTitle: {
          en: "Resident, Vehicle & Helper Registry",
          hi: "निवासी, वाहन और सहायक रजिस्ट्री",
          hinglish: "Resident, Vehicle & Helper Registry",
        },
        uiFocusTag: { en: "Step 2 · Verification", hi: "चरण 2 · सत्यापन", hinglish: "Step 2 · Verification" },
        uiChecklist: {
          en: [
            "Pending flat occupancy approval queue",
            "Resident vehicle registry linked to parking slots",
            "Domestic staff passes & guard shift schedules",
          ],
          hi: [
            "फ़्लैट निवास अनुमोदन कतार",
            "पार्किंग स्लॉट से जुड़ी वाहन रजिस्ट्री",
            "घरेलू सहायक पास और गार्ड शिफ़्ट तालिका",
          ],
          hinglish: [
            "Pending flat occupancy approval queue",
            "Parking slots se linked resident vehicle registry",
            "Domestic staff passes & guard shift schedules",
          ],
        },
      },
      {
        stepNumber: { en: "Step 3", hi: "चरण 3", hinglish: "Step 3" },
        label: { en: "Engage & Govern", hi: "संवाद व प्रशासन", hinglish: "Engage & Govern" },
        title: {
          en: "Publish Notices, Polls & Helpdesk SLAs",
          hi: "नोटिस, मतदान और हेल्पडेस्क SLA चलाएँ",
          hinglish: "Notices, Polls & Helpdesk SLAs Chalayein",
        },
        description: {
          en: "Send pinned circulars, launch resident polls, approve external service partners, and assign complaints with SLAs.",
          hi: "पिन किए गए नोटिस भेजें, मतदान कराएँ, बाहरी सर्विस पार्टनर स्वीकृत करें और SLA के साथ शिकायतें सौंपें।",
          hinglish: "Pinned circulars bhejein, resident polls chalayein, external service partners approve karein aur SLAs ke saath complaints assign karein.",
        },
        uiFocusTitle: {
          en: "RWA Governance & Helpdesk SLA",
          hi: "RWA गवर्नेंस और हेल्पडेस्क SLA",
          hinglish: "RWA Governance & Helpdesk SLA",
        },
        uiFocusTag: { en: "Step 3 · Operations", hi: "चरण 3 · संचालन", hinglish: "Step 3 · Operations" },
        uiChecklist: {
          en: [
            "Priority announcements & document vault updates",
            "Tamper-guarded community polls & voting",
            "Complaint assignment to staff with SLA timers",
          ],
          hi: [
            "प्राथमिकता वाले नोटिस और डॉक्यूमेंट वॉल्ट अपडेट",
            "सुरक्षित कम्युनिटी मतदान",
            "SLA टाइमर के साथ स्टाफ़ को शिकायत आवंटन",
          ],
          hinglish: [
            "Priority announcements & document vault updates",
            "Duplicate-guarded community polls & voting",
            "SLA timers ke saath staff ko complaint assignment",
          ],
        },
      },
      {
        stepNumber: { en: "Step 4", hi: "चरण 4", hinglish: "Step 4" },
        label: { en: "Gate & Parking", hi: "गेट व पार्किंग", hinglish: "Gate & Parking" },
        title: {
          en: "Run Multi-Gate Console & Parking Grid",
          hi: "मल्टी-गेट कंसोल और पार्किंग ग्रिड चलाएँ",
          hinglish: "Multi-Gate Console & Parking Grid Chalayein",
        },
        description: {
          en: "Guards handle visitor/delivery check-ins, domestic helper entry, guest parking bookings, and violation logs.",
          hi: "गार्ड विज़िटर/डिलीवरी चेक-इन, सहायक एंट्री, गेस्ट पार्किंग बुकिंग और उल्लंघन लॉग संभालते हैं।",
          hinglish: "Guards visitor/delivery check-ins, helper entry, guest parking bookings aur violation logs handle karte hain.",
        },
        uiFocusTitle: {
          en: "Gate Security & Visual Slot Grid",
          hi: "गेट सुरक्षा और विज़ुअल स्लॉट ग्रिड",
          hinglish: "Gate Security & Visual Slot Grid",
        },
        uiFocusTag: { en: "Step 4 · Security", hi: "चरण 4 · सुरक्षा", hinglish: "Step 4 · Security" },
        uiChecklist: {
          en: [
            "Live visitor arrival approval pings to flats",
            "Visual parking slot grid & guest bay allocation",
            "Parking violation capture with audit history",
          ],
          hi: [
            "फ़्लैट तक लाइव विज़िटर स्वीकृति पिंग",
            "विज़ुअल पार्किंग ग्रिड और गेस्ट बे आवंटन",
            "ऑडिट इतिहास के साथ पार्किंग उल्लंघन रिकॉर्ड",
          ],
          hinglish: [
            "Flats par live visitor arrival approval pings",
            "Visual parking slot grid & guest bay allocation",
            "Audit history ke saath parking violation capture",
          ],
        },
      },
      {
        stepNumber: { en: "Completion", hi: "पूर्ण", hinglish: "Completion" },
        label: { en: "Completion", hi: "पूर्णता", hinglish: "Completion" },
        title: {
          en: "Transparent, Auditable Society Living",
          hi: "पारदर्शी, ऑडिट-योग्य सोसाइटी संचालन",
          hinglish: "Transparent, Auditable Society Living",
        },
        description: {
          en: "Operate with full accountability across committees, maintenance staff, guards, and every resident household.",
          hi: "कमेटी, रखरखाव स्टाफ़, गार्ड और हर परिवार के बीच पूर्ण जवाबदेही के साथ संचालन करें।",
          hinglish: "Committee, maintenance staff, guards aur har resident family ke beech full accountability ke saath kaam karein.",
        },
        uiFocusTitle: {
          en: "Unified Society Audit & Oversight",
          hi: "एकीकृत सोसाइटी ऑडिट और निगरानी",
          hinglish: "Unified Society Audit & Oversight",
        },
        uiFocusTag: { en: "Completed", hi: "पूर्ण", hinglish: "Completed" },
        uiChecklist: {
          en: [
            "Complete audit logs across approvals & parking",
            "Measurable complaint resolution turnaround",
            "Seamless integration with local shops & services",
          ],
          hi: [
            "अनुमोदन व पार्किंग के संपूर्ण ऑडिट लॉग",
            "शिकायत समाधान समय की स्पष्ट ट्रैकिंग",
            "नज़दीकी दुकानों व सेवाओं से सहज जुड़ाव",
          ],
          hinglish: [
            "Approvals aur parking ke complete audit logs",
            "Measurable complaint resolution turnaround",
            "Local shops & services ke saath seamless integration",
          ],
        },
      },
    ],
  },
];

export function getHomeWorkflowStages(locale: Locale): HomeWorkflowStage[] {
  return LOCALIZED_HOME_STAGES.map((stage) => ({
    id: stage.id,
    step: stage.step,
    title: stage.title[locale],
    summary: stage.summary[locale],
    byRole: {
      residents: stage.byRole.residents[locale],
      businesses: stage.byRole.businesses[locale],
      "service-partners": stage.byRole["service-partners"][locale],
      societies: stage.byRole.societies[locale],
    },
  }));
}

export function getRoleJourneys(locale: Locale): RoleJourney[] {
  return LOCALIZED_JOURNEYS.map((j) => ({
    id: j.id,
    title: j.title[locale],
    subtitle: j.subtitle[locale],
    outcomeSummary: j.outcomeSummary[locale],
    steps: j.steps.map((s) => ({
      stepNumber: s.stepNumber[locale],
      label: s.label[locale],
      title: s.title[locale],
      description: s.description[locale],
      uiFocusTitle: s.uiFocusTitle[locale],
      uiFocusTag: s.uiFocusTag[locale],
      uiChecklist: s.uiChecklist[locale],
    })),
  }));
}
