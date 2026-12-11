import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { createPageMetadata } from "@/config/site";
import { InquiryForm } from "@/components/inquiries/inquiry-form";
import { InquiryBand, PageHero } from "@/components/shared/page-structure";
import { CategoryImagePlaceholder } from "@/components/placeholders/equipment-placeholders";
import { whatsappUrl } from "@/config/site";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";

export const metadata: Metadata = createPageMetadata("Contact MMS", "Send Maryam Medical Services a question about equipment, parts, services or a quotation.", "/contact");

const contactChannels = [
  { icon: Phone, label: "Phone", value: "Contact number to be confirmed" },
  { icon: Mail, label: "Email", value: "Business email to be confirmed" },
  { icon: MapPin, label: "Address", value: "Business address to be confirmed" },
  { icon: Clock3, label: "Business hours", value: "Hours to be confirmed" },
];

export default function ContactPage() {
  return <main id="main-content"><PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} description="Prepare a question about equipment, parts, services or a quotation. Verified phone, email and address details will be added when MMS supplies them." eyebrow="Contact Maryam Medical Services" title={<>Let&apos;s discuss your <em>requirement.</em></>} visual={<CategoryImagePlaceholder category={{ name: "Contact and inquiry", glyph: "medical" }} />} /><section className="contact-page-section section-space"><div className="page-shell contact-page-section__layout"><aside className="contact-details-panel"><p className="eyebrow">Business contact details</p><h2>Verified channels will appear <em>here.</em></h2><div className="contact-channel-list">{contactChannels.map(({ icon: Icon, label, value }) => <div key={label}><Icon aria-hidden="true" size={18} /><span><strong>{label}</strong><small>{value}</small></span></div>)}</div>{whatsappUrl ? <div className="contact-whatsapp-placeholder"><MessageCircle aria-hidden="true" size={18} /><span><strong>WhatsApp</strong><small><WhatsAppLink ariaLabel="Open WhatsApp chat with MMS" className="contact-whatsapp-link">Chat with MMS</WhatsAppLink></small></span></div> : <div className="contact-whatsapp-placeholder"><MessageCircle aria-hidden="true" size={18} /><span><strong>WhatsApp</strong><small>WhatsApp contact will appear when MMS configures its business number.</small></span></div>}<div aria-label="Map placeholder; business location has not been supplied" className="contact-map-placeholder" role="img"><MapPin aria-hidden="true" size={25} /><span>Location map placeholder</span><small>Business address not provided</small></div></aside><div className="contact-form-panel"><p className="eyebrow">Contact inquiry</p><h2>What would you like to <em>ask?</em></h2><p>Share your question and MMS will use the information to respond. See the <Link href="/privacy">privacy details</Link>.</p><InquiryForm variant="contact" /></div></div></section><InquiryBand href="/request-quote" label="Prepare a quote request" title="Need a quotation instead?" description="Use the quote form to organize product, quantity and facility details." /></main>;
}
