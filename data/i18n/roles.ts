import type { Locale, LocalizedList, LocalizedText } from "@/data/i18n/types";
import type { EcosystemRole, ProblemSolutionPair, RoleId } from "@/data/roles";

interface LocalizedRole {
  id: RoleId;
  href: string;
  title: LocalizedText;
  shortLabel: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  mockupBadge: LocalizedText;
  mockupMetrics: { label: LocalizedText; value: LocalizedText }[];
  mockupItems: { title: LocalizedText; meta: LocalizedText; status: LocalizedText }[];
}

const LOCALIZED_ROLES: LocalizedRole[] = [
  {
    id: "residents",
    href: "/solutions/residents",
    title: {
      en: "Residents & Customers",
      hi: "निवासी और ग्राहक",
      hinglish: "Residents & Customers",
    },
    shortLabel: {
      en: "Residents",
      hi: "निवासी",
      hinglish: "Residents",
    },
    subtitle: {
      en: "Hyperlocal shopping, trusted services & neighbourhood living",
      hi: "स्थानीय खरीदारी, भरोसेमंद सेवाएँ और मोहल्ला जुड़ाव",
      hinglish: "Local shopping, bharosemand services aur mohalla living",
    },
    summary: {
      en: "Discover nearby shops, book home services with doorstep PIN verification, track orders, and connect with neighbours and societies in one place.",
      hi: "नज़दीकी दुकानें खोजें, डोरस्टेप PIN सुरक्षा के साथ होम सर्विसेज़ बुक करें, ऑर्डर ट्रैक करें और पड़ोसियों व सोसाइटी से जुड़ें।",
      hinglish: "Aas-paas ki shops explore karein, doorstep PIN safety ke saath home services book karein, orders track karein aur padosiyon se judein.",
    },
    highlights: {
      en: [
        "Discover local shops",
        "Shop nearby products",
        "Book home services",
        "Track orders and bookings",
        "Connect with neighbours",
        "Discover local events and communities",
      ],
      hi: [
        "नज़दीकी दुकानें खोजें",
        "आस-पास के उत्पाद खरीदें",
        "होम सर्विसेज़ बुक करें",
        "ऑर्डर और बुकिंग लाइव ट्रैक करें",
        "पड़ोसियों से जुड़ें",
        "स्थानीय इवेंट्स और कम्युनिटी खोजें",
      ],
      hinglish: [
        "Aas-paas ki shops discover karein",
        "Local products ghar baithe kharidein",
        "Trusted home services book karein",
        "Orders aur bookings live track karein",
        "Padosiyon se connect karein",
        "Local events aur communities explore karein",
      ],
    },
    mockupBadge: {
      en: "Resident Super-App (Illustrative)",
      hi: "निवासी सुपर-ऐप (उदाहरण)",
      hinglish: "Resident Super-App (Sample)",
    },
    mockupMetrics: [
      {
        label: { en: "Active Zone", hi: "सक्रिय क्षेत्र", hinglish: "Active Zone" },
        value: { en: "Pin-Matched Locality", hi: "पिन-आधारित मोहल्ला", hinglish: "Pin-Matched Locality" },
      },
      {
        label: { en: "Booking Mode", hi: "बुकिंग सुरक्षा", hinglish: "Booking Mode" },
        value: { en: "Slot + Safety PIN", hi: "स्लॉट + सेफ़्टी PIN", hinglish: "Slot + Safety PIN" },
      },
    ],
    mockupItems: [
      {
        title: { en: "Local Kirana & Hardware", hi: "स्थानीय किराना और हार्डवेयर", hinglish: "Local Kirana & Hardware" },
        meta: { en: "Delivery or Store Pickup", hi: "होम डिलीवरी या स्टोर पिकअप", hinglish: "Delivery ya Store Pickup" },
        status: { en: "Nearby", hi: "नज़दीक", hinglish: "Nearby" },
      },
      {
        title: { en: "Electrical & AC Service", hi: "इलेक्ट्रिकल और AC सेवा", hinglish: "Electrical & AC Service" },
        meta: { en: "Package + Add-ons", hi: "पैकेज + ऐड-ऑन", hinglish: "Package + Add-ons" },
        status: { en: "Slot Ready", hi: "स्लॉट उपलब्ध", hinglish: "Slot Ready" },
      },
      {
        title: { en: "Society Notice & Poll", hi: "सोसाइटी नोटिस और पोल", hinglish: "Society Notice & Poll" },
        meta: { en: "RWA Circular Feed", hi: "RWA परिपत्र फ़ीड", hinglish: "RWA Circular Feed" },
        status: { en: "Verified", hi: "सत्यापित", hinglish: "Verified" },
      },
    ],
  },
  {
    id: "businesses",
    href: "/solutions/businesses",
    title: {
      en: "Local Business Owners",
      hi: "स्थानीय व्यापार मालिक",
      hinglish: "Local Business Owners",
    },
    shortLabel: {
      en: "Businesses",
      hi: "व्यापार",
      hinglish: "Businesses",
    },
    subtitle: {
      en: "Digital storefronts, variants, GST pricing & local order workflows",
      hi: "डिजिटल स्टोरफ्रंट, वेरिएंट्स, GST मूल्य और स्थानीय ऑर्डर",
      hinglish: "Digital storefronts, variants, GST pricing aur local orders",
    },
    summary: {
      en: "Move beyond scattered messaging with structured onboarding, two-layer KYC verification, variant matrices, inventory, and direct customer enquiries.",
      hi: "बिखरे संदेशों से आगे बढ़कर व्यवस्थित ऑनबोर्डिंग, दो-स्तरीय KYC, वेरिएंट मैट्रिक्स, स्टॉक प्रबंधन और सीधे ग्राहक पूछताछ पाएं।",
      hinglish: "Random chats se aage badhein structured onboarding, two-layer KYC verification, variant matrix, stock aur direct customer enquiries ke saath.",
    },
    highlights: {
      en: [
        "Create digital storefront",
        "Manage products and variants",
        "Manage stock and offers",
        "Receive local orders",
        "Handle enquiries and customers",
        "View business analytics",
      ],
      hi: [
        "डिजिटल स्टोरफ्रंट बनाएँ",
        "प्रोडक्ट और वेरिएंट प्रबंधित करें",
        "स्टॉक और ऑफ़र चलाएँ",
        "स्थानीय ऑर्डर प्राप्त करें",
        "ग्राहक पूछताछ और लीड संभालें",
        "बिज़नेस एनालिटिक्स देखें",
      ],
      hinglish: [
        "Digital storefront banayein",
        "Products aur variants manage karein",
        "Stock aur festive offers control karein",
        "Local orders receive karein",
        "Customer enquiries aur leads handle karein",
        "Business analytics dekhein",
      ],
    },
    mockupBadge: {
      en: "Business Partner Suite (Illustrative)",
      hi: "बिज़नेस पार्टनर सूट (उदाहरण)",
      hinglish: "Business Partner Suite (Sample)",
    },
    mockupMetrics: [
      {
        label: { en: "Catalog Engine", hi: "कैटलॉग इंजन", hinglish: "Catalog Engine" },
        value: { en: "7-Step Product Wizard", hi: "7-चरणीय प्रोडक्ट विज़ार्ड", hinglish: "7-Step Product Wizard" },
      },
      {
        label: { en: "Settlement", hi: "पेमेंट निपटान", hinglish: "Settlement" },
        value: { en: "Razorpay / COD", hi: "Razorpay / COD", hinglish: "Razorpay / COD" },
      },
    ],
    mockupItems: [
      {
        title: { en: "Storefront & Coverage Pin", hi: "स्टोरफ्रंट और कवरेज पिन", hinglish: "Storefront & Coverage Pin" },
        meta: { en: "6-Step Onboarding + KYC", hi: "6-चरणीय ऑनबोर्डिंग + KYC", hinglish: "6-Step Onboarding + KYC" },
        status: { en: "2-Layer", hi: "2-स्तरीय", hinglish: "2-Layer" },
      },
      {
        title: { en: "Dynamic Variant Matrix", hi: "डायनामिक वेरिएंट मैट्रिक्स", hinglish: "Dynamic Variant Matrix" },
        meta: { en: "GST & Bulk Pricing", hi: "GST और बल्क मूल्य", hinglish: "GST & Bulk Pricing" },
        status: { en: "In Stock", hi: "स्टॉक में", hinglish: "In Stock" },
      },
      {
        title: { en: "Order & Lead Pipeline", hi: "ऑर्डर और लीड पाइपलाइन", hinglish: "Order & Lead Pipeline" },
        meta: { en: "Pickup / Delivery Tracking", hi: "पिकअप / डिलीवरी ट्रैकिंग", hinglish: "Pickup / Delivery Tracking" },
        status: { en: "Live Sync", hi: "लाइव सिंक", hinglish: "Live Sync" },
      },
    ],
  },
  {
    id: "service-partners",
    href: "/solutions/service-partners",
    title: {
      en: "Service Partners",
      hi: "सर्विस पार्टनर्स",
      hinglish: "Service Partners",
    },
    shortLabel: {
      en: "Service Partners",
      hi: "सर्विस पार्टनर",
      hinglish: "Service Partners",
    },
    subtitle: {
      en: "Individual & agency bookings, slot controls & society access",
      hi: "व्यक्तिगत और एजेंसी बुकिंग, स्लॉट नियंत्रण और सोसाइटी अनुमति",
      hinglish: "Individual & agency bookings, slot controls aur society access",
    },
    summary: {
      en: "Configure service packages, working hours, lunch breaks, daily capacity, and KYC credentials while serving public localities and approved societies.",
      hi: "सेवा पैकेज, काम के घंटे, लंच ब्रेक, दैनिक क्षमता और KYC दस्तावेज़ सेट करें और नज़दीकी क्षेत्रों व सोसाइटियों में सेवा दें।",
      hinglish: "Service packages, working hours, lunch breaks, daily capacity aur KYC setup karein aur nearby areas wa approved societies mein kaam karein.",
    },
    highlights: {
      en: [
        "Create service listings",
        "Configure packages and pricing",
        "Set availability and time slots",
        "Manage bookings",
        "Manage documents and compliance",
        "Track earnings",
      ],
      hi: [
        "सर्विस लिस्टिंग बनाएँ",
        "पैकेज और शुल्क तय करें",
        "उपलब्धता और टाइम स्लॉट सेट करें",
        "बुकिंग अनुरोध प्रबंधित करें",
        "दस्तावेज़ और KYC संभालें",
        "कमाई और पेआउट ट्रैक करें",
      ],
      hinglish: [
        "Service listings banayein",
        "Packages aur pricing configure karein",
        "Availability aur time slots set karein",
        "Bookings manage karein",
        "Documents aur compliance sambhalein",
        "Earnings aur payouts track karein",
      ],
    },
    mockupBadge: {
      en: "Service Partner Console (Illustrative)",
      hi: "सर्विस पार्टनर कंसोल (उदाहरण)",
      hinglish: "Service Partner Console (Sample)",
    },
    mockupMetrics: [
      {
        label: { en: "Verification", hi: "सत्यापन", hinglish: "Verification" },
        value: { en: "5-Step + 2-Layer KYC", hi: "5-चरण + 2-स्तरीय KYC", hinglish: "5-Step + 2-Layer KYC" },
      },
      {
        label: { en: "Society Access", hi: "सोसाइटी प्रवेश", hinglish: "Society Access" },
        value: { en: "RWA Approved", hi: "RWA स्वीकृत", hinglish: "RWA Approved" },
      },
    ],
    mockupItems: [
      {
        title: { en: "Packages & Add-on Pricing", hi: "पैकेज और ऐड-ऑन शुल्क", hinglish: "Packages & Add-on Pricing" },
        meta: { en: "Individual or Agency Profile", hi: "व्यक्तिगत या एजेंसी प्रोफ़ाइल", hinglish: "Individual ya Agency Profile" },
        status: { en: "Active", hi: "सक्रिय", hinglish: "Active" },
      },
      {
        title: { en: "Working Hours & Buffer", hi: "काम के घंटे और बफ़र", hinglish: "Working Hours & Buffer" },
        meta: { en: "Lunch Break + Capacity Cap", hi: "लंच ब्रेक + दैनिक सीमा", hinglish: "Lunch Break + Capacity Cap" },
        status: { en: "Configured", hi: "सेट", hinglish: "Configured" },
      },
      {
        title: { en: "Booking & Payout Log", hi: "बुकिंग और पेआउट लॉग", hinglish: "Booking & Payout Log" },
        meta: { en: "Doorstep PIN Handshake", hi: "डोरस्टेप PIN सत्यापन", hinglish: "Doorstep PIN Verification" },
        status: { en: "Tracked", hi: "ट्रैक्ड", hinglish: "Tracked" },
      },
    ],
  },
  {
    id: "societies",
    href: "/solutions/societies",
    title: {
      en: "Societies & RWA",
      hi: "सोसाइटी और RWA",
      hinglish: "Societies & RWA",
    },
    shortLabel: {
      en: "Societies & RWA",
      hi: "सोसाइटी और RWA",
      hinglish: "Societies & RWA",
    },
    subtitle: {
      en: "Committee governance, gate security, helpdesk & smart parking",
      hi: "कमेटी गवर्नेंस, गेट सुरक्षा, हेल्पडेस्क और स्मार्ट पार्किंग",
      hinglish: "Committee governance, gate security, helpdesk aur smart parking",
    },
    summary: {
      en: "Replace disconnected registers and chat threads with auditable resident approvals, SLA complaint tracking, multi-gate security, and slot-level parking.",
      hi: "कागज़ी रजिस्टर और बिखरी चैट की जगह पारदर्शी निवासी अनुमोदन, SLA शिकायत ट्रैकिंग, मल्टी-गेट सुरक्षा और स्मार्ट पार्किंग लाएँ।",
      hinglish: "Kagazi registers aur chat clutter ki jagah auditable resident approvals, SLA complaints, multi-gate security aur slot-level smart parking apnayein.",
    },
    highlights: {
      en: [
        "Manage residents and committees",
        "Manage notices and polls",
        "Handle complaints",
        "Manage gate visitors",
        "Manage security staff and shifts",
        "Manage parking",
      ],
      hi: [
        "निवासी और कमेटी प्रबंधन",
        "नोटिस और मतदान संचालित करें",
        "शिकायत और SLA संभालें",
        "गेट विज़िटर लॉग करें",
        "सुरक्षा गार्ड और शिफ़्ट प्रबंधित करें",
        "स्मार्ट पार्किंग संभालें",
      ],
      hinglish: [
        "Residents aur committees manage karein",
        "Notices aur polls publish karein",
        "Complaints aur SLAs handle karein",
        "Gate visitors check-in/out karein",
        "Security staff aur shifts manage karein",
        "Smart parking aur vehicles control karein",
      ],
    },
    mockupBadge: {
      en: "Society & Guard Console (Illustrative)",
      hi: "सोसाइटी और गार्ड कंसोल (उदाहरण)",
      hinglish: "Society & Guard Console (Sample)",
    },
    mockupMetrics: [
      {
        label: { en: "Workspaces", hi: "वर्कस्पेस", hinglish: "Workspaces" },
        value: { en: "Admin · Guard · Resident", hi: "एडमिन · गार्ड · निवासी", hinglish: "Admin · Guard · Resident" },
      },
      {
        label: { en: "Gate Flow", hi: "गेट प्रणाली", hinglish: "Gate Flow" },
        value: { en: "Multi-Gate + Shifts", hi: "मल्टी-गेट + शिफ़्ट", hinglish: "Multi-Gate + Shifts" },
      },
    ],
    mockupItems: [
      {
        title: { en: "Notices, Polls & Vault", hi: "नोटिस, पोल और वॉल्ट", hinglish: "Notices, Polls & Vault" },
        meta: { en: "Committee & Resident Sync", hi: "कमेटी और निवासी सिंक", hinglish: "Committee & Resident Sync" },
        status: { en: "Published", hi: "प्रकाशित", hinglish: "Published" },
      },
      {
        title: { en: "Visitor & Domestic Pass", hi: "विज़िटर और हेल्पर पास", hinglish: "Visitor & Domestic Pass" },
        meta: { en: "Multi-Gate Security Desk", hi: "मल्टी-गेट सुरक्षा डेस्क", hinglish: "Multi-Gate Security Desk" },
        status: { en: "Checked In", hi: "चेक-इन", hinglish: "Checked In" },
      },
      {
        title: { en: "Parking Slot Grid & Vehicles", hi: "पार्किंग ग्रिड और वाहन", hinglish: "Parking Slot Grid & Vehicles" },
        meta: { en: "Guest Pass + Violations", hi: "गेस्ट पास + उल्लंघन लॉग", hinglish: "Guest Pass + Violations" },
        status: { en: "Audited", hi: "ऑडिटेड", hinglish: "Audited" },
      },
    ],
  },
];

interface LocalizedPair {
  id: string;
  problemTitle: LocalizedText;
  problemDetail: LocalizedText;
  solutionTitle: LocalizedText;
  solutionDetail: LocalizedText;
  moduleTag: LocalizedText;
}

const LOCALIZED_PAIRS: LocalizedPair[] = [
  {
    id: "shops",
    problemTitle: {
      en: "Local shops are difficult to discover online.",
      hi: "स्थानीय दुकानें ऑनलाइन आसानी से नहीं मिलतीं।",
      hinglish: "Local shops ko online dhoondhna mushkil hota hai.",
    },
    problemDetail: {
      en: "Neighbourhood stores rely on word-of-mouth or generic listings without live inventory, variants, or exact delivery radius control.",
      hi: "मोहल्ले की दुकानों के पास लाइव स्टॉक, वेरिएंट विकल्प या सटीक डिलीवरी क्षेत्र दिखाने का माध्यम नहीं होता।",
      hinglish: "Mohalle ki shops ke paas live inventory, variants ya exact delivery radius dikhane ka koi structured digital system nahi hota.",
    },
    solutionTitle: {
      en: "Hyperlocal marketplace.",
      hi: "हाइपरलोकल मार्केटप्लेस।",
      hinglish: "Hyperlocal marketplace.",
    },
    solutionDetail: {
      en: "Pin-matched digital storefronts with dynamic product variants, transparent GST/bulk pricing, and both home delivery and store pickup.",
      hi: "पिन-आधारित डिजिटल स्टोरफ्रंट जिसमें डायनामिक वेरिएंट्स, GST/बल्क मूल्य और डिलीवरी व स्टोर पिकअप दोनों की सुविधा हो।",
      hinglish: "Pin-matched digital storefronts jinmein dynamic variants, clear GST/bulk pricing aur home delivery + store pickup dono milte hain.",
    },
    moduleTag: {
      en: "Marketplace & Storefronts",
      hi: "मार्केटप्लेस और स्टोरफ्रंट",
      hinglish: "Marketplace & Storefronts",
    },
  },
  {
    id: "services",
    problemTitle: {
      en: "Finding reliable electricians and plumbers takes time.",
      hi: "भरोसेमंद इलेक्ट्रिशियन और प्लंबर खोजने में समय लगता है।",
      hinglish: "Bharosemand electrician ya plumber dhoondhne mein time lagta hai.",
    },
    problemDetail: {
      en: "Residents call unverified contacts without clear service scope, slot availability, or accountability at the doorstep.",
      hi: "निवासियों को बिना स्पष्ट शुल्क, समय स्लॉट या डोरस्टेप सत्यापन के अनजान नंबरों पर कॉल करना पड़ता है।",
      hinglish: "Residents ko bina clear rates, slot availability ya doorstep verification ke random numbers par call karna padta hai.",
    },
    solutionTitle: {
      en: "Structured home service booking.",
      hi: "व्यवस्थित होम सर्विस बुकिंग।",
      hinglish: "Structured home service booking.",
    },
    solutionDetail: {
      en: "Verified individual and agency providers with package pricing, slot capacity, society entry approval, and doorstep 4-digit PIN checks.",
      hi: "पैकेज मूल्य, स्लॉट सीमा, सोसाइटी प्रवेश स्वीकृति और 4-अंकों के डोरस्टेप सेफ़्टी PIN के साथ सत्यापित प्रोवाइडर्स।",
      hinglish: "Package pricing, slot capacity, society access approval aur 4-digit doorstep Safety PIN ke saath verified providers.",
    },
    moduleTag: {
      en: "Home Services Engine",
      hi: "होम सर्विसेज़ इंजन",
      hinglish: "Home Services Engine",
    },
  },
  {
    id: "notices",
    problemTitle: {
      en: "Society notices get lost in WhatsApp groups.",
      hi: "सोसाइटी के ज़रूरी नोटिस WhatsApp ग्रुप्स में खो जाते हैं।",
      hinglish: "Society notices WhatsApp groups mein gum ho jaate hain.",
    },
    problemDetail: {
      en: "Important RWA circulars, maintenance schedules, and polls are buried under casual forwards with no structured record.",
      hi: "RWA परिपत्र, मेंटेनेंस सूचनाएँ और मतदान रोज़मर्रा के चैट संदेशों के नीचे दब जाते हैं।",
      hinglish: "Important RWA circulars, maintenance alerts aur polls casual forwards ke neeche dab jaate hain aur koi clean record nahi rehta.",
    },
    solutionTitle: {
      en: "Neighbourhood feed and communication.",
      hi: "मोहल्ला फ़ीड और संगठित संवाद।",
      hinglish: "Neighbourhood feed aur structured communication.",
    },
    solutionDetail: {
      en: "Dedicated announcements, polls, document vault, geo-fenced neighbourhood posts, events with RSVPs, and 1:1/group chat.",
      hi: "समर्पित नोटिस बोर्ड, मतदान, डॉक्यूमेंट वॉल्ट, स्थानीय फ़ीड, RSVP इवेंट्स और 1:1/ग्रुप चैट।",
      hinglish: "Dedicated announcements, polls, document vault, geo-fenced local feed, RSVP events aur 1:1/group chat ek hi jagah.",
    },
    moduleTag: {
      en: "Community & Announcements",
      hi: "कम्युनिटी और सूचनाएँ",
      hinglish: "Community & Announcements",
    },
  },
  {
    id: "visitors",
    problemTitle: {
      en: "Visitors and deliveries are managed manually.",
      hi: "विज़िटर और डिलीवरी की एंट्री कागज़ पर होती है।",
      hinglish: "Visitors aur deliveries manually register mein likhe jaate hain.",
    },
    problemDetail: {
      en: "Paper registers at society gates create blind spots across shifts, slow down entries, and leave residents without real-time visibility.",
      hi: "गेट के कागज़ी रजिस्टर शिफ़्ट बदलने पर अधूरे रहते हैं और निवासियों को तुरंत सूचना नहीं मिलती।",
      hinglish: "Gate par paper registers se shift handover mein gaps aate hain aur residents ko live entry updates nahi milte.",
    },
    solutionTitle: {
      en: "Digital society operations.",
      hi: "डिजिटल सोसाइटी संचालन।",
      hinglish: "Digital society operations.",
    },
    solutionDetail: {
      en: "Multi-gate security console with live visitor check-in/out, delivery tracking, domestic worker passes, and guard shift rosters.",
      hi: "लाइव विज़िटर चेक-इन/आउट, डिलीवरी लॉग, घरेलू सहायक पास और गार्ड शिफ़्ट रोस्टर वाला मल्टी-गेट कंसोल।",
      hinglish: "Multi-gate security console jismein live visitor check-in/out, delivery tracking, helper passes aur guard shift rosters hon.",
    },
    moduleTag: {
      en: "Gate Security Console",
      hi: "गेट सुरक्षा कंसोल",
      hinglish: "Gate Security Console",
    },
  },
  {
    id: "parking",
    problemTitle: {
      en: "Parking and complaints lack transparency.",
      hi: "पार्किंग और शिकायतों में पारदर्शिता की कमी है।",
      hinglish: "Parking aur complaints mein transparency nahi rehti.",
    },
    problemDetail: {
      en: "Residents have no clarity on complaint SLAs, staff assignment, guest parking availability, or vehicle violation history.",
      hi: "निवासियों को यह स्पष्ट नहीं दिखता कि शिकायत किस स्टाफ़ के पास है, SLA क्या है या गेस्ट पार्किंग खाली है या नहीं।",
      hinglish: "Residents ko pata nahi chalta ki complaint kis staff ke paas hai, SLA kya hai, ya guest parking bay khali hai ya nahi.",
    },
    solutionTitle: {
      en: "Gate and parking management.",
      hi: "गेट और स्मार्ट पार्किंग प्रबंधन।",
      hinglish: "Gate aur smart parking management.",
    },
    solutionDetail: {
      en: "Helpdesk tickets with SLA tracking alongside visual parking slot grids, vehicle registries, guest reservations, and violation logs.",
      hi: "SLA ट्रैकिंग वाली हेल्पडेस्क शिकायतें और विज़ुअल पार्किंग स्लॉट ग्रिड, वाहन रजिस्ट्री व उल्लंघन ऑडिट इतिहास।",
      hinglish: "Helpdesk SLA tracking ke saath visual parking slot grid, vehicle registry, guest booking aur violation audit history.",
    },
    moduleTag: {
      en: "Helpdesk & Smart Parking",
      hi: "हेल्पडेस्क और स्मार्ट पार्किंग",
      hinglish: "Helpdesk & Smart Parking",
    },
  },
  {
    id: "apps",
    problemTitle: {
      en: "Different needs require different applications.",
      hi: "हर छोटी-बड़ी ज़रूरत के लिए अलग ऐप खोलना पड़ता है।",
      hinglish: "Alag-alag kaamon ke liye alag apps rakhne padte hain.",
    },
    problemDetail: {
      en: "Juggling separate apps for groceries, technicians, society gates, and local groups creates friction for residents and partners alike.",
      hi: "किराना, कारीगर, सोसाइटी गेट और कम्युनिटी के लिए अलग ऐप रखना निवासियों व व्यापारियों दोनों के लिए असुविधाजनक है।",
      hinglish: "Grocery, technician, society gate aur local groups ke liye alag apps use karna residents aur partners dono ke liye mushkil hota hai.",
    },
    solutionTitle: {
      en: "Unified platform experience.",
      hi: "एक संपूर्ण एकीकृत प्लेटफ़ॉर्म।",
      hinglish: "Unified platform experience.",
    },
    solutionDetail: {
      en: "One role-aware SmartGali ecosystem connecting residents, shops, service providers, RWA committees, and platform governance.",
      hi: "एक ही भूमिका-आधारित SmartGali इकोसिस्टम जो निवासियों, दुकानों, सेवा प्रदाताओं और RWA को जोड़ता है।",
      hinglish: "Ek role-aware SmartGali ecosystem jo residents, shops, service partners, RWA committees aur admin governance ko jodta hai.",
    },
    moduleTag: {
      en: "Unified Super-App",
      hi: "एकीकृत सुपर-ऐप",
      hinglish: "Unified Super-App",
    },
  },
];

export function getEcosystemRoles(locale: Locale): EcosystemRole[] {
  return LOCALIZED_ROLES.map((r) => ({
    id: r.id,
    href: r.href,
    title: r.title[locale],
    shortLabel: r.shortLabel[locale],
    subtitle: r.subtitle[locale],
    summary: r.summary[locale],
    highlights: r.highlights[locale],
    mockupBadge: r.mockupBadge[locale],
    mockupMetrics: r.mockupMetrics.map((m) => ({
      label: m.label[locale],
      value: m.value[locale],
    })),
    mockupItems: r.mockupItems.map((i) => ({
      title: i.title[locale],
      meta: i.meta[locale],
      status: i.status[locale],
    })),
  }));
}

export function getProblemSolutionPairs(locale: Locale): ProblemSolutionPair[] {
  return LOCALIZED_PAIRS.map((p) => ({
    id: p.id,
    problemTitle: p.problemTitle[locale],
    problemDetail: p.problemDetail[locale],
    solutionTitle: p.solutionTitle[locale],
    solutionDetail: p.solutionDetail[locale],
    moduleTag: p.moduleTag[locale],
  }));
}
