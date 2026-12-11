import { Fragment, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";

export function SplitText({ text, mode = "words", className = "" }: { text: string; mode?: "words" | "characters"; className?: string }) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={`split-text ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="split-text__visual" data-motion-split={mode}>
        {words.map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
          <span className="split-text__word-mask">
            {mode === "characters" ? [...word].map((character, index) => <span className="split-text__character" data-motion-char key={`${character}-${index}`}>{character}</span>) : <span data-motion-word>{word}</span>}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

export function AnimatedEyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.span animate={{ opacity: 1, x: 0 }} className={`animated-eyebrow ${className}`.trim()} initial={{ opacity: 0, x: -8 }} transition={{ duration: motionDuration.standard, ease: motionEase.enter }}>{children}</motion.span>;
}

export function TextMaskReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`text-mask-reveal ${className}`.trim()}>{children}</span>;
}
