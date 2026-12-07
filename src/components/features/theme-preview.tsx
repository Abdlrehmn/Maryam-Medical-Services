"use client";

import { Check, RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Card, SectionHeading } from "@/components/ui/surfaces";
import { Button } from "@/components/ui/button";
import { defaultTheme } from "@/features/theme/default-theme";
import { parseThemeConfig } from "@/features/theme/theme-schema";
import { themeToStyle } from "@/features/theme/theme-style";

const paletteOptions = [
  { name: "Deep green", primary: "#163B35", secondary: "#70A99A", accent: "#A9C5B7", background: "#F4F6F1", text: "#24332E" },
  { name: "Forest", primary: "#23483D", secondary: "#83A98E", accent: "#C1D1B8", background: "#F5F6F0", text: "#26352E" },
  { name: "Coastal", primary: "#244744", secondary: "#83AAA2", accent: "#C0D5C9", background: "#F2F6F4", text: "#253633" },
];

export function ThemePreview() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const palette = paletteOptions[paletteIndex];
  const theme = useMemo(() => ({
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      primary: palette.primary,
      secondary: palette.secondary,
      accent: palette.accent,
      background: palette.background,
      text: palette.text,
    },
  }), [palette]);
  const validatedTheme = parseThemeConfig(theme);

  function reset() {
    setPaletteIndex(0);
    setFeedback("Default MMS theme restored.");
  }

  function publishPreview() {
    setFeedback(`${palette.name} preview is active for this page only.`);
  }

  return (
    <section aria-labelledby="theme-preview-heading" className="theme-preview" id="tokens" style={themeToStyle(validatedTheme)}>
      <div className="theme-preview__topline">
        <span className="eyebrow"><Sparkles aria-hidden="true" size={14} /> Runtime theme foundation</span>
        <span className="theme-preview__note">Local preview · not saved</span>
      </div>
      <div className="theme-preview__layout">
        <div className="theme-preview__controls">
          <SectionHeading id="theme-preview-heading" eyebrow="Theme workshop" title="Same tokens. Flexible palette." description="This in-memory preview demonstrates how the future theme editor can change the visual system without editing component styles. Changes are not saved." />
          <fieldset className="palette-options">
            <legend>Choose a preview palette</legend>
            {paletteOptions.map((option, index) => (
              <label className={`palette-option${paletteIndex === index ? " palette-option--active" : ""}`} key={option.name}>
                <input checked={paletteIndex === index} name="theme-palette" onChange={() => { setPaletteIndex(index); setFeedback(""); }} type="radio" value={option.name} />
                <span aria-hidden="true" className="palette-option__swatches">
                  {[option.primary, option.secondary, option.accent, option.background].map((color) => <span key={color} style={{ backgroundColor: color }} />)}
                </span>
                <span className="palette-option__name">{option.name}</span>
                {paletteIndex === index && <Check aria-hidden="true" className="palette-option__check" size={16} />}
              </label>
            ))}
          </fieldset>
          <div className="theme-preview__actions">
            <Button onClick={publishPreview} size="sm" type="button">Preview theme</Button>
            <Button onClick={reset} size="sm" type="button" variant="outline"><RotateCcw aria-hidden="true" size={15} /> Restore default</Button>
          </div>
          <p aria-live="polite" className="sr-only">{feedback}</p>
          <p className="theme-preview__disclaimer">Phase 02 foundation only. Persistent drafts and publishing arrive with the admin system in Phase 06.</p>
        </div>
        <div className="theme-preview__sample">
          <div className="theme-preview__sample-header"><span>Preview surface</span><span className="theme-preview__sample-indicator"><span /> Live tokens</span></div>
          <Card className="theme-product-card">
            <div className="theme-product-card__image" aria-label="Abstract medical equipment illustration" role="img">
              <span className="theme-product-card__frame theme-product-card__frame--outer" />
              <span className="theme-product-card__frame theme-product-card__frame--inner" />
              <div className="theme-product-card__device"><span /><span /><span /></div>
              <span className="theme-product-card__image-caption">CARE, CONSIDERED</span>
            </div>
            <div className="theme-product-card__content">
              <div className="theme-product-card__meta"><span>MONITORING</span><Badge tone="success">Available</Badge></div>
              <h3>Clarity in every detail.</h3>
              <p>Thoughtfully selected equipment for the people who care for others.</p>
              <a className="button button--secondary button--sm" href="#components">Explore components <span aria-hidden="true">↗</span></a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
