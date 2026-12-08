import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { guideFaq } from "@/components/guide-faq";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { ShopBuyLine, ShopCords } from "@/components/shop-cords";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/schema";
import { reviewedDecember2026 } from "@/lib/site";

const title = "Outdoor extension cord gauge and SJTW";
const description =
  "What SJTW means on an outdoor extension cord, how jacket type differs from AWG, and how to size outdoor shop runs by amps and length.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/outdoor-extension-cord-gauge-sjtw" },
  openGraph: { ...openGraphImage, title, description, url: "/outdoor-extension-cord-gauge-sjtw" },
};

const faq = guideFaq([
  {
    question: "What does SJTW mean on an outdoor extension cord?",
    answer: [
      "SJTW is the common big-box outdoor cord: junior hard-service, thermoplastic insulation, weather-resistant.",
      "S means hard service, the 600 V class. SJ means junior hard service, the 300 V class. Extension cords on 120 V tools are usually SJ.",
      "T means a thermoplastic jacket. W means weather-resistant, the letter people mean by outdoor cord.",
      "O or OO means an oil-resistant jacket, or jacket and insulation. That is still not a gauge upgrade.",
      "SJTOW adds oil resistance. SOOW is the heavier family that stays more flexible in the cold.",
      "None of those letters change AWG.",
      "The listing on the jacket wins if it disagrees with this page.",
    ].join(" "),
  },
  {
    question: "Does an outdoor jacket change the gauge?",
    answer: [
      "No. Outdoor-rated cords keep water and sunlight off the insulation. They do not add copper.",
      "Size outdoor runs the same way as indoor ones: nameplate amps, then length, then gauge.",
      "Then buy that AWG in SJTW, or a harder outdoor type, if the cord will see weather.",
      "A 16 AWG SJTW cord is correctly outdoor-rated and still the wrong product for a 15 A circular saw.",
      "50 ft 12 AWG SJTW is the usual outdoor shop buy on this page.",
    ].join(" "),
  },
  {
    question: "Can a thick indoor cord be used outside?",
    answer: [
      "A cord without W is not an outdoor cord, even if it is 12 AWG.",
      "Water and UV attack the jacket.",
      "Use an outdoor listing outside, then unplug and store it so the reel is not a puddle.",
      "Do not bury an SJTW cord as if it were UF or conduit. Portable cord is portable.",
      "A thick cord is not a GFCI.",
      "Cold weather stiffens thermoplastic. A rubber outdoor type is a comfort buy, not a voltage-drop buy.",
      "Keep connections off the ground where you can.",
    ].join(" "),
  },
  {
    question: "What is this page not claiming?",
    answer: [
      "This page is not a UL listing, and it does not name a best SJTW brand.",
      "If two outdoor cords share AWG, length, and a real listing mark, choose the one you can inspect.",
      "Look for an intact jacket, strain relief that still holds, and ends that match the receptacle.",
      "Replace a cracked outdoor cord.",
      "The W letter does not last forever in the sun.",
    ].join(" "),
  },
]);

export default function OutdoorSjtwPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/outdoor-extension-cord-gauge-sjtw",
          dateModified: reviewedDecember2026,
        })}
      />
      {faq.script}
      <GuideHero
        kicker="Outdoor / SJTW"
        title="SJTW is the jacket. AWG is still the wire."
        dek="Outdoor-rated cords keep water and sunlight from eating the insulation. They do not add copper. Size outdoor runs the same way you size indoor ones: amps, then length, then gauge."
      />

      <div className="prose-cord mt-10">
        <p>
          The letters printed on a portable cord are a type designation, not a quality score.{" "}
          <strong>SJTW</strong> is the common big-box outdoor cord: junior hard-service,
          thermoplastic insulation, weather-resistant. That is useful on a wet deck or a winter
          jobsite. It is silent about whether 14 AWG is thick enough for your saw at 75 feet.
        </p>

        <h2>How to read the letters</h2>
        <p>Approximate decoder for what you actually see on shop cords. The listing on the jacket wins if it disagrees with a blog.</p>
        <ul>
          <li>
            <strong>S</strong> — hard service (600 V class). <strong>SJ</strong> — junior hard
            service (300 V class). Extension cords on 120 V tools are usually SJ*.
          </li>
          <li>
            <strong>T</strong> — thermoplastic jacket (the usual PVC-style outdoor cord). Omitted
            or other letters can mean rubber / thermoset, which stays limber in the cold.
          </li>
          <li>
            <strong>W</strong> — weather-resistant / outdoor-rated. This is the letter people mean
            by “outdoor cord.”
          </li>
          <li>
            <strong>O</strong> or <strong>OO</strong> — oil-resistant jacket, or jacket and
            insulation. Useful around a shop floor; still not a gauge upgrade.
          </li>
        </ul>
        <p>
          So <strong>SJTW</strong> is junior + thermoplastic + weather. <strong>SJTOW</strong> adds
          oil resistance. <strong>SOOW</strong> is the heavier, more flexible-in-cold family you
          see on better jobsite reels. None of those letters change AWG.
        </p>
        <Callout title="Indoor SJT stays indoors" tone="warn">
          A cord without W is not an outdoor cord, even if it is 12 AWG and bright orange. Water
          and UV attack the jacket. Use an outdoor listing outside, then unplug and store it so
          the reel is not a puddle.
        </Callout>

        <h2>Pick gauge first, jacket second</h2>
        <ol>
          <li>
            Nameplate amps and run length — start on the{" "}
            <Link href="/extension-cord-gauge-chart">gauge chart</Link>.
          </li>
          <li>
            Motor tools at 50–100 feet:{" "}
            <Link href="/12-vs-14-gauge-extension-cord">12 vs 14</Link> or the{" "}
            <Link href="/100-foot-extension-cord-gauge">100-foot page</Link>.
          </li>
          <li>Then buy that AWG in SJTW (or a harder outdoor type) if the cord will see weather.</li>
        </ol>
        <p>
          A 16 AWG SJTW Halloween-light cord is correctly outdoor-rated and still the wrong product
          for a <Link href="/best-extension-cord-for-circular-saw">15 A circular saw</Link>.
        </p>
        <ShopBuyLine awg={12} lengthFt={50}>
          50 ft 12 AWG SJTW is the usual outdoor shop buy.
        </ShopBuyLine>

        <h2>Outdoor use that is not “just add SJTW”</h2>
        <ul>
          <li>GFCI protection is the outdoor/garage rule in modern work. A thick cord is not a GFCI.</li>
          <li>Do not bury an SJTW cord as if it were UF or conduit. Portable cord is portable.</li>
          <li>Keep connections off the ground where you can. A listed-while-wet connector is a product, not a hope.</li>
          <li>Cold weather stiffens thermoplastic. If you work winters, a rubber outdoor type is a comfort buy, not a voltage-drop buy.</li>
        </ul>
        <p>
          A space heater still belongs in a wall outlet. Read the{" "}
          <Link href="/space-heater-extension-cord">space heater extension cord</Link> page before
          you add a cord. An engine block heater runs outdoors in the cold. The{" "}
          <Link href="/engine-block-heater-extension-cord">engine block heater extension cord</Link>{" "}
          page pairs that outdoor jacket with 12 or 14 AWG by length.
        </p>

        <h2>What we are not claiming</h2>
        <p>
          We are not a UL listing, and we are not going to invent a “best SJTW brand.” If two
          outdoor cords share AWG, length, and a real listing mark, choose the one you can inspect:
          intact jacket, strain relief that still holds, ends that match the receptacle. Replace a
          cracked outdoor cord. The W letter does not last forever in the sun.
        </p>
        {faq.answers}
      </div>
      <ShopCords />
      <RelatedGuides except="/outdoor-extension-cord-gauge-sjtw" />
    </article>
  );
}
