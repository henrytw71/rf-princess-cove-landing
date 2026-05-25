import { images } from "./images";

export type UnitTypeId = "1br" | "2br" | "3br" | "4br";

export type UnitType = {
  id: UnitTypeId;
  tabLabel: Record<"en" | "zh", string>;
  displayName: Record<"en" | "zh", string>;
  sqftRange: string;
  priceFrom: number;
  priceTo?: number;
  image: string;
};

/** Pricing reference: https://rfprincesscovejb.com/en/pricing */
export const unitTypes: UnitType[] = [
  {
    id: "1br",
    tabLabel: { en: "1 Bedroom", zh: "1 房" },
    displayName: { en: "1 Bedroom · 1 Bath", zh: "1 房 1 卫" },
    sqftRange: "555 – 577 sqft",
    priceFrom: 530000,
    priceTo: 605000,
    image: images.layouts.bedroom1,
  },
  {
    id: "2br",
    tabLabel: { en: "2 Bedrooms", zh: "2 房" },
    displayName: { en: "2 Bedrooms · 2 Baths", zh: "2 房 2 卫" },
    sqftRange: "820 – 894 sqft",
    priceFrom: 769000,
    priceTo: 948000,
    image: images.layouts.bedroom2,
  },
  {
    id: "3br",
    tabLabel: { en: "3 Bedrooms", zh: "3 房" },
    displayName: { en: "3 Bedrooms · 2 Baths", zh: "3 房 2 卫" },
    sqftRange: "1,156 – 1,161 sqft",
    priceFrom: 1080000,
    priceTo: 1120000,
    image: images.layouts.bedroom3,
  },
  {
    id: "4br",
    tabLabel: { en: "4 Bedrooms", zh: "4 房" },
    displayName: { en: "4 Bedrooms · 3 Baths", zh: "4 房 3 卫" },
    sqftRange: "1,555 sqft",
    priceFrom: 1900000,
    priceTo: 2090000,
    image: images.layouts.bedroom4,
  },
];

export function formatPriceMYR(amount: number, compact = false): string {
  if (compact && amount >= 1_000_000) {
    return `RM ${(amount / 1_000_000).toFixed(2)} mil`;
  }
  return `RM ${amount.toLocaleString("en-MY")}`;
}
