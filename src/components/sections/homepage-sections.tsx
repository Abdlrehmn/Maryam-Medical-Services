import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ClipboardList, Compass, FileCheck2, MessageSquareText } from "lucide-react";
import { categories, faqs } from "@/features/catalog/catalog-data";
import { CategoryCard } from "@/components/categories/category-card";
import { FeaturedProducts } from "@/components/products/featured-products";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { SectionTitle } from "@/components/shared/page-structure";
import { Reveal } from "@/components/motion/reveal";
import { SupportingImage } from "@/components/media/supporting-image";
import { Magnetic } from "@/components/shared/magnetic-link";
import { TextMaskReveal } from "@/components/motion/split-text";
import { Parallax } from "@/components/motion/parallax";
import { HeroSceneHost } from "@/components/3d/hero-scene-host";

const approach = [
  { icon: ClipboardList, title: "Start with the requirement", text: "Share the care setting, product type, quantity and any model details you already have." },
  { icon: Compass, title: "Clarify the details", text: "Identify the specifications, compatibility questions and documentation that need confirmation." },
  { icon: FileCheck2, title: "Confirm next steps", text: "Discuss the item-specific sourcing position and quotation details before making a decision." },
];

const solutions = [
  { title: "Hospital departments", text: "ICU, NICU, operation theatre, dialysis, wards and more.", href: "/categories" },
  { title: "Clinics and care centers", text: "Everyday equipment and disposables for smaller facilities.", href: "/products" },
  { title: "Healthcare facility projects", text: "Plan equipment, installation coordination and support.", href: "/services" },
  { title: "Parts and supply requirements", text: "Probes, sensors, leads and accessories by model.", href: "/parts-accessories" },
];

export function HomeHero() {
  return (
    <section className="home-hero" data-cinematic-hero data-story-hero>
      <div className="page-shell home-hero__layout">
        <div className="home-hero__copy">
          <p className="eyebrow" data-hero-eyebrow><span className="eyebrow-dot" /> Maryam Medical Services</p>
          <h1 aria-label="Medical equipment for thoughtful care.">
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line>Medical</span></TextMaskReveal>
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line>equipment for</span></TextMaskReveal>
            <TextMaskReveal className="home-hero__headline-line"><span data-hero-line><em data-hero-care>thoughtful care.</em></span></TextMaskReveal>
          </h1>
          <p data-hero-copy>Explore medical equipment, parts and healthcare supply examples, then share the requirements that matter to your facility.</p>
          <div className="home-hero__actions" data-hero-actions>
            <Magnetic className="button-primary button-primary--hero" href="/products">Explore equipment <ArrowRight aria-hidden="true" size={17} /></Magnetic>
            <Link className="button-text" href="/request-quote">Request a quote <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="home-hero__disclaimer" data-hero-note><Check aria-hidden="true" size={15} />Product examples are illustrative; current MMS inventory is unconfirmed.</div>
        </div>
        <div className="home-hero__visual" data-hero-visual data-scene-story><HeroSceneHost /></div>
        <a aria-label="Scroll to learn about MMS" className="home-hero__scroll" href="#home-introduction"><span>Scroll to explore</span><span className="home-hero__scroll-line" /></a>
      </div>
    </section>
  );
}

export function BusinessIntroduction() {
  return <section className="home-introduction section-space" id="home-introduction"><div className="page-shell home-introduction__layout"><Reveal variant="soft"><p className="eyebrow">A clearer starting point</p><h2>Medical supply, with the details <em>in view.</em></h2></Reveal><Reveal delay={0.08} variant="soft"><div className="home-introduction__copy"><p>Maryam Medical Services is developing a focused place for healthcare teams to explore equipment and supply categories and prepare procurement inquiries.</p><p>This preview uses example listings only. MMS can confirm available products, specifications, commercial terms and service scope once the underlying business information is supplied.</p><Link className="text-action" href="/about">Learn about MMS <ArrowRight aria-hidden="true" size={16} /></Link></div></Reveal></div></section>;
}

export function CategoryShowcase() {
  return <section className="home-category-section section-space" data-story-section="categories"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="Browse by department" title={<>Explore equipment by <em>care setting.</em></>} description="Start with a department or product area, then confirm the exact model, configuration and sourcing details." /><Link className="text-action" href="/categories">All 12 categories <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="home-category-grid">{categories.slice(0, 6).map((category, index) => <CategoryCard category={category} index={index} key={category.slug} />)}</div></div></section>;
}

export function FeaturedSection() {
  return <section className="home-featured-section section-space" data-story-section="products"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="Illustrative product guide" title={<>A useful place to <em>begin.</em></>} description="Browse product types shared as examples. No specifications, prices or stock levels are asserted." /><span className="sample-content-pill">Sample catalog · unverified</span></div><FeaturedProducts /></div></section>;
}

export function EquipmentRange() {
  return <section className="equipment-range-section section-space" data-story-section="equipment-range"><div className="page-shell equipment-range-section__layout"><Reveal className="equipment-range-section__visual" variant="image"><Parallax className="equipment-range-section__parallax" strength={12}><SupportingImage className="equipment-range-section__image" image="clinicalRoom" /></Parallax></Reveal><div><p className="eyebrow">New and refurbished equipment</p><h2>Explore the route that fits your <em>requirement.</em></h2><p>New equipment procurement and refurbished sourcing can be discussed by item. Exact models, condition, specifications, documentation and availability require confirmation.</p><div className="equipment-range-section__links"><Link className="text-action" href="/products">Explore equipment examples <ArrowRight aria-hidden="true" size={16} /></Link><Link className="text-action" href="/refurbished-equipment">Refurbished equipment guide <ArrowRight aria-hidden="true" size={16} /></Link></div></div></div></section>;
}

export function EquipmentSolutions() {
  return <section className="solutions-section section-space" data-story-section="services"><div className="page-shell solutions-section__layout"><div><p className="eyebrow">Medical equipment solutions</p><h2>One requirement at a time. <em>Details matter.</em></h2><p>Use a focused inquiry to explain the equipment, parts or consumables your team is exploring.</p><Link className="button-outline" href="/services">Explore service areas <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="solutions-list" data-technical-pathway><span aria-hidden="true" className="solutions-list__pathway" />{solutions.map((item, index) => <div key={item.title}><span>0{index + 1}</span><p><Link href={item.href} style={{ color: "inherit", textDecoration: "none" }}>{item.title}</Link><small style={{ display: "block", marginTop: 4, opacity: 0.75, fontSize: "0.82em", lineHeight: 1.45 }}>{item.text}</small></p><ArrowUpRight aria-hidden="true" size={17} /></div>)}</div></div></section>;
}

export function ProcurementProcess() {
  return <section className="process-section section-space" data-story-section="process"><div className="page-shell"><div className="section-heading-line"><SectionTitle eyebrow="A clear process" title={<>From inquiry to <em>confirmed details.</em></>} description="A simple framework for preparing a product or equipment conversation." /><Link className="text-action" href="/request-quote">Prepare a quote request <ArrowRight aria-hidden="true" size={16} /></Link></div><div className="process-grid"><svg aria-hidden="true" className="process-grid__connector" focusable="false" preserveAspectRatio="none" viewBox="0 0 100 1"><path data-process-connector d="M 16.66 0.5 H 83.34" pathLength="1" /></svg>{approach.map((step, index) => { const Icon = step.icon; return <Reveal delay={index * 0.07} key={step.title}><article className="process-card" data-tilt-card><span className="process-card__number">0{index + 1}</span><Icon aria-hidden="true" size={22} strokeWidth={1.5} /><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>; })}</div></div></section>;
}

export function FAQPreview() {
  const previewFaqs = faqs.filter((item) => ["Are the items shown confirmed MMS stock?", "What information should I include in an inquiry?", "How can I confirm the condition of refurbished equipment?"].includes(item.question));
  return <section className="home-faq-section section-space" data-story-section="faq"><div className="page-shell home-faq-section__layout"><div><p className="eyebrow">Common questions</p><h2>Clarity before <em>the next step.</em></h2><p>Find answers about examples, requirements and what still needs to be confirmed.</p><Link className="text-action" href="/faq">Visit all FAQs <ArrowRight aria-hidden="true" size={16} /></Link></div><FAQAccordion groupId="home-faq" items={previewFaqs} /></div></section>;
}

export function HomeContactCTA() {
  return <section className="home-contact-cta" data-story-section="cta"><div className="page-shell home-contact-cta__inner"><div><p className="eyebrow">Start a conversation</p><h2>What does your facility <em>need?</em></h2><p>Share the details for a product or equipment inquiry. MMS will use them to respond to your request.</p></div><Magnetic className="button-primary button-primary--light" href="/contact">Connect with MMS <ArrowRight aria-hidden="true" size={17} /></Magnetic><Link className="home-contact-cta__contact" href="/request-quote"><MessageSquareText aria-hidden="true" size={17} /> Request a quote</Link></div></section>;
}

