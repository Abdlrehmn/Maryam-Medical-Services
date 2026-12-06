import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ClipboardList, Compass, FileCheck2, Handshake, MessageSquareText, ShieldQuestion } from "lucide-react";
import { categories, faqs } from "@/features/catalog/catalog-data";
import { CategoryCard } from "@/components/categories/category-card";
import { FeaturedProducts } from "@/components/products/featured-products";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { SectionTitle } from "@/components/shared/page-structure";
import { Reveal } from "@/components/motion/reveal";
import { SupportingImage } from "@/components/media/supporting-image";
import { MagneticLink } from "@/components/shared/magnetic-link";
import { TextMaskReveal } from "@/components/motion/split-text";

const approach = [
  { icon: ClipboardList, title: "Start with the requirement", text: "Share the care setting, product type, quantity and any model details you already have." },
  { icon: Compass, title: "Clarify the details", text: "Identify the specifications, compatibility questions and documentation that need confirmation." },
  { icon: FileCheck2, title: "Confirm next steps", text: "Discuss the item-specific sourcing position and quotation details before making a decision." },
];

const reasons = [
  { title: "Clear product conversations", text: "Examples help organize an inquiry; exact product identity and specifications are confirmed separately." },
  { title: "Requirements before assumptions", text: "Facility context, configuration and compatibility are useful details to establish early." },
  { title: "A considered procurement path", text: "Keep questions, documentation and next steps clear as an equipment request takes shape." },
];

const solutions = ["Hospital departments", "Clinics and care centers", "Healthcare facility projects", "Parts and supply requirements"];

export function HomeHero() {
  return (
    <section className="home-hero" data-cinematic-hero>
      <div className="page-shell home-hero__layout">
        <div className="home-hero__copy">
          <p className="eyebrow" data-hero-eyebrow><span className="eyebrow-dot" /> Maryam Medical Services</p>
          <h1 aria-label="Medical equipment for thoughtful care.">
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line>Medical</span></TextMaskReveal>
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line>equipment for</span></TextMaskReveal>
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line><em>thoughtful care.</em></span></TextMaskReveal>
          </h1>
          <p data-hero-copy>Explore medical equipment, parts and healthcare supply examples, then share the requirements that matter to your facility.</p>
          <div className="home-hero__actions" data-hero-actions>
            <MagneticLink className="button-primary button-primary--hero" href="/products">Explore equipment <ArrowRight aria-hidden="true" size={17} /></MagneticLink>
            <Link className="button-text" href="/request-quote">Request a quote <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="home-hero__disclaimer" data-hero-note><Check aria-hidden="true" size={15} />Product examples are illustrative; current MMS inventory is unconfirmed.</div>
        </div>
        <div className="home-hero__visual" data-hero-visual>
          <SupportingImage className="home-hero__supporting-image" image="corridor" />
          <div aria-hidden="true" className="home-hero__image-index"><span>01 / 02</span><span>Care environments</span></div>
          <span aria-hidden="true" className="home-hero__orb home-hero__orb--one" />
          <span aria-hidden="true" className="home-hero__orb home-hero__orb--two" />
        </div>
        <a aria-label="Scroll to learn about MMS" className="home-hero__scroll" href="#home-introduction"><span>Scroll to explore</span><span className="home-hero__scroll-line" /></a>
      </div>
    </section>
  );
}

export function BusinessIntroduction() {
  return <section className="home-introduction section-space" id="home-introduction"><div className="page-shell home-introduction__layout"><Reveal variant="soft"><p className="eyebrow">A clearer starting point</p><h2>Medical supply, with the details <em>in view.</em></h2></Reveal><Reveal delay={0.08} variant="soft"><div className="home-introduction__copy"><p>Maryam Medical Services is developing a focused place for healthcare teams to explore equipment and supply categories and prepare procurement inquiries.</p><p>This preview uses example listings only. MMS can confirm available products, specifications, commercial terms and service scope once the underlying business information is supplied.</p><Link className="text-action" href="/about">Learn about MMS <ArrowRight aria-hidden="true" size={16} /></Link></div></Reveal></div></section>;
}

export function CategoryShowcase() {
  return <section className="home-category-section section-space"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="Browse by department" title={<>Explore equipment by <em>care setting.</em></>} description="Start with a department or product area, then confirm the exact model, configuration and sourcing details." /><Link className="text-action" href="/categories">All 12 categories <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="home-category-grid">{categories.slice(0, 6).map((category, index) => <CategoryCard category={category} index={index} key={category.slug} />)}</div></div></section>;
}

export function FeaturedSection() {
  return <section className="home-featured-section section-space"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="Illustrative product guide" title={<>A useful place to <em>begin.</em></>} description="Browse product types shared as examples. No specifications, prices or stock levels are asserted." /><span className="sample-content-pill">Sample catalog · unverified</span></div><FeaturedProducts /></div></section>;
}

export function EquipmentRange() {
  return <section className="equipment-range-section section-space"><div className="page-shell equipment-range-section__layout"><Reveal className="equipment-range-section__visual" variant="image"><SupportingImage className="equipment-range-section__image" image="clinicalRoom" /></Reveal><div><p className="eyebrow">New and refurbished equipment</p><h2>Explore the route that fits your <em>requirement.</em></h2><p>New equipment procurement and refurbished sourcing can be discussed by item. Exact models, condition, specifications, documentation and availability require confirmation.</p><div className="equipment-range-section__links"><Link className="text-action" href="/products">Explore equipment examples <ArrowRight aria-hidden="true" size={16} /></Link><Link className="text-action" href="/refurbished-equipment">Refurbished equipment guide <ArrowRight aria-hidden="true" size={16} /></Link></div></div></div></section>;
}

export function EquipmentSolutions() {
  return <section className="solutions-section section-space"><div className="page-shell solutions-section__layout"><div><p className="eyebrow">Medical equipment solutions</p><h2>One requirement at a time. <em>Details matter.</em></h2><p>Use a focused inquiry to explain the equipment, parts or consumables your team is exploring.</p><Link className="button-outline" href="/services">Explore service areas <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="solutions-list">{solutions.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p><ArrowUpRight aria-hidden="true" size={17} /></div>)}</div></div></section>;
}

export function WhyMMS() {
  return <section className="why-section section-space"><div className="page-shell"><SectionTitle eyebrow="The MMS approach" title={<>A more considered way to <em>specify a need.</em></>} description="Reliable procurement starts with accurate information. This site is designed to help visitors ask clearer questions and verify the details that matter." /><div className="why-grid">{reasons.map((reason, index) => <Reveal delay={index * 0.06} key={reason.title}><article className="why-card" data-tilt-card><span>0{index + 1}</span><h3>{reason.title}</h3><p>{reason.text}</p></article></Reveal>)}</div></div></section>;
}

export function ProcurementProcess() {
  return <section className="process-section section-space"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="A clear process" title={<>From inquiry to <em>confirmed details.</em></>} description="A simple framework for preparing a product or equipment conversation." /><Link className="text-action" href="/request-quote">Prepare a quote request <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="process-grid">{approach.map((step, index) => { const Icon = step.icon; return <Reveal delay={index * 0.07} key={step.title}><article className="process-card" data-tilt-card><span className="process-card__number">0{index + 1}</span><Icon aria-hidden="true" size={22} strokeWidth={1.5} /><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>; })}</div></div></section>;
}

export function QualityAndService() {
  return <section className="quality-section section-space"><div className="page-shell quality-section__layout"><Reveal><div className="quality-seal"><ShieldQuestion aria-hidden="true" size={28} /><span>VERIFY<br />EACH ITEM</span></div></Reveal><div><p className="eyebrow">Quality-conscious sourcing</p><h2>Confirm the item before you <em>commit.</em></h2><p>Product identity, configuration, condition, compatibility and supporting documents should be checked for the specific item. No certification, inspection, warranty or performance claim is made by this preview.</p><Link className="text-action text-action--light" href="/faq">Read procurement FAQs <ArrowRight aria-hidden="true" size={16} /></Link></div></div></section>;
}

export function BrandPreview() {
  return <section className="brand-preview-section section-space"><div className="page-shell brand-preview-section__layout"><div><p className="eyebrow">Manufacturers</p><h2>Brand details follow <em>verification.</em></h2><p>Manufacturer names, logos and partnership relationships have not yet been confirmed by MMS.</p><Link className="text-action" href="/brands">View brand directory <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="brand-preview-slots" aria-label="Illustrative manufacturer profile placeholders">{["A", "B", "C"].map((slot) => <div key={slot}><span>PROFILE SLOT</span><strong>{slot}</strong><small>Awaiting verified details</small></div>)}</div></div></section>;
}

export function AfterSalesPreview() {
  return <section className="after-sales-section"><div className="page-shell after-sales-section__inner"><div><p className="eyebrow">After-sales support</p><h2>Support is confirmed <em>per product.</em></h2><p>Installation coordination, maintenance and after-sales support may depend on the product and request. Ask MMS to confirm the available scope before procurement.</p></div><div aria-hidden="true" className="after-sales-section__mark"><Handshake size={44} strokeWidth={1.1} /></div><Link className="text-action" href="/services">See service information <ArrowRight aria-hidden="true" size={16} /></Link></div></section>;
}

export function FAQPreview() {
  const previewFaqs = faqs.filter((item) => ["Are the items shown confirmed MMS stock?", "What information should I include in an inquiry?", "How can I confirm the condition of refurbished equipment?"].includes(item.question));
  return <section className="home-faq-section section-space"><div className="page-shell home-faq-section__layout"><div><p className="eyebrow">Common questions</p><h2>Clarity before <em>the next step.</em></h2><p>Find answers about examples, requirements and what still needs to be confirmed.</p><Link className="text-action" href="/faq">Visit all FAQs <ArrowRight aria-hidden="true" size={16} /></Link></div><FAQAccordion groupId="home-faq" items={previewFaqs} /></div></section>;
}

export function HomeContactCTA() {
  return <section className="home-contact-cta"><div className="page-shell home-contact-cta__inner"><div><p className="eyebrow">Start a conversation</p><h2>What does your facility <em>need?</em></h2><p>Prepare the details for a product or equipment inquiry. The current forms are frontend previews and do not transmit requests.</p></div><MagneticLink className="button-primary button-primary--light" href="/contact">Connect with MMS <ArrowRight aria-hidden="true" size={16} /></MagneticLink><Link className="home-contact-cta__contact" href="/request-quote"><MessageSquareText aria-hidden="true" size={17} /> Request a quote</Link></div></section>;
}

