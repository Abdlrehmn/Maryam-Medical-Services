import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, type SampleProduct } from "@/features/catalog/catalog-data";
import { ProductImagePlaceholder } from "@/components/placeholders/equipment-placeholders";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/shared/magnetic-link";

export function ProductCard({ product, index = 0 }: { product: SampleProduct; index?: number }) {
  const category = categories.find((item) => item.slug === product.categorySlug);
  if (!category) return null;

  return (
    <Reveal className="product-card-reveal" delay={Math.min(index % 4, 3) * 0.045} layout>
      <article className="catalog-product-card" data-tilt-card>
        <Link aria-label={`View details for ${product.name}`} className="catalog-product-card__visual" href={`/products/${product.slug}`}><ProductImagePlaceholder category={category.glyph} product={product} /></Link>
        <div className="catalog-product-card__body">
          <p className="catalog-product-card__category">{category.name}</p>
          <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
          <p className="catalog-product-card__description">{product.description}</p>
          <div className="catalog-product-card__actions"><Link className="catalog-product-card__details" href={`/products/${product.slug}`}>View details <ArrowUpRight aria-hidden="true" size={15} /></Link><Magnetic className="catalog-product-card__quote" href={`/request-quote?product=${encodeURIComponent(product.slug)}`}>Request a quote</Magnetic></div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProductGrid({ products, label = "Sample product examples" }: { products: SampleProduct[]; label?: string }) {
  return <div aria-label={label} className="catalog-product-grid">{products.map((product, index) => <ProductCard index={index} key={product.slug} product={product} />)}</div>;
}
