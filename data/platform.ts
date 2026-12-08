export interface ArchitectureLayer {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  components: string[];
  responsibilities: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "participants",
    order: "Layer 01",
    title: "Four Ecosystem Participants",
    subtitle: "Residents · Local Businesses · Service Partners · Societies / RWA",
    badge: "Multi-Role Entry",
    summary:
      "Every participant enters SmartGali through a role-aware experience tailored to their neighbourhood needs, permissions, and locality boundaries.",
    components: [
      "Residents & Customers",
      "Local Business Owners",
      "Service Providers & Agencies",
      "Society Admins, Committee & Guards",
    ],
    responsibilities: [
      "Unified identity with strict separation of resident, merchant, provider, and RWA capabilities.",
      "Guest-safe public discovery paired with authenticated transaction and governance gates.",
    ],
  },
  {
    id: "flutter-app",
    order: "Layer 02",
    title: "Unified SmartGali Application",
    subtitle: "Cross-Platform Flutter Mobile Experience",
    badge: "Client Experience",
    summary:
      "A single cross-platform Flutter application serving consumer discovery, merchant catalog management, service partner scheduling, and resident/guard society tools.",
    components: [
      "Flutter Cross-Platform App (Android & iOS)",
      "Location Pin & Address Selector",
      "Role-Aware Dashboards & Cart Flows",
      "Doorstep Safety PIN & Live Tracking Views",
    ],
    responsibilities: [
      "Delivers consistent neighbourhood commerce, services, feed, chat, and society screens.",
      "Receives real-time Socket.IO events and Firebase Cloud Messaging notifications.",
    ],
  },
  {
    id: "modules",
    order: "Layer 03",
    title: "Platform Services & 15 Core Modules",
    subtitle: "Domain-Separated Capabilities Across 6 Pillars",
    badge: "15 Modules",
    summary:
      "Modular domain services encapsulate onboarding, KYC workflows, variant catalogs, booking slot engines, gate operations, smart parking, and community feeds.",
    components: [
      "Identity & Location Intelligence",
      "Marketplace, Variants & Orders",
      "Service Slots, Capacity & PIN",
      "Society Helpdesk, Gates & Parking",
    ],
    responsibilities: [
      "Enforces domain state machines across bookings, orders, complaints, and join approvals.",
      "Separates public catalog projections from confidential KYC and personal documents.",
    ],
  },
  {
    id: "backend",
    order: "Layer 04",
    title: "Modular Node.js / Express Backend",
    subtitle: "API Layer, Validation & Access Enforcement",
    badge: "Service Core",
    summary:
      "Structured Node.js and Express backend coordinating REST workflows, schema validation, role/permission guards, and transactional business logic.",
    components: [
      "Node.js + Express Modular Routes",
      "Sequelize ORM Layer",
      "Role & Permission Guards (RBAC + PBAC)",
      "Razorpay Payment & COD Order Workflows",
    ],
    responsibilities: [
      "Validates payloads, checks role/society ownership, and isolates tenant boundaries.",
      "Processes online checkout via Razorpay alongside COD eligibility workflows.",
    ],
  },
  {
    id: "data-realtime",
    order: "Layer 05",
    title: "MySQL + Redis + Real-Time Infrastructure",
    subtitle: "Sequelize + MySQL · Redis · Socket.IO · BullMQ · FCM",
    badge: "Data & Real-Time",
    summary:
      "Relational persistence in MySQL paired with Redis caching, Socket.IO live rooms, BullMQ background workers, and Firebase Cloud Messaging delivery.",
    components: [
      "Sequelize + MySQL Relational Storage",
      "Redis Caching & Presence Layer",
      "Socket.IO Chat & Live Status Events",
      "BullMQ Queues & Firebase Cloud Messaging",
    ],
    responsibilities: [
      "Delivers instant chat, visitor arrival pings, order updates, and background notification jobs.",
      "Supports transactional outbox reliability and scalable caching across neighbourhoods.",
    ],
  },
  {
    id: "governance",
    order: "Layer 06",
    title: "Super Admin & Platform Governance",
    subtitle: "Next.js Super Admin Portal & Compliance Controls",
    badge: "Oversight",
    summary:
      "Dedicated Next.js Super Admin portal for platform operators to oversee two-layer KYC queues, location masters, moderation reports, and audit logs.",
    components: [
      "Next.js Super Admin Portal",
      "Two-Layer Business & Provider KYC Review",
      "Location Master & Category Taxonomy Control",
      "Content Moderation & Audit History",
    ],
    responsibilities: [
      "Protects marketplace trust through structured KYC review and role-permission governance.",
      "Maintains accountable operational records across admin and society actions.",
    ],
  },
];

export interface TechStackCard {
  name: string;
  category: string;
  description: string;
}

export const TECH_STACK_ITEMS: TechStackCard[] = [
  {
    name: "Flutter Cross-Platform App",
    category: "Client Application",
    description: "Unified mobile experience for residents, local shopkeepers, service partners, and society guards.",
  },
  {
    name: "Node.js + Express Backend",
    category: "Application Server",
    description: "Modular domain services powering onboarding, marketplace catalogs, bookings, and society workflows.",
  },
  {
    name: "Sequelize + MySQL",
    category: "Relational Database",
    description: "Structured relational persistence for users, locations, orders, bookings, society units, and audit logs.",
  },
  {
    name: "Redis Caching & Real-Time",
    category: "Low-Latency Cache",
    description: "High-speed caching, rate-limiting support, and presence infrastructure for active neighbourhoods.",
  },
  {
    name: "Socket.IO Communication",
    category: "Live Event Layer",
    description: "Real-time 1:1 and community chat, live booking status updates, and gate visitor arrival events.",
  },
  {
    name: "BullMQ Background Workers",
    category: "Async Processing",
    description: "Reliable background job processing for notifications, outbox delivery, and operational tasks.",
  },
  {
    name: "Firebase Cloud Messaging",
    category: "Push Notifications",
    description: "Targeted push alerts for orders, service slots, community announcements, and gate approvals.",
  },
  {
    name: "Razorpay & COD Workflows",
    category: "Payments & Settlement",
    description: "Online payment integration via Razorpay paired with flexible Cash on Delivery support.",
  },
  {
    name: "Next.js Super Admin Portal",
    category: "Platform Governance",
    description: "Administrative command portal for KYC approvals, moderation, location masters, and RBAC/PBAC control.",
  },
];

export interface TrustCapability {
  title: string;
  description: string;
  tag: string;
}

export const TRUST_CAPABILITIES: TrustCapability[] = [
  {
    title: "Location Hierarchy & Pin-Based Matching",
    description:
      "Normalized city, locality, and pincode structures ensure residents match accurately with nearby shops, providers, and societies.",
    tag: "Geo-Matched",
  },
  {
    title: "Configurable Two-Layer KYC Workflows",
    description:
      "Multi-step onboarding separates initial identity capture from document and compliance verification before storefronts or services go live.",
    tag: "Verified Partners",
  },
  {
    title: "Role & Permission-Based Access (RBAC + PBAC)",
    description:
      "Clear access boundaries distinguish Guests, Residents, Business Owners, Service Providers, RWA Committees, Guards, and Platform Admins.",
    tag: "Scoped Access",
  },
  {
    title: "Online Payments (Razorpay) & COD Options",
    description:
      "Supports digital checkout via Razorpay as well as Cash on Delivery workflows suited to local Indian neighbourhood habits.",
    tag: "Flexible Checkout",
  },
  {
    title: "Real-Time Notifications & Live Events",
    description:
      "Socket.IO, BullMQ queues, and Firebase Cloud Messaging keep residents, merchants, guards, and partners synchronized in real time.",
    tag: "Event-Driven",
  },
  {
    title: "Protected Document Handling & Audit Trails",
    description:
      "Society vaults, KYC records, and administrative actions follow scoped visibility rules and recorded audit trails.",
    tag: "Governed Records",
  },
];

export const RBAC_ROLES = [
  {
    role: "Resident / Customer",
    scope: "Neighbourhood & Society Member",
    permissions: "Shop storefronts, book services, verify doorstep PIN, vote in society polls, raise complaints, approve visitors.",
  },
  {
    role: "Local Business Owner",
    scope: "Verified Merchant Storefront",
    permissions: "6-step onboarding, manage catalog variants, inventory, GST/bulk pricing, offers, local orders, and customer leads.",
  },
  {
    role: "Service Partner / Agency",
    scope: "Verified Trade Workspace",
    permissions: "5-step onboarding, packages, add-ons, shift/break scheduling, booking acceptance, doorstep PIN confirmation, payouts.",
  },
  {
    role: "Society Admin / Committee",
    scope: "RWA & Complex Operations",
    permissions: "Approve flats & residents, publish notices & polls, assign complaint SLAs, approve service access, manage parking & rosters.",
  },
  {
    role: "Gate Security Guard",
    scope: "Assigned Gate & Shift",
    permissions: "Check in/out visitors, log deliveries & vendors, verify domestic helper passes, coordinate shift handovers.",
  },
  {
    role: "Super Admin & Moderators",
    scope: "Platform-Wide Governance",
    permissions: "Two-layer KYC approvals, category & location master management, content moderation, RBAC/PBAC policies, audit oversight.",
  },
] as const;
