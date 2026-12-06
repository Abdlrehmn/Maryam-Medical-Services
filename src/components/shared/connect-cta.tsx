import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticLink } from "@/components/shared/magnetic-link";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { AnimatedEyebrow } from "@/components/motion/split-text";

export function ConnectCTA({
  className = "",
  label = "Connect with MMS",
  supportingText = "Share the details you have and we can clarify the next step.",
  quoteHref = "/request-quote",
}: {
  className?: string;
  label?: string;
  supportingText?: string;
  quoteHref?: string;
}) {
  return (
    <div className={`connect-cta ${className}`.trim()}>
      <div className="connect-cta__copy"><AnimatedEyebrow className="eyebrow">A clear next step</AnimatedEyebrow><p>{supportingText}</p></div>
      <div className="connect-cta__actions">
        <MagneticLink className="button-primary" href="/contact">{label}<ArrowUpRight aria-hidden="true" size={16} /></MagneticLink>
        <WhatsAppLink className="button-outline connect-cta__whatsapp" message="Hello MMS, I would like to discuss an equipment or healthcare supply requirement.">Chat on WhatsApp</WhatsAppLink>
        <Link className="connect-cta__quote" href={quoteHref}>Prepare a quote request</Link>
      </div>
    </div>
  );
}
