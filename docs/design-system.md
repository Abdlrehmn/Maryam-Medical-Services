# MMS Design System

This document records the Phase 02 identity and implementation conventions for Maryam Medical Services. The wordmark and palette are provisional brand defaults. The colors, type presets, and radius values are consumed through semantic CSS variables so an authorized theme service can override them in a later phase.

The public supplier homepage lives at `/`. This internal design-system preview remains available at `/design-system`.

## Brand idea

**Care, with clarity.** The identity balances a dependable medical supplier's precision with a calm, human tone. It uses editorial display typography, considered whitespace, a measured green palette, and crisp system UI text. Avoid generic hospital symbols, medical crosses, glowing gradients, and ornamental clutter.

The original provisional mark is an abstract M built from three confident strokes with two leaf-like forms. It is not a certification or medical accreditation. Replace it with approved company artwork if provided later.

## Palette and semantic roles

| Token | Default | Intended role |
| --- | --- | --- |
| `--color-primary` | `#163B35` | Brand anchors, primary actions, dark panels |
| `--color-secondary` | `#70A99A` | Secondary actions, supporting emphasis |
| `--color-accent` | `#A9C5B7` | Soft accent surfaces and secondary button fill |
| `--color-background` | `#F4F6F1` | Warm, quiet page canvas |
| `--color-text` | `#24332E` | Main text |
| `--color-on-primary` | `#FFFFFF` | Text on primary surfaces |
| `--color-on-accent` | `#163B35` | Text on accent surfaces |
| `--color-control-border` | `#7D8E85` | Control boundary with at least 3:1 non-text contrast |

Additional semantic tokens cover surface/elevated surface, secondary/muted text, decorative borders, focus, success, warning, and error. Muted text is darkened slightly from the selected palette direction to retain at least 4.5:1 contrast on the canvas. Interactive control boundaries use a separate darker token to retain at least 3:1 non-text contrast. Do not introduce literal brand hex values in component styles. Palette examples in the theme preview are data fixtures, not component styling.

## Typography

- Display: local editorial serif stack (`Georgia`, `Times New Roman`, serif).
- Body and controls: local system sans stack (`Segoe UI`, Arial, sans-serif).
- Secondary humanist system preset: `Trebuchet MS`, Arial, sans-serif.
- H1: responsive 58–104 px display size, tight leading, regular weight.
- H2: responsive 36–54 px display size.
- H3/component headings: display face, regular weight.
- Body: 14–17 px with approximately 1.7–1.85 line height for explanatory copy.
- Labels and captions: 9–12 px, stronger weight, restrained tracking; never shrink essential instructions to caption size.
- Buttons/navigation: 11–13 px, semibold.

System fonts avoid external font requests and license uncertainty. Keep text zoomable; use `clamp()` for display scale rather than fixed viewport-dependent sizing.

## Tokens and runtime themes

1. `default-theme.ts` contains typed MMS defaults.
2. `theme-schema.ts` validates serialized theme values with Zod. Colors accept only six-digit hex strings and key text/status pairings must meet WCAG AA contrast thresholds. Font settings are enums mapped to local stacks, avoiding arbitrary CSS injection. Radii are bounded numbers.
3. `theme-style.ts` resolves invalid/missing input to defaults, then emits the CSS custom properties that components consume.
4. The root layout applies the default theme. A scoped inline token set can override it at runtime; the theme preview demonstrates in-memory palette changes only.

No database persistence, authorization, or saved draft behavior exists in this phase. Those belong to the admin/CMS and backend phases.

Tokens also define spacing (`4–128 px`), content width (`1280 px`), fluid gutters, responsive breakpoints (`1020`, `760`, `460 px`), control/card/panel radii, restrained shadows, transition timing, and layer indices. Prefer semantic tokens and fluid values over arbitrary one-off measurements.

## UI foundations

Available primitives live in `src/components/ui/`:

- Buttons: primary, secondary, outline, quiet, danger; small, medium, and large sizes; disabled and icon-only variants.
- Form controls: labeled field wrapper, input, textarea, select, and checkbox, including invalid and hint states.
- Surfaces: card, container, section heading, badge, divider, breadcrumb, loading, empty, and error states.
- Dialog: native modal dialog behavior with a labelled title, description, close action, and Escape handling.

Use semantic HTML, visible focus, explicit accessible names, associated labels, and status text/icons in addition to color. Keep variants predictable and avoid duplicate style strings. Add controls only when a real flow needs them.

## Layout, responsive behavior, and motion

- Content is centered with a `1280 px` maximum and fluid side gutters.
- Use a mobile-first layout: 460 px small phone, 760 px tablet/large phone, and 1020 px laptop/tablet breakpoint boundaries; wider layouts are fluid.
- Grid columns collapse at narrower widths. Navigation adapts for mobile, controls remain touch-friendly, and content wraps rather than causing horizontal overflow.
- Public and future admin surfaces share tokens. Admin screens may use denser layout but should retain the same type, focus, color, and control language.
- The navigation links collapse into a keyboard-operable mobile menu at the small-screen breakpoint.
- Public-page motion uses centralized Motion and GSAP timings/easing in `src/features/motion/motion-tokens.ts`. Motion handles React UI state, navigation, accordions and layout feedback; GSAP 3.15.1 with ScrollTrigger handles the homepage sequence, editorial headings, image masks, section rules and restrained scroll parallax. `src/components/motion/scroll-motion.tsx` dynamically loads GSAP, scopes selectors to the current route, and reverts its media context when that route unmounts.
- Reusable text treatments live in `src/components/motion/split-text.tsx`; `Reveal` has rise, soft, image, directional, blur, scale and wipe variants. Use split characters only for short labels. Keep body copy readable as continuous text, and use one animation system per element.
- The homepage hero uses a sequenced GSAP timeline for the eyebrow, masked headline lines, supporting copy, actions and original SVG context illustration. Page heroes use a shorter editorial sequence; product titles support word or character reveals. Shared section headings reveal as a group, and supporting illustrations use clipped entrances with a light ScrollTrigger parallax on non-small screens.
- Card tilt is pointer-driven with requestAnimationFrame and CSS custom properties, only on fine-pointer desktop screens; native cursor behavior remains for text inputs. Route transitions and UI feedback use Motion. Scroll remains native: Lenis is not included because it would add a second scroll system, and Three.js/React Three Fiber are not included because this frontend uses original environment illustrations and has no approved equipment imagery. No sections are pinned or forced into horizontal scrolling.
- Motion effects are skipped or simplified under `prefers-reduced-motion`; GSAP is not downloaded for users who already request reduced motion. Touch layouts omit tilt and parallax. Product images remain CSS/Lucide placeholders until approved MMS assets are supplied.
- Public navigation uses `aria-current="page"` on the active route, including nested product and category URLs. The mobile menu preserves Escape dismissal, focus return, active state, and a scrollable category list.
- Buttons share primary, secondary, outline, ghost, WhatsApp, icon, and large CTA visual conventions in `src/app/(public)/website.css`. Use visible `:focus-visible` treatment and preserve the shared press/hover feedback; magnetic movement is reserved for selected prominent CTAs.
- The fine-pointer desktop cursor is an additive visual layer and never hides the browser cursor. It is disabled for touch, narrow layouts, and reduced-motion preferences. Do not use cursor state as the only interaction cue.
- WhatsApp links use `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only, international country code, no plus sign). When absent or invalid, WhatsApp actions stay hidden and the contact page shows a configuration note. Do not commit or invent the business number. `NEXT_PUBLIC_MMS_WHATSAPP_URL` remains as a backward-compatible optional HTTPS setting.
- Supporting healthcare-environment illustrations are centralized in `src/features/media/supporting-images.ts` and rendered as original inline SVG architecture through `SupportingImage`, with descriptive alternative text and responsive framing. They are self-contained, carry no external image request, and are separate from product/gallery data.
- The separate `/design-system` route includes an interactive motion language preview without replacing its brand or component reference content.
- Smooth scrolling and nonessential transitions are disabled under `prefers-reduced-motion: reduce`; reduced motion also disables the cursor and magnetic effect. Keep touch targets usable and preserve native link/button behavior.

## Accessibility and verification

Target WCAG 2.2 AA principles: meaningful heading order, semantic landmarks, keyboard operation, visible focus, associated labels, explicit button names, reduced motion, and status labels that do not rely on color alone. Confirm contrast for any administrator-supplied theme before publishing in the future editor; Phase 02's Zod validation checks format and safe configuration, not contrast ratios.

Review the design at 390 px, 768 px, and 1440 px widths. Automated lint, TypeScript, and production build checks are part of Phase 02 acceptance; a browser-based visual review should be recorded separately when a browser tool is available.
