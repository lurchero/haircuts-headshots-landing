# ERNIE'S IN THE CUT — GROOMING GALLERY
## v2.1 UPGRADE SPEC · BUILD TEAM HANDOFF
**Client:** Ernie's in the Cut, Atlanta, GA
**Operator:** Deshann Reed (Lurchero) · OPE Build Intelligence
**Supersedes:** Lovable v1 build (retired, reference only) + v2 modernization directive
**Routing:** Claude (this spec) → ChatGPT stress-test → Claude Code execution → Netlify Git deploy
**Date:** July 7, 2026 (rev. A — Netlify build path)

---

## PART 1 — DIAGNOSTIC

```
Family:       G-primary / B-secondary  (conversion service site with gallery architecture)
Tier:         T2 with two T3 signature moments
Build Mode:   Framework Build — Astro, static output, vanilla CSS token system (no Tailwind)
Motion:       Moderate, restrained (per v2 directive — nothing gimmicky)
SEO:          Critical (local service business — Atlanta grooming + headshots)
CMS/Data:     Astro content collections + static JSON (galleries + vinyl inventory, client-swappable)
Deploy Path:  Netlify Git Deploy (GitHub CI) — never MCP deploy
Operator Mode: PRODUCTION (v3.1)
```

**Why this classification:** Business goals 1 and 2 are bookings — that is Family G conversion logic and it governs. The gallery pages (Artwork, Performances, WRECKA STOW, Event Photography) carry Family B museum pacing as the secondary character. The v2 modernization brief explicitly bans loud motion, aggressive parallax, and gimmicks — so this is not Family X and must not be built like one. T2 governs the site; exactly two T3 signature moments are authorized below, each ROI-tested.

**Why Astro (platform decision, rev. A):** Lovable is retired from this build by operator directive. Nine pages sharing one shell, one gallery component reused across five pages, and a JSON-driven vinyl inventory are exactly the v4.0 Astro default (content-heavy editorial). Astro compiles to fully static HTML — zero client JS by default — so the shipped output matches OPE's static-discipline profile more closely than the Lovable React runtime did, while keeping componentization for maintainability. The token system stays pure CSS (three-layer, Part 3) with no Tailwind dependency: fewer moving parts for Claude Code, and the tokens port verbatim. The v1 Lovable build is reference material for approved copy and section order only — no code carries over.

---

## PART 2 — DESIGN DECISION

The site becomes a dark, modern editorial system: cool charcoal architecture, one refined gold, one icy detail accent, bold grotesque display type. Space Grotesk carries the headlines — sharp, contemporary, and distinct from every prior OPE build (no Bebas, no Big Shoulders, no Playfair, no serif lead). The v1 warm-brown serif system is fully retired; warmth now lives in the gold accent, the photography, and the copy — not the background. Boldness is spent in exactly two places: the 404 WRECKA STOW horizontal record crate and the hero light-sweep; everything else stays quiet and disciplined so those moments land. Build mode is a fresh Astro project deployed via Netlify Git — static output, componentized shell, tokens as pure CSS.

---

## PART 3 — DESIGN SYSTEM v2.1 (HEX-LOCKED)

The v2 directive was directional. These values are now locked. All contrast ratios computed in-session, July 7 2026.

### 3.1 Core tokens

```css
:root {
  /* ── CORE · COLOR ────────────────────────── */
  --e-core-void:     #0A0B0D;   /* page background — near-black cool charcoal */
  --e-core-surface:  #111318;   /* lifted sections */
  --e-core-card:     #171A21;   /* elevated cards */
  --e-core-border:   #262B35;   /* steel-charcoal hairlines */
  --e-core-white:    #F2F3F5;   /* soft white */
  --e-core-gray:     #A8AEB8;   /* cool light gray */
  --e-core-muted:    #6A7078;   /* metadata gray — LARGE TEXT / LABELS ONLY */
  --e-core-gold:     #C9A45C;   /* refined champagne gold — primary accent */
  --e-core-gold-hi:  #E3C078;   /* gold hover / glow core */
  --e-core-ice:      #8FC7E8;   /* icy blue — glow + detail ONLY, never buttons */
  --e-core-ink:      #141009;   /* text on gold fills */

  /* ── CORE · TYPE ─────────────────────────── */
  --e-core-display:  'Space Grotesk', 'Helvetica Neue', sans-serif;
  --e-core-body:     'Instrument Sans', system-ui, sans-serif;
  --e-core-mono:     'JetBrains Mono', 'Courier New', monospace;

  /* ── CORE · MOTION ───────────────────────── */
  --e-core-ease-out:   cubic-bezier(0.16, 1, 0.3, 1);
  --e-core-ease-inout: cubic-bezier(0.87, 0, 0.13, 1);
}
```

### 3.2 Semantic tokens (components reference ONLY these)

```css
:root {
  --color-bg:         var(--e-core-void);
  --color-bg-2:       var(--e-core-surface);
  --color-bg-3:       var(--e-core-card);
  --color-text:       var(--e-core-white);
  --color-text-2:     var(--e-core-gray);
  --color-text-3:     var(--e-core-muted);      /* ≥18px or 14px bold ONLY */
  --color-accent:     var(--e-core-gold);
  --color-accent-hi:  var(--e-core-gold-hi);
  --color-accent-2:   var(--e-core-ice);        /* glow/detail only */
  --color-border:     var(--e-core-border);
  --color-on-accent:  var(--e-core-ink);

  --font-display:     var(--e-core-display);
  --font-body:        var(--e-core-body);
  --font-mono:        var(--e-core-mono);

  --ease-out:         var(--e-core-ease-out);
  --ease-inout:       var(--e-core-ease-inout);

  /* Fluid type — headlines LARGER than v1 per directive */
  --text-xs:    clamp(0.7rem,  1vw,   0.78rem);
  --text-sm:    clamp(0.82rem, 1.2vw, 0.9rem);
  --text-base:  clamp(1rem,    1.4vw, 1.0625rem);
  --text-lg:    clamp(1.2rem,  1.9vw, 1.4rem);
  --text-xl:    clamp(1.5rem,  2.6vw, 2rem);
  --text-2xl:   clamp(2rem,    4.2vw, 3.25rem);
  --text-3xl:   clamp(2.75rem, 6.5vw, 5.5rem);
  --text-hero:  clamp(3.25rem, 9vw,   7.5rem);

  --section-pad: clamp(5rem, 12vw, 9.5rem);
  --content-max: 1280px;
  --prose-max:   62ch;
  --gutter:      clamp(1rem, 2.2vw, 1.75rem);

  --dur-fast: 140ms;
  --dur-base: 300ms;
  --dur-slow: 600ms;
}
```

### 3.3 Contrast table (computed, not assumed)

| Pair | Ratio | Grade | Rule |
|---|---|---|---|
| white `#F2F3F5` on void `#0A0B0D` | 17.73:1 | AAA | unrestricted |
| white on surface `#111318` | 16.74:1 | AAA | unrestricted |
| white on card `#171A21` | 15.68:1 | AAA | unrestricted |
| gray `#A8AEB8` on void | 8.82:1 | AAA | unrestricted body |
| gray on card | 7.80:1 | AAA | unrestricted body |
| **muted `#6A7078` on void** | **3.94:1** | **AA-large only** | **labels/metadata ≥18px or 14px bold — never body copy** |
| gold `#C9A45C` on void | 8.39:1 | AAA | text-safe |
| gold on card | 7.42:1 | AAA | text-safe |
| gold-hi `#E3C078` on void | 11.32:1 | AAA | text-safe |
| ice `#8FC7E8` on void | 10.78:1 | AAA | text-safe (but usage-restricted to detail) |
| ink `#141009` on gold | 8.08:1 | AAA | button text |
| ink on gold-hi | 10.90:1 | AAA | button hover text |

### 3.4 Typography stack

| Role | Face | Weights | Behavior |
|---|---|---|---|
| Display / headlines | **Space Grotesk** | 500, 700 | `letter-spacing: -0.03em`, `line-height: 0.98` at hero scale; 700 for all H1/H2 |
| Body / UI | **Instrument Sans** | 400, 500, 600 | `line-height: 1.65` |
| Labels / metadata / pricing | **JetBrains Mono** | 400, 500 | uppercase eyebrows at `letter-spacing: 0.16em` |

**Differentiation check (v3.1 §10):** No overlap with prior OPE builds — OPE site (Bebas/Barlow/DM Mono), 4-IZE (Big Shoulders/Fraunces/Archivo), Lumi Dekor (Bodoni Moda/DM Sans), Family defaults (Playfair/Syne/Instrument Serif). Serif is fully removed per directive. **PASS.**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```
Preload Space Grotesk 700. `font-display: swap` on all. Fontsource self-hosting at production handoff (pre-launch standard).

### 3.5 Button system

**Primary (gold fill) — `Book a Cut` / `Book a Headshot`:**
```css
.btn-primary {
  background: var(--color-accent);
  color: var(--color-on-accent);
  font: 500 var(--text-sm) var(--font-mono);
  letter-spacing: 0.08em; text-transform: uppercase;
  padding: 0.9rem 1.75rem; border-radius: 4px;
  border: 1px solid var(--color-accent-hi);
  box-shadow: 0 0 0 0 rgba(201,164,92,0);
  transition: transform var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out),
              background var(--dur-base) var(--ease-out);
  min-height: 44px;
}
.btn-primary:hover {
  background: var(--color-accent-hi);
  transform: translateY(-2px);
  box-shadow: 0 0 24px -6px rgba(201,164,92,0.45),
              0 4px 12px -4px rgba(0,0,0,0.5);
}
```
**Secondary (ghost):** transparent fill, `1px solid var(--color-border)` resting → border and text shift to gold with a faint `0 0 16px -8px` gold edge glow on hover. Same mono type treatment.

**Rules:** No blue buttons anywhere. Ice accent never fills a button. Radius stays ≤6px — no pills. The two booking CTAs appear in header (persistent), homepage hero, every service page close, and the Contact page — identical labels everywhere ("Book a Cut" produces the cut booking flow, "Book a Headshot" the session flow — same name through the whole journey).

### 3.6 Custom scrollbar

```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--color-bg); }
::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-accent); }
html { scrollbar-width: thin; scrollbar-color: var(--color-border) var(--color-bg); }
```

---

## PART 4 — SIGNATURE MOMENTS + 4-PILLAR PLAN

The v2 directive bans gimmicks. Boldness is concentrated in two authorized T3 moments; everything else runs T2 restraint.

### Signature 1 — 404 WRECKA STOW record crate (T3)
Horizontal scroll-driven shelf on desktop: featured pressings render as oversized sleeves in a horizontal track, scroll advances through the crate like flipping records. Sleeve tilts 2–3° on hover with a soft ice-blue rim light (vinyl sheen). **Mobile fallback: vertical editorial grid — no horizontal panel on touch.** Reduced motion: static grid, both breakpoints.

**Feature ROI:** Build time +moderate · Maintenance Low (JSON-driven inventory) · Conversion Positive (inquiry-driver, memorability) · Differentiation Strong (crate-digging metaphor is native to the concept) · A11y risk mitigated (DOM order linear, keyboard traversal works without horizontal JS, FM06 touch fix applied). **PASS — build it.**

### Signature 2 — Hero light sweep (T3, lightweight)
A single slow diagonal gold light drift across the hero image — barber-lamp / photo-strobe reference — built as a CSS gradient mask animation (~20s loop, pauses on tab blur). Plus an optional ultra-low-density canvas dust layer (≤40 particles, transform-only). Static gold-tinted hero on reduced motion and low-power devices.

**Feature ROI on Three.js/WebGL (considered, rejected):** the v2 directive's restraint rules + maintainability + Neutral conversion impact = fails the gate. Pillar 1 is satisfied by the canvas ambient layer instead. **This is a declared, intentional scope decision — not an omission.**

### 4-pillar mapping (DoD benchmark)

| Pillar | v2.1 implementation | Note |
|---|---|---|
| 1 · Immersive interactivity | Canvas dust layer + light sweep (hero) | WebGL waived by ROI gate — declared above |
| 2 · Micro-interactions | Magnetic booking CTAs (subtle 40px radius, desktop only), gold glow buttons, gallery hover zoom/drift (scale 1.04 + 6px drift), custom scrollbar, nav underline slide | No sound cues — directive bans them implicitly (restraint) |
| 3 · Scroll storytelling | WRECKA STOW horizontal crate, staggered editorial reveals (IntersectionObserver + CSS, 24px rise / 600ms), anti-grid gallery layouts with mixed crops | No pinning — Degradation Order L2 pre-applied by directive |
| 4 · Adaptive theming | Per-page accent temperature: gold dominant sitewide; ice detail presence increases on Performances + WRECKA STOW (sound pages); long pages lift bg → surface via scroll-linked custom property | Restrained — cohesion rule wins over drama |

Final audit scores each pillar explicitly before done is declared.

---

## PART 5 — PAGE-BY-PAGE UPGRADE MAP

All v1 copy, section order, and page architecture from the approved brief are **retained** — this pass changes the visual system, not the content strategy. Per-page changes:

| Page | Upgrade |
|---|---|
| **Global shell** | Header: wordmark `ERNIE'S` in Space Grotesk 700, nav in Instrument Sans 500, dual gold CTAs right-aligned; 1px `--color-border` bottom rule; header bg `rgba(10,11,13,0.85)` + `backdrop-filter: blur(12px)`. Mobile menu: full-screen overlay, staggered link reveal, elegant not app-like. Footer: 3-column on `--color-bg-2`, JetBrains Mono for hours/metadata, "Site by OPE" line retained. |
| **Home** | Hero rebuilt at `--text-hero` scale with light sweep; split layout retained; trust line in mono. Pathways grid → anti-grid with mixed tile heights, hover drift. Philosophy strip on `--color-bg-2` with oversized Space Grotesk pull-quote treatment. |
| **Haircuts** | Services summary → bordered card rows, JetBrains Mono pricing (`STARTING AT $35`), gold price accents. Portfolio → editorial masonry, mixed 4:5 and 1:1 crops, subtle mono captions on hover AND focus (never hover-only). |
| **Headshots** | "Who this is for" → 4-block grid on `--color-bg-3` cards, gold keyline top-borders. Process steps: large mono numerals (justified — booking is a true sequence). Portrait grid: strict 4:5 ratio enforcement. |
| **Performances** | Ice accent allowed as rim-light detail on gallery hovers. Format blocks styled as quiet cards. Cinematic pacing — widest section padding on site. |
| **Artwork** | Gallery-forward: largest whitespace, smallest type presence. Object-study images get 1:1 detail crops. No CTAs mid-page — single Contact close. |
| **404 WRECKA STOW** | Signature crate (Part 4). Featured pressings as oversized editorial features. Grid items: cover, artist (Space Grotesk 500), title, format/condition/price in mono. Inventory from `records.json` — swappable without touching components. |
| **Event Photography** | Editorial grid alternating wide establishing (16:9) and intimate detail (4:5) rows. |
| **About** | Ernie portrait placement retained; philosophy statements as large Space Grotesk lines with generous leading — the page's quiet typographic moment. |
| **Contact** | Booking actions elevated to two large gold panels above the fold. Form: visible labels, inline validation, real success/error states, honeypot spam field. Map block: dark-styled embed or static dark map image — never default Google blue. |

**Sitewide sweep (directive audit items 1–10):** one button system, one type scale, one nav pattern, mobile stacking verified per page, gallery component unified, zero template-default colors, all hover states paired with focus states, hierarchy consistent, booking logic identical on every page, no page reads as a separate template.

---

## PART 6 — MOTION SYSTEM

| System | Spec |
|---|---|
| Scroll reveals | IntersectionObserver → class toggle; `opacity 0→1` + `translateY(24px→0)`, 600ms `--ease-out`, 60ms stagger. CSS-only animation — no GSAP dependency needed at this tier. |
| Page load | Section fade-up, 400ms, once. No boot sequences, no preloaders — directive restraint. |
| Gallery hover | `transform: scale(1.04) translate(3px,-3px)` on img inside `overflow:hidden` wrapper, 500ms. |
| Magnetic CTAs | Booking buttons only, 40px radius, desktop pointer only, transform-only, `will-change` set on enter / cleared on leave (FM10). |
| Crate (WRECKA STOW) | Scroll-linked horizontal translate, transform-only; touch devices get native vertical grid (FM06 avoided entirely, not patched). |
| Light sweep | CSS gradient animation; `animation-play-state: paused` on `document.hidden`. |

**Reduced motion (FM07-compliant):** global CSS kill block + JS `matchMedia` check gates the canvas layer, magnetic handlers, and crate scroll-link. All content fully visible and readable with zero animation. **Degradation order if QA trips:** crate → static grid first; light sweep → static tint second; magnetic → plain hover third. Reveals and button transitions are the floor and never degrade.

---

## PART 7 — QA GATES (pre-ship, binary)

Full SKILL_05 25-item checklist runs before delivery. Build-specific additions:

- [ ] Zero serif rendering anywhere (Cormorant fully purged from CSS, font imports, and any config)
- [ ] Zero v1 brown-palette hex values remaining (`#0C0906`, `#1A1209`, `#231A0F`, `#2E2318`, `#C4973A` all purged)
- [ ] No blue buttons; ice accent never on a fill or a CTA
- [ ] `--color-text-3` (#6A7078) audit: appears only at label scale (≥18px / 14px bold)
- [ ] Both booking CTAs present and identical on: header, home hero, Haircuts close, Headshots close, Contact
- [ ] Crate: keyboard-traversable, DOM order linear, mobile renders vertical grid
- [ ] Gallery images: `loading="lazy"`, explicit dimensions, WebP, `aspect-ratio` enforced (FM08)
- [ ] Contact form: labels, validation, success + error states, honeypot; wired to Netlify Forms (see Part 8)
- [ ] Netlify Forms capture verified on a deploy preview — a real test submission appears in the Netlify dashboard (JS-enhanced submits POST urlencoded with `form-name`; a JSON fetch silently fails capture — known failure mode)
- [ ] `netlify.toml` present with build command, publish dir, security headers; deploy preview renders all 9 routes with zero console errors
- [ ] `npm run build` completes clean locally before any push
- [ ] Scoring rubric ≥4/5 all seven categories, ≥28/35 total
- [ ] Explicit 4-pillar comparison written into the audit before "done" is declared

**Auto-fail:** any v1 palette or serif remnant · hover-only captions · booking CTA that dead-ends · pillar audit skipped.

---

## PART 8 — ASSUMPTION LOG + CONTENT GATES (operator/client review)

| # | Item | Status | Rule applied |
|---|---|---|---|
| A1 | Booking destination (Booksy / Square / Squire / phone) unknown | **GATE** — CTAs route to Contact page anchors until real booking links provided. Documented in code comments. Never a fake booking flow. | Content integrity |
| A2 | Street address, phone, email | **GATE** — placeholder slots marked `<!-- CLIENT -->`, never fabricated | Content integrity |
| A3 | Vinyl inventory (artists, titles, prices) | **GATE** — `records.json` ships with clearly-labeled sample structure; zero fabricated real-artist pricing presented as live inventory | Public-claim rule |
| A4 | All gallery photography | Swappable placeholder system retained from v1 plan | Brief |
| A5 | Pricing $35 cuts / $75 headshots | **Source-truth** (approved brief) — retained | — |
| A6 | Hours Tue–Fri 9–7, Sat 8–5 | **Source-truth** (approved brief) — retained | — |
| A7 | Space Grotesk / Instrument Sans / JetBrains Mono selection | Operator assumption within directive ("bold modern sans") — flagged for one-look approval before execution | Assumption mode |
| A8 | Hex-locked palette (Part 3) | Operator assumption within directive ranges — contrast-verified; flagged for one-look approval | Assumption mode |
| A9 | Contact form target | **Resolved:** Netlify Forms with honeypot; notification routing (email destination) pending client email — gated with A2 | Rev. A |
| A10 | GitHub repo + Netlify site not yet created | **GATE** — repo creation and Netlify site link happen at Stage 3; production deploy is an operator-approval action per Cowork thresholds | Autonomy gate |

---

## PART 9 — BUILD TEAM ROUTING

### Stage 2 — Execution: Claude Code, fresh Astro project

**Project contract:**

```
ernies-in-the-cut/
├── package.json
├── netlify.toml
├── astro.config.mjs
├── public/
│   ├── images/            # gallery placeholders — client-swappable, WebP
│   └── fonts/             # Fontsource self-hosted (pre-launch swap from Google Fonts)
└── src/
    ├── styles/tokens.css      # Part 3 verbatim — three layers, pure CSS
    ├── styles/global.css      # reset, universal a11y blocks, scrollbar
    ├── layouts/Base.astro     # shell: head, skip link, Header, Footer
    ├── components/
    │   ├── Header.astro       # sticky nav + dual booking CTAs
    │   ├── Footer.astro       # 3-column, hours, Site by OPE
    │   ├── Gallery.astro      # unified editorial grid — one component, five pages
    │   ├── CTABand.astro      # booking close band
    │   └── RecordCrate.astro  # signature 1 + fallbacks
    ├── data/
    │   ├── records.json       # vinyl inventory — labeled sample structure
    │   └── galleries/*.json   # per-page image manifests
    ├── scripts/motion.js      # reveals, magnetic CTAs, light sweep gate, crate scroll-link
    └── pages/
        index.astro · haircuts.astro · headshots.astro · performances.astro
        artwork.astro · wrecka-stow.astro · events.astro · about.astro · contact.astro
```

**Form (known failure mode, pre-patched):** the contact form is a static HTML `<form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">` rendered in the Astro page — Netlify detects it at build time. Any JS-enhanced submit must POST `application/x-www-form-urlencoded` including the `form-name` field; a JSON fetch will not trigger Netlify Forms capture and silently loses leads. Success/error states render client-side after the POST resolves.

**Env vars:** none required for v2.1 (Netlify Forms needs no tokens). Local dev: `npm install && npm run dev`.

### Stage 3 — Deploy (operator-gated)
Push → link the repo to a Netlify site (UI) → deploy previews for review → **production deploy on operator approval only** (Cowork threshold). Do not deploy via Netlify MCP — Git CI is the reliable path. Fontsource self-hosting lands before the production deploy; Google Fonts is acceptable on previews only.

---

## DEFINITION OF DONE

v2.1 is done when: every page renders on the locked token system with zero v1 remnants · both signature moments work with documented fallbacks · full QA checklist passes with rubric ≥28/35 and no category below 4 · the 4-pillar audit is written out explicitly · all Part 8 gates are either resolved with client input or shipped as clearly-marked slots · and the site reads as one system that could not be mistaken for a template, a prior OPE build, or the v1 direction.

*OPE Build Intelligence · Website Builder Agent v4.0 (v3.1-reconciled) · July 2026*
