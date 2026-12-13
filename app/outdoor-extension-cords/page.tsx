import type { Metadata } from "next";
import Link from "next/link";
import { CordCatalog } from "@/components/cord-catalog";
import { JsonLd } from "@/components/json-ld";
import { outdoorModels, cordQuery } from "@/lib/outdoor-models";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const path = "/outdoor-extension-cords";
const title = "Outdoor extension cords by length and gauge";
const description = "Compare 14 Southwire extension cords in 25, 50 and 100 ft lengths. Filter by AWG, check model numbers and compare SJTW and SJEOW jackets.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
  twitter: { ...twitterWithImage, title, description },
};

export default function Cords() {
  return (
    <div className="hub catalog-page">
      <JsonLd data={breadcrumbJsonLd({ name: title, path })} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList", name: title, numberOfItems: outdoorModels.length,
        itemListElement: outdoorModels.map((row, i) => ({
          "@type": "ListItem", position: i + 1, name: cordQuery(row),
          url: `${site.url}${path}#${row.model}`,
        })),
      }} />
      <Link className="text-link" href="/">← CordGauge Guide</Link>
      <h1 className="display">{title}</h1>
      <p className="dek">Know the gauge and distance? Narrow the list, then check the model against Southwire’s specifications. If you only know your tool’s amps, <Link href="/extension-cord-gauge-calculator" className="text-link">start with the calculator</Link>.</p>
      <CordCatalog />
      <section className="point-grid">
        <article className="bench-card"><h2>What does 10/3 mean?</h2><p>10 is the wire gauge and 3 is the conductor count, including ground. Neither number tells you how long the cord is. At a fixed gauge and current, doubling the run doubles the estimated voltage drop. <Link className="text-link" href="/extension-cord-gauge-chart">Compare runs</Link>.</p></article>
        <article className="bench-card"><h2>Two 100 ft cords, same gauge</h2><p>Southwire 2689SW0002 is a lighted 10/3 SJTW model. The 3589SW0002 is a 10/3 Polar Solar SJEOW tri-tap. The extra outlets do not increase the cord’s total amp rating. <Link className="text-link" href="/outdoor-extension-cord-gauge-sjtw">Read jacket markings</Link>.</p></article>
        <article className="bench-card"><h2>When to skip the list</h2><p>This is a model index, not a test of individual cords. If your appliance manual requires a direct wall connection, don’t use a cord. Never use an extension cord for a <Link className="text-link" href="/space-heater-extension-cord">portable space heater</Link>.</p></article>
      </section>
    </div>
  );
}
