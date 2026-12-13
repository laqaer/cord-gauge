import type { Metadata } from "next";
import { guideFaq } from "@/components/guide-faq";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { reviewedDecember2026 } from "@/lib/site";

const path = "/space-heater-extension-cord";
const title = "Can you use an extension cord with a space heater?";
const description =
  "No. Plug an electric space heater directly into a wall outlet. See why a heavy-duty extension cord or power strip is not a safe alternative.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
};

const faq = guideFaq([
  {
    question: "What gauge cord can I use for a 1,500 W space heater?",
    answer:
      "None. A gauge calculation only estimates voltage drop along a wire. It cannot tell you whether an extra plug connection will overheat. Even a short, heavy-duty cord adds a connection.",
  },
  {
    question: "What if the heater’s own cord is too short?",
    answer:
      "Choose another location where the heater can reach a wall outlet directly and still meet the clearances in its manual. If there is no suitable spot, leave it off and ask a licensed electrician about an outlet.",
  },
  {
    question: "Can I use a surge protector instead?",
    answer:
      "No. A power strip with surge protection is still a power strip. Connect the heater directly to a wall outlet.",
  },
]);

export default function SpaceHeaterCordPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd data={articleJsonLd({
        headline: title, description, path,
        datePublished: reviewedDecember2026, dateModified: "2026-12-12",
      })} />
      <JsonLd data={breadcrumbJsonLd({ name: title, path })} />
      {faq.script}
      <GuideHero
        kicker="Portable electric heaters"
        title={title}
        answer="No. Plug the heater directly into a wall outlet. Never use an extension cord or power strip."
        dek="The cord calculator is for shop tools. Its results do not apply to portable space heaters."
        reviewedLabel="December 12, 2026"
      />
      <div className="prose-cord mt-10">
        <p>
          The{" "}
          <a href="https://www.cpsc.gov/Newsroom/News-Releases/2023/CPSC-Warns-Consumers-to-be-Cautious-When-Using-Space-Heaters-Furnaces-and-Fireplaces-This-Winter">
            U.S. Consumer Product Safety Commission
          </a>{" "}
          warns that overloading can cause a fire. Keep the heater at least three feet from
          bedding, curtains and furniture, and turn it off before leaving the room or going to sleep.
        </p>
        {faq.answers}
      </div>
    </article>
  );
}
