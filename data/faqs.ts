export interface FAQItem {
  question: string;
  answer: string;
  category: "Platform" | "Residents" | "Partners" | "Societies";
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: "Platform",
    question: "How does SmartGali connect residents, local shops, service partners, and societies in one platform?",
    answer:
      "SmartGali uses a unified multi-role architecture where location hierarchy, pin-based discovery, real-time messaging, payments, and society permissions work off a shared backend. Residents use a single interface for neighbourhood commerce, home services, social feeds, and society operations, while businesses, service providers, and RWA teams operate dedicated role-scoped dashboards.",
  },
  {
    category: "Residents",
    question: "How does pin-based location matching work for shops and services?",
    answer:
      "SmartGali organizes locations across a normalized hierarchy (Country, State, City, Locality, and Pincode) combined with saved user addresses and map pins. Storefronts and service listings configure explicit coverage areas and service radii so residents only see businesses and providers that actively serve their locality or society.",
  },
  {
    category: "Partners",
    question: "How are local businesses and service partners verified before going live?",
    answer:
      "Both local businesses (6-step onboarding) and service providers (5-step onboarding for individuals or agencies) go through a configurable two-layer KYC workflow covering identity, business/tax documents, bank or UPI payout details, and location coverage review before listings are cleared by platform moderators.",
  },
  {
    category: "Residents",
    question: "What payment methods are supported for marketplace orders and home service bookings?",
    answer:
      "SmartGali integrates with Razorpay for online payments alongside Cash on Delivery (COD) support for eligible hyperlocal orders and services, allowing neighbourhoods and local merchants to transact in the mode residents prefer.",
  },
  {
    category: "Societies",
    question: "Can RWAs control which external service providers operate inside their society?",
    answer:
      "Yes. SmartGali includes a dedicated Society Service Access Approval module so RWA administrators can review and approve service providers for society-level access, separate from open public locality discovery. Societies also manage domestic worker passes, guard shifts, multi-gate visitor logs, and smart parking.",
  },
  {
    category: "Platform",
    question: "Are the metrics, dashboards, and app screens shown on this website live customer data?",
    answer:
      "No. All product previews, mock dashboards, sample addresses, and interface flows on this public showcase website are illustrative frontend mockups created to demonstrate SmartGali's documented workflows. No fabricated customer counts, ratings, or partner metrics are used.",
  },
];
