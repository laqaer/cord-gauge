import type { Metadata } from "next";
import Link from "next/link";
import { AmazonLink } from "@/components/amazon-link";
import { Callout } from "@/components/callout";
import { guideFaq } from "@/components/guide-faq";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { formatDrop, recommendAwg } from "@/lib/cords";
import {
  ampsFromWatts,
  blockHeaterCordRuns,
  blockHeaterLengthsFt,
  blockHeaterWattRange,
  cordsForBlockHeaterRun,
  formatHeaterAmps,
  heaterDropLine,
  heaterVolts,
} from "@/lib/heater-loads";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { reviewedDecember2026, reviewedDecember2026Label } from "@/lib/site";

const path = "/engine-block-heater-extension-cord";
const title = "Engine block heater extension cord";
const description =
  "Outdoor-rated cord for an engine block heater, with 12 or 14 AWG chosen from a 400 W to 1500 W planning range and the length of the run.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
};

const lightWatts = blockHeaterWattRange[0];
const heavyWatts = blockHeaterWattRange[1];
const lightAmps = ampsFromWatts(lightWatts);
const heavyAmps = ampsFromWatts(heavyWatts);

const faq = guideFaq([
  {
    question: "What extension cord should an engine block heater use?",
    answer: [
      "Use an outdoor-rated cord and size the copper from the watts on the heater label and the length of the run.",
      "SJTW is the common outdoor jacket, and that thermoplastic jacket can stiffen in the cold.",
      "SJOW is an outdoor, oil-resistant type that stays more flexible in the cold than a thermoplastic jacket.",
      "Those letters do not change AWG.",
      `This page plans ${lightWatts} W and ${heavyWatts} W at ${heaterVolts} V, a common span for passenger-vehicle block heaters.`,
      "The label on your heater wins if the watts differ.",
    ].join(" "),
  },
  {
    question: "Is 14 AWG or 12 AWG right for a block heater?",
    answer: [heaterDropLine(lightWatts, 50), heaterDropLine(heavyWatts, 50), heaterDropLine(heavyWatts, 100)].join(
      " ",
    ),
  },
  {
    question: "Can an indoor cord run to a block heater?",
    answer:
      "Use an outdoor-rated cord when the run leaves the building. The W in SJTW and SJOW is the weather letter. Plug into a GFCI-protected receptacle when the outlet is outdoors, and keep the connection out of standing water. The outdoor extension cord and SJTW page explains those letters.",
  },
  {
    question: "How long can a block heater extension cord be?",
    answer: [
      "Use the shortest outdoor cord that reaches the outlet, and lay it fully uncoiled.",
      heaterDropLine(heavyWatts, 100),
      `This site does not link a checked ${recommendAwg(heavyAmps, 100)} AWG cord for that 100-foot load.`,
      "A cord left in place all winter does not replace a receptacle at the parking spot.",
    ].join(" "),
  },
]);

export default function EngineBlockHeaterCordPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path,
          datePublished: reviewedDecember2026,
          dateModified: reviewedDecember2026,
        })}
      />
      <JsonLd data={breadcrumbJsonLd({ name: title, path })} />
      {faq.script}
      <GuideHero
        kicker="Block heater"
        title={title}
        answer={[
          "Use an outdoor-rated cord. SJOW stays more flexible in the cold than a thermoplastic SJTW jacket. Size 12 or 14 AWG from the heater label and the run.",
          `Passenger-vehicle block heaters commonly fall between ${lightWatts} W and ${heavyWatts} W on ${heaterVolts} V.`,
          heaterDropLine(lightWatts, 50),
          heaterDropLine(heavyWatts, 50),
        ].join(" ")}
        dek="The watts printed on the heater are the load. This page plans the two ends of that common range and does not quote a manufacturer spec."
        reviewedLabel={reviewedDecember2026Label}
      />

      <div className="prose-cord mt-10">
        <p>
          Read the label. A passenger-vehicle block heater is commonly {lightWatts} W to{" "}
          {heavyWatts} W on {heaterVolts} V. {lightWatts} W divided by {heaterVolts} is the cord
          load, shown here as {formatHeaterAmps(lightWatts)}. {heavyWatts} W is{" "}
          {formatHeaterAmps(heavyWatts)}. The voltage drop uses the unrounded quotient. This page
          uses those two planning loads. The label on your heater is the load that counts. A diesel or
          a larger engine can be outside that range.
        </p>
        <p>
          Buy an outdoor-rated cord. The W is the weather letter. SJTW is the common outdoor cord,
          and the thermoplastic jacket can stiffen in the cold. SJOW is an outdoor, oil-resistant
          type that stays more flexible in the cold than that thermoplastic jacket. Neither letter
          changes AWG. The{" "}
          <Link href="/outdoor-extension-cord-gauge-sjtw">outdoor extension cord and SJTW page</Link>{" "}
          explains those letters. The listing printed on the cord is the one to follow if it
          disagrees with this page.
        </p>

        <h2>12 and 14 AWG by length</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Load</th>
                <th>Length</th>
                <th>Shop pick</th>
                <th>14 AWG drop</th>
                <th>12 AWG drop</th>
              </tr>
            </thead>
            <tbody>
              {blockHeaterWattRange.map((watts) =>
                blockHeaterLengthsFt.map((lengthFt) => {
                  const amps = ampsFromWatts(watts);
                  return (
                    <tr key={`${watts}-${lengthFt}`}>
                      <td>
                        {watts} W ({formatHeaterAmps(watts)})
                      </td>
                      <td>{lengthFt} ft</td>
                      <td className="pick">{recommendAwg(amps, lengthFt)} AWG</td>
                      <td>{formatDrop(14, amps, lengthFt)}</td>
                      <td>{formatDrop(12, amps, lengthFt)}</td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
        <p>
          The drops are the same two-way copper estimate as the{" "}
          <Link href="/extension-cord-gauge-chart">extension cord gauge chart</Link>, at{" "}
          {heaterVolts} V. At {lightWatts} W the shop pick moves from{" "}
          {recommendAwg(lightAmps, 25)} AWG at 25 feet to {recommendAwg(lightAmps, 50)} AWG at 50
          feet and {recommendAwg(lightAmps, 100)} AWG at 100 feet. At {heavyWatts} W the shop pick
          is {recommendAwg(heavyAmps, 25)} AWG at 25 feet, {recommendAwg(heavyAmps, 50)} AWG at 50
          feet, and {recommendAwg(heavyAmps, 100)} AWG at 100 feet. Compare the two gauges on{" "}
          <Link href="/12-vs-14-gauge-extension-cord">12 vs 14</Link>, or run the watts through the{" "}
          <Link href="/extension-cord-gauge-calculator">extension cord gauge calculator</Link> after
          you convert them to amps. A space heater is a different rule. See the{" "}
          <Link href="/space-heater-extension-cord">space heater extension cord</Link> page.
        </p>
        <p>
          Named SJTW cords checked against the Amazon listing for gauge, length, and a live buy
          box. Links go to Amazon (Associates tag laqaer-20). We may earn a commission. No scores
          and no prices.
        </p>
        {blockHeaterCordRuns.map((run) => {
          const cords = cordsForBlockHeaterRun(run);
          const amps = ampsFromWatts(run.watts);
          const pick = recommendAwg(amps, run.lengthFt);
          return (
            <section key={run.id}>
              <h3>
                {run.watts} W at {run.lengthFt} feet
              </h3>
              <p>
                {run.watts} W is {formatHeaterAmps(run.watts)}. The shop pick is {pick} AWG.
                {cords.length === 0
                  ? ` CordGauge does not currently link a checked ${pick} AWG cord at ${run.lengthFt} feet.`
                  : pick === run.awg
                    ? ` The linked cord is ${run.awg} AWG, the same gauge as that pick.`
                    : ` The linked cord is ${run.awg} AWG, thicker than that pick, and it still passes the voltage-drop check at ${run.lengthFt} feet.`}
              </p>
              {cords.length > 0 ? (
                <ul>
                  {cords.map((product) => (
                    <li key={product.asin}>
                      <AmazonLink asin={product.asin} label={product.label}>
                        {product.label}
                      </AmazonLink>
                      {`. ${product.awg} AWG, ${product.lengthFt} ft. ${product.jacket}.`}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
        <Callout title="Outdoor receptacle, shortest cord" tone="warn">
          Use a GFCI-protected receptacle when the outlet is outdoors. Keep the connection out of
          standing water. Uncoil the cord. A cord left in place all winter does not replace a
          receptacle at the parking spot.
        </Callout>
        {faq.answers}
      </div>
      <RelatedGuides except={path} />
    </article>
  );
}
