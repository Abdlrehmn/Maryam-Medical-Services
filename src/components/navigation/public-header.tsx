"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { categories } from "@/features/catalog/catalog-data";
import { motionDuration, motionEase } from "@/features/motion/motion-tokens";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";

const primaryLinks = [
  ["Services", "/services"],
  ["About", "/about"],
  ["Brands", "/brands"],
  ["Contact", "/contact"],
] as const;

function pathMatches(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function productRouteIsActive(pathname: string) {
  return ["/products", "/refurbished-equipment", "/parts-accessories"].some((path) => pathMatches(pathname, path));
}

export function PublicHeader() {
  const pathname = usePathname();
  const [desktopMenu, setDesktopMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileCategories, setMobileCategories] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const categoryMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 12));

  useEffect(() => {
    if (!mobileMenu) return;
    mobilePanelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
        setMobileCategories(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenu]);

  function closeMobileNavigation() {
    setMobileMenu(false);
    setMobileCategories(false);
  }

  function closeDesktopNavigation() {
    setDesktopMenu(false);
  }

  const categoriesActive = pathMatches(pathname, "/categories");

  return (
    <>
      <motion.header animate={{ opacity: 1, y: 0 }} className={`public-site-header${scrolled ? " public-site-header--scrolled" : ""}`} initial={false} transition={{ duration: motionDuration.reveal, ease: motionEase.enter }}>
        <div className="public-site-header__inner page-shell">
          <BrandLogo className="public-site-header__brand" onClick={closeDesktopNavigation} />
          <nav aria-label="Primary navigation" className="public-site-nav">
            <DesktopLink href="/" label="Home" active={pathname === "/"} onClick={closeDesktopNavigation} />
            <DesktopLink href="/products" label="Products" active={productRouteIsActive(pathname)} onClick={closeDesktopNavigation} />
            <div className="public-site-nav__menu" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDesktopMenu(false); }} onKeyDown={(event) => { if (event.key === "Escape") { setDesktopMenu(false); categoryMenuButtonRef.current?.focus(); } }}>
              <button aria-controls="category-mega-menu" aria-current={categoriesActive ? "page" : undefined} aria-expanded={desktopMenu} aria-haspopup="true" className={categoriesActive ? "is-active" : ""} onClick={() => setDesktopMenu((open) => !open)} ref={categoryMenuButtonRef} type="button">
                Categories <ChevronDown aria-hidden="true" size={14} />
                {categoriesActive && <motion.span className="public-site-nav__indicator" layoutId="mms-active-nav" transition={{ duration: motionDuration.quick, ease: motionEase.standard }} />}
              </button>
              <AnimatePresence>
                {desktopMenu && <motion.div animate={{ opacity: 1, y: 0 }} className="category-mega-menu" exit={{ opacity: 0, y: 8 }} id="category-mega-menu" initial={{ opacity: 0, y: 8 }} transition={{ duration: motionDuration.quick, ease: motionEase.enter }}>
                  <div className="category-mega-menu__intro"><p className="eyebrow">Browse by care setting</p><h2>Equipment categories</h2><p>Examples are illustrative. Confirm product details and availability with MMS.</p><Link href="/categories" onClick={() => setDesktopMenu(false)}>All categories <ArrowRight aria-hidden="true" size={15} /></Link></div>
                  <div className="category-mega-menu__links">{categories.map((category, index) => <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 8 }} key={category.slug} transition={{ delay: Math.min(index, 7) * 0.045, duration: motionDuration.quick, ease: motionEase.enter }}><Link href={`/categories/${category.slug}`} onClick={() => setDesktopMenu(false)}>{category.name}<ArrowRight aria-hidden="true" size={13} /></Link></motion.div>)}</div>
                </motion.div>}
              </AnimatePresence>
            </div>
            {primaryLinks.map(([label, href]) => <DesktopLink active={pathMatches(pathname, href)} href={href} key={href} label={label} onClick={closeDesktopNavigation} />)}
          </nav>
          <div className="public-site-header__actions">
            <Link aria-label="Search equipment" className="public-site-header__search" href="/products" onClick={closeDesktopNavigation}><Search aria-hidden="true" size={18} /></Link>
            <WhatsAppLink ariaLabel="Chat with MMS on WhatsApp" className="public-site-header__whatsapp" icon={false}>WhatsApp</WhatsAppLink>
            <Link aria-current={pathMatches(pathname, "/request-quote") ? "page" : undefined} className={`button-primary public-site-header__quote${pathMatches(pathname, "/request-quote") ? " is-active" : ""}`} href="/request-quote" onClick={closeDesktopNavigation}>Request a quote <ArrowRight aria-hidden="true" size={15} /></Link>
          </div>
          <Link aria-current={pathMatches(pathname, "/request-quote") ? "page" : undefined} className="public-site-header__mobile-quote" href="/request-quote" onClick={closeMobileNavigation}>Request a quote <ArrowRight aria-hidden="true" size={14} /></Link>
          <button aria-controls="mobile-site-navigation" aria-expanded={mobileMenu} aria-label={mobileMenu ? "Close navigation" : "Open navigation"} className="public-site-header__toggle" onClick={() => setMobileMenu((open) => !open)} ref={menuButtonRef} type="button">{mobileMenu ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}</button>
        </div>
        <AnimatePresence initial={false}>
          {mobileMenu && <motion.div animate={{ height: "auto", opacity: 1 }} className="mobile-site-panel" exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }} id="mobile-site-navigation" ref={mobilePanelRef} transition={{ duration: motionDuration.standard, ease: motionEase.enter }}>
            <nav aria-label="Mobile navigation" className="mobile-site-panel__nav">
              <MobileLink active={pathname === "/"} href="/" label="Home" onClick={closeMobileNavigation} />
              <MobileLink active={productRouteIsActive(pathname)} href="/products" label="All products" onClick={closeMobileNavigation} />
              <button aria-controls="mobile-category-links" aria-current={categoriesActive ? "page" : undefined} aria-expanded={mobileCategories} className={categoriesActive ? "is-active" : ""} onClick={() => setMobileCategories((open) => !open)} type="button">Categories <ChevronDown aria-hidden="true" size={16} /></button>
              <AnimatePresence initial={false}>{mobileCategories && <motion.div animate={{ height: "auto", opacity: 1 }} className="mobile-site-panel__subnav" exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }} id="mobile-category-links" transition={{ duration: motionDuration.quick }}>
                {categories.map((category, index) => <motion.div animate={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: 8 }} key={category.slug} transition={{ delay: Math.min(index, 5) * 0.025 }}><MobileLink active={pathname === `/categories/${category.slug}`} href={`/categories/${category.slug}`} label={category.name} onClick={closeMobileNavigation} /></motion.div>)}
                <MobileLink active={pathname === "/categories"} href="/categories" label="View all categories" onClick={closeMobileNavigation} />
              </motion.div>}</AnimatePresence>
              {primaryLinks.map(([label, href]) => <MobileLink active={pathMatches(pathname, href)} href={href} key={href} label={label} onClick={closeMobileNavigation} />)}
              <MobileLink active={pathMatches(pathname, "/faq")} href="/faq" label="FAQs" onClick={closeMobileNavigation} />
              <MobileLink active={pathMatches(pathname, "/request-quote")} href="/request-quote" label="Request a quote" onClick={closeMobileNavigation} />
              <WhatsAppLink ariaLabel="Chat with MMS on WhatsApp" className="mobile-site-panel__whatsapp" onClick={closeMobileNavigation}>Chat with MMS</WhatsAppLink>
              <Link className="button-primary mobile-site-panel__contact" href="/contact" onClick={closeMobileNavigation}>Connect with MMS <ArrowRight aria-hidden="true" size={15} /></Link>
            </nav>
          </motion.div>}
        </AnimatePresence>
      </motion.header>
      <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    </>
  );
}

function DesktopLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick: () => void }) {
  return <Link aria-current={active ? "page" : undefined} className={active ? "is-active" : ""} href={href} onClick={onClick}>{label}{active && <motion.span className="public-site-nav__indicator" layoutId="mms-active-nav" transition={{ duration: motionDuration.quick, ease: motionEase.standard }} />}</Link>;
}

function MobileLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick: () => void }) {
  return <Link aria-current={active ? "page" : undefined} className={active ? "is-active" : ""} href={href} onClick={onClick}>{label}{active && <motion.span className="mobile-site-panel__indicator" layoutId="mms-mobile-active-nav" transition={{ duration: motionDuration.quick, ease: motionEase.standard }} />}</Link>;
}
