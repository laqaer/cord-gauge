import { lastReviewedLabel } from "@/lib/site";

type GuideHeroProps = {
  kicker: string;
  title: string;
  dek: string;
  reviewedLabel?: string;
  answer?: string;
};

export function GuideHero({
  kicker,
  title,
  dek,
  reviewedLabel = lastReviewedLabel,
  answer,
}: GuideHeroProps) {
  return (
    <header className="guide-hero">
      <p className="kicker">{kicker}</p>
      <h1 className="display">{title}</h1>
      {answer ? <p className="dek">{answer}</p> : null}
      <p className="dek">{dek}</p>
      <p className="kicker mt-4">{`Last reviewed: ${reviewedLabel}`}</p>
    </header>
  );
}
