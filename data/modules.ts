import type { RoleId } from "./roles";

export type PillarId =
  | "identity-location"
  | "resident-superapp"
  | "society-management"
  | "business-suite"
  | "provider-suite"
  | "super-admin";

export interface PlatformPillar {
  id: PillarId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  primaryAudience: string;
  href: string;
  moduleIds: string[];
  capabilities: string[];
}

export interface DocumentedModule {
  id: string;
  number: string;
  name: string;
  pillarId: PillarId;
  roles: RoleId[];
  problem: string;
  solution: string;
  howItWorks: string;
  benefit: string;
  subsystems: string[];
}

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    id: "identity-location",
    number: "01",
    title: "Identity, Onboarding & Location Intelligence",
    shortTitle: "Identity & Location",
    description:
      "Multi-role account onboarding, OTP authentication, device registration, and hierarchical location matching across city, locality, and pincode.",
    primaryAudience: "All Ecosystem Roles",
    href: "/platform#pillar-identity-location",
    moduleIds: ["mod-01", "mod-02"],
    capabilities: [
      "Role-aware onboarding & JWT sessions",
      "Normalized location master & pin matching",
      "Saved customer addresses & coverage origins",
    ],
  },
  {
    id: "resident-superapp",
    number: "02",
    title: "Resident & Customer Super-App",
    shortTitle: "Resident Super-App",
    description:
      "Unified daily interface combining local shopping, home service booking, neighbourhood social feed, communities, events, and real-time chat.",
    primaryAudience: "Residents & Customers",
    href: "/solutions/residents",
    moduleIds: ["mod-03", "mod-04", "mod-05", "mod-06"],
    capabilities: [
      "Unified home dashboard & geo-fenced feed",
      "Marketplace checkout & slot booking",
      "Communities, events RSVP & 1:1/group chat",
    ],
  },
  {
    id: "society-management",
    number: "03",
    title: "Society & Apartment Management",
    shortTitle: "Society & RWA",
    description:
      "End-to-end digital RWA administration covering flat onboarding, notices, voting, SLA complaints, multi-gate security, guard shifts, and smart parking.",
    primaryAudience: "RWAs, Committees & Guards",
    href: "/solutions/societies",
    moduleIds: ["mod-12", "mod-13", "mod-14"],
    capabilities: [
      "Resident approval, committees & helpdesk SLAs",
      "Multi-gate visitor, delivery & worker console",
      "Visual parking slot grid & vehicle registry",
    ],
  },
  {
    id: "business-suite",
    number: "04",
    title: "Business Owner Partner Suite",
    shortTitle: "Business Suite",
    description:
      "Complete local merchant stack featuring 6-step onboarding, two-layer KYC, 7-step product wizard, dynamic variants, offers, orders, and lead analytics.",
    primaryAudience: "Local Shops & Merchants",
    href: "/solutions/businesses",
    moduleIds: ["mod-07", "mod-08", "mod-09"],
    capabilities: [
      "Two-layer KYC, GST & bank/UPI setup",
      "Dynamic variant matrix, GST & bulk pricing",
      "Orders, customer leads & storefront analytics",
    ],
  },
  {
    id: "provider-suite",
    number: "05",
    title: "Service Provider Partner Suite",
    shortTitle: "Service Partner Suite",
    description:
      "Individual and agency service workspace with 5-step onboarding, packages, add-ons, lunch-break scheduling, booking capacity, and society entry approvals.",
    primaryAudience: "Technicians & Agencies",
    href: "/solutions/service-partners",
    moduleIds: ["mod-10", "mod-11"],
    capabilities: [
      "Packages, add-ons & work portfolio media",
      "Working hours, breaks & daily booking caps",
      "Doorstep PIN verification & payout summaries",
    ],
  },
  {
    id: "super-admin",
    number: "06",
    title: "Super Admin & Platform Governance",
    shortTitle: "Admin & Governance",
    description:
      "Centralized Next.js governance portal enforcing RBAC/PBAC permissions, KYC approvals, moderation queues, payment workflows, and audit trails.",
    primaryAudience: "Platform Operations & Moderators",
    href: "/platform#pillar-super-admin",
    moduleIds: ["mod-15"],
    capabilities: [
      "Role & permission-based access control",
      "Two-layer KYC & listing moderation",
      "Notifications, Razorpay/COD & audit logs",
    ],
  },
];

export const DOCUMENTED_MODULES: DocumentedModule[] = [
  {
    id: "mod-01",
    number: "01",
    name: "Identity, Authentication & Multi-Role Profiles",
    pillarId: "identity-location",
    roles: ["residents", "businesses", "service-partners", "societies"],
    problem: "Separate logins and inconsistent user profiles make multi-role participation across neighbourhoods difficult.",
    solution: "Unified registration, OTP/token authentication, user profiles, and multi-device FCM token registration.",
    howItWorks: "Users authenticate once, select or manage role profiles, and receive role-appropriate access scopes.",
    benefit: "Consistent identity across consumer, partner, and society workflows with clean security boundaries.",
    subsystems: ["Auth & OTP", "User Profiles", "Device Registry"],
  },
  {
    id: "mod-02",
    number: "02",
    name: "Location Master & Pin-Based Coverage",
    pillarId: "identity-location",
    roles: ["residents", "businesses", "service-partners", "societies"],
    problem: "Free-text locality names cause missed deliveries and irrelevant out-of-area search results.",
    solution: "Normalized Country-State-City-Locality-Pincode hierarchy with saved resident addresses and map-pin radius matching.",
    howItWorks: "Businesses and providers define exact coverage pins and radii; residents browse strictly matched local offerings.",
    benefit: "Accurate hyperlocal discovery and reliable doorstep fulfillment without manual address confusion.",
    subsystems: ["Location Hierarchy", "Saved Addresses", "Coverage Radius"],
  },
  {
    id: "mod-03",
    number: "03",
    name: "Neighbourhood Social Feed & Discovery",
    pillarId: "resident-superapp",
    roles: ["residents"],
    problem: "Important local recommendations and civic updates are fragmented across noisy social channels.",
    solution: "Geo-fenced home feed with posts, media, likes, comments, shares, saved posts, neighbour follows, and reporting.",
    howItWorks: "Posts and nearby discoveries filter by active neighbourhood location so feeds stay locally relevant.",
    benefit: "Cleaner community engagement anchored to real nearby residents and verified local voices.",
    subsystems: ["Home & Feed", "Posts & Interactions", "Follow & Reports"],
  },
  {
    id: "mod-04",
    number: "04",
    name: "Communities & Interest Groups",
    pillarId: "resident-superapp",
    roles: ["residents", "societies"],
    problem: "Neighbourhood clubs and residential circles lack structured member moderation and shared resource spaces.",
    solution: "Categorized public and private communities with join-request approvals, announcements, polls, and shared files.",
    howItWorks: "Members discover nearby groups, request access, participate in polls, and sync automatically with group chats.",
    benefit: "Structured group communication with role-based moderation and zero orphan-admin gaps.",
    subsystems: ["Community Directory", "Join Approvals", "Polls & Announcements"],
  },
  {
    id: "mod-05",
    number: "05",
    name: "Local Events & RSVP Coordination",
    pillarId: "resident-superapp",
    roles: ["residents", "societies"],
    problem: "Local workshops, cultural gatherings, and society events struggle with attendance tracking and reminders.",
    solution: "Categorized neighbourhood events with invitations, participant tracking, RSVP statuses, and event discussions.",
    howItWorks: "Organizers publish event details with location pins; nearby residents RSVP and receive scheduled alerts.",
    benefit: "Higher neighbourhood participation with clear organizer visibility over RSVPs.",
    subsystems: ["Event Catalog", "Invitations", "RSVP Management"],
  },
  {
    id: "mod-06",
    number: "06",
    name: "Real-Time Messaging & Presence",
    pillarId: "resident-superapp",
    roles: ["residents", "businesses", "service-partners"],
    problem: "Sharing personal phone numbers just to ask a shopkeeper or neighbour a quick question compromises privacy.",
    solution: "Socket.IO powered 1:1 and group messaging with presence indicators, read receipts, pins, reactions, and media sharing.",
    howItWorks: "Residents, merchants, and community members chat directly inside scoped rooms without exposing raw contact numbers.",
    benefit: "Instant communication across enquiries, bookings, and community circles with read receipts and moderation.",
    subsystems: ["1:1 & Group Chat", "Socket.IO Presence", "Receipts & Pins"],
  },
  {
    id: "mod-07",
    number: "07",
    name: "Business Onboarding & Two-Layer KYC",
    pillarId: "business-suite",
    roles: ["businesses"],
    problem: "Unverified merchant listings erode buyer trust and lack tax, bank, or delivery-area clarity.",
    solution: "Structured 6-step business onboarding capturing identity, GST/tax details, map-pin coverage, bank/UPI, and 2-layer KYC.",
    howItWorks: "Merchants submit documents step by step; compliance checks validate identity and storefront eligibility.",
    benefit: "Trusted local storefronts ready to accept verified digital and COD orders.",
    subsystems: ["6-Step Onboarding", "2-Layer Business KYC", "Tax & Bank/UPI"],
  },
  {
    id: "mod-08",
    number: "08",
    name: "Product Catalog, Variants, Offers & Orders",
    pillarId: "business-suite",
    roles: ["businesses", "residents"],
    problem: "Local retailers struggle to show size/pack variants, bulk pricing, GST, and pickup/delivery choices online.",
    solution: "7-step product creation wizard, category specifications, dynamic variant matrix, inventory, offers, and order handling.",
    howItWorks: "Shops publish structured SKUs with media and offers; residents add variants to cart and choose delivery or store pickup.",
    benefit: "Full storefront commerce capability tailored to neighbourhood retail and wholesale dynamics.",
    subsystems: ["7-Step Product Wizard", "Variant & GST Matrix", "Pickup & Delivery Orders"],
  },
  {
    id: "mod-09",
    number: "09",
    name: "Business Enquiries, Leads & Analytics",
    pillarId: "business-suite",
    roles: ["businesses"],
    problem: "Shopkeepers rarely have visibility into customer inquiries, repeat buyers, or campaign response.",
    solution: "Unified lead inbox, repeat customer tracking, hyperlocal offers/banners, and daily storefront analytics.",
    howItWorks: "Customer inquiries and order histories flow into business analytics alongside offer engagement summaries.",
    benefit: "Actionable insights that help local businesses retain neighbourhood customers.",
    subsystems: ["Customer Leads", "Repeat Buyer Insights", "Storefront Analytics"],
  },
  {
    id: "mod-10",
    number: "10",
    name: "Service Partner Onboarding, Shifts & Society Access",
    pillarId: "provider-suite",
    roles: ["service-partners", "societies"],
    problem: "Technicians and agencies lack digital scheduling controls and formal verification for gated communities.",
    solution: "5-step individual/agency onboarding, 2-layer KYC, service radius, working hours, lunch breaks, capacity, and society approvals.",
    howItWorks: "Providers configure shifts and capacity caps; RWAs can approve verified providers for society service entry.",
    benefit: "Predictable slot availability and gated-community trust without manual gate delays.",
    subsystems: ["5-Step Provider Flow", "Slot & Break Engine", "Society Service Access"],
  },
  {
    id: "mod-11",
    number: "11",
    name: "Service Listings, Packages, Bookings & Doorstep PIN",
    pillarId: "provider-suite",
    roles: ["service-partners", "residents"],
    problem: "Unclear service pricing and unverified technician arrivals create friction and safety concerns.",
    solution: "Service listings with packages, add-ons, portfolios, 8-stage booking tracking, doorstep 4-digit PIN, and verified reviews.",
    howItWorks: "Residents pick packages and slots, track status updates, verify arrival via 4-digit PIN, and leave post-service reviews.",
    benefit: "Transparent pricing, protected arrival handshakes, and structured earnings tracking for partners.",
    subsystems: ["Packages & Add-ons", "Booking Lifecycle", "Doorstep Safety PIN"],
  },
  {
    id: "mod-12",
    number: "12",
    name: "Society Administration, Polls, Helpdesk & Vault",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    problem: "RWA committees juggle spreadsheets, notice boards, and messaging groups for flats, complaints, and documents.",
    solution: "Society onboarding, flat/resident approvals, committees, notices, voting polls, SLA complaints, document vault, and emergency directory.",
    howItWorks: "Admins onboard flats and committee roles, publish notices/polls, assign helpdesk staff with SLAs, and organize society documents.",
    benefit: "Transparent, auditable society governance accessible to every verified resident.",
    subsystems: ["Flats & Committees", "Notices, Polls & Vault", "Helpdesk & SLA"],
  },
  {
    id: "mod-13",
    number: "13",
    name: "Gate Security, Visitors, Guards & Domestic Staff",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    problem: "Manual paper gatebooks slow down visitor entry and provide weak shift-handover visibility.",
    solution: "Multi-gate security console with visitor check-in/out, delivery/vendor logs, domestic worker passes, and guard rosters/shifts.",
    howItWorks: "Security guards log arrivals across designated gates, ping residents for approval, and manage shift handovers digitally.",
    benefit: "Faster, traceable gate operations across residents, deliveries, daily helpers, and security personnel.",
    subsystems: ["Multi-Gate Console", "Visitor & Delivery Log", "Guards, Shifts & Helpers"],
  },
  {
    id: "mod-14",
    number: "14",
    name: "Smart Parking, Vehicle Registry & Violations",
    pillarId: "society-management",
    roles: ["societies", "residents"],
    problem: "Unregistered vehicles and manual guest-parking tracking trigger recurring resident disputes.",
    solution: "Parking areas, interactive slot grid, resident vehicle registry, guest parking reservations, and violation audit history.",
    howItWorks: "Admins map slots by area, link resident vehicles, reserve guest bays, and record violations with timestamps.",
    benefit: "Clear slot utilization and conflict-free parking accountability across the complex.",
    subsystems: ["Slot Grid & Areas", "Vehicle Registry", "Guest Parking & Audits"],
  },
  {
    id: "mod-15",
    number: "15",
    name: "Notifications, Payments, RBAC/PBAC & Super Admin",
    pillarId: "super-admin",
    roles: ["residents", "businesses", "service-partners", "societies"],
    problem: "Multi-sided platforms fail without reliable background notifications, payment choices, and strict permission boundaries.",
    solution: "BullMQ workers, FCM push alerts, Razorpay online + COD workflows, granular RBAC/PBAC access, and Next.js Super Admin oversight.",
    howItWorks: "Domain events dispatch real-time and push alerts while Super Admins govern KYC queues, moderation, and audit logs.",
    benefit: "Enterprise-grade operational reliability, financial flexibility, and accountable platform governance.",
    subsystems: ["FCM & BullMQ Alerts", "Razorpay & COD", "Super Admin & RBAC/PBAC"],
  },
];
