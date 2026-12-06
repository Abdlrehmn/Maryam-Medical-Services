import type { Metadata } from "next";
import { categories } from "@/features/catalog/catalog-data";
import { createPageMetadata } from "@/config/site";
import { CategoryCard } from "@/components/categories/category-card";
import { PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Medical Equipment Categories", "Browse 12 illustrative medical equipment and healthcare supply categories from MMS.", "/categories");

export default function CategoriesPage() {
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]} description="Explore the care settings and product areas included in the MMS sample guide. Category descriptions support discovery; they do not confirm inventory or clinical suitability." eyebrow="Browse by care setting" title={<>A directory for every <em>requirement.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Equipment categories", glyph: "parts" }} />} /><section className="directory-section section-space"><div className="page-shell"><div className="category-directory-intro"><span>12</span><p>Categories organized to make the first sourcing conversation easier.</p></div><div className="category-directory-grid">{categories.map((category, index) => <CategoryCard category={category} index={index} key={category.slug} />)}</div></div></section></main>;
}
