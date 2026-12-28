import type { MetadataRoute } from "next";
import { SITE_URL } from "../utils/site";

const PATHS = ["/", "/mentions-legales", "/confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
