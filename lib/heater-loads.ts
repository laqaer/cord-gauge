import { productsForRun, type AffiliateProduct } from "./affiliates.ts";
import { formatDrop, recommendAwg, type Awg, type LengthFt } from "./cords.ts";

export const heaterVolts = 120;
export const spaceHeaterWatts = 1500;
export const blockHeaterWattRange = [400, 1500] as const;
export const spaceHeaterLengthsFt = [10, 15, 25] as const;
export const blockHeaterLengthsFt = [25, 50, 100] as const;

export function ampsFromWatts(watts: number, volts = heaterVolts): number {
  return watts / volts;
}

export function formatHeaterAmps(watts: number, volts = heaterVolts): string {
  return `${ampsFromWatts(watts, volts).toFixed(1)} A`;
}

export function spaceHeaterCords(): AffiliateProduct[] {
  return productsForRun({
    awg: 12,
    amps: ampsFromWatts(spaceHeaterWatts),
    maxLengthFt: 25,
  });
}

export const blockHeaterCordRuns = [
  { id: "light-25", awg: 16, watts: 400, lengthFt: 25 },
  { id: "light-50", awg: 14, watts: 400, lengthFt: 50 },
  { id: "light-100", awg: 12, watts: 400, lengthFt: 100 },
  { id: "heavy-25", awg: 12, watts: 1500, lengthFt: 25 },
  { id: "heavy-50", awg: 12, watts: 1500, lengthFt: 50 },
  { id: "heavy-100", awg: 10, watts: 1500, lengthFt: 100 },
] as const satisfies readonly {
  id: string;
  awg: Awg;
  watts: (typeof blockHeaterWattRange)[number];
  lengthFt: LengthFt;
}[];

export type BlockHeaterCordRun = (typeof blockHeaterCordRuns)[number];

export function cordsForBlockHeaterRun(run: BlockHeaterCordRun): AffiliateProduct[] {
  return productsForRun({
    awg: run.awg,
    amps: ampsFromWatts(run.watts),
    minLengthFt: run.lengthFt,
    maxLengthFt: run.lengthFt,
  });
}

export function heaterDropLine(watts: number, lengthFt: number): string {
  const amps = ampsFromWatts(watts);
  const pick = recommendAwg(amps, lengthFt);
  return `${watts} W (${formatHeaterAmps(watts)}) at ${lengthFt} feet has a shop pick of ${pick} AWG. 14 AWG drops ${formatDrop(14, amps, lengthFt)}. 12 AWG drops ${formatDrop(12, amps, lengthFt)}.`;
}
