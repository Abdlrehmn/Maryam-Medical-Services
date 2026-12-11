import type { Metadata } from "next";

const fallbackSiteUrl = "https://maryam-medical-services.vercel.app";

function resolveSiteUrl(): URL {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || fallbackSiteUrl);
  } catch {
    return new URL(fallbackSiteUrl);
  }
}

export const siteUrl = resolveSiteUrl();
export const siteName = "Maryam Medical Services";

// Search engines are blocked until NEXT_PUBLIC_ALLOW_INDEXING=true is set (do this at launch).
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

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
    alternates: { canonical: path },
    openGraph: { title, description, siteName, type: "website", url: new URL(path, siteUrl), images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteName }] },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
  };
}
