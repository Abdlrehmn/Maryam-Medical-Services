import type { Metadata } from "next";
import { siteName, siteUrl } from "@/config/site";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PublicHeader } from "@/components/navigation/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CustomCursor } from "@/components/navigation/custom-cursor";
import { BackToTop } from "@/components/shared/back-to-top";
import { FloatingWhatsApp } from "@/components/shared/whatsapp-link";
import { RouteTransitionProvider } from "@/components/motion/route-transition-provider";
import "./website.css";

export const metadata: Metadata = {
  title: { default: `${siteName} | Medical Equipment & Healthcare Supply`, template: `%s | ${siteName}` },
  openGraph: { siteName, type: "website" },
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
};

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <RouteTransitionProvider>
        <PublicHeader />
        {children}
        <SiteFooter />
        <CustomCursor />
        <FloatingWhatsApp />
        <BackToTop />
      </RouteTransitionProvider>
    </MotionProvider>
  );
}
