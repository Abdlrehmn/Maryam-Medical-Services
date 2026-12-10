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
          const carePhrase = hero.querySelector<HTMLElement>("[data-hero-care]");
          const timeline = gsap.timeline({ defaults: { ease: gsapMotion.ease } });

          if (eyebrow) timeline.from(eyebrow, { autoAlpha: 0, y: 14, duration: gsapMotion.hero.eyebrow });
          if (headline.length) timeline.from(headline, { autoAlpha: 0, yPercent: 108, duration: gsapMotion.hero.line, stagger: gsapMotion.hero.lineStagger }, "-=0.22");
          if (copy) timeline.from(copy, { autoAlpha: 0, y: 18, duration: gsapMotion.hero.copy }, "-=0.26");
          if (actions) timeline.from(actions, { autoAlpha: 0, y: 16, duration: gsapMotion.hero.actions }, "-=0.3");
          if (note) timeline.from(note, { autoAlpha: 0, y: 10, duration: gsapMotion.hero.note }, "-=0.25");
          if (carePhrase) timeline.call(() => carePhrase.classList.add("is-revealed"), [], "-=0.18");
          if (visual) timeline.from(visual, { autoAlpha: 0, clipPath: "inset(0 0 0 8%)", scale: 1.025, duration: gsapMotion.hero.visual }, "-=0.78");
        }

        const storyHero = root.querySelector<HTMLElement>("[data-story-hero]");
        if (storyHero) {
          const progress = { value: 0 };
          const visual = storyHero.querySelector<HTMLElement>("[data-scene-story]");
          const copy = storyHero.querySelector<HTMLElement>(".home-hero__copy");
          if (visual) {
            visual.dataset.sceneProgress = "0";
            gsap.to(progress, {
              value: 1,
              ease: "none",
              onUpdate: () => { visual.dataset.sceneProgress = progress.value.toFixed(4); },
              scrollTrigger: { trigger: storyHero, start: "top top", end: "bottom top", scrub: gsapMotion.story.heroScrub },
            });
          }
          if (copy) gsap.to(copy, {
            yPercent: -19,
            autoAlpha: 0.25,
            ease: "none",
            scrollTrigger: { trigger: storyHero, start: "top top", end: "bottom top", scrub: gsapMotion.story.copyScrub },
          });
          const scrollCue = storyHero.querySelector<HTMLElement>(".home-hero__scroll");
          if (scrollCue) gsap.to(scrollCue, {
            y: 10,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: { trigger: storyHero, start: "top top", end: "top -18%", scrub: 0.35 },
          });
        }

        root.querySelectorAll<HTMLElement>("main section h1, main section h2, main section h3").forEach((heading) => {
          if (heading.closest("[data-motion-reveal], [data-scroll-reveal], [data-motion-page-hero], [data-cinematic-hero], [data-motion-split]")) return;
          gsap.fromTo(heading, { autoAlpha: 0, y: 26, filter: "blur(4px)" }, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: gsapMotion.reveal.duration,
            ease: gsapMotion.ease,
            clearProps: "transform,opacity,visibility,filter",
            scrollTrigger: { trigger: heading, start: "top 85%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-story-section]").forEach((section) => {
          const kind = section.dataset.storySection;
          const cardSelector = kind === "categories" ? ".directory-category-card" : kind === "products" ? ".catalog-product-card" : kind === "process" ? ".process-card" : "[data-technical-pathway] > div";
          const cards = section.querySelectorAll<HTMLElement>(cardSelector);
          const cardStagger = kind === "process" ? gsapMotion.story.processStagger : gsapMotion.story.cardStagger;
          if (cards.length) gsap.fromTo(cards, {
            autoAlpha: 0,
            y: 36,
            z: -72,
            rotateX: -6,
            transformPerspective: 900,
          }, {
            autoAlpha: 1,
            y: 0,
            z: 0,
            rotateX: 0,
            duration: gsapMotion.story.cardDuration,
            stagger: cardStagger,
            ease: gsapMotion.ease,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: section, start: "top 79%", once: true },
          });

          if (kind === "categories" || kind === "products") {
            const exitCards = section.querySelectorAll<HTMLElement>(kind === "categories" ? ".directory-category-card" : ".catalog-product-card");
            if (exitCards.length) gsap.to(exitCards, {
              autoAlpha: 0.52,
              y: -24,
              z: -72,
              rotateX: 4,
              stagger: { each: 0.025, from: "end" },
              ease: "none",
              scrollTrigger: { trigger: section, start: "bottom 88%", end: "bottom 28%", scrub: 0.65 },
            });
          }

          const pathway = section.querySelector<HTMLElement>(".solutions-list__pathway");
          if (pathway) gsap.fromTo(pathway, { scaleY: 0, transformOrigin: "top center" }, {
            scaleY: 1,
            duration: gsapMotion.story.pathwayDuration,
            ease: gsapMotion.ease,
            scrollTrigger: { trigger: section, start: "top 72%", once: true },
          });

          if (kind === "faq") {
            const items = section.querySelectorAll<HTMLElement>(".faq-item");
            if (items.length) gsap.fromTo(items, { autoAlpha: 0, y: 16 }, {
              autoAlpha: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.065,
              ease: gsapMotion.ease,
              clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: section, start: "top 80%", once: true },
            });
          }

          if (kind === "process") {
            const connector = section.querySelector<SVGPathElement>("[data-process-connector]");
            if (connector) gsap.fromTo(connector, { strokeDashoffset: 1 }, {
              strokeDashoffset: 0,
              duration: gsapMotion.story.pathwayDuration,
              ease: gsapMotion.ease,
              scrollTrigger: { trigger: section, start: "top 74%", once: true },
            });
            section.querySelectorAll<HTMLElement>(".process-card").forEach((card) => {
              ScrollTrigger.create({
                trigger: card,
                start: "center 58%",
                end: "center 42%",
                toggleClass: { targets: card, className: "process-card--active" },
              });
            });
          }

          if (kind === "equipment-range") {
            const panels = section.querySelectorAll<HTMLElement>(".equipment-range-section__layout > div:last-child");
            if (panels.length) gsap.fromTo(panels, { autoAlpha: 0.55, y: 24, z: -48, transformPerspective: 900 }, {
              autoAlpha: 1,
              y: 0,
              z: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: gsapMotion.ease,
              clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: section, start: "top 78%", once: true },
            });
          }

          if (["services", "process", "cta"].includes(kind ?? "")) {
            gsap.fromTo(section, { clipPath: "inset(9% 0 0 0 round 5px)" }, {
              clipPath: "inset(0% 0 0 0 round 0px)",
              ease: "none",
              scrollTrigger: { trigger: section, start: gsapMotion.story.sectionStart, end: gsapMotion.story.sectionEnd, scrub: gsapMotion.story.sectionScrub },
            });
          }

          if (kind === "faq") gsap.fromTo(section, { clipPath: "inset(3% 0 0 0 round 3px)" }, {
            clipPath: "inset(0% 0 0 0 round 0px)",
            ease: "none",
            scrollTrigger: { trigger: section, start: "top 90%", end: "top 60%", scrub: 0.65 },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-motion-page-hero]").forEach((pageHero) => {
          const timeline = gsap.timeline({ defaults: { ease: gsapMotion.ease } });
          const eyebrow = pageHero.querySelector("[data-page-eyebrow]");
          const heading = pageHero.querySelector("[data-page-heading]");
          const description = pageHero.querySelector("[data-page-description]");
          const actions = pageHero.querySelector("[data-page-actions]");
          if (eyebrow) timeline.from(eyebrow, { autoAlpha: 0, x: -12, duration: gsapMotion.pageHero.eyebrow });
          if (heading) timeline.from(heading, { autoAlpha: 0, y: 16, clipPath: "inset(0 0 12% 0)", duration: gsapMotion.pageHero.heading }, "-=0.16");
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
          gsap.fromTo(targets, { autoAlpha: 0, y: 14 }, {
            autoAlpha: 1,
            y: 0,
            duration: gsapMotion.reveal.duration,
            stagger: gsapMotion.reveal.stagger,
            ease: gsapMotion.ease,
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
          gsap.fromTo(element, { yPercent: 4 }, {
            yPercent: -4,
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
