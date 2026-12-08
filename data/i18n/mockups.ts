import type { Locale } from "@/data/i18n/types";
import type { ShowcaseTabId } from "@/components/mockups/DashboardMockup";

export interface ShowcaseTabCopy {
  id: ShowcaseTabId;
  label: string;
  headline: string;
  description: string;
  href: string;
}

const SHOWCASE_TABS_I18N: Record<Locale, ShowcaseTabCopy[]> = {
  en: [
    {
      id: "resident-app",
      label: "Resident App",
      headline: "Unified Home Dashboard for Daily Neighbourhood Living",
      description:
        "Quick access to saved locality pins, nearby stores, active bookings with Doorstep PIN, and society circulars.",
      href: "/solutions/residents",
    },
    {
      id: "local-marketplace",
      label: "Local Marketplace",
      headline: "Pin-Matched Local Storefronts & Dynamic Variants",
      description:
        "Explore nearby shops, pick exact product variants, and choose doorstep delivery or store pickup with Razorpay or COD.",
      href: "/solutions/residents",
    },
    {
      id: "home-services",
      label: "Home Services",
      headline: "Transparent Packages, Slot Selection & Safety PIN",
      description:
        "Select vetted technicians, view packages and add-ons, lock an open time slot, and verify arrival with a 4-digit PIN.",
      href: "/solutions/service-partners",
    },
    {
      id: "community",
      label: "Community",
      headline: "Geo-Fenced Neighbourhood Feed, Events & Real-Time Chat",
      description:
        "Connect with neighbours, RSVP to local events, join interest circles, and message 1:1 without sharing raw phone numbers.",
      href: "/solutions/residents",
    },
    {
      id: "society-management",
      label: "Society Management",
      headline: "Admin, Resident, Committee & Guard Workspaces",
      description:
        "Manage resident approvals, polls, helpdesk SLAs, multi-gate visitor logs, guard shifts, and smart parking slot grids.",
      href: "/solutions/societies",
    },
    {
      id: "business-dashboard",
      label: "Business Dashboard",
      headline: "6-Step Merchant Onboarding, 7-Step Catalog & Analytics",
      description:
        "Configure two-layer KYC, delivery pins, variant matrices with GST/bulk tiers, offers, orders, and customer enquiries.",
      href: "/solutions/businesses",
    },
    {
      id: "provider-dashboard",
      label: "Provider Dashboard",
      headline: "Individual & Agency Scheduling, Bookings & Payouts",
      description:
        "Set working hours, lunch breaks, booking capacity, society access approvals, and verify jobs via Doorstep PIN.",
      href: "/solutions/service-partners",
    },
    {
      id: "admin-portal",
      label: "Admin Portal",
      headline: "Next.js Super Admin & Platform Governance",
      description:
        "Govern two-layer KYC approvals, normalized location masters, RBAC/PBAC access rules, moderation, and audit trails.",
      href: "/platform",
    },
  ],
  hi: [
    {
      id: "resident-app",
      label: "निवासी ऐप",
      headline: "दैनिक मोहल्ला जीवन के लिए एकीकृत होम डैशबोर्ड",
      description:
        "सेव लोकेशन पिन, नज़दीकी दुकानों, डोरस्टेप PIN बुकिंग और सोसाइटी नोटिस तक तुरंत पहुँच।",
      href: "/solutions/residents",
    },
    {
      id: "local-marketplace",
      label: "लोकल मार्केटप्लेस",
      headline: "पिन-आधारित स्थानीय स्टोरफ्रंट और डायनामिक वेरिएंट्स",
      description:
        "नज़दीकी दुकानें देखें, सटीक पैक वेरिएंट चुनें और Razorpay या COD से डिलीवरी/पिकअप मँगवाएँ।",
      href: "/solutions/residents",
    },
    {
      id: "home-services",
      label: "होम सर्विसेज़",
      headline: "पारदर्शी पैकेज, स्लॉट चयन और सेफ़्टी PIN",
      description:
        "सत्यापित तकनीशियन चुनें, पैकेज व ऐड-ऑन देखें, समय स्लॉट लॉक करें और 4-अंकों के PIN से आगमन सत्यापित करें।",
      href: "/solutions/service-partners",
    },
    {
      id: "community",
      label: "कम्युनिटी",
      headline: "मोहल्ला फ़ीड, इवेंट्स और रीयल-टाइम चैट",
      description:
        "पड़ोसियों से जुड़ें, स्थानीय इवेंट्स में RSVP करें, समूहों में भाग लें और निजी नंबर दिखाए बिना 1:1 चैट करें।",
      href: "/solutions/residents",
    },
    {
      id: "society-management",
      label: "सोसाइटी प्रबंधन",
      headline: "एडमिन, निवासी, कमेटी और गार्ड वर्कस्पेस",
      description:
        "निवासी अनुमोदन, मतदान, हेल्पडेस्क SLA, मल्टी-गेट विज़िटर लॉग, गार्ड शिफ़्ट और स्मार्ट पार्किंग ग्रिड चलाएँ।",
      href: "/solutions/societies",
    },
    {
      id: "business-dashboard",
      label: "बिज़नेस डैशबोर्ड",
      headline: "6-चरणीय ऑनबोर्डिंग, 7-चरणीय कैटलॉग और एनालिटिक्स",
      description:
        "दो-स्तरीय KYC, डिलीवरी पिन, GST/बल्क वेरिएंट मैट्रिक्स, ऑफ़र, ऑर्डर और ग्राहक पूछताछ प्रबंधित करें।",
      href: "/solutions/businesses",
    },
    {
      id: "provider-dashboard",
      label: "प्रोवाइडर डैशबोर्ड",
      headline: "व्यक्तिगत और एजेंसी शेड्यूलिंग, बुकिंग व पेआउट",
      description:
        "कार्य घंटे, लंच ब्रेक, बुकिंग क्षमता, सोसाइटी प्रवेश स्वीकृति सेट करें और डोरस्टेप PIN से कार्य पूरा करें।",
      href: "/solutions/service-partners",
    },
    {
      id: "admin-portal",
      label: "एडमिन पोर्टल",
      headline: "Next.js सुपर एडमिन और प्लेटफ़ॉर्म गवर्नेंस",
      description:
        "दो-स्तरीय KYC अनुमोदन, लोकेशन मास्टर, RBAC/PBAC सुरक्षा नियम, मॉडरेशन और ऑडिट लॉग सँभालें।",
      href: "/platform",
    },
  ],
  hinglish: [
    {
      id: "resident-app",
      label: "Resident App",
      headline: "Daily Mohalla Living Ke Liye Unified Home Dashboard",
      description:
        "Saved locality pins, nearby shops, Doorstep PIN wali active bookings aur society circulars tak ek-tap access.",
      href: "/solutions/residents",
    },
    {
      id: "local-marketplace",
      label: "Local Marketplace",
      headline: "Pin-Matched Local Storefronts & Dynamic Variants",
      description:
        "Aas-paas ki shops explore karein, exact pack variants chunein aur Razorpay ya COD se delivery/pickup order karein.",
      href: "/solutions/residents",
    },
    {
      id: "home-services",
      label: "Home Services",
      headline: "Clear Packages, Slot Selection & Safety PIN",
      description:
        "Verified technicians chunein, packages aur add-ons dekhein, open slot lock karein aur 4-digit PIN se arrival verify karein.",
      href: "/solutions/service-partners",
    },
    {
      id: "community",
      label: "Community",
      headline: "Geo-Fenced Mohalla Feed, Events & Real-Time Chat",
      description:
        "Padosiyon se connect karein, local events par RSVP karein, interest groups join karein aur bina number share kiye 1:1 chat karein.",
      href: "/solutions/residents",
    },
    {
      id: "society-management",
      label: "Society Management",
      headline: "Admin, Resident, Committee & Guard Workspaces",
      description:
        "Resident approvals, polls, helpdesk SLAs, multi-gate visitor logs, guard shifts aur smart parking grid ek saath chalayein.",
      href: "/solutions/societies",
    },
    {
      id: "business-dashboard",
      label: "Business Dashboard",
      headline: "6-Step Merchant Onboarding, 7-Step Catalog & Analytics",
      description:
        "Two-layer KYC, delivery pins, GST/bulk variant matrix, offers, local orders aur customer enquiries manage karein.",
      href: "/solutions/businesses",
    },
    {
      id: "provider-dashboard",
      label: "Provider Dashboard",
      headline: "Individual & Agency Scheduling, Bookings & Payouts",
      description:
        "Working hours, lunch breaks, booking capacity, society access approvals set karein aur Doorstep PIN se jobs complete karein.",
      href: "/solutions/service-partners",
    },
    {
      id: "admin-portal",
      label: "Admin Portal",
      headline: "Next.js Super Admin & Platform Governance",
      description:
        "Two-layer KYC approvals, location masters, RBAC/PBAC rules, content moderation aur audit trails govern karein.",
      href: "/platform",
    },
  ],
};

export function getShowcaseTabs(locale: Locale): ShowcaseTabCopy[] {
  return SHOWCASE_TABS_I18N[locale];
}

export interface MockupCopyDictionary {
  illustrativeBadge: string;
  resident: {
    frameTitle: string;
    frameSubtitle: string;
    modes: { id: "home" | "marketplace" | "services" | "community"; label: string }[];
    flatPin: string;
    searchPlaceholder: string;
    quickTiles: string[];
    societyNoticeTitle: string;
    pinned: string;
    noticeText: string;
    activeBooking: string;
    bookingSub: string;
    nearbyStoresHeading: string;
    stores: { shop: string; mode: string }[];
    sampleStoreName: string;
    sampleStoreMeta: string;
    productTitle: string;
    variants: string[];
    fulfillmentHeading: string;
    homeDelivery: string;
    storePickup: string;
    selectedLabel: string;
    deliverySelected: string;
    pickupSelected: string;
    serviceTitle: string;
    societyApproved: string;
    serviceSub: string;
    availableSlotsHeading: string;
    safetyPinTitle: string;
    safetyPinSubPrefix: string;
    eventBadge: string;
    eventTime: string;
    eventTitle: string;
    rsvpDone: string;
    rsvpCta: string;
    chatTitle: string;
    chatSender: string;
    chatMsg1: string;
    chatMsg2: string;
    workflowEyebrow: string;
    modeHeadlines: Record<"home" | "marketplace" | "services" | "community", string>;
    modeDescriptions: Record<"home" | "marketplace" | "services" | "community", string>;
    highlights: { title: string; detail: string }[];
  };
  business: {
    frameTitle: string;
    frameSubtitle: string;
    tabs: { id: "catalog" | "onboarding" | "orders"; label: string }[];
    kycVerifiedBadge: string;
    wizardTitle: string;
    productSteps: string[];
    editingTag: string;
    nextTag: string;
    stepPreviewPrefix: string;
    stepPreviewTitle: string;
    tableHeaders: string[];
    rows: { sku: string; rate: string; gst: string; bulk: string; stock: string }[];
    sampleNotePrefix: string;
    onboardingTitle: string;
    onboardingSteps: { step: string; label: string; status: string }[];
    coverageEyebrow: string;
    coverageTitle: string;
    coverageDesc: string;
    coverageRadiusLabel: string;
    coverageRadiusValue: string;
    coverageTags: string[];
    ordersHeading: string;
    sampleOrders: { id: string; type: string; pay: string; state: string }[];
    enquiriesHeading: string;
    enquiryTitle: string;
    enquiryDesc: string;
    enquiryLink: string;
    analyticsHeading: string;
    analyticsCards: { title: string; desc: string }[];
  };
  provider: {
    frameTitle: string;
    frameSubtitle: string;
    tabs: { id: "bookings" | "schedule" | "profile"; label: string }[];
    agencyBadge: string;
    bookingRef: string;
    bookingTitle: string;
    bookingSub: string;
    bookingStages: string[];
    pinTitle: string;
    pinDesc: string;
    pinVerifiedBtn: string;
    pinVerifyCta: string;
    payoutTitle: string;
    payoutRows: { label: string; value: string }[];
    scheduleTitle: string;
    scheduleRows: { label: string; value: string }[];
    slotsTitle: string;
    sampleSlots: { time: string; state: string }[];
    onboardingTitle: string;
    onboardingSteps: string[];
    societyAccessTitle: string;
    societyAccessDesc: string;
    societyRows: { society: string; status: string }[];
  };
  society: {
    frameTitle: string;
    frameSubtitle: string;
    tabs: { id: "admin" | "resident" | "committee" | "guard"; label: string }[];
    rbacPill: string;
    adminQueueTitle: string;
    adminScope: string;
    adminQueueItems: { title: string; meta: string; tag: string }[];
    parkingTitle: string;
    parkingArea: string;
    slotTypes: { resident: string; guest: string };
    slotVehicles: { occ1: string; occ2: string; res2h: string; avail: string; mismatch: string };
    selectedSlotPrefix: string;
    auditTrackedSuffix: string;
    pollTitle: string;
    pollQuestion: string;
    pollOptions: { id: "optionA" | "optionB"; label: string }[];
    emergencyTitle: string;
    residentRows: { label: string; value: string }[];
    committeeCards: { title: string; body: string }[];
    guardGatesTitle: string;
    gates: string[];
    activeDutyPrefix: string;
    shiftDetails: string;
    liveGateQueuePrefix: string;
    gateQueueRows: { entry: string; type: string; state: string }[];
  };
  admin: {
    frameTitle: string;
    frameSubtitle: string;
    tabs: { id: "kyc" | "rbac" | "locations"; label: string }[];
    pendingKycTitle: string;
    kycRows: { name: string; layer: string; status: string }[];
    auditTitle: string;
    auditDesc: string;
    rbacTitle: string;
    rbacCards: { role: string; scope: string }[];
    locationsTitle: string;
    locationLevels: string[];
    locationsDesc: string;
  };
}

export const MOCKUP_COPY: Record<Locale, MockupCopyDictionary> = {
  en: {
    illustrativeBadge: "Illustrative Preview",
    resident: {
      frameTitle: "SmartGali Resident & Customer Super-App",
      frameSubtitle: "Illustrative Flutter mobile & companion flow · Pin-matched locality view",
      modes: [
        { id: "home", label: "Resident Home" },
        { id: "marketplace", label: "Local Marketplace" },
        { id: "services", label: "Home Services" },
        { id: "community", label: "Community & Chat" },
      ],
      flatPin: "Flat B-402 · Sample Sector Pin",
      searchPlaceholder: "Search nearby shops, electricians, notices...",
      quickTiles: ["Shops", "Services", "Society", "Events"],
      societyNoticeTitle: "Society Notice",
      pinned: "Pinned",
      noticeText: "Overhead tank maintenance scheduled Saturday 10 AM – 1 PM",
      activeBooking: "Active Service Booking",
      bookingSub: "AC Split Servicing · Status: On the Way",
      nearbyStoresHeading: "Nearby Pin-Matched Stores",
      stores: [
        { shop: "Sample Kirana Mart", mode: "Delivery · Pickup" },
        { shop: "Local Hardware & Electrical", mode: "Same-Day Slot" },
      ],
      sampleStoreName: "Sample Neighbourhood Store",
      sampleStoreMeta: "Verified Merchant · Within 2 km radius",
      productTitle: "Whole Wheat Atta — Select Variant",
      variants: ["1 kg Pack", "5 kg Pack", "10 kg Bulk"],
      fulfillmentHeading: "Fulfillment Mode",
      homeDelivery: "Home Delivery",
      storePickup: "Store Pickup",
      selectedLabel: "Selected:",
      deliverySelected: "Doorstep delivery",
      pickupSelected: "Counter pickup",
      serviceTitle: "Split AC Foam-Jet Service",
      societyApproved: "Society Approved",
      serviceSub: "Base package + optional gas pressure check add-on",
      availableSlotsHeading: "Available Slots (Respects Lunch Break)",
      safetyPinTitle: "Doorstep Safety PIN",
      safetyPinSubPrefix: "Share at arrival for slot",
      eventBadge: "Neighbourhood Event",
      eventTime: "Sunday 7:30 AM",
      eventTitle: "Central Park Clean-Up & Plantation Drive",
      rsvpDone: "RSVP Confirmed ✓ (Tap to change)",
      rsvpCta: "RSVP Going",
      chatTitle: "Real-Time 1:1 & Group Chat",
      chatSender: "Merchant Chat:",
      chatMsg1: "Your 5 kg pack is ready for counter pickup.",
      chatMsg2: "On my way in 10 minutes, thanks!",
      workflowEyebrow: "Connected Resident Workflow",
      modeHeadlines: {
        home: "Unified Home Dashboard & Location Context",
        marketplace: "Hyperlocal Shops, Dynamic Variants & Flexible Fulfillment",
        services: "Slot-Controlled Home Services & 4-Digit Safety PIN",
        community: "Geo-Fenced Feed, Events RSVP & Real-Time Chat",
      },
      modeDescriptions: {
        home: "Residents switch saved addresses cleanly, view society circulars without WhatsApp clutter, track active bookings, and jump straight into local storefronts or services.",
        marketplace: "Interactive variant selectors let residents pick exact pack weights or models with transparent GST pricing and switch between doorstep delivery and express pickup.",
        services: "Available booking slots honor provider working hours, lunch breaks, and daily capacity. Every booking generates a unique 4-digit Doorstep Safety PIN.",
        community: "Join neighbourhood interest circles, RSVP to nearby events, and communicate 1:1 with local merchants or neighbours via Socket.IO without exposing raw phone numbers.",
      },
      highlights: [
        { title: "Location-Matched Discovery", detail: "Saved flat & locality pins filter eligible shops and services." },
        { title: "Order & Service Tracking", detail: "Real-time milestone updates via Socket.IO and push alerts." },
        { title: "Razorpay + COD Support", detail: "Choose digital checkout or Cash on Delivery per store policy." },
        { title: "Single Identity, Multiple Contexts", detail: "Commerce, repairs, social feed, and society gate tools unified." },
      ],
    },
    business: {
      frameTitle: "SmartGali Business Owner Partner Suite",
      frameSubtitle: "Illustrative Merchant Console · Storefront, 7-Step Wizard & Orders",
      tabs: [
        { id: "catalog", label: "7-Step Product & Variants" },
        { id: "onboarding", label: "6-Step Onboarding & 2-Layer KYC" },
        { id: "orders", label: "Orders, Leads & Analytics" },
      ],
      kycVerifiedBadge: "2-Layer KYC Verified (Demo)",
      wizardTitle: "Seven-Step Product Creation Wizard",
      productSteps: [
        "1. Category & Basics",
        "2. Media Gallery",
        "3. Category Specs",
        "4. Variant Matrix",
        "5. Pricing & GST",
        "6. Stock & Bulk",
        "7. Publish Check",
      ],
      editingTag: "Editing",
      nextTag: "Next",
      stepPreviewPrefix: "Step",
      stepPreviewTitle: "Basmati Grain Pack — Variant, GST & Bulk Pricing",
      tableHeaders: ["Variant SKU", "Retail Rate", "GST Slab", "Bulk Tier (5+)", "Stock"],
      rows: [
        { sku: "1 kg · Trial", rate: "₹145", gst: "5%", bulk: "₹135", stock: "Available" },
        { sku: "5 kg · Standard", rate: "₹680", gst: "5%", bulk: "₹640", stock: "Available" },
        { sku: "25 kg · Society Bag", rate: "₹3,150", gst: "5%", bulk: "₹2,980", stock: "In Stock" },
      ],
      sampleNotePrefix: "Sample illustrative SKU rates shown. Highlighted SKU:",
      onboardingTitle: "Six-Step Merchant Onboarding Pipeline",
      onboardingSteps: [
        { step: "01", label: "Business Identity & Category", status: "Completed" },
        { step: "02", label: "GST & Tax Registration Details", status: "Completed" },
        { step: "03", label: "Map Pin & Delivery Coverage", status: "Completed" },
        { step: "04", label: "Layer-1 Identity KYC Upload", status: "Verified" },
        { step: "05", label: "Layer-2 Business Document KYC", status: "Verified" },
        { step: "06", label: "Bank Account & UPI Settlement", status: "Active" },
      ],
      coverageEyebrow: "Map Pin & Delivery Coverage",
      coverageTitle: "Explicit Locality & Radius Control",
      coverageDesc:
        "Storefronts anchor their pickup location pin and define exact pincodes or delivery radius so local buyers only place serviceable orders.",
      coverageRadiusLabel: "Storefront Coverage Radius",
      coverageRadiusValue: "3.5 km (Illustrative)",
      coverageTags: ["Pin 800020", "Sector 14", "Main Market", "Pickup Counter Active"],
      ordersHeading: "Order Queue (Sample)",
      sampleOrders: [
        { id: "ORD-1042", type: "Store Pickup", pay: "Razorpay Paid", state: "Ready for Counter" },
        { id: "ORD-1043", type: "Home Delivery", pay: "COD", state: "Packing Items" },
      ],
      enquiriesHeading: "Customer Enquiries & Leads",
      enquiryTitle: "Bulk Society Event Enquiry",
      enquiryDesc: "Resident requested 25 kg pack quote for weekend community gathering.",
      enquiryLink: "Linked to 1:1 Merchant Chat",
      analyticsHeading: "Analytics & Repeat Buyers",
      analyticsCards: [
        { title: "Campaign & Offer Funnel", desc: "Tracks offer views, cart conversions, and repeat local households." },
        { title: "Repeat Customer Tagging", desc: "Highlights returning locality buyers for loyalty offers." },
      ],
    },
    provider: {
      frameTitle: "SmartGali Service Partner Console",
      frameSubtitle: "Illustrative Provider & Agency Workspace · Schedule, Doorstep PIN & Society Access",
      tabs: [
        { id: "bookings", label: "Booking Lifecycle & Safety PIN" },
        { id: "schedule", label: "Slots, Lunch Break & Capacity" },
        { id: "profile", label: "5-Step KYC & Society Access" },
      ],
      agencyBadge: "Individual / Agency Mode",
      bookingRef: "BOOKING #SG-SRV-DEMO",
      bookingTitle: "Electrical Panel Inspection + Switchboard Add-on",
      bookingSub: "Flat B-402 · Society Access Approved · Slot 11:00 AM",
      bookingStages: ["Requested", "Accepted", "Scheduled", "On the Way", "PIN Verified", "Completed"],
      pinTitle: "4-Digit Doorstep Safety PIN Verification",
      pinDesc: "Work begins only after entering the resident's on-screen PIN",
      pinVerifiedBtn: "PIN Verified ✓",
      pinVerifyCta: "Simulate PIN Handshake",
      payoutTitle: "Earnings & Payout Snapshot (Illustrative)",
      payoutRows: [
        { label: "Base Package Price Snapshot", value: "₹499" },
        { label: "Selected Add-on (MCB Check)", value: "₹150" },
        { label: "Settlement Mode", value: "Razorpay / COD Tracked" },
      ],
      scheduleTitle: "Working Hours, Lunch Break & Buffer Configuration",
      scheduleRows: [
        { label: "Active Shift Window", value: "09:00 AM – 07:00 PM" },
        { label: "Configured Lunch Break", value: "01:30 PM – 02:30 PM (Blocked)" },
        { label: "Travel / Turnaround Buffer", value: "30 mins between slots" },
        { label: "Daily Booking Capacity Cap", value: "Max 4 concurrent / daily slots" },
      ],
      slotsTitle: "Computed Resident Booking Slots (Sample Day)",
      sampleSlots: [
        { time: "09:30 AM", state: "Open" },
        { time: "11:00 AM", state: "Booked" },
        { time: "01:30 PM", state: "Lunch Break" },
        { time: "03:00 PM", state: "Open" },
      ],
      onboardingTitle: "5-Step Provider Onboarding & Two-Layer KYC",
      onboardingSteps: [
        "Step 1: Individual or Agency Identity Setup",
        "Step 2: Trade Category & Experience Scope",
        "Step 3: Coverage Cities, Localities & Service Radius",
        "Step 4: Portfolio Photos & Qualification Certificates",
        "Step 5: Two-Layer KYC Review & Activation",
      ],
      societyAccessTitle: "Society Service Access Approvals",
      societyAccessDesc:
        "Separate from public neighbourhood listings, RWA admins review and approve service providers for gated society entry.",
      societyRows: [
        { society: "Sample Heights RWA", status: "Approved for Resident Booking" },
        { society: "Green Park Enclave", status: "KYC Under Committee Review" },
      ],
    },
    society: {
      frameTitle: "SmartGali Society & RWA Operations Console",
      frameSubtitle: "Illustrative Role-Scoped Views · Admin, Resident, Committee & Gate Guard",
      tabs: [
        { id: "admin", label: "Admin View" },
        { id: "resident", label: "Resident View" },
        { id: "committee", label: "Committee View" },
        { id: "guard", label: "Guard Console" },
      ],
      rbacPill: "RBAC Enforced per Flat & Gate",
      adminQueueTitle: "Membership & Helpdesk SLA Queue",
      adminScope: "Admin Scope",
      adminQueueItems: [
        {
          title: "Flat B-402 Membership Verification",
          meta: "Owner occupancy request · Document attached",
          tag: "Pending Approval",
        },
        {
          title: "Complaint #CMP-204 · Basement Lighting",
          meta: "Assigned: Electrical Staff · SLA Target: 4 hrs",
          tag: "SLA Active",
        },
        {
          title: "Service Partner Entry Request",
          meta: "Verified Appliance Technician · 2-Layer KYC Cleared",
          tag: "Approve Access",
        },
      ],
      parkingTitle: "Smart Parking Slot Grid (Interactive)",
      parkingArea: "Area: Basement B1",
      slotTypes: { resident: "Resident", guest: "Guest Bay" },
      slotVehicles: {
        occ1: "BR01 · A-101",
        occ2: "BR01 · A-102",
        res2h: "Reserved 2h",
        avail: "Available",
        mismatch: "Slot Mismatch",
      },
      selectedSlotPrefix: "Selected Slot",
      auditTrackedSuffix: "Audit history tracked",
      pollTitle: "Society Poll & Voting (Duplicate-Vote Protected)",
      pollQuestion: "Preferred timing for Tower A & B solar inverter maintenance?",
      pollOptions: [
        { id: "optionA", label: "Saturday 10:00 AM – 12:00 PM" },
        { id: "optionB", label: "Sunday 03:00 PM – 05:00 PM" },
      ],
      emergencyTitle: "Emergency Directory & Resident Passes",
      residentRows: [
        { label: "Main Security Desk", value: "Pinned Directory" },
        { label: "Guest Parking Pass", value: "Reserve Slot V-04" },
        { label: "Registered Flat Vehicles", value: "2 Vehicles Linked" },
      ],
      committeeCards: [
        {
          title: "Committee Roles",
          body: "Manage President, Secretary, Treasurer, and wing representatives with last-admin protection.",
        },
        {
          title: "Document Vault",
          body: "Store AGM minutes, society bylaws, AMC contracts, and circulars under scoped member permissions.",
        },
        {
          title: "Circulars & Escalations",
          body: "Publish pinned announcements with expiry dates and review unresolved complaint SLAs.",
        },
      ],
      guardGatesTitle: "Multi-Gate Selection & Roster Shift",
      gates: ["Gate 1 · Main", "Gate 2 · Service", "Rear Gate"],
      activeDutyPrefix: "Active Duty:",
      shiftDetails: "Morning Shift (07:00 AM – 03:00 PM) · Handover synced",
      liveGateQueuePrefix: "Live Gate Entry & Helper Queue",
      gateQueueRows: [
        { entry: "Visitor · Guest for Flat A-201", type: "Visitor Check-In", state: "Resident Pinged" },
        { entry: "Parcel Delivery · Flat C-105", type: "Delivery / Vendor", state: "Leave at Gate" },
        { entry: "Domestic Staff · Morning Cook", type: "Verified Helper Pass", state: "Checked In" },
      ],
    },
    admin: {
      frameTitle: "SmartGali Super Admin & Governance Portal",
      frameSubtitle: "Illustrative Next.js Admin Portal · Two-Layer KYC, RBAC/PBAC & Location Masters",
      tabs: [
        { id: "kyc", label: "Two-Layer KYC Queue" },
        { id: "rbac", label: "RBAC & PBAC Access" },
        { id: "locations", label: "Location & Category Masters" },
      ],
      pendingKycTitle: "Pending Partner & Society Verification",
      kycRows: [
        { name: "Sample Kirana & Dairy Store", layer: "Layer 2: Trade Document", status: "Ready for Review" },
        { name: "SparkFix Electrical Agency", layer: "Layer 1 & 2: ID + License", status: "Under Review" },
        { name: "Sample Heights RWA", layer: "Society Registration Proof", status: "Verified" },
      ],
      auditTitle: "Governance Audit & Moderation",
      auditDesc:
        "Every KYC approval, listing moderation decision, complaint escalation, and permission update writes to immutable platform audit trails.",
      rbacTitle: "Role-Based & Permission-Based Access Matrix",
      rbacCards: [
        { role: "Super Admin", scope: "Platform Config, Audit Logs, KYC Approvals" },
        { role: "Moderator", scope: "Feed Reports, Listing Reviews, Appeals" },
        { role: "Society Admin", scope: "Member Approvals, Helpdesk SLAs, Parking" },
        { role: "Business Owner", scope: "Own Storefront, Variants, Orders, Leads" },
        { role: "Service Provider", scope: "Own Slots, Bookings, Doorstep PIN, Payouts" },
        { role: "Resident", scope: "Shopping, Bookings, Community, Society Feed" },
      ],
      locationsTitle: "Normalized Location Master Hierarchy",
      locationLevels: ["Country", "State", "City / District", "Locality / Sector", "Pincode"],
      locationsDesc:
        "Powers pin-based shop delivery matching, provider radius coverage, and locality-scoped community feeds.",
    },
  },

  hi: {
    illustrativeBadge: "उदाहरण प्रीव्यू",
    resident: {
      frameTitle: "SmartGali निवासी और ग्राहक सुपर-ऐप",
      frameSubtitle: "उदाहरण Flutter मोबाइल अनुभव · पिन-आधारित मोहल्ला दृश्य",
      modes: [
        { id: "home", label: "निवासी होम" },
        { id: "marketplace", label: "लोकल मार्केटप्लेस" },
        { id: "services", label: "होम सर्विसेज़" },
        { id: "community", label: "कम्युनिटी और चैट" },
      ],
      flatPin: "फ़्लैट B-402 · सैंपल सेक्टर पिन",
      searchPlaceholder: "नज़दीकी दुकानें, इलेक्ट्रिशियन, नोटिस खोजें...",
      quickTiles: ["दुकानें", "सेवाएँ", "सोसाइटी", "इवेंट्स"],
      societyNoticeTitle: "सोसाइटी नोटिस",
      pinned: "पिन किया गया",
      noticeText: "शनिवार सुबह 10 से दोपहर 1 बजे तक ओवरहेड टैंक सफ़ाई कार्य निर्धारित",
      activeBooking: "सक्रिय सर्विस बुकिंग",
      bookingSub: "स्प्लिट AC सर्विसिंग · स्थिति: रास्ते में",
      nearbyStoresHeading: "नज़दीकी पिन-मैच्ड दुकानें",
      stores: [
        { shop: "सैंपल किराना मार्ट", mode: "डिलीवरी · पिकअप" },
        { shop: "लोकल हार्डवेयर व इलेक्ट्रिकल", mode: "सेम-डे स्लॉट" },
      ],
      sampleStoreName: "सैंपल मोहल्ला स्टोर",
      sampleStoreMeta: "सत्यापित दुकान · 2 किमी दायरे में",
      productTitle: "साबुत गेहूँ आटा — वेरिएंट चुनें",
      variants: ["1 किग्रा पैक", "5 किग्रा पैक", "10 किग्रा बल्क"],
      fulfillmentHeading: "डिलीवरी / पिकअप विकल्प",
      homeDelivery: "होम डिलीवरी",
      storePickup: "स्टोर पिकअप",
      selectedLabel: "चयनित:",
      deliverySelected: "घर पर डिलीवरी",
      pickupSelected: "काउंटर से पिकअप",
      serviceTitle: "स्प्लिट AC फ़ोम-जेट सर्विस",
      societyApproved: "सोसाइटी स्वीकृत",
      serviceSub: "बेस पैकेज + वैकल्पिक गैस प्रेशर जांच ऐड-ऑन",
      availableSlotsHeading: "उपलब्ध स्लॉट (लंच ब्रेक छोड़कर)",
      safetyPinTitle: "डोरस्टेप सेफ़्टी PIN",
      safetyPinSubPrefix: "स्लॉट के आगमन पर साझा करें:",
      eventBadge: "मोहल्ला इवेंट",
      eventTime: "रविवार सुबह 7:30",
      eventTitle: "सेंट्रल पार्क सफ़ाई और पौधारोपण अभियान",
      rsvpDone: "RSVP पक्का ✓ (बदलने के लिए टैप करें)",
      rsvpCta: "RSVP जाएँगे",
      chatTitle: "रीयल-टाइम 1:1 और ग्रुप चैट",
      chatSender: "दुकानदार चैट:",
      chatMsg1: "आपका 5 किग्रा पैक काउंटर पिकअप के लिए तैयार है।",
      chatMsg2: "मैं 10 मिनट में आ रहा हूँ, धन्यवाद!",
      workflowEyebrow: "जुड़ा हुआ निवासी कार्यप्रवाह",
      modeHeadlines: {
        home: "एकीकृत होम डैशबोर्ड और लोकेशन संदर्भ",
        marketplace: "नज़दीकी दुकानें, डायनामिक वेरिएंट और लचीली डिलीवरी",
        services: "स्लॉट-नियंत्रित होम सर्विसेज़ और 4-अंकों का सेफ़्टी PIN",
        community: "मोहल्ला फ़ीड, इवेंट RSVP और रीयल-टाइम चैट",
      },
      modeDescriptions: {
        home: "निवासी आसानी से सेव पते बदलते हैं, बिना WhatsApp शोर के सोसाइटी नोटिस पढ़ते हैं, बुकिंग ट्रैक करते हैं और स्थानीय दुकानों से जुड़ते हैं।",
        marketplace: "इंटरैक्टिव वेरिएंट चयनकर्ता से स्पष्ट GST मूल्य के साथ सही पैक वजन चुनें और होम डिलीवरी या स्टोर पिकअप में से चुनें।",
        services: "उपलब्ध स्लॉट प्रोवाइडर के कार्य समय, लंच ब्रेक और दैनिक क्षमता का पालन करते हैं। हर बुकिंग पर 4-अंकों का सेफ़्टी PIN बनता है।",
        community: "मोहल्ले के समूहों में जुड़ें, स्थानीय कार्यक्रमों में RSVP करें और बिना निजी मोबाइल नंबर साझा किए 1:1 बात करें।",
      },
      highlights: [
        { title: "लोकेशन-आधारित खोज", detail: "सेव फ़्लैट और पिन केवल उपयुक्त दुकानें व सेवाएँ दिखाते हैं।" },
        { title: "ऑर्डर और सर्विस ट्रैकिंग", detail: "Socket.IO और पुश अलर्ट से रीयल-टाइम चरण अपडेट।" },
        { title: "Razorpay + COD समर्थन", detail: "दुकान नीति अनुसार ऑनलाइन या कैश ऑन डिलीवरी चुनें।" },
        { title: "एक पहचान, कई संदर्भ", detail: "खरीदारी, रिपेयर, सोशल फ़ीड और सोसाइटी टूल्स एक साथ।" },
      ],
    },
    business: {
      frameTitle: "SmartGali बिज़नेस पार्टनर सूट",
      frameSubtitle: "उदाहरण मर्चेंट कंसोल · स्टोरफ्रंट, 7-चरणीय विज़ार्ड और ऑर्डर",
      tabs: [
        { id: "catalog", label: "7-चरणीय उत्पाद व वेरिएंट" },
        { id: "onboarding", label: "6-चरणीय ऑनबोर्डिंग व KYC" },
        { id: "orders", label: "ऑर्डर, लीड्स व एनालिटिक्स" },
      ],
      kycVerifiedBadge: "2-स्तरीय KYC सत्यापित (डेमो)",
      wizardTitle: "7-चरणीय उत्पाद निर्माण विज़ार्ड",
      productSteps: [
        "1. श्रेणी व मूल विवरण",
        "2. मीडिया गैलरी",
        "3. श्रेणी विशेषताएँ",
        "4. वेरिएंट मैट्रिक्स",
        "5. मूल्य व GST",
        "6. स्टॉक व बल्क",
        "7. प्रकाशन जांच",
      ],
      editingTag: "संपादन",
      nextTag: "अगला",
      stepPreviewPrefix: "चरण",
      stepPreviewTitle: "बासमती अनाज पैक — वेरिएंट, GST और बल्क मूल्य",
      tableHeaders: ["वेरिएंट SKU", "खुदरा मूल्य", "GST स्लैब", "बल्क दर (5+)", "स्टॉक"],
      rows: [
        { sku: "1 किग्रा · ट्रायल", rate: "₹145", gst: "5%", bulk: "₹135", stock: "उपलब्ध" },
        { sku: "5 किग्रा · मानक", rate: "₹680", gst: "5%", bulk: "₹640", stock: "उपलब्ध" },
        { sku: "25 किग्रा · सोसाइटी पैक", rate: "₹3,150", gst: "5%", bulk: "₹2,980", stock: "स्टॉक में" },
      ],
      sampleNotePrefix: "उदाहरण SKU दरें दिखाई गई हैं। चयनित SKU:",
      onboardingTitle: "6-चरणीय मर्चेंट ऑनबोर्डिंग प्रक्रिया",
      onboardingSteps: [
        { step: "01", label: "बिज़नेस पहचान व श्रेणी", status: "पूर्ण" },
        { step: "02", label: "GST व कर पंजीकरण विवरण", status: "पूर्ण" },
        { step: "03", label: "मैप पिन व डिलीवरी कवरेज", status: "पूर्ण" },
        { step: "04", label: "स्तर-1 पहचान KYC अपलोड", status: "सत्यापित" },
        { step: "05", label: "स्तर-2 व्यापार दस्तावेज़ KYC", status: "सत्यापित" },
        { step: "06", label: "बैंक खाता व UPI निपटान", status: "सक्रिय" },
      ],
      coverageEyebrow: "मैप पिन और डिलीवरी कवरेज",
      coverageTitle: "सटीक मोहल्ला व दूरी नियंत्रण",
      coverageDesc:
        "दुकानें अपना पिकअप लोकेशन पिन सेट करती हैं और सटीक पिनकोड या डिलीवरी दूरी तय करती हैं ताकि स्थानीय ग्राहक ही ऑर्डर दें।",
      coverageRadiusLabel: "स्टोरफ्रंट कवरेज दायरा",
      coverageRadiusValue: "3.5 किमी (उदाहरण)",
      coverageTags: ["पिन 800020", "सेक्टर 14", "मुख्य बाज़ार", "पिकअप काउंटर सक्रिय"],
      ordersHeading: "ऑर्डर कतार (उदाहरण)",
      sampleOrders: [
        { id: "ORD-1042", type: "स्टोर पिकअप", pay: "Razorpay भुगतान", state: "काउंटर पर तैयार" },
        { id: "ORD-1043", type: "होम डिलीवरी", pay: "COD", state: "पैकिंग जारी" },
      ],
      enquiriesHeading: "ग्राहक पूछताछ और लीड्स",
      enquiryTitle: "सोसाइटी इवेंट बल्क पूछताछ",
      enquiryDesc: "निवासी ने सप्ताहांत सामुदायिक कार्यक्रम के लिए 25 किग्रा पैक का कोट मांगा।",
      enquiryLink: "1:1 मर्चेंट चैट से जुड़ा",
      analyticsHeading: "एनालिटिक्स और नियमित खरीदार",
      analyticsCards: [
        { title: "अभियान व ऑफ़र फ़नल", desc: "ऑफ़र व्यू, कार्ट रूपांतरण और नियमित स्थानीय परिवार ट्रैक करता है।" },
        { title: "रिपीट ग्राहक टैगिंग", desc: "लॉयल्टी ऑफ़र के लिए लौटकर आने वाले खरीदारों को दर्शाता है।" },
      ],
    },
    provider: {
      frameTitle: "SmartGali सर्विस पार्टनर कंसोल",
      frameSubtitle: "उदाहरण प्रोवाइडर व एजेंसी कार्यक्षेत्र · शेड्यूल, डोरस्टेप PIN और सोसाइटी प्रवेश",
      tabs: [
        { id: "bookings", label: "बुकिंग चक्र व सेफ़्टी PIN" },
        { id: "schedule", label: "स्लॉट, लंच ब्रेक व क्षमता" },
        { id: "profile", label: "5-चरणीय KYC व सोसाइटी प्रवेश" },
      ],
      agencyBadge: "व्यक्तिगत / एजेंसी मोड",
      bookingRef: "बुकिंग #SG-SRV-DEMO",
      bookingTitle: "इलेक्ट्रिकल पैनल जांच + स्विचबोर्ड ऐड-ऑन",
      bookingSub: "फ़्लैट B-402 · सोसाइटी स्वीकृत · स्लॉट सुबह 11:00",
      bookingStages: ["अनुरोधित", "स्वीकृत", "निर्धारित", "रास्ते में", "PIN सत्यापित", "पूर्ण"],
      pinTitle: "4-अंकों का डोरस्टेप सेफ़्टी PIN सत्यापन",
      pinDesc: "निवासी की स्क्रीन पर दिखने वाला PIN दर्ज करने पर ही कार्य शुरू होता है",
      pinVerifiedBtn: "PIN सत्यापित ✓",
      pinVerifyCta: "PIN हैंडशेक आज़माएँ",
      payoutTitle: "कमाई व पेआउट सारांश (उदाहरण)",
      payoutRows: [
        { label: "बेस पैकेज मूल्य स्नैपशॉट", value: "₹499" },
        { label: "चयनित ऐड-ऑन (MCB जांच)", value: "₹150" },
        { label: "निपटान माध्यम", value: "Razorpay / COD ट्रैक्ड" },
      ],
      scheduleTitle: "कार्य घंटे, लंच ब्रेक व बफ़र सेटअप",
      scheduleRows: [
        { label: "सक्रिय शिफ़्ट समय", value: "सुबह 09:00 – शाम 07:00" },
        { label: "लंच ब्रेक समय", value: "दोपहर 01:30 – 02:30 (ब्लॉक्ड)" },
        { label: "यात्रा / तैयारी बफ़र", value: "स्लॉट के बीच 30 मिनट" },
        { label: "दैनिक बुकिंग क्षमता", value: "अधिकतम 4 स्लॉट प्रतिदिन" },
      ],
      slotsTitle: "निवासी बुकिंग स्लॉट (सैंपल दिवस)",
      sampleSlots: [
        { time: "09:30 AM", state: "उपलब्ध" },
        { time: "11:00 AM", state: "बुक्ड" },
        { time: "01:30 PM", state: "लंच ब्रेक" },
        { time: "03:00 PM", state: "उपलब्ध" },
      ],
      onboardingTitle: "5-चरणीय प्रोवाइडर ऑनबोर्डिंग और दो-स्तरीय KYC",
      onboardingSteps: [
        "चरण 1: व्यक्तिगत या एजेंसी पहचान सेटअप",
        "चरण 2: कार्य श्रेणी और अनुभव दायरा",
        "चरण 3: शहर, मोहल्ले और सेवा दायरा",
        "चरण 4: पोर्टफ़ोलियो फ़ोटो व योग्यता प्रमाणपत्र",
        "चरण 5: दो-स्तरीय KYC समीक्षा व सक्रियण",
      ],
      societyAccessTitle: "सोसाइटी सेवा प्रवेश स्वीकृतियाँ",
      societyAccessDesc:
        "सार्वजनिक सूची से अलग, RWA एडमिन गेट वाली सोसाइटी में प्रवेश हेतु सर्विस प्रोवाइडर को स्वीकृत करते हैं।",
      societyRows: [
        { society: "सैंपल हाइट्स RWA", status: "निवासी बुकिंग हेतु स्वीकृत" },
        { society: "ग्रीन पार्क एन्क्लेव", status: "कमेटी KYC समीक्षाधीन" },
      ],
    },
    society: {
      frameTitle: "SmartGali सोसाइटी व RWA संचालन कंसोल",
      frameSubtitle: "उदाहरण भूमिका-आधारित दृश्य · एडमिन, निवासी, कमेटी व गेट गार्ड",
      tabs: [
        { id: "admin", label: "एडमिन व्यू" },
        { id: "resident", label: "निवासी व्यू" },
        { id: "committee", label: "कमेटी व्यू" },
        { id: "guard", label: "गार्ड कंसोल" },
      ],
      rbacPill: "फ़्लैट व गेट अनुसार RBAC लागू",
      adminQueueTitle: "सदस्यता व हेल्पडेस्क SLA कतार",
      adminScope: "एडमिन क्षेत्र",
      adminQueueItems: [
        {
          title: "फ़्लैट B-402 सदस्यता सत्यापन",
          meta: "मालिक निवास अनुरोध · दस्तावेज़ संलग्न",
          tag: "अनुमोदन लंबित",
        },
        {
          title: "शिकायत #CMP-204 · बेसमेंट लाइटिंग",
          meta: "स्टाफ़ नियुक्त: इलेक्ट्रिकल · SLA लक्ष्य: 4 घंटे",
          tag: "SLA सक्रिय",
        },
        {
          title: "सर्विस पार्टनर प्रवेश अनुरोध",
          meta: "सत्यापित उपकरण तकनीशियन · 2-स्तरीय KYC पूर्ण",
          tag: "प्रवेश स्वीकृत करें",
        },
      ],
      parkingTitle: "स्मार्ट पार्किंग स्लॉट ग्रिड (इंटरैक्टिव)",
      parkingArea: "क्षेत्र: बेसमेंट B1",
      slotTypes: { resident: "निवासी", guest: "गेस्ट बे" },
      slotVehicles: {
        occ1: "BR01 · A-101",
        occ2: "BR01 · A-102",
        res2h: "2 घंटे आरक्षित",
        avail: "उपलब्ध",
        mismatch: "गलत स्लॉट",
      },
      selectedSlotPrefix: "चयनित स्लॉट",
      auditTrackedSuffix: "ऑडिट इतिहास दर्ज",
      pollTitle: "सोसाइटी पोल व मतदान (डुप्लिकेट-वोट सुरक्षित)",
      pollQuestion: "टॉवर A और B सोलर इनवर्टर रखरखाव के लिए उपयुक्त समय?",
      pollOptions: [
        { id: "optionA", label: "शनिवार सुबह 10:00 – दोपहर 12:00" },
        { id: "optionB", label: "रविवार दोपहर 03:00 – शाम 05:00" },
      ],
      emergencyTitle: "आपातकालीन निर्देशिका व निवासी पास",
      residentRows: [
        { label: "मुख्य सुरक्षा डेस्क", value: "पिन की गई सूची" },
        { label: "गेस्ट पार्किंग पास", value: "स्लॉट V-04 बुक करें" },
        { label: "पंजीकृत फ़्लैट वाहन", value: "2 वाहन जुड़े" },
      ],
      committeeCards: [
        {
          title: "कमेटी भूमिकाएँ",
          body: "अंतिम-एडमिन सुरक्षा के साथ अध्यक्ष, सचिव, कोषाध्यक्ष और विंग प्रतिनिधि प्रबंधित करें।",
        },
        {
          title: "डॉक्यूमेंट वॉल्ट",
          body: "सीमित सदस्य अनुमतियों के भीतर AGM कार्यवृत्त, नियम और AMC अनुबंध सुरक्षित रखें।",
        },
        {
          title: "परिपत्र व एस्केलेशन",
          body: "समाप्ति तिथि के साथ नोटिस डालें और लंबित शिकायत SLA की समीक्षा करें।",
        },
      ],
      guardGatesTitle: "मल्टी-गेट चयन व शिफ़्ट रोस्टर",
      gates: ["गेट 1 · मुख्य", "गेट 2 · सर्विस", "पिछला गेट"],
      activeDutyPrefix: "सक्रिय ड्यूटी:",
      shiftDetails: "सुबह की शिफ़्ट (07:00 AM – 03:00 PM) · हैंडओवर सिंक्ड",
      liveGateQueuePrefix: "लाइव गेट प्रवेश व सहायक कतार",
      gateQueueRows: [
        { entry: "विज़िटर · फ़्लैट A-201 के अतिथि", type: "विज़िटर चेक-इन", state: "निवासी को अलर्ट" },
        { entry: "पार्सल डिलीवरी · फ़्लैट C-105", type: "डिलीवरी / वेंडर", state: "गेट पर रखें" },
        { entry: "घरेलू स्टाफ़ · मॉर्निंग कुक", type: "सत्यापित सहायक पास", state: "चेक-इन" },
      ],
    },
    admin: {
      frameTitle: "SmartGali सुपर एडमिन व गवर्नेंस पोर्टल",
      frameSubtitle: "उदाहरण Next.js एडमिन पोर्टल · दो-स्तरीय KYC, RBAC/PBAC व लोकेशन मास्टर",
      tabs: [
        { id: "kyc", label: "दो-स्तरीय KYC कतार" },
        { id: "rbac", label: "RBAC व PBAC एक्सेस" },
        { id: "locations", label: "लोकेशन व श्रेणी मास्टर" },
      ],
      pendingKycTitle: "लंबित पार्टनर व सोसाइटी सत्यापन",
      kycRows: [
        { name: "सैंपल किराना व डेयरी स्टोर", layer: "स्तर 2: व्यापार दस्तावेज़", status: "समीक्षा के लिए तैयार" },
        { name: "स्पार्कफ़िक्स इलेक्ट्रिकल एजेंसी", layer: "स्तर 1 व 2: पहचान + लाइसेंस", status: "समीक्षाधीन" },
        { name: "सैंपल हाइट्स RWA", layer: "सोसाइटी पंजीकरण प्रमाण", status: "सत्यापित" },
      ],
      auditTitle: "गवर्नेंस ऑडिट व मॉडरेशन",
      auditDesc:
        "हर KYC स्वीकृति, लिस्टिंग मॉडरेशन निर्णय, शिकायत एस्केलेशन और अनुमति बदलाव अपरिवर्तनीय प्लेटफ़ॉर्म ऑडिट लॉग में दर्ज होता है।",
      rbacTitle: "रोल-आधारित व अनुमति-आधारित एक्सेस मैट्रिक्स",
      rbacCards: [
        { role: "सुपर एडमिन", scope: "प्लेटफ़ॉर्म सेटिंग्स, ऑडिट लॉग, KYC अनुमोदन" },
        { role: "मॉडरेटर", scope: "फ़ीड रिपोर्ट, लिस्टिंग समीक्षा, अपील" },
        { role: "सोसाइटी एडमिन", scope: "सदस्य अनुमोदन, हेल्पडेस्क SLA, पार्किंग" },
        { role: "व्यापार मालिक", scope: "अपना स्टोरफ्रंट, वेरिएंट, ऑर्डर, लीड्स" },
        { role: "सर्विस प्रोवाइडर", scope: "अपने स्लॉट, बुकिंग, डोरस्टेप PIN, पेआउट" },
        { role: "निवासी", scope: "खरीदारी, बुकिंग, कम्युनिटी, सोसाइटी फ़ीड" },
      ],
      locationsTitle: "मानकीकृत लोकेशन मास्टर पदानुक्रम",
      locationLevels: ["देश", "राज्य", "शहर / जिला", "मोहल्ला / सेक्टर", "पिनकोड"],
      locationsDesc:
        "पिन-आधारित दुकान डिलीवरी मिलान, प्रोवाइडर रेडियस कवरेज और मोहल्ला फ़ीड को संचालित करता है।",
    },
  },

  hinglish: {
    illustrativeBadge: "Sample Preview",
    resident: {
      frameTitle: "SmartGali Resident & Customer Super-App",
      frameSubtitle: "Sample Flutter mobile & companion flow · Pin-matched locality view",
      modes: [
        { id: "home", label: "Resident Home" },
        { id: "marketplace", label: "Local Marketplace" },
        { id: "services", label: "Home Services" },
        { id: "community", label: "Community & Chat" },
      ],
      flatPin: "Flat B-402 · Sample Sector Pin",
      searchPlaceholder: "Nearby shops, electrician, notices search karein...",
      quickTiles: ["Shops", "Services", "Society", "Events"],
      societyNoticeTitle: "Society Notice",
      pinned: "Pinned",
      noticeText: "Saturday subah 10 AM – 1 PM overhead tank safai scheduled hai",
      activeBooking: "Active Service Booking",
      bookingSub: "AC Split Servicing · Status: On the Way",
      nearbyStoresHeading: "Aas-Paas Ki Pin-Matched Shops",
      stores: [
        { shop: "Sample Kirana Mart", mode: "Delivery · Pickup" },
        { shop: "Local Hardware & Electrical", mode: "Same-Day Slot" },
      ],
      sampleStoreName: "Sample Mohalla Store",
      sampleStoreMeta: "Verified Shop · 2 km radius ke andar",
      productTitle: "Whole Wheat Atta — Variant Chunein",
      variants: ["1 kg Pack", "5 kg Pack", "10 kg Bulk"],
      fulfillmentHeading: "Delivery / Pickup Mode",
      homeDelivery: "Home Delivery",
      storePickup: "Store Pickup",
      selectedLabel: "Selected:",
      deliverySelected: "Ghar par delivery",
      pickupSelected: "Counter se pickup",
      serviceTitle: "Split AC Foam-Jet Service",
      societyApproved: "Society Approved",
      serviceSub: "Base package + optional gas pressure check add-on",
      availableSlotsHeading: "Available Slots (Lunch Break Exclude)",
      safetyPinTitle: "Doorstep Safety PIN",
      safetyPinSubPrefix: "Arrival par share karein slot:",
      eventBadge: "Mohalla Event",
      eventTime: "Sunday 7:30 AM",
      eventTitle: "Central Park Safai & Plantation Drive",
      rsvpDone: "RSVP Confirmed ✓ (Change ke liye tap karein)",
      rsvpCta: "RSVP Going",
      chatTitle: "Real-Time 1:1 & Group Chat",
      chatSender: "Dukandaar Chat:",
      chatMsg1: "Aapka 5 kg pack counter pickup ke liye ready hai.",
      chatMsg2: "10 minute mein aa raha hoon, shukriya!",
      workflowEyebrow: "Connected Resident Workflow",
      modeHeadlines: {
        home: "Unified Home Dashboard & Location Context",
        marketplace: "Aas-Paas Ki Shops, Dynamic Variants & Easy Pickup/Delivery",
        services: "Slot-Controlled Home Services & 4-Digit Safety PIN",
        community: "Geo-Fenced Feed, Events RSVP & Real-Time Chat",
      },
      modeDescriptions: {
        home: "Residents saved addresses aasani se switch karte hain, bina WhatsApp clutter ke society circulars padhte hain, bookings track karte hain aur local stores kholte hain.",
        marketplace: "Interactive variant selector se clear GST rates ke saath exact pack size chunein aur home delivery ya store pickup ke beech switch karein.",
        services: "Available booking slots provider ke working hours, lunch breaks aur daily capacity ko respect karte hain. Har booking par 4-digit Safety PIN milta hai.",
        community: "Mohalle ke interest groups join karein, local events par RSVP karein aur bina raw phone number share kiye Socket.IO par 1:1 baat karein.",
      },
      highlights: [
        { title: "Location-Matched Discovery", detail: "Saved flat & locality pins sirf serviceable shops aur services dikhate hain." },
        { title: "Order & Service Tracking", detail: "Socket.IO aur push alerts se live milestone updates." },
        { title: "Razorpay + COD Support", detail: "Store policy ke hisaab se digital pay ya Cash on Delivery chunein." },
        { title: "Ek Identity, Sabhi Contexts", detail: "Shopping, repairs, social feed aur society gate tools ek saath." },
      ],
    },
    business: {
      frameTitle: "SmartGali Business Owner Partner Suite",
      frameSubtitle: "Sample Merchant Console · Storefront, 7-Step Wizard & Orders",
      tabs: [
        { id: "catalog", label: "7-Step Product & Variants" },
        { id: "onboarding", label: "6-Step Onboarding & 2-Layer KYC" },
        { id: "orders", label: "Orders, Leads & Analytics" },
      ],
      kycVerifiedBadge: "2-Layer KYC Verified (Demo)",
      wizardTitle: "Seven-Step Product Creation Wizard",
      productSteps: [
        "1. Category & Basics",
        "2. Media Gallery",
        "3. Category Specs",
        "4. Variant Matrix",
        "5. Pricing & GST",
        "6. Stock & Bulk",
        "7. Publish Check",
      ],
      editingTag: "Editing",
      nextTag: "Next",
      stepPreviewPrefix: "Step",
      stepPreviewTitle: "Basmati Grain Pack — Variant, GST & Bulk Pricing",
      tableHeaders: ["Variant SKU", "Retail Rate", "GST Slab", "Bulk Tier (5+)", "Stock"],
      rows: [
        { sku: "1 kg · Trial", rate: "₹145", gst: "5%", bulk: "₹135", stock: "Available" },
        { sku: "5 kg · Standard", rate: "₹680", gst: "5%", bulk: "₹640", stock: "Available" },
        { sku: "25 kg · Society Bag", rate: "₹3,150", gst: "5%", bulk: "₹2,980", stock: "In Stock" },
      ],
      sampleNotePrefix: "Sample illustrative SKU rates shown. Highlighted SKU:",
      onboardingTitle: "Six-Step Merchant Onboarding Pipeline",
      onboardingSteps: [
        { step: "01", label: "Business Identity & Category", status: "Completed" },
        { step: "02", label: "GST & Tax Registration Details", status: "Completed" },
        { step: "03", label: "Map Pin & Delivery Coverage", status: "Completed" },
        { step: "04", label: "Layer-1 Identity KYC Upload", status: "Verified" },
        { step: "05", label: "Layer-2 Business Document KYC", status: "Verified" },
        { step: "06", label: "Bank Account & UPI Settlement", status: "Active" },
      ],
      coverageEyebrow: "Map Pin & Delivery Coverage",
      coverageTitle: "Exact Locality & Radius Control",
      coverageDesc:
        "Storefronts apna pickup location pin set karti hain aur exact pincodes ya delivery radius define karti hain taaki sirf nearby customers orders dein.",
      coverageRadiusLabel: "Storefront Coverage Radius",
      coverageRadiusValue: "3.5 km (Sample)",
      coverageTags: ["Pin 800020", "Sector 14", "Main Market", "Pickup Counter Active"],
      ordersHeading: "Order Queue (Sample)",
      sampleOrders: [
        { id: "ORD-1042", type: "Store Pickup", pay: "Razorpay Paid", state: "Counter Par Ready" },
        { id: "ORD-1043", type: "Home Delivery", pay: "COD", state: "Packing Ho Rahi Hai" },
      ],
      enquiriesHeading: "Customer Enquiries & Leads",
      enquiryTitle: "Bulk Society Event Enquiry",
      enquiryDesc: "Resident ne weekend community event ke liye 25 kg pack quote maanga hai.",
      enquiryLink: "1:1 Merchant Chat Se Linked",
      analyticsHeading: "Analytics & Repeat Buyers",
      analyticsCards: [
        { title: "Campaign & Offer Funnel", desc: "Offer views, cart conversions aur repeat local households track karta hai." },
        { title: "Repeat Customer Tagging", desc: "Loyalty offers ke liye returning local buyers highlight karta hai." },
      ],
    },
    provider: {
      frameTitle: "SmartGali Service Partner Console",
      frameSubtitle: "Sample Provider & Agency Workspace · Schedule, Doorstep PIN & Society Access",
      tabs: [
        { id: "bookings", label: "Booking Lifecycle & Safety PIN" },
        { id: "schedule", label: "Slots, Lunch Break & Capacity" },
        { id: "profile", label: "5-Step KYC & Society Access" },
      ],
      agencyBadge: "Individual / Agency Mode",
      bookingRef: "BOOKING #SG-SRV-DEMO",
      bookingTitle: "Electrical Panel Inspection + Switchboard Add-on",
      bookingSub: "Flat B-402 · Society Access Approved · Slot 11:00 AM",
      bookingStages: ["Requested", "Accepted", "Scheduled", "On the Way", "PIN Verified", "Completed"],
      pinTitle: "4-Digit Doorstep Safety PIN Verification",
      pinDesc: "Resident ki screen par dikhne wala PIN enter karne ke baad hi kaam shuru hota hai",
      pinVerifiedBtn: "PIN Verified ✓",
      pinVerifyCta: "PIN Handshake Test Karein",
      payoutTitle: "Earnings & Payout Snapshot (Sample)",
      payoutRows: [
        { label: "Base Package Price Snapshot", value: "₹499" },
        { label: "Selected Add-on (MCB Check)", value: "₹150" },
        { label: "Settlement Mode", value: "Razorpay / COD Tracked" },
      ],
      scheduleTitle: "Working Hours, Lunch Break & Buffer Configuration",
      scheduleRows: [
        { label: "Active Shift Window", value: "09:00 AM – 07:00 PM" },
        { label: "Configured Lunch Break", value: "01:30 PM – 02:30 PM (Blocked)" },
        { label: "Travel / Turnaround Buffer", value: "Slots ke beech 30 mins" },
        { label: "Daily Booking Capacity Cap", value: "Max 4 concurrent / daily slots" },
      ],
      slotsTitle: "Computed Resident Booking Slots (Sample Day)",
      sampleSlots: [
        { time: "09:30 AM", state: "Open" },
        { time: "11:00 AM", state: "Booked" },
        { time: "01:30 PM", state: "Lunch Break" },
        { time: "03:00 PM", state: "Open" },
      ],
      onboardingTitle: "5-Step Provider Onboarding & Two-Layer KYC",
      onboardingSteps: [
        "Step 1: Individual ya Agency Identity Setup",
        "Step 2: Trade Category & Experience Scope",
        "Step 3: Coverage Cities, Localities & Service Radius",
        "Step 4: Portfolio Photos & Qualification Certificates",
        "Step 5: Two-Layer KYC Review & Activation",
      ],
      societyAccessTitle: "Society Service Access Approvals",
      societyAccessDesc:
        "Public mohalla listings se alag, RWA admins gated society entry ke liye service providers ko review aur approve karti hain.",
      societyRows: [
        { society: "Sample Heights RWA", status: "Resident Booking Ke Liye Approved" },
        { society: "Green Park Enclave", status: "Committee KYC Review Mein" },
      ],
    },
    society: {
      frameTitle: "SmartGali Society & RWA Operations Console",
      frameSubtitle: "Sample Role-Scoped Views · Admin, Resident, Committee & Gate Guard",
      tabs: [
        { id: "admin", label: "Admin View" },
        { id: "resident", label: "Resident View" },
        { id: "committee", label: "Committee View" },
        { id: "guard", label: "Guard Console" },
      ],
      rbacPill: "Flat & Gate Par RBAC Enforced",
      adminQueueTitle: "Membership & Helpdesk SLA Queue",
      adminScope: "Admin Scope",
      adminQueueItems: [
        {
          title: "Flat B-402 Membership Verification",
          meta: "Owner occupancy request · Document attached",
          tag: "Pending Approval",
        },
        {
          title: "Complaint #CMP-204 · Basement Lighting",
          meta: "Assigned: Electrical Staff · SLA Target: 4 hrs",
          tag: "SLA Active",
        },
        {
          title: "Service Partner Entry Request",
          meta: "Verified Appliance Technician · 2-Layer KYC Cleared",
          tag: "Approve Access",
        },
      ],
      parkingTitle: "Smart Parking Slot Grid (Interactive)",
      parkingArea: "Area: Basement B1",
      slotTypes: { resident: "Resident", guest: "Guest Bay" },
      slotVehicles: {
        occ1: "BR01 · A-101",
        occ2: "BR01 · A-102",
        res2h: "2h Reserved",
        avail: "Available",
        mismatch: "Slot Mismatch",
      },
      selectedSlotPrefix: "Selected Slot",
      auditTrackedSuffix: "Audit history tracked",
      pollTitle: "Society Poll & Voting (Duplicate-Vote Protected)",
      pollQuestion: "Tower A & B solar inverter maintenance ke liye best timing?",
      pollOptions: [
        { id: "optionA", label: "Saturday 10:00 AM – 12:00 PM" },
        { id: "optionB", label: "Sunday 03:00 PM – 05:00 PM" },
      ],
      emergencyTitle: "Emergency Directory & Resident Passes",
      residentRows: [
        { label: "Main Security Desk", value: "Pinned Directory" },
        { label: "Guest Parking Pass", value: "Reserve Slot V-04" },
        { label: "Registered Flat Vehicles", value: "2 Vehicles Linked" },
      ],
      committeeCards: [
        {
          title: "Committee Roles",
          body: "Last-admin protection ke saath President, Secretary, Treasurer aur wing representatives manage karein.",
        },
        {
          title: "Document Vault",
          body: "Scoped member permissions ke andar AGM minutes, bylaws, AMC contracts aur circulars store karein.",
        },
        {
          title: "Circulars & Escalations",
          body: "Expiry dates ke saath pinned notices dalen aur open complaint SLAs monitor karein.",
        },
      ],
      guardGatesTitle: "Multi-Gate Selection & Roster Shift",
      gates: ["Gate 1 · Main", "Gate 2 · Service", "Rear Gate"],
      activeDutyPrefix: "Active Duty:",
      shiftDetails: "Morning Shift (07:00 AM – 03:00 PM) · Handover synced",
      liveGateQueuePrefix: "Live Gate Entry & Helper Queue",
      gateQueueRows: [
        { entry: "Visitor · Flat A-201 Ke Guest", type: "Visitor Check-In", state: "Resident Pinged" },
        { entry: "Parcel Delivery · Flat C-105", type: "Delivery / Vendor", state: "Gate Par Rakhein" },
        { entry: "Domestic Staff · Morning Cook", type: "Verified Helper Pass", state: "Checked In" },
      ],
    },
    admin: {
      frameTitle: "SmartGali Super Admin & Governance Portal",
      frameSubtitle: "Sample Next.js Admin Portal · Two-Layer KYC, RBAC/PBAC & Location Masters",
      tabs: [
        { id: "kyc", label: "Two-Layer KYC Queue" },
        { id: "rbac", label: "RBAC & PBAC Access" },
        { id: "locations", label: "Location & Category Masters" },
      ],
      pendingKycTitle: "Pending Partner & Society Verification",
      kycRows: [
        { name: "Sample Kirana & Dairy Store", layer: "Layer 2: Trade Document", status: "Ready for Review" },
        { name: "SparkFix Electrical Agency", layer: "Layer 1 & 2: ID + License", status: "Under Review" },
        { name: "Sample Heights RWA", layer: "Society Registration Proof", status: "Verified" },
      ],
      auditTitle: "Governance Audit & Moderation",
      auditDesc:
        "Har KYC approval, listing moderation decision, complaint escalation aur permission update immutable platform audit trails mein record hota hai.",
      rbacTitle: "Role-Based & Permission-Based Access Matrix",
      rbacCards: [
        { role: "Super Admin", scope: "Platform Config, Audit Logs, KYC Approvals" },
        { role: "Moderator", scope: "Feed Reports, Listing Reviews, Appeals" },
        { role: "Society Admin", scope: "Member Approvals, Helpdesk SLAs, Parking" },
        { role: "Business Owner", scope: "Own Storefront, Variants, Orders, Leads" },
        { role: "Service Provider", scope: "Own Slots, Bookings, Doorstep PIN, Payouts" },
        { role: "Resident", scope: "Shopping, Bookings, Community, Society Feed" },
      ],
      locationsTitle: "Normalized Location Master Hierarchy",
      locationLevels: ["Country", "State", "City / District", "Locality / Sector", "Pincode"],
      locationsDesc:
        "Pin-based shop delivery matching, provider radius coverage aur locality-scoped community feeds ko power karta hai.",
    },
  },
};
