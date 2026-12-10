"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="page-transition-content"
        exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
        key={pathname}
        transition={{ duration: reduceMotion ? 0.18 : motionDuration.standard, ease: motionEase.enter }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
