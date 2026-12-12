# Project memory

## Product intent & audience

- Production-grade marketing/web experience (vite-react) branded "Cubiks", a product around QR links, digital visiting cards, and business profiles.
- Emphasis on polished behavior on large screens and Windows desktops; responsive across mobile through desktop.

## Brand personality & voice

- Beautiful, non-cookie-cutter production design; refinement and performance are priorities.
- Visual identity uses a distinctive infinity icon with cyan/purple accents.

## Visual design & UX direction

- Logo artwork: infinity icon with original cyan/purple colors, unchanged across contexts; logo text color adapts to background via a shared theme-aware logo component.
- **Day/night theming**: light "day" and dark "night" themes via parallel override layers (`theme-light` / `theme-dark`); persisted, defaults to day. Night mode: near-black surfaces with glowing purple/teal accents; logo auto-switches to white-text variant at night.
- **Theme toggle placement**: single toggle in header top-right (next to "Get your QR" on desktop; beside the menu button on mobile). Exactly one instance, smooth animated icon swap.
- Hero is a clean single-column layout (headline, description, two action buttons); no QR showcase, glass phone, proof chips, or orbiting icons. QR/particle cinematic section and floating logo art removed — do not reintroduce scan-line/overlay effects.
- Three product preview cards (QR links, digital visiting card, business profile) use a 3D flip-in entrance on mobile/tablet only; skipped under reduced-motion.
- WhatsApp CTA buttons use green #25D366 with deeper green on hover; teal accent elsewhere.
- Site-wide scroll-reveal motion system (fade/scale/slide alternating/3D flip-in, staggered grids, subtle parallax on header glow, premium easing) — CSS + lightweight scroll handling, no animation libraries.
- Dogstudio-inspired 3D depth layer (library-free): mouse tilt with light glare on cards/Starter Pack panel; hero mouse-parallax glowing orbs. Desktop-mouse only; reduced-motion visitors get a static page.
- **Fixed background 3D QR object**: one single QR-inspired tile, CSS-only, fixed in background at right side; very slow continuous 3D rotation (~46s/turn) plus gentle float. Fully interaction-independent — never tied to scroll, mouse, or clicks. Behind all content, `pointer-events: none`. Theme-aware: purple/teal watermark in day, faint glowing violet at night. Smaller on mobile; static tilted pose under reduced motion. No particles, no extra objects, no flashing.
- **Translucent section bands (updated)**: solid white/dark section backgrounds were made translucent (~85% strength — white bands in services/how-it-works/what-we-do, dark FAQ band, footer) so the fixed QR remains visible behind every section while scrolling. Day: pale violet tint; night: deep near-black tint. Cards/panels on top keep their own solid/frosted backgrounds for readability.
- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias to `src/`.

## Decisions, constraints & rationale

- Logo design, icon, proportions, and colors frozen — only lettering color changes per background.
- No 3D/animation libraries (Three.js/WebGL, GSAP): all motion is lightweight CSS/observer/rAF-based; do not reintroduce dependencies.
- Branding, typography, colours, layout, and content must remain unchanged when adding motion, depth effects, or theming.
- Theming implemented as switchable override layer rather than rewriting component styles; hardcoded white surfaces made theme-aware — both theme layers must respect section-band translucency.
- Background QR animation is explicitly interaction-independent and must remain one object, fixed, behind content, non-blocking — a standing constraint for future edits.
- **Standing constraint**: fixed 3D QR must stay visible behind every section while scrolling; any new section must use translucent backgrounds (with a tint, not fully transparent) so the QR shows through while text stays readable.
- Non-blocking lint warning exists in an existing reveal animation helper (long-standing, tolerated).

## Open questions & assumptions

- Full product purpose and broader target audience still unspecified beyond the QR/visiting-card product framing.
- Whether additional brand assets or logo variants will be needed is unknown.
- Ambiguity: "mobile flip effect" was implemented as a flip-in entrance for product preview cards; tap-to-flip reveal not requested.
- Assumed day-mode default (no `prefers-color-scheme` auto-detection) matches expectations.
- Assumed parallax is only desired on decorative glows/orbs, not content elements; desktop-mouse-only gating for 3D effects matches expectations.
- QR opacity and right-side placement are inferred tuning; the ~85% translucency strength of section bands is also inferred — user may want adjustments.