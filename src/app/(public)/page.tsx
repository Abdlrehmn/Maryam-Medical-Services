import type { Metadata } from "next";
import { createPageMetadata } from "@/config/site";
import {
  BusinessIntroduction,
  CategoryShowcase,
  EquipmentRange,
  EquipmentSolutions,
  FAQPreview,
  FeaturedSection,
  HomeContactCTA,
  HomeHero,
  ProcurementProcess,
} from "@/components/sections/homepage-sections";
import { MarqueeStrip } from "@/components/sections/marquee-strip";

export const metadata: Metadata = createPageMetadata(
  "Medical Equipment Supplier",
  "Explore medical equipment, healthcare supplies and procurement examples from Maryam Medical Services.",
  "/",
);

export default function HomePage() {
  return (
    <main id="main-content">
      <HomeHero />
      <MarqueeStrip />
      <BusinessIntroduction />
      <CategoryShowcase />
      <FeaturedSection />
      <EquipmentRange />
      <EquipmentSolutions />
      <ProcurementProcess />
      <FAQPreview />
      <HomeContactCTA />
    </main>
  );
}
