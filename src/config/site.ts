import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://maryam-medical-services.vercel.app";

function resolveSiteUrl(): URL | undefined {
  if (!configuredSiteUrl) return undefined;

  try {
    return new URL(configuredSiteUrl);
  } catch {
    return undefined;
  }
}

export const siteUrl = resolveSiteUrl() ?? new URL("https://maryam-medical-services.vercel.app");
export const siteName = "Maryam Medical Services";

export function resolveWhatsAppUrl(
  configuredNumberValue = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  configuredUrl = process.env.NEXT_PUBLIC_MMS_WHATSAPP_URL,
): URL | undefined {
  const configuredNumber = configuredNumberValue?.replace(/\D/g, "");
  if (configuredNumber && /^\d{7,15}$/.test(configuredNumber)) {
    return new URL(`https://wa.me/${configuredNumber}`);
  }

  // Continue to honor the existing URL setting until the number setting is configured.
  if (!configuredUrl) return undefined;
  try {
    const url = new URL(configuredUrl);
    return url.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(url.hostname) ? url : undefined;
  } catch {
    return undefined;
  }
}

export const whatsappUrl = resolveWhatsAppUrl();

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: { title, description, siteName, type: "website", ...(siteUrl ? { url: new URL(path, siteUrl) } : {}) },
    twitter: { card: "summary", title, description },
  };
}
