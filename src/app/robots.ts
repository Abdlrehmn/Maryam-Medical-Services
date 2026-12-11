import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design-system", "/design-system/"] },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
