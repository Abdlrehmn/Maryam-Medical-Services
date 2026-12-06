import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, getProductsForCategory } from "@/features/catalog/catalog-data";
import { createPageMetadata } from "@/config/site";
import { CategoryCard } from "@/components/categories/category-card";
import { ProductCatalogBrowser } from "@/components/products/product-catalog-browser";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";

type CategoryPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return createPageMetadata("Category Not Found", "The requested equipment category was not found.", `/categories/${slug}`);
  return createPageMetadata(`${category.name} | Equipment Guide`, `${category.description} Browse illustrative MMS product examples.`, `/categories/${slug}`);
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const categoryIndex = categories.findIndex((item) => item.slug === category.slug);
  const relatedCategories = [1, 2, 3].map((offset) => categories[(categoryIndex + offset) % categories.length]);
  const categoryProducts = getProductsForCategory(category.slug);

  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories", href: "/categories" }, { label: category.name }]} description={category.intro} eyebrow={`Category guide · ${category.shortName}`} title={<>{category.name} <em>guide.</em></>} visual={<CategoryImagePlaceholder category={category} />}><span className="page-hero__stat">{categoryProducts.length} sample {categoryProducts.length === 1 ? "listing" : "listings"}</span></PageHero><section className="directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Items in this guide</p><h2>Related product <em>examples.</em></h2></div><p>Category examples are shown for discovery only. Confirm the exact product, specifications and availability before procurement.</p></div>{categoryProducts.length ? <ProductCatalogBrowser categorySlug={category.slug} showCategoryFilter={false} /> : <div className="catalog-empty-state"><h2>No sample items are listed here yet</h2><p>Share your requirement with MMS to discuss this category. A listing is not a stock promise.</p></div>}</div></section><section className="related-category-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Continue exploring</p><h2>Related care <em>settings.</em></h2></div></div><div className="related-category-grid">{relatedCategories.map((item, index) => <CategoryCard category={item} index={index} key={item.slug} />)}</div></div></section><InquiryBand title={`Ask about ${category.shortName.toLowerCase()} requirements.`} description="Include the intended setting, product type and any system or compatibility references you have." /></main>;
}
