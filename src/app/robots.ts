import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design-system", "/design-system/"] },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
