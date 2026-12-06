"use client";

import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

const links = [
  ["Home", "#home"],
  ["Products", "#products"],
  ["Categories", "#categories"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Contact", "#contact"],
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="public-header">
      <div className="public-header__inner">
        <a aria-label="Maryam Medical Services home" className="public-header__brand" href="#home"><BrandLogo /></a>
        <nav aria-label="Primary navigation" className="public-header__nav">
          {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </nav>
        <div className="public-header__actions">
          <a aria-label="Search sample products" className="public-header__search" href="#products"><Search aria-hidden="true" size={18} /></a>
          <a className="public-header__cta" href="#inquiry">Request a quote <ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
        <button aria-controls="public-mobile-nav" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} className="public-header__menu" onClick={() => setOpen((value) => !value)} style={{ display: "grid" }} type="button">
          {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>
      {open && <nav aria-label="Mobile navigation" className="public-header__mobile-nav" id="public-mobile-nav">
        {links.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="public-header__mobile-cta" href="#inquiry" onClick={() => setOpen(false)}>Request a quote <ArrowUpRight aria-hidden="true" size={16} /></a>
      </nav>}
    </header>
  );
}
