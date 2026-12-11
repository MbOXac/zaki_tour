import type { MetadataRoute } from "next";
import {
  experienceCategorySlugs,
  getAllExcursionSlugs,
} from "@/data/excursions";
import { getAllBlogSlugs } from "@/data/blogPosts";
import { getSiteUrl, locales } from "@/lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const excursionSlugs = getAllExcursionSlugs();
  const blogSlugs = getAllBlogSlugs();

  const staticSubPaths = [
    "",
    "/excursions",
    "/custom-trip",
    "/gallery",
    "/blog",
    "/catalog",
    "/our-story",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const experienceSubPaths = experienceCategorySlugs.map(
    (cat) => `/experiences/${cat}`
  );
  const excursionSubPaths = excursionSlugs.map((slug) => `/excursions/${slug}`);
  const blogSubPaths = blogSlugs.map((slug) => `/blog/${slug}`);

  const allSubPaths = [
    ...staticSubPaths,
    ...experienceSubPaths,
    ...excursionSubPaths,
    ...blogSubPaths,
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
