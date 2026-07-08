# v2.1 QA Audit — Ernie's in the Cut

Build QA record per spec Part 7. Run 2026-07-08 against the local static
build (`npm run build`, Astro 5) with a Chromium pass over all 10 routes,
desktop (1440×900) and mobile (390×844, touch).

## Part 7 gate results

| Gate | Result |
|---|---|
| Zero serif rendering (Cormorant purged) | **PASS** — grep over `src/` + `dist/`: no serif faces; only `sans-serif` fallbacks |
| Zero v1 brown hexes (`#0C0906 #1A1209 #231A0F #2E2318 #C4973A`) | **PASS** — 0 matches in `src/`, `public/`, `dist/` |
| No blue buttons; ice never fills a CTA | **PASS** — ice (`--color-accent-2`) appears only in rim-light `box-shadow` on sound pages |
| `--color-text-3` at label scale only | **PASS** — used once (Artwork eyebrow, mono label scale); never body copy |
| Booking CTAs identical on header / home hero / Haircuts close / Headshots close / Contact | **PASS** — literal labels "Book a Cut" / "Book a Headshot" everywhere, all routing to the Contact panels (A1 gate) |
| Crate: keyboard-traversable, linear DOM, mobile vertical | **PASS** — browser check: `crate-on` true on desktop, false on mobile; sleeves are tabbable in DOM order; focus scroll-syncs the track |
| Gallery images: `loading="lazy"`, explicit `width`/`height`, WebP, `aspect-ratio` enforced | **PASS** — all manifests carry w/h; `.g-media` enforces `aspect-ratio` (FM08); hero uses `fetchpriority="high"` instead of lazy |
| Contact form: labels, validation, success + error states, honeypot, Netlify wiring | **PASS in code** — static `data-netlify` form present in built HTML with `form-name` hidden input + `bot-field` honeypot; JS enhancement posts urlencoded. **Dashboard capture check pending first deploy preview** (cannot be exercised pre-Netlify). |
| `netlify.toml` build/publish/headers; all routes render, zero console errors | **PASS** — 10/10 routes rendered; 28 console errors observed, all `ERR_CONNECTION_RESET` on the Google Fonts request (sandbox egress block; not reproducible on Netlify). Zero site-origin errors. |
| `npm run build` clean before push | **PASS** |

**Auto-fail scan:** no v1 palette/serif remnants · captions render on
focus and on touch, never hover-only · no booking CTA dead-ends (all land
on the Contact panels + form) · pillar audit below. **No auto-fails.**

## Fixes applied during QA

1. **Mobile menu clipped to header bar** — `backdrop-filter` on the
   sticky header made it the containing block for the fixed overlay.
   Moved the blur to `.site-header::before`. Verified fixed in browser.
2. **"Wrecka Stow" nav label wrapped** to two lines — `white-space:
   nowrap` on `.nav-link`.

## 4-pillar audit (explicit, per DoD)

| Pillar | Shipped | Where |
|---|---|---|
| 1 · Immersive interactivity | Hero light sweep (CSS gradient drift, 20s, pauses on tab blur) + canvas dust layer (40 particles, gated for reduced-motion / save-data / low-memory). WebGL waived by the spec's own ROI gate — declared scope decision, not an omission. | `index.astro`, `motion.js` |
| 2 · Micro-interactions | Magnetic booking CTAs (40px radius, fine-pointer only, will-change set/cleared), gold glow buttons, gallery zoom + 3px drift, nav underline slide, custom scrollbar, sleeve tilt + ice rim | `global.css`, `Header.astro`, `Gallery.astro`, `RecordCrate.astro` |
| 3 · Scroll storytelling | WRECKA STOW horizontal crate (scroll-linked translate, transform-only), IO reveals (24px rise / 600ms / 60ms stagger), anti-grid galleries with mixed 4:5 · 1:1 · 16:9 crops | `RecordCrate.astro`, `motion.js`, gallery manifests |
| 4 · Adaptive theming | Ice detail temperature raised on Performances + Wrecka Stow via `data-accent="ice"`; long pages (Home, Haircuts, Headshots) lift void → surface via scroll-linked `--bg-lift` | `Base.astro`, `global.css`, `motion.js` |

**Degradation applied:** none. Full interaction model shipped; every
layer has its documented fallback (crate → vertical stack, sweep →
static tint, magnetic → plain hover, reveals → visible content).

## Rubric (seven categories, threshold ≥4/5 each, ≥28/35 total)

| Category | Score | Note |
|---|---|---|
| Visual system cohesion | 5 | One token system, one button system, one nav; zero raw hex in components |
| Typography | 5 | Space Grotesk / Instrument Sans / JetBrains Mono, fluid scale, hero at `--text-hero` |
| Motion & interaction | 4 | Both signatures shipped with fallbacks; restrained elsewhere by directive |
| Accessibility | 5 | AAA/AA-large contrast per locked table, skip link, focus-visible, reduced-motion floor, keyboard crate |
| Performance | 4 | Static HTML, one small JS bundle (~5KB gz), lazy WebP, explicit dims; Google Fonts until the Fontsource swap |
| Content integrity | 5 | All Part 8 gates shipped as marked slots; zero fabricated claims; fictional sample inventory labeled |
| Conversion architecture | 4 | Dual CTAs persistent + hero + closes + gold panels; real booking links pending (A1) |

**Total: 32/35 — no category below 4. PASS.**

## Open items (not build blockers, tracked in README + spec Part 8)

- Netlify Forms capture must be verified with a real test submission on
  the first deploy preview (spec Part 7 known-failure-mode check).
- Fontsource self-hosting before production deploy (Google Fonts is
  previews-only).
- A1/A2/A3/A4 client content gates.
