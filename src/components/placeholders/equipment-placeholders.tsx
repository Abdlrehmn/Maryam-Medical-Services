import Image from "next/image";
import {
  Activity, Baby, BedDouble, Cable, HeartPulse, House, Microscope, RefreshCw,
  ScanLine, Stethoscope, Syringe, Waves, type LucideIcon,
} from "lucide-react";
import type { EquipmentGlyph } from "@/features/catalog/catalog-data";
import { categoryImages, productImages } from "@/features/media/product-images";

function PhotoFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`equipment-photo ${className}`.trim()} style={{ position: "relative", width: "100%", aspectRatio: "4 / 3", overflow: "hidden", borderRadius: "var(--radius-card, 18px)", background: "var(--color-surface, #eef2ec)" }}>
      <Image alt={alt} fill sizes="(min-width: 1024px) 480px, 100vw" src={src} style={{ objectFit: "cover" }} />
    </div>
  );
}

const glyphs: Record<EquipmentGlyph, LucideIcon> = {
  refurbished: RefreshCw,
  medical: Stethoscope,
  theatre: Syringe,
  icu: HeartPulse,
  nicu: Baby,
  dialysis: Waves,
  gynaecology: Activity,
  radiology: ScanLine,
  ward: BedDouble,
  "home-care": House,
  parts: Cable,
  disposables: Microscope,
};

export function EquipmentPlaceholder({ glyph, label, className = "" }: { glyph: EquipmentGlyph; label: string; className?: string }) {
  const Icon = glyphs[glyph];

  return (
    <div aria-label={`${label} illustrative image placeholder`} className={`equipment-visual equipment-visual--${glyph} ${className}`.trim()} role="img">
      <span aria-hidden="true" className="equipment-visual__frame equipment-visual__frame--outer" />
      <span aria-hidden="true" className="equipment-visual__frame equipment-visual__frame--inner" />
      <div aria-hidden="true" className="equipment-visual__device">
        <Icon aria-hidden="true" className="equipment-visual__icon" strokeWidth={1.1} />
        <span className="equipment-visual__device-line" />
        <span className="equipment-visual__device-line equipment-visual__device-line--short" />
      </div>
      <span className="equipment-visual__caption">Illustrative visual · {label}</span>
    </div>
  );
}

export function ProductImagePlaceholder({ product, category }: { product: { name: string; categorySlug: string; slug?: string }; category: EquipmentGlyph }) {
  const photo = product.slug ? productImages[product.slug] : undefined;
  if (photo) return <PhotoFrame alt={photo.alt ?? product.name} className="product-photo" src={photo.src} />;
  return <EquipmentPlaceholder className="product-image-placeholder" glyph={category} label={product.name} />;
}

export function CategoryImagePlaceholder({ category }: { category: { name: string; glyph: EquipmentGlyph; slug?: string } }) {
  const photo = category.slug ? categoryImages[category.slug] : undefined;
  if (photo) return <PhotoFrame alt={photo.alt ?? category.name} className="category-photo" src={photo.src} />;
  return <EquipmentPlaceholder className="category-image-placeholder" glyph={category.glyph} label={category.name} />;
}

export function ProductGalleryPlaceholder({ product, category }: { product: { name: string; categorySlug: string; slug?: string }; category: EquipmentGlyph }) {
  if (product.slug && productImages[product.slug]) {
    return <div className="product-gallery-placeholder"><ProductImagePlaceholder category={category} product={product} /></div>;
  }

  return (
    <div className="product-gallery-placeholder">
      <ProductImagePlaceholder category={category} product={product} />
      <div aria-label="Additional illustrative views" className="product-gallery-placeholder__views">
        {["Illustrative front view", "Illustrative detail view"].map((label, index) => <div aria-label={`${product.name}: ${label}`} className={`product-gallery-placeholder__thumb product-gallery-placeholder__thumb--${index + 1}`} key={label} role="img"><span aria-hidden="true">{index === 0 ? "01" : "02"}</span></div>)}
      </div>
      <p className="product-gallery-placeholder__note">Actual product photographs will replace these illustrations after MMS supplies approved images.</p>
    </div>
  );
}

export function HeroEquipmentVisual() {
  return (
    <div aria-label="Abstract medical equipment illustration" className="hero-equipment-visual" role="img">
      <span aria-hidden="true" className="hero-equipment-visual__index">MMS / EQUIPMENT GUIDE</span>
      <div aria-hidden="true" className="hero-equipment-visual__machine">
        <div className="hero-equipment-visual__screen"><Activity strokeWidth={1.1} /><span /><span /></div>
        <div className="hero-equipment-visual__controls"><i /><i /><i /></div>
        <div className="hero-equipment-visual__stand" />
      </div>
      <div aria-hidden="true" className="hero-equipment-visual__side-mark"><HeartPulse size={20} strokeWidth={1.2} /></div>
      <span className="hero-equipment-visual__caption">Illustrative equipment visual · sample only</span>
    </div>
  );
}
