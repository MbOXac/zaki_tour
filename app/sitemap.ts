import type { MetadataRoute } from "next";
import {
  experienceCategorySlugs,
  getAllExcursionSlugs,
} from "@/data/excursions";
import { getExcursions } from "@/lib/excursionsRepo";
import { getSiteUrl, locales } from "@/lib/i18n/config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();

  let excursionSlugs: string[] = [];
  try {
    const liveExcursions = await getExcursions("en");
    excursionSlugs = Array.from(
      new Set(liveExcursions.map((item) => item.slug).filter(Boolean))
    );
  } catch (error) {
    console.warn("[sitemap] Live Firestore fetch failed, using static active slugs:", error);
    excursionSlugs = getAllExcursionSlugs();
  }

  const staticSubPaths = [
    "",
    "/excursions",
    "/custom-trip",
    "/gallery",
    "/catalog",
    "/our-story",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const experienceSubPaths = experienceCategorySlugs
    .filter((cat) => cat !== "amazigh-culture")
    .map((cat) => `/experiences/${cat}`);
  const excursionSubPaths = excursionSlugs.map((slug) => `/excursions/${slug}`);

  const allSubPaths = [
    ...staticSubPaths,
    ...experienceSubPaths,
    ...excursionSubPaths,
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const subPath of allSubPaths) {
    const languages: Record<string, string> = {};
    for (const loc of locales) {
      languages[loc] = `${baseUrl}/${loc}${subPath}`;
    }

    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${subPath}`,
        lastModified: now,
        changeFrequency: subPath === "" ? "weekly" : "monthly",
        priority:
          subPath === ""
            ? 1.0
            : subPath.startsWith("/experiences/") || subPath === "/excursions"
              ? 0.9
              : 0.8,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
