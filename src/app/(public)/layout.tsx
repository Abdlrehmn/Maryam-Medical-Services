import type { Metadata } from "next";
import { siteName, siteUrl } from "@/config/site";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PublicHeader } from "@/components/navigation/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CustomCursor } from "@/components/navigation/custom-cursor";
import { BackToTop } from "@/components/shared/back-to-top";
import { FloatingWhatsApp } from "@/components/shared/whatsapp-link";
import { RouteTransitionProvider } from "@/components/motion/route-transition-provider";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { PageTransition } from "@/components/motion/page-transition";
import "./website.css";
import "./skip-link.css";
import "./motion-extras.css";
import "lenis/dist/lenis.css";

export const metadata: Metadata = {
  title: { default: `${siteName} | Medical Equipment & Healthcare Supply`, template: `%s | ${siteName}` },
};

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: siteName, url: siteUrl.toString() }} />
      <RouteTransitionProvider>
        <SmoothScrollProvider />
        <PublicHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
        <CustomCursor />
        <FloatingWhatsApp />
        <BackToTop />
      </RouteTransitionProvider>
    </MotionProvider>
  );
}
