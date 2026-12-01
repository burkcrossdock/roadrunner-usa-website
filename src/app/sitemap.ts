import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

const paths = ["", "/services", "/quote", "/tracking", "/careers", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: path ? `${siteUrl}${path}` : siteUrl,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
