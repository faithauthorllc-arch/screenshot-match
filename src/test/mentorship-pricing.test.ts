import { describe, expect, it } from "vitest";
import { mentorshipServices } from "@/content/homepage";

function prices(name: string) {
  const service = mentorshipServices.find((item) => item.name === name);
  return Object.fromEntries(service?.prices.map((p) => [p.region, p.amountUsd]) ?? []);
}

describe("approved mentorship pricing", () => {
  it("keeps the approved USD prices for every service and region", () => {
    expect(prices("Private Consultation")).toEqual({ Global: 200, Africa: 125, Caribbean: 125 });
    expect(prices("Executive Mentorship")).toEqual({ Global: 450, Africa: 300, Caribbean: 300 });
    expect(prices("Strategic Advisory")).toEqual({ Global: 1500, Africa: 1000, Caribbean: 1000 });
  });

  it("keeps Africa and Caribbean as separate price entries", () => {
    for (const service of mentorshipServices) {
      expect(service.prices.filter((p) => p.region === "Africa")).toHaveLength(1);
      expect(service.prices.filter((p) => p.region === "Caribbean")).toHaveLength(1);
    }
  });
});
