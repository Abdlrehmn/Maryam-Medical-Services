import Link from "next/link";
import type { MouseEventHandler } from "react";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
  href?: string;
  inverse?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`brand-logo__mark ${className}`.trim()} fill="none" viewBox="0 0 48 48">
      <path d="M8 37V13.5L18.6 25l5.1-5.7 5.2 5.7V11.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
      <path d="M29 11.5c5.5 0 9.6 3.3 10.5 8.1-4.8 1.1-8.9.2-11.1-2.7" stroke="var(--color-secondary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
      <path d="M29.8 27.2c3.7-2 7.4-1.5 10.4 1.5-2.8 4-6.2 5.7-10.4 5.2" stroke="var(--color-secondary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
      <path d="M8 40h32" stroke="currentColor" strokeLinecap="round" strokeOpacity=".28" strokeWidth="1.5" />
    </svg>
  );
}

export function BrandLogo({ compact = false, className = "", href = "/", inverse = false, onClick }: BrandLogoProps) {
  const content = (
    <>
      <BrandMark />
      {!compact && (
        <span className="brand-logo__wordmark">
          <span className="brand-logo__name">Maryam</span>
          <span className="brand-logo__descriptor">MMS · Medical Services</span>
        </span>
      )}
    </>
  );

  return (
    <Link
      aria-label={compact ? "Maryam Medical Services" : "Maryam Medical Services (MMS) home"}
      className={`brand-logo${compact ? " brand-logo--compact" : ""}${inverse ? " brand-logo--inverse" : ""}${className ? ` ${className}` : ""}`}
      href={href}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}
