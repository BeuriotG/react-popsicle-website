import type { MetadataRoute } from "next";
import { SITE_URL, PAGES } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
