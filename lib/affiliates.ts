import { recommendAwg, type Awg } from "./cords.ts";

export const AMAZON_TAG = "laqaer-20";

export function amazonUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}

const cordPickLengths = [25, 50, 100] as const;
export const cordPickAwgs = [16, 14, 12, 10] as const;

export type CordPickCell = {
  lengthFt: (typeof cordPickLengths)[number];
  awg: (typeof cordPickAwgs)[number];
  href: string;
  label: string;
  asin: string | null;
};

export function amazonSearchUrl(keywords: string): string {
  const query = new URLSearchParams({ k: keywords, tag: AMAZON_TAG });
  return `https://www.amazon.com/s?${query}`;
}

export function cordPickGrid(): CordPickCell[][] {
  return cordPickLengths.map((lengthFt) =>
    cordPickAwgs.map((awg) => {
      const product = products.find((item) => item.awg === awg && item.lengthFt === lengthFt);
      if (product) {
        return {
          lengthFt,
          awg,
          href: amazonUrl(product.asin),
          label: product.label,
          asin: product.asin,
        };
      }
      const label = `${lengthFt} ft ${awg} gauge extension cord`;
      return {
        lengthFt,
        awg,
        href: amazonSearchUrl(label),
        label,
        asin: null,
      };
    }),
  );
}

export type AffiliateProduct = {
  asin: string;
  label: string;
  awg: 10 | 12 | 14;
  lengthFt: 25 | 50 | 100;
  jacket: string;
  note?: string;
};

/**
 * Cords whose Amazon page was opened on 2026-09-26. A link stays only when
 * the page ASIN, gauge, length, and a buy box match the label. A search
 * title is not enough: several /dp/ URLs open a different length or ASIN.
 *
 * Kept, with a live buy box:
 * - B00004SQF4 Southwire 12/3 SJTW 50 ft (model 2588SW0002).
 * - B00004SQF5 Southwire 12/3 SJTW 100 ft (model 25890002). The page ASIN
 *   is B00004SQF5. It is 12 AWG, not 10 AWG.
 *
 * Rechecked the same day and still not linked:
 * - B01LXI1NL8 opened as Bold 50005, 25 ft 10 AWG, unavailable, page ASIN
 *   B013WNUJFC. It is not an in-stock 100 ft 10/3 cord.
 * - B09BDFM4HC Lone Star, titled 12/3 50 ft, had no buy box. One bullet
 *   also says 25 ft.
 * - B09BDGHQBP Lone Star, titled 10/3 100 ft, had no buy box.
 */
export const products: AffiliateProduct[] = [
  {
    asin: "B00004SQF4",
    label: "Southwire 12/3 SJTW 50 ft outdoor",
    awg: 12,
    lengthFt: 50,
    jacket: "SJTW outdoor, lighted end, marked 15 A",
  },
  {
    asin: "B00004SQF5",
    label: "Southwire 12/3 SJTW 100 ft outdoor",
    awg: 12,
    lengthFt: 100,
    jacket: "SJTW outdoor, lighted end, marked 15 A",
    note: "This is a 12 AWG cord. At 100 ft and 15 A the copper estimate is about 5.8 V (4.8%). The chart pick for that run is 10 AWG, not this product.",
  },
  {
    asin: "B00065UZG8",
    label: "Prime Wire 14/3 SJTW 50 ft outdoor",
    awg: 14,
    lengthFt: 50,
    jacket: "SJTW outdoor, marked 15 A",
  },
  {
    asin: "B0CQ23CMKP",
    label: "EP 12/3 SJTW 25 ft outdoor",
    awg: 12,
    lengthFt: 25,
    jacket: "SJTW outdoor, lighted end, marked 15 A",
  },
];

export function selectProducts(input?: { pick?: Awg; lengthFt?: number; amps?: number }) {
  const { pick, lengthFt, amps } = input ?? {};
  const matches = products.filter((product) => {
    if (pick != null && product.awg !== pick) return false;
    if (lengthFt != null && product.lengthFt !== lengthFt) return false;
    return amps == null || recommendAwg(amps, product.lengthFt) >= product.awg;
  });
  // Never replace a missing pick with a different length or gauge.
  if (matches.length || pick == null || lengthFt == null ||
      (amps != null && recommendAwg(amps, lengthFt) < pick)) {
    return { products: matches, search: null };
  }
  const label = `${lengthFt} ft ${pick} AWG extension cord`;
  return { products: matches, search: { label, href: amazonSearchUrl(label) } };
}

export function productsForRun(input: {
  awg: Awg;
  amps: number;
  maxLengthFt: number;
  minLengthFt?: number;
}): AffiliateProduct[] {
  return products.filter((product) =>
    product.awg === input.awg &&
    product.lengthFt >= (input.minLengthFt ?? 0) &&
    product.lengthFt <= input.maxLengthFt &&
    recommendAwg(input.amps, product.lengthFt) >= product.awg
  );
}
