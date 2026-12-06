import type { Metadata } from "next";
import { defaultTheme } from "@/features/theme/default-theme";
import { themeToStyle } from "@/features/theme/theme-style";
import "./globals.css";
import "./public-site.css";

export const metadata: Metadata = {
  title: "MMS | Maryam Medical Services",
  description: "Medical equipment, healthcare supplies and procurement support from Maryam Medical Services.",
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
