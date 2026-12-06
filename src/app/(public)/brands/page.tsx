import type { Metadata } from "next";
import { createPageMetadata } from "@/config/site";
import { BrandDirectory } from "@/components/brands/brand-directory";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Medical Equipment Manufacturers", "A directory framework for manufacturer details that MMS has not yet verified.", "/brands");

export default function BrandsPage() {
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]} description="Manufacturer profiles will be added when MMS confirms the names, logos, product relationships and any partnership language that may be used." eyebrow="Manufacturer directory" title={<>Brand information, <em>verified first.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Manufacturer profile directory", glyph: "medical" }} />} /><section className="brand-directory-section section-space"><div className="page-shell"><div className="catalog-section-heading"><div><p className="eyebrow">Profile placeholders</p><h2>A directory structure ready for <em>verified records.</em></h2></div><p>The cards below are illustrative layout slots only. They do not represent manufacturers or partnerships.</p></div><BrandDirectory /></div></section><InquiryBand title="Need information about a particular make or model?" description="Include the manufacturer and product reference in your inquiry so the details can be checked." /></main>;
}
