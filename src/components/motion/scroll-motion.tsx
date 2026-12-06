"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsapMotion } from "@/features/motion/motion-tokens";

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let revertMedia: (() => void) | undefined;
    let refreshFrame = 0;

    async function start() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { gsap, ScrollTrigger } = await import("@/features/motion/gsap-config");
      if (cancelled) return;

      const root = document.querySelector<HTMLElement>(".public-motion-scope");
      if (!root) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.querySelector<HTMLElement>("[data-cinematic-hero]");
        if (hero) {
          const eyebrow = hero.querySelector("[data-hero-eyebrow]");
          const headline = hero.querySelectorAll("[data-hero-line]");
          const copy = hero.querySelector("[data-hero-copy]");
          const actions = hero.querySelector("[data-hero-actions]");
          const note = hero.querySelector("[data-hero-note]");
          const visual = hero.querySelector("[data-hero-visual]");
          const timeline = gsap.timeline({ defaults: { ease: gsapMotion.ease } });

          if (eyebrow) timeline.from(eyebrow, { autoAlpha: 0, y: 14, duration: gsapMotion.hero.eyebrow });
          if (headline.length) timeline.from(headline, { autoAlpha: 0, yPercent: 115, filter: "blur(8px)", duration: gsapMotion.hero.line, stagger: gsapMotion.hero.lineStagger, clearProps: "filter" }, "-=0.22");
          if (copy) timeline.from(copy, { autoAlpha: 0, y: 18, duration: gsapMotion.hero.copy }, "-=0.26");
          if (actions) timeline.from(actions, { autoAlpha: 0, y: 16, duration: gsapMotion.hero.actions }, "-=0.3");
          if (note) timeline.from(note, { autoAlpha: 0, y: 10, duration: gsapMotion.hero.note }, "-=0.25");
          if (visual) timeline.from(visual, { autoAlpha: 0, clipPath: "inset(0 0 0 12%)", scale: 1.045, duration: gsapMotion.hero.visual }, "-=0.95");
        }

        root.querySelectorAll<HTMLElement>("[data-motion-page-hero]").forEach((pageHero) => {
          const timeline = gsap.timeline({ defaults: { ease: gsapMotion.ease } });
          const eyebrow = pageHero.querySelector("[data-page-eyebrow]");
          const heading = pageHero.querySelector("[data-page-heading]");
          const description = pageHero.querySelector("[data-page-description]");
          const actions = pageHero.querySelector("[data-page-actions]");
          if (eyebrow) timeline.from(eyebrow, { autoAlpha: 0, x: -12, duration: gsapMotion.pageHero.eyebrow });
          if (heading) timeline.from(heading, { autoAlpha: 0, y: 24, clipPath: "inset(0 0 24% 0)", filter: "blur(5px)", duration: gsapMotion.pageHero.heading, clearProps: "filter" }, "-=0.16");
          if (description) timeline.from(description, { autoAlpha: 0, y: 14, duration: gsapMotion.pageHero.description }, "-=0.24");
          if (actions) timeline.from(actions, { autoAlpha: 0, y: 12, duration: gsapMotion.pageHero.actions }, "-=0.2");
          const crumbs = pageHero.closest(".page-hero")?.querySelectorAll("[data-page-breadcrumbs] li");
          if (crumbs?.length) gsap.from(crumbs, { autoAlpha: 0, y: 7, duration: gsapMotion.pageHero.breadcrumb, stagger: gsapMotion.pageHero.breadcrumbStagger, delay: 0.12 });
        });

        root.querySelectorAll<HTMLElement>("[data-motion-product]").forEach((productHero) => {
          const timeline = gsap.timeline({ defaults: { ease: gsapMotion.ease } });
          const eyebrow = productHero.querySelector("[data-product-eyebrow]");
          const category = productHero.querySelector("[data-product-category]");
          const description = productHero.querySelector("[data-product-description]");
          const notice = productHero.querySelector("[data-product-notice]");
          const actions = productHero.querySelector("[data-product-actions]");
          const facts = productHero.querySelector("[data-product-facts]")?.querySelectorAll("li");
          if (eyebrow) timeline.from(eyebrow, { autoAlpha: 0, x: -10, duration: gsapMotion.product.eyebrow });
          if (category) timeline.from(category, { autoAlpha: 0, y: 10, duration: gsapMotion.product.category }, "-=0.12");
          if (description) timeline.from(description, { autoAlpha: 0, y: 15, duration: gsapMotion.product.description }, "-=0.14");
          if (notice) timeline.from(notice, { autoAlpha: 0, y: 12, duration: gsapMotion.product.notice }, "-=0.18");
          if (actions) timeline.from(actions, { autoAlpha: 0, y: 12, duration: gsapMotion.product.actions }, "-=0.2");
          if (facts?.length) timeline.from(facts, { autoAlpha: 0, x: 12, duration: gsapMotion.product.fact, stagger: gsapMotion.product.factStagger }, "-=0.12");
        });

        root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((section) => {
          const targets = section.querySelectorAll<HTMLElement>("[data-scroll-reveal-item]");
          if (!targets.length) return;
          gsap.fromTo(targets, { autoAlpha: 0, y: 24, filter: "blur(4px)" }, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: gsapMotion.reveal.duration,
            stagger: gsapMotion.reveal.stagger,
            ease: gsapMotion.ease,
            clearProps: "filter",
            scrollTrigger: { trigger: section, start: "top 86%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-scroll-image]").forEach((image) => {
          if (image.parentElement?.closest("[data-scroll-image]")) return;
          const frame = image.querySelector<HTMLElement>(".supporting-image__frame") ?? image;
          gsap.fromTo(frame, { clipPath: "inset(0 0 12% 0)", scale: 1.035 }, {
            clipPath: "inset(0 0 0% 0)",
            scale: 1,
            duration: gsapMotion.image,
            ease: gsapMotion.ease,
            scrollTrigger: { trigger: image, start: "top 88%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-scroll-line]").forEach((line) => {
          gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" }, {
            scaleX: 1,
            duration: gsapMotion.line,
            ease: "power2.out",
            scrollTrigger: { trigger: line, start: "top 92%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-motion-split]").forEach((split) => {
          const characters = split.dataset.motionSplit === "characters";
          const words = split.querySelectorAll<HTMLElement>(characters ? "[data-motion-char]" : "[data-motion-word]");
          if (!words.length) return;
          gsap.fromTo(words, { yPercent: 112, autoAlpha: 0, rotateX: characters ? -65 : 0 }, {
            yPercent: 0,
            autoAlpha: 1,
            rotateX: 0,
            duration: characters ? gsapMotion.split.character : gsapMotion.split.word,
            stagger: characters ? gsapMotion.split.characterStagger : gsapMotion.split.wordStagger,
            ease: gsapMotion.ease,
            scrollTrigger: { trigger: split, start: "top 90%", once: true },
          });
        });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh, { once: true });
        document.fonts?.ready.then(() => {
          if (!cancelled && root.isConnected) refresh();
        });
        return () => window.removeEventListener("load", refresh);
      });

      media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
        root.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((element) => {
          const trigger = element.closest<HTMLElement>("[data-scroll-image]") ?? element;
          gsap.fromTo(element, { yPercent: 8 }, {
            yPercent: -8,
            ease: gsapMotion.scrollEase,
            scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: gsapMotion.parallaxScrub },
          });
        });
      });

      revertMedia = () => media.revert();
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    void start().catch(() => undefined);
    return () => {
      cancelled = true;
      if (refreshFrame) cancelAnimationFrame(refreshFrame);
      revertMedia?.();
    };
  }, [pathname]);

  return null;
}
