import type { Locale, LocalizedList, LocalizedText } from "@/data/i18n/types";
import type { DocumentedModule, PillarId, PlatformPillar } from "@/data/modules";
import type { RoleId } from "@/data/roles";

interface LocalizedPillar {
  id: PillarId;
  number: string;
  href: string;
  moduleIds: string[];
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  primaryAudience: LocalizedText;
  capabilities: LocalizedList;
}

const LOCALIZED_PILLARS: LocalizedPillar[] = [
  {
    id: "identity-location",
    number: "01",
    href: "/platform#pillar-identity-location",
    moduleIds: ["mod-01", "mod-02"],
    title: {
      en: "Identity, Onboarding & Location Intelligence",
      hi: "पहचान, ऑनबोर्डिंग और लोकेशन इंटेलिजेंस",
      hinglish: "Identity, Onboarding & Location Intelligence",
    },
    shortTitle: {
      en: "Identity & Location",
      hi: "पहचान और लोकेशन",
      hinglish: "Identity & Location",
    },
    description: {
      en: "Multi-role account onboarding, OTP authentication, device registration, and hierarchical location matching across city, locality, and pincode.",
      hi: "मल्टी-रोल अकाउंट ऑनबोर्डिंग, OTP प्रमाणीकरण, डिवाइस पंजीकरण और शहर, मोहल्ले व पिनकोड के अनुसार सटीक लोकेशन मिलान।",
      hinglish: "Multi-role account onboarding, OTP authentication, device registration aur city, locality wa pincode ke hisaab se exact location matching.",
    },
    primaryAudience: {
      en: "All Ecosystem Roles",
      hi: "सभी भूमिकाएँ",
      hinglish: "Sabhi Roles",
    },
    capabilities: {
      en: [
        "Role-aware onboarding & JWT sessions",
        "Normalized location master & pin matching",
        "Saved customer addresses & coverage origins",
      ],
      hi: [
        "भूमिका-आधारित ऑनबोर्डिंग और JWT सत्र",
        "मानकीकृत लोकेशन मास्टर और पिन मिलान",
        "सेव ग्राहक पते और कवरेज केंद्र",
      ],
      hinglish: [
        "Role-aware onboarding & JWT sessions",
        "Normalized location master & pin matching",
        "Saved customer addresses & coverage origins",
      ],
    },
  },
  {
    id: "resident-superapp",
    number: "02",
    href: "/solutions/residents",
    moduleIds: ["mod-03", "mod-04", "mod-05", "mod-06"],
    title: {
      en: "Resident & Customer Super-App",
      hi: "निवासी और ग्राहक सुपर-ऐप",
      hinglish: "Resident & Customer Super-App",
    },
    shortTitle: {
      en: "Resident Super-App",
      hi: "निवासी सुपर-ऐप",
      hinglish: "Resident Super-App",
    },
    description: {
      en: "Unified daily interface combining local shopping, home service booking, neighbourhood social feed, communities, events, and real-time chat.",
      hi: "स्थानीय खरीदारी, होम सर्विस बुकिंग, मोहल्ला फ़ीड, कम्युनिटी, इवेंट्स और रीयल-टाइम चैट को जोड़ने वाला एकल इंटरफ़ेस।",
      hinglish: "Local shopping, home service booking, mohalla social feed, communities, events aur real-time chat ko milane wala ek daily interface.",
    },
    primaryAudience: {
      en: "Residents & Customers",
      hi: "निवासी और ग्राहक",
      hinglish: "Residents & Customers",
    },
    capabilities: {
      en: [
        "Unified home dashboard & geo-fenced feed",
        "Marketplace checkout & slot booking",
        "Communities, events RSVP & 1:1/group chat",
      ],
      hi: [
        "एकीकृत होम डैशबोर्ड और स्थानीय फ़ीड",
        "मार्केटप्लेस चेकआउट और स्लॉट बुकिंग",
        "कम्युनिटी, इवेंट RSVP और 1:1/ग्रुप चैट",
      ],
      hinglish: [
        "Unified home dashboard & geo-fenced feed",
        "Marketplace checkout & slot booking",
        "Communities, events RSVP & 1:1/group chat",
      ],
    },
  },
  {
    id: "society-management",
    number: "03",
    href: "/solutions/societies",
    moduleIds: ["mod-12", "mod-13", "mod-14"],
    title: {
      en: "Society & Apartment Management",
      hi: "सोसाइटी और अपार्टमेंट प्रबंधन",
      hinglish: "Society & Apartment Management",
    },
    shortTitle: {
      en: "Society & RWA",
      hi: "सोसाइटी और RWA",
      hinglish: "Society & RWA",
    },
    description: {
      en: "End-to-end digital RWA administration covering flat onboarding, notices, voting, SLA complaints, multi-gate security, guard shifts, and smart parking.",
      hi: "फ़्लैट ऑनबोर्डिंग, नोटिस, मतदान, SLA शिकायतें, मल्टी-गेट सुरक्षा, गार्ड शिफ़्ट और स्मार्ट पार्किंग सहित संपूर्ण डिजिटल RWA संचालन।",
      hinglish: "Flat onboarding, notices, voting, SLA complaints, multi-gate security, guard shifts aur smart parking ke saath complete digital RWA management.",
    },
    primaryAudience: {
      en: "RWAs, Committees & Guards",
      hi: "RWA, कमेटी और गार्ड्स",
      hinglish: "RWAs, Committees & Guards",
    },
    capabilities: {
      en: [
        "Resident approval, committees & helpdesk SLAs",
        "Multi-gate visitor, delivery & worker console",
        "Visual parking slot grid & vehicle registry",
      ],
      hi: [
        "निवासी अनुमोदन, कमेटी और हेल्पडेस्क SLA",
        "मल्टी-गेट विज़िटर, डिलीवरी और हेल्पर कंसोल",
        "विज़ुअल पार्किंग ग्रिड और वाहन रजिस्ट्री",
      ],
      hinglish: [
        "Resident approval, committees & helpdesk SLAs",
        "Multi-gate visitor, delivery & worker console",
        "Visual parking slot grid & vehicle registry",
      ],
    },
  },
  {
    id: "business-suite",
    number: "04",
    href: "/solutions/businesses",
    moduleIds: ["mod-07", "mod-08", "mod-09"],
    title: {
      en: "Business Owner Partner Suite",
      hi: "बिज़नेस पार्टनर सूट",
      hinglish: "Business Owner Partner Suite",
    },
    shortTitle: {
      en: "Business Suite",
      hi: "बिज़नेस सूट",
      hinglish: "Business Suite",
    },
    description: {
      en: "Complete local merchant stack featuring 6-step onboarding, two-layer KYC, 7-step product wizard, dynamic variants, offers, orders, and lead analytics.",
      hi: "6-चरणीय ऑनबोर्डिंग, दो-स्तरीय KYC, 7-चरणीय प्रोडक्ट विज़ार्ड, वेरिएंट्स, ऑफ़र, ऑर्डर और लीड एनालिटिक्स वाला व्यापारी प्लेटफ़ॉर्म।",
      hinglish: "6-step onboarding, two-layer KYC, 7-step product wizard, dynamic variants, offers, orders aur lead analytics wala complete merchant suite.",
    },
    primaryAudience: {
      en: "Local Shops & Merchants",
      hi: "स्थानीय दुकानदार",
      hinglish: "Local Shops & Merchants",
    },
    capabilities: {
      en: [
        "Two-layer KYC, GST & bank/UPI setup",
        "Dynamic variant matrix, GST & bulk pricing",
        "Orders, customer leads & storefront analytics",
      ],
      hi: [
        "दो-स्तरीय KYC, GST और बैंक/UPI सेटअप",
        "डायनामिक वेरिएंट मैट्रिक्स, GST और बल्क मूल्य",
        "ऑर्डर, ग्राहक लीड्स और स्टोर एनालिटिक्स",
      ],
      hinglish: [
        "Two-layer KYC, GST & bank/UPI setup",
        "Dynamic variant matrix, GST & bulk pricing",
        "Orders, customer leads & storefront analytics",
      ],
    },
  },
  {
    id: "provider-suite",
    number: "05",
    href: "/solutions/service-partners",
    moduleIds: ["mod-10", "mod-11"],
    title: {
      en: "Service Provider Partner Suite",
      hi: "सर्विस प्रोवाइडर पार्टनर सूट",
      hinglish: "Service Provider Partner Suite",
    },
    shortTitle: {
      en: "Service Partner Suite",
      hi: "सर्विस पार्टनर सूट",
      hinglish: "Service Partner Suite",
    },
    description: {
      en: "Individual and agency service workspace with 5-step onboarding, packages, add-ons, lunch-break scheduling, booking capacity, and society entry approvals.",
      hi: "5-चरणीय ऑनबोर्डिंग, पैकेज, ऐड-ऑन, लंच-ब्रेक शेड्यूल, दैनिक क्षमता और सोसाइटी अनुमति वाला व्यक्तिगत व एजेंसी कार्यक्षेत्र।",
      hinglish: "5-step onboarding, packages, add-ons, lunch-break scheduling, booking capacity aur society access approval wala individual & agency workspace.",
    },
    primaryAudience: {
      en: "Technicians & Agencies",
      hi: "तकनीशियन और एजेंसियाँ",
      hinglish: "Technicians & Agencies",
    },
    capabilities: {
      en: [
        "Packages, add-ons & work portfolio media",
        "Working hours, breaks & daily booking caps",
        "Doorstep PIN verification & payout summaries",
      ],
      hi: [
        "पैकेज, ऐड-ऑन और कार्य पोर्टफ़ोलियो मीडिया",
        "काम के घंटे, ब्रेक और दैनिक बुकिंग सीमा",
        "डोरस्टेप PIN सत्यापन और पेआउट सारांश",
      ],
      hinglish: [
        "Packages, add-ons & work portfolio media",
        "Working hours, breaks & daily booking caps",
        "Doorstep PIN verification & payout summaries",
      ],
    },
  },
  {
    id: "super-admin",
    number: "06",
    href: "/platform#pillar-super-admin",
    moduleIds: ["mod-15"],
    title: {
      en: "Super Admin & Platform Governance",
      hi: "सुपर एडमिन और प्लेटफ़ॉर्म गवर्नेंस",
      hinglish: "Super Admin & Platform Governance",
    },
    shortTitle: {
      en: "Admin & Governance",
      hi: "एडमिन और गवर्नेंस",
      hinglish: "Admin & Governance",
    },
    description: {
      en: "Centralized Next.js governance portal enforcing RBAC/PBAC permissions, KYC approvals, moderation queues, payment workflows, and audit trails.",
      hi: "RBAC/PBAC अनुमतियाँ, KYC अनुमोदन, मॉडरेशन कतार, भुगतान प्रवाह और ऑडिट लॉग सँभालने वाला केंद्रीकृत Next.js पोर्टल।",
      hinglish: "RBAC/PBAC permissions, KYC approvals, moderation queues, payment workflows aur audit trails control karne wala centralized Next.js portal.",
    },
    primaryAudience: {
      en: "Platform Operations & Moderators",
      hi: "प्लेटफ़ॉर्म एडमिन और मॉडरेटर",
      hinglish: "Platform Ops & Moderators",
    },
    capabilities: {
      en: [
        "Role & permission-based access control",
        "Two-layer KYC & listing moderation",
        "Notifications, Razorpay/COD & audit logs",
      ],
      hi: [
        "भूमिका और अनुमति-आधारित एक्सेस नियंत्रण",
        "दो-स्तरीय KYC और लिस्टिंग मॉडरेशन",
        "सूचनाएँ, Razorpay/COD और ऑडिट लॉग",
      ],
      hinglish: [
        "Role & permission-based access control",
        "Two-layer KYC & listing moderation",
        "Notifications, Razorpay/COD & audit logs",
      ],
    },
  },
];

interface LocalizedModule {
  id: string;
  number: string;
  pillarId: PillarId;
  roles: RoleId[];
  name: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  howItWorks: LocalizedText;
  benefit: LocalizedText;
  subsystems: LocalizedList;
}

const LOCALIZED_MODULES: LocalizedModule[] = [
  {
    id: "mod-01",
    number: "01",
    pillarId: "identity-location",
    roles: ["residents", "businesses", "service-partners", "societies"],
    name: {
      en: "Identity, Authentication & Multi-Role Profiles",
      hi: "पहचान, प्रमाणीकरण और मल्टी-रोल प्रोफ़ाइल",
      hinglish: "Identity, Authentication & Multi-Role Profiles",
    },
    problem: {
      en: "Separate logins and inconsistent user profiles make multi-role participation across neighbourhoods difficult.",
      hi: "अलग-अलग लॉगिन और बिखरी प्रोफ़ाइलों के कारण मोहल्ले की कई भूमिकाओं में जुड़ना कठिन होता है।",
      hinglish: "Alag-alag logins aur inconsistent profiles ki wajah se mohalle ke multiple roles mein kaam karna mushkil hota hai.",
    },
    solution: {
      en: "Unified registration, OTP/token authentication, user profiles, and multi-device FCM token registration.",
      hi: "एकीकृत पंजीकरण, OTP/टोकन प्रमाणीकरण, यूज़र प्रोफ़ाइल और मल्टी-डिवाइस FCM टोकन प्रबंधन।",
      hinglish: "Unified registration, OTP/token authentication, user profiles aur multi-device FCM token setup.",
    },
    howItWorks: {
      en: "Users authenticate once, select or manage role profiles, and receive role-appropriate access scopes.",
      hi: "उपयोगकर्ता एक बार सत्यापन करते हैं, अपनी भूमिका चुनते हैं और उसी के अनुसार सुरक्षित एक्सेस पाते हैं।",
      hinglish: "Users ek baar verify hote hain, role profiles select ya manage karte hain aur role ke hisaab se access scopes milte hain.",
    },
    benefit: {
      en: "Consistent identity across consumer, partner, and society workflows with clean security boundaries.",
      hi: "उपभोक्ता, पार्टनर और सोसाइटी प्रक्रियाओं में सुरक्षित सीमाओं के साथ एकसमान पहचान।",
      hinglish: "Consumer, partner aur society workflows mein clean security boundaries ke saath ek bharosemand identity.",
    },
    subsystems: {
      en: ["Auth & OTP", "User Profiles", "Device Registry"],
      hi: ["प्रमाणीकरण व OTP", "यूज़र प्रोफ़ाइल", "डिवाइस रजिस्ट्री"],
      hinglish: ["Auth & OTP", "User Profiles", "Device Registry"],
    },
  },
  {
    id: "mod-02",
    number: "02",
    pillarId: "identity-location",
    roles: ["residents", "businesses", "service-partners", "societies"],
    name: {
      en: "Location Master & Pin-Based Coverage",
      hi: "लोकेशन मास्टर और पिन-आधारित कवरेज",
      hinglish: "Location Master & Pin-Based Coverage",
    },
    problem: {
      en: "Free-text locality names cause missed deliveries and irrelevant out-of-area search results.",
      hi: "बिना मानकीकरण वाले पतों से गलत डिलीवरी और क्षेत्र से बाहर के खोज परिणाम दिखते हैं।",
      hinglish: "Free-text locality names se missed deliveries aur area ke bahar ke irrelevant search results aate hain.",
    },
    solution: {
      en: "Normalized Country-State-City-Locality-Pincode hierarchy with saved resident addresses and map-pin radius matching.",
      hi: "देश-राज्य-शहर-मोहल्ला-पिनकोड पदानुक्रम के साथ सेव पते और मैप-पिन रेडियस मिलान।",
      hinglish: "Normalized Country-State-City-Locality-Pincode hierarchy ke saath saved addresses aur map-pin radius matching.",
    },
    howItWorks: {
      en: "Businesses and providers define exact coverage pins and radii; residents browse strictly matched local offerings.",
      hi: "दुकानें और प्रोवाइडर अपना कवरेज पिन व दायरा तय करते हैं; निवासियों को केवल सही स्थानीय विकल्प दिखते हैं।",
      hinglish: "Shops aur providers apna coverage pin aur radius set karte hain; residents ko sirf matched local options dikhte hain.",
    },
    benefit: {
      en: "Accurate hyperlocal discovery and reliable doorstep fulfillment without manual address confusion.",
      hi: "बिना पते की उलझन के सटीक स्थानीय खोज और विश्वसनीय डोरस्टेप सेवा।",
      hinglish: "Bina address confusion ke accurate hyperlocal discovery aur reliable doorstep delivery.",
    },
    subsystems: {
      en: ["Location Hierarchy", "Saved Addresses", "Coverage Radius"],
      hi: ["लोकेशन पदानुक्रम", "सेव पते", "कवरेज दायरा"],
      hinglish: ["Location Hierarchy", "Saved Addresses", "Coverage Radius"],
    },
  },
  {
    id: "mod-03",
    number: "03",
    pillarId: "resident-superapp",
    roles: ["residents"],
    name: {
      en: "Neighbourhood Social Feed & Discovery",
      hi: "मोहल्ला सोशल फ़ीड और खोज",
      hinglish: "Neighbourhood Social Feed & Discovery",
    },
    problem: {
      en: "Important local recommendations and civic updates are fragmented across noisy social channels.",
      hi: "मोहल्ले की ज़रूरी सिफारिशें और नागरिक सूचनाएँ शोरगुल वाले सोशल चैनलों में खो जाती हैं।",
      hinglish: "Zaroori local recommendations aur civic updates noisy social channels mein kho jaate hain.",
    },
    solution: {
      en: "Geo-fenced home feed with posts, media, likes, comments, shares, saved posts, neighbour follows, and reporting.",
      hi: "पोस्ट, मीडिया, लाइक, कमेंट, शेयर, सेव, फॉलो और रिपोर्टिंग वाला जियो-फ़ेंस्ड होम फ़ीड।",
      hinglish: "Posts, media, likes, comments, shares, saved posts, neighbour follows aur reporting wala geo-fenced home feed.",
    },
    howItWorks: {
      en: "Posts and nearby discoveries filter by active neighbourhood location so feeds stay locally relevant.",
      hi: "पोस्ट और नज़दीकी अपडेट सक्रिय मोहल्ले के हिसाब से फ़िल्टर होते हैं ताकि फ़ीड हमेशा प्रासंगिक रहे।",
      hinglish: "Posts aur nearby updates active mohalla location se filter hote hain taaki feed hamesha local rahe.",
    },
    benefit: {
      en: "Cleaner community engagement anchored to real nearby residents and verified local voices.",
      hi: "असली पड़ोसियों और स्थानीय समुदायों से जुड़ा साफ़-सुथरा संवाद।",
      hinglish: "Real padosiyon aur verified local voices ke saath clean neighbourhood engagement.",
    },
    subsystems: {
      en: ["Home & Feed", "Posts & Interactions", "Follow & Reports"],
      hi: ["होम व फ़ीड", "पोस्ट व संवाद", "फ़ॉलो व रिपोर्ट"],
      hinglish: ["Home & Feed", "Posts & Interactions", "Follow & Reports"],
    },
  },
  {
    id: "mod-04",
    number: "04",
    pillarId: "resident-superapp",
    roles: ["residents", "societies"],
    name: {
      en: "Communities & Interest Groups",
      hi: "कम्युनिटी और रुचि समूह",
      hinglish: "Communities & Interest Groups",
    },
    problem: {
      en: "Neighbourhood clubs and residential circles lack structured member moderation and shared resource spaces.",
      hi: "स्थानीय क्लबों और आवासीय समूहों में सदस्य नियंत्रण और साझा फ़ाइल व्यवस्था की कमी होती है।",
      hinglish: "Local clubs aur residential groups mein member moderation aur shared space ki kami hoti hai.",
    },
    solution: {
      en: "Categorized public and private communities with join-request approvals, announcements, polls, and shared files.",
      hi: "जॉइन अनुरोध स्वीकृति, घोषणाओं, मतदान और साझा दस्तावेज़ों के साथ सार्वजनिक और निजी कम्युनिटी।",
      hinglish: "Join-request approval, announcements, polls aur shared files ke saath public aur private communities.",
    },
    howItWorks: {
      en: "Members discover nearby groups, request access, participate in polls, and sync automatically with group chats.",
      hi: "सदस्य नज़दीकी समूह खोजते हैं, प्रवेश पाते हैं, मतदान करते हैं और ग्रुप चैट से स्वतः जुड़ते हैं।",
      hinglish: "Members nearby groups discover karte hain, access request bhejte hain, polls mein vote karte hain aur group chat se sync rehte hain.",
    },
    benefit: {
      en: "Structured group communication with role-based moderation and zero orphan-admin gaps.",
      hi: "भूमिका-आधारित नियंत्रण और सुरक्षित एडमिन व्यवस्था के साथ व्यवस्थित समूह संवाद।",
      hinglish: "Role-based moderation aur zero orphan-admin gaps ke saath organized group communication.",
    },
    subsystems: {
      en: ["Community Directory", "Join Approvals", "Polls & Announcements"],
      hi: ["कम्युनिटी डायरेक्टरी", "जॉइन अनुमोदन", "पोल व सूचनाएँ"],
      hinglish: ["Community Directory", "Join Approvals", "Polls & Announcements"],
    },
  },
  {
    id: "mod-05",
    number: "05",
    pillarId: "resident-superapp",
    roles: ["residents", "societies"],
    name: {
      en: "Local Events & RSVP Coordination",
      hi: "स्थानीय इवेंट्स और RSVP प्रबंधन",
      hinglish: "Local Events & RSVP Coordination",
    },
    problem: {
      en: "Local workshops, cultural gatherings, and society events struggle with attendance tracking and reminders.",
      hi: "स्थानीय कार्यशालाओं और सोसाइटी कार्यक्रमों में उपस्थिति और रिमाइंडर संभालना कठिन होता है।",
      hinglish: "Local workshops aur society events mein attendance track karna aur reminders bhejna mushkil hota hai.",
    },
    solution: {
      en: "Categorized neighbourhood events with invitations, participant tracking, RSVP statuses, and event discussions.",
      hi: "निमंत्रण, प्रतिभागी सूची, RSVP स्थिति और चर्चा के साथ वर्गीकृत स्थानीय कार्यक्रम।",
      hinglish: "Invitations, participant list, RSVP status aur event chat ke saath categorized neighbourhood events.",
    },
    howItWorks: {
      en: "Organizers publish event details with location pins; nearby residents RSVP and receive scheduled alerts.",
      hi: "आयोजक लोकेशन पिन के साथ इवेंट डालते हैं; निवासी RSVP करते हैं और समय पर अलर्ट पाते हैं।",
      hinglish: "Organizers location pin ke saath event publish karte hain; nearby residents RSVP karte hain aur timely alerts paate hain.",
    },
    benefit: {
      en: "Higher neighbourhood participation with clear organizer visibility over RSVPs.",
      hi: "स्पष्ट RSVP आंकड़ों के साथ मोहल्ले की गतिविधियों में अधिक भागीदारी।",
      hinglish: "Clear RSVP visibility ke saath local events mein behtar neighbourhood participation.",
    },
    subsystems: {
      en: ["Event Catalog", "Invitations", "RSVP Management"],
      hi: ["इवेंट सूची", "निमंत्रण", "RSVP प्रबंधन"],
      hinglish: ["Event Catalog", "Invitations", "RSVP Management"],
    },
  },
  {
    id: "mod-06",
    number: "06",
    pillarId: "resident-superapp",
    roles: ["residents", "businesses", "service-partners"],
    name: {
      en: "Real-Time Messaging & Presence",
      hi: "रीयल-टाइम मैसेजिंग और उपस्थिति",
      hinglish: "Real-Time Messaging & Presence",
    },
    problem: {
      en: "Sharing personal phone numbers just to ask a shopkeeper or neighbour a quick question compromises privacy.",
      hi: "दुकानदार या पड़ोसी से छोटा सवाल पूछने के लिए व्यक्तिगत फ़ोन नंबर देना गोपनीयता प्रभावित करता है।",
      hinglish: "Dukandaar ya padosi se chhota sawaal poochhne ke liye personal phone number dena privacy compromise karta hai.",
    },
    solution: {
      en: "Socket.IO powered 1:1 and group messaging with presence indicators, read receipts, pins, reactions, and media sharing.",
      hi: "Socket.IO आधारित 1:1 और ग्रुप चैट जिसमें ऑनलाइन स्थिति, रीड रसीद, पिन और मीडिया साझा शामिल हैं।",
      hinglish: "Socket.IO powered 1:1 aur group chat jismein online presence, read receipts, pins, reactions aur media sharing milti hai.",
    },
    howItWorks: {
      en: "Residents, merchants, and community members chat directly inside scoped rooms without exposing raw contact numbers.",
      hi: "उपयोगकर्ता बिना फ़ोन नंबर उजागर किए ऐप के सुरक्षित चैट रूम में सीधे बात करते हैं।",
      hinglish: "Residents, merchants aur members bina raw phone number dikhaye app ke scoped chat rooms mein baat karte hain.",
    },
    benefit: {
      en: "Instant communication across enquiries, bookings, and community circles with read receipts and moderation.",
      hi: "पूछताछ, बुकिंग और समूह संवाद में रीड रसीद के साथ त्वरित व सुरक्षित बातचीत।",
      hinglish: "Enquiries, bookings aur community circles mein read receipts ke saath fast aur private communication.",
    },
    subsystems: {
      en: ["1:1 & Group Chat", "Socket.IO Presence", "Receipts & Pins"],
      hi: ["1:1 व ग्रुप चैट", "Socket.IO उपस्थिति", "रसीद व पिन"],
      hinglish: ["1:1 & Group Chat", "Socket.IO Presence", "Receipts & Pins"],
    },
  },
  {
    id: "mod-07",
    number: "07",
    pillarId: "business-suite",
    roles: ["businesses"],
    name: {
      en: "Business Onboarding & Two-Layer KYC",
      hi: "बिज़नेस ऑनबोर्डिंग और दो-स्तरीय KYC",
      hinglish: "Business Onboarding & Two-Layer KYC",
    },
    problem: {
      en: "Unverified merchant listings erode buyer trust and lack tax, bank, or delivery-area clarity.",
      hi: "असत्यापित दुकान लिस्टिंग से ग्राहकों का भरोसा घटता है और कर व डिलीवरी क्षेत्र अस्पष्ट रहते हैं।",
      hinglish: "Unverified dukaan listings se buyer trust kam hota hai aur tax, bank ya delivery-area clarity nahi hoti.",
    },
    solution: {
      en: "Structured 6-step business onboarding capturing identity, GST/tax details, map-pin coverage, bank/UPI, and 2-layer KYC.",
      hi: "पहचान, GST/कर विवरण, मैप-पिन कवरेज, बैंक/UPI और 2-स्तरीय KYC वाला 6-चरणीय बिज़नेस सेटअप।",
      hinglish: "Identity, GST/tax details, map-pin coverage, bank/UPI aur 2-layer KYC capture karne wala 6-step business onboarding.",
    },
    howItWorks: {
      en: "Merchants submit documents step by step; compliance checks validate identity and storefront eligibility.",
      hi: "दुकानदार चरणबद्ध दस्तावेज़ अपलोड करते हैं; अनुपालन टीम दोनों स्तरों पर सत्यापन करती है।",
      hinglish: "Merchants step by step documents upload karte hain; compliance checks dono layers verify karke storefront live karte hain.",
    },
    benefit: {
      en: "Trusted local storefronts ready to accept verified digital and COD orders.",
      hi: "ऑनलाइन और COD ऑर्डर लेने के लिए तैयार विश्वसनीय स्थानीय स्टोरफ्रंट।",
      hinglish: "Verified digital aur COD orders lene ke liye ready trusted local storefronts.",
    },
    subsystems: {
      en: ["6-Step Onboarding", "2-Layer Business KYC", "Tax & Bank/UPI"],
      hi: ["6-चरणीय ऑनबोर्डिंग", "2-स्तरीय KYC", "कर व बैंक/UPI"],
      hinglish: ["6-Step Onboarding", "2-Layer Business KYC", "Tax & Bank/UPI"],
    },
  },
  {
    id: "mod-08",
    number: "08",
    pillarId: "business-suite",
    roles: ["businesses", "residents"],
    name: {
      en: "Product Catalog, Variants, Offers & Orders",
      hi: "प्रोडक्ट कैटलॉग, वेरिएंट, ऑफ़र और ऑर्डर",
      hinglish: "Product Catalog, Variants, Offers & Orders",
    },
    problem: {
      en: "Local retailers struggle to show size/pack variants, bulk pricing, GST, and pickup/delivery choices online.",
      hi: "स्थानीय दुकानदारों को ऑनलाइन पैक वेरिएंट, बल्क दरें, GST और पिकअप विकल्प दिखाने में कठिनाई होती है।",
      hinglish: "Local shops ko online pack variants, bulk rates, GST aur pickup/delivery choices dikhane mein dikkat hoti hai.",
    },
    solution: {
      en: "7-step product creation wizard, category specifications, dynamic variant matrix, inventory, offers, and order handling.",
      hi: "7-चरणीय प्रोडक्ट विज़ार्ड, श्रेणी विशेषताएँ, वेरिएंट मैट्रिक्स, स्टॉक, ऑफ़र और ऑर्डर पाइपलाइन।",
      hinglish: "7-step product wizard, category specs, dynamic variant matrix, stock, offers aur order management.",
    },
    howItWorks: {
      en: "Shops publish structured SKUs with media and offers; residents add variants to cart and choose delivery or store pickup.",
      hi: "दुकानें फ़ोटो और ऑफ़र के साथ SKU जोड़ती हैं; निवासी वेरिएंट चुनकर डिलीवरी या पिकअप ऑर्डर करते हैं।",
      hinglish: "Shops media aur offers ke saath SKUs publish karti hain; residents variant select karke delivery ya pickup order karte hain.",
    },
    benefit: {
      en: "Full storefront commerce capability tailored to neighbourhood retail and wholesale dynamics.",
      hi: "स्थानीय खुदरा और थोक आवश्यकताओं के अनुरूप संपूर्ण डिजिटल कॉमर्स।",
      hinglish: "Mohalle ki retail aur bulk shopping ke hisaab se complete storefront commerce.",
    },
    subsystems: {
      en: ["7-Step Product Wizard", "Variant & GST Matrix", "Pickup & Delivery Orders"],
      hi: ["7-चरणीय विज़ार्ड", "वेरिएंट व GST मैट्रिक्स", "पिकअप व डिलीवरी ऑर्डर"],
      hinglish: ["7-Step Product Wizard", "Variant & GST Matrix", "Pickup & Delivery Orders"],
    },
  },
  {
    id: "mod-09",
    number: "09",
    pillarId: "business-suite",
    roles: ["businesses"],
    name: {
      en: "Business Enquiries, Leads & Analytics",
      hi: "बिज़नेस पूछताछ, लीड्स और एनालिटिक्स",
      hinglish: "Business Enquiries, Leads & Analytics",
    },
    problem: {
      en: "Shopkeepers rarely have visibility into customer inquiries, repeat buyers, or campaign response.",
      hi: "दुकानदारों के पास ग्राहक पूछताछ, नियमित खरीदारों और ऑफ़र प्रतिक्रिया का स्पष्ट डेटा नहीं होता।",
      hinglish: "Dukandaaron ko customer enquiries, repeat buyers aur offer response ki clear visibility nahi milti.",
    },
    solution: {
      en: "Unified lead inbox, repeat customer tracking, hyperlocal offers/banners, and daily storefront analytics.",
      hi: "एकीकृत लीड इनबॉक्स, रिपीट ग्राहक ट्रैकिंग, स्थानीय ऑफ़र बैनर और दैनिक स्टोर एनालिटिक्स।",
      hinglish: "Unified lead inbox, repeat customer tracking, hyperlocal offers/banners aur daily storefront analytics.",
    },
    howItWorks: {
      en: "Customer inquiries and order histories flow into business analytics alongside offer engagement summaries.",
      hi: "ग्राहकों की पूछताछ और ऑर्डर इतिहास स्वचालित रूप से बिज़नेस डैशबोर्ड एनालिटिक्स में जुड़ते हैं।",
      hinglish: "Customer enquiries aur order histories offer engagement summaries ke saath seedhe business analytics mein aati hain.",
    },
    benefit: {
      en: "Actionable insights that help local businesses retain neighbourhood customers.",
      hi: "स्पष्ट डेटा जो स्थानीय दुकानों को मोहल्ले के ग्राहकों को जोड़े रखने में मदद करता है।",
      hinglish: "Actionable insights jo local shops ko mohalle ke repeat customers retain karne mein madad karti hain.",
    },
    subsystems: {
      en: ["Customer Leads", "Repeat Buyer Insights", "Storefront Analytics"],
      hi: ["ग्राहक लीड्स", "नियमित ग्राहक", "स्टोर एनालिटिक्स"],
      hinglish: ["Customer Leads", "Repeat Buyer Insights", "Storefront Analytics"],
    },
  },
  {
    id: "mod-10",
    number: "10",
    pillarId: "provider-suite",
    roles: ["service-partners", "societies"],
    name: {
      en: "Service Partner Onboarding, Shifts & Society Access",
      hi: "सर्विस पार्टनर ऑनबोर्डिंग, शिफ़्ट और सोसाइटी अनुमति",
      hinglish: "Service Partner Onboarding, Shifts & Society Access",
    },
    problem: {
      en: "Technicians and agencies lack digital scheduling controls and formal verification for gated communities.",
      hi: "तकनीशियनों और एजेंसियों के पास डिजिटल शेड्यूलिंग और सोसाइटी प्रवेश सत्यापन का अभाव रहता है।",
      hinglish: "Technicians aur agencies ke paas digital slot controls aur gated societies ke liye formal verification nahi hota.",
    },
    solution: {
      en: "5-step individual/agency onboarding, 2-layer KYC, service radius, working hours, lunch breaks, capacity, and society approvals.",
      hi: "5-चरणीय ऑनबोर्डिंग, 2-स्तरीय KYC, सेवा दायरा, काम के घंटे, लंच ब्रेक, क्षमता और सोसाइटी अनुमोदन।",
      hinglish: "5-step individual/agency onboarding, 2-layer KYC, service radius, working hours, lunch breaks, capacity aur society approvals.",
    },
    howItWorks: {
      en: "Providers configure shifts and capacity caps; RWAs can approve verified providers for society service entry.",
      hi: "प्रोवाइडर अपनी शिफ़्ट व सीमा सेट करते हैं; RWA सत्यापित प्रोवाइडर्स को सोसाइटी सेवा अनुमति दे सकते हैं।",
      hinglish: "Providers apni shifts aur daily limits set karte hain; RWAs verified partners ko society service access approve kar sakti hain.",
    },
    benefit: {
      en: "Predictable slot availability and gated-community trust without manual gate delays.",
      hi: "निश्चित स्लॉट उपलब्धता और बिना गेट रुकावट के सोसाइटी प्रवेश।",
      hinglish: "Reliable slot availability aur gate par bina delay ke society trust.",
    },
    subsystems: {
      en: ["5-Step Provider Flow", "Slot & Break Engine", "Society Service Access"],
      hi: ["5-चरणीय सेटअप", "स्लॉट व ब्रेक इंजन", "सोसाइटी प्रवेश"],
      hinglish: ["5-Step Provider Flow", "Slot & Break Engine", "Society Service Access"],
    },
  },
  {
    id: "mod-11",
    number: "11",
    pillarId: "provider-suite",
    roles: ["service-partners", "residents"],
    name: {
      en: "Service Listings, Packages, Bookings & Doorstep PIN",
      hi: "सर्विस लिस्टिंग, पैकेज, बुकिंग और डोरस्टेप PIN",
      hinglish: "Service Listings, Packages, Bookings & Doorstep PIN",
    },
    problem: {
      en: "Unclear service pricing and unverified technician arrivals create friction and safety concerns.",
      hi: "अस्पष्ट सेवा शुल्क और बिना सत्यापन के आगमन से असुविधा और सुरक्षा चिंता होती है।",
      hinglish: "Unclear rates aur unverified technician arrivals se friction aur safety concerns badhte hain.",
    },
    solution: {
      en: "Service listings with packages, add-ons, portfolios, 8-stage booking tracking, doorstep 4-digit PIN, and verified reviews.",
      hi: "पैकेज, ऐड-ऑन, पोर्टफ़ोलियो, 8-चरणीय ट्रैकिंग, 4-अंकों का डोरस्टेप PIN और सत्यापित समीक्षाएँ।",
      hinglish: "Packages, add-ons, portfolio, 8-stage booking tracking, 4-digit doorstep PIN aur verified reviews.",
    },
    howItWorks: {
      en: "Residents pick packages and slots, track status updates, verify arrival via 4-digit PIN, and leave post-service reviews.",
      hi: "निवासी पैकेज और स्लॉट चुनते हैं, स्थिति ट्रैक करते हैं, 4-अंकों के PIN से आगमन सत्यापित कर रिव्यू देते हैं।",
      hinglish: "Residents packages aur slot select karte hain, live status track karte hain, 4-digit PIN verify karke review dete hain.",
    },
    benefit: {
      en: "Transparent pricing, protected arrival handshakes, and structured earnings tracking for partners.",
      hi: "पारदर्शी दरें, सुरक्षित डोरस्टेप सत्यापन और पार्टनर्स के लिए स्पष्ट कमाई रिकॉर्ड।",
      hinglish: "Transparent pricing, safe doorstep PIN handshake aur partners ke liye clean earnings tracking.",
    },
    subsystems: {
      en: ["Packages & Add-ons", "Booking Lifecycle", "Doorstep Safety PIN"],
      hi: ["पैकेज व ऐड-ऑन", "बुकिंग चक्र", "डोरस्टेप सेफ़्टी PIN"],
      hinglish: ["Packages & Add-ons", "Booking Lifecycle", "Doorstep Safety PIN"],
    },
  },
  {
    id: "mod-12",
    number: "12",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    name: {
      en: "Society Administration, Polls, Helpdesk & Vault",
      hi: "सोसाइटी प्रशासन, मतदान, हेल्पडेस्क और वॉल्ट",
      hinglish: "Society Administration, Polls, Helpdesk & Vault",
    },
    problem: {
      en: "RWA committees juggle spreadsheets, notice boards, and messaging groups for flats, complaints, and documents.",
      hi: "RWA कमेटियों को फ़्लैट रिकॉर्ड, शिकायतों और दस्तावेज़ों के लिए कई शीट्स और चैट ग्रुप्स संभालने पड़ते हैं।",
      hinglish: "RWA committees ko flats, complaints aur documents ke liye spreadsheets, notice boards aur chat groups sambhalne padte hain.",
    },
    solution: {
      en: "Society onboarding, flat/resident approvals, committees, notices, voting polls, SLA complaints, document vault, and emergency directory.",
      hi: "सोसाइटी ऑनबोर्डिंग, फ़्लैट अनुमोदन, कमेटी भूमिकाएँ, नोटिस, मतदान, SLA हेल्पडेस्क, डॉक्यूमेंट वॉल्ट और आपातकालीन निर्देशिका।",
      hinglish: "Society onboarding, flat/resident approvals, committees, notices, voting polls, SLA complaints, document vault aur emergency directory.",
    },
    howItWorks: {
      en: "Admins onboard flats and committee roles, publish notices/polls, assign helpdesk staff with SLAs, and organize society documents.",
      hi: "एडमिन फ़्लैट व कमेटी भूमिकाएँ सेट करते हैं, नोटिस/पोल डालते हैं और SLA के साथ स्टाफ़ को शिकायतें सौंपते हैं।",
      hinglish: "Admins flats aur committee roles setup karte hain, notices/polls dalte hain, staff ko SLA ke saath complaints assign karte hain.",
    },
    benefit: {
      en: "Transparent, auditable society governance accessible to every verified resident.",
      hi: "हर सत्यापित निवासी के लिए सुलभ, पारदर्शी और ऑडिट-योग्य सोसाइटी प्रशासन।",
      hinglish: "Har verified resident ke liye transparent aur auditable society governance.",
    },
    subsystems: {
      en: ["Flats & Committees", "Notices, Polls & Vault", "Helpdesk & SLA"],
      hi: ["फ़्लैट व कमेटी", "नोटिस, पोल व वॉल्ट", "हेल्पडेस्क व SLA"],
      hinglish: ["Flats & Committees", "Notices, Polls & Vault", "Helpdesk & SLA"],
    },
  },
  {
    id: "mod-13",
    number: "13",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    name: {
      en: "Gate Security, Visitors, Guards & Domestic Staff",
      hi: "गेट सुरक्षा, विज़िटर, गार्ड और घरेलू सहायक",
      hinglish: "Gate Security, Visitors, Guards & Domestic Staff",
    },
    problem: {
      en: "Manual paper gatebooks slow down visitor entry and provide weak shift-handover visibility.",
      hi: "कागज़ी गेट रजिस्टर प्रवेश की गति धीमी करते हैं और शिफ़्ट बदलने पर रिकॉर्ड अधूरा छोड़ते हैं।",
      hinglish: "Manual paper gatebooks visitor entry ko slow karte hain aur shift handover visibility kamzor rakhte hain.",
    },
    solution: {
      en: "Multi-gate security console with visitor check-in/out, delivery/vendor logs, domestic worker passes, and guard rosters/shifts.",
      hi: "विज़िटर चेक-इन/आउट, डिलीवरी लॉग, घरेलू सहायक पास और गार्ड शिफ़्ट रोस्टर वाला मल्टी-गेट कंसोल।",
      hinglish: "Visitor check-in/out, delivery/vendor logs, domestic worker passes aur guard rosters/shifts wala multi-gate security console.",
    },
    howItWorks: {
      en: "Security guards log arrivals across designated gates, ping residents for approval, and manage shift handovers digitally.",
      hi: "गार्ड निर्धारित गेट पर आगमन दर्ज करते हैं, निवासियों से स्वीकृति लेते हैं और डिजिटल रूप से शिफ़्ट सौंपते हैं।",
      hinglish: "Guards designated gates par arrival log karte hain, residents ko approval ping bhejte hain aur digitally shift handover karte hain.",
    },
    benefit: {
      en: "Faster, traceable gate operations across residents, deliveries, daily helpers, and security personnel.",
      hi: "निवासियों, डिलीवरी, सहायकों और सुरक्षा कर्मियों के लिए तेज़ व सुरक्षित गेट संचालन।",
      hinglish: "Residents, deliveries, helpers aur guards ke liye fast aur traceable gate operations.",
    },
    subsystems: {
      en: ["Multi-Gate Console", "Visitor & Delivery Log", "Guards, Shifts & Helpers"],
      hi: ["मल्टी-गेट कंसोल", "विज़िटर व डिलीवरी लॉग", "गार्ड, शिफ़्ट व सहायक"],
      hinglish: ["Multi-Gate Console", "Visitor & Delivery Log", "Guards, Shifts & Helpers"],
    },
  },
  {
    id: "mod-14",
    number: "14",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    name: {
      en: "Smart Parking, Vehicle Registry & Violations",
      hi: "स्मार्ट पार्किंग, वाहन रजिस्ट्री और उल्लंघन लॉग",
      hinglish: "Smart Parking, Vehicle Registry & Violations",
    },
    problem: {
      en: "Unregistered vehicles and manual guest-parking tracking trigger recurring resident disputes.",
      hi: "अनिबंधित वाहन और मैनुअल गेस्ट पार्किंग प्रबंधन सोसाइटी में विवाद बढ़ाते हैं।",
      hinglish: "Unregistered vehicles aur manual guest-parking tracking rozana resident disputes create karte hain.",
    },
    solution: {
      en: "Parking areas, interactive slot grid, resident vehicle registry, guest parking reservations, and violation audit history.",
      hi: "पार्किंग क्षेत्र, इंटरैक्टिव स्लॉट ग्रिड, वाहन रजिस्ट्री, गेस्ट पार्किंग बुकिंग और उल्लंघन ऑडिट इतिहास।",
      hinglish: "Parking areas, interactive slot grid, resident vehicle registry, guest parking reservations aur violation audit history.",
    },
    howItWorks: {
      en: "Admins map slots by area, link resident vehicles, reserve guest bays, and record violations with timestamps.",
      hi: "एडमिन क्षेत्र के हिसाब से स्लॉट जोड़ते हैं, वाहन लिंक करते हैं, गेस्ट बे बुक करते हैं और समय-स्टैम्प के साथ उल्लंघन दर्ज करते हैं।",
      hinglish: "Admins area-wise slots map karte hain, vehicles link karte hain, guest bays reserve karte hain aur timestamps ke saath violations log karte hain.",
    },
    benefit: {
      en: "Clear slot utilization and conflict-free parking accountability across the complex.",
      hi: "पूरे परिसर में स्पष्ट स्लॉट उपयोग और विवाद-मुक्त पार्किंग व्यवस्था।",
      hinglish: "Poore complex mein clear slot utilization aur bina jhagde ke parking accountability.",
    },
    subsystems: {
      en: ["Slot Grid & Areas", "Vehicle Registry", "Guest Parking & Audits"],
      hi: ["स्लॉट ग्रिड व क्षेत्र", "वाहन रजिस्ट्री", "गेस्ट पार्किंग व ऑडिट"],
      hinglish: ["Slot Grid & Areas", "Vehicle Registry", "Guest Parking & Audits"],
    },
  },
  {
    id: "mod-15",
    number: "15",
    pillarId: "super-admin",
    roles: ["residents", "businesses", "service-partners", "societies"],
    name: {
      en: "Notifications, Payments, RBAC/PBAC & Super Admin",
      hi: "नोटिफिकेशन, पेमेंट, RBAC/PBAC और सुपर एडमिन",
      hinglish: "Notifications, Payments, RBAC/PBAC & Super Admin",
    },
    problem: {
      en: "Multi-sided platforms fail without reliable background notifications, payment choices, and strict permission boundaries.",
      hi: "विश्वसनीय बैकग्राउंड सूचनाओं, भुगतान विकल्पों और सख़्त अनुमति सीमाओं के बिना बहु-पक्षीय प्लेटफ़ॉर्म असफल हो जाते हैं।",
      hinglish: "Reliable background notifications, payment choices aur strict permission boundaries ke bina multi-sided platforms fail ho jaate hain.",
    },
    solution: {
      en: "BullMQ workers, FCM push alerts, Razorpay online + COD workflows, granular RBAC/PBAC access, and Next.js Super Admin oversight.",
      hi: "BullMQ वर्कर्स, FCM पुश अलर्ट, Razorpay ऑनलाइन + COD, सूक्ष्म RBAC/PBAC और Next.js सुपर एडमिन नियंत्रण।",
      hinglish: "BullMQ workers, FCM push alerts, Razorpay online + COD, granular RBAC/PBAC access aur Next.js Super Admin oversight.",
    },
    howItWorks: {
      en: "Domain events dispatch real-time and push alerts while Super Admins govern KYC queues, moderation, and audit logs.",
      hi: "सिस्टम इवेंट्स तुरंत रीयल-टाइम व पुश अलर्ट भेजते हैं और सुपर एडमिन KYC, मॉडरेशन व ऑडिट लॉग सँभालते हैं।",
      hinglish: "Domain events real-time aur push alerts bhejte hain jabki Super Admins KYC queues, moderation aur audit logs govern karte hain.",
    },
    benefit: {
      en: "Enterprise-grade operational reliability, financial flexibility, and accountable platform governance.",
      hi: "एंटरप्राइज़ स्तर की विश्वसनीयता, भुगतान लचीलापन और जवाबदेह गवर्नेंस।",
      hinglish: "Enterprise-grade reliability, payment flexibility aur accountable platform governance.",
    },
    subsystems: {
      en: ["FCM & BullMQ Alerts", "Razorpay & COD", "Super Admin & RBAC/PBAC"],
      hi: ["FCM व BullMQ अलर्ट", "Razorpay व COD", "सुपर एडमिन व RBAC"],
      hinglish: ["FCM & BullMQ Alerts", "Razorpay & COD", "Super Admin & RBAC/PBAC"],
    },
  },
];

export function getPlatformPillars(locale: Locale): PlatformPillar[] {
  return LOCALIZED_PILLARS.map((p) => ({
    id: p.id,
    number: p.number,
    href: p.href,
    moduleIds: p.moduleIds,
    title: p.title[locale],
    shortTitle: p.shortTitle[locale],
    description: p.description[locale],
    primaryAudience: p.primaryAudience[locale],
    capabilities: p.capabilities[locale],
  }));
}

export function getDocumentedModules(locale: Locale): DocumentedModule[] {
  return LOCALIZED_MODULES.map((m) => ({
    id: m.id,
    number: m.number,
    pillarId: m.pillarId,
    roles: m.roles,
    name: m.name[locale],
    problem: m.problem[locale],
    solution: m.solution[locale],
    howItWorks: m.howItWorks[locale],
    benefit: m.benefit[locale],
    subsystems: m.subsystems[locale],
  }));
}
