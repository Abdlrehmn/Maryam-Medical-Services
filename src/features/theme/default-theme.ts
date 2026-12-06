import type { ThemeConfig } from "./theme-schema";

export const defaultTheme = {
  mode: "light",
  colors: {
    primary: "#163B35",
    onPrimary: "#FFFFFF",
    secondary: "#70A99A",
    accent: "#A9C5B7",
    onAccent: "#163B35",
    background: "#F4F6F1",
    surface: "#FFFFFF",
    elevatedSurface: "#FFFFFF",
    text: "#24332E",
    secondaryText: "#52645D",
    mutedText: "#5F7068",
    border: "#DCE5DF",
    controlBorder: "#7D8E85",
    focus: "#2D7466",
    success: "#2D705A",
    warning: "#8A5A17",
    error: "#A43D3D",
  },
  typography: {
    displayFamily: "editorial",
    bodyFamily: "system",
  },
  radius: {
    control: 10,
    card: 18,
    panel: 24,
  },
} satisfies ThemeConfig;
