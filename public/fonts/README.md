# Self-hosted fonts (pre-launch swap)

Google Fonts is acceptable on deploy previews only (spec Part 3.4 / Stage 3).
Before the production deploy, drop Fontsource woff2 files here for:

- Space Grotesk — 500, 700
- Instrument Sans — 400, 500, 600
- JetBrains Mono — 400, 500

Then replace the Google Fonts `<link>` block in `src/layouts/Base.astro`
with `@font-face` rules pointing at `/fonts/*` (cached immutable via
`netlify.toml`), and preload the Space Grotesk 700 woff2.
