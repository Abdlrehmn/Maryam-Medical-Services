import type { Metadata } from "next";
import { createPageMetadata } from "@/config/site";
import { faqs } from "@/features/catalog/catalog-data";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";

export const metadata: Metadata = createPageMetadata("Medical Equipment FAQs", "Answers about sample listings, product sourcing inquiries, refurbished equipment and frontend-only quote forms.", "/faq");

const faqGroups = ["Products", "Equipment procurement", "Refurbished equipment", "Quotations", "Delivery", "Support", "General inquiries"];

export default function FAQPage() {
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]} description="Read how the sample catalog works, what information can help an inquiry and which details still need to be confirmed by MMS." eyebrow="Frequently asked questions" title={<>Useful answers before <em>you inquire.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Frequently asked questions", glyph: "medical" }} />} /><section className="faq-page-section section-space"><div className="page-shell faq-page-section__layout"><aside className="faq-page-section__aside"><p className="eyebrow">Question index</p><h2>Browse by <em>topic.</em></h2><ul>{faqGroups.map((group) => <li key={group}><a href={`#faq-${group.toLowerCase().replaceAll(" ", "-")}`}>{group}</a></li>)}</ul></aside><div className="faq-groups">{faqGroups.map((group) => {
    const items = faqs.filter((item) => item.group === group);
    return <section aria-labelledby={`faq-${group.toLowerCase().replaceAll(" ", "-")}`} className="faq-group" id={`faq-${group.toLowerCase().replaceAll(" ", "-")}`} key={group}><p className="eyebrow">{group}</p><h2 id={`faq-heading-${group.toLowerCase().replaceAll(" ", "-")}`}>{group}</h2><FAQAccordion groupId={`faq-${group.toLowerCase().replaceAll(" ", "-")}-item`} items={items} /></section>;
  })}</div></div></section><InquiryBand title="Still have a question?" description="Prepare an inquiry with the product name and any details you have." /></main>;
}
