export type RegionPrice = { region: "Global" | "Africa" | "Caribbean"; amountUsd: number };

export type MentorshipService = {
  name: string;
  duration: string;
  prices: readonly RegionPrice[];
};

export const mentorshipServices: readonly MentorshipService[] = [
  {
    name: "Private Consultation",
    duration: "60 minutes",
    prices: [
      { region: "Global", amountUsd: 200 },
      { region: "Africa", amountUsd: 125 },
      { region: "Caribbean", amountUsd: 125 },
    ],
  },
  {
    name: "Executive Mentorship",
    duration: "90 minutes",
    prices: [
      { region: "Global", amountUsd: 450 },
      { region: "Africa", amountUsd: 300 },
      { region: "Caribbean", amountUsd: 300 },
    ],
  },
  {
    name: "Strategic Advisory",
    duration: "Monthly",
    prices: [
      { region: "Global", amountUsd: 1500 },
      { region: "Africa", amountUsd: 1000 },
      { region: "Caribbean", amountUsd: 1000 },
    ],
  },
];

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export type FeaturedGuide = {
  title: string;
  series: string;
  description: string;
  priceUsd: number;
  slug: string;
  artwork: "routes" | "compliance" | "capital" | "efficiency";
};

// Featured details and current USD prices verified against the official eStore700 catalogue.
export const featuredGuides: readonly FeaturedGuide[] = [
  {
    title: "The Global Logistics Framework",
    series: "Global Logistics",
    description:
      "Master multi-modal corridor management, streamline customs and port operations, and control freight pipelines with copy-paste SOPs for end-to-end global sourcing.",
    priceUsd: 54,
    slug: "the-global-logistics-framework",
    artwork: "routes",
  },
  {
    title: "Export Compliance Guide",
    series: "Export",
    description:
      "Implement AI-driven trade verification, automate documentation, and deploy regional cross-border architecture using copy-paste SOPs for regulatory screening and customs clearance.",
    priceUsd: 59,
    slug: "export-compliance-guide",
    artwork: "compliance",
  },
  {
    title: "The Trade Capital Architecture",
    series: "Trade Finance",
    description:
      "Secure asset-backed trade finance, lock credit underwriting, and tap institutional liquidity pools using copy-paste SOPs for Letter of Credit locking and invoice factoring systems.",
    priceUsd: 65,
    slug: "the-trade-capital-architecture",
    artwork: "capital",
  },
  {
    title: "Strategic Cost-Reduction Framework",
    series: "Cost-Reduction",
    description:
      "Copy-paste SOPs to slash supply chain costs, kill middlemen fees, and capture freight arbitrage margins.",
    priceUsd: 59,
    slug: "strategic-cost-reduction-framework",
    artwork: "efficiency",
  },
];

export const collections = [
  { name: "Essential", mark: "I" },
  { name: "Premium", mark: "II" },
  { name: "Signature", mark: "III" },
] as const;

export const subjectAreas = [
  "Export",
  "Import",
  "Global Logistics",
  "Trade Finance",
  "Cost-Reduction",
  "Marine Security",
] as const;
