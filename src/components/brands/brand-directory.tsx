"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { brandPlaceholders } from "@/features/catalog/catalog-data";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";

export function BrandDirectory() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const matches = useMemo(() => brandPlaceholders.filter((brand) => `${brand.name} ${brand.label}`.toLowerCase().includes(query.trim().toLowerCase()) && (kind === "all" || brand.kind === kind)), [kind, query]);

  return <>
    <div className="brand-directory__search"><label><Search aria-hidden="true" size={17} /><span className="sr-only">Search illustrative brand profile slots</span><input onChange={(event) => setQuery(event.target.value)} placeholder="Search profile placeholders" type="search" value={query} /></label><label className="brand-directory__filter"><span className="sr-only">Filter placeholder type</span><select onChange={(event) => setKind(event.target.value)} value={kind}><option value="all">All placeholder types</option><option value="profile">Manufacturer profile slots</option><option value="logo">Brand artwork slots</option><option value="association">Product association slots</option></select></label><p>{matches.length} illustrative {matches.length === 1 ? "slot" : "slots"}; no verified brand records</p></div>
    <div className="brand-placeholder-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        {matches.map((brand, index) => <motion.article animate={{ opacity: 1, y: 0 }} className="brand-placeholder-card" data-tilt-card exit={{ opacity: 0, y: 8 }} initial={{ opacity: 0, y: 12 }} key={brand.id} layout transition={{ duration: motionDuration.standard, delay: index * 0.035, ease: motionEase.enter }}><div aria-hidden="true" className="brand-placeholder-card__mark"><span>{String(index + 1).padStart(2, "0")}</span></div><div><h2>{brand.name}</h2><p>{brand.label}</p></div><span className="brand-placeholder-card__status">Awaiting confirmation</span></motion.article>)}
      </AnimatePresence>
      {!matches.length && <div className="catalog-empty-state"><h2>No placeholder profiles match</h2><p>Try a different search.</p></div>}
    </div>
    <p className="brand-directory__note">No manufacturer names, logos, partnership claims or product associations have been supplied or verified by MMS. These neutral slots show where confirmed profiles could appear.</p>
  </>;
}
