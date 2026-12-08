import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  Award,
  BadgeCheck,
  BarChart3,
  BellRing,
  Building2,
  Calendar,
  CalendarClock,
  Car,
  ClipboardCheck,
  Clock,
  Compass,
  Crown,
  CreditCard,
  FileCheck2,
  FolderOpen,
  HeartHandshake,
  Home,
  Images,
  IndianRupee,
  KeyRound,
  Languages,
  LayoutGrid,
  Map,
  MapPin,
  Megaphone,
  MessageSquare,
  Mic,
  Package,
  PhoneCall,
  Scale,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
  Truck,
  Users,
  Vote,
  Wallet,
} from "lucide-react";
import type { AuditedModuleItem } from "@/components/shared/FlutterModuleAuditGrid";
import type { Locale } from "@/data/i18n/types";

export interface AuditedSuiteSectionCopy {
  eyebrow: Record<Locale, string>;
  heading: Record<Locale, string>;
  subheading: Record<Locale, string>;
  items: AuditedModuleItem[];
}

export const SERVICES_AUDITED_SUITE: AuditedSuiteSectionCopy = {
  eyebrow: {
    en: "COMPLETE SERVICES MODULE SUITE",
    hi: "संपूर्ण सर्विसेज़ मॉड्यूल सूट",
    hinglish: "COMPLETE SERVICES MODULE SUITE",
  },
  heading: {
    en: "Every Services & Provider Feature",
    hi: "सर्विसेज़ और पार्टनर की हर सुविधा",
    hinglish: "Services aur Provider ke saare features",
  },
  subheading: { en: "", hi: "", hinglish: "" },
  items: [
    {
      id: "srv-kyc-8step",
      icon: ShieldCheck,
      title: {
        en: "8-Part Partner KYC",
        hi: "8-चरणीय पार्टनर KYC",
        hinglish: "8-Part Partner KYC",
      },
      bullets: {
        en: ["Personal ID verify", "Bank payout setup", "Compliance status check"],
        hi: ["पहचान सत्यापन", "बैंक खाता सेटअप", "दस्तावेज़ जांच स्थिति"],
        hinglish: ["Personal ID verify", "Bank payout setup", "Compliance check"],
      },
    },
    {
      id: "srv-doc-center",
      icon: FileCheck2,
      title: {
        en: "Document Center",
        hi: "दस्तावेज़ केंद्र",
        hinglish: "Document Center",
      },
      bullets: {
        en: ["Upload KYC papers", "Version history track", "Rejection notes fix"],
        hi: ["कागज़ात अपलोड", "वर्ज़न इतिहास रिकॉर्ड", "तुरंत सुधार व पुनः अपलोड"],
        hinglish: ["KYC upload modal", "Version history", "Instant status chips"],
      },
    },
    {
      id: "srv-licenses",
      icon: Award,
      title: {
        en: "Licenses & Insurance",
        hi: "लाइसेंस और बीमा",
        hinglish: "Licenses & Insurance",
      },
      bullets: {
        en: ["Trade skill certificates", "Liability cover check", "Verified pro badge"],
        hi: ["कौशल प्रमाणपत्र", "बीमा सुरक्षा जांच", "सत्यापित प्रो बैज"],
        hinglish: ["Trade certificates", "Liability insurance", "Verified badge"],
      },
    },
    {
      id: "srv-vehicle",
      icon: Truck,
      title: {
        en: "Vehicle & Field Kit",
        hi: "वाहन और फ़ील्ड किट",
        hinglish: "Vehicle & Field Kit",
      },
      bullets: {
        en: ["Technician vehicle log", "Fast gate clearance", "Assigned tool check"],
        hi: ["वाहन पंजीकरण", "तेज़ गेट प्रवेश", "उपकरण विवरण"],
        hinglish: ["Vehicle registration", "Fast gate entry", "Service kit ready"],
      },
    },
    {
      id: "srv-radius",
      icon: MapPin,
      title: {
        en: "Custom Service Radius",
        hi: "कस्टम कार्य दायरा",
        hinglish: "Custom Service Radius",
      },
      bullets: {
        en: ["Pick exact km zone", "Society or lane mode", "Locality pin match"],
        hi: ["किमी दायरा चुनें", "सोसाइटी व गली मोड", "पिनकोड मिलान"],
        hinglish: ["Custom km picker", "Society + gali mode", "Area pin match"],
      },
    },
    {
      id: "srv-calendar",
      icon: CalendarClock,
      title: {
        en: "Shift Availability",
        hi: "शिफ़्ट व समय स्लॉट",
        hinglish: "Shift Availability",
      },
      bullets: {
        en: ["Daily shift hours", "Lunch break toggles", "Holiday slot block"],
        hi: ["दैनिक कार्य समय", "लंच ब्रेक विकल्प", "छुट्टी दिन ब्लॉक"],
        hinglish: ["Shift hours setup", "Lunch break toggle", "Day-off calendar"],
      },
    },
    {
      id: "srv-pin",
      icon: KeyRound,
      title: {
        en: "4-Digit Safety PIN",
        hi: "4-अंक सेफ़्टी PIN",
        hinglish: "4-Digit Safety PIN",
      },
      bullets: {
        en: ["Unique visit PIN", "Verified doorstep start", "Zero unknown entry"],
        hi: ["यूनिक विज़िट PIN", "दरवाज़े पर पुष्टि", "सुरक्षित कार्य आरंभ"],
        hinglish: ["Customer PIN lock", "Doorstep verification", "Safe job start"],
      },
    },
    {
      id: "srv-timeline",
      icon: Activity,
      title: {
        en: "Live Job Timeline",
        hi: "लाइव बुकिंग टाइमलाइन",
        hinglish: "Live Job Timeline",
      },
      bullets: {
        en: ["Accepted -> On Way", "Live work tracker", "Completion confirm"],
        hi: ["स्वीकार -> रास्ते में", "लाइव कार्य स्थिति", "पूर्ण कार्य पुष्टि"],
        hinglish: ["Accept -> On the Way", "Work-in-progress", "Completion check"],
      },
    },
    {
      id: "srv-earnings",
      icon: Wallet,
      title: {
        en: "Earnings & Payouts",
        hi: "कमाई और भुगतान",
        hinglish: "Earnings & Payouts",
      },
      bullets: {
        en: ["Per-job earning view", "Extra material billing", "Payout settlement log"],
        hi: ["प्रति काम कमाई", "अतिरिक्त सामग्री बिल", "भुगतान इतिहास"],
        hinglish: ["Job-wise income", "Add-on part bills", "Payout logs"],
      },
    },
    {
      id: "srv-portfolio",
      icon: Images,
      title: {
        en: "Portfolio & Packages",
        hi: "फोटो व पैकेज प्लान",
        hinglish: "Portfolio & Packages",
      },
      bullets: {
        en: ["Real work photos", "Standard / Gold tiers", "Upfront rate checklist"],
        hi: ["असली काम की फोटो", "स्टैंडर्ड / गोल्ड प्लान", "तय दर सूची"],
        hinglish: ["Work photos slider", "3 fixed package tiers", "Clear pricing"],
      },
    },
    {
      id: "srv-society-pass",
      icon: Building2,
      title: {
        en: "Society Gate Access",
        hi: "सोसाइटी गेट पास",
        hinglish: "Society Gate Access",
      },
      bullets: {
        en: ["Pre-request RWA entry", "Digital guard verify", "Faster flat arrival"],
        hi: ["RWA पूर्व अनुमति", "डिजिटल गार्ड जांच", "बिना देरी प्रवेश"],
        hinglish: ["Pre-request gate pass", "Guard desk verified", "Zero gate queue"],
      },
    },
    {
      id: "srv-disputes",
      icon: Scale,
      title: {
        en: "Disputes & Reviews",
        hi: "विवाद व रिव्यू डेस्क",
        hinglish: "Disputes & Reviews",
      },
      bullets: {
        en: ["Customer ratings view", "Support ticket desk", "30-day work guarantee"],
        hi: ["ग्राहक रेटिंग", "विवाद समाधान सहायता", "30-दिन कार्य वारंटी"],
        hinglish: ["Verified ratings", "Dispute resolution", "30-day warranty"],
      },
    },
  ],
};

export const BUSINESS_AUDITED_SUITE: AuditedSuiteSectionCopy = {
  eyebrow: {
    en: "COMPLETE BUSINESS MODULE SUITE",
    hi: "संपूर्ण बिज़नेस मॉड्यूल सूट",
    hinglish: "COMPLETE BUSINESS MODULE SUITE",
  },
  heading: {
    en: "Every Storefront & Commerce Feature",
    hi: "दुकान और बिक्री की हर सुविधा",
    hinglish: "Local Business app ke saare features",
  },
  subheading: { en: "", hi: "", hinglish: "" },
  items: [
    {
      id: "biz-wizard",
      icon: Sparkles,
      title: {
        en: "Add Product Wizard",
        hi: "प्रोडक्ट लिस्टिंग विज़ार्ड",
        hinglish: "Add Product Wizard",
      },
      bullets: {
        en: ["Guided item upload", "Multi-photo slider", "Live card preview"],
        hi: ["आसान आइटम जोड़ें", "मल्टी-फ़ोटो स्लाइडर", "लाइव कार्ड प्रीव्यू"],
        hinglish: ["Guided item upload", "Photo gallery slider", "Publish preview"],
      },
    },
    {
      id: "biz-pricing",
      icon: IndianRupee,
      title: {
        en: "Price & Variant Sheet",
        hi: "दाम व पैक वेरिएंट",
        hinglish: "Price & Variant Sheet",
      },
      bullets: {
        en: ["Pack sizes & MRP", "Store discount control", "Private profit margin"],
        hi: ["पैक साइज व MRP", "छूट नियंत्रण", "निजी मुनाफ़ा दृश्य"],
        hinglish: ["Pack sizes & MRP", "Instant discounts", "Owner margin view"],
      },
    },
    {
      id: "biz-inventory",
      icon: Package,
      title: {
        en: "Inventory & Stock",
        hi: "स्टॉक और अलर्ट",
        hinglish: "Inventory & Stock",
      },
      bullets: {
        en: ["Live item stock count", "Low-stock warnings", "1-tap publish toggle"],
        hi: ["लाइव स्टॉक गिनती", "कम स्टॉक अलर्ट", "1-टैप ऑन/ऑफ़"],
        hinglish: ["Live stock count", "Low-stock alerts", "1-tap item toggle"],
      },
    },
    {
      id: "biz-checkout",
      icon: CreditCard,
      title: {
        en: "Razorpay + COD Checkout",
        hi: "ऑनलाइन व कैश पेमेंट",
        hinglish: "Razorpay + COD Checkout",
      },
      bullets: {
        en: ["UPI, Card via Razorpay", "Cash on Delivery", "Quick store pickup"],
        hi: ["UPI व कार्ड पेमेंट", "कैश ऑन डिलीवरी", "दुकान से पिकअप"],
        hinglish: ["Razorpay UPI/Card", "Cash on Delivery", "Counter pickup"],
      },
    },
    {
      id: "biz-cart",
      icon: ShoppingCart,
      title: {
        en: "Cart & Order Tracker",
        hi: "कार्ट व ऑर्डर ट्रैकिंग",
        hinglish: "Cart & Order Tracker",
      },
      bullets: {
        en: ["Saved street addresses", "Live order status", "Easy repeat orders"],
        hi: ["सेव्ड घर पते", "लाइव ऑर्डर स्थिति", "आसान रिपीट ऑर्डर"],
        hinglish: ["Saved flat address", "Live order status", "Fast repeat buy"],
      },
    },
    {
      id: "biz-offers",
      icon: Tag,
      title: {
        en: "Offers & Coupons",
        hi: "ऑफ़र व कूपन कोड",
        hinglish: "Offers & Coupons",
      },
      bullets: {
        en: ["Monthly store deals", "1-tap copy coupons", "Festive banners"],
        hi: ["मासिक दुकान ऑफ़र", "1-टैप कूपन कोड", "त्योहारी छूट"],
        hinglish: ["Storewide discounts", "Copy promo codes", "Monthly campaigns"],
      },
    },
    {
      id: "biz-leads",
      icon: MessageSquare,
      title: {
        en: "Enquiries & Leads CRM",
        hi: "ग्राहक लीड्स व पूछताछ",
        hinglish: "Enquiries & Leads CRM",
      },
      bullets: {
        en: ["Custom item requests", "Call / Chat / WhatsApp", "Lead conversion log"],
        hi: ["सीधी सामान पूछताछ", "कॉल / चैट / WhatsApp", "लीड ट्रैकिंग"],
        hinglish: ["Buyer enquiries", "Call / Chat / WhatsApp", "Lead follow-up"],
      },
    },
    {
      id: "biz-customers",
      icon: Users,
      title: {
        en: "Customers & Saved Shops",
        hi: "ग्राहक व पसंदीदा दुकान",
        hinglish: "Customers & Bookmarks",
      },
      bullets: {
        en: ["Loyal buyer directory", "Saved favourite stores", "Recently viewed list"],
        hi: ["नियमित ग्राहक सूची", "पसंदीदा दुकान सेव", "हालिया देखी दुकान"],
        hinglish: ["Regular customer list", "Saved favourites", "Recently viewed"],
      },
    },
    {
      id: "biz-geomap",
      icon: Map,
      title: {
        en: "Geo Map & Radius",
        hi: "लाइव मैप व दायरा",
        hinglish: "Geo Map & Radius",
      },
      bullets: {
        en: ["Interactive map pins", "2 km–25 km delivery", "Open Now shop filter"],
        hi: ["इंटरैक्टिव मैप पिन", "2–25 किमी डिलीवरी", "अभी खुली दुकान फ़िल्टर"],
        hinglish: ["Map pin discovery", "2–25 km delivery", "Open Now filter"],
      },
    },
    {
      id: "biz-timings",
      icon: Clock,
      title: {
        en: "Store Timings Picker",
        hi: "दुकान खुलने का समय",
        hinglish: "Store Timings Picker",
      },
      bullets: {
        en: ["Day-wise open hours", "Live Open/Closed badge", "Break hour support"],
        hi: ["दिन के हिसाब से समय", "लाइव खुला/बंद बैज", "ब्रेक समय विकल्प"],
        hinglish: ["Daily timings picker", "Live Open badge", "Holiday schedule"],
      },
    },
    {
      id: "biz-kyc",
      icon: Crown,
      title: {
        en: "KYC & Featured Plans",
        hi: "KYC व फ़ीचर्ड प्लान",
        hinglish: "KYC & Featured Plans",
      },
      bullets: {
        en: ["Verified shop badge", "Featured top slots", "Growth plan tiers"],
        hi: ["सत्यापित दुकान बैज", "टॉप फ़ीचर्ड स्लॉट", "सब्सक्रिप्शन प्लान"],
        hinglish: ["Business KYC shield", "Featured spotlight", "Subscription tiers"],
      },
    },
    {
      id: "biz-analytics",
      icon: BarChart3,
      title: {
        en: "Shop Growth Analytics",
        hi: "दुकान ग्रोथ एनालिटिक्स",
        hinglish: "Shop Growth Analytics",
      },
      bullets: {
        en: ["Daily shop views", "Top searched products", "Revenue trend insights"],
        hi: ["दैनिक दुकान व्यू", "ट्रेंडिंग सामान मांग", "बिक्री रिपोर्ट"],
        hinglish: ["Storefront views", "Trending searches", "Sales & growth metrics"],
      },
    },
  ],
};

export const SOCIETY_AUDITED_SUITE: AuditedSuiteSectionCopy = {
  eyebrow: {
    en: "COMPLETE SOCIETY & PARKING SUITE",
    hi: "संपूर्ण सोसाइटी व पार्किंग सूट",
    hinglish: "COMPLETE SOCIETY & PARKING SUITE",
  },
  heading: {
    en: "Every Gate, Committee & Parking Feature",
    hi: "गेट सुरक्षा, कमेटी व पार्किंग की हर सुविधा",
    hinglish: "Society, Guard aur Smart Parking ke saare tools",
  },
  subheading: { en: "", hi: "", hinglish: "" },
  items: [
    {
      id: "soc-guard",
      icon: ShieldAlert,
      title: {
        en: "Guard Security Console",
        hi: "गार्ड सुरक्षा कंसोल",
        hinglish: "Guard Gate Console",
      },
      bullets: {
        en: ["Guest & cab check-in", "Delivery logs", "Resident phone alerts"],
        hi: ["मेहमान व कैब एंट्री", "डिलीवरी रिकॉर्ड", "निवासी फ़ोन अलर्ट"],
        hinglish: ["Guest & cab entry", "Delivery gate logs", "1-tap flat alert"],
      },
    },
    {
      id: "soc-ops",
      icon: LayoutGrid,
      title: {
        en: "Society Operations Hub",
        hi: "सोसाइटी संचालन केंद्र",
        hinglish: "Society Operations Hub",
      },
      bullets: {
        en: ["Guards on duty status", "Flat join approvals", "Unified RWA shortcuts"],
        hi: ["ड्यूटी गार्ड स्थिति", "फ़्लैट सदस्य स्वीकृति", "सभी RWA टूल्स एक साथ"],
        hinglish: ["Live guard roster", "Member approvals", "All RWA quick actions"],
      },
    },
    {
      id: "soc-committees",
      icon: Users,
      title: {
        en: "Committee Workspaces",
        hi: "कमेटी कार्यक्षेत्र",
        hinglish: "Committee Workspaces",
      },
      bullets: {
        en: ["Safety & Cultural teams", "Role-scoped invites", "Delegated permissions"],
        hi: ["सुरक्षा व कल्चरल टीम", "सदस्य आमंत्रण", "सीमित एडमिन अधिकार"],
        hinglish: ["Custom committee builder", "Role invites", "Scoped permissions"],
      },
    },
    {
      id: "soc-guest-parking",
      icon: Car,
      title: {
        en: "Pre-Book Guest Parking",
        hi: "गेस्ट पार्किंग प्री-बुकिंग",
        hinglish: "Pre-Book Guest Parking",
      },
      bullets: {
        en: ["Reserve visitor bay", "Instant guard check-in", "Time-slot validity"],
        hi: ["विज़िटर बे रिज़र्व", "गेट पर तुरंत प्रवेश", "समय सीमा नियंत्रण"],
        hinglish: ["Reserve guest bay", "Fast gate check-in", "Slot time tracking"],
      },
    },
    {
      id: "soc-slot-grid",
      icon: Building2,
      title: {
        en: "Visual Parking Slot Grid",
        hi: "विज़ुअल पार्किंग ग्रिड",
        hinglish: "Parking Areas & Slot Grid",
      },
      bullets: {
        en: ["Tower & basement bays", "EV charging spots", "Color status badges"],
        hi: ["टावर व बेसमेंट स्लॉट", "EV चार्जिंग जगह", "रंगीन स्थिति बैज"],
        hinglish: ["Tower/basement grid", "EV bay tracking", "Clear status badges"],
      },
    },
    {
      id: "soc-reassign",
      icon: ArrowLeftRight,
      title: {
        en: "Allocate & Reassign Bays",
        hi: "पार्किंग आवंटन व बदलाव",
        hinglish: "Allocate & Reassign Bays",
      },
      bullets: {
        en: ["Flat vehicle registry", "Swap / release slots", "Owner plate search"],
        hi: ["वाहन रजिस्ट्री", "स्लॉट बदलाव / रिलीज़", "गाड़ी नंबर से खोज"],
        hinglish: ["Vehicle plate registry", "Swap / release slot", "Instant vehicle lookup"],
      },
    },
    {
      id: "soc-violations",
      icon: AlertTriangle,
      title: {
        en: "Parking Violations & Logs",
        hi: "पार्किंग नियम व इतिहास",
        hinglish: "Violations & Audit Logs",
      },
      bullets: {
        en: ["Report wrong parking", "Mismatch alerts", "Full history audit"],
        hi: ["गलत पार्किंग रिपोर्ट", "स्लॉट मिसमैच अलर्ट", "पूरा इतिहास लॉग"],
        hinglish: ["Report wrong parking", "Mismatch alerts", "Complete bay history"],
      },
    },
    {
      id: "soc-provider-req",
      icon: BadgeCheck,
      title: {
        en: "Helper & Tech Entry Pass",
        hi: "हेल्पर व कारीगर पास",
        hinglish: "Helper & Tech Passes",
      },
      bullets: {
        en: ["Review KYC tech request", "One-tap gate approval", "Daily helper logs"],
        hi: ["KYC कारीगर जांच", "एक टैप गेट स्वीकृति", "दैनिक स्टाफ़ लॉग"],
        hinglish: ["Approve tech requests", "One-tap gate access", "Verified helper pass"],
      },
    },
    {
      id: "soc-notices",
      icon: Megaphone,
      title: {
        en: "Notices & Announcements",
        hi: "आधिकारिक सूचना पट्ट",
        hinglish: "Notices & Circulars",
      },
      bullets: {
        en: ["Pinned RWA circulars", "Zero chat clutter", "Instant flat alerts"],
        hi: ["पिन किए RWA नोटिस", "साफ़ अलग बोर्ड", "सभी फ़्लैट तक अलर्ट"],
        hinglish: ["Pinned RWA notices", "Zero WhatsApp clutter", "Push notifications"],
      },
    },
    {
      id: "soc-documents",
      icon: FolderOpen,
      title: {
        en: "Society Documents Vault",
        hi: "सोसाइटी दस्तावेज़ वॉल्ट",
        hinglish: "Documents Vault",
      },
      bullets: {
        en: ["Bye-laws & AGM PDFs", "Vendor contracts", "Member-only access"],
        hi: ["नियम व AGM PDF", "वेंडर अनुबंध", "केवल सदस्य एक्सेस"],
        hinglish: ["Bye-laws & AGM files", "Vendor contracts", "Flat-member access"],
      },
    },
    {
      id: "soc-emergency",
      icon: PhoneCall,
      title: {
        en: "Emergency & Gate SOS",
        hi: "इमरजेंसी व गेट संपर्क",
        hinglish: "Emergency Contacts",
      },
      bullets: {
        en: ["Main gate guard call", "Lift & fire numbers", "1-tap SOS directory"],
        hi: ["मेन गेट गार्ड कॉल", "लिफ़्ट व फ़ायर नंबर", "1-टैप SOS सूची"],
        hinglish: ["1-tap guard booth", "Lift & medical help", "Verified SOS directory"],
      },
    },
    {
      id: "soc-complaints",
      icon: ClipboardCheck,
      title: {
        en: "Helpdesk & Worker Assign",
        hi: "शिकायत व कारीगर असाइन",
        hinglish: "Complaints & Worker Assign",
      },
      bullets: {
        en: ["Category ticket raise", "Assign checked worker", "Track until closure"],
        hi: ["श्रेणीवार शिकायत दर्ज", "सत्यापित कारीगर असाइन", "समाधान तक ट्रैकिंग"],
        hinglish: ["Easy issue raise", "Assign verified pro", "Live resolution status"],
      },
    },
  ],
};

export const CROSS_APP_AUDITED_SUITE: AuditedSuiteSectionCopy = {
  eyebrow: {
    en: "SHARED CORE FLUTTER MODULES",
    hi: "पूरे ऐप के साझा कोर मॉड्यूल्स",
    hinglish: "SHARED CORE FLUTTER MODULES",
  },
  heading: {
    en: "Connected Everyday Features Across Roles",
    hi: "हर भूमिका को जोड़ने वाली रोज़मर्रा सुविधाएं",
    hinglish: "Har Role Mein Built Everyday Tools",
  },
  subheading: { en: "", hi: "", hinglish: "" },
  items: [
    {
      id: "core-voice-chat",
      icon: Mic,
      title: {
        en: "Voice, Camera & Media Chat",
        hi: "वॉइस, कैमरा व वीडियो चैट",
        hinglish: "Voice & Media Chat",
      },
      bullets: {
        en: ["Voice note recorder", "Photo & video share", "Privacy without phone no."],
        hi: ["वॉइस नोट रिकॉर्डिंग", "फ़ोटो व वीडियो शेयर", "बिना नंबर शेयर चैट"],
        hinglish: ["Voice note messages", "Camera & video share", "Private 1:1 & groups"],
      },
    },
    {
      id: "core-polls",
      icon: Vote,
      title: {
        en: "Groups, Polls & Shared Files",
        hi: "ग्रुप्स, पोल व फ़ाइल शेयर",
        hinglish: "Groups, Polls & Docs",
      },
      bullets: {
        en: ["Community voting polls", "Photo gallery view", "Group join approvals"],
        hi: ["कम्युनिटी पोल वोटिंग", "ग्रुप फ़ोटो गैलरी", "सदस्य जॉइन अनुरोध"],
        hinglish: ["Live community polls", "Group media gallery", "Admin join approval"],
      },
    },
    {
      id: "core-events",
      icon: Calendar,
      title: {
        en: "Events, Invites & RSVPs",
        hi: "इवेंट्स, निमंत्रण व RSVP",
        hinglish: "Events & RSVPs",
      },
      bullets: {
        en: ["Create mohalla events", "Invite nearby friends", "Participant count list"],
        hi: ["मोहल्ला इवेंट बनाएं", "पड़ोसियों को निमंत्रण", "प्रतिभागी सूची देखें"],
        hinglish: ["Mohalla events sheet", "Friend invites", "Participant tracker"],
      },
    },
    {
      id: "core-guest",
      icon: Compass,
      title: {
        en: "Public Guest Browse Mode",
        hi: "लॉगिन बिना पब्लिक खोज",
        hinglish: "Guest Browse Mode",
      },
      bullets: {
        en: ["Browse before login", "Save public favourites", "Recently viewed items"],
        hi: ["लॉगिन से पहले देखें", "पसंदीदा सेव करें", "हालिया देखी सूची"],
        hinglish: ["Explore pre-login", "Save favourites", "Recently viewed history"],
      },
    },
    {
      id: "core-address",
      icon: Home,
      title: {
        en: "Multi-Address & Role Switch",
        hi: "मल्टी-पता व रोल स्विच",
        hinglish: "Address & Role Switch",
      },
      bullets: {
        en: ["Save home & flat pins", "1-tap role switcher", "RBAC route safety"],
        hi: ["कई घर व फ़्लैट पते", "1-टैप रोल स्विचर", "सुरक्षित भूमिका एक्सेस"],
        hinglish: ["Saved street addresses", "Switch roles anytime", "Scoped RBAC guards"],
      },
    },
    {
      id: "core-alerts",
      icon: BellRing,
      title: {
        en: "Role-Scoped Alerts Hub",
        hi: "रोल-आधारित स्मार्ट अलर्ट",
        hinglish: "Role-Scoped Alerts",
      },
      bullets: {
        en: ["Order & booking alerts", "Gate visitor knocks", "Socket.IO instant push"],
        hi: ["ऑर्डर व बुकिंग अलर्ट", "गेट विज़िटर नोटिफ़िकेशन", "तुरंत लाइव अपडेट"],
        hinglish: ["Order & slot updates", "Gate knock alerts", "Real-time Socket.IO"],
      },
    },
    {
      id: "core-feed",
      icon: HeartHandshake,
      title: {
        en: "Geo Feed & Local Directory",
        hi: "मोहल्ला फ़ीड व डायरेक्टरी",
        hinglish: "Geo Feed & Directory",
      },
      bullets: {
        en: ["Local updates & posts", "Follow trusted neighbours", "Area search directory"],
        hi: ["स्थानीय पोस्ट व समाचार", "पड़ोसियों से जुड़ाव", "एरिया डायरेक्टरी खोज"],
        hinglish: ["Geo-fenced posts", "Follow neighbours", "Local people directory"],
      },
    },
    {
      id: "core-lang",
      icon: Languages,
      title: {
        en: "3-Language Everyday UI",
        hi: "3-भाषा सरल इंटरफ़ेस",
        hinglish: "English, Hindi & Hinglish",
      },
      bullets: {
        en: ["English, हिन्दी, Hinglish", "Clear elder-friendly font", "Low-clutter workflows"],
        hi: ["अंग्रेज़ी, हिन्दी, हिंग्लिश", "बड़ों के लिए साफ़ UI", "आसान नेविगेशन"],
        hinglish: ["EN / HI / Hinglish", "Elder-friendly clear UI", "Instant switching"],
      },
    },
  ],
};
