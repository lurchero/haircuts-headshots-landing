import { defineConfig } from 'astro/config';

// Ernie's in the Cut — v2.1 (OPE Build Intelligence)
// Static output only — no SSR, no client framework.
// Deploy path: Netlify Git CI (see netlify.toml). Never MCP deploy.
export default defineConfig({
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
