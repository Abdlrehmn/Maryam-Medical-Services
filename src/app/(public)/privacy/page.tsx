import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/config/site";
import { Breadcrumbs, SectionTitle } from "@/components/shared/page-structure";

export const metadata: Metadata = createPageMetadata("Privacy Information", "How Maryam Medical Services handles information submitted through its inquiry forms.", "/privacy");

const collected = [
  "Name, organization, email address and phone number",
  "Inquiry topic, product, quantity, requirements and message",
  "Submission source path and a salted IP hash used for short-lived rate limiting",
];

export default function PrivacyPage() {
  return <main id="main-content"><section className="section-space"><div className="page-shell"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} /><SectionTitle eyebrow="Privacy information" title={<>Information you share with <em>MMS.</em></>} description="This page describes information submitted through the contact and quotation forms." /><div className="privacy-information"><section><h2>What is collected</h2><ul>{collected.map((item) => <li key={item}>{item}</li>)}</ul><p>Cloudflare Turnstile verifies submissions to reduce spam. Raw IP addresses are not stored in the inquiry or rate-limit records.</p></section><section><h2>Why it is used</h2><p>MMS uses inquiry details to review and respond to questions and quote requests. Supabase stores the inquiry. If email delivery is configured, Resend delivers a notification to the MMS business inbox.</p></section><section><h2>Retention and contact</h2><p>The retention period and a dedicated privacy contact have not yet been confirmed by MMS. These details need to be supplied before production launch.</p></section><p>For questions about a submitted request, use the <Link href="/contact">contact form</Link>.</p></div></div></section></main>;
}
