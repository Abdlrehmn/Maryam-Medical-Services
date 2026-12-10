import type { ReactNode } from "react";
import * as motion from "motion/react-client";
import { staggerItemVariants, staggerVariants } from "@/features/motion/motion-tokens";

export function StaggerGroup({ children, className = "", amount = 0.15 }: { children: ReactNode; className?: string; amount?: number }) {
  return <motion.div className={className} initial="hidden" variants={staggerVariants} viewport={{ once: true, amount }} whileInView="visible">{children}</motion.div>;
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={staggerItemVariants}>{children}</motion.div>;
}
