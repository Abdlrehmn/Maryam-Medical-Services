"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1000px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!pointerQuery.matches || reducedQuery.matches) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let activeCard: HTMLElement | null = null;

    const resetCard = () => {
      activeCard?.style.removeProperty("--tilt-rx");
      activeCard?.style.removeProperty("--tilt-ry");
      activeCard = null;
    };

    const paint = () => {
      frame = 0;
      ringX += (targetX - ringX) * 0.19;
      ringY += (targetY - ringY) * 0.19;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        const tiltX = ((targetY - rect.top) / rect.height - 0.5) * -3.2;
        const tiltY = ((targetX - rect.left) / rect.width - 0.5) * 3.2;
        activeCard.style.setProperty("--tilt-rx", `${tiltX.toFixed(2)}deg`);
        activeCard.style.setProperty("--tilt-ry", `${tiltY.toFixed(2)}deg`);
      }
      if (Math.abs(targetX - ringX) > 0.25 || Math.abs(targetY - ringY) > 0.25) frame = requestAnimationFrame(paint);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const eventTarget = event.target instanceof Element ? event.target : null;
      if (eventTarget?.closest("input, textarea, select, [contenteditable='true']")) {
        resetCard();
        onPointerLeave();
        return;
      }
      if (!frame) frame = requestAnimationFrame(paint);
      const target = eventTarget?.closest("a, button, [role='button'], [data-cursor='interactive']");
      const nextCard = eventTarget?.closest<HTMLElement>("[data-tilt-card]") ?? null;
      if (nextCard !== activeCard) resetCard();
      activeCard = nextCard;
      ringRef.current?.setAttribute("data-cursor-state", nextCard ? "card" : target ? (target.matches("button, [role='button']") ? "button" : "link") : "default");
      dotRef.current?.classList.add("custom-cursor__dot--visible");
      ringRef.current?.classList.add("custom-cursor__ring--visible");
    };
    const onPointerLeave = () => {
      resetCard();
      dotRef.current?.classList.remove("custom-cursor__dot--visible");
      ringRef.current?.classList.remove("custom-cursor__ring--visible");
    };
    const onPreferenceChange = () => {
      if (!pointerQuery.matches || reducedQuery.matches) onPointerLeave();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    pointerQuery.addEventListener("change", onPreferenceChange);
    reducedQuery.addEventListener("change", onPreferenceChange);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      pointerQuery.removeEventListener("change", onPreferenceChange);
      reducedQuery.removeEventListener("change", onPreferenceChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <span aria-hidden="true" className="custom-cursor"><span className="custom-cursor__ring" ref={ringRef} /><span className="custom-cursor__dot" ref={dotRef} /></span>;
}
