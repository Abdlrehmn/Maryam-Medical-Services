"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { motionDuration } from "@/features/motion/motion-tokens";

export function CountUp({ value, from = 0, duration = motionDuration.reveal, digits = 0, padLength = 0, className = "" }: { value: number; from?: number; duration?: number; digits?: number; padLength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(from);
  const format = (number: number) => padLength ? Math.round(number).toString().padStart(padLength, "0") : number.toFixed(digits);

  useEffect(() => {
    if (!inView || reduceMotion || from === value) return;

    let frame = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(from + (value - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, from, inView, reduceMotion, value]);

  const displayValue = reduceMotion || from === value ? value : current;
  return <span aria-hidden="true" className={className} ref={ref}>{format(displayValue)}</span>;
}
