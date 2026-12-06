import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { MobileNav } from "@/components/layout/mobile-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <BrandLogo />
        <nav aria-label="Primary navigation" className="site-header__nav">
          <a href="#identity">Identity</a>
          <a href="#tokens">Tokens</a>
          <a href="#components">Components</a>
        </nav>
        <MobileNav />
        <a aria-label="Go to component library" className="site-header__external" href="#components">
          <span>Component library</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </header>
  );
}
