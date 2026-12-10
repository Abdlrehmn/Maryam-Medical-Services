import type { ReactNode } from "react";
import * as motion from "motion/react-client";
import { motionDuration, motionEase, revealVariants } from "@/features/motion/motion-tokens";

type RevealStyle = "rise" | "soft" | "image" | "left" | "blur" | "scale" | "wipe";

export function Reveal({ children, className, delay = 0, variant = "rise", layout = false, once = true, amount = 0.12 }: { children: ReactNode; className?: string; delay?: number; variant?: RevealStyle; layout?: boolean; once?: boolean; amount?: number }) {
  return (
    <motion.div
      className={className}
      data-motion-reveal
      layout={layout || undefined}
      initial="hidden"
      variants={revealVariants[variant]}
      whileInView="visible"
      viewport={{ once, amount: Math.max(amount, 0.15), margin: "0px 0px -24px 0px" }}
      transition={{ duration: variant === "image" || variant === "wipe" ? motionDuration.reveal : motionDuration.standard, delay, ease: motionEase.enter }}
    >
      {children}
    </motion.div>
  );
}
