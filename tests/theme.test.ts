import assert from "node:assert/strict";
import test from "node:test";
import { defaultTheme } from "../src/features/theme/default-theme";
import { parseThemeConfig } from "../src/features/theme/theme-schema";
import { resolveTheme, themeToStyle } from "../src/features/theme/theme-style";

test("default MMS theme satisfies the runtime theme schema", () => {
  assert.deepEqual(parseThemeConfig(defaultTheme), defaultTheme);
});

test("invalid color values are rejected", () => {
  const invalidTheme = {
    ...defaultTheme,
    colors: { ...defaultTheme.colors, primary: "var(--unsafe-value)" },
  };

  assert.equal(parseThemeConfig(invalidTheme), null);
});

test("invalid theme values safely fall back to MMS defaults", () => {
  assert.deepEqual(resolveTheme({ mode: "light", colors: { primary: "red" } }), defaultTheme);
});

test("valid runtime overrides become semantic CSS properties", () => {
  const override = {
    ...defaultTheme,
    colors: { ...defaultTheme.colors, primary: "#254A42" },
  };
  const style = themeToStyle(override) as Record<string, string>;

  assert.equal(style["--color-primary"], "#254A42");
  assert.equal(style["--font-display"], 'Georgia, "Times New Roman", serif');
  assert.equal(style["--radius-card"], "18px");
});

test("unbounded shape settings are rejected", () => {
  const invalidTheme = {
    ...defaultTheme,
    radius: { ...defaultTheme.radius, panel: 1000 },
  };

  assert.equal(parseThemeConfig(invalidTheme), null);
});

test("low-contrast text colors are rejected", () => {
  const invalidTheme = {
    ...defaultTheme,
    colors: { ...defaultTheme.colors, mutedText: "#A9C5B7" },
  };

  assert.equal(parseThemeConfig(invalidTheme), null);
});

test("low-contrast form control boundaries are rejected", () => {
  const invalidTheme = {
    ...defaultTheme,
    colors: { ...defaultTheme.colors, controlBorder: "#DCE5DF" },
  };

  assert.equal(parseThemeConfig(invalidTheme), null);
});
