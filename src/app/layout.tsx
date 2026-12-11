import type { Metadata } from "next";
import { defaultTheme } from "@/features/theme/default-theme";
import { themeToStyle } from "@/features/theme/theme-style";
import { allowIndexing, siteName, siteUrl } from "@/config/site";
import "./globals.css";
import "./public-site.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...(allowIndexing ? {} : { robots: { index: false, follow: false } }),
  title: { default: `${siteName} | Medical Equipment & Healthcare Supply`, template: `%s | ${siteName}` },
  description: "Medical equipment, healthcare supplies and procurement support from Maryam Medical Services.",
  openGraph: {
    title: `${siteName} | Medical Equipment & Healthcare Supply`,
    description: "Medical equipment, healthcare supplies and procurement support from Maryam Medical Services.",
    siteName,
    type: "website",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-image"],
    title: `${siteName} | Medical Equipment & Healthcare Supply`,
    description: "Medical equipment, healthcare supplies and procurement support from Maryam Medical Services.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={themeToStyle(defaultTheme)}>
        {children}
      </body>
    </html>
  );
}
