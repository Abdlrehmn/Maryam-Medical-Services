import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cable, CircuitBoard, HeartPulse, Wind } from "lucide-react";
import { createPageMetadata } from "@/config/site";
import { getProductsForCategory } from "@/features/catalog/catalog-data";
import { ProductGrid } from "@/components/products/product-card";
import { InquiryBand, PageHero, SectionTitle } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Medical Parts & Accessories", "Browse illustrative probes, sensors, ECG leads and equipment accessories; verify compatibility before procurement.", "/parts-accessories");

const accessoryTypes = [
  { icon: Cable, title: "Probes and sensors", description: "Examples include ETCO2, temperature, SpO2 and oxygen sensor types. Confirm the equipment model and exact part reference." },
  { icon: HeartPulse, title: "ECG accessories", description: "ECG leads are shown as a sample type. Lead configuration and device compatibility are not specified." },
  { icon: Wind, title: "Ventilator accessories", description: "Ventilator flow sensors are an illustrative product type. Confirm manufacturer, model and compatibility." },
  { icon: CircuitBoard, title: "Patient monitoring accessories", description: "Explore sensor and monitoring accessory examples; no device-specific fit or performance is claimed." },
];

export default function PartsAccessoriesPage() {
  const parts = getProductsForCategory("parts-accessories");
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Parts & Accessories" }]} description="Use the examples below to begin an inquiry about probes, sensors, leads and related equipment accessories. Exact compatibility must be confirmed before purchase." eyebrow="Parts and accessories" title={<>The right reference helps <em>identify the part.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Parts and accessories", glyph: "parts" }} />}><Link className="button-primary" href="/request-quote">Ask about a part <ArrowRight aria-hidden="true" size={16} /></Link></PageHero><section className="accessory-types-section section-space"><div className="page-shell"><SectionTitle eyebrow="Accessory guide" title={<>Browse by accessory <em>type.</em></>} description="These groups organize sample product types, not verified compatibility or inventory." /><div className="accessory-type-grid">{accessoryTypes.map(({ icon: Icon, title, description }, index) => <article key={title}><span>0{index + 1}</span><Icon aria-hidden="true" size={25} strokeWidth={1.4} /><h2>{title}</h2><p>{description}</p></article>)}</div></div></section><section className="directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Sample parts catalog</p><h2>Parts and accessories <em>examples.</em></h2></div><p>For a compatibility check, provide the equipment manufacturer, model and part number where possible.</p></div><ProductGrid label="Sample parts and accessories" products={parts} /></div></section><section className="related-equipment-link"><div className="page-shell"><p>Looking for complete equipment examples instead?</p><Link className="text-action" href="/products">Browse the product guide <ArrowRight aria-hidden="true" size={16} /></Link></div></section><InquiryBand title="Need help identifying an accessory?" description="Include system details and any label, model or part reference you have." /></main>;
}
