"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { motionDuration } from "@/features/motion/motion-tokens";

type FAQItem = { question: string; answer: string };

export function FAQAccordion({ items, groupId }: { items: FAQItem[]; groupId: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return <div className="faq-accordion">{items.map((item, index) => {
    const isOpen = openIndex === index;
    const buttonId = `${groupId}-question-${index}`;
    const panelId = `${groupId}-answer-${index}`;
    return <article className={`faq-item${isOpen ? " faq-item--open" : ""}`} key={item.question}>
      <h3><button aria-controls={panelId} aria-expanded={isOpen} id={buttonId} onClick={() => setOpenIndex(isOpen ? null : index)} type="button">{item.question}<ChevronDown aria-hidden="true" size={18} /></button></h3>
      <AnimatePresence initial={false}>{isOpen && <motion.div animate={{ height: "auto", opacity: 1 }} className="faq-item__answer" exit={{ height: 0, opacity: 0 }} id={panelId} initial={{ height: 0, opacity: 0 }} role="region" aria-labelledby={buttonId} transition={{ duration: motionDuration.quick }}><p>{item.answer}</p></motion.div>}</AnimatePresence>
    </article>;
  })}</div>;
}
