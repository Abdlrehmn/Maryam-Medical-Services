import type { ReactNode } from "react";
import * as motion from "motion/react-client";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";
import { ScrollMotion } from "@/components/motion/scroll-motion";

export default function PublicTemplate({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="public-motion-scope"
      initial={{ y: 10 }}
      animate={{ y: 0 }}
      transition={{ duration: motionDuration.reveal, ease: motionEase.enter }}
    >
      <ScrollMotion />
      <motion.span aria-hidden="true" animate={{ scaleX: 1 }} className="route-motion-mark" initial={{ scaleX: 0 }} transition={{ duration: motionDuration.reveal, ease: motionEase.enter }} />
      {children}
    </motion.div>
  );
}
