import type { Metadata } from "next";
import { createPageMetadata } from "@/config/site";
import {
  AfterSalesPreview,
  BrandPreview,
  BusinessIntroduction,
  CategoryShowcase,
  EquipmentRange,
  EquipmentSolutions,
  FAQPreview,
  FeaturedSection,
  HomeContactCTA,
  HomeHero,
  ProcurementProcess,
  QualityAndService,
  WhyMMS,
} from "@/components/sections/homepage-sections";

export const metadata: Metadata = createPageMetadata(
  "Medical Equipment Supplier",
  "Explore medical equipment, healthcare supplies and procurement examples from Maryam Medical Services.",
  "/",
);

export default function HomePage() {
  return (
    <main id="main-content">
      <HomeHero />
      <BusinessIntroduction />
      <CategoryShowcase />
      <FeaturedSection />
      <EquipmentRange />
      <EquipmentSolutions />
      <WhyMMS />
      <ProcurementProcess />
      <QualityAndService />
      <BrandPreview />
      <AfterSalesPreview />
      <FAQPreview />
      <HomeContactCTA />
    </main>
  );
}
