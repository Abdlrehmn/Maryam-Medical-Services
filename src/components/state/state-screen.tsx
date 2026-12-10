import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import "./state-pages.css";

const ecgPath = "M0 47h150l20-1 10-2 9-4 8-11 8 34 10-20 9 4h20l9-2 11-1 12-1h204";
const miniEcgPath = "M2 32h14l5-1 4-3 4-9 5 24 5-15 4 4h14";

export const stateQuickLinks = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export function StateBackdrop() {
  return (
    <>
      <span aria-hidden="true" className="state-orb state-orb--one" />
      <span aria-hidden="true" className="state-orb state-orb--two" />
      <svg aria-hidden="true" className="state-ecg" focusable="false" preserveAspectRatio="none" viewBox="0 0 480 90">
        <path className="state-ecg__track" d={ecgPath} pathLength={1} />
        <path className="state-ecg__runner" d={ecgPath} pathLength={1} />
      </svg>
    </>
  );
}

export function MiniEcg() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 44">
      <path d={miniEcgPath} pathLength={1} />
    </svg>
  );
}

export function StateActionLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" }) {
  return (
    <Link className={`state-btn state-btn--${variant}`} href={href}>
      {children}
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  );
}

type StateScreenProps = {
  variant: "not-found" | "error";
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions: ReactNode;
  reference?: string;
  standalone?: boolean;
};

export function StateScreen({ variant, eyebrow, title, description, actions, reference, standalone = false }: StateScreenProps) {
  const isNotFound = variant === "not-found";

  return (
    <main className="state-screen" id="main-content">
      {standalone && <div className="state-brand"><BrandLogo inverse /></div>}
      <StateBackdrop />
      <div className="state-inner">
        <p className="state-eyebrow state-rise" style={{ "--i": 0 } as React.CSSProperties}>{eyebrow}</p>
        <div aria-hidden="true" className={`state-code state-rise${isNotFound ? "" : " state-code--solo"}`} style={{ "--i": 1 } as React.CSSProperties}>
          {isNotFound ? (
            <>
              <span className="state-digit">4</span>
              <span className="state-ring"><MiniEcg /></span>
              <span className="state-digit">4</span>
            </>
          ) : (
            <span className="state-ring"><span className="state-bang">!</span></span>
          )}
        </div>
        <h1 className="state-title state-rise" style={{ "--i": 2 } as React.CSSProperties}>{title}</h1>
        <p className="state-description state-rise" style={{ "--i": 3 } as React.CSSProperties}>{description}</p>
        {reference && <p className="state-rise" style={{ "--i": 3 } as React.CSSProperties}><span className="state-ref">Reference: {reference}</span></p>}
        <div className="state-actions state-rise" style={{ "--i": 4 } as React.CSSProperties}>{actions}</div>
        <ul aria-label="Helpful pages" className="state-links state-rise" style={{ "--i": 5 } as React.CSSProperties}>
          <li className="state-links__label">Or jump to</li>
          {stateQuickLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
        </ul>
      </div>
    </main>
  );
}
