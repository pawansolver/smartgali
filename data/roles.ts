export type RoleId = "residents" | "businesses" | "service-partners" | "societies";

export interface EcosystemRole {
  id: RoleId;
  title: string;
  shortLabel: string;
  subtitle: string;
  summary: string;
  href: string;
  highlights: string[];
  mockupBadge: string;
  mockupMetrics: { label: string; value: string }[];
  mockupItems: { title: string; meta: string; status: string }[];
}

export const ECOSYSTEM_ROLES: EcosystemRole[] = [
  {
    id: "residents",
    title: "Residents & Customers",
    shortLabel: "Residents",
    subtitle: "Hyperlocal shopping, trusted services & neighbourhood living",
    summary:
      "Discover nearby shops, book home services with doorstep PIN verification, track orders, and connect with neighbours and societies in one place.",
    href: "/solutions/residents",
    highlights: [
      "Discover local shops",
      "Shop nearby products",
      "Book home services",
      "Track orders and bookings",
      "Connect with neighbours",
      "Discover local events and communities",
    ],
    mockupBadge: "Resident Super-App (Illustrative)",
    mockupMetrics: [
      { label: "Active Zone", value: "Pin-Matched Locality" },
      { label: "Booking Mode", value: "Slot + Safety PIN" },
    ],
    mockupItems: [
      { title: "Local Kirana & Hardware", meta: "Delivery or Store Pickup", status: "Nearby" },
      { title: "Electrical & AC Service", meta: "Package + Add-ons", status: "Slot Ready" },
      { title: "Society Notice & Poll", meta: "RWA Circular Feed", status: "Verified" },
    ],
  },
  {
    id: "businesses",
    title: "Local Business Owners",
    shortLabel: "Businesses",
    subtitle: "Digital storefronts, variants, GST pricing & local order workflows",
    summary:
      "Move beyond scattered messaging with structured onboarding, two-layer KYC verification, variant matrices, inventory, and direct customer enquiries.",
    href: "/solutions/businesses",
    highlights: [
      "Create digital storefront",
      "Manage products and variants",
      "Manage stock and offers",
      "Receive local orders",
      "Handle enquiries and customers",
      "View business analytics",
    ],
    mockupBadge: "Business Partner Suite (Illustrative)",
    mockupMetrics: [
      { label: "Catalog Engine", value: "7-Step Product Wizard" },
      { label: "Settlement", value: "Razorpay / COD" },
    ],
    mockupItems: [
      { title: "Storefront & Coverage Pin", meta: "6-Step Onboarding + KYC", status: "2-Layer" },
      { title: "Dynamic Variant Matrix", meta: "GST & Bulk Pricing", status: "In Stock" },
      { title: "Order & Lead Pipeline", meta: "Pickup / Delivery Tracking", status: "Live Sync" },
    ],
  },
  {
    id: "service-partners",
    title: "Service Partners",
    shortLabel: "Service Partners",
    subtitle: "Individual & agency bookings, slot controls & society access",
    summary:
      "Configure service packages, working hours, lunch breaks, daily capacity, and KYC credentials while serving public localities and approved societies.",
    href: "/solutions/service-partners",
    highlights: [
      "Create service listings",
      "Configure packages and pricing",
      "Set availability and time slots",
      "Manage bookings",
      "Manage documents and compliance",
      "Track earnings",
    ],
    mockupBadge: "Service Partner Console (Illustrative)",
    mockupMetrics: [
      { label: "Verification", value: "5-Step + 2-Layer KYC" },
      { label: "Society Access", value: "RWA Approved" },
    ],
    mockupItems: [
      { title: "Packages & Add-on Pricing", meta: "Individual or Agency Profile", status: "Active" },
      { title: "Working Hours & Buffer", meta: "Lunch Break + Capacity Cap", status: "Configured" },
      { title: "Booking & Payout Log", meta: "Doorstep PIN Handshake", status: "Tracked" },
    ],
  },
  {
    id: "societies",
    title: "Societies & RWA",
    shortLabel: "Societies & RWA",
    subtitle: "Committee governance, gate security, helpdesk & smart parking",
    summary:
      "Replace disconnected registers and chat threads with auditable resident approvals, SLA complaint tracking, multi-gate security, and slot-level parking.",
    href: "/solutions/societies",
    highlights: [
      "Manage residents and committees",
      "Manage notices and polls",
      "Handle complaints",
      "Manage gate visitors",
      "Manage security staff and shifts",
      "Manage parking",
    ],
    mockupBadge: "Society & Guard Console (Illustrative)",
    mockupMetrics: [
      { label: "Workspaces", value: "Admin · Guard · Resident" },
      { label: "Gate Flow", value: "Multi-Gate + Shifts" },
    ],
    mockupItems: [
      { title: "Notices, Polls & Vault", meta: "Committee & Resident Sync", status: "Published" },
      { title: "Visitor & Domestic Pass", meta: "Multi-Gate Security Desk", status: "Checked In" },
      { title: "Parking Slot Grid & Vehicles", meta: "Guest Pass + Violations", status: "Audited" },
    ],
  },
];

export interface ProblemSolutionPair {
  id: string;
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
  moduleTag: string;
}

export const PROBLEM_SOLUTION_PAIRS: ProblemSolutionPair[] = [
  {
    id: "shops",
    problemTitle: "Local shops are difficult to discover online.",
    problemDetail:
      "Neighbourhood stores rely on word-of-mouth or generic listings without live inventory, variants, or exact delivery radius control.",
    solutionTitle: "Hyperlocal marketplace.",
    solutionDetail:
      "Pin-matched digital storefronts with dynamic product variants, transparent GST/bulk pricing, and both home delivery and store pickup.",
    moduleTag: "Marketplace & Storefronts",
  },
  {
    id: "services",
    problemTitle: "Finding reliable electricians and plumbers takes time.",
    problemDetail:
      "Residents call unverified contacts without clear service scope, slot availability, or accountability at the doorstep.",
    solutionTitle: "Structured home service booking.",
    solutionDetail:
      "Verified individual and agency providers with package pricing, slot capacity, society entry approval, and doorstep 4-digit PIN checks.",
    moduleTag: "Home Services Engine",
  },
  {
    id: "notices",
    problemTitle: "Society notices get lost in WhatsApp groups.",
    problemDetail:
      "Important RWA circulars, maintenance schedules, and polls are buried under casual forwards with no structured record.",
    solutionTitle: "Neighbourhood feed and communication.",
    solutionDetail:
      "Dedicated announcements, polls, document vault, geo-fenced neighbourhood posts, events with RSVPs, and 1:1/group chat.",
    moduleTag: "Community & Announcements",
  },
  {
    id: "visitors",
    problemTitle: "Visitors and deliveries are managed manually.",
    problemDetail:
      "Paper registers at society gates create blind spots across shifts, slow down entries, and leave residents without real-time visibility.",
    solutionTitle: "Digital society operations.",
    solutionDetail:
      "Multi-gate security console with live visitor check-in/out, delivery tracking, domestic worker passes, and guard shift rosters.",
    moduleTag: "Gate Security Console",
  },
  {
    id: "parking",
    problemTitle: "Parking and complaints lack transparency.",
    problemDetail:
      "Residents have no clarity on complaint SLAs, staff assignment, guest parking availability, or vehicle violation history.",
    solutionTitle: "Gate and parking management.",
    solutionDetail:
      "Helpdesk tickets with SLA tracking alongside visual parking slot grids, vehicle registries, guest reservations, and violation logs.",
    moduleTag: "Helpdesk & Smart Parking",
  },
  {
    id: "apps",
    problemTitle: "Different needs require different applications.",
    problemDetail:
      "Juggling separate apps for groceries, technicians, society gates, and local groups creates friction for residents and partners alike.",
    solutionTitle: "Unified platform experience.",
    solutionDetail:
      "One role-aware SmartGali ecosystem connecting residents, shops, service providers, RWA committees, and platform governance.",
    moduleTag: "Unified Super-App",
  },
];
