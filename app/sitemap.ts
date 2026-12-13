import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { lastReviewed, reviewedDecember2026, site } from "@/lib/site";

const staticRoutes = ["/", "/about", "/privacy", "/outdoor-extension-cords"] as const;

// Build-time metadata route for Next.js static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Set([
    "/", "/outdoor-extension-cords", "/extension-cord-gauge-calculator", "/extension-cord-gauge-chart",
    "/space-heater-extension-cord", "/100-foot-extension-cord-gauge", "/10-vs-12-gauge-extension-cord",
  ]);
  const lastModified = (path: string) => updated.has(path) ? "2026-12-12"
    : path === "/engine-block-heater-extension-cord" ? reviewedDecember2026 : lastReviewed;

  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified: lastModified(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...guides.map((guide) => ({
      url: `${site.url}${guide.href}`,
      lastModified: lastModified(guide.href),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
