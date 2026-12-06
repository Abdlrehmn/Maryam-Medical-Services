import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, FileSearch, Wrench } from "lucide-react";
import { createPageMetadata } from "@/config/site";
import { getProductsForCategory } from "@/features/catalog/catalog-data";
import { ProductGrid } from "@/components/products/product-card";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Refurbished Medical Equipment", "Explore refurbished equipment inquiry guidance and clearly labeled illustrative listings.", "/refurbished-equipment");

const checks = [
  { icon: FileSearch, title: "Item identity", text: "Ask for the manufacturer, model and exact configuration being discussed." },
  { icon: CircleHelp, title: "Condition details", text: "Request item-specific condition information and supporting records, where available." },
  { icon: Wrench, title: "Service and terms", text: "Confirm any inspection, service, warranty or delivery terms directly; none are assumed here." },
];

export default function RefurbishedEquipmentPage() {
  const refurbishedProducts = getProductsForCategory("refurbished-equipment");
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Refurbished Equipment" }]} description="A dedicated starting point for refurbished equipment sourcing inquiries. Every itemâ€™s identity, condition, configuration and availability must be verified separately." eyebrow="Refurbished equipment" title={<>Explore refurbished options with <em>clear questions.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Refurbished equipment", glyph: "refurbished" }} />}><Link className="button-primary" href="/request-quote">Discuss a requirement <ArrowRight aria-hidden="true" size={16} /></Link></PageHero><section className="refurbished-guidance-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Procurement questions</p><h2>Check the details for the <em>specific item.</em></h2></div><p>Do not rely on a category label as proof of condition, inspection or warranty. Ask for records and confirm terms before proceeding.</p></div><div className="refurbished-check-grid">{checks.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" size={23} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section><section className="directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Illustrative listings</p><h2>Refurbished equipment <em>in the guide.</em></h2></div><p>The sample listing helps show the inquiry structure. It does not represent a confirmed unit or stock position.</p></div><ProductGrid label="Illustrative refurbished equipment examples" products={refurbishedProducts} /></div></section><section className="refurbished-note-section"><div className="page-shell"><p>Condition, service history, parts, documentation, delivery and applicable terms are item-specific questions. Confirm them with MMS before making a procurement decision.</p></div></section><InquiryBand title="Looking for a particular refurbished item?" description="Share the product type, preferred configuration and any equipment model details you have." /></main>;
}
