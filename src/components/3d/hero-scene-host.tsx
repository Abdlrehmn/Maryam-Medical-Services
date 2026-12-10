"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="hero-scene__fallback" />,
});

export function HeroSceneHost() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
    let interval: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      if (interval) clearInterval(interval);
      interval = undefined;
      if (reduced.matches || !desktop.matches || document.hidden) {
        setStage(0);
        return;
      }
      interval = setInterval(() => setStage((current) => (current + 1) % 3), 5400);
    };
    sync();
    reduced.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      if (interval) clearInterval(interval);
      reduced.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hero-scene-host" data-hero-stage={stage}>
      <div className="hero-scene__fallback" />
      <div className="hero-scene__ambient"><span /><span /></div>
      <svg aria-hidden="true" className="hero-scene__ecg" focusable="false" viewBox="0 0 480 90"><path d="M0 47h150l20-1 10-2 9-4 8-11 8 34 10-20 9 4h20l9-2 11-1 12-1h204" fill="none" pathLength="1" /></svg>
      <HeroScene stage={stage} />
      <div className="hero-scene__label">Illustrative medical technology composition</div>
      <div className="home-hero__image-index">
        <AnimatePresence initial={false} mode="wait"><motion.span animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} initial={{ opacity: 0, y: 4 }} key={stage} transition={{ duration: motionDuration.quick, ease: motionEase.enter }}>{String(stage + 1).padStart(2, "0")} / 03</motion.span></AnimatePresence>
        <span>Precision / Care</span>
        <div className="hero-scene__state-progress" aria-hidden="true">{[0, 1, 2].map((item) => <span className={item === stage ? "is-active" : ""} key={item}><i /></span>)}</div>
      </div>
    </div>
  );
}
