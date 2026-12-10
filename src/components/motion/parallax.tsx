"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function Parallax({ children, className = "", strength = 14 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [desktopPointer, setDesktopPointer] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
    const update = () => setDesktopPointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return <motion.div className={className} ref={ref} style={{ y: desktopPointer && !reduceMotion ? y : 0 }}>{children}</motion.div>;
}
