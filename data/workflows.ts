import type { RoleId } from "./roles";

export interface HomeWorkflowStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  byRole: Record<RoleId, string>;
}

export const HOME_WORKFLOW_STAGES: HomeWorkflowStage[] = [
  {
    id: "discover",
    step: "01",
    title: "Discover",
    summary: "Pin-matched local discovery brings nearby shops, services, neighbours, and societies together.",
    byRole: {
      residents: "Set your locality pin or saved flat address to view nearby shops, vetted trades, events, and posts.",
      businesses: "Appear directly in pin-matched local search results within your configured delivery coverage.",
      "service-partners": "Get discovered by residents and societies located inside your configured service radius.",
      societies: "Make your society directory, notices, and approved service options discoverable to verified flats.",
    },
  },
  {
    id: "select",
    step: "02",
    title: "Select",
    summary: "Compare structured variants, packages, schedules, or society tools with transparent details.",
    byRole: {
      residents: "Choose product variants, service packages + add-ons, or select your preferred pickup/delivery slot.",
      businesses: "Present organized categories, variant matrices, GST breakdowns, bulk rates, and live stock.",
      "service-partners": "Offer tiered service packages, add-ons, work portfolios, and accurate time slots.",
      societies: "Select flat units, committee roles, complaint categories, or specific gate/parking bays.",
    },
  },
  {
    id: "connect",
    step: "03",
    title: "Connect",
    summary: "Real-time Socket.IO messaging, enquiries, and society approvals connect people without friction.",
    byRole: {
      residents: "Chat 1:1 with shopkeepers or neighbours, RSVP to local events, or respond to gate pings.",
      businesses: "Receive direct customer enquiries and leads without losing messages in personal chats.",
      "service-partners": "Coordinate pre-visit clarifications and request RWA society service access approvals.",
      societies: "Broadcast announcements, launch polls, and connect guards directly to resident phones.",
    },
  },
  {
    id: "book-order",
    step: "04",
    title: "Book / Order",
    summary: "Complete checkouts via Razorpay or COD, lock time slots, or log gate & helpdesk requests.",
    byRole: {
      residents: "Place local shop orders or book home services with locked slots and a 4-digit Doorstep Safety PIN.",
      businesses: "Receive structured orders with itemized SKUs, payment mode, and pickup or delivery instructions.",
      "service-partners": "Accept or manage booking requests within configured daily capacity and buffer rules.",
      societies: "Log complaints, reserve guest parking slots, or issue pre-approved visitor passes.",
    },
  },
  {
    id: "track",
    step: "05",
    title: "Track",
    summary: "Live milestones, FCM push alerts, and SLA timelines keep every participant synchronized.",
    byRole: {
      residents: "Track order readiness, technician arrival status, complaint SLAs, and visitor gate logs.",
      businesses: "Update packing, pickup-ready, or out-for-delivery milestones and view repeat buyer trends.",
      "service-partners": "Advance 8-stage booking progress and verify arrival with the resident's 4-digit Safety PIN.",
      societies: "Monitor open helpdesk SLAs, multi-gate visitor entries, guard shifts, and parking occupancy.",
    },
  },
  {
    id: "experience",
    step: "06",
    title: "Experience",
    summary: "Verified reviews, transparent payouts, and calmer neighbourhood living compound over time.",
    byRole: {
      residents: "Leave booking-verified reviews, save favourite local stores, and enjoy an organized community.",
      businesses: "Build repeat local patronage supported by storefront analytics and targeted offers.",
      "service-partners": "Track completed job earnings, payout summaries, and authentic customer reviews.",
      societies: "Operate on clean, auditable society records across committees, residents, and gates.",
    },
  },
];

export interface JourneyStep {
  stepNumber: string;
  label: string;
  title: string;
  description: string;
  uiFocusTitle: string;
  uiFocusTag: string;
  uiChecklist: string[];
}

export interface RoleJourney {
  id: RoleId;
  title: string;
  subtitle: string;
  outcomeSummary: string;
  steps: JourneyStep[];
}

export const ROLE_JOURNEYS: RoleJourney[] = [
  {
    id: "residents",
    title: "Resident Journey",
    subtitle: "From setting your locality pin to doorstep fulfillment and community engagement",
    outcomeSummary: "One unified flow for local groceries, vetted home repairs, society notices, and neighbour chat.",
    steps: [
      {
        stepNumber: "Step 1",
        label: "Pin Location",
        title: "Verify Address & Join Locality",
        description:
          "Set your saved home address or map pin and connect your apartment unit if you live in a registered society.",
        uiFocusTitle: "Address & Society Selector",
        uiFocusTag: "Step 1 · Location",
        uiChecklist: [
          "Saved home/office addresses with locality & pincode",
          "Optional flat membership request to society admin",
          "Geo-matched home dashboard activated",
        ],
      },
      {
        stepNumber: "Step 2",
        label: "Discover & Compare",
        title: "Browse Nearby Shops, Services & Feed",
        description:
          "Explore verified neighbourhood shops with variants, home service packages, local events, and society notices.",
        uiFocusTitle: "Hyperlocal Discovery Feed",
        uiFocusTag: "Step 2 · Discovery",
        uiChecklist: [
          "Filter storefronts by category & pickup/delivery",
          "Inspect service packages, add-ons & safe terms",
          "Read geo-fenced neighbourhood updates",
        ],
      },
      {
        stepNumber: "Step 3",
        label: "Order or Book",
        title: "Select Variants or Slot & Checkout",
        description:
          "Add items to cart or select an open service time slot, then pay online via Razorpay or opt for Cash on Delivery.",
        uiFocusTitle: "Checkout & Slot Confirmation",
        uiFocusTag: "Step 3 · Transaction",
        uiChecklist: [
          "Variant & GST summary with active store offers",
          "Real-time provider slot respecting lunch/buffer caps",
          "4-digit Doorstep Safety PIN generated for service visit",
        ],
      },
      {
        stepNumber: "Step 4",
        label: "Live Tracking",
        title: "Track Delivery, Arrival & Safety PIN",
        description:
          "Receive Socket.IO and FCM updates as your order packs or your technician arrives and verifies your Safety PIN.",
        uiFocusTitle: "Real-Time Status & PIN Handshake",
        uiFocusTag: "Step 4 · Fulfillment",
        uiChecklist: [
          "Instant order ready / out-for-delivery alerts",
          "Share 4-digit PIN only at the doorstep",
          "1:1 real-time chat if coordination is needed",
        ],
      },
      {
        stepNumber: "Completion",
        label: "Completion",
        title: "Review, Reorder & Stay Connected",
        description:
          "Confirm completion, submit an authentic post-job review, and stay engaged with community polls and events.",
        uiFocusTitle: "Completed Lifecycle & Community",
        uiFocusTag: "Completed",
        uiChecklist: [
          "Verified review linked to completed transaction",
          "Saved storefront favourites for quick repeat orders",
          "Ongoing access to RWA vault, polls & events",
        ],
      },
    ],
  },
  {
    id: "businesses",
    title: "Business Owner Journey",
    subtitle: "From 6-step storefront onboarding to variant merchandising, orders, and analytics",
    outcomeSummary: "Turn a physical neighbourhood shop into an organized, pin-matched digital storefront.",
    steps: [
      {
        stepNumber: "Step 1",
        label: "6-Step Onboarding",
        title: "Register Store, Tax & Delivery Pin",
        description:
          "Complete the 6-step merchant setup with store identity, GST/tax details, bank/UPI account, and map coverage pin.",
        uiFocusTitle: "6-Step Business Onboarding",
        uiFocusTag: "Step 1 · Setup",
        uiChecklist: [
          "Storefront identity, timings & category selection",
          "Map pin & locality/pincode coverage bounds",
          "Bank & UPI settlement configuration",
        ],
      },
      {
        stepNumber: "Step 2",
        label: "2-Layer KYC",
        title: "Complete Dynamic Verification",
        description:
          "Upload identity and business verification documents for structured two-layer review by platform operations.",
        uiFocusTitle: "Two-Layer KYC Status Board",
        uiFocusTag: "Step 2 · Verification",
        uiChecklist: [
          "Layer 1: Owner identity verification",
          "Layer 2: Store/tax license verification",
          "Verified badge unlocked upon clearance",
        ],
      },
      {
        stepNumber: "Step 3",
        label: "7-Step Catalog",
        title: "Build Products, Variants & Pricing",
        description:
          "Launch products through the 7-step wizard with multi-photo media, specs, variant matrix, GST, and bulk pricing.",
        uiFocusTitle: "7-Step Product & Variant Matrix",
        uiFocusTag: "Step 3 · Merchandising",
        uiChecklist: [
          "Category-specific attribute fields",
          "Variant matrix across weights, sizes & packs",
          "Stock counts, GST & bulk tier discounts",
        ],
      },
      {
        stepNumber: "Step 4",
        label: "Orders & Leads",
        title: "Fulfill Orders & Answer Enquiries",
        description:
          "Process pickup and delivery orders, run local promotional offers, and reply to customer leads in real time.",
        uiFocusTitle: "Order & Enquiry Workspace",
        uiFocusTag: "Step 4 · Operations",
        uiChecklist: [
          "Incoming Razorpay and COD order queue",
          "Direct enquiry chat with nearby buyers",
          "Time-bound neighbourhood offers & campaigns",
        ],
      },
      {
        stepNumber: "Completion",
        label: "Completion",
        title: "Track Repeat Buyers & Store Analytics",
        description:
          "Monitor storefront visibility, lead conversion, and repeat neighbourhood customers from one dashboard.",
        uiFocusTitle: "Storefront Analytics Overview",
        uiFocusTag: "Completed",
        uiChecklist: [
          "Repeat customer insights across your locality",
          "Daily views, enquiries & order conversion trends",
          "Data-backed inventory restocking decisions",
        ],
      },
    ],
  },
  {
    id: "service-partners",
    title: "Service Provider Journey",
    subtitle: "From 5-step verification and shift setup to doorstep PIN delivery and payouts",
    outcomeSummary: "Structured service commerce for individual technicians and local service agencies.",
    steps: [
      {
        stepNumber: "Step 1",
        label: "5-Step Setup",
        title: "Create Individual or Agency Profile",
        description:
          "Complete the 5-step provider flow with personal/agency profile, trade documents, two-layer KYC, and service radius.",
        uiFocusTitle: "5-Step Provider & KYC Setup",
        uiFocusTag: "Step 1 · Onboarding",
        uiChecklist: [
          "Individual technician or multi-staff agency profile",
          "Trade certificates & confidential KYC uploads",
          "City, locality, pincode & radius configuration",
        ],
      },
      {
        stepNumber: "Step 2",
        label: "Packages & Slots",
        title: "Configure Packages, Breaks & Capacity",
        description:
          "Publish service packages, add-ons, portfolio photos, working hours, lunch breaks, buffers, and daily capacity.",
        uiFocusTitle: "Schedule, Lunch Break & Capacity Engine",
        uiFocusTag: "Step 2 · Configuration",
        uiChecklist: [
          "Base packages + optional add-on pricing",
          "Weekly availability, lunch break & buffer minutes",
          "Daily concurrent booking capacity limits",
        ],
      },
      {
        stepNumber: "Step 3",
        label: "Society Access",
        title: "Request Society Approval & Accept Jobs",
        description:
          "Apply for society service access with RWAs and receive real-time booking requests with locked price snapshots.",
        uiFocusTitle: "Society Access & Booking Queue",
        uiFocusTag: "Step 3 · Bookings",
        uiChecklist: [
          "RWA society service approval request status",
          "Real-time booking request alerts via push/Socket.IO",
          "Accept/decline with full package & address summary",
        ],
      },
      {
        stepNumber: "Step 4",
        label: "Doorstep PIN",
        title: "Travel & Verify 4-Digit Safety PIN",
        description:
          "Update live booking progress (On the Way) and verify the resident's 4-digit Safety PIN before starting work.",
        uiFocusTitle: "8-Stage Execution & Safety PIN",
        uiFocusTag: "Step 4 · On-Site",
        uiChecklist: [
          "One-tap status progression on mobile",
          "Mandatory 4-digit Safety PIN check at doorstep",
          "Clear add-on scope confirmation",
        ],
      },
      {
        stepNumber: "Completion",
        label: "Completion",
        title: "Complete Job, Earn & Collect Reviews",
        description:
          "Mark service complete, track earnings and payout summaries, and grow credibility via verified job reviews.",
        uiFocusTitle: "Earnings & Verified Reviews",
        uiFocusTag: "Completed",
        uiChecklist: [
          "Completed job payout & Razorpay/COD breakdown",
          "Single verified review per completed booking",
          "Higher neighbourhood trust & repeat demand",
        ],
      },
    ],
  },
  {
    id: "societies",
    title: "Society Admin Journey",
    subtitle: "From society onboarding and member approval to multi-gate security and smart parking",
    outcomeSummary: "A single digital operating system for RWA admins, committees, residents, and gate guards.",
    steps: [
      {
        stepNumber: "Step 1",
        label: "Society Setup",
        title: "Onboard Complex, Flats & Committees",
        description:
          "Register your society profile, configure towers/flats, define parking areas, and set up RWA committee roles.",
        uiFocusTitle: "Society Structure & Committee Setup",
        uiFocusTag: "Step 1 · Onboarding",
        uiChecklist: [
          "Society address, pin & multi-gate definitions",
          "Tower/flat inventory and committee RBAC roles",
          "Emergency directory & document vault initialized",
        ],
      },
      {
        stepNumber: "Step 2",
        label: "Verify Residents",
        title: "Approve Members, Vehicles & Staff",
        description:
          "Verify resident join requests, register flat vehicles, enroll domestic workers, and schedule guard rosters.",
        uiFocusTitle: "Resident, Vehicle & Helper Registry",
        uiFocusTag: "Step 2 · Verification",
        uiChecklist: [
          "Pending flat occupancy approval queue",
          "Resident vehicle registry linked to parking slots",
          "Domestic staff passes & guard shift schedules",
        ],
      },
      {
        stepNumber: "Step 3",
        label: "Engage & Govern",
        title: "Publish Notices, Polls & Helpdesk SLAs",
        description:
          "Send pinned circulars, launch resident polls, approve external service partners, and assign complaints with SLAs.",
        uiFocusTitle: "RWA Governance & Helpdesk SLA",
        uiFocusTag: "Step 3 · Operations",
        uiChecklist: [
          "Priority announcements & document vault updates",
          "Tamper-guarded community polls & voting",
          "Complaint assignment to staff with SLA timers",
        ],
      },
      {
        stepNumber: "Step 4",
        label: "Gate & Parking",
        title: "Run Multi-Gate Console & Parking Grid",
        description:
          "Guards handle visitor/delivery check-ins, domestic helper entry, guest parking bookings, and violation logs.",
        uiFocusTitle: "Gate Security & Visual Slot Grid",
        uiFocusTag: "Step 4 · Security",
        uiChecklist: [
          "Live visitor arrival approval pings to flats",
          "Visual parking slot grid & guest bay allocation",
          "Parking violation capture with audit history",
        ],
      },
      {
        stepNumber: "Completion",
        label: "Completion",
        title: "Transparent, Auditable Society Living",
        description:
          "Operate with full accountability across committees, maintenance staff, guards, and every resident household.",
        uiFocusTitle: "Unified Society Audit & Oversight",
        uiFocusTag: "Completed",
        uiChecklist: [
          "Complete audit logs across approvals & parking",
          "Measurable complaint resolution turnaround",
          "Seamless integration with local shops & services",
        ],
      },
    ],
  },
];
