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

export const collections = [
  {
    name: "Essential",
    mark: "I",
    purpose: "Foundational trade knowledge for clear first decisions.",
  },
  {
    name: "Premium",
    mark: "II",
    purpose: "Deeper professional resources for active commercial work.",
  },
  {
    name: "Signature",
    mark: "III",
    purpose: "Advanced publications for complex international decisions.",
  },
] as const;

export const subjectAreas = [
  "Export and Import",
  "International Trade Documentation",
  "Customs and Compliance",
  "Trade Finance",
  "Logistics and Supply Chain",
  "International Market Research",
  "Business Strategy",
  "Commercial Risk Management",
] as const;
