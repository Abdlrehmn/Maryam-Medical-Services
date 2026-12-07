"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="hero-scene__fallback" />,
});

export function HeroSceneHost() {
  return (
    <div aria-hidden="true" className="hero-scene-host">
      <div className="hero-scene__fallback" />
      <HeroScene />
      <div className="hero-scene__label">Illustrative medical technology composition</div>
    </div>
  );
}
