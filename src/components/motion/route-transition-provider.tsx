"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gsapMotion } from "@/features/motion/motion-tokens";

type Phase = "idle" | "cover" | "reveal";

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const timeline = useRef<{ kill: () => void } | null>(null);
  const busy = useRef(false);
  const pending = useRef(false);
  const previousPath = useRef(pathname);
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reveal = useCallback(async (historyNavigation = false) => {
    const { gsap } = await import("@/features/motion/gsap-config");
    timeline.current?.kill();
    const layerPanels = panels.current.filter((panel): panel is HTMLDivElement => panel !== null);
    if (historyNavigation) {
      setPhase("reveal");
      gsap.set(layerPanels, { xPercent: -120, rotationY: -gsapMotion.route.rotation, transformPerspective: gsapMotion.route.perspective, autoAlpha: 1 });
    }
    timeline.current = gsap.to(layerPanels, {
      xPercent: 120,
      rotationY: gsapMotion.route.exitRotation,
      duration: gsapMotion.route.reveal,
      stagger: { each: gsapMotion.route.stagger, from: "end" },
      ease: "power3.inOut",
      onComplete: () => {
        setPhase("idle");
        busy.current = false;
        pending.current = false;
        if (finishTimer.current) clearTimeout(finishTimer.current);
      },
    });
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const frame = requestAnimationFrame(() => {
      if (pending.current) void reveal().catch(() => { setPhase("idle"); busy.current = false; pending.current = false; });
      else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) void reveal(true).catch(() => { busy.current = false; });
      else { busy.current = false; pending.current = false; }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, reveal]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || busy.current) return;
      const origin = event.target instanceof Element ? event.target : null;
      const anchor = origin?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") || anchor.target && anchor.target !== "_self" || anchor.closest("[data-no-route-transition]")) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      busy.current = true;
      pending.current = true;
      const href = `${destination.pathname}${destination.search}${destination.hash}`;

      void import("@/features/motion/gsap-config").then(({ gsap }) => {
        timeline.current?.kill();
        const layerPanels = panels.current.filter((panel): panel is HTMLDivElement => panel !== null);
        gsap.set(layerPanels, { xPercent: -120, rotationY: -gsapMotion.route.rotation, transformPerspective: gsapMotion.route.perspective, autoAlpha: 1 });
        setPhase("cover");
        timeline.current = gsap.to(layerPanels, {
          xPercent: 0,
          rotationY: 0,
          duration: gsapMotion.route.cover,
          stagger: gsapMotion.route.stagger,
          ease: "power3.inOut",
          onComplete: () => {
            router.push(href);
            finishTimer.current = setTimeout(() => {
              if (!pending.current) return;
              pending.current = false;
              busy.current = false;
              setPhase("idle");
            }, gsapMotion.route.maxWait * 1000);
          },
        });
      }).catch(() => {
        busy.current = false;
        pending.current = false;
        setPhase("idle");
        router.push(href);
      });
    }

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => () => {
    timeline.current?.kill();
    if (finishTimer.current) clearTimeout(finishTimer.current);
  }, []);

  return (
    <>
      {children}
      <div aria-hidden="true" className={`route-transition${phase === "idle" ? " route-transition--idle" : ""}`} data-route-transition>
        {Array.from({ length: 4 }, (_, index) => <div className="route-transition__panel" key={index} ref={(node) => { panels.current[index] = node; }}><span className="route-transition__edge" /></div>)}
        <span className="route-transition__wordmark">MMS <i>·</i> MEDICAL TECHNOLOGY</span>
      </div>
    </>
  );
}
