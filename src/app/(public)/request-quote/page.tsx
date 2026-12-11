import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/config/site";
import { getProduct } from "@/features/catalog/catalog-data";
import { InquiryForm } from "@/components/inquiries/inquiry-form";
import { Breadcrumbs } from "@/components/shared/page-structure";
import { ProductImagePlaceholder } from "@/components/placeholders/equipment-placeholders";
import { ConnectCTA } from "@/components/shared/connect-cta";

type RequestQuoteProps = { searchParams: Promise<{ product?: string | string[] }> };

export const metadata: Metadata = createPageMetadata("Request an Equipment Quote", "Send Maryam Medical Services a quotation request for equipment, quantity and facility requirements.", "/request-quote");

export default async function RequestQuotePage({ searchParams }: RequestQuoteProps) {
  const query = await searchParams;
  const productParam = Array.isArray(query.product) ? query.product[0] : query.product;
  const product = productParam ? getProduct(productParam) : undefined;
  const initialProduct = product?.name ?? (productParam ? productParam.slice(0, 120) : "");

  return <main id="main-content"><section className="quote-page-section section-space"><div className="page-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Request a quote" }]} /><div className="quote-page-section__intro" data-motion-page-hero><p className="eyebrow" data-page-eyebrow>Equipment quotation request</p><h1 data-page-heading>Tell us about the <em>equipment you need.</em></h1><p data-page-description>Share the product type, quantity and facility requirements. MMS will use your information to respond to the request. See the <Link href="/privacy">privacy details</Link>.</p></div><div className="quote-page-section__layout" data-scroll-reveal><div className="quote-context-panel" data-scroll-reveal-item><div className="quote-context-panel__visual"><ProductImagePlaceholder category={product ? "medical" : "parts"} product={{ name: initialProduct || "Equipment request", categorySlug: "medical-equipment" }} /></div><p className="eyebrow">Useful details</p><h2>A clearer request starts with <em>specifics.</em></h2><ul><li>Product or equipment name</li><li>Manufacturer, model or part reference, if known</li><li>Quantity and facility setting</li><li>Configuration or compatibility requirements</li><li>Questions about specification or service scope</li></ul><p>No price, availability or delivery timing is confirmed when an inquiry is submitted.</p></div><div className="quote-form-panel" data-scroll-reveal-item><InquiryForm initialProduct={initialProduct} variant="quote" /></div></div></div></section><div className="page-shell quote-connect-section"><ConnectCTA label="Connect with MMS" supportingText="Want to talk through your requirements first? Contact MMS or use WhatsApp when configured." /></div></main>;
}
