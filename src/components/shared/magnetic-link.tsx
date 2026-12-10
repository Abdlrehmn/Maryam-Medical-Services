"use client";

import Link, { type LinkProps } from "next/link";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

type MagneticLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function MagneticLink({ children, className = "", ariaLabel, ...props }: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
  }, []);

  function onPointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      linkRef.current?.style.setProperty("--magnetic-x", `${x.toFixed(2)}px`);
      linkRef.current?.style.setProperty("--magnetic-y", `${y.toFixed(2)}px`);
    });
  }

  function onPointerLeave() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    linkRef.current?.style.setProperty("--magnetic-x", "0px");
    linkRef.current?.style.setProperty("--magnetic-y", "0px");
  }

  return <Link {...props} aria-label={ariaLabel} className={`magnetic-link ${className}`.trim()} onPointerLeave={onPointerLeave} onPointerMove={onPointerMove} ref={linkRef}>{children}</Link>;
}

export const Magnetic = MagneticLink;
