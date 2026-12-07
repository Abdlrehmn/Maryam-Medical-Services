import type { MetadataRoute } from "next";
import { categories, products } from "@/features/catalog/catalog-data";
import { siteUrl } from "@/config/site";

const publicRoutes = [
  "",
  "/about",
  "/brands",
  "/categories",
  "/contact",
  "/faq",
  "/parts-accessories",
  "/products",
  "/refurbished-equipment",
  "/request-quote",
  "/services",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...publicRoutes,
    ...categories.map(({ slug }) => `/categories/${slug}`),
    ...products.map(({ slug }) => `/products/${slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/products" || path === "/categories" ? 0.8 : 0.6,
  }));
}
