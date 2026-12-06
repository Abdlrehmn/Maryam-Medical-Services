import type { Metadata } from "next";
import { products } from "@/features/catalog/catalog-data";
import { createPageMetadata } from "@/config/site";
import { ProductCatalogBrowser } from "@/components/products/product-catalog-browser";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Medical Equipment & Products", "Search and filter illustrative medical equipment, parts, accessories and supply examples.", "/products");

export default function ProductsPage() {
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]} description="Browse the sample product guide by name, category or item type. Examples help shape a request; they do not represent confirmed inventory or specifications." eyebrow="Product guide · illustrative listings" title={<>Products and equipment <em>examples.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Medical equipment", glyph: "medical" }} />}><span className="page-hero__stat">{products.length} illustrative product types</span></PageHero><section className="directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Browse the guide</p><h2>Find a useful <em>starting point.</em></h2></div><p>Use the filters to narrow examples. Confirm product identity, compatibility, availability and commercial terms with MMS.</p></div><ProductCatalogBrowser /></div></section><InquiryBand title="Looking for a specific item?" description="Prepare a request with the product name, equipment model and facility requirements you have." /></main>;
}
