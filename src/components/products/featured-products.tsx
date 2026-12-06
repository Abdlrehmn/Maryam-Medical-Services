import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/features/catalog/catalog-data";
import { ProductGrid } from "@/components/products/product-card";

export function FeaturedProducts() {
  return <><ProductGrid label="Featured illustrative product examples" products={featuredProducts.slice(0, 4)} /><div className="section-action"><Link className="button-outline" href="/products">Browse all sample products <ArrowRight aria-hidden="true" size={16} /></Link></div></>;
}
