"use client";

import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MoveUpRight, MousePointer2 } from "lucide-react";

export function MotionShowcase() {
  const reduceMotion = useReducedMotion();
  const lift = reduceMotion ? undefined : { y: -5, rotateX: -1.5, rotateY: 1.5 };

  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="motion-showcase-heading" className="motion-showcase" id="motion-system">
        <div className="motion-showcase__intro">
          <p className="eyebrow">06 / Motion language</p>
          <h2 id="motion-showcase-heading">Quietly kinetic.<br /><em>Always in control.</em></h2>
          <p>Scroll-linked image reveals and editorial entrances use GSAP ScrollTrigger. Navigation, forms, accordions and card feedback use Motion for React. Both respect reduced-motion preferences.</p>
        </div>
        <div className="motion-showcase__examples">
          <motion.article className="motion-showcase__card" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }} whileHover={lift}>
            <span className="motion-showcase__icon"><MousePointer2 aria-hidden="true" size={18} /></span>
            <span className="motion-showcase__index">01 · POINTER FEEDBACK</span>
            <h3>Depth, kept subtle</h3>
            <p>Hover this card for a small lift. Desktop cards can add a restrained pointer tilt; touch layouts keep the same content and affordance.</p>
          </motion.article>
          <motion.article className="motion-showcase__card motion-showcase__card--accent" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <span className="motion-showcase__index">02 · SCROLL STORY</span>
            <div aria-hidden="true" className="motion-showcase__scene"><span /><span /><span /></div>
            <h3>Movement follows the page</h3>
            <p>Healthcare illustrations shift at a different pace from surrounding content. Scrolling stays native and can be stopped at any point.</p>
          </motion.article>
          <motion.article className="motion-showcase__card motion-showcase__card--action" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.54, delay: 0.16, ease: [0.22, 1, 0.36, 1] }} whileHover={lift}>
            <span className="motion-showcase__index">03 · ACTION FEEDBACK</span>
            <h3>Clear next steps</h3>
            <p>Buttons carry animated fill, directional arrows, and a clear press state without changing their link or keyboard behavior.</p>
            <motion.a className="button button--primary button--lg" href="#components" whileTap={reduceMotion ? undefined : { scale: 0.98 }}>Preview button <ArrowRight aria-hidden="true" size={16} /><MoveUpRight aria-hidden="true" size={13} /></motion.a>
          </motion.article>
        </div>
      </section>
    </MotionConfig>
  );
}
