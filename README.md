# Ernie's in the Cut — v2.1

Dark editorial grooming-and-gallery site for Ernie's in the Cut, Atlanta, GA.
Fresh Astro build per `ERNIES_V2_1_BUILD_SPEC.md` (OPE Build Intelligence).
The retired v1 "Haircuts & Headshots" briefs live in `docs/v1-reference/`.

## Stack

- **Astro** — fully static output, zero client framework
- **Vanilla CSS tokens** — three-layer system in `src/styles/tokens.css`
  (core → semantic → components; components touch semantic tokens only)
- **One client script** — `src/scripts/motion.js` (reveals, magnetic CTAs,
  hero light sweep + dust, WRECKA STOW crate, form enhancement — all
  reduced-motion gated)
- **Netlify Git deploy** — `netlify.toml` at root; forms via Netlify Forms

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # static build → dist/
```

## Content is data-driven

| What | Where |
|---|---|
| Vinyl inventory | `src/data/records.json` |
| Gallery images | `src/data/galleries/*.json` + `/public/images/` |
| Placeholder art | flat WebP files in `/public/images/` — swap 1:1 |

## Open content gates (client input required)

Marked `<!-- CLIENT -->` in code; see spec Part 8:

- **A1** — real booking links (Booksy/Square/Squire/phone). Until provided,
  every booking CTA routes to the Contact page panels. Swap the panel
  `href`s in `src/pages/contact.astro`.
- **A2** — street address, phone, email (footer + contact + map embed)
- **A3** — real vinyl inventory (`records.json` ships fictional sample data)
- **A4** — real photography (all `/public/images/*.webp` are labeled
  placeholders; keep the manifest `w`/`h` in sync when swapping)
- **Pre-launch** — swap Google Fonts for Fontsource self-hosting
  (`public/fonts/README.md`)
