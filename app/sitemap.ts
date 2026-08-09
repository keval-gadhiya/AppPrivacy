import type { MetadataRoute } from "next";
import { apps } from "@/lib/apps";
import { naamJapMeta, naamJapPaths } from "@/lib/naam-jap";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const primary = [
    {
      url: `${site.url}/`,
      lastModified: new Date(`${site.lastUpdated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    {
      url: `${site.url}/privacy/`,
      lastModified: new Date(`${site.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.9,
    },
    {
      url: `${site.url}/terms/`,
      lastModified: new Date(`${site.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    },
    {
      url: `${site.url}/support/`,
      lastModified: new Date(`${site.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    },
  ];

  const policiesIndex = {
    url: `${site.url}/policies/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  };

  const policies = apps.map((app) => ({
    url: `${site.url}/privacy/${app.slug}/`,
    lastModified: new Date(`${app.content.lastUpdated}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const naamJapExtra = [
    {
      url: `${site.url}${naamJapPaths.support}`,
      lastModified: new Date(`${naamJapMeta.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${site.url}${naamJapPaths.terms}`,
      lastModified: new Date(`${naamJapMeta.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${site.url}/naam-jap/`,
      lastModified: new Date(`${naamJapMeta.lastUpdated}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
  ];

  const otherSupport = [
    {
      url: `${site.url}/support/dailytodo/`,
      lastModified: new Date("2026-07-28T00:00:00Z"),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${site.url}/support/remain/`,
      lastModified: new Date("2026-07-31T00:00:00Z"),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
  ];

  return [
    ...primary,
    policiesIndex,
    ...policies,
    ...naamJapExtra,
    ...otherSupport,
  ];
}
