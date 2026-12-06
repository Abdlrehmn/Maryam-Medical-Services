"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Identity", "#identity"],
  ["Tokens", "#tokens"],
  ["Components", "#components"],
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button aria-controls="mobile-navigation" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} className="mobile-nav__trigger" onClick={() => setOpen((current) => !current)} type="button">
        {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
      </button>
      {open && <nav aria-label="Mobile navigation" className="mobile-nav__panel" id="mobile-navigation">
        {links.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>}
    </div>
  );
}
