import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CatalogCategory } from "@/features/catalog/catalog-data";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";

export function CategoryCard({ category, index = 0 }: { category: CatalogCategory; index?: number }) {
  return (
    <Reveal className="category-card-reveal" delay={Math.min(index % 4, 3) * 0.04}>
      <article className="directory-category-card" data-tilt-card>
        <Link aria-label={`Explore ${category.name}`} className="directory-category-card__visual" href={`/categories/${category.slug}`}><CategoryImagePlaceholder category={category} /></Link>
        <div className="directory-category-card__body"><span className="directory-category-card__index"><CountUp padLength={2} value={index + 1} /><span className="sr-only">{String(index + 1).padStart(2, "0")}</span></span><h2><Link href={`/categories/${category.slug}`}>{category.name}</Link></h2><p>{category.description}</p><Link className="text-action" href={`/categories/${category.slug}`}>Explore category <ArrowUpRight aria-hidden="true" size={16} /></Link></div>
      </article>
    </Reveal>
  );
}
