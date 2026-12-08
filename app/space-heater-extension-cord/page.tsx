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
  formatHeaterAmps,
  heaterVolts,
  spaceHeaterCords,
  spaceHeaterLengthsFt,
  spaceHeaterWatts,
} from "@/lib/heater-loads";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { reviewedDecember2026, reviewedDecember2026Label } from "@/lib/site";

const path = "/space-heater-extension-cord";
const title = "Space heater extension cord";
const description =
  "Space heater makers and fire-safety guidance say plug into a wall outlet. If a cord cannot be avoided, use one short 12 AWG cord marked 15 A, fully uncoiled.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
};

const heaterAmps = ampsFromWatts(spaceHeaterWatts);
const shortCords = spaceHeaterCords();

const faq = guideFaq([
  {
    question: "Can you use an extension cord with a space heater?",
    answer:
      "Space heater makers and fire-safety guidance say to plug the heater into a wall outlet. Do not use an extension cord or a power strip. If a cord cannot be avoided, use one short 12 AWG cord marked 15 A, fully uncoiled. Keep that cord out from under rugs and furniture.",
  },
  {
    question: "What gauge extension cord for a 1500 W space heater?",
    answer: [
      `A ${spaceHeaterWatts} W heater is ${formatHeaterAmps(spaceHeaterWatts)} at ${heaterVolts} V.`,
      ...spaceHeaterLengthsFt.map(
        (lengthFt) =>
          `At ${lengthFt} feet the shop pick is ${recommendAwg(heaterAmps, lengthFt)} AWG and 12 AWG drops ${formatDrop(12, heaterAmps, lengthFt)}.`,
      ),
      "Buy the 12 AWG cord marked 15 A if a cord cannot be avoided. Follow that 12 AWG cord even when the shop pick is a different gauge.",
      "The drops use the same two-way copper estimate as the gauge chart.",
    ].join(" "),
  },
  {
    question: "Can a space heater plug into a power strip?",
    answer:
      "No. A power strip is not the wall outlet the heater maker names. Plug the heater into the outlet.",
  },
  {
    question: "Why does a space heater cord have to be fully uncoiled?",
    answer:
      "A coiled cord traps heat. If a cord is in use at all, lay the whole length in the open. Keep it off rugs and out from under furniture. Unplug the heater when you leave the room.",
  },
]);

export default function SpaceHeaterCordPage() {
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
        kicker="Space heater"
        title={title}
        answer={[
          "Space heater makers and fire-safety guidance say to plug a space heater into a wall outlet.",
          "Do not use an extension cord or a power strip.",
          "If a cord cannot be avoided, use one short 12 AWG cord marked 15 A, fully uncoiled, and keep it out from under rugs and furniture.",
          `A ${spaceHeaterWatts} W heater is ${formatHeaterAmps(spaceHeaterWatts)} at ${heaterVolts} V.`,
          `At 25 feet, 12 AWG drops ${formatDrop(12, heaterAmps, 25)}.`,
        ].join(" ")}
        dek="Follow the heater manual. These figures are the copper drop on that short 12 AWG cord when a wall outlet is out of reach."
        reviewedLabel={reviewedDecember2026Label}
      />

      <div className="prose-cord mt-10">
        <p>
          Plug the heater into a grounded wall outlet. A cord that stays because the room has no
          receptacle is the substitute NEC 400.12(1) does not allow. Have a receptacle installed,
          and hire a licensed electrician for that circuit. The{" "}
          <Link href="/extension-cord-gauge-chart">extension cord gauge chart</Link> and the{" "}
          <Link href="/extension-cord-gauge-calculator">extension cord gauge calculator</Link> size
          shop tools. They do not overrule the heater maker.
        </p>
        <p>
          A 1500 W heater is the common portable size this page plans. {spaceHeaterWatts} divided
          by {heaterVolts} is {formatHeaterAmps(spaceHeaterWatts)}. Read the label on your heater.
          If the watts differ, the label is the load.
        </p>

        <h2>Short lengths at {formatHeaterAmps(spaceHeaterWatts)}</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Length</th>
                <th>Shop pick</th>
                <th>12 AWG drop</th>
                <th>14 AWG drop</th>
              </tr>
            </thead>
            <tbody>
              {spaceHeaterLengthsFt.map((lengthFt) => (
                <tr key={lengthFt}>
                  <td>{lengthFt} ft</td>
                  <td className="pick">{recommendAwg(heaterAmps, lengthFt)} AWG</td>
                  <td>{formatDrop(12, heaterAmps, lengthFt)}</td>
                  <td>{formatDrop(14, heaterAmps, lengthFt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The drops are the same two-way copper estimate as the gauge chart, at {heaterVolts} V.
          At 25 feet the shop pick is {recommendAwg(heaterAmps, 25)} AWG. Buy 12 AWG marked 15 A
          anyway if a cord cannot be avoided. The words heavy duty on a hang tag are not the gauge
          or the amp rating. Read the jacket mark and the plug rating. At 100 feet the shop pick
          for this load is {recommendAwg(heaterAmps, 100)} AWG. A cord that long is the wrong
          product for this heater. See{" "}
          <Link href="/12-vs-14-gauge-extension-cord">12 vs 14</Link> for the shop-tool comparison,
          and the{" "}
          <Link href="/engine-block-heater-extension-cord">engine block heater extension cord</Link>{" "}
          page for a different winter load.
        </p>
        <p>
          Named SJTW cords checked against the Amazon listing for gauge, length, and a live buy
          box. Links go to Amazon (Associates tag laqaer-20). We may earn a commission. No scores
          and no prices.
        </p>
        <ul>
          {shortCords.map((product) => (
            <li key={product.asin}>
              <AmazonLink asin={product.asin} label={product.label}>
                {product.label}
              </AmazonLink>
              {`. ${product.awg} AWG, ${product.lengthFt} ft. ${product.jacket}.`}
            </li>
          ))}
        </ul>
        <Callout title="Keep the cord in the open" tone="warn">
          Uncoil the whole cord. Keep it off rugs and out from under furniture. Do not add a power
          strip, and do not daisy-chain a second cord. The{" "}
          <Link href="/daisy-chain-extension-cords">daisy-chain guide</Link> explains why stacked
          cords fail. Unplug the heater when you leave.
        </Callout>
        {faq.answers}
      </div>
      <RelatedGuides except={path} />
    </article>
  );
}
