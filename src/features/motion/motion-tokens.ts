export const motionDuration = {
  quick: 0.2,
  standard: 0.56,
  reveal: 0.68,
  slow: 0.84,
} as const;

export const motionEase = {
  enter: [0.22, 1, 0.36, 1],
  standard: [0.22, 1, 0.36, 1],
  soft: [0.22, 1, 0.36, 1],
} as const;

export const motionStagger = {
  tight: 0.06,
  standard: 0.085,
  relaxed: 0.12,
} as const;

export const motionDistance = {
  subtle: 16,
  reveal: 30,
} as const;

export const gsapMotion = {
  ease: "power3.out",
  scrollEase: "none",
  route: { cover: 0.29, reveal: 0.38, stagger: 0.035, rotation: 24, exitRotation: 22, perspective: 1100, maxWait: 1.4 },
  story: { cardDuration: 0.72, cardStagger: motionStagger.standard, processStagger: motionStagger.relaxed, pathwayDuration: 0.86, heroScrub: 0.8, copyScrub: 0.65, sectionStart: "top 85%", sectionEnd: "top 47%", sectionScrub: 0.55 },
  hero: { eyebrow: 0.38, line: 0.62, lineStagger: 0.1, copy: 0.4, actions: 0.36, note: 0.28, visual: 0.82 },
  pageHero: { eyebrow: 0.32, heading: 0.56, description: 0.38, actions: 0.34, breadcrumb: 0.24, breadcrumbStagger: 0.028 },
  product: { eyebrow: 0.38, category: 0.4, description: 0.5, notice: 0.42, actions: 0.42, fact: 0.38, factStagger: 0.07 },
  reveal: { duration: motionDuration.standard, stagger: motionStagger.tight },
  image: 0.76,
  line: 0.62,
  split: { word: 0.56, wordStagger: 0.045, character: 0.38, characterStagger: 0.015 },
  parallaxScrub: 0.8,
} as const;

export const revealVariants = {
  rise: {
    hidden: { opacity: 0, y: motionDistance.reveal },
    visible: { opacity: 1, y: 0 },
  },
  soft: {
    hidden: { opacity: 0, y: motionDistance.subtle },
    visible: { opacity: 1, y: 0 },
  },
  image: {
    hidden: { opacity: 0, scale: 1.025, clipPath: "inset(0 0 7% 0)" },
    visible: { opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" },
  },
  left: {
    hidden: { opacity: 0, x: -28 },
    visible: { opacity: 1, x: 0 },
  },
  blur: {
    hidden: { opacity: 0, y: motionDistance.subtle, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
  wipe: {
    hidden: { clipPath: "inset(0 0 14% 0)", y: 14 },
    visible: { clipPath: "inset(0 0 0% 0)", y: 0 },
  },
} as const;

export const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: motionStagger.standard, delayChildren: 0.04 } },
} as const;

export const staggerItemVariants = {
  hidden: { opacity: 0, y: motionDistance.subtle },
  visible: { opacity: 1, y: 0, transition: { duration: motionDuration.standard, ease: motionEase.enter } },
} as const;
