import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { JsonLd } from "@/components/shared/json-ld";
import { siteUrl } from "@/config/site";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="page-breadcrumbs" data-page-breadcrumbs>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, ...(item.href ? { item: new URL(item.href, siteUrl).toString() } : {}) })) }} />
      <ol>{items.map((item, index) => <li key={`${item.label}-${index}`}>
        {item.href && index < items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}
      </li>)}</ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, description, breadcrumbs, visual, children }: { eyebrow: string; title: ReactNode; description: string; breadcrumbs?: BreadcrumbItem[]; visual?: ReactNode; children?: ReactNode }) {
  return (
    <section className={`page-hero${visual ? " page-hero--with-visual" : ""}`}>
      <div className="page-shell">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="page-hero__layout">
          <div className="page-hero__copy" data-motion-page-hero><p className="eyebrow" data-page-eyebrow>{eyebrow}</p><h1 data-page-heading>{title}</h1><p className="page-hero__description" data-page-description>{description}</p>{children && <div className="page-hero__actions" data-page-actions>{children}</div>}</div>
          {visual && <div className="page-hero__visual" data-scroll-image>{visual}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, description, className = "" }: { eyebrow?: string; title: ReactNode; description?: string; className?: string }) {
  return <div className={`section-title ${className}`.trim()} data-scroll-reveal>{eyebrow && <p className="eyebrow" data-scroll-reveal-item>{eyebrow}</p>}<h2 data-scroll-reveal-item>{title}</h2>{description && <p data-scroll-reveal-item>{description}</p>}<span aria-hidden="true" className="section-title__accent" data-scroll-line /></div>;
}

export function TextAction({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <Link className={`text-action${light ? " text-action--light" : ""}`} href={href}>{children}<ArrowRight aria-hidden="true" size={16} /></Link>;
}

export function InquiryBand({ title = "Planning an equipment requirement?", description = "Share the product type and details you have. MMS can confirm which information and sourcing options are available.", label = "Prepare an inquiry", href = "/request-quote" }: { title?: string; description?: string; label?: string; href?: string }) {
  return <section className="inquiry-band"><div className="page-shell inquiry-band__inner"><div><p className="eyebrow">A clear next step</p><h2>{title}</h2><p>{description}</p></div><div className="inquiry-band__actions"><Link className="button-primary" href={href}>{label}<ArrowRight aria-hidden="true" size={17} /></Link><WhatsAppLink className="inquiry-band__whatsapp" message="Hello MMS, I have a question about medical equipment or services." /></div></div></section>;
}
