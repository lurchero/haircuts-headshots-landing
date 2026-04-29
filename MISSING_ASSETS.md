# Missing Assets

This file tracks every image slot in the redesigned site that currently renders as a styled `.img-placeholder` div instead of a real asset. Each entry lists where it appears, the placeholder label rendered in-page, and the suggested filename to drop into `/public/images/hh/`.

Updated as each build stage discovers new gaps. Stage-numbered for easy bisection.

---

## Stage 1 — Foundation

No image placeholders required at this stage. The grain texture used on hero sections is generated inline via SVG `<feTurbulence>` and does not require a binary asset.

---

(Stages 2–6 will append below this line as pages are built.)

## Stage 2 — Home Page

### `src/components/sections/WorkPreview.tsx`
6 portrait slots in horizontal scroll strip. Each rendered as `<div className="img-placeholder grain-overlay" data-label="Portrait N" />`.
- Suggested filenames: `/public/images/hh/work-1.jpg` … `/public/images/hh/work-6.jpg`
- Orientation: portrait, target aspect 4:5
- Use case: hero portrait stills representing the studio's range — variety of subjects, lighting, framing

### `src/components/sections/TalentPreview.tsx`
3 talent slots, aspect 3:4 portrait orientation:
- `Talent — Deshann` → `/public/images/hh/talent-deshann.jpg`
- `Talent — Javon` → `/public/images/hh/talent-javon.jpg`
- `Talent — Ernest` → `/public/images/hh/talent-ernest.jpg`

(These same filenames will be reused on the `/talent` page in Stage 5.)
## Stage 3 — /portraits

### `src/components/sections/PortraitTypes.tsx`
3 type-card slots, aspect 4:5 portrait orientation:
- `Professional Type` → `/public/images/hh/type-professional.jpg`
- `Creative Type` → `/public/images/hh/type-creative.jpg`
- `Executive Type` → `/public/images/hh/type-executive.jpg`

### `src/components/sections/PortraitGallery.tsx`
9 portfolio gallery slots, asymmetric 12-col grid layout. Aspect ratios fixed by slot:
- `Gallery 1` → `/public/images/hh/gallery-1.jpg` (aspect 4:3, landscape, spans 6/12 cols)
- `Gallery 2` → `/public/images/hh/gallery-2.jpg` (aspect 4:3, landscape, spans 6/12 cols)
- `Gallery 3` → `/public/images/hh/gallery-3.jpg` (aspect 1:1, square, spans 4/12 cols)
- `Gallery 4` → `/public/images/hh/gallery-4.jpg` (aspect 1:1, square, spans 4/12 cols)
- `Gallery 5` → `/public/images/hh/gallery-5.jpg` (aspect 1:1, square, spans 4/12 cols)
- `Gallery 6` → `/public/images/hh/gallery-6.jpg` (aspect 16:9, wide landscape, spans 8/12 cols)
- `Gallery 7` → `/public/images/hh/gallery-7.jpg` (aspect 3:4, portrait, spans 4/12 cols)
- `Gallery 8` → `/public/images/hh/gallery-8.jpg` (aspect 3:4, portrait, spans 4/12 cols)
- `Gallery 9` → `/public/images/hh/gallery-9.jpg` (aspect 16:9, wide landscape, spans 8/12 cols)
## Stage 4 — /the-poster

### `src/components/sections/PosterWhatItIs.tsx`
1 poster mockup slot, tall portrait aspect:
- `Poster mockup` (aspect 2:3) → `/public/images/hh/poster-mockup.jpg`

### `src/components/sections/PosterCollection.tsx`
12 portrait slots, square aspect (sepia-[0.4] CSS filter applied — drop in clean shots, the page applies the vintage tint):
- `Poster 1` → `/public/images/hh/poster-1.jpg`
- `Poster 2` → `/public/images/hh/poster-2.jpg`
- `Poster 3` → `/public/images/hh/poster-3.jpg`
- `Poster 4` → `/public/images/hh/poster-4.jpg`
- `Poster 5` → `/public/images/hh/poster-5.jpg`
- `Poster 6` → `/public/images/hh/poster-6.jpg`
- `Poster 7` → `/public/images/hh/poster-7.jpg`
- `Poster 8` → `/public/images/hh/poster-8.jpg`
- `Poster 9` → `/public/images/hh/poster-9.jpg`
- `Poster 10` → `/public/images/hh/poster-10.jpg`
- `Poster 11` → `/public/images/hh/poster-11.jpg`
- `Poster 12` → `/public/images/hh/poster-12.jpg`
## Stage 5 — /talent

### `src/components/sections/TalentHero.tsx`
1 studio/group placeholder, aspect 4:5:
- `Studio / group` → `/public/images/hh/talent-studio.jpg`
  *(Note: existing /public/images/hh/space.jpg may fit if it shows the studio — confirm visually before swapping.)*

### `src/components/sections/TalentSection.tsx` — Photographers
2 placeholders, aspect 3:4 portrait:
- `Talent — Deshann (Photographer)` → `/public/images/hh/talent-deshann.jpg` *(also used on home TalentPreview — fill once, cascades to both)*
- `Talent — Javon` → `/public/images/hh/talent-javon.jpg` *(also used on home TalentPreview)*

### `src/components/sections/TalentSection.tsx` — Barbers
2 placeholders, aspect 3:4 portrait:
- `Talent — Deshann (Barber)` → `/public/images/hh/talent-deshann-barber.jpg` *(distinct shot from photographer card per Stage 5 decision)*
- `Talent — Ernest` → `/public/images/hh/talent-ernest.jpg` *(also used on home TalentPreview)*

### `src/components/sections/TalentTC.tsx`
1 placeholder for TC tribute portrait, aspect 3:4 portrait, max-width 300px:
- `TC — portrait` → `/public/images/hh/talent-tc.jpg`

**To activate real images**, edit the `photographers` and `barbers` const arrays in `src/app/talent/page.tsx` — change `image: null` to the path string (e.g. `image: "/images/hh/talent-deshann.jpg"`). The TalentSection component renders `<Image>` when image is truthy, placeholder when null.
## Stage 6 — /cuts

### `src/components/sections/CutsHero.tsx`
1 full-bleed hero placeholder:
- `Cuts hero` → `/public/images/hh/cuts-hero.jpg` (landscape, recommend 16:9 or wider — sits at 80vh)

### `src/components/sections/CutGallery.tsx`
12 placeholders organized into two barber-labeled masonry blocks (6 each), CSS columns layout with mixed aspect ratios:

**Lurchero (6 slots):**
- `Lurchero — Cut 1` → `/public/images/hh/cuts-lurchero-1.jpg` (aspect 3:4 portrait)
- `Lurchero — Cut 2` → `/public/images/hh/cuts-lurchero-2.jpg` (aspect 1:1 square)
- `Lurchero — Cut 3` → `/public/images/hh/cuts-lurchero-3.jpg` (aspect 4:5 portrait)
- `Lurchero — Cut 4` → `/public/images/hh/cuts-lurchero-4.jpg` (aspect 3:4 portrait)
- `Lurchero — Cut 5` → `/public/images/hh/cuts-lurchero-5.jpg` (aspect 4:5 portrait)
- `Lurchero — Cut 6` → `/public/images/hh/cuts-lurchero-6.jpg` (aspect 1:1 square)

**Ernest (6 slots):**
- `Ernest — Cut 1` → `/public/images/hh/cuts-ernest-1.jpg` (aspect 3:4 portrait)
- `Ernest — Cut 2` → `/public/images/hh/cuts-ernest-2.jpg` (aspect 1:1 square)
- `Ernest — Cut 3` → `/public/images/hh/cuts-ernest-3.jpg` (aspect 3:4 portrait)
- `Ernest — Cut 4` → `/public/images/hh/cuts-ernest-4.jpg` (aspect 4:5 portrait)
- `Ernest — Cut 5` → `/public/images/hh/cuts-ernest-5.jpg` (aspect 1:1 square)
- `Ernest — Cut 6` → `/public/images/hh/cuts-ernest-6.jpg` (aspect 4:5 portrait)