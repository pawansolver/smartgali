import type { Locale } from "@/data/i18n/types";

export interface UiDictionary {
  nav: {
    home: string;
    solutions: string;
    platform: string;
    forBusinesses: string;
    forSocieties: string;
    howItWorks: string;
    about: string;
    requestDemo: string;
    login: string;
    getApp: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    solutionItems: {
      residents: { label: string; desc: string };
      businesses: { label: string; desc: string };
      servicePartners: { label: string; desc: string };
      societies: { label: string; desc: string };
    };
  };
  footer: {
    brandTagline: string;
    brandDesc: string;
    languageHeading: string;
    columns: {
      solutions: string;
      platform: string;
      partnerships: string;
      legal: string;
    };
    links: {
      residents: string;
      businesses: string;
      servicePartners: string;
      societies: string;
      enterpriseOverview: string;
      sixPillars: string;
      fifteenModules: string;
      howItWorks: string;
      about: string;
      bizOnboarding: string;
      srvOnboarding: string;
      societyConsole: string;
      partnerWithUs: string;
      requestDemo: string;
      contact: string;
      privacy: string;
      terms: string;
    };
    copyright: string;
    disclaimer: string;
  };
  home: {
    heroBadge: string;
    heroTitlePrefix: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    heroDescription: string;
    primaryCta: string;
    secondaryCta: string;
    trustPills: string[];
    heroPanelEyebrow: string;
    heroPanelSubtitle: string;
    illustrativePreview: string;
    exploreSolution: string;
    sharedCoreNote: string;
    viewArchitecture: string;
    problemEyebrow: string;
    problemTitle: string;
    problemDesc: string;
    everydayFriction: string;
    smartGaliSolution: string;
    rolesEyebrow: string;
    rolesTitle: string;
    rolesDesc: string;
    allFourRoles: string;
    roleWorkspaceTag: string;
    previewTag: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsDesc: string;
    pillarWord: string;
    inspectPillar: string;
    exploreAll15Btn: string;
    showcaseEyebrow: string;
    showcaseTitle: string;
    showcaseDesc: string;
    viewFullSolution: string;
    workflowEyebrow: string;
    workflowTitle: string;
    workflowDesc: string;
    stageWord: string;
    exploreJourneysBtn: string;
    trustEyebrow: string;
    trustTitle: string;
    trustDesc: string;
    faqEyebrow: string;
    faqTitle: string;
    faqDesc: string;
  };
  cta: {
    badge: string;
    defaultTitle: string;
    defaultSubtitle: string;
    requestDemo: string;
    partnerWithUs: string;
  };
  solutionsShared: {
    exploreArchitecture: string;
    allGroup: string;
    showingPrefix: string;
    ofWord: string;
    documentedCapabilities: string;
    problemLabel: string;
    solutionLabel: string;
    howItWorksLabel: string;
    benefitLabel: string;
  };
  solutionPages: {
    residents: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      highlights: string[];
      mockupEyebrow: string;
      mockupTitle: string;
      mockupDesc: string;
      gridEyebrow: string;
      gridTitle: string;
      gridDesc: string;
      ctaTitle: string;
      ctaSubtitle: string;
    };
    businesses: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      highlights: string[];
      mockupEyebrow: string;
      mockupTitle: string;
      mockupDesc: string;
      gridEyebrow: string;
      gridTitle: string;
      gridDesc: string;
      ctaTitle: string;
      ctaSubtitle: string;
    };
    servicePartners: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      highlights: string[];
      mockupEyebrow: string;
      mockupTitle: string;
      mockupDesc: string;
      gridEyebrow: string;
      gridTitle: string;
      gridDesc: string;
      ctaTitle: string;
      ctaSubtitle: string;
    };
    societies: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      highlights: string[];
      mockupEyebrow: string;
      mockupTitle: string;
      mockupDesc: string;
      fourViewsTitle: string;
      workspaceSuffix: string;
      gridEyebrow: string;
      gridTitle: string;
      gridDesc: string;
      ctaTitle: string;
      ctaSubtitle: string;
    };
  };
  platformPage: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    archEyebrow: string;
    archTitle: string;
    archDesc: string;
    inspectorTitle: string;
    componentsHeading: string;
    responsibilitiesHeading: string;
    securityNote: string;
    stackEyebrow: string;
    stackTitle: string;
    stackDesc: string;
    modulesEyebrow: string;
    modulesTitle: string;
    modulesDesc: string;
    moduleSingular: string;
    modulePlural: string;
    showAll15: string;
    filterModulesInPillar: string;
    all15Heading: string;
    all15Desc: string;
    all15Pill: string;
    modulePrefix: string;
    rbacEyebrow: string;
    rbacTitle: string;
    rbacDesc: string;
  };
  howItWorksPage: {
    eyebrow: string;
    title: string;
    description: string;
    clickToInspect: string;
    contextualMockupPrefix: string;
  };
  aboutPage: {
    badge: string;
    title: string;
    description: string;
    whatTitle: string;
    whatP1: string;
    whatP2: string;
    whyTitle: string;
    whyP1: string;
    whyP2: string;
    philosophyEyebrow: string;
    philosophyTitle: string;
    philosophyDesc: string;
    philosophyCards: { title: string; body: string }[];
    participantsEyebrow: string;
    participantsTitle: string;
    exploreRolePrefix: string;
    solutionSuffix: string;
    techEyebrow: string;
    techTitle: string;
    techBody: string;
    techCta: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    whoHeading: string;
    whoItems: { title: string; desc: string }[];
    demoModeHeading: string;
    demoModeDesc: string;
    faqEyebrow: string;
    faqTitle: string;
    form: {
      noticeBold: string;
      noticeBody: string;
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      organization: string;
      organizationPlaceholder: string;
      role: string;
      roles: { value: "Resident" | "Business Owner" | "Service Provider" | "RWA" | "Other"; label: string }[];
      city: string;
      cityPlaceholder: string;
      requirement: string;
      requirements: { value: string; label: string }[];
      customRequirementLabel: string;
      customRequirementPlaceholder: string;
      customToggleLabel: string;
      usePresetsLabel: string;
      message: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      submitErrorFallback: string;
      errors: {
        fullName: string;
        email: string;
        phone: string;
        organization: string;
        city: string;
        requirement: string;
        message: string;
      };
      submittedBannerBold: string;
      submittedBannerBody: string;
      submittedTitle: string;
      submittedSubtitle: string;
      referenceLabel: string;
      copyBtn: string;
      copiedBtn: string;
      resetBtn: string;
    };
  };
  legal: {
    backHome: string;
    draftBadge: string;
    privacy: {
      title: string;
      intro: string;
      sections: { heading: string; body: string }[];
    };
    terms: {
      title: string;
      intro: string;
      sections: { heading: string; body: string }[];
    };
  };
  backToTop: string;
}

export const UI_STRINGS: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      home: "Home",
      solutions: "Solutions",
      platform: "Platform",
      forBusinesses: "For Businesses",
      forSocieties: "For Societies",
      howItWorks: "How It Works",
      about: "About",
      requestDemo: "Request a Demo",
      login: "Login",
      getApp: "Get the App",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageLabel: "Language",
      solutionItems: {
        residents: {
          label: "Residents & Customers",
          desc: "Shop nearby, book verified services, and connect locally.",
        },
        businesses: {
          label: "Local Businesses",
          desc: "Digital storefronts, variants, GST pricing, and orders.",
        },
        servicePartners: {
          label: "Service Partners",
          desc: "Packages, slot capacity, doorstep PIN, and payouts.",
        },
        societies: {
          label: "Societies & RWA",
          desc: "Governance, helpdesk SLAs, gate security, and parking.",
        },
      },
    },
    footer: {
      brandTagline: "Har Gali Smart, Har Pados Connected.",
      brandDesc:
        "SmartGali brings local shopping, home services, neighbourhood communities, and society operations into a single role-aware digital ecosystem.",
      languageHeading: "Display Language",
      columns: {
        solutions: "Solutions",
        platform: "Platform",
        partnerships: "Partnerships & Societies",
        legal: "Contact & Legal",
      },
      links: {
        residents: "Residents & Customers",
        businesses: "Local Businesses",
        servicePartners: "Service Partners",
        societies: "Societies & RWA",
        enterpriseOverview: "Enterprise Overview",
        sixPillars: "Six Platform Pillars",
        fifteenModules: "15 Documented Modules",
        howItWorks: "How SmartGali Works",
        about: "About SmartGali",
        bizOnboarding: "Business Storefront Onboarding",
        srvOnboarding: "Service Partner Onboarding",
        societyConsole: "Society & Gate Console",
        partnerWithUs: "Partner With SmartGali",
        requestDemo: "Request a Demo",
        contact: "Contact SmartGali",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
      },
      copyright: "SmartGali. Public Product & Enterprise Showcase.",
      disclaimer:
        "Interactive UI screens and sample workflows shown on this website are illustrative product previews.",
    },
    home: {
      heroBadge: "Unified Neighbourhood & Society Ecosystem",
      heroTitlePrefix: "Har Gali Smart, ",
      heroTitleAccent: "Har Pados Connected.",
      heroSubtitle: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
      heroDescription:
        "Local shopping, trusted home services, neighbourhood communities, and complete society management — everything connected in one smart ecosystem.",
      primaryCta: "Explore SmartGali",
      secondaryCta: "Request Enterprise Demo",
      trustPills: [
        "Pin-Matched Discovery",
        "2-Layer Partner KYC",
        "Doorstep Safety PIN",
        "Real-Time Gate & Orders",
      ],
      heroPanelEyebrow: "Interconnected Digital Neighbourhood",
      heroPanelSubtitle: "Select any ecosystem node to preview connected workflows",
      illustrativePreview: "Illustrative Preview",
      exploreSolution: "Explore Solution",
      sharedCoreNote: "Connected via Shared Location Pin, Socket.IO & RBAC Core",
      viewArchitecture: "View Architecture →",
      problemEyebrow: "Problem vs Solution",
      problemTitle: "Everyday Neighbourhood Problems. One Connected Solution.",
      problemDesc:
        "Neighbourhood life breaks down when commerce, home repairs, society administration, and gate security live across disconnected phone numbers and chat groups.",
      everydayFriction: "Everyday Friction",
      smartGaliSolution: "SmartGali Solution",
      rolesEyebrow: "Four Connected Ecosystems",
      rolesTitle: "Designed Around Every Participant in Your Neighbourhood",
      rolesDesc:
        "Select a role to spotlight its dedicated capabilities, or compare all four SmartGali experiences side by side.",
      allFourRoles: "All Four Roles",
      roleWorkspaceTag: "Role Workspace",
      previewTag: "Preview",
      pillarsEyebrow: "Six Platform Pillars · 15 Modules",
      pillarsTitle: "One Modular Architecture Supporting Every Neighbourhood Flow",
      pillarsDesc:
        "SmartGali unifies 15 documented platform modules across six core pillars — from pin-based identity and super-app discovery to partner suites, society governance, and Super Admin oversight.",
      pillarWord: "Pillar",
      inspectPillar: "Inspect Pillar & Modules",
      exploreAll15Btn: "Explore All 15 Documented Modules & Architecture",
      showcaseEyebrow: "Product Experience Preview",
      showcaseTitle: "Explore Every SmartGali Interface in One Place",
      showcaseDesc:
        "Switch across consumer, merchant, service partner, society, and Super Admin views to preview how workflows connect across the platform.",
      viewFullSolution: "View Full Solution",
      workflowEyebrow: "How SmartGali Works",
      workflowTitle: "Discover → Select → Connect → Book / Order → Track → Experience",
      workflowDesc:
        "Switch perspectives below to see how every role participates in one continuous local workflow.",
      stageWord: "Stage",
      exploreJourneysBtn: "Explore Step-by-Step Role Journeys",
      trustEyebrow: "Trust & Technology",
      trustTitle: "Built Around Documented Access, Location & Verification Controls",
      trustDesc:
        "SmartGali pairs hyperlocal convenience with structured onboarding, configurable two-layer KYC, role-based boundaries, and real-time operational reliability.",
      faqEyebrow: "Common Questions",
      faqTitle: "Clarity Across Neighbourhoods, Partners & Societies",
      faqDesc:
        "Straight answers on how pin-based matching, partner KYC, payment choices, and RWA governance operate.",
    },
    cta: {
      badge: "Har Gali Smart, Har Pados Connected.",
      defaultTitle: "Bring Your Entire Community Into One Smart Ecosystem.",
      defaultSubtitle:
        "Whether you represent a residential RWA, a neighbourhood retail shop, a service agency, or an institutional partner, explore a tailored SmartGali walkthrough.",
      requestDemo: "Request a Demo",
      partnerWithUs: "Partner With SmartGali",
    },
    solutionsShared: {
      exploreArchitecture: "Explore Platform Architecture",
      allGroup: "All",
      showingPrefix: "Showing",
      ofWord: "of",
      documentedCapabilities: "documented capabilities",
      problemLabel: "Problem",
      solutionLabel: "SmartGali Solution",
      howItWorksLabel: "How it works:",
      benefitLabel: "Benefit:",
    },
    solutionPages: {
      residents: {
        eyebrow: "Solutions · Residents & Customers",
        title: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
        subtitle:
          "Hyperlocal shopping, trusted home services, social community circles, and real-time tracking unified for residents.",
        description:
          "Instead of switching between separate grocery apps, unverified contractor contacts, and cluttered chat threads, residents experience one cohesive neighbourhood super-app matched to their saved address and society.",
        primaryCta: "Request a Demo",
        secondaryCta: "View Resident Journey",
        highlights: [
          "Pin-matched local shops & variants",
          "Doorstep 4-digit Safety PIN on services",
          "Razorpay online & COD options",
          "Geo-fenced feed, events & 1:1 chat",
        ],
        mockupEyebrow: "Interactive Resident Experience",
        mockupTitle: "Walk Through the Everyday Resident App",
        mockupDesc:
          "Switch between Home Dashboard, Local Marketplace, Home Services, and Community Chat to explore how everyday workflows connect.",
        gridEyebrow: "15 Documented Resident Capabilities",
        gridTitle: "From Saved Addresses to Real-Time Tracking & Chat",
        gridDesc:
          "Filter by category below to inspect how each SmartGali resident capability solves daily friction.",
        ctaTitle: "Bring SmartGali to Your Neighbourhood or Apartment Society.",
        ctaSubtitle:
          "Schedule an interactive demo tailored for residents, community groups, or residential complexes.",
      },
      businesses: {
        eyebrow: "Solutions · Local Business Owners",
        title: "Your Neighbourhood Storefront, Engineered for Local Growth.",
        subtitle:
          "6-step onboarding, dynamic two-layer KYC, 7-step product catalog, variant pricing, orders, and lead analytics.",
        description:
          "SmartGali gives local kiranas, hardware stores, pharmacies, bakeries, and specialty retailers a structured digital storefront matched to exact delivery pins and nearby demand.",
        primaryCta: "Partner With SmartGali",
        secondaryCta: "View Business Journey",
        highlights: [
          "6-step onboarding & map pin coverage",
          "Dynamic two-layer KYC verification",
          "7-step wizard with GST & bulk pricing",
          "Customer enquiries, repeat buyers & analytics",
        ],
        mockupEyebrow: "Business Partner Console",
        mockupTitle: "Inspect the Storefront, Catalog Wizard & Order Pipeline",
        mockupDesc:
          "Switch tabs below to preview the 7-step product wizard with variant/GST pricing, 6-step onboarding with two-layer KYC, and live local orders.",
        gridEyebrow: "18 Documented Business Capabilities",
        gridTitle: "Everything a Neighbourhood Shop Needs to Sell & Retain Locally",
        gridDesc:
          "Explore onboarding, merchandising, inventory, offers, order management, leads, and analytics.",
        ctaTitle: "Ready to Take Your Local Store Digital on SmartGali?",
        ctaSubtitle:
          "Talk to our team for a guided walkthrough of business onboarding, catalog setup, and local delivery coverage.",
      },
      servicePartners: {
        eyebrow: "Solutions · Service Partners & Agencies",
        title: "Structured Bookings, Protected Arrivals & Reliable Payouts.",
        subtitle:
          "Built for both independent tradespeople and multi-technician local service agencies.",
        description:
          "Configure your packages, add-ons, work portfolio, working hours, lunch breaks, daily booking capacity, and society service access approvals — without losing leads to missed phone calls.",
        primaryCta: "Onboard as a Service Partner",
        secondaryCta: "View Provider Journey",
        highlights: [
          "Individual & agency profiles",
          "5-step onboarding & two-layer KYC",
          "Lunch breaks, buffer & capacity controls",
          "Doorstep Safety PIN & society entry approval",
        ],
        mockupEyebrow: "Service Partner Console",
        mockupTitle: "Simulate Booking States, Doorstep PIN & Slot Capacity",
        mockupDesc:
          "Interact with the booking timeline and Safety PIN handshake, inspect lunch break and daily slot controls, or view society access approvals.",
        gridEyebrow: "17 Documented Service Partner Capabilities",
        gridTitle: "Built for Field Reliability, Compliance & Transparency",
        gridDesc:
          "Every step from trade verification and radius control to booking lifecycle and payouts.",
        ctaTitle: "Grow Local Service Demand Across Nearby Societies & Homes.",
        ctaSubtitle:
          "Request a partner walkthrough to see how SmartGali verifies providers and streamlines daily scheduling.",
      },
      societies: {
        eyebrow: "Solutions · Societies & RWA",
        title: "Transparent Society Operations, Gate Security & Smart Parking.",
        subtitle:
          "Dedicated role experiences for RWA Admins, Residents, Committee Members, and Security Guards.",
        description:
          "Replace paper gate registers, buried notice threads, and manual parking ledgers with auditable society workflows spanning flat approvals, SLA complaints, multi-gate visitor tracking, and slot-level parking.",
        primaryCta: "Request Society Demo",
        secondaryCta: "Explore Society Journey",
        highlights: [
          "Flat approvals & committee RBAC",
          "Announcements, polls & document vault",
          "Multi-gate visitor, delivery & helper logs",
          "Smart parking grid, vehicles & guest bays",
        ],
        mockupEyebrow: "Interactive Society Dashboard",
        mockupTitle: "Switch Across Admin, Resident, Committee & Guard Workspaces",
        mockupDesc:
          "Test how one underlying society system presents focused views for administrators, residents, committee leaders, and gate guards.",
        fourViewsTitle: "Four Dedicated Views Inside Every SmartGali Society",
        workspaceSuffix: "Workspace",
        gridEyebrow: "21 Documented Society & RWA Capabilities",
        gridTitle: "Complete Governance, Security & Smart Parking Architecture",
        gridDesc:
          "Browse every capability across society administration, resident communication, multi-gate guard operations, and smart parking.",
        ctaTitle: "Modernize Your Apartment Complex & Gate Security With SmartGali.",
        ctaSubtitle:
          "Book a walkthrough for your RWA committee, facility manager, and gate security team.",
      },
    },
    platformPage: {
      eyebrow: "Enterprise Platform Overview",
      title: "One Unified Architecture Across Commerce, Services, Communities & Societies.",
      description:
        "SmartGali connects residents, local businesses, service partners, and residential societies on top of a modular Node.js backend, relational MySQL data core, Redis caching, real-time Socket.IO events, and Next.js Super Admin governance.",
      primaryCta: "Inspect Architecture Diagram",
      secondaryCta: "Request Enterprise Briefing",
      archEyebrow: "System Topology",
      archTitle: "Interactive Platform Architecture Stack",
      archDesc:
        "Click any layer below to inspect how the four SmartGali user roles flow through the Flutter client, 15 platform modules, Node.js backend, real-time data infrastructure, and Super Admin governance.",
      inspectorTitle: "Architecture Inspector",
      componentsHeading: "Key Layer Components",
      responsibilitiesHeading: "Documented Responsibilities",
      securityNote:
        "Public architectural overview only — private endpoints, credentials, and internal security tokens are intentionally excluded.",
      stackEyebrow: "Production Ecosystem Stack",
      stackTitle: "Engineered for Real-Time Responsiveness & Modular Scale",
      stackDesc:
        "Every infrastructure layer aligns with SmartGali's existing mobile, backend, messaging, payment, and governance architecture.",
      modulesEyebrow: "Six Pillars · 15 Modules",
      modulesTitle: "Complete Functional Coverage Across the Ecosystem",
      modulesDesc:
        "Filter by pillar to examine all 15 documented SmartGali modules through Problem → Solution → How It Works → Benefit.",
      moduleSingular: "Module",
      modulePlural: "Modules",
      showAll15: "Show All 15 Modules",
      filterModulesInPillar: "Filter Modules in This Pillar",
      all15Heading: "All 15 Documented Platform Modules",
      all15Desc:
        "Every documented capability area across identity, commerce, home services, community, society operations, and governance.",
      all15Pill: "All 15 Modules",
      modulePrefix: "Module",
      rbacEyebrow: "Access Control & Governance",
      rbacTitle: "Role-Based & Permission-Based Boundaries (RBAC + PBAC)",
      rbacDesc:
        "Strict data-transfer projections and permission guards keep public discovery open while isolating sensitive KYC documents, personal coordinates, and administrative actions.",
    },
    howItWorksPage: {
      eyebrow: "Interactive Role Workflows",
      title: "How Every Role Works Together Inside SmartGali.",
      description:
        "Choose a role journey below to trace Step 1 through Completion alongside the matching contextual product interface.",
      clickToInspect: "Click any stage to inspect",
      contextualMockupPrefix: "Contextual Product Mockup ·",
    },
    aboutPage: {
      badge: "Har Gali Smart, Har Pados Connected.",
      title: "Built for Connected Streets, Trusted Shops, and Organized Societies.",
      description:
        "SmartGali is a unified neighbourhood marketplace, local home services platform, hyperlocal social community network, and residential society management ecosystem designed around everyday Indian living.",
      whatTitle: "What Is SmartGali?",
      whatP1:
        "SmartGali brings together the four cornerstones of neighbourhood life in one cohesive platform: discovering nearby local stores, booking verified home services, engaging in geo-fenced neighbourhood communities, and running modern residential society operations.",
      whatP2:
        "Rather than acting as a single-purpose delivery app or a standalone gate-pass tool, SmartGali provides dedicated role experiences on a shared location and governance backbone.",
      whyTitle: "Why SmartGali Exists",
      whyP1:
        "In most Indian neighbourhoods, daily needs are fragmented across disconnected channels: informal phone directories for plumbers, messaging threads where important RWA circulars get buried, paper gate books, and offline shopkeepers who struggle to build an online presence within their true delivery area.",
      whyP2:
        "SmartGali exists to give every mohalla and housing society shared digital infrastructure where trust, location accuracy, and everyday convenience work together.",
      philosophyEyebrow: "Core Philosophy",
      philosophyTitle: "Neighbourhood-First Approach & Unified Ecosystem Design",
      philosophyDesc:
        "Every technical and UX decision in SmartGali begins at the street, locality, and society boundary.",
      philosophyCards: [
        {
          title: "Neighbourhood-First Approach",
          body: "Content, storefronts, events, and service availability anchor directly to normalized locality and pincode boundaries rather than noisy city-wide feeds.",
        },
        {
          title: "Unified Ecosystem Philosophy",
          body: "Residents, shopkeepers, technicians, and RWA teams share one verified identity and location framework instead of maintaining siloed tools.",
        },
        {
          title: "Our Mission",
          body: "Simplify daily community living and empower local neighbourhood commerce, verified home services, and transparent society administration through accessible technology.",
        },
        {
          title: "Our Vision",
          body: "Turn every gali and residential society into a connected, trusted digital ecosystem — Har Gali Smart, Har Pados Connected.",
        },
      ],
      participantsEyebrow: "Ecosystem Participants",
      participantsTitle: "Four Roles Connected on One Shared Platform",
      exploreRolePrefix: "Explore",
      solutionSuffix: "Solution",
      techEyebrow: "Technology Overview",
      techTitle: "Built on a Proven Cross-Platform & Real-Time Stack",
      techBody:
        "The SmartGali ecosystem combines a Flutter cross-platform mobile application, modular Node.js + Express services, Sequelize + MySQL relational persistence, Redis caching, Socket.IO real-time messaging, BullMQ background workers, Firebase Cloud Messaging, Razorpay + COD payments, and a Next.js Super Admin governance portal.",
      techCta: "Inspect Platform Architecture",
    },
    contactPage: {
      eyebrow: "Request a Demo · Partner Inquiry",
      title: "Bring SmartGali to Your Society, Store, or Neighbourhood.",
      description:
        "Share your role and requirements below for a tailored walkthrough of SmartGali's resident app, storefront commerce, service provider suite, or RWA & gate console.",
      whoHeading: "Who Should Request a Demo?",
      whoItems: [
        {
          title: "Societies & RWA Admins",
          desc: "Evaluate member onboarding, helpdesk SLAs, multi-gate security, and smart parking.",
        },
        {
          title: "Local Business Owners",
          desc: "Explore 6-step KYC onboarding, dynamic product variants, offers, and local delivery coverage.",
        },
        {
          title: "Service Partners & Agencies",
          desc: "Review package configuration, slot capacity, doorstep PIN verification, and society access.",
        },
        {
          title: "Institutional & Ecosystem Partners",
          desc: "Walk through the 15-module architecture, RBAC/PBAC controls, and Super Admin portal.",
        },
      ],
      demoModeHeading: "Direct Lead & CRM Connectivity",
      demoModeDesc:
        "All demo requests submitted through this form are securely stored in SmartGali's database and appear directly inside the SmartGali Admin Panel for follow-up.",
      faqEyebrow: "Frequently Asked Questions",
      faqTitle: "Before You Book Your Walkthrough",
      form: {
        noticeBold: "Live Demo & Onboarding Request:",
        noticeBody:
          "Fill in your details below — your inquiry is saved directly to SmartGali's database for our onboarding team.",
        fullName: "Full Name",
        fullNamePlaceholder: "e.g., Aarav Sharma",
        email: "Email",
        emailPlaceholder: "you@example.com",
        phone: "Phone Number",
        phonePlaceholder: "+91 98XXXXXXXX",
        organization: "Organization / Society Name (Optional)",
        organizationPlaceholder: "e.g., Green Park RWA or Sharma Hardware",
        role: "Your Role",
        roles: [
          { value: "Resident", label: "Resident" },
          { value: "Business Owner", label: "Business Owner" },
          { value: "Service Provider", label: "Service Provider" },
          { value: "RWA", label: "RWA" },
          { value: "Other", label: "Other" },
        ],
        city: "City",
        cityPlaceholder: "e.g., Patna, Bengaluru, Pune, Noida",
        requirement: "Requirement",
        requirements: [
          { value: "Enterprise Platform & Society Demo", label: "Enterprise Platform & Society Demo" },
          { value: "Society / RWA Onboarding & Gate Security", label: "Society / RWA Onboarding & Gate Security" },
          { value: "Business or Service Partner Onboarding", label: "Business or Service Partner Onboarding" },
          { value: "Institutional / Investor Walkthrough", label: "Institutional / Investor Walkthrough" },
          { value: "Resident / Neighbourhood Access Inquiry", label: "Resident / Neighbourhood Access Inquiry" },
          { value: "__custom__", label: "Custom / Other Requirement (Write Your Own)" },
        ],
        customRequirementLabel: "Custom Requirement",
        customRequirementPlaceholder: "Write your exact requirement (e.g., 500-flat RWA gate + ERP billing demo)...",
        customToggleLabel: "Write custom requirement instead",
        usePresetsLabel: "Choose from preset options",
        message: "Message",
        messagePlaceholder: "Share your flat count, store category, service area, or demo focus...",
        submitBtn: "Submit Demo Request",
        submittingBtn: "Submitting Request...",
        submitErrorFallback: "Could not submit your request right now. Please check your connection and try again.",
        errors: {
          fullName: "Please enter your full name (at least 2 characters).",
          email: "Please enter a valid email address.",
          phone: "Please enter a valid 10–15 digit phone number.",
          organization: "Please enter your organization, shop, or society name.",
          city: "Please enter your city.",
          requirement: "Please select or write your custom requirement.",
          message: "Please share a short message about your community or goals (at least 5 characters).",
        },
        submittedBannerBold: "Request Saved to SmartGali Admin CRM:",
        submittedBannerBody:
          "Your demo request has been recorded in our database and is now visible in the SmartGali Admin Panel. Our team will contact you shortly.",
        submittedTitle: "Demo Request Submitted Successfully",
        submittedSubtitle: "Review or copy your saved inquiry details below.",
        referenceLabel: "Lead Reference",
        copyBtn: "Copy Inquiry Summary",
        copiedBtn: "Copied Summary",
        resetBtn: "Submit Another Request",
      },
    },
    legal: {
      backHome: "Back to Home",
      draftBadge: "Statutory Compliance · IT Act 2000, DPDP Act 2023 & Consumer Protection Rules (India)",
      privacy: {
        title: "Privacy Policy",
        intro:
          "Effective December 2026. Published in accordance with India's Digital Personal Data Protection (DPDP) Act, 2023, Information Technology Act, 2000, and IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 for SmartGali, operated by NighwanTech (https://nighwantech.com/).",
        sections: [
          {
            heading: "1. Data Fiduciary Identity & Scope",
            body: "NighwanTech acts as the Data Fiduciary for personal data collected across smartgali.com and SmartGali mobile applications (Residents, Business Owners, Service Partners, Society/RWA Admins). Only minimum necessary data is processed for lawful purposes with explicit user consent or statutory obligation.",
          },
          {
            heading: "2. Categories of Personal & KYC Data Collected",
            body: "We collect contact identifiers (name, mobile number, email, city/PIN), delivery or service locality coordinates, transaction references, and—strictly for Business/Provider/RWA onboarding—KYC records (PAN, GSTIN, Aadhaar-masked verification, bank/UPI settlement details) behind encrypted role-scoped access boundaries.",
          },
          {
            heading: "3. Purpose Limitation, Consent & Society Records",
            body: "Geo-location pins match residents exclusively with nearby shops, verified providers, and registered residential societies. Society visitor passes, guard logs, CCTV/vehicle registries, and RWA notices remain strictly restricted to authorized committee administrators and assigned guards under that society's governance.",
          },
          {
            heading: "4. Data Principal Rights (DPDP Act, 2023)",
            body: "Every user holds the statutory right to obtain a summary of processed personal data, request correction or updating of inaccurate records, withdraw consent, and request permanent account/data erasure (subject to mandatory tax, GST, and law-enforcement retention periods under Indian statutes) by emailing connect@smartgali.com.",
          },
          {
            heading: "5. Child Safety & Zero-Tolerance Compliance (IT Rules, 2021 & POCSO)",
            body: "SmartGali enforces a strict zero-tolerance policy against Child Sexual Abuse and Exploitation (CSAE), CSAM, and harmful minor content in accordance with the POCSO Act, 2012 and IT (Intermediary Guidelines) Rules, 2021. Reported accounts face immediate suspension and mandatory reporting to Indian law-enforcement authorities.",
          },
          {
            heading: "6. Security Safeguards, Breach Reporting & Retention",
            body: "SmartGali protects data using HTTPS/TLS encryption in transit, hashed authentication credentials, role-based access control (RBAC/PBAC), and CERT-In aligned incident response procedures. Audit logs and billing invoices are retained solely for statutory periods mandated under the Companies Act, Income Tax Act, and GST laws.",
          },
        ],
      },
      terms: {
        title: "Terms & Conditions of Service",
        intro:
          "Effective December 2026. These Terms govern access to smartgali.com and SmartGali Services operated by NighwanTech under the Information Technology Act, 2000, IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and Consumer Protection (E-Commerce) Rules, 2020.",
        sections: [
          {
            heading: "1. Legal Status & Digital Intermediary Role",
            body: "SmartGali operates as a marketplace & neighbourhood technology intermediary under Section 2(1)(w) of the Information Technology Act, 2000, connecting residents, RWAs, local businesses, and independent verified service professionals. Individual sellers and service providers remain solely responsible for statutory product quality, GST invoicing, licenses, and service warranties.",
          },
          {
            heading: "2. User Eligibility, Accounts & Verified Conduct",
            body: "Users must be competent to contract under the Indian Contract Act, 1872 (18+ years) and maintain accurate phone/OTP verification details. Sharing misleading reviews, unauthorized gate entries, spam, or unlawful/prohibited goods prohibited under Rule 3(1)(b) of IT Rules, 2021 is strictly forbidden and subject to immediate takedown and account termination.",
          },
          {
            heading: "3. Partner, Merchant & RWA Governance Verification",
            body: "Local Business Storefronts, Service Partners, and Society Administrators undergo multi-layer KYC and document approval in the Super Admin Console. Listed prices, MRP, country of origin, taxes, and slot availability must conform accurately with Legal Metrology (Packaged Commodities) Rules and Consumer Protection (E-Commerce) Rules, 2020.",
          },
          {
            heading: "4. Doorstep 4-Digit Safety PIN & Payment Settlements",
            body: "Online UPI, card, and net-banking transactions are processed exclusively via RBI-authorized Payment Aggregators (such as Razorpay). Home service bookings require resident confirmation via a 4-digit Safety PIN before service completion and payout release.",
          },
          {
            heading: "5. Intellectual Property, Takedowns & Governing Law",
            body: "All SmartGali trademarks, software architecture, interfaces, and content belong to NighwanTech (https://nighwantech.com/). These Terms are governed exclusively by the laws of the Republic of India, with subject-matter jurisdiction in competent Indian courts at Hyderabad / Patna.",
          },
        ],
      },
    },
    backToTop: "Back to top",
  },

  hi: {
    nav: {
      home: "होम",
      solutions: "समाधान",
      platform: "प्लेटफ़ॉर्म",
      forBusinesses: "व्यापार के लिए",
      forSocieties: "सोसाइटी के लिए",
      howItWorks: "यह कैसे काम करता है",
      about: "हमारे बारे में",
      requestDemo: "डेमो बुक करें",
      login: "लॉगिन",
      getApp: "ऐप डाउनलोड करें",
      openMenu: "नेविगेशन मेनू खोलें",
      closeMenu: "नेविगेशन मेनू बंद करें",
      languageLabel: "भाषा चुनें",
      solutionItems: {
        residents: {
          label: "निवासी और ग्राहक",
          desc: "नज़दीकी दुकानों से खरीदारी, होम सर्विसेज़ और पड़ोस जुड़ाव।",
        },
        businesses: {
          label: "स्थानीय व्यापार",
          desc: "डिजिटल स्टोरफ्रंट, वेरिएंट मैट्रिक्स, GST और ऑर्डर।",
        },
        servicePartners: {
          label: "सर्विस पार्टनर्स",
          desc: "पैकेज, स्लॉट क्षमता, डोरस्टेप PIN और पेआउट।",
        },
        societies: {
          label: "सोसाइटी और RWA",
          desc: "गवर्नेंस, हेल्पडेस्क SLA, गेट सुरक्षा और स्मार्ट पार्किंग।",
        },
      },
    },
    footer: {
      brandTagline: "हर गली स्मार्ट, हर पड़ोस कनेक्टेड।",
      brandDesc:
        "SmartGali स्थानीय खरीदारी, भरोसेमंद होम सर्विसेज़, मोहल्ला कम्युनिटी और सोसाइटी प्रबंधन को एक रोल-आधारित डिजिटल इकोसिस्टम में जोड़ता है।",
      languageHeading: "डिस्प्ले भाषा",
      columns: {
        solutions: "समाधान",
        platform: "प्लेटफ़ॉर्म",
        partnerships: "पार्टनर और सोसाइटी",
        legal: "संपर्क और नीतियाँ",
      },
      links: {
        residents: "निवासी और ग्राहक",
        businesses: "स्थानीय व्यापार",
        servicePartners: "सर्विस पार्टनर्स",
        societies: "सोसाइटी और RWA",
        enterpriseOverview: "एंटरप्राइज़ ओवरव्यू",
        sixPillars: "6 प्लेटफ़ॉर्म स्तंभ",
        fifteenModules: "15 दस्तावेज़ीकृत मॉड्यूल",
        howItWorks: "SmartGali कैसे काम करता है",
        about: "SmartGali के बारे में",
        bizOnboarding: "बिज़नेस स्टोरफ्रंट ऑनबोर्डिंग",
        srvOnboarding: "सर्विस पार्टनर ऑनबोर्डिंग",
        societyConsole: "सोसाइटी और गेट कंसोल",
        partnerWithUs: "SmartGali से जुड़ें",
        requestDemo: "डेमो अनुरोध करें",
        contact: "SmartGali से संपर्क",
        privacy: "गोपनीयता नीति",
        terms: "नियम और शर्तें",
      },
      copyright: "SmartGali. सार्वजनिक उत्पाद एवं एंटरप्राइज़ शोकेस।",
      disclaimer:
        "इस वेबसाइट पर दिखाए गए इंटरैक्टिव स्क्रीन और सैंपल वर्कफ़्लो केवल प्रदर्शन उद्देश्य से बनाए गए मॉडल प्रीव्यू हैं।",
    },
    home: {
      heroBadge: "एकीकृत मोहल्ला और सोसाइटी इकोसिस्टम",
      heroTitlePrefix: "हर गली स्मार्ट, ",
      heroTitleAccent: "हर पड़ोस कनेक्टेड।",
      heroSubtitle: "अपने मोहल्ले और सोसाइटी की हर ज़रूरत — एक ही ऐप पर।",
      heroDescription:
        "स्थानीय खरीदारी, भरोसेमंद होम सर्विसेज़, पड़ोस की कम्युनिटी और पूरा सोसाइटी प्रबंधन — सब कुछ एक स्मार्ट इकोसिस्टम में जुड़ा हुआ।",
      primaryCta: "SmartGali देखें",
      secondaryCta: "एंटरप्राइज़ डेमो लें",
      trustPills: [
        "पिन-आधारित खोज",
        "2-स्तरीय पार्टनर KYC",
        "डोरस्टेप सेफ़्टी PIN",
        "रीयल-टाइम गेट और ऑर्डर",
      ],
      heroPanelEyebrow: "आपस में जुड़ा डिजिटल मोहल्ला",
      heroPanelSubtitle: "कनेक्टेड वर्कफ़्लो देखने के लिए कोई भी रोल चुनें",
      illustrativePreview: "उदाहरण प्रीव्यू",
      exploreSolution: "समाधान देखें",
      sharedCoreNote: "साझा लोकेशन पिन, Socket.IO और RBAC कोर से जुड़ा",
      viewArchitecture: "आर्किटेक्चर देखें →",
      problemEyebrow: "समस्या बनाम समाधान",
      problemTitle: "मोहल्ले की रोज़मर्रा की समस्याएँ। एक जुड़ा हुआ समाधान।",
      problemDesc:
        "जब खरीदारी, होम रिपेयर, सोसाइटी प्रबंधन और गेट सुरक्षा अलग-अलग फ़ोन नंबर और चैट ग्रुप्स में बिखरे हों, तो रोज़ाना की ज़िंदगी उलझ जाती है।",
      everydayFriction: "रोज़ की परेशानी",
      smartGaliSolution: "SmartGali समाधान",
      rolesEyebrow: "चार जुड़े हुए इकोसिस्टम",
      rolesTitle: "आपके मोहल्ले के हर हिस्सेदार के लिए अलग और जुड़ा अनुभव",
      rolesDesc:
        "किसी भूमिका की मुख्य क्षमताएँ देखने के लिए उसे चुनें, या चारों अनुभवों की तुलना करें।",
      allFourRoles: "सभी चारों भूमिकाएँ",
      roleWorkspaceTag: "रोल वर्कस्पेस",
      previewTag: "प्रीव्यू",
      pillarsEyebrow: "6 प्लेटफ़ॉर्म स्तंभ · 15 मॉड्यूल",
      pillarsTitle: "हर स्थानीय कार्य को संभालने वाला एक मॉड्यूलर आर्किटेक्चर",
      pillarsDesc:
        "SmartGali पिन-आधारित पहचान और सुपर-ऐप डिस्कवरी से लेकर पार्टनर सूट, सोसाइटी गवर्नेंस और सुपर एडमिन नियंत्रण तक 15 मॉड्यूल को एक साथ लाता है।",
      pillarWord: "स्तंभ",
      inspectPillar: "स्तंभ और मॉड्यूल देखें",
      exploreAll15Btn: "सभी 15 मॉड्यूल और आर्किटेक्चर देखें",
      showcaseEyebrow: "प्रोडक्ट अनुभव प्रीव्यू",
      showcaseTitle: "हर SmartGali इंटरफ़ेस एक ही जगह पर आज़माएँ",
      showcaseDesc:
        "निवासी, दुकानदार, सर्विस पार्टनर, सोसाइटी और सुपर एडमिन स्क्रीन के बीच स्विच करके लाइव वर्कफ़्लो देखें।",
      viewFullSolution: "पूरा समाधान देखें",
      workflowEyebrow: "SmartGali कैसे काम करता है",
      workflowTitle: "खोजें → चुनें → जुड़ें → बुक/ऑर्डर करें → ट्रैक करें → अनुभव पाएँ",
      workflowDesc:
        "नीचे रोल बदलकर देखें कि हर उपयोगकर्ता एक ही निरंतर स्थानीय प्रक्रिया में कैसे भाग लेता है।",
      stageWord: "चरण",
      exploreJourneysBtn: "रोल-वार विस्तृत यात्रा देखें",
      trustEyebrow: "विश्वास और तकनीक",
      trustTitle: "दस्तावेज़ीकृत एक्सेस, लोकेशन और वेरिफ़िकेशन नियंत्रणों पर आधारित",
      trustDesc:
        "SmartGali स्थानीय सुविधा के साथ व्यवस्थित ऑनबोर्डिंग, दो-स्तरीय KYC, भूमिका-आधारित सीमाएँ और रीयल-टाइम विश्वसनीयता जोड़ता है।",
      faqEyebrow: "सामान्य प्रश्न",
      faqTitle: "मोहल्लों, पार्टनर्स और सोसाइटियों से जुड़े स्पष्ट उत्तर",
      faqDesc:
        "पिन-आधारित मैचिंग, पार्टनर KYC, पेमेंट विकल्प और RWA संचालन पर सीधी जानकारी।",
    },
    cta: {
      badge: "हर गली स्मार्ट, हर पड़ोस कनेक्टेड।",
      defaultTitle: "अपने पूरे समुदाय को एक स्मार्ट इकोसिस्टम में जोड़ें।",
      defaultSubtitle:
        "चाहे आप किसी आवासीय RWA, स्थानीय दुकान, सर्विस एजेंसी या संस्थागत पार्टनर का प्रतिनिधित्व करते हों, SmartGali का कस्टमाइज़्ड डेमो देखें।",
      requestDemo: "डेमो अनुरोध करें",
      partnerWithUs: "SmartGali पार्टनर बनें",
    },
    solutionsShared: {
      exploreArchitecture: "प्लेटफ़ॉर्म आर्किटेक्चर देखें",
      allGroup: "सभी",
      showingPrefix: "दिखा रहे हैं",
      ofWord: "में से",
      documentedCapabilities: "दस्तावेज़ीकृत क्षमताएँ",
      problemLabel: "समस्या",
      solutionLabel: "SmartGali समाधान",
      howItWorksLabel: "यह कैसे काम करता है:",
      benefitLabel: "मुख्य लाभ:",
    },
    solutionPages: {
      residents: {
        eyebrow: "समाधान · निवासी और ग्राहक",
        title: "अपने मोहल्ले और सोसाइटी की हर ज़रूरत — एक ही ऐप पर।",
        subtitle:
          "हाइपरलोकल शॉपिंग, भरोसेमंद होम सर्विसेज़, कम्युनिटी सर्कल और रीयल-टाइम ट्रैकिंग एक जगह।",
        description:
          "अलग-अलग ग्रॉसरी ऐप, अनजान कारीगरों के नंबर और बिखरे चैट ग्रुप्स की जगह निवासियों को अपने सेव पते और सोसाइटी से जुड़ा एक संपूर्ण सुपर-ऐप मिलता है।",
        primaryCta: "डेमो अनुरोध करें",
        secondaryCta: "निवासी यात्रा देखें",
        highlights: [
          "पिन-आधारित स्थानीय दुकानें और वेरिएंट",
          "सेवाओं पर 4-अंकों का डोरस्टेप सेफ़्टी PIN",
          "Razorpay ऑनलाइन और COD विकल्प",
          "मोहल्ला फ़ीड, इवेंट्स और 1:1 चैट",
        ],
        mockupEyebrow: "इंटरैक्टिव निवासी अनुभव",
        mockupTitle: "रोज़मर्रा के निवासी ऐप को करीब से देखें",
        mockupDesc:
          "होम डैशबोर्ड, लोकल मार्केटप्लेस, होम सर्विसेज़ और कम्युनिटी चैट के बीच स्विच करें।",
        gridEyebrow: "15 दस्तावेज़ीकृत निवासी क्षमताएँ",
        gridTitle: "सेव एड्रेस से लेकर रीयल-टाइम ट्रैकिंग और चैट तक",
        gridDesc:
          "श्रेणी के अनुसार फ़िल्टर करें और जानें कि हर फ़ीचर दैनिक समस्या को कैसे हल करता है।",
        ctaTitle: "SmartGali को अपने मोहल्ले या अपार्टमेंट सोसाइटी में लाएँ।",
        ctaSubtitle:
          "निवासियों, कम्युनिटी ग्रुप्स या आवासीय परिसरों के लिए एक लाइव डेमो बुक करें।",
      },
      businesses: {
        eyebrow: "समाधान · स्थानीय व्यापार मालिक",
        title: "आपकी मोहल्ला दुकान के लिए बना डिजिटल स्टोरफ्रंट।",
        subtitle:
          "6-चरणीय ऑनबोर्डिंग, दो-स्तरीय KYC, 7-चरणीय प्रोडक्ट कैटलॉग, वेरिएंट प्राइसिंग, ऑर्डर और लीड एनालिटिक्स।",
        description:
          "SmartGali किराना, हार्डवेयर, मेडिकल, बेकरी और स्थानीय दुकानों को सटीक डिलीवरी पिन और नज़दीकी ग्राहकों से जोड़ता है।",
        primaryCta: "SmartGali पार्टनर बनें",
        secondaryCta: "व्यापारी यात्रा देखें",
        highlights: [
          "6-चरणीय ऑनबोर्डिंग और मैप पिन कवरेज",
          "डायनामिक दो-स्तरीय KYC सत्यापन",
          "GST और बल्क प्राइसिंग वाला 7-चरणीय विज़ार्ड",
          "ग्राहक पूछताछ, रिपीट खरीदार और एनालिटिक्स",
        ],
        mockupEyebrow: "बिज़नेस पार्टनर कंसोल",
        mockupTitle: "स्टोरफ्रंट, प्रोडक्ट विज़ार्ड और ऑर्डर पाइपलाइन देखें",
        mockupDesc:
          "वेरिएंट/GST प्राइसिंग विज़ार्ड, 6-चरणीय KYC और लाइव स्थानीय ऑर्डर कंसोल आज़माएँ।",
        gridEyebrow: "18 दस्तावेज़ीकृत बिज़नेस क्षमताएँ",
        gridTitle: "स्थानीय बिक्री और ग्राहक जुड़ाव के लिए संपूर्ण टूलकिट",
        gridDesc:
          "ऑनबोर्डिंग, कैटलॉग, स्टॉक, ऑफ़र, ऑर्डर प्रबंधन, लीड्स और एनालिटिक्स की पूरी जानकारी।",
        ctaTitle: "अपनी स्थानीय दुकान को SmartGali पर डिजिटल बनाने के लिए तैयार हैं?",
        ctaSubtitle:
          "बिज़नेस ऑनबोर्डिंग, कैटलॉग सेटअप और डिलीवरी कवरेज के गाइडेड डेमो के लिए संपर्क करें।",
      },
      servicePartners: {
        eyebrow: "समाधान · सर्विस पार्टनर्स और एजेंसियाँ",
        title: "व्यवस्थित बुकिंग, सुरक्षित विज़िट और पारदर्शी पेआउट।",
        subtitle:
          "स्वतंत्र तकनीशियनों और मल्टी-टेक्निशियन सर्विस एजेंसियों दोनों के लिए निर्मित।",
        description:
          "पैकेज, ऐड-ऑन, कार्य पोर्टफोलियो, काम के घंटे, लंच ब्रेक, दैनिक बुकिंग सीमा और सोसाइटी प्रवेश स्वीकृति एक ही कंसोल से नियंत्रित करें।",
        primaryCta: "सर्विस पार्टनर के रूप में जुड़ें",
        secondaryCta: "प्रोवाइडर यात्रा देखें",
        highlights: [
          "व्यक्तिगत और एजेंसी प्रोफ़ाइल",
          "5-चरणीय ऑनबोर्डिंग और दो-स्तरीय KYC",
          "लंच ब्रेक, बफ़र और दैनिक क्षमता नियंत्रण",
          "डोरस्टेप सेफ़्टी PIN और सोसाइटी प्रवेश स्वीकृति",
        ],
        mockupEyebrow: "सर्विस पार्टनर कंसोल",
        mockupTitle: "बुकिंग स्टेज, डोरस्टेप PIN और स्लॉट क्षमता सिमुलेट करें",
        mockupDesc:
          "बुकिंग टाइमलाइन और सेफ़्टी PIN हैंडशेक आज़माएँ या स्लॉट व सोसाइटी अनुमति टैब देखें।",
        gridEyebrow: "17 दस्तावेज़ीकृत सर्विस पार्टनर क्षमताएँ",
        gridTitle: "फ़ील्ड विश्वसनीयता, अनुपालन और पारदर्शिता के लिए निर्मित",
        gridDesc:
          "व्यापार सत्यापन और रेडियस नियंत्रण से लेकर बुकिंग लाइफसाइकिल और पेआउट तक।",
        ctaTitle: "नज़दीकी सोसाइटियों और घरों में अपनी सेवा माँग बढ़ाएँ।",
        ctaSubtitle:
          "यह जानने के लिए पार्टनर वॉकथ्रू बुक करें कि SmartGali शेड्यूलिंग को कैसे सरल बनाता है।",
      },
      societies: {
        eyebrow: "समाधान · सोसाइटी और RWA",
        title: "पारदर्शी सोसाइटी संचालन, गेट सुरक्षा और स्मार्ट पार्किंग।",
        subtitle:
          "RWA एडमिन, निवासियों, कमेटी सदस्यों और सुरक्षा गार्ड्स के लिए अलग-अलग भूमिका इंटरफ़ेस।",
        description:
          "कागज़ी रजिस्टर और बिखरे संदेशों की जगह फ़्लैट अनुमोदन, SLA शिकायत ट्रैकिंग, मल्टी-गेट विज़िटर लॉग और स्लॉट-स्तरीय पार्किंग अपनाएँ।",
        primaryCta: "सोसाइटी डेमो बुक करें",
        secondaryCta: "सोसाइटी यात्रा देखें",
        highlights: [
          "फ़्लैट अनुमोदन और कमेटी RBAC",
          "नोटिस, मतदान और डॉक्यूमेंट वॉल्ट",
          "मल्टी-गेट विज़िटर, डिलीवरी और हेल्पर लॉग",
          "स्मार्ट पार्किंग ग्रिड, वाहन और गेस्ट बे",
        ],
        mockupEyebrow: "इंटरैक्टिव सोसाइटी डैशबोर्ड",
        mockupTitle: "एडमिन, निवासी, कमेटी और गार्ड वर्कस्पेस बदलकर देखें",
        mockupDesc:
          "देखें कि एक ही सोसाइटी सिस्टम अलग-अलग जिम्मेदारियों के लिए कैसे सटीक स्क्रीन दिखाता है।",
        fourViewsTitle: "हर SmartGali सोसाइटी के भीतर चार समर्पित व्यू",
        workspaceSuffix: "वर्कस्पेस",
        gridEyebrow: "21 दस्तावेज़ीकृत सोसाइटी और RWA क्षमताएँ",
        gridTitle: "संपूर्ण गवर्नेंस, गेट सुरक्षा और स्मार्ट पार्किंग सिस्टम",
        gridDesc:
          "सोसाइटी प्रशासन, संवाद, मल्टी-गेट सुरक्षा और स्मार्ट पार्किंग की हर सुविधा देखें।",
        ctaTitle: "SmartGali के साथ अपने अपार्टमेंट कॉम्प्लेक्स को आधुनिक बनाएँ।",
        ctaSubtitle:
          "अपनी RWA कमेटी, फ़ैसिलिटी मैनेजर और सिक्योरिटी टीम के लिए डेमो शेड्यूल करें।",
      },
    },
    platformPage: {
      eyebrow: "एंटरप्राइज़ प्लेटफ़ॉर्म ओवरव्यू",
      title: "कॉमर्स, सर्विसेज़, कम्युनिटी और सोसाइटियों के लिए एक एकीकृत आर्किटेक्चर।",
      description:
        "SmartGali मॉड्यूलर Node.js बैकएंड, MySQL डेटाबेस, Redis कैशिंग, Socket.IO रीयल-टाइम इवेंट्स और Next.js सुपर एडमिन गवर्नेंस पर सभी चार भूमिकाओं को जोड़ता है।",
      primaryCta: "आर्किटेक्चर डायग्राम देखें",
      secondaryCta: "एंटरप्राइज़ ब्रीफिंग लें",
      archEyebrow: "सिस्टम टोपोलॉजी",
      archTitle: "इंटरैक्टिव प्लेटफ़ॉर्म आर्किटेक्चर स्टैक",
      archDesc:
        "किसी भी लेयर पर क्लिक करके देखें कि उपयोगकर्ता Flutter ऐप, 15 मॉड्यूल, Node.js बैकएंड और सुपर एडमिन तक कैसे जुड़ते हैं।",
      inspectorTitle: "आर्किटेक्चर इंस्पेक्टर",
      componentsHeading: "मुख्य लेयर घटक",
      responsibilitiesHeading: "दस्तावेज़ीकृत जिम्मेदारियाँ",
      securityNote:
        "यह केवल सार्वजनिक आर्किटेक्चर विवरण है — निजी एंडपॉइंट्स, क्रेडेंशियल्स और आंतरिक टोकन इसमें शामिल नहीं हैं।",
      stackEyebrow: "प्रोडक्शन इकोसिस्टम स्टैक",
      stackTitle: "रीयल-टाइम गति और मॉड्यूलर विस्तार के लिए निर्मित",
      stackDesc:
        "हर तकनीकी परत SmartGali के मौजूदा मोबाइल, बैकएंड, मैसेजिंग, पेमेंट और गवर्नेंस ढाँचे से मेल खाती है।",
      modulesEyebrow: "6 स्तंभ · 15 मॉड्यूल",
      modulesTitle: "पूरे इकोसिस्टम का संपूर्ण कार्यात्मक कवरेज",
      modulesDesc:
        "समस्या → समाधान → कार्यप्रणाली → लाभ के रूप में सभी 15 मॉड्यूल देखने के लिए स्तंभ चुनें।",
      moduleSingular: "मॉड्यूल",
      modulePlural: "मॉड्यूल",
      showAll15: "सभी 15 मॉड्यूल दिखाएँ",
      filterModulesInPillar: "इस स्तंभ के मॉड्यूल फ़िल्टर करें",
      all15Heading: "सभी 15 दस्तावेज़ीकृत प्लेटफ़ॉर्म मॉड्यूल",
      all15Desc:
        "पहचान, स्थानीय व्यापार, होम सर्विसेज़, कम्युनिटी, सोसाइटी संचालन और गवर्नेंस के सभी मॉड्यूल।",
      all15Pill: "सभी 15 मॉड्यूल",
      modulePrefix: "मॉड्यूल",
      rbacEyebrow: "एक्सेस नियंत्रण और गवर्नेंस",
      rbacTitle: "रोल-आधारित एवं अनुमति-आधारित सुरक्षा सीमाएँ (RBAC + PBAC)",
      rbacDesc:
        "सार्वजनिक खोज को खुला रखते हुए संवेदनशील KYC दस्तावेज़, निजी कोऑर्डिनेट्स और एडमिन कार्रवाइयाँ सख़्त अनुमतियों के पीछे सुरक्षित रहती हैं।",
    },
    howItWorksPage: {
      eyebrow: "इंटरैक्टिव रोल वर्कफ़्लो",
      title: "SmartGali में हर भूमिका एक साथ कैसे काम करती है।",
      description:
        "चरण 1 से पूर्णता तक की प्रक्रिया और उससे जुड़ा प्रोडक्ट इंटरफ़ेस देखने के लिए नीचे एक रोल चुनें।",
      clickToInspect: "विवरण देखने के लिए किसी भी चरण पर क्लिक करें",
      contextualMockupPrefix: "संदर्भित प्रोडक्ट मॉकअप ·",
    },
    aboutPage: {
      badge: "हर गली स्मार्ट, हर पड़ोस कनेक्टेड।",
      title: "जुड़े हुए मोहल्लों, भरोसेमंद दुकानों और सुव्यवस्थित सोसाइटियों के लिए निर्मित।",
      description:
        "SmartGali भारतीय रोज़मर्रा के जीवन के लिए डिज़ाइन किया गया एक एकीकृत पड़ोस मार्केटप्लेस, स्थानीय सेवा मंच, सोशल कम्युनिटी नेटवर्क और सोसाइटी प्रबंधन इकोसिस्टम है।",
      whatTitle: "SmartGali क्या है?",
      whatP1:
        "SmartGali मोहल्ले के जीवन के चार प्रमुख स्तंभों को एक साथ लाता है: नज़दीकी दुकानों की खोज, सत्यापित होम सर्विसेज़ की बुकिंग, स्थानीय कम्युनिटी संवाद और आधुनिक आवासीय सोसाइटी संचालन।",
      whatP2:
        "केवल एक डिलीवरी ऐप या केवल गेट-पास टूल होने के बजाय, SmartGali एक साझा लोकेशन और गवर्नेंस आधार पर हर भूमिका के लिए समर्पित अनुभव देता है।",
      whyTitle: "SmartGali क्यों बनाया गया",
      whyP1:
        "अधिकांश भारतीय मोहल्लों में दैनिक ज़रूरतें बिखरी हुई हैं: प्लंबर के लिए अनौपचारिक नंबर, चैट ग्रुप्स में गुम होते RWA नोटिस, कागज़ी गेट रजिस्टर और वे स्थानीय दुकानदार जिनकी ऑनलाइन पहुँच उनके असली डिलीवरी क्षेत्र से नहीं जुड़ पाती।",
      whyP2:
        "SmartGali हर मोहल्ले और हाउसिंग सोसाइटी को एक साझा डिजिटल बुनियाद देने के लिए बना है जहाँ भरोसा, सटीक लोकेशन और सुविधा साथ चलें।",
      philosophyEyebrow: "मूल दर्शन",
      philosophyTitle: "मोहल्ला-प्रथम दृष्टिकोण और एकीकृत इकोसिस्टम डिज़ाइन",
      philosophyDesc:
        "SmartGali का हर तकनीकी और UX निर्णय गली, सेक्टर और सोसाइटी की सीमा से शुरू होता है।",
      philosophyCards: [
        {
          title: "मोहल्ला-प्रथम दृष्टिकोण",
          body: "सामग्री, स्टोरफ्रंट, इवेंट्स और सेवाएँ शहर भर के शोर के बजाय सीधे पिनकोड और मोहल्ले की सीमा से जुड़ी रहती हैं।",
        },
        {
          title: "एकीकृत इकोसिस्टम सिद्धांत",
          body: "निवासी, दुकानदार, तकनीशियन और RWA टीमें अलग-अलग टूल्स के बजाय एक सत्यापित पहचान और लोकेशन ढाँचे पर काम करते हैं।",
        },
        {
          title: "हमारा मिशन",
          body: "सुलभ तकनीक के ज़रिए सामुदायिक जीवन को सरल बनाना और स्थानीय व्यापार, सत्यापित सेवाओं तथा पारदर्शी सोसाइटी प्रशासन को सशक्त बनाना।",
        },
        {
          title: "हमारी दृष्टि",
          body: "हर गली और आवासीय सोसाइटी को एक विश्वसनीय डिजिटल इकोसिस्टम में बदलना — हर गली स्मार्ट, हर पड़ोस कनेक्टेड।",
        },
      ],
      participantsEyebrow: "इकोसिस्टम के हिस्सेदार",
      participantsTitle: "एक साझा प्लेटफ़ॉर्म पर जुड़ी चार भूमिकाएँ",
      exploreRolePrefix: "देखें",
      solutionSuffix: "समाधान",
      techEyebrow: "तकनीकी ओवरव्यू",
      techTitle: "विश्वसनीय क्रॉस-प्लेटफ़ॉर्म और रीयल-टाइम स्टैक पर निर्मित",
      techBody:
        "SmartGali इकोसिस्टम में Flutter मोबाइल ऐप, मॉड्यूलर Node.js + Express सेवाएँ, Sequelize + MySQL डेटाबेस, Redis कैशिंग, Socket.IO रीयल-टाइम चैट, BullMQ बैकग्राउंड वर्कर्स, Firebase Cloud Messaging, Razorpay + COD और Next.js सुपर एडमिन पोर्टल शामिल हैं।",
      techCta: "प्लेटफ़ॉर्म आर्किटेक्चर देखें",
    },
    contactPage: {
      eyebrow: "डेमो अनुरोध · पार्टनर पूछताछ",
      title: "अपनी सोसाइटी, दुकान या मोहल्ले में SmartGali लाएँ।",
      description:
        "निवासी ऐप, स्टोरफ्रंट कॉमर्स, सर्विस प्रोवाइडर सूट या RWA और गेट कंसोल के विस्तृत डेमो के लिए नीचे विवरण साझा करें।",
      whoHeading: "डेमो किन्हें लेना चाहिए?",
      whoItems: [
        {
          title: "सोसाइटी और RWA एडमिन",
          desc: "मेंबर अनुमोदन, हेल्पडेस्क SLA, मल्टी-गेट सुरक्षा और स्मार्ट पार्किंग का मूल्यांकन करें।",
        },
        {
          title: "स्थानीय व्यापार मालिक",
          desc: "6-चरणीय KYC, डायनामिक वेरिएंट्स, ऑफ़र्स और डिलीवरी कवरेज को समझें।",
        },
        {
          title: "सर्विस पार्टनर्स और एजेंसियाँ",
          desc: "पैकेज सेटअप, स्लॉट क्षमता, डोरस्टेप PIN और सोसाइटी एक्सेस देखें।",
        },
        {
          title: "संस्थागत और इकोसिस्टम पार्टनर",
          desc: "15-मॉड्यूल आर्किटेक्चर, RBAC/PBAC और सुपर एडमिन पोर्टल का वॉकथ्रू लें।",
        },
      ],
      demoModeHeading: "डायरेक्ट लीड और CRM कनेक्टिविटी",
      demoModeDesc:
        "इस फ़ॉर्म के माध्यम से भेजे गए सभी डेमो अनुरोध सीधे SmartGali डेटाबेस में सुरक्षित होते हैं और फ़ॉलो-अप के लिए Admin Panel में दिखाई देते हैं।",
      faqEyebrow: "अक्सर पूछे जाने वाले प्रश्न",
      faqTitle: "वॉकथ्रू बुक करने से पहले जानें",
      form: {
        noticeBold: "लाइव डेमो और ऑनबोर्डिंग अनुरोध:",
        noticeBody:
          "नीचे अपना विवरण भरें — आपका अनुरोध सीधे SmartGali डेटाबेस और एडमिन पैनल में सेव होता है।",
        fullName: "पूरा नाम",
        fullNamePlaceholder: "उदा. आरव शर्मा",
        email: "ईमेल",
        emailPlaceholder: "you@example.com",
        phone: "फ़ोन नंबर",
        phonePlaceholder: "+91 98XXXXXXXX",
        organization: "संस्था / सोसाइटी का नाम (वैकल्पिक)",
        organizationPlaceholder: "उदा. ग्रीन पार्क RWA या शर्मा हार्डवेयर",
        role: "आपकी भूमिका",
        roles: [
          { value: "Resident", label: "निवासी (Resident)" },
          { value: "Business Owner", label: "व्यापार मालिक (Business Owner)" },
          { value: "Service Provider", label: "सर्विस प्रोवाइडर (Service Provider)" },
          { value: "RWA", label: "RWA / सोसाइटी एडमिन" },
          { value: "Other", label: "अन्य (Other)" },
        ],
        city: "शहर",
        cityPlaceholder: "उदा. पटना, बेंगलुरु, पुणे, नोएडा",
        requirement: "आवश्यकता",
        requirements: [
          { value: "Enterprise Platform & Society Demo", label: "एंटरप्राइज़ प्लेटफ़ॉर्म और सोसाइटी डेमो" },
          { value: "Society / RWA Onboarding & Gate Security", label: "सोसाइटी / RWA ऑनबोर्डिंग और गेट सुरक्षा" },
          { value: "Business or Service Partner Onboarding", label: "बिज़नेस या सर्विस पार्टनर ऑनबोर्डिंग" },
          { value: "Institutional / Investor Walkthrough", label: "संस्थागत / निवेशक वॉकथ्रू" },
          { value: "Resident / Neighbourhood Access Inquiry", label: "निवासी / मोहल्ला एक्सेस पूछताछ" },
          { value: "__custom__", label: "कस्टम आवश्यकता (अपनी आवश्यकता लिखें)" },
        ],
        customRequirementLabel: "कस्टम आवश्यकता",
        customRequirementPlaceholder: "अपनी सटीक आवश्यकता लिखें (उदा. 500 फ़्लैट सोसाइटी गेट + बिलिंग डेमो)...",
        customToggleLabel: "स्वयं कस्टम आवश्यकता लिखें",
        usePresetsLabel: "तैयार विकल्पों में से चुनें",
        message: "संदेश",
        messagePlaceholder: "अपने फ़्लैट्स की संख्या, दुकान श्रेणी, सेवा क्षेत्र या डेमो उद्देश्य लिखें...",
        submitBtn: "डेमो अनुरोध भेजें",
        submittingBtn: "अनुरोध भेजा जा रहा है...",
        submitErrorFallback: "अभी आपका अनुरोध सेव नहीं हो सका। कृपया इंटरनेट जाँचें और पुनः प्रयास करें।",
        errors: {
          fullName: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
          email: "कृपया एक मान्य ईमेल पता दर्ज करें।",
          phone: "कृपया 10–15 अंकों का मान्य फ़ोन नंबर दर्ज करें।",
          organization: "कृपया अपनी संस्था, दुकान या सोसाइटी का नाम लिखें।",
          city: "कृपया अपने शहर का नाम लिखें।",
          requirement: "कृपया अपनी आवश्यकता चुनें या कस्टम आवश्यकता लिखें।",
          message: "कृपया अपने समुदाय या आवश्यकता के बारे में कम से कम 5 अक्षर लिखें।",
        },
        submittedBannerBold: "अनुरोध SmartGali Admin CRM में सेव हुआ:",
        submittedBannerBody:
          "आपका डेमो अनुरोध हमारे डेटाबेस में सुरक्षित हो गया है और अब SmartGali Admin Panel में दिखाई दे रहा है। हमारी टीम शीघ्र संपर्क करेगी।",
        submittedTitle: "डेमो अनुरोध सफलतापूर्वक सबमिट हुआ",
        submittedSubtitle: "नीचे अपना सेव किया गया डेमो सारांश देखें या कॉपी करें।",
        referenceLabel: "लीड रेफ़रेंस",
        copyBtn: "सारांश कॉपी करें",
        copiedBtn: "सारांश कॉपी हुआ",
        resetBtn: "नया अनुरोध भेजें",
      },
    },
    legal: {
      backHome: "होम पर वापस जाएँ",
      draftBadge: "वैधानिक अनुपालन · IT अधिनियम 2000, DPDP अधिनियम 2023 व उपभोक्ता नियम (भारत)",
      privacy: {
        title: "गोपनीयता नीति (Privacy Policy)",
        intro:
          "प्रभावी: दिसंबर 2026। यह गोपनीयता नीति भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP Act) 2023, सूचना प्रौद्योगिकी अधिनियम 2000 और SPDI नियम 2011 के अनुरूप NighwanTech (https://nighwantech.com/) द्वारा संचालित SmartGali के लिए जारी की गई है।",
        sections: [
          {
            heading: "1. डेटा फ़िड्यूशियरी पहचान और दायरा",
            body: "smartgali.com और SmartGali मोबाइल ऐप्स (निवासी, दुकानदार, सर्विस पार्टनर, सोसाइटी एडमिन) पर एकत्रित डेटा के लिए NighwanTech डेटा फ़िड्यूशियरी है। डेटा केवल स्पष्ट उपयोगकर्ता सहमति और वैध उद्देश्यों के लिए संसाधित किया जाता है।",
          },
          {
            heading: "2. एकत्रित डेटा व KYC दस्तावेज़ सुरक्षा",
            body: "संपर्क जानकारी (नाम, मोबाइल, ईमेल, शहर/पिन), लोकेशन और व्यापार/सर्विस पार्टनर ऑनबोर्डिंग के दौरान लिए गए KYC रिकॉर्ड (PAN, GSTIN, बैंक/UPI विवरण) एन्क्रिप्टेड और सख़्त भूमिका-आधारित सीमाओं के भीतर सुरक्षित रहते हैं।",
          },
          {
            heading: "3. सोसाइटी व गेट सुरक्षा रिकॉर्ड",
            body: "विज़िटर पास, गार्ड लॉग, वाहन रजिस्ट्री और सोसाइटी नोटिस केवल संबंधित सोसाइटी के अधिकृत एडमिन, समिति सदस्यों और सुरक्षा कर्मियों के लिए ही सुलभ रहते हैं।",
          },
          {
            heading: "4. डेटा प्रिंसिपल अधिकार (DPDP अधिनियम 2023)",
            body: "प्रत्येक उपयोगकर्ता को अपने डेटा का सारांश प्राप्त करने, सुधार करवाने, सहमति वापस लेने और कानूनी/कर अभिलेख अवधि के अधीन खाता व डेटा हटाने का अनुरोध (connect@smartgali.com पर) करने का अधिकार है।",
          },
          {
            heading: "5. बाल सुरक्षा व शून्य-सहिष्णुता नीति (POCSO व IT नियम 2021)",
            body: "SmartGali बाल शोषण व गैर-कानूनी सामग्री के विरुद्ध शून्य-सहिष्णुता नीति का पालन करता है और भारतीय कानून प्रवर्तन एजेंसियों को अनिवार्य रिपोर्टिंग करता है।",
          },
        ],
      },
      terms: {
        title: "नियम और शर्तें (Terms of Service)",
        intro:
          "प्रभावी: दिसंबर 2026। ये नियम IT अधिनियम 2000, IT (मध्यवर्ती दिशानिर्देश व डिजिटल मीडिया आचार संहिता) नियम 2021 और उपभोक्ता संरक्षण (ई-कॉमर्स) नियम 2020 के तहत लागू होते हैं।",
        sections: [
          {
            heading: "1. डिजिटल मध्यवर्ती प्लेटफ़ॉर्म की भूमिका",
            body: "SmartGali IT अधिनियम 2000 की धारा 2(1)(w) के अंतर्गत एक डिजिटल मध्यवर्ती प्लेटफ़ॉर्म के रूप में कार्य करता है जो निवासियों, सोसाइटी, दुकानों और कारीगरों को जोड़ता है। उत्पाद गुणवत्ता, लाइसेंस व GST चालान का दायित्व संबंधित विक्रेता/सेवा प्रदाता का होता है।",
          },
          {
            heading: "2. उपयोगकर्ता पात्रता व प्रतिबंधित आचरण (नियम 3(1)(b))",
            body: "भारतीय अनुबंध अधिनियम 1872 के तहत 18+ आयु के उपयोगकर्ता पात्र हैं। भ्रामक जानकारी, अवैध सामग्री या धोखाधड़ी पर तुरंत खाता निलंबित व सामग्री हटाई जा सकती है।",
          },
          {
            heading: "3. पार्टनर व सोसाइटी सत्यापन एवं मूल्य पारदर्शिता",
            body: "सभी व्यापार व सेवा प्रदाता KYC सत्यापन से गुजरते हैं और उपभोक्ता संरक्षण (ई-कॉमर्स) नियम 2020 के अनुसार MRP, कर व सेवा शर्तें स्पष्ट रूप से दिखाने के लिए बाध्य हैं।",
          },
          {
            heading: "4. 4-अंक सेफ़्टी PIN और RBI पेमेंट निपटान",
            body: "सभी ऑनलाइन भुगतान RBI-अधिकृत पेमेंट एग्रीगेटर्स (Razorpay आदि) के माध्यम से होते हैं और होम सर्विस पूर्ण होने पर 4-अंकों का डोरस्टेप सेफ़्टी PIN सत्यापित किया जाता है।",
          },
          {
            heading: "5. लागू कानून और क्षेत्राधिकार",
            body: "ये शर्तें भारत गणराज्य के कानूनों द्वारा शासित होती हैं और सभी कानूनी विवाद हैदराबाद / पटना के सक्षम न्यायालयों के अधीन होंगे।",
          },
        ],
      },
    },
    backToTop: "ऊपर जाएँ",
  },

  hinglish: {
    nav: {
      home: "Home",
      solutions: "Solutions",
      platform: "Platform",
      forBusinesses: "Businesses Ke Liye",
      forSocieties: "Societies Ke Liye",
      howItWorks: "Kaise Kaam Karta Hai",
      about: "About",
      requestDemo: "Demo Request Karein",
      login: "Login",
      getApp: "App Download Karein",
      openMenu: "Navigation menu kholein",
      closeMenu: "Navigation menu band karein",
      languageLabel: "Language Chunein",
      solutionItems: {
        residents: {
          label: "Residents aur Customers",
          desc: "Aas-paas ki shops, verified services aur mohalle se judein.",
        },
        businesses: {
          label: "Local Businesses",
          desc: "Digital storefront, variants, GST pricing aur local orders.",
        },
        servicePartners: {
          label: "Service Partners",
          desc: "Packages, slot capacity, doorstep PIN aur payouts.",
        },
        societies: {
          label: "Societies aur RWA",
          desc: "Governance, helpdesk SLAs, gate security aur smart parking.",
        },
      },
    },
    footer: {
      brandTagline: "Har Gali Smart, Har Pados Connected.",
      brandDesc:
        "SmartGali local shopping, trusted home services, pados ki community aur society operations ko ek hi role-aware digital ecosystem mein jodta hai.",
      languageHeading: "Display Language",
      columns: {
        solutions: "Solutions",
        platform: "Platform",
        partnerships: "Partnerships & Societies",
        legal: "Contact & Legal",
      },
      links: {
        residents: "Residents & Customers",
        businesses: "Local Businesses",
        servicePartners: "Service Partners",
        societies: "Societies & RWA",
        enterpriseOverview: "Enterprise Overview",
        sixPillars: "6 Platform Pillars",
        fifteenModules: "15 Documented Modules",
        howItWorks: "SmartGali Kaise Kaam Karta Hai",
        about: "SmartGali Ke Baare Mein",
        bizOnboarding: "Business Storefront Onboarding",
        srvOnboarding: "Service Partner Onboarding",
        societyConsole: "Society & Gate Console",
        partnerWithUs: "SmartGali Partner Banein",
        requestDemo: "Demo Request Karein",
        contact: "SmartGali Se Contact Karein",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
      },
      copyright: "SmartGali. Public Product & Enterprise Showcase.",
      disclaimer:
        "Website par dikhaye gaye interactive UI screens aur sample workflows sirf illustrative product previews hain.",
    },
    home: {
      heroBadge: "Unified Mohalla & Society Ecosystem",
      heroTitlePrefix: "Har Gali Smart, ",
      heroTitleAccent: "Har Pados Connected.",
      heroSubtitle: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
      heroDescription:
        "Local shopping, bharosemand home services, mohalle ki community aur complete society management — sab kuch ek smart ecosystem mein connected.",
      primaryCta: "SmartGali Explore Karein",
      secondaryCta: "Enterprise Demo Book Karein",
      trustPills: [
        "Pin-Matched Discovery",
        "2-Layer Partner KYC",
        "Doorstep Safety PIN",
        "Real-Time Gate & Orders",
      ],
      heroPanelEyebrow: "Connected Digital Mohalla",
      heroPanelSubtitle: "Connected workflows dekhne ke liye koi bhi ecosystem node select karein",
      illustrativePreview: "Sample Preview",
      exploreSolution: "Solution Dekhein",
      sharedCoreNote: "Shared Location Pin, Socket.IO aur RBAC Core se connected",
      viewArchitecture: "Architecture Dekhein →",
      problemEyebrow: "Problem vs Solution",
      problemTitle: "Mohalle Ki Rozana Ki Problems. Ek Connected Solution.",
      problemDesc:
        "Jab shopping, ghar ki repair, society ka kaam aur gate security alag-alag phone numbers aur WhatsApp groups mein bikhre hon, toh rozana ki life ulajh jaati hai.",
      everydayFriction: "Roz Ki Pareshani",
      smartGaliSolution: "SmartGali Solution",
      rolesEyebrow: "Chaar Connected Ecosystems",
      rolesTitle: "Mohalle Ke Har Member Aur Partner Ke Liye Design Kiya Gaya",
      rolesDesc:
        "Kisi bhi role par click karke uske dedicated features dekhein, ya chaaron SmartGali experiences ko ek saath compare karein.",
      allFourRoles: "Sabhi Chaar Roles",
      roleWorkspaceTag: "Role Workspace",
      previewTag: "Preview",
      pillarsEyebrow: "6 Platform Pillars · 15 Modules",
      pillarsTitle: "Ek Modular Architecture Jo Har Local Flow Ko Sambhalta Hai",
      pillarsDesc:
        "SmartGali pin-based identity aur super-app discovery se lekar partner suites, society governance aur Super Admin control tak 15 modules ko ek platform par laata hai.",
      pillarWord: "Pillar",
      inspectPillar: "Pillar & Modules Dekhein",
      exploreAll15Btn: "Sabhi 15 Modules & Architecture Explore Karein",
      showcaseEyebrow: "Product Experience Preview",
      showcaseTitle: "Har SmartGali Screen Ko Ek Hi Jagah Test Karein",
      showcaseDesc:
        "Resident, local shop, service partner, society aur Super Admin tabs badal kar dekhein ki poora ecosystem kaise connect hota hai.",
      viewFullSolution: "Poora Solution Dekhein",
      workflowEyebrow: "SmartGali Kaise Kaam Karta Hai",
      workflowTitle: "Discover → Select → Connect → Book / Order → Track → Experience",
      workflowDesc:
        "Neeche role switch karke dekhein ki har user ek hi continuous local journey mein kaise kaam karta hai.",
      stageWord: "Stage",
      exploreJourneysBtn: "Step-by-Step Role Journeys Dekhein",
      trustEyebrow: "Trust & Technology",
      trustTitle: "Verified Access, Pin-Matching aur Document Controls Par Aadharit",
      trustDesc:
        "SmartGali local convenience ke saath structured onboarding, two-layer KYC, role-based security aur real-time reliability ko jodta hai.",
      faqEyebrow: "Aksar Pooche Jaane Wale Sawaal",
      faqTitle: "Mohallon, Partners aur Societies Se Jude Seedhe Jawaab",
      faqDesc:
        "Pin-based matching, partner KYC, Razorpay/COD payment options aur RWA governance ke baare mein clear jaankari.",
    },
    cta: {
      badge: "Har Gali Smart, Har Pados Connected.",
      defaultTitle: "Apni Poori Community Ko Ek Smart Ecosystem Mein Laayein.",
      defaultSubtitle:
        "Chahe aap RWA represent karte hon, local shop chalate hon, service agency hon ya institutional partner, SmartGali ka customized demo dekhein.",
      requestDemo: "Demo Request Karein",
      partnerWithUs: "SmartGali Partner Banein",
    },
    solutionsShared: {
      exploreArchitecture: "Platform Architecture Dekhein",
      allGroup: "Sabhi",
      showingPrefix: "Dikh rahe hain",
      ofWord: "mein se",
      documentedCapabilities: "documented features",
      problemLabel: "Problem",
      solutionLabel: "SmartGali Solution",
      howItWorksLabel: "Kaise kaam karta hai:",
      benefitLabel: "Fayda:",
    },
    solutionPages: {
      residents: {
        eyebrow: "Solutions · Residents & Customers",
        title: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
        subtitle:
          "Local shopping, trusted home services, pados ki community aur real-time tracking sab ek saath.",
        description:
          "Alag-alag grocery apps, random technician numbers aur crowded chat groups ki jagah residents ko milta hai apni locality pin aur society se juda ek unified super-app.",
        primaryCta: "Demo Request Karein",
        secondaryCta: "Resident Journey Dekhein",
        highlights: [
          "Pin-matched local shops & variants",
          "Services par 4-digit Doorstep Safety PIN",
          "Razorpay online aur COD dono options",
          "Geo-fenced feed, events aur 1:1 chat",
        ],
        mockupEyebrow: "Interactive Resident Experience",
        mockupTitle: "Everyday Resident App Ko Interactive Mode Mein Dekhein",
        mockupDesc:
          "Home Dashboard, Local Marketplace, Home Services aur Community Chat tabs ke beech switch karein.",
        gridEyebrow: "15 Documented Resident Features",
        gridTitle: "Saved Address Se Lekar Real-Time Tracking & Chat Tak",
        gridDesc:
          "Category filter chunein aur dekhein ki SmartGali ka har feature rozana ki dikkat ko kaise door karta hai.",
        ctaTitle: "Apne Mohalle ya Apartment Society Mein SmartGali Laayein.",
        ctaSubtitle:
          "Residents, community groups ya residential complexes ke liye tailored demo book karein.",
      },
      businesses: {
        eyebrow: "Solutions · Local Business Owners",
        title: "Aapki Mohalla Dukaan Ke Liye Bana Digital Storefront.",
        subtitle:
          "6-step onboarding, two-layer KYC, 7-step product catalog, variant pricing, orders aur lead analytics.",
        description:
          "SmartGali local kirana, hardware, medical, bakery aur neighbourhood shops ko unke exact delivery pin aur aas-paas ke customers se jodta hai.",
        primaryCta: "SmartGali Partner Banein",
        secondaryCta: "Business Journey Dekhein",
        highlights: [
          "6-step onboarding & map pin coverage",
          "Dynamic two-layer KYC verification",
          "GST aur bulk pricing wala 7-step wizard",
          "Customer enquiries, repeat buyers & analytics",
        ],
        mockupEyebrow: "Business Partner Console",
        mockupTitle: "Storefront, Catalog Wizard & Order Pipeline Inspect Karein",
        mockupDesc:
          "Variant/GST wizard, 6-step KYC verification aur live local order pipeline switch karke dekhein.",
        gridEyebrow: "18 Documented Business Features",
        gridTitle: "Local Store Ko Online Sell & Retain Karne Ke Liye Sab Kuch",
        gridDesc:
          "Onboarding, catalog variants, stock, offers, orders, enquiries aur analytics ki poori details.",
        ctaTitle: "Apni Local Shop Ko SmartGali Par Digital Le Jaane Ke Liye Ready Hain?",
        ctaSubtitle:
          "Business onboarding, catalog setup aur delivery coverage ke guided walkthrough ke liye baat karein.",
      },
      servicePartners: {
        eyebrow: "Solutions · Service Partners & Agencies",
        title: "Structured Bookings, Protected Visits aur Clear Payouts.",
        subtitle:
          "Independent technicians aur multi-staff local service agencies dono ke liye design kiya gaya.",
        description:
          "Apne packages, add-ons, kaam ka portfolio, working hours, lunch breaks, daily booking capacity aur society entry approval ek hi jagah se manage karein.",
        primaryCta: "Service Partner Banein",
        secondaryCta: "Provider Journey Dekhein",
        highlights: [
          "Individual & agency profiles",
          "5-step onboarding & two-layer KYC",
          "Lunch breaks, buffer & capacity limits",
          "Doorstep Safety PIN & society entry approval",
        ],
        mockupEyebrow: "Service Partner Console",
        mockupTitle: "Booking States, Doorstep PIN & Slot Capacity Simulate Karein",
        mockupDesc:
          "Booking timeline aur Safety PIN handshake try karein, ya lunch break aur society access views dekhein.",
        gridEyebrow: "17 Documented Service Partner Features",
        gridTitle: "Field Reliability, Compliance & Transparency Ke Liye Bana",
        gridDesc:
          "Trade verification aur service radius se lekar booking lifecycle aur payouts tak har step.",
        ctaTitle: "Aas-Paas Ki Societies & Homes Mein Service Demand Badhayein.",
        ctaSubtitle:
          "Partner walkthrough book karein aur dekhein kaise SmartGali verification aur scheduling aasaan banata hai.",
      },
      societies: {
        eyebrow: "Solutions · Societies & RWA",
        title: "Transparent Society Operations, Gate Security & Smart Parking.",
        subtitle:
          "RWA Admins, Residents, Committee Members aur Security Guards ke liye dedicated role views.",
        description:
          "Paper gate registers, kho jaane wale notices aur manual parking lists ko badlein flat approvals, SLA complaints, multi-gate tracking aur slot-level smart parking se.",
        primaryCta: "Society Demo Book Karein",
        secondaryCta: "Society Journey Dekhein",
        highlights: [
          "Flat approvals & committee RBAC",
          "Announcements, polls & document vault",
          "Multi-gate visitor, delivery & helper logs",
          "Smart parking grid, vehicles & guest bays",
        ],
        mockupEyebrow: "Interactive Society Dashboard",
        mockupTitle: "Admin, Resident, Committee & Guard Workspaces Switch Karein",
        mockupDesc:
          "Dekhein kaise ek hi society platform admin, resident, committee aur gate guard ke liye alag focused screens dikhata hai.",
        fourViewsTitle: "Har SmartGali Society Mein Chaar Dedicated Role Views",
        workspaceSuffix: "Workspace",
        gridEyebrow: "21 Documented Society & RWA Features",
        gridTitle: "Complete Governance, Gate Security & Smart Parking System",
        gridDesc:
          "Society admin, communication, multi-gate security aur smart parking ke sabhi features explore karein.",
        ctaTitle: "SmartGali Ke Saath Apni Society & Gate Security Ko Upgrade Karein.",
        ctaSubtitle:
          "Apni RWA committee, facility manager aur guard team ke liye walkthrough schedule karein.",
      },
    },
    platformPage: {
      eyebrow: "Enterprise Platform Overview",
      title: "Commerce, Services, Communities & Societies Ke Liye Ek Unified Architecture.",
      description:
        "SmartGali modular Node.js backend, MySQL database, Redis caching, Socket.IO real-time events aur Next.js Super Admin governance ke upar chaaron ecosystem roles ko connect karta hai.",
      primaryCta: "Architecture Diagram Dekhein",
      secondaryCta: "Enterprise Briefing Book Karein",
      archEyebrow: "System Topology",
      archTitle: "Interactive Platform Architecture Stack",
      archDesc:
        "Kisi bhi layer par click karke dekhein ki 4 user roles Flutter client, 15 modules, Node.js backend aur Super Admin portal se kaise connect hote hain.",
      inspectorTitle: "Architecture Inspector",
      componentsHeading: "Key Layer Components",
      responsibilitiesHeading: "Documented Responsibilities",
      securityNote:
        "Sirf public architectural overview — private endpoints, credentials aur internal tokens intentionally excluded hain.",
      stackEyebrow: "Production Ecosystem Stack",
      stackTitle: "Real-Time Speed aur Modular Scale Ke Liye Engineered",
      stackDesc:
        "Har infrastructure layer SmartGali ke existing mobile, backend, messaging, payment aur governance stack se match karta hai.",
      modulesEyebrow: "6 Pillars · 15 Modules",
      modulesTitle: "Poore Ecosystem Ki Complete Functional Coverage",
      modulesDesc:
        "Pillar filter chunein aur Problem → Solution → How It Works → Benefit format mein sabhi 15 modules dekhein.",
      moduleSingular: "Module",
      modulePlural: "Modules",
      showAll15: "Sabhi 15 Modules Dikhayein",
      filterModulesInPillar: "Is Pillar Ke Modules Dekhein",
      all15Heading: "Sabhi 15 Documented Platform Modules",
      all15Desc:
        "Identity, local commerce, home services, community, society operations aur governance ke sabhi modules.",
      all15Pill: "Sabhi 15 Modules",
      modulePrefix: "Module",
      rbacEyebrow: "Access Control & Governance",
      rbacTitle: "Role-Based & Permission-Based Boundaries (RBAC + PBAC)",
      rbacDesc:
        "Public discovery open rehti hai jabki sensitive KYC files, personal coordinates aur admin actions strict permission boundaries ke peeche secure rehte hain.",
    },
    howItWorksPage: {
      eyebrow: "Interactive Role Workflows",
      title: "SmartGali Mein Har Role Ek Saath Kaise Kaam Karta Hai.",
      description:
        "Neeche role journey chunein aur Step 1 se Completion tak ka workflow aur matching product mockup saath mein dekhein.",
      clickToInspect: "Inspect karne ke liye stage par click karein",
      contextualMockupPrefix: "Contextual Product Mockup ·",
    },
    aboutPage: {
      badge: "Har Gali Smart, Har Pados Connected.",
      title: "Connected Galiyon, Bharosemand Dukaano aur Organized Societies Ke Liye Bana.",
      description:
        "SmartGali rozana ki Indian neighbourhood life ke liye banaya gaya ek unified local marketplace, home services platform, social community network aur society management ecosystem hai.",
      whatTitle: "SmartGali Kya Hai?",
      whatP1:
        "SmartGali neighbourhood life ke chaar main hisson ko ek jagah laata hai: aas-paas ki shops explore karna, verified home services book karna, geo-fenced mohalla communities mein judna aur modern society operations chalana.",
      whatP2:
        "Sirf ek delivery app ya sirf gate-pass app banne ke bajay, SmartGali ek shared location aur governance backbone par har role ke liye alag dedicated experience deta hai.",
      whyTitle: "SmartGali Kyun Banaya Gaya",
      whyP1:
        "Zyadatar Indian neighbourhoods mein roz ki zarooratein bikhri hoti hain: electrician ke liye random contacts, chat groups mein kho jaane wale RWA circulars, kagaz ke gate registers aur wo local shopkeepers jo apne real delivery area mein online nahi dikh paate.",
      whyP2:
        "SmartGali har mohalle aur housing society ko ek shared digital infrastructure dene ke liye bana hai jahan trust, exact location aur convenience ek saath kaam karein.",
      philosophyEyebrow: "Core Philosophy",
      philosophyTitle: "Neighbourhood-First Approach & Unified Ecosystem Design",
      philosophyDesc:
        "SmartGali ka har technical aur UX decision gali, locality aur society ki boundary se shuru hota hai.",
      philosophyCards: [
        {
          title: "Neighbourhood-First Approach",
          body: "Content, storefronts, events aur service availability pure city ke noise ke bajay seedhe locality aur pincode boundaries se judti hai.",
        },
        {
          title: "Unified Ecosystem Philosophy",
          body: "Residents, dukandaar, technicians aur RWA teams alag tools use karne ke bajay ek verified identity aur location framework par kaam karte hain.",
        },
        {
          title: "Hamara Mission",
          body: "Simple aur reliable technology ke zariye daily community living ko aasaan banana aur local commerce, home services aur transparent society management ko badhava dena.",
        },
        {
          title: "Hamara Vision",
          body: "Har gali aur residential society ko ek connected, bharosemand digital ecosystem banana — Har Gali Smart, Har Pados Connected.",
        },
      ],
      participantsEyebrow: "Ecosystem Participants",
      participantsTitle: "Ek Shared Platform Par Connected Chaar Roles",
      exploreRolePrefix: "Dekhein",
      solutionSuffix: "Solution",
      techEyebrow: "Technology Overview",
      techTitle: "Proven Cross-Platform & Real-Time Stack Par Aadharit",
      techBody:
        "SmartGali ecosystem mein Flutter cross-platform mobile app, modular Node.js + Express backend, Sequelize + MySQL database, Redis caching, Socket.IO real-time messaging, BullMQ workers, Firebase Cloud Messaging, Razorpay + COD aur Next.js Super Admin portal shaamil hain.",
      techCta: "Platform Architecture Dekhein",
    },
    contactPage: {
      eyebrow: "Demo Request · Partner Inquiry",
      title: "Apni Society, Dukaan ya Mohalle Mein SmartGali Laayein.",
      description:
        "Resident app, storefront commerce, service provider suite ya RWA & gate console ke tailored walkthrough ke liye neeche apni details share karein.",
      whoHeading: "Demo Kisse Book Karna Chahiye?",
      whoItems: [
        {
          title: "Societies & RWA Admins",
          desc: "Resident approvals, helpdesk SLAs, multi-gate security aur smart parking evaluate karein.",
        },
        {
          title: "Local Business Owners",
          desc: "6-step KYC onboarding, dynamic product variants, offers aur delivery coverage dekhein.",
        },
        {
          title: "Service Partners & Agencies",
          desc: "Packages, slot capacity, doorstep PIN verification aur society access flow samjhein.",
        },
        {
          title: "Institutional & Ecosystem Partners",
          desc: "15-module architecture, RBAC/PBAC controls aur Super Admin portal ka walkthrough lein.",
        },
      ],
      demoModeHeading: "Direct Lead & CRM Connectivity",
      demoModeDesc:
        "Is form se submit hone wali sabhi demo requests directly SmartGali ke database mein save hoti hain aur follow-up ke liye Admin Panel mein dikhti hain.",
      faqEyebrow: "Aksar Pooche Jaane Wale Sawaal",
      faqTitle: "Walkthrough Book Karne Se Pehle Jaankari",
      form: {
        noticeBold: "Live Demo & Onboarding Request:",
        noticeBody:
          "Neeche apni details bharein — aapki request directly SmartGali database aur Admin Panel mein save ho jayegi.",
        fullName: "Poora Naam (Full Name)",
        fullNamePlaceholder: "Jaise: Aarav Sharma",
        email: "Email",
        emailPlaceholder: "you@example.com",
        phone: "Phone Number",
        phonePlaceholder: "+91 98XXXXXXXX",
        organization: "Organization / Society Ka Naam (Optional)",
        organizationPlaceholder: "Jaise: Green Park RWA ya Sharma Hardware",
        role: "Aapka Role",
        roles: [
          { value: "Resident", label: "Resident" },
          { value: "Business Owner", label: "Business Owner (Dukaan / Store)" },
          { value: "Service Provider", label: "Service Provider / Agency" },
          { value: "RWA", label: "RWA / Society Admin" },
          { value: "Other", label: "Other" },
        ],
        city: "City / Shehar",
        cityPlaceholder: "Jaise: Patna, Bengaluru, Pune, Noida",
        requirement: "Requirement",
        requirements: [
          { value: "Enterprise Platform & Society Demo", label: "Enterprise Platform & Society Demo" },
          { value: "Society / RWA Onboarding & Gate Security", label: "Society / RWA Onboarding & Gate Security" },
          { value: "Business or Service Partner Onboarding", label: "Business ya Service Partner Onboarding" },
          { value: "Institutional / Investor Walkthrough", label: "Institutional / Investor Walkthrough" },
          { value: "Resident / Neighbourhood Access Inquiry", label: "Resident / Mohalla Access Inquiry" },
          { value: "__custom__", label: "Custom Requirement (Apni Zaroorat Likhein)" },
        ],
        customRequirementLabel: "Custom Requirement Likhein",
        customRequirementPlaceholder: "Apni exact requirement likhein (jaise: 500 flats RWA gate + ERP demo)...",
        customToggleLabel: "Custom requirement likhein",
        usePresetsLabel: "Preset list se chunein",
        message: "Message",
        messagePlaceholder: "Apne flats ki ginti, store category, service area ya demo zaroorat likhein...",
        submitBtn: "Demo Request Submit Karein",
        submittingBtn: "Request Bheji Ja Rahi Hai...",
        submitErrorFallback: "Request save karne mein samasya aayi. Kripya connection check karke dobara try karein.",
        errors: {
          fullName: "Kripya apna poora naam likhein (kam se kam 2 letters).",
          email: "Kripya ek valid email address daalein.",
          phone: "Kripya 10–15 digits ka valid phone number daalein.",
          organization: "Kripya apni organization, shop ya society ka naam likhein.",
          city: "Kripya apne shehar ka naam likhein.",
          requirement: "Kripya requirement select karein ya apni custom requirement likhein.",
          message: "Kripya kam se kam 5 characters ka message likhein.",
        },
        submittedBannerBold: "Request SmartGali Admin CRM Mein Save Ho Gayi:",
        submittedBannerBody:
          "Aapki demo request hamare database mein record ho chuki hai aur SmartGali Admin Panel mein live dikh rahi hai. Team jaldi aapse contact karegi.",
        submittedTitle: "Demo Request Successfully Submit Hui",
        submittedSubtitle: "Neeche apna saved demo summary check ya copy karein.",
        referenceLabel: "Lead Reference",
        copyBtn: "Summary Copy Karein",
        copiedBtn: "Summary Copy Ho Gaya",
        resetBtn: "Nayi Request Bhejein",
      },
    },
    legal: {
      backHome: "Home Par Wapas Jaayein",
      draftBadge: "Statutory Compliance · IT Act 2000, DPDP Act 2023 & Consumer Protection Rules",
      privacy: {
        title: "Privacy Policy",
        intro:
          "Effective December 2026. India ke Digital Personal Data Protection (DPDP) Act 2023, Information Technology Act 2000 aur SPDI Rules 2011 ke anusaar NighwanTech (https://nighwantech.com/) dwara sanchalit SmartGali ki official policy.",
        sections: [
          {
            heading: "1. Data Fiduciary & Lawful Processing",
            body: "NighwanTech smartgali.com aur SmartGali mobile apps ke liye Data Fiduciary hai. User consent aur valid statutory purposes ke bina kisi bhi personal data ko process nahi kiya jata.",
          },
          {
            heading: "2. KYC, Location & Role-Scoped Data Security",
            body: "Business aur Service Partner onboarding ke KYC files (PAN, GSTIN, Bank/UPI details) aur personal coordinates strict RBAC/PBAC access control aur encryption ke peeche secure rehte hain.",
          },
          {
            heading: "3. Society & Gate Security Boundaries",
            body: "Visitor passes, guard logs, vehicle records aur society notices sirf us registered society ke authorized committee admins aur guards ke liye hi accessible hote hain.",
          },
          {
            heading: "4. Data Principal Rights (DPDP Act 2023)",
            body: "Har user connect@smartgali.com par likhkar apne data ki summary, correction, consent withdrawal ya statutory tax retention ke baad deletion request kar sakte hain.",
          },
          {
            heading: "5. Child Safety & Zero-Tolerance (POCSO & IT Rules 2021)",
            body: "SmartGali CSAE/CSAM ke khilaaf strict zero-tolerance follow karta hai aur IT Rules 2021 ke tehat immediate account suspension aur law-enforcement reporting karta hai.",
          },
        ],
      },
      terms: {
        title: "Terms & Conditions of Service",
        intro:
          "Effective December 2026. Yeh Terms IT Act 2000, IT (Intermediary Guidelines) Rules 2021 aur Consumer Protection (E-Commerce) Rules 2020 ke under SmartGali aur NighwanTech services par laagu hote hain.",
        sections: [
          {
            heading: "1. Digital Intermediary Status",
            body: "SmartGali IT Act Section 2(1)(w) ke tahat ek technology intermediary hai jo residents, RWAs, local shops aur service pros ko connect karta hai. Product warranty, licenses aur GST invoicing ka dayitva merchant/provider ka hota hai.",
          },
          {
            heading: "2. Eligibility & Prohibited Content (Rule 3(1)(b))",
            body: "Indian Contract Act 1872 ke tahat 18+ users hi contract kar sakte hain. Fake listings, spam, fraud ya unlawful content post karne par turant takedown aur account suspension hota hai.",
          },
          {
            heading: "3. Partner KYC & Price Transparency",
            body: "Sabhi storefronts aur service providers verification ke baad Consumer Protection (E-Commerce) Rules 2020 ke anusaar clear MRP, GST aur country of origin dikhane ke liye paband hain.",
          },
          {
            heading: "4. Doorstep Safety PIN & Payments",
            body: "Online payments RBI-approved gateways (Razorpay) ke through hote hain aur doorstep service complete karne se pehle 4-digit Safety PIN verification zaroori hota hai.",
          },
          {
            heading: "5. Governing Law & Jurisdiction",
            body: "Yeh Terms Republic of India ke laws ke tahat governed hain aur kisi bhi dispute ka jurisdiction Hyderabad / Patna courts mein hoga.",
          },
        ],
      },
    },
    backToTop: "Upar jaayein",
  },
};
