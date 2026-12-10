"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { motionDuration } from "@/features/motion/motion-tokens";

type FAQItem = { question: string; answer: string };

export function FAQAccordion({ items, groupId }: { items: FAQItem[]; groupId: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return <div className="faq-accordion">{items.map((item, index) => {
    const isOpen = openIndex === index;
    const buttonId = `${groupId}-question-${index}`;
    const panelId = `${groupId}-answer-${index}`;
    return <article className={`faq-item${isOpen ? " faq-item--open" : ""}`} key={item.question}>
      <h3><button aria-controls={panelId} aria-expanded={isOpen} id={buttonId} onClick={() => setOpenIndex(isOpen ? null : index)} type="button">{item.question}<AnimatePresence initial={false} mode="wait"><motion.span aria-hidden="true" animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: isOpen ? -30 : 30 }} initial={{ opacity: 0, rotate: isOpen ? 30 : -30 }} key={isOpen ? "minus" : "plus"} transition={{ duration: motionDuration.quick }}>{isOpen ? <Minus size={18} /> : <Plus size={18} />}</motion.span></AnimatePresence></button></h3>
      <AnimatePresence initial={false}>{isOpen && <motion.div animate={{ height: "auto", opacity: 1 }} className="faq-item__answer" exit={{ height: 0, opacity: 0 }} id={panelId} initial={{ height: 0, opacity: 0 }} role="region" aria-labelledby={buttonId} transition={{ duration: motionDuration.standard }}><p>{item.answer}</p></motion.div>}</AnimatePresence>
    </article>;
  })}</div>;
}
