"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import type { gsap as Gsap, ScrollTrigger as ScrollTriggerPlugin } from "@/features/motion/gsap-config";

type GsapRuntime = typeof Gsap;
type ScrollTriggerRuntime = typeof ScrollTriggerPlugin;

export function SmoothScrollProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
    let disposed = false;
    let gsap: GsapRuntime | null = null;
    let scrollTrigger: ScrollTriggerRuntime | null = null;
    let LenisConstructor: typeof import("lenis").default | null = null;
    let ticker: ((time: number) => void) | null = null;
    let onScroll: (() => void) | null = null;
    let lenis: Lenis | null = null;

    const disable = () => {
      if (!lenis) return;
      if (onScroll) lenis.off("scroll", onScroll);
      if (ticker && gsap) {
        gsap.ticker.remove(ticker);
        gsap.ticker.lagSmoothing(500, 33);
      }
      lenis.destroy();
      lenisRef.current = null;
      lenis = null;
      ticker = null;
      onScroll = null;
    };

    const syncMode = () => {
      if (disposed || !gsap || !scrollTrigger || !LenisConstructor) return;
      if (reduceMotion.matches || !desktopPointer.matches) {
        disable();
        return;
      }
      if (lenis) return;

      lenis = new LenisConstructor({ autoRaf: false, anchors: true, lerp: 0.085, smoothWheel: true, syncTouch: false });
      lenisRef.current = lenis;
      onScroll = () => scrollTrigger?.update();
      lenis.on("scroll", onScroll);
      const raf = (time: number) => lenis?.raf(time * 1000);
      ticker = raf;
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(raf);
    };

    void Promise.all([import("lenis"), import("@/features/motion/gsap-config")]).then(([lenisModule, gsapModule]) => {
      if (disposed) return;
      LenisConstructor = lenisModule.default;
      gsap = gsapModule.gsap;
      scrollTrigger = gsapModule.ScrollTrigger;
      syncMode();
    }).catch(() => undefined);

    reduceMotion.addEventListener("change", syncMode);
    desktopPointer.addEventListener("change", syncMode);
    return () => {
      disposed = true;
      reduceMotion.removeEventListener("change", syncMode);
      desktopPointer.removeEventListener("change", syncMode);
      disable();
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo("top", { immediate: true });
  }, [pathname]);

  return null;
}
