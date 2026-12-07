import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleHelp, FileQuestion, MessageCircle, ShieldQuestion } from "lucide-react";
import { getCategory, getProduct, getProductsForCategory, products } from "@/features/catalog/catalog-data";
import { createPageMetadata, whatsappUrl } from "@/config/site";
import { ProductGalleryPlaceholder } from "@/components/placeholders/equipment-placeholders";
import { InquiryForm } from "@/components/inquiries/inquiry-form";
import { ProductGrid } from "@/components/products/product-card";
import { Breadcrumbs, InquiryBand } from "@/components/shared/page-structure";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return createPageMetadata("Product Not Found", "The requested sample product was not found.", `/products/${slug}`);
  return createPageMetadata(`${product.name} | Sample Product Guide`, `${product.description} Product details require confirmation from MMS.`, `/products/${slug}`);
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.categorySlug);
  if (!category) notFound();
  const relatedProducts = getProductsForCategory(category.slug).filter((item) => item.slug !== product.slug).slice(0, 3);
  const relatedAccessories = getProductsForCategory("parts-accessories").slice(0, 3);

  return <main id="main-content"><section className="product-detail-hero" data-motion-product><div className="page-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: category.name, href: `/categories/${category.slug}` }, { label: product.name }]} /><div className="product-detail-hero__layout"><div data-scroll-image><ProductGalleryPlaceholder category={category.glyph} product={product} /></div><div className="product-detail-copy"><p className="eyebrow" data-product-eyebrow>Example listing · details unverified</p><Link className="product-detail-copy__category" data-product-category href={`/categories/${category.slug}`}>{category.name} <ArrowRight aria-hidden="true" size={14} /></Link><h1><SplitText mode={product.name.length <= 10 ? "characters" : "words"} text={product.name} /></h1><p className="product-detail-copy__description" data-product-description>{product.description}</p><div className="product-detail-copy__notice" data-product-notice><ShieldQuestion aria-hidden="true" size={17} /><p>This is an illustrative catalog entry. MMS has not confirmed stock, manufacturer, model or technical details for this item.</p></div><div className="product-detail-copy__actions" data-product-actions><Link className="button-primary button-primary--hero" href={`/request-quote?product=${encodeURIComponent(product.slug)}`}>Request information <ArrowRight aria-hidden="true" size={16} /></Link><a className="button-text" href="#product-inquiry">Ask about specifications <ArrowRight aria-hidden="true" size={15} /></a></div><ul className="product-detail-copy__facts" data-product-facts><li><CircleHelp aria-hidden="true" size={15} />Availability: not confirmed</li><li><CircleHelp aria-hidden="true" size={15} />Price: not provided</li><li><CircleHelp aria-hidden="true" size={15} />Specifications: not supplied</li></ul></div></div></div></section>
    <section className="product-information-section section-space"><div className="page-shell product-information-grid"><Reveal><article className="product-information-card"><p className="eyebrow">Specifications · not supplied</p><h2>Confirm the details <em>for this item.</em></h2><p>Manufacturer, model, configuration, dimensions, compatibility and documentation have not been supplied by MMS for this example. Treat every field below as unavailable until item-specific information is verified.</p><dl><div><dt>Manufacturer / model</dt><dd>Not supplied</dd></div><div><dt>Technical specifications</dt><dd>Not supplied</dd></div><div><dt>Availability</dt><dd>Unconfirmed</dd></div><div><dt>Price</dt><dd>Not provided</dd></div></dl></article></Reveal><Reveal delay={0.08}><article className="product-information-card product-information-card--soft"><p className="eyebrow">Applications · not assessed</p><h2>Share your intended <em>care setting.</em></h2><p>This example does not establish clinical suitability or intended use. Tell MMS about the care setting and equipment this item may need to work with; confirm suitability with the relevant manufacturer and a qualified professional.</p><div className="product-information-card__prompt"><FileQuestion aria-hidden="true" size={18} /><span>Have a part number, model reference or requirement document? Include it in your inquiry.</span></div></article></Reveal></div></section>
    <section className="product-key-features-section"><div className="page-shell"><p className="eyebrow">Features · not supplied</p><h2>Product-specific features are <em>not provided.</em></h2><p>Ask for manufacturer documentation and verified item-specific information. No performance or clinical capability is inferred from this sample listing.</p></div></section>
    <section className="product-feature-section"><div className="page-shell product-feature-section__inner"><p className="eyebrow">Before procurement</p><h2>Information to confirm for every <em>request.</em></h2><div className="product-feature-grid">{["Exact item and configuration", "Manufacturer documentation", "Compatibility with existing systems", "Condition and commercial terms"].map((item) => <p key={item}><Check aria-hidden="true" size={15} />{item}</p>)}</div><p className="product-feature-section__note">These are inquiry considerations, not product features or claims.</p></div></section>
    {relatedProducts.length > 0 && <section className="directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">In this category</p><h2>Related product <em>examples.</em></h2></div><Link className="text-action" href={`/categories/${category.slug}`}>Explore {category.shortName} <ArrowRight aria-hidden="true" size={16} /></Link></div><ProductGrid label="Related sample products" products={relatedProducts} /></div></section>}
    {product.type === "equipment" && relatedAccessories.length > 0 && <section className="related-accessories-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Accessories · compatibility unconfirmed</p><h2>Accessory <em>examples.</em></h2></div><Link className="text-action" href="/parts-accessories">Browse parts &amp; accessories <ArrowRight aria-hidden="true" size={16} /></Link></div><p className="catalog-disclaimer">These examples are not confirmed as compatible with this product. Verify the make, model and part reference before procurement.</p><ProductGrid label="Illustrative accessory examples; compatibility unconfirmed" products={relatedAccessories} /></div></section>}
    <section className="product-inquiry-section section-space" id="product-inquiry"><div className="page-shell product-inquiry-section__layout"><div><p className="eyebrow">Ask about this sample</p><h2>Share the details you <em>have.</em></h2><p>Include the product name and any references you have. This preview validates fields locally but does not transmit or store a request.</p></div><InquiryForm initialProduct={product.name} variant="quote" /></div></section>
    {whatsappUrl && <p className="product-whatsapp-cta"><a href={whatsappUrl.toString()} rel="noreferrer" target="_blank"><MessageCircle aria-hidden="true" size={17} /> Ask about this product on WhatsApp</a></p>}
    <InquiryBand href="/products" title="Need to compare another category?" description="Browse the catalog guide to explore related example product types." label="View all products" /></main>;
}
