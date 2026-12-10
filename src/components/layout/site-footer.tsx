import Link from "next/link";
import * as motion from "motion/react-client";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItemVariants } from "@/features/motion/motion-tokens";

const footerGroups = [
  { title: "Explore", links: [["All products", "/products"], ["Categories", "/categories"], ["Refurbished equipment", "/refurbished-equipment"], ["Parts & accessories", "/parts-accessories"]] },
  { title: "MMS", links: [["About", "/about"], ["Services", "/services"], ["Brands", "/brands"], ["FAQs", "/faq"]] },
  { title: "Get in touch", links: [["Contact", "/contact"], ["Request a quote", "/request-quote"]] },
];

export function SiteFooter() {
  return (
    <footer className="public-site-footer">
      <StaggerGroup className="page-shell public-site-footer__main">
        <motion.div className="public-site-footer__identity" variants={staggerItemVariants}><BrandLogo inverse /><p>Medical equipment and healthcare supply, with requirements discussed clearly and product details confirmed before procurement.</p><span>Contact details to be confirmed by MMS.</span></motion.div>
        {footerGroups.map((group) => <motion.nav aria-label={group.title} className="public-site-footer__group" key={group.title} variants={staggerItemVariants}><h2>{group.title}</h2>{group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}{group.title === "Get in touch" && <WhatsAppLink className="public-site-footer__whatsapp" icon={false}>WhatsApp</WhatsAppLink>}</motion.nav>)}
      </StaggerGroup>
      <div className="page-shell public-site-footer__bottom"><span>© {new Date().getFullYear()} Maryam Medical Services</span><span>Sample catalog content is illustrative; inventory and specifications require confirmation.</span><Link href="/request-quote">Prepare an inquiry <ArrowUpRight aria-hidden="true" size={14} /></Link></div>
    </footer>
  );
}
