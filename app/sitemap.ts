import type { MetadataRoute } from "next";

import { getDocs } from "@/data/docs";
import { packages } from "@/data/packages";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/packages",
    ...packages.flatMap((p) => [
      `/${p.slug}`,
      `/${p.slug}/docs`,
      `/${p.slug}/docs/examples`,
      ...(p.gallery ? [p.gallery.href] : []),
      ...getDocs(p.slug).map((d) => `/${p.slug}/docs/${d.slug}`),
    ]),
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
