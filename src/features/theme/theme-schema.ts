import { z } from "zod";

const hexColor = z.string().regex(/^#[\da-fA-F]{6}$/, "Use a six-digit hex color.");

const themeColorsSchema = z.object({
  primary: hexColor,
  onPrimary: hexColor,
  secondary: hexColor,
  accent: hexColor,
  onAccent: hexColor,
  background: hexColor,
  surface: hexColor,
  elevatedSurface: hexColor,
  text: hexColor,
  secondaryText: hexColor,
  mutedText: hexColor,
  border: hexColor,
  controlBorder: hexColor,
  focus: hexColor,
  success: hexColor,
  warning: hexColor,
  error: hexColor,
});

const themeConfigShape = z.object({
  mode: z.enum(["light", "dark"]),
  colors: themeColorsSchema,
  typography: z.object({
    displayFamily: z.enum(["editorial", "system"]),
    bodyFamily: z.enum(["system", "humanist"]),
  }),
  radius: z.object({
    control: z.number().min(0).max(24),
    card: z.number().min(0).max(32),
    panel: z.number().min(0).max(40),
  }),
});

function relativeLuminance(hex: string): number {
  const channels = hex.slice(1).match(/.{2}/g)?.map((channel) => parseInt(channel, 16) / 255);
  if (!channels || channels.length !== 3) return 0;

  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(foreground: string, background: string): number {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  return (Math.max(foregroundLuminance, backgroundLuminance) + 0.05)
    / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
}

const contrastPairs = [
  ["onPrimary", "primary", 4.5],
  ["onAccent", "accent", 4.5],
  ["text", "background", 4.5],
  ["text", "surface", 4.5],
  ["text", "elevatedSurface", 4.5],
  ["secondaryText", "background", 4.5],
  ["secondaryText", "surface", 4.5],
  ["mutedText", "background", 4.5],
  ["mutedText", "surface", 4.5],
  ["controlBorder", "background", 3],
  ["controlBorder", "surface", 3],
  ["success", "surface", 4.5],
  ["warning", "surface", 4.5],
  ["error", "surface", 4.5],
  ["focus", "background", 3],
  ["focus", "surface", 3],
] as const;

export const themeConfigSchema = themeConfigShape.superRefine((theme, context) => {
  for (const [foregroundToken, backgroundToken, minimum] of contrastPairs) {
    if (contrastRatio(theme.colors[foregroundToken], theme.colors[backgroundToken]) < minimum) {
      context.addIssue({
        code: "custom",
        path: ["colors", foregroundToken],
        message: `${foregroundToken} must have at least ${minimum}:1 contrast against ${backgroundToken}.`,
      });
    }
  }
});

export type ThemeConfig = z.infer<typeof themeConfigSchema>;

export function parseThemeConfig(value: unknown): ThemeConfig | null {
  const result = themeConfigSchema.safeParse(value);
  return result.success ? result.data : null;
}
