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
    note: "This is a 12 AWG cord. At 100 ft and 15 A the copper estimate is about 5.8 V (4.8%). The chart pick for that run is 10 AWG, which we are not linking until a checked in-stock listing exists.",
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

export function selectProducts(input?: { pick?: Awg; lengthFt?: number; amps?: number }): {
  products: AffiliateProduct[];
  note: string | null;
} {
  if (!input?.pick) {
    return { products: [...products], note: null };
  }

  const minLength = input.lengthFt ?? 0;
  const matches = products
    .filter((product) => {
      if (product.awg !== input.pick || product.lengthFt < minLength) return false;
      if (input.amps == null) return true;
      return recommendAwg(input.amps, product.lengthFt) >= product.awg;
    })
    .sort((a, b) => a.lengthFt - b.lengthFt);

  if (matches.length > 0) {
    return { products: matches, note: null };
  }

  const otherGauge = products
    .filter((product) => product.lengthFt >= minLength && product.awg !== input.pick)
    .sort((a, b) => a.lengthFt - b.lengthFt || a.awg - b.awg);
  const lengthLabel = minLength > 0 ? `${minLength} ft ` : "";

  return {
    products: otherGauge,
    note: `The chart pick for this run is ${input.pick} AWG. CordGauge does not currently link a checked, in-stock ${lengthLabel}${input.pick} AWG cord. A cord below is a different gauge. It is not a substitute for that pick.`,
  };
}

export function productsForRun(input: {
  awg: Awg;
  amps: number;
  maxLengthFt: number;
  minLengthFt?: number;
}): AffiliateProduct[] {
  const selection = selectProducts({
    pick: input.awg,
    amps: input.amps,
    lengthFt: input.minLengthFt,
  });
  if (selection.note) return [];
  return selection.products.filter((product) => product.lengthFt <= input.maxLengthFt);
}
