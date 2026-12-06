import type { CSSProperties } from "react";
import { defaultTheme } from "./default-theme";
import { parseThemeConfig, type ThemeConfig } from "./theme-schema";

const displayFamilies = {
  editorial: 'Georgia, "Times New Roman", serif',
  system: '"Segoe UI", Arial, sans-serif',
} as const;

const bodyFamilies = {
  system: '"Segoe UI", Arial, sans-serif',
  humanist: '"Trebuchet MS", Arial, sans-serif',
} as const;

export function resolveTheme(theme: unknown): ThemeConfig {
  return parseThemeConfig(theme) ?? defaultTheme;
}

export function themeToStyle(theme: unknown): CSSProperties {
  const resolved = resolveTheme(theme);
  const { colors, radius, typography } = resolved;

  return {
    colorScheme: resolved.mode,
    "--color-primary": colors.primary,
    "--color-on-primary": colors.onPrimary,
    "--color-secondary": colors.secondary,
    "--color-accent": colors.accent,
    "--color-on-accent": colors.onAccent,
    "--color-background": colors.background,
    "--color-surface": colors.surface,
    "--color-elevated-surface": colors.elevatedSurface,
    "--color-text": colors.text,
    "--color-secondary-text": colors.secondaryText,
    "--color-muted-text": colors.mutedText,
    "--color-border": colors.border,
    "--color-control-border": colors.controlBorder,
    "--color-focus": colors.focus,
    "--color-success": colors.success,
    "--color-warning": colors.warning,
    "--color-error": colors.error,
    "--font-display": displayFamilies[typography.displayFamily],
    "--font-body": bodyFamilies[typography.bodyFamily],
    "--radius-control": `${radius.control}px`,
    "--radius-card": `${radius.card}px`,
    "--radius-panel": `${radius.panel}px`,
  } as CSSProperties;
}
