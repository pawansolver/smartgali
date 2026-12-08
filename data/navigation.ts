export interface NavChild {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const HEADER_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Solutions",
    href: "/solutions/residents",
    children: [
      {
        label: "Residents & Customers",
        description: "Shop nearby, book verified services, and connect locally.",
        href: "/solutions/residents",
      },
      {
        label: "Local Businesses",
        description: "Digital storefronts, variants, GST pricing, and orders.",
        href: "/solutions/businesses",
      },
      {
        label: "Service Partners",
        description: "Packages, slot capacity, doorstep PIN, and payouts.",
        href: "/solutions/service-partners",
      },
      {
        label: "Societies & RWA",
        description: "Governance, helpdesk SLAs, gate security, and parking.",
        href: "/solutions/societies",
      },
    ],
  },
  { label: "Platform", href: "/platform" },
  { label: "For Businesses", href: "/solutions/businesses" },
  { label: "For Societies", href: "/solutions/societies" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Solutions",
    links: [
      { label: "Residents & Customers", href: "/solutions/residents" },
      { label: "Local Businesses", href: "/solutions/businesses" },
      { label: "Service Partners", href: "/solutions/service-partners" },
      { label: "Societies & RWA", href: "/solutions/societies" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Enterprise Overview", href: "/platform" },
      { label: "Six Platform Pillars", href: "/platform#pillars" },
      { label: "15 Documented Modules", href: "/platform#modules" },
      { label: "How SmartGali Works", href: "/how-it-works" },
      { label: "About SmartGali", href: "/about" },
    ],
  },
  {
    title: "Partnerships & Societies",
    links: [
      { label: "Business Storefront Onboarding", href: "/solutions/businesses#onboarding" },
      { label: "Service Partner Onboarding", href: "/solutions/service-partners#onboarding" },
      { label: "Society & Gate Console", href: "/solutions/societies#security" },
      { label: "Partner With SmartGali", href: "/contact?type=partner" },
    ],
  },
  {
    title: "Contact & Legal",
    links: [
      { label: "Request a Demo", href: "/contact" },
      { label: "Contact SmartGali", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
] as const;
