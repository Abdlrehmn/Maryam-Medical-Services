import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CheckCircle2, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { BrandLogo, BrandMark } from "@/components/brand/brand-logo";
import { ThemePreview } from "@/components/features/theme-preview";
import { Breadcrumbs, Card, Container, Divider, EmptyState, ErrorState, LoadingIndicator, SectionHeading } from "@/components/ui/surfaces";
import { ActionShowcase } from "@/components/ui/action-showcase";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/form-controls";
import { defaultTheme } from "@/features/theme/default-theme";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionShowcase } from "@/components/ui/motion-showcase";

export const metadata: Metadata = { title: "Design System Preview", description: "Internal MMS brand, theme and interface foundation reference.", robots: { index: false, follow: false } };

const swatches = [
  ["Primary", defaultTheme.colors.primary],
  ["Secondary", defaultTheme.colors.secondary],
  ["Accent", defaultTheme.colors.accent],
  ["Canvas", defaultTheme.colors.background],
  ["Ink", defaultTheme.colors.text],
];

export default function DesignSystemPage() {
  return (
    <>
    <SiteHeader />
    <main>
      <section className="intro" id="identity">
        <Container className="intro__grid">
          <div className="intro__copy">
            <Breadcrumbs items={[{ label: "MMS" }, { label: "Design system" }]} />
            <p className="eyebrow"><span className="eyebrow__line" /> Identity &amp; interface foundations</p>
            <h1>Care, with <em>clarity.</em></h1>
            <p className="intro__description">A considered identity for the people behind better care. Rooted in trust, shaped with restraint, and designed to make essential equipment easier to discover.</p>
            <div className="intro__actions"><a className="button button--primary button--lg" href="#identity-notes">Explore the identity <ArrowUpRight aria-hidden="true" size={17} /></a><span className="intro__caption"><span className="intro__caption-dot" /> Design direction B · Deep green + sage</span></div>
          </div>
          <div className="intro__art" aria-hidden="true">
            <div className="intro__art-frame intro__art-frame--outer" />
            <div className="intro__art-frame intro__art-frame--inner" />
            <div className="intro__art-cross intro__art-cross--one" />
            <div className="intro__art-cross intro__art-cross--two" />
            <div className="intro__art-center"><BrandMark className="brand-logo__mark--art" /><span>MMS · MARYAM<br />MEDICAL SERVICES</span></div>
            <span className="intro__art-caption">EST. ON TRUST <span>·</span> BUILT FOR CARE</span>
            <span className="intro__art-index">M — 01</span>
          </div>
          <a className="intro__scroll" href="#identity-notes"><ArrowDown aria-hidden="true" size={14} /> A little about the identity</a>
        </Container>
      </section>

      <section className="identity section-pad" id="identity-notes">
        <Container className="identity__layout">
          <div><p className="eyebrow">01 / Brand foundation</p><h2>Quiet confidence.<br /><em>Human purpose.</em></h2></div>
          <div className="identity__body"><p className="identity__lead">MMS brings precision and warmth into the same conversation.</p><p>The mark pairs an editorial wordmark with an abstract M: three assured strokes and two leaves, suggesting care and growth without leaning on a familiar medical cross. The identity is provisional and original, ready to evolve when official company artwork is supplied.</p><div className="identity__principles"><span><ShieldCheck aria-hidden="true" size={17} /> Dependable by design</span><span><Leaf aria-hidden="true" size={17} /> Considered, never clinical</span></div></div>
          <div className="identity__logo-card"><span className="identity__logo-label">Primary wordmark</span><BrandLogo /><Divider /><span className="identity__logo-label">Standalone mark</span><BrandLogo compact /></div>
        </Container>
      </section>

      <ThemePreview />

      <section className="palette-section section-pad" aria-labelledby="palette-heading">
        <Container>
          <div className="palette-section__heading"><SectionHeading id="palette-heading" eyebrow="02 / Color language" title="Grounded in nature. Made for clarity." description="A low-chroma green foundation feels dependable and human. Sage adds a calm secondary note; generous warm-white space keeps the interface open." /><p className="palette-section__side-note">Initial brand colors<br />can be changed at runtime</p></div>
          <div aria-label="MMS default color palette" className="swatch-grid" role="list">{swatches.map(([name, value], index) => <div className={`swatch swatch--${index + 1}`} key={name} role="listitem"><div className="swatch__color" style={{ backgroundColor: value }}><span>{value}</span></div><div className="swatch__details"><span>{name}</span><span>{value}</span></div></div>)}</div>
          <div className="palette-section__note"><Sparkles aria-hidden="true" size={16} /><span>Semantic color roles keep every surface consistent as the palette changes.</span></div>
        </Container>
      </section>

      <section className="type-section section-pad" aria-labelledby="type-heading">
        <Container className="type-section__layout">
          <div><SectionHeading id="type-heading" eyebrow="03 / Typography" title="Editorial voice. Everyday ease." description="A familiar serif lends the display voice a little character. A clean system sans keeps navigation, controls and long-form reading crisp and fast." /><div className="type-section__font-pair"><span className="type-section__font-display">Georgia</span><span className="type-section__font-ui">System UI stack</span></div><p className="type-section__licensing">Locally available system font stacks keep pages quick, reliable and free from third-party font requests.</p></div>
          <div className="type-specimens"><div className="type-specimen"><span>DISPLAY / 64–80</span><p className="type-specimen__display">Better care<br /><em>starts here.</em></p></div><Divider /><div className="type-specimen"><span>BODY / 16–18</span><p className="type-specimen__body">Thoughtful equipment. Dependable service. A team that understands what matters.</p></div><div className="type-specimen__meta"><span>CAPTION / 12</span><span>BUTTON / 14 · 600</span><span>LINE HEIGHT / 1.55</span></div></div>
        </Container>
      </section>

      <section className="components-section section-pad" id="components">
        <Container>
          <div className="components-section__heading"><SectionHeading id="components-heading" eyebrow="04 / Component language" title="Small details. Shared standards." description="A lean set of accessible, reusable primitives gives future public and admin screens a consistent starting point." /><span className="components-section__tag">FOUNDATION PREVIEW</span></div>
          <div className="component-grid">
            <Card className="component-panel component-panel--buttons"><div className="component-panel__heading"><span>01</span><h3>Actions</h3></div><ActionShowcase /></Card>
            <Card className="component-panel component-panel--form"><div className="component-panel__heading"><span>02</span><h3>Form controls</h3></div><div className="form-demo"><Field id="sample-name" label="Your name" hint="As it appears on your inquiry"><Input autoComplete="name" id="sample-name" placeholder="e.g. Amina Khan" /></Field><div className="form-demo__row"><Field id="sample-type" label="Inquiry type"><Select defaultValue="quotation" id="sample-type"><option value="quotation">Request a quotation</option><option value="product">Product information</option></Select></Field><Field id="sample-email" label="Email address"><Input autoComplete="email" id="sample-email" placeholder="name@company.com" type="email" /></Field></div><Field id="sample-message" label="A little more detail"><Textarea id="sample-message" placeholder="Tell us what you’re looking for…" rows={3} /></Field><Checkbox defaultChecked description="You can update this preference at any time." id="sample-updates" label="Send me occasional updates" /></div></Card>
            <Card className="component-panel"><div className="component-panel__heading"><span>03</span><h3>Status &amp; feedback</h3></div><div className="component-statuses"><div><span className="component-statuses__label">Availability</span><div className="component-row"><span className="badge badge--success"><span className="badge__dot" />Available</span><span className="badge badge--warning"><span className="badge__dot" />Limited stock</span><span className="badge badge--error"><span className="badge__dot" />Unavailable</span></div></div><div><span className="component-statuses__label">Loading</span><LoadingIndicator label="Loading items" /></div><div className="component-statuses__states"><EmptyState title="Nothing here yet" description="New items will appear here when available." /><ErrorState title="Could not load items" description="Please try again in a moment." /></div></div></Card>
            <Card className="component-panel component-panel--principles"><div className="component-panel__heading"><span>04</span><h3>Interaction principles</h3></div><ul className="principle-list"><li><CheckCircle2 aria-hidden="true" size={18} /><span><strong>Visible focus</strong>Every control has a clear keyboard focus ring.</span></li><li><CheckCircle2 aria-hidden="true" size={18} /><span><strong>Motion with restraint</strong>Short transitions respect reduced-motion preferences.</span></li><li><CheckCircle2 aria-hidden="true" size={18} /><span><strong>Meaning beyond color</strong>Statuses pair color with labels and iconography.</span></li></ul></Card>
          </div>
        </Container>
      </section>

      <section className="layout-section section-pad">
        <Container className="layout-section__grid"><div><SectionHeading eyebrow="05 / Layout" title="Space to focus." description="A generous centered container and a measured spacing scale give product stories room to breathe without wasting space on smaller screens." /><div className="layout-section__metrics"><div><span>MAX WIDTH</span><strong>1280 px</strong></div><div><span>SECTION RHYTHM</span><strong>clamp(72, 10vw, 136)</strong></div><div><span>GRID GAP</span><strong>24 px</strong></div></div></div><div className="layout-diagram" aria-label="Responsive grid adjusts from one to twelve columns" role="img"><div className="layout-diagram__bar" /><div className="layout-diagram__grid">{Array.from({ length: 12 }, (_, index) => <span key={index} />)}</div><div className="layout-diagram__labels"><span>SMALL SCREEN</span><span>WIDE SCREEN</span></div></div></Container>
      </section>

      <section className="motion-showcase-section section-pad"><Container><MotionShowcase /></Container></section>

      <footer className="site-footer"><Container className="site-footer__inner"><BrandLogo inverse /><p>Maryam Medical Services<br /><span>Provisional identity · Phase 02</span></p><span className="site-footer__right">FOUNDATION FOR BETTER CARE <span>—</span> MMS</span></Container></footer>
    </main>
    </>
  );
}
