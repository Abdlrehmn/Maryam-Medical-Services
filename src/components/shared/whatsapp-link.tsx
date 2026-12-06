import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { whatsappUrl } from "@/config/site";

const defaultMessage = "Hello MMS, I would like to inquire about your medical equipment and services.";

export function WhatsAppLink({
  children = "Chat with MMS",
  className = "",
  message = defaultMessage,
  icon = true,
  ariaLabel,
  onClick,
}: {
  children?: ReactNode;
  className?: string;
  message?: string;
  icon?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  if (!whatsappUrl) return null;
  const url = new URL(whatsappUrl.toString());
  url.searchParams.set("text", message);

  return (
    <a aria-label={ariaLabel} className={className} href={url.toString()} onClick={onClick} rel="noreferrer noopener" target="_blank">
      {icon && <span aria-hidden="true" className="whatsapp-link__icon"><MessageCircle size={18} strokeWidth={1.8} /><Phone size={9} strokeWidth={2.2} /></span>}
      {children}
    </a>
  );
}

export function FloatingWhatsApp() {
  return <WhatsAppLink aria-label="Chat with MMS on WhatsApp" className="floating-whatsapp" />;
}
