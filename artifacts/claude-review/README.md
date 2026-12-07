# MMS visual QA and independent review handoff

QA date: 2026-12-08. The production build was served locally at `http://localhost:3101` and rendered in installed Microsoft Edge using Chromium DevTools Protocol automation.

## Browser result

Browser rendering succeeded. Edge was installed at `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`; Chrome was also installed. No Playwright package or cached Playwright browser was present, so QA used the system Edge browser through CDP. The headless Edge session used ANGLE/SwiftShader with WebGL enabled; it reported a live WebGL context on the hero canvas. A separate headful Edge session reported desktop `hover` and `pointer:fine` media support.

The monitor assembly rendered, responded to pointer movement, and remained active while the page scrolled. The observed `data-scene-progress` values advanced from `0` to `0.2514` to `0.6302`, and the canvas retained a live WebGL context. Pointer-position captures are included below.

## Visual evidence

All images and clips below were captured from the current production build on 2026-12-08. They replace no older images; older files under `artifacts/screenshots/` are not part of this review evidence.

### Screenshots

- [Homepage desktop](../qa-visual-2026-12-08/screenshots/homepage-desktop.png)
- [Homepage mobile](../qa-visual-2026-12-08/screenshots/homepage-mobile.png)
- [Hero, pointer left](../qa-visual-2026-12-08/screenshots/hero-pointer-left.png)
- [Hero, pointer right](../qa-visual-2026-12-08/screenshots/hero-pointer-right.png)
- [Homepage categories section](../qa-visual-2026-12-08/screenshots/categories-homepage.png)
- [Categories route](../qa-visual-2026-12-08/screenshots/categories.png)
- [Product catalog](../qa-visual-2026-12-08/screenshots/product-catalog.png)
- [Product detail](../qa-visual-2026-12-08/screenshots/product-detail.png)
- [About](../qa-visual-2026-12-08/screenshots/about.png)
- [Contact](../qa-visual-2026-12-08/screenshots/contact.png)
- [Mobile navigation open](../qa-visual-2026-12-08/screenshots/mobile-navigation-open.png)

### Recordings

- [Hero entry](../qa-visual-2026-12-08/recordings/hero-entry.webm)
- [Hero to categories](../qa-visual-2026-12-08/recordings/hero-to-categories.webm)
- [Categories to products](../qa-visual-2026-12-08/recordings/categories-to-products.webm)
- [Home to products route transition](../qa-visual-2026-12-08/recordings/home-to-products.webm)

The WebM files were decoded by Edge at 1440×1000 and played successfully. Clips were produced from successive screenshots of the live browser viewport, encoded with `MediaRecorder`.

## Animation and interaction findings

- **Hero scene:** The custom R3F monitor assembly rendered with no planet or orbital geometry. Pointer movement changed the assembly orientation, and scroll progress changed the scene composition and camera position. Desktop and mobile both rendered WebGL.
- **Section story:** Hero-to-category and category-to-product scroll sequences were recorded. Product/category/process cards use perspective and Z movement; the hero scene also separates elements and pulls its camera back. Services, FAQ, and CTA use restrained clip masks and sequenced reveals. These latter handoffs are section masks and card depth effects, not continuous travel through one shared 3D camera.
- **Page transitions:** Click navigation passed Home → Products → Autoclave detail → Categories, About → Services → Contact. Browser back returned to Services and forward returned to Contact. The transition layer was hidden again after each route change; direct route loads also worked.
- **Product interaction:** In headful Edge, the fine-pointer media query matched. A pointer event changed the product card tilt variables to `0.68deg` and `0.96deg`; the resulting computed transform included perspective rotation. Product artwork also has hover scale/filter styling.
- **Product gallery:** The detail page contains labeled illustrative placeholder views, not approved product images or gallery controls. There is no gallery selection/transition to verify; adding pretend product views would misrepresent the available content.
- **Mobile:** At 390×844, the page and body measured 390px wide with no horizontal overflow. The hero canvas rendered at 358×320 internal pixels (350×313 CSS pixels) with WebGL active. A touch event opened mobile navigation; the open-menu screenshot is included. Reduced rendering complexity is selected by the scene's max-width media query.
- **Visual impression:** The assembly reads as a medical monitor within a layered architectural frame. Pointer and scroll changes are restrained. The section and page transitions are brief and do not leave the overlay covering the destination.

## Checks and route results

Automated project checks from the implementation pass:

- `npm.cmd run typecheck` — passed.
- `npm.cmd run lint` — passed.
- `npm.cmd run test:theme` — 7 passed.
- `npm.cmd run test:site` — 3 passed.
- `npm.cmd run build` — passed; 49 static routes generated.
- Production HTTP smoke checks — 14 routes returned HTTP 200.
- `git diff --check` — no whitespace errors; Git emitted only line-ending conversion notices.

Browser-level checks for this QA pass:

- Production server started successfully; homepage and the tested route pages returned HTTP 200.
- Instrumented route pass for `/`, `/products`, `/products/autoclave`, `/categories`, `/about`, `/services`, `/contact`, and browser back/forward completed.
- The instrumented full-route pass recorded no failed HTTP responses or uncaught JavaScript exceptions.
- The very first cold browser navigation logged two generic 500 resource errors; the failing URLs were not captured in that first run and the issue did not reproduce in the instrumented route pass.
- Mobile width, WebGL canvas, pointer-driven hero, scroll-linked scene progress, card tilt values, and touch navigation were inspected in the rendered browser.

## Known limits

- No Lighthouse/Core Web Vitals report was collected.
- WebGL failure fallback was not forced in the browser.
- `prefers-reduced-motion` was not successfully exercised in this QA pass; review it separately.
- Product gallery transitions do not exist because the detail gallery is illustrative placeholder content with no product-photo variants.
- Mouse tilt values were inspected through Edge's pointer-capable session and DevTools event input; the automation window was hidden, so a human physical-mouse pass is still useful for subjective feel.
- The initial two cold-load 500 resource messages were not reproduced and remain unexplained.
- No Claude review or independent score has been produced.

## Changed implementation areas

Inspect the full working-tree diff for exact changes. Main implementation files:

- `src/components/3d/hero-scene.tsx`, `src/components/3d/hero-scene-host.tsx` — R3F scene, lazy host, fallback, responsive rendering.
- `src/components/motion/scroll-motion.tsx`, `src/components/motion/route-transition-provider.tsx` — scroll storytelling and App Router transitions.
- `src/features/motion/motion-tokens.ts` — shared timing values.
- `src/components/sections/homepage-sections.tsx`, `src/components/products/product-card.tsx`, `src/components/navigation/public-header.tsx`, `src/components/placeholders/equipment-placeholders.tsx` — content hooks, interactions, navigation, and illustrative assets.
- `src/app/(public)/layout.tsx`, `src/app/(public)/website.css`, `src/app/globals.css`, public route pages, and design-system/theme previews — shared visual system and route refinements.
- `src/config/site.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `package.json`, `package-lock.json` — site metadata/SEO and Three/R3F dependencies.

## Independent Claude review instructions

Provide Claude the repository and complete working-tree diff, this handoff, and the screenshot/recording files above. Ask Claude to act as a strict creative director, 3D frontend engineer, animation specialist, accessibility reviewer, and performance reviewer. Require it to distinguish visual evidence from code-based inference and to call out any checks it cannot reproduce.

Score each area from 0–10 using these weights: visual design/art direction 15%; 3D scene 15%; section transitions 15%; page transitions 10%; choreography 10%; product/category presentation 10%; responsive design 10%; performance 10%; accessibility/functionality 5%. Calculate `sum(score × weight × 10)` for a score out of 100. Request evidence for each score, critical/high findings first, and prioritized actionable fixes. Do not ask for praise, and do not treat this handoff as a Claude approval or score.
