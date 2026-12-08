import type { Locale, LocalizedList, LocalizedText } from "@/data/i18n/types";
import type { ArchitectureLayer, TechStackCard, TrustCapability } from "@/data/platform";

interface LocalizedArchLayer {
  id: string;
  order: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  badge: LocalizedText;
  summary: LocalizedText;
  components: LocalizedList;
  responsibilities: LocalizedList;
}

const LOCALIZED_ARCH_LAYERS: LocalizedArchLayer[] = [
  {
    id: "participants",
    order: { en: "Layer 01", hi: "लेयर 01", hinglish: "Layer 01" },
    title: {
      en: "Four Ecosystem Participants",
      hi: "चार इकोसिस्टम हिस्सेदार",
      hinglish: "Chaar Ecosystem Participants",
    },
    subtitle: {
      en: "Residents · Local Businesses · Service Partners · Societies / RWA",
      hi: "निवासी · स्थानीय व्यापार · सर्विस पार्टनर · सोसाइटी / RWA",
      hinglish: "Residents · Local Businesses · Service Partners · Societies / RWA",
    },
    badge: { en: "Multi-Role Entry", hi: "मल्टी-रोल प्रवेश", hinglish: "Multi-Role Entry" },
    summary: {
      en: "Every participant enters SmartGali through a role-aware experience tailored to their neighbourhood needs, permissions, and locality boundaries.",
      hi: "हर उपयोगकर्ता अपनी भूमिका, अनुमतियों और मोहल्ले की सीमाओं के अनुसार SmartGali में प्रवेश करता है।",
      hinglish: "Har participant apni zaroorat, permissions aur locality boundaries ke hisaab se ek role-aware SmartGali experience mein enter karta hai.",
    },
    components: {
      en: [
        "Residents & Customers",
        "Local Business Owners",
        "Service Providers & Agencies",
        "Society Admins, Committee & Guards",
      ],
      hi: [
        "निवासी और ग्राहक",
        "स्थानीय व्यापार मालिक",
        "सर्विस प्रोवाइडर और एजेंसियाँ",
        "सोसाइटी एडमिन, कमेटी और गार्ड्स",
      ],
      hinglish: [
        "Residents & Customers",
        "Local Business Owners",
        "Service Providers & Agencies",
        "Society Admins, Committee & Guards",
      ],
    },
    responsibilities: {
      en: [
        "Unified identity with strict separation of resident, merchant, provider, and RWA capabilities.",
        "Guest-safe public discovery paired with authenticated transaction and governance gates.",
      ],
      hi: [
        "निवासी, दुकानदार, प्रोवाइडर और RWA अधिकारों के सख़्त पृथक्करण के साथ एकल पहचान।",
        "सार्वजनिक खोज और सत्यापित लेनदेन व गवर्नेंस के बीच स्पष्ट सुरक्षा सीमा।",
      ],
      hinglish: [
        "Resident, merchant, provider aur RWA capabilities ke strict separation ke saath unified identity.",
        "Guest-safe public discovery ke saath authenticated transaction aur governance gates.",
      ],
    },
  },
  {
    id: "flutter-app",
    order: { en: "Layer 02", hi: "लेयर 02", hinglish: "Layer 02" },
    title: {
      en: "Unified SmartGali Application",
      hi: "एकीकृत SmartGali एप्लिकेशन",
      hinglish: "Unified SmartGali Application",
    },
    subtitle: {
      en: "Cross-Platform Flutter Mobile Experience",
      hi: "क्रॉस-प्लेटफ़ॉर्म Flutter मोबाइल अनुभव",
      hinglish: "Cross-Platform Flutter Mobile Experience",
    },
    badge: { en: "Client Experience", hi: "क्लाइंट अनुभव", hinglish: "Client Experience" },
    summary: {
      en: "A single cross-platform Flutter application serving consumer discovery, merchant catalog management, service partner scheduling, and resident/guard society tools.",
      hi: "एक ही Flutter ऐप जो ग्राहक खोज, दुकानदार कैटलॉग, सर्विस शेड्यूलिंग और सोसाइटी व गार्ड टूल्स चलाता है।",
      hinglish: "Ek hi cross-platform Flutter app jo consumer discovery, shop catalog management, provider scheduling aur society/guard tools chalata hai.",
    },
    components: {
      en: [
        "Flutter Cross-Platform App (Android & iOS)",
        "Location Pin & Address Selector",
        "Role-Aware Dashboards & Cart Flows",
        "Doorstep Safety PIN & Live Tracking Views",
      ],
      hi: [
        "Flutter क्रॉस-प्लेटफ़ॉर्म ऐप (Android & iOS)",
        "लोकेशन पिन और पता चयनकर्ता",
        "रोल-आधारित डैशबोर्ड और कार्ट फ़्लो",
        "डोरस्टेप सेफ़्टी PIN और लाइव ट्रैकिंग स्क्रीन",
      ],
      hinglish: [
        "Flutter Cross-Platform App (Android & iOS)",
        "Location Pin & Address Selector",
        "Role-Aware Dashboards & Cart Flows",
        "Doorstep Safety PIN & Live Tracking Views",
      ],
    },
    responsibilities: {
      en: [
        "Delivers consistent neighbourhood commerce, services, feed, chat, and society screens.",
        "Receives real-time Socket.IO events and Firebase Cloud Messaging notifications.",
      ],
      hi: [
        "कॉमर्स, सर्विसेज़, फ़ीड, चैट और सोसाइटी स्क्रीन में सहज एकरूप अनुभव देता है।",
        "रीयल-टाइम Socket.IO इवेंट्स और Firebase Cloud Messaging सूचनाएँ प्राप्त करता है।",
      ],
      hinglish: [
        "Commerce, services, feed, chat aur society screens par consistent UI experience deta hai.",
        "Real-time Socket.IO events aur Firebase Cloud Messaging notifications receive karta hai.",
      ],
    },
  },
  {
    id: "modules",
    order: { en: "Layer 03", hi: "लेयर 03", hinglish: "Layer 03" },
    title: {
      en: "Platform Services & 15 Core Modules",
      hi: "प्लेटफ़ॉर्म सेवाएँ और 15 मुख्य मॉड्यूल",
      hinglish: "Platform Services & 15 Core Modules",
    },
    subtitle: {
      en: "Domain-Separated Capabilities Across 6 Pillars",
      hi: "6 स्तंभों में विभाजित डोमेन क्षमताएँ",
      hinglish: "6 Pillars Mein Divided Domain Capabilities",
    },
    badge: { en: "15 Modules", hi: "15 मॉड्यूल", hinglish: "15 Modules" },
    summary: {
      en: "Modular domain services encapsulate onboarding, KYC workflows, variant catalogs, booking slot engines, gate operations, smart parking, and community feeds.",
      hi: "मॉड्यूलर सेवाएँ ऑनबोर्डिंग, KYC, वेरिएंट कैटलॉग, बुकिंग स्लॉट इंजन, गेट संचालन, पार्किंग और कम्युनिटी फ़ीड संभालती हैं।",
      hinglish: "Modular services onboarding, KYC workflows, variant catalogs, slot engines, gate operations, smart parking aur community feeds handle karti hain.",
    },
    components: {
      en: [
        "Identity & Location Intelligence",
        "Marketplace, Variants & Orders",
        "Service Slots, Capacity & PIN",
        "Society Helpdesk, Gates & Parking",
      ],
      hi: [
        "पहचान और लोकेशन इंटेलिजेंस",
        "मार्केटप्लेस, वेरिएंट और ऑर्डर",
        "सर्विस स्लॉट, क्षमता और PIN",
        "सोसाइटी हेल्पडेस्क, गेट और पार्किंग",
      ],
      hinglish: [
        "Identity & Location Intelligence",
        "Marketplace, Variants & Orders",
        "Service Slots, Capacity & PIN",
        "Society Helpdesk, Gates & Parking",
      ],
    },
    responsibilities: {
      en: [
        "Enforces domain state machines across bookings, orders, complaints, and join approvals.",
        "Separates public catalog projections from confidential KYC and personal documents.",
      ],
      hi: [
        "बुकिंग, ऑर्डर, शिकायत और अनुमोदन की हर अवस्था को नियंत्रित करता है।",
        "सार्वजनिक कैटलॉग डेटा को गोपनीय KYC और निजी दस्तावेज़ों से अलग रखता है।",
      ],
      hinglish: [
        "Bookings, orders, complaints aur join approvals ke har state transition ko enforce karta hai.",
        "Public catalog projections ko confidential KYC aur personal documents se alag rakhta hai.",
      ],
    },
  },
  {
    id: "backend",
    order: { en: "Layer 04", hi: "लेयर 04", hinglish: "Layer 04" },
    title: {
      en: "Modular Node.js / Express Backend",
      hi: "मॉड्यूलर Node.js / Express बैकएंड",
      hinglish: "Modular Node.js / Express Backend",
    },
    subtitle: {
      en: "API Layer, Validation & Access Enforcement",
      hi: "API लेयर, सत्यापन और एक्सेस नियंत्रण",
      hinglish: "API Layer, Validation & Access Enforcement",
    },
    badge: { en: "Service Core", hi: "सर्विस कोर", hinglish: "Service Core" },
    summary: {
      en: "Structured Node.js and Express backend coordinating REST workflows, schema validation, role/permission guards, and transactional business logic.",
      hi: "Node.js और Express बैकएंड जो REST प्रवाह, डेटा सत्यापन, भूमिका/अनुमति जांच और लेनदेन तर्क संभालता है।",
      hinglish: "Structured Node.js aur Express backend jo REST workflows, schema validation, RBAC/PBAC guards aur transactional logic chalata hai.",
    },
    components: {
      en: [
        "Node.js + Express Modular Routes",
        "Sequelize ORM Layer",
        "Role & Permission Guards (RBAC + PBAC)",
        "Razorpay Payment & COD Order Workflows",
      ],
      hi: [
        "Node.js + Express मॉड्यूलर रूट्स",
        "Sequelize ORM लेयर",
        "रोल और अनुमति गार्ड्स (RBAC + PBAC)",
        "Razorpay भुगतान और COD ऑर्डर फ़्लो",
      ],
      hinglish: [
        "Node.js + Express Modular Routes",
        "Sequelize ORM Layer",
        "Role & Permission Guards (RBAC + PBAC)",
        "Razorpay Payment & COD Order Workflows",
      ],
    },
    responsibilities: {
      en: [
        "Validates payloads, checks role/society ownership, and isolates tenant boundaries.",
        "Processes online checkout via Razorpay alongside COD eligibility workflows.",
      ],
      hi: [
        "इनपुट सत्यापित करता है, भूमिका व सोसाइटी स्वामित्व जांचता है और डेटा सीमा सुरक्षित रखता है।",
        "COD विकल्पों के साथ Razorpay ऑनलाइन चेकआउट संसाधित करता है।",
      ],
      hinglish: [
        "Payloads validate karta hai, role/society ownership check karta hai aur tenant boundaries isolate rakhta hai.",
        "COD eligibility workflows ke saath Razorpay online checkout process karta hai.",
      ],
    },
  },
  {
    id: "data-realtime",
    order: { en: "Layer 05", hi: "लेयर 05", hinglish: "Layer 05" },
    title: {
      en: "MySQL + Redis + Real-Time Infrastructure",
      hi: "MySQL + Redis + रीयल-टाइम इंफ़्रास्ट्रक्चर",
      hinglish: "MySQL + Redis + Real-Time Infrastructure",
    },
    subtitle: {
      en: "Sequelize + MySQL · Redis · Socket.IO · BullMQ · FCM",
      hi: "Sequelize + MySQL · Redis · Socket.IO · BullMQ · FCM",
      hinglish: "Sequelize + MySQL · Redis · Socket.IO · BullMQ · FCM",
    },
    badge: { en: "Data & Real-Time", hi: "डेटा और रीयल-टाइम", hinglish: "Data & Real-Time" },
    summary: {
      en: "Relational persistence in MySQL paired with Redis caching, Socket.IO live rooms, BullMQ background workers, and Firebase Cloud Messaging delivery.",
      hi: "MySQL डेटाबेस के साथ Redis कैशिंग, Socket.IO लाइव रूम्स, BullMQ बैकग्राउंड वर्कर्स और FCM पुश डिलीवरी।",
      hinglish: "MySQL relational storage ke saath Redis caching, Socket.IO live rooms, BullMQ background workers aur FCM push delivery.",
    },
    components: {
      en: [
        "Sequelize + MySQL Relational Storage",
        "Redis Caching & Presence Layer",
        "Socket.IO Chat & Live Status Events",
        "BullMQ Queues & Firebase Cloud Messaging",
      ],
      hi: [
        "Sequelize + MySQL रिलेशनल स्टोरेज",
        "Redis कैशिंग और उपस्थिति लेयर",
        "Socket.IO चैट और लाइव स्टेटस इवेंट्स",
        "BullMQ कतारें और Firebase Cloud Messaging",
      ],
      hinglish: [
        "Sequelize + MySQL Relational Storage",
        "Redis Caching & Presence Layer",
        "Socket.IO Chat & Live Status Events",
        "BullMQ Queues & Firebase Cloud Messaging",
      ],
    },
    responsibilities: {
      en: [
        "Delivers instant chat, visitor arrival pings, order updates, and background notification jobs.",
        "Supports transactional outbox reliability and scalable caching across neighbourhoods.",
      ],
      hi: [
        "तुरंत चैट, विज़िटर आगमन पिंग, ऑर्डर अपडेट और बैकग्राउंड सूचना कार्य संभालता है।",
        "ट्रांज़ैक्शनल आउटबॉक्स विश्वसनीयता और तेज़ कैशिंग प्रदान करता है।",
      ],
      hinglish: [
        "Instant chat, visitor arrival pings, order updates aur background notification jobs deliver karta hai.",
        "Transactional outbox reliability aur scalable neighbourhood caching support karta hai.",
      ],
    },
  },
  {
    id: "governance",
    order: { en: "Layer 06", hi: "लेयर 06", hinglish: "Layer 06" },
    title: {
      en: "Super Admin & Platform Governance",
      hi: "सुपर एडमिन और प्लेटफ़ॉर्म गवर्नेंस",
      hinglish: "Super Admin & Platform Governance",
    },
    subtitle: {
      en: "Next.js Super Admin Portal & Compliance Controls",
      hi: "Next.js सुपर एडमिन पोर्टल और अनुपालन नियंत्रण",
      hinglish: "Next.js Super Admin Portal & Compliance Controls",
    },
    badge: { en: "Oversight", hi: "निगरानी", hinglish: "Oversight" },
    summary: {
      en: "Dedicated Next.js Super Admin portal for platform operators to oversee two-layer KYC queues, location masters, moderation reports, and audit logs.",
      hi: "दो-स्तरीय KYC कतार, लोकेशन मास्टर, मॉडरेशन रिपोर्ट और ऑडिट लॉग सँभालने वाला समर्पित Next.js सुपर एडमिन पोर्टल।",
      hinglish: "Two-layer KYC queues, location masters, moderation reports aur audit logs manage karne wala dedicated Next.js Super Admin portal.",
    },
    components: {
      en: [
        "Next.js Super Admin Portal",
        "Two-Layer Business & Provider KYC Review",
        "Location Master & Category Taxonomy Control",
        "Content Moderation & Audit History",
      ],
      hi: [
        "Next.js सुपर एडमिन पोर्टल",
        "दो-स्तरीय बिज़नेस व प्रोवाइडर KYC समीक्षा",
        "लोकेशन मास्टर और श्रेणी नियंत्रण",
        "कंटेंट मॉडरेशन और ऑडिट इतिहास",
      ],
      hinglish: [
        "Next.js Super Admin Portal",
        "Two-Layer Business & Provider KYC Review",
        "Location Master & Category Taxonomy Control",
        "Content Moderation & Audit History",
      ],
    },
    responsibilities: {
      en: [
        "Protects marketplace trust through structured KYC review and role-permission governance.",
        "Maintains accountable operational records across admin and society actions.",
      ],
      hi: [
        "सख़्त KYC समीक्षा और भूमिका-अनुमति नीतियों से प्लेटफ़ॉर्म का भरोसा बनाए रखता है।",
        "एडमिन और सोसाइटी कार्रवाइयों का जवाबदेह रिकॉर्ड सुरक्षित रखता है।",
      ],
      hinglish: [
        "Structured KYC review aur RBAC/PBAC governance se marketplace trust protect karta hai.",
        "Admin aur society actions ke liye accountable operational records maintain karta hai.",
      ],
    },
  },
];

const LOCALIZED_STACK: {
  name: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    name: {
      en: "Flutter Cross-Platform App",
      hi: "Flutter क्रॉस-प्लेटफ़ॉर्म ऐप",
      hinglish: "Flutter Cross-Platform App",
    },
    category: { en: "Client Application", hi: "क्लाइंट ऐप", hinglish: "Client Application" },
    description: {
      en: "Unified mobile experience for residents, local shopkeepers, service partners, and society guards.",
      hi: "निवासियों, स्थानीय दुकानदारों, सर्विस पार्टनर्स और सोसाइटी गार्ड्स के लिए एकीकृत मोबाइल अनुभव।",
      hinglish: "Residents, shopkeepers, service partners aur society guards ke liye unified mobile app experience.",
    },
  },
  {
    name: {
      en: "Node.js + Express Backend",
      hi: "Node.js + Express बैकएंड",
      hinglish: "Node.js + Express Backend",
    },
    category: { en: "Application Server", hi: "एप्लिकेशन सर्वर", hinglish: "Application Server" },
    description: {
      en: "Modular domain services powering onboarding, marketplace catalogs, bookings, and society workflows.",
      hi: "ऑनबोर्डिंग, मार्केटप्लेस कैटलॉग, बुकिंग और सोसाइटी प्रक्रियाओं को चलाने वाली मॉड्यूलर सेवाएँ।",
      hinglish: "Onboarding, marketplace catalogs, bookings aur society workflows chalane wali modular services.",
    },
  },
  {
    name: {
      en: "Sequelize + MySQL",
      hi: "Sequelize + MySQL",
      hinglish: "Sequelize + MySQL",
    },
    category: { en: "Relational Database", hi: "रिलेशनल डेटाबेस", hinglish: "Relational Database" },
    description: {
      en: "Structured relational persistence for users, locations, orders, bookings, society units, and audit logs.",
      hi: "उपयोगकर्ताओं, लोकेशन, ऑर्डर, बुकिंग, सोसाइटी यूनिट और ऑडिट लॉग के लिए संरचित डेटाबेस।",
      hinglish: "Users, locations, orders, bookings, society units aur audit logs ke liye structured relational storage.",
    },
  },
  {
    name: {
      en: "Redis Caching & Real-Time",
      hi: "Redis कैशिंग और रीयल-टाइम",
      hinglish: "Redis Caching & Real-Time",
    },
    category: { en: "Low-Latency Cache", hi: "तेज़ कैश लेयर", hinglish: "Low-Latency Cache" },
    description: {
      en: "High-speed caching, rate-limiting support, and presence infrastructure for active neighbourhoods.",
      hi: "सक्रिय मोहल्लों के लिए तेज़ कैशिंग, रेट-लिमिटिंग और ऑनलाइन उपस्थिति प्रणाली।",
      hinglish: "Active neighbourhoods ke liye high-speed caching, rate-limiting aur presence infrastructure.",
    },
  },
  {
    name: {
      en: "Socket.IO Communication",
      hi: "Socket.IO संचार",
      hinglish: "Socket.IO Communication",
    },
    category: { en: "Live Event Layer", hi: "लाइव इवेंट लेयर", hinglish: "Live Event Layer" },
    description: {
      en: "Real-time 1:1 and community chat, live booking status updates, and gate visitor arrival events.",
      hi: "रीयल-टाइम 1:1 व कम्युनिटी चैट, लाइव बुकिंग अपडेट और गेट विज़िटर आगमन सूचनाएँ।",
      hinglish: "Real-time 1:1 aur community chat, live booking status updates aur gate visitor arrival events.",
    },
  },
  {
    name: {
      en: "BullMQ Background Workers",
      hi: "BullMQ बैकग्राउंड वर्कर्स",
      hinglish: "BullMQ Background Workers",
    },
    category: { en: "Async Processing", hi: "बैकग्राउंड प्रोसेसिंग", hinglish: "Async Processing" },
    description: {
      en: "Reliable background job processing for notifications, outbox delivery, and operational tasks.",
      hi: "सूचनाओं, आउटबॉक्स डिलीवरी और बैकग्राउंड कार्यों की विश्वसनीय प्रोसेसिंग।",
      hinglish: "Notifications, outbox delivery aur operational tasks ki reliable background processing.",
    },
  },
  {
    name: {
      en: "Firebase Cloud Messaging",
      hi: "Firebase Cloud Messaging",
      hinglish: "Firebase Cloud Messaging",
    },
    category: { en: "Push Notifications", hi: "पुश नोटिफिकेशन", hinglish: "Push Notifications" },
    description: {
      en: "Targeted push alerts for orders, service slots, community announcements, and gate approvals.",
      hi: "ऑर्डर, सर्विस स्लॉट, कम्युनिटी घोषणाओं और गेट स्वीकृति के लिए लक्षित पुश अलर्ट।",
      hinglish: "Orders, service slots, community circulars aur gate approvals ke liye targeted push alerts.",
    },
  },
  {
    name: {
      en: "Razorpay & COD Workflows",
      hi: "Razorpay और COD भुगतान",
      hinglish: "Razorpay & COD Workflows",
    },
    category: { en: "Payments & Settlement", hi: "भुगतान और निपटान", hinglish: "Payments & Settlement" },
    description: {
      en: "Online payment integration via Razorpay paired with flexible Cash on Delivery support.",
      hi: "Razorpay ऑनलाइन भुगतान के साथ लचीले कैश ऑन डिलीवरी (COD) की सुविधा।",
      hinglish: "Razorpay online payment ke saath flexible Cash on Delivery (COD) support.",
    },
  },
  {
    name: {
      en: "Next.js Super Admin Portal",
      hi: "Next.js सुपर एडमिन पोर्टल",
      hinglish: "Next.js Super Admin Portal",
    },
    category: { en: "Platform Governance", hi: "प्लेटफ़ॉर्म गवर्नेंस", hinglish: "Platform Governance" },
    description: {
      en: "Administrative command portal for KYC approvals, moderation, location masters, and RBAC/PBAC control.",
      hi: "KYC अनुमोदन, मॉडरेशन, लोकेशन मास्टर और RBAC/PBAC नियंत्रण के लिए प्रशासनिक कमांड पोर्टल।",
      hinglish: "KYC approvals, moderation, location masters aur RBAC/PBAC control ke liye administrative command portal.",
    },
  },
];

const LOCALIZED_TRUST: {
  title: LocalizedText;
  description: LocalizedText;
  tag: LocalizedText;
}[] = [
  {
    title: {
      en: "Location Hierarchy & Pin-Based Matching",
      hi: "लोकेशन पदानुक्रम और पिन-आधारित मिलान",
      hinglish: "Location Hierarchy & Pin-Based Matching",
    },
    description: {
      en: "Normalized city, locality, and pincode structures ensure residents match accurately with nearby shops, providers, and societies.",
      hi: "मानकीकृत शहर, मोहल्ला और पिनकोड संरचना सुनिश्चित करती है कि निवासी केवल नज़दीकी दुकानों, प्रदाताओं और सोसाइटी से जुड़ें।",
      hinglish: "Normalized city, locality aur pincode structures ensure karte hain ki residents sirf nearby shops, providers aur societies se match hon.",
    },
    tag: { en: "Geo-Matched", hi: "पिन-आधारित", hinglish: "Geo-Matched" },
  },
  {
    title: {
      en: "Configurable Two-Layer KYC Workflows",
      hi: "दो-स्तरीय KYC सत्यापन प्रक्रिया",
      hinglish: "Configurable Two-Layer KYC Workflows",
    },
    description: {
      en: "Multi-step onboarding separates initial identity capture from document and compliance verification before storefronts or services go live.",
      hi: "दुकान या सेवा लाइव होने से पहले प्रारंभिक पहचान और दस्तावेज़/व्यापार सत्यापन को अलग-अलग दो स्तरों पर जाँचा जाता है।",
      hinglish: "Storefront ya service live hone se pehle initial identity capture aur document verification ko two-layer KYC mein check kiya jaata hai.",
    },
    tag: { en: "Verified Partners", hi: "सत्यापित पार्टनर", hinglish: "Verified Partners" },
  },
  {
    title: {
      en: "Role & Permission-Based Access (RBAC + PBAC)",
      hi: "भूमिका व अनुमति-आधारित एक्सेस (RBAC + PBAC)",
      hinglish: "Role & Permission-Based Access (RBAC + PBAC)",
    },
    description: {
      en: "Clear access boundaries distinguish Guests, Residents, Business Owners, Service Providers, RWA Committees, Guards, and Platform Admins.",
      hi: "गेस्ट, निवासी, व्यापारी, प्रोवाइडर, RWA कमेटी, गार्ड और एडमिन के बीच स्पष्ट एक्सेस सीमाएँ लागू रहती हैं।",
      hinglish: "Guests, Residents, Business Owners, Service Providers, RWA Committees, Guards aur Platform Admins ke beech clear access boundaries rehti hain.",
    },
    tag: { en: "Scoped Access", hi: "सीमित एक्सेस", hinglish: "Scoped Access" },
  },
  {
    title: {
      en: "Online Payments (Razorpay) & COD Options",
      hi: "ऑनलाइन भुगतान (Razorpay) और COD विकल्प",
      hinglish: "Online Payments (Razorpay) & COD Options",
    },
    description: {
      en: "Supports digital checkout via Razorpay as well as Cash on Delivery workflows suited to local Indian neighbourhood habits.",
      hi: "भारतीय मोहल्लों की ज़रूरत के अनुसार Razorpay डिजिटल पेमेंट और कैश ऑन डिलीवरी दोनों का समर्थन।",
      hinglish: "Local Indian neighbourhood habits ke hisaab se Razorpay digital checkout aur Cash on Delivery dono supported hain.",
    },
    tag: { en: "Flexible Checkout", hi: "लचीला भुगतान", hinglish: "Flexible Checkout" },
  },
  {
    title: {
      en: "Real-Time Notifications & Live Events",
      hi: "रीयल-टाइम सूचनाएँ और लाइव अपडेट",
      hinglish: "Real-Time Notifications & Live Events",
    },
    description: {
      en: "Socket.IO, BullMQ queues, and Firebase Cloud Messaging keep residents, merchants, guards, and partners synchronized in real time.",
      hi: "Socket.IO, BullMQ कतारें और FCM पुश अलर्ट निवासियों, दुकानदारों, गार्ड्स और पार्टनर्स को तुरंत अपडेट रखते हैं।",
      hinglish: "Socket.IO, BullMQ queues aur FCM push alerts residents, shopkeepers, guards aur partners ko real time mein sync rakhte hain.",
    },
    tag: { en: "Event-Driven", hi: "रीयल-टाइम", hinglish: "Event-Driven" },
  },
  {
    title: {
      en: "Protected Document Handling & Audit Trails",
      hi: "सुरक्षित दस्तावेज़ और ऑडिट इतिहास",
      hinglish: "Protected Document Handling & Audit Trails",
    },
    description: {
      en: "Society vaults, KYC records, and administrative actions follow scoped visibility rules and recorded audit trails.",
      hi: "सोसाइटी वॉल्ट, KYC फ़ाइलें और एडमिन कार्रवाइयाँ नियंत्रित दृश्यता व ऑडिट लॉग नियमों का पालन करती हैं।",
      hinglish: "Society vaults, KYC records aur admin actions scoped visibility rules aur recorded audit trails follow karte hain.",
    },
    tag: { en: "Governed Records", hi: "सुरक्षित रिकॉर्ड", hinglish: "Governed Records" },
  },
];

const LOCALIZED_RBAC: {
  role: LocalizedText;
  scope: LocalizedText;
  permissions: LocalizedText;
}[] = [
  {
    role: { en: "Resident / Customer", hi: "निवासी / ग्राहक", hinglish: "Resident / Customer" },
    scope: { en: "Neighbourhood & Society Member", hi: "मोहल्ला व सोसाइटी सदस्य", hinglish: "Mohalla & Society Member" },
    permissions: {
      en: "Shop storefronts, book services, verify doorstep PIN, vote in society polls, raise complaints, approve visitors.",
      hi: "दुकानों से खरीदें, सेवा बुक करें, डोरस्टेप PIN सत्यापित करें, मतदान करें, शिकायत दर्ज करें और विज़िटर स्वीकृत करें।",
      hinglish: "Storefronts se shop karein, services book karein, doorstep PIN verify karein, polls mein vote karein, complaints raise karein aur visitors approve karein.",
    },
  },
  {
    role: { en: "Local Business Owner", hi: "स्थानीय व्यापार मालिक", hinglish: "Local Business Owner" },
    scope: { en: "Verified Merchant Storefront", hi: "सत्यापित स्टोरफ्रंट", hinglish: "Verified Merchant Storefront" },
    permissions: {
      en: "6-step onboarding, manage catalog variants, inventory, GST/bulk pricing, offers, local orders, and customer leads.",
      hi: "6-चरणीय ऑनबोर्डिंग, वेरिएंट्स, स्टॉक, GST/बल्क मूल्य, ऑफ़र, स्थानीय ऑर्डर और ग्राहक लीड प्रबंधन।",
      hinglish: "6-step onboarding, catalog variants, stock, GST/bulk pricing, offers, local orders aur customer leads manage karna.",
    },
  },
  {
    role: { en: "Service Partner / Agency", hi: "सर्विस पार्टनर / एजेंसी", hinglish: "Service Partner / Agency" },
    scope: { en: "Verified Trade Workspace", hi: "सत्यापित सेवा कार्यक्षेत्र", hinglish: "Verified Trade Workspace" },
    permissions: {
      en: "5-step onboarding, packages, add-ons, shift/break scheduling, booking acceptance, doorstep PIN confirmation, payouts.",
      hi: "5-चरणीय ऑनबोर्डिंग, पैकेज, ऐड-ऑन, शिफ़्ट/ब्रेक शेड्यूल, बुकिंग स्वीकृति, डोरस्टेप PIN और पेआउट।",
      hinglish: "5-step onboarding, packages, add-ons, shift/break scheduling, booking acceptance, doorstep PIN verification aur payouts.",
    },
  },
  {
    role: { en: "Society Admin / Committee", hi: "सोसाइटी एडमिन / कमेटी", hinglish: "Society Admin / Committee" },
    scope: { en: "RWA & Complex Operations", hi: "RWA और परिसर संचालन", hinglish: "RWA & Complex Operations" },
    permissions: {
      en: "Approve flats & residents, publish notices & polls, assign complaint SLAs, approve service access, manage parking & rosters.",
      hi: "फ़्लैट व निवासी अनुमोदन, नोटिस व पोल प्रकाशन, शिकायत SLA आवंटन, सेवा प्रवेश अनुमति, पार्किंग व रोस्टर प्रबंधन।",
      hinglish: "Flats & residents approve karna, notices & polls dalna, complaint SLAs assign karna, service access approve karna, parking & rosters chalana.",
    },
  },
  {
    role: { en: "Gate Security Guard", hi: "गेट सुरक्षा गार्ड", hinglish: "Gate Security Guard" },
    scope: { en: "Assigned Gate & Shift", hi: "निर्धारित गेट और शिफ़्ट", hinglish: "Assigned Gate & Shift" },
    permissions: {
      en: "Check in/out visitors, log deliveries & vendors, verify domestic helper passes, coordinate shift handovers.",
      hi: "विज़िटर चेक-इन/आउट, डिलीवरी व वेंडर लॉग, घरेलू सहायक पास सत्यापन और शिफ़्ट हैंडओवर।",
      hinglish: "Visitors check-in/out karna, deliveries & vendors log karna, helper passes verify karna aur shift handover manage karna.",
    },
  },
  {
    role: { en: "Super Admin & Moderators", hi: "सुपर एडमिन और मॉडरेटर", hinglish: "Super Admin & Moderators" },
    scope: { en: "Platform-Wide Governance", hi: "संपूर्ण प्लेटफ़ॉर्म गवर्नेंस", hinglish: "Platform-Wide Governance" },
    permissions: {
      en: "Two-layer KYC approvals, category & location master management, content moderation, RBAC/PBAC policies, audit oversight.",
      hi: "दो-स्तरीय KYC अनुमोदन, श्रेणी व लोकेशन मास्टर प्रबंधन, मॉडरेशन, RBAC/PBAC नीतियाँ और ऑडिट निगरानी।",
      hinglish: "Two-layer KYC approvals, category & location master control, content moderation, RBAC/PBAC policies aur audit oversight.",
    },
  },
];

export function getArchitectureLayers(locale: Locale): ArchitectureLayer[] {
  return LOCALIZED_ARCH_LAYERS.map((l) => ({
    id: l.id,
    order: l.order[locale],
    title: l.title[locale],
    subtitle: l.subtitle[locale],
    badge: l.badge[locale],
    summary: l.summary[locale],
    components: l.components[locale],
    responsibilities: l.responsibilities[locale],
  }));
}

export function getTechStackItems(locale: Locale): TechStackCard[] {
  return LOCALIZED_STACK.map((s) => ({
    name: s.name[locale],
    category: s.category[locale],
    description: s.description[locale],
  }));
}

export function getTrustCapabilities(locale: Locale): TrustCapability[] {
  return LOCALIZED_TRUST.map((t) => ({
    title: t.title[locale],
    description: t.description[locale],
    tag: t.tag[locale],
  }));
}

export function getRbacRoles(locale: Locale) {
  return LOCALIZED_RBAC.map((r) => ({
    role: r.role[locale],
    scope: r.scope[locale],
    permissions: r.permissions[locale],
  }));
}
